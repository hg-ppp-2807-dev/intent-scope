// Package main implements the IntentScope token validation service.
package main

import (
	"context"
	"crypto/sha256"
	"encoding/hex"
	"encoding/json"
	"log"
	"net/http"
	"os"
	"strings"
	"time"

	"github.com/jackc/pgx/v5/pgxpool"
)

var dbPool *pgxpool.Pool

type healthResponse struct {
	Status  string `json:"status"`
	Service string `json:"service"`
}

type validateResponse struct {
	Valid           bool    `json:"valid"`
	UserID          int     `json:"user_id,omitempty"`
	RemainingBudget float64 `json:"remaining_budget,omitempty"`
	Error           string  `json:"error,omitempty"`
}

func healthHandler(w http.ResponseWriter, r *http.Request) {
	w.Header().Set("Content-Type", "application/json")
	if err := dbPool.Ping(context.Background()); err != nil {
		w.WriteHeader(http.StatusServiceUnavailable)
		json.NewEncoder(w).Encode(healthResponse{Status: "degraded", Service: "intentscope-token-validator"})
		return
	}
	json.NewEncoder(w).Encode(healthResponse{Status: "ok", Service: "intentscope-token-validator"})
}

func validateHandler(w http.ResponseWriter, r *http.Request) {
	w.Header().Set("Content-Type", "application/json")

	auth := r.Header.Get("Authorization")
	if auth == "" {
		auth = r.Header.Get("X-Virtual-Key")
	} else if strings.HasPrefix(auth, "Bearer ") {
		auth = strings.TrimPrefix(auth, "Bearer ")
	}

	if auth == "" {
		w.WriteHeader(http.StatusUnauthorized)
		json.NewEncoder(w).Encode(validateResponse{Valid: false, Error: "Missing API Key"})
		return
	}

	// Hash the raw token to compare against DB
	hash := sha256.Sum256([]byte(auth))
	keyHash := hex.EncodeToString(hash[:])

	var userID int
	var maxBudget, usedTokens float64
	var status string
	var expiresAt *time.Time

	query := `
		SELECT user_id, max_budget_tokens, used_tokens, status, expires_at 
		FROM virtual_keys 
		WHERE key_hash = $1
	`
	err := dbPool.QueryRow(context.Background(), query, keyHash).Scan(
		&userID, &maxBudget, &usedTokens, &status, &expiresAt,
	)

	if err != nil {
		w.WriteHeader(http.StatusUnauthorized)
		json.NewEncoder(w).Encode(validateResponse{Valid: false, Error: "Invalid API key"})
		return
	}

	if status != "active" {
		w.WriteHeader(http.StatusUnauthorized)
		json.NewEncoder(w).Encode(validateResponse{Valid: false, Error: "Key is " + status})
		return
	}

	if expiresAt != nil && expiresAt.Before(time.Now()) {
		w.WriteHeader(http.StatusUnauthorized)
		json.NewEncoder(w).Encode(validateResponse{Valid: false, Error: "Key has expired"})
		return
	}

	if usedTokens >= maxBudget {
		w.WriteHeader(http.StatusPaymentRequired)
		json.NewEncoder(w).Encode(validateResponse{Valid: false, Error: "Budget exceeded"})
		return
	}

	w.WriteHeader(http.StatusOK)
	json.NewEncoder(w).Encode(validateResponse{
		Valid:           true,
		UserID:          userID,
		RemainingBudget: maxBudget - usedTokens,
	})
}

func main() {
	databaseUrl := os.Getenv("DATABASE_URL")
	if databaseUrl == "" {
		databaseUrl = "postgresql://postgres:postgres@localhost:5432/intentscope"
	}

	// Strip trailing whitespace/newlines from copied ENV vars
	databaseUrl = strings.TrimSpace(databaseUrl)

	// Strip +asyncpg because pgxpool only supports postgresql:// schemes
	databaseUrl = strings.Replace(databaseUrl, "+asyncpg", "", 1)

	poolConfig, err := pgxpool.ParseConfig(databaseUrl)
	if err != nil {
		log.Fatalf("Unable to parse DATABASE_URL: %v", err)
	}

	dbPool, err = pgxpool.NewWithConfig(context.Background(), poolConfig)
	if err != nil {
		log.Fatalf("Unable to connect to database: %v", err)
	}
	defer dbPool.Close()

	mux := http.NewServeMux()
	mux.HandleFunc("GET /health", healthHandler)
	mux.HandleFunc("GET /validate", validateHandler)
	mux.HandleFunc("POST /validate", validateHandler)

	addr := ":8081"
	log.Printf("token-validator listening on %s", addr)
	if err := http.ListenAndServe(addr, mux); err != nil {
		log.Fatalf("server error: %v", err)
	}
}
