"use client";

import { useAuth } from "@clerk/nextjs";

// Uses a relative path in production or fallback to localhost directly
export const BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

export function useApi() {
    const { getToken } = useAuth();

    const fetchWithToken = async (endpoint: string, options: RequestInit = {}) => {
        const token = await getToken();
        const headers = {
            ...options.headers,
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
        };

        const response = await fetch(`${BASE_URL}${endpoint}`, {
            ...options,
            headers,
        });

        if (!response.ok) {
            const err = await response.json().catch(() => ({}));
            throw new Error(err.detail || "API request failed");
        }

        if (response.status !== 204) {
            return response.json();
        }
        return null;
    };

    return {
        getOverview: () => fetchWithToken("/analytics/overview"),
        getUsage: (days = 30) => fetchWithToken(`/analytics/usage?days=${days}`),
        getRequests: (limit = 50) => fetchWithToken(`/analytics/requests?limit=${limit}`),
        getIntentBreakdown: () => fetchWithToken("/analytics/intent-breakdown"),

        getKeys: () => fetchWithToken("/keys"),
        createKey: (data: { label?: string; max_budget_tokens: number; expires_days?: number }) =>
            fetchWithToken("/keys", { method: "POST", body: JSON.stringify(data) }),
        revokeKey: (id: number) => fetchWithToken(`/keys/${id}`, { method: "DELETE" }),
        rotateKey: (id: number) => fetchWithToken(`/keys/${id}/rotate`, { method: "POST" }),

        getSettings: () => fetchWithToken("/settings"),
        updateSettings: (data: { default_model?: string; strict_budget?: boolean; auto_purge_sensitive?: boolean }) =>
            fetchWithToken("/settings", { method: "PUT", body: JSON.stringify(data) }),
    };
}
