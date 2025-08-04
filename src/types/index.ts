export type Message = {
    id: string
    content: string
}

export type WhatsAppGroup = {
    id: string
    name: string
    whatsapp_id: string | null
    phone_number: string
}

export type ScheduledMessage = {
    id: string
    send_at: string
    status: 'sent' | 'pending' | 'failed'
    message: Message
    group: WhatsAppGroup
}

export interface GenerateMessageRequest {
    idea: string
    should_schedule: boolean
    message?: string
    groups?: string[]
    send_at?: string
}

export interface GeneratedMessageResponse {
    idea: string
    message: string
    send_at: string
    groups?: string[]
    message_id?: string
    scheduled_task_ids?: string[]
    user_facing_message?: string
    status: 'message_generated' | 'completed'
}

