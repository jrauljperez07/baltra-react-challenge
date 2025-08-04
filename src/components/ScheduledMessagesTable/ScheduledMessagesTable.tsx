import { useEffect, useState } from 'react'
import { messageService } from '@src/api/messageService'

const statusStyles: Record<string, string> = {
    pending: 'bg-yellow-100 text-yellow-700',
    sent: 'bg-green-100 text-green-700',
    failed: 'bg-red-100 text-red-700',
}

type AdaptedMessage = {
    id: string
    content: string
    scheduledTime: string
    groups: string[]
    status: string
}

export default function ScheduledMessagesTable() {
    const [messages, setMessages] = useState<AdaptedMessage[]>([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState<string | null>(null)

    useEffect(() => {
        const fetchMessages = async () => {
            try {
                const raw = await messageService.getScheduledMessages()
                const mapped: AdaptedMessage[] = raw.map(msg => ({
                    id: msg.id,
                    content: msg.message.content,
                    scheduledTime: new Date(msg.send_at).toLocaleString(),
                    groups: [msg.group.name],
                    status: msg.status.toLowerCase(),
                }))
                setMessages(mapped)
            } catch (err: any) {
                setError('Failed to fetch scheduled messages.')
            } finally {
                setLoading(false)
            }
        }

        fetchMessages()
    }, [])

    return (
        <div className="bg-white rounded-2xl shadow-md p-6 w-full overflow-x-auto border border-gray-200 max-h-[76vh] overflow-y-auto">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-4 gap-2">
                <h2 className="text-xl font-semibold text-gray-800">Scheduled Messages</h2>
                <span className="text-sm text-gray-500 text-center">{messages.length} scheduled</span>
            </div>

            {loading ? (
                <p className="text-gray-500 text-sm text-center w-full">Loading...</p>
            ) : error ? (
                <p className="text-red-500 text-sm text-center w-full">{error}</p>
            ) : messages.length === 0 ? (
                <div className="flex flex-col items-center justify-center text-center py-20 text-gray-500 w-full">
                    <p className="text-sm">No scheduled messages yet.</p>
                </div>
            ) : (
                <table className="min-w-full text-sm text-left table-auto">
                    <thead>
                        <tr className="border-b text-gray-600">
                            <th className="py-3 px-4">Message</th>
                            <th className="py-3 px-4 text-center">Scheduled Time</th>
                            <th className="py-3 px-4 text-center">Recipients</th>
                            <th className="py-3 px-4 text-center">Status</th>
                        </tr>
                    </thead>
                    <tbody>
                        {messages.map(msg => (
                            <tr key={msg.id} className="border-b hover:bg-gray-50 transition align-middle">
                                <td className="py-3 px-4 max-w-sm truncate text-gray-800">{msg.content}</td>
                                <td className="py-3 px-4 text-center text-gray-600">{msg.scheduledTime}</td>
                                <td className="py-3 px-4 text-center">
                                    <div className="flex flex-wrap justify-center gap-1">
                                        {msg.groups.map(g => (
                                            <span
                                                key={g}
                                                className="bg-gray-100 text-gray-700 text-xs font-medium px-2 py-0.5 rounded-full"
                                            >
                                                {g}
                                            </span>
                                        ))}
                                    </div>
                                </td>
                                <td className="py-3 px-4 text-center">
                                    <span
                                        className={`text-xs font-semibold px-3 py-0.5 rounded-full uppercase ${statusStyles[msg.status] || 'bg-gray-200 text-gray-700'}`}
                                    >
                                        {msg.status}
                                    </span>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            )}
        </div>
    )
}
