import {
    ScheduledMessage,
    GenerateMessageRequest,
    GeneratedMessageResponse
} from '@src/types'
import { API_BASE_URL } from '@src/config/env'

export class MessageService {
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

    async getScheduledMessages(): Promise<ScheduledMessage[]> {
        return this.request<ScheduledMessage[]>('/messages')
    }

    async generateMessage(input: GenerateMessageRequest): Promise<GeneratedMessageResponse> {
        return this.request<GeneratedMessageResponse>('/messages', {
            method: 'POST',
            body: JSON.stringify(input)
        })
    }
}

export const messageService = new MessageService(API_BASE_URL)
