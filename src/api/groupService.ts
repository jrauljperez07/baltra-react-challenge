// src/api/groupService.ts
import { API_BASE_URL } from '@src/config/env'
import { WhatsAppGroup } from '@src/types'

export class GroupService {
    private baseUrl: string

    constructor(baseUrl: string) {
        this.baseUrl = baseUrl
    }

    private async request<T>(path: string, options?: RequestInit): Promise<T> {
        const res = await fetch(`${this.baseUrl}${path}`, {
            headers: {
                'Content-Type': 'application/json',
                ...(options?.headers || {})
            },
            ...options,
        })

        if (!res.ok) {
            const errorText = await res.text()
            throw new Error(`HTTP ${res.status}: ${errorText}`)
        }

        return res.json()
    }

    async getGroups(): Promise<WhatsAppGroup[]> {
        return this.request<WhatsAppGroup[]>('/groups/')
    }
}

export const groupService = new GroupService(API_BASE_URL)
