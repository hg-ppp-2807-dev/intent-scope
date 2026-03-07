# ── Build ──
FROM golang:1.24-alpine AS builder

WORKDIR /app
COPY go.mod go.sum ./
RUN go mod download
COPY . .
RUN go mod tidy
RUN CGO_ENABLED=0 GOOS=linux go build -o /token-validator .

# ── Runtime ──
FROM alpine:3.19
RUN apk --no-cache add ca-certificates
COPY --from=builder /token-validator /token-validator

EXPOSE 8081

CMD ["/token-validator"]
