import { useState } from 'react'
import { GroupSelector } from '@src/components/Groups/GroupSelector'
import { WhatsAppGroup } from '@src/types'
import { messageService } from '@src/api/messageService'

export default function MessageComposer() {
    const [mode, setMode] = useState<'manual' | 'ai'>('manual')
    const [message, setMessage] = useState('')
    const [idea, setIdea] = useState('')
    const [isGenerating, setIsGenerating] = useState(false)
    const [isScheduling, setIsScheduling] = useState(false)
    const [date, setDate] = useState('')
    const [time, setTime] = useState('')
    const [selectedGroups, setSelectedGroups] = useState<WhatsAppGroup[]>([])
    const [error, setError] = useState<string | null>(null)
    const [successMessage, setSuccessMessage] = useState<string | null>(null)
    const [showSuccessModal, setShowSuccessModal] = useState(false)

    const handleGenerate = async () => {
        if (!idea.trim()) return
        setIsGenerating(true)
        setError(null)
        setSuccessMessage(null)

        try {
            const result = await messageService.generateMessage({
                idea: idea.trim(),
                should_schedule: false,
            })

            setMessage(result.message)
            const dt = new Date(result.send_at)
            setDate(dt.toISOString().split('T')[0])
            setTime(dt.toTimeString().slice(0, 5))
        } catch (err) {
            console.error(err)
            setError('Failed to generate message.')
        } finally {
            setIsGenerating(false)
        }
    }

    const handleSchedule = async () => {
        setIsScheduling(true)
        setError(null)
        setSuccessMessage(null)

        if (!message.trim()) {
            setError('Message content is required.')
            setIsScheduling(false)
            return
        }

        if (!date || !time) {
            setError('Date and time must be specified.')
            setIsScheduling(false)
            return
        }

        if (selectedGroups.length === 0) {
            setError('At least one group must be selected.')
            setIsScheduling(false)
            return
        }

        const sendAt = new Date(`${date}T${time}`)
        const groupIds = selectedGroups.map(g => g.id)

        try {
            const result = await messageService.generateMessage({
                idea: idea.trim(),
                should_schedule: true,
                message: message.trim(),
                send_at: sendAt.toISOString(),
                groups: groupIds,
            })

            setSuccessMessage(result.user_facing_message || 'Message scheduled successfully.')
            setShowSuccessModal(true)
            setIdea('')
            setMessage('')
            setDate('')
            setTime('')
            setSelectedGroups([])
        } catch (err) {
            console.error(err)
            setError('Failed to schedule message.')
        } finally {
            setIsScheduling(false)
        }
    }

    return (
        <>
            <div className="bg-white rounded-2xl shadow-md p-6 w-full max-w-md border border-gray-200 max-h-[76vh] overflow-y-auto">
                <div className="flex justify-between items-center mb-4">
                    <h2 className="text-xl font-semibold text-gray-800">Create New Message</h2>
                    <div className="flex items-center gap-2 text-sm">
                        <span className={mode === 'manual' ? 'font-semibold text-gray-800' : 'text-gray-500'}>Manual</span>
                        <label className="relative inline-flex items-center cursor-pointer">
                            <input
                                type="checkbox"
                                className="sr-only peer"
                                checked={mode === 'ai'}
                                onChange={() => setMode(prev => (prev === 'manual' ? 'ai' : 'manual'))}
                            />
                            <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:bg-gray-600"></div>
                            <div className="absolute left-1 top-1 bg-white w-4 h-4 rounded-full transition-transform peer-checked:translate-x-5"></div>
                        </label>
                        <span className={mode === 'ai' ? 'font-semibold text-gray-800' : 'text-gray-500'}>AI</span>
                    </div>
                </div>

                {mode === 'ai' && (
                    <div className="mb-4 space-y-2">
                        <label className="block text-sm font-medium text-gray-700">Message Idea</label>
                        <textarea
                            className="w-full border border-gray-300 rounded-xl p-3 text-sm focus:outline-none focus:ring-2 focus:ring-gray-500"
                            placeholder="Describe the message you want to send..."
                            rows={3}
                            value={idea}
                            onChange={e => setIdea(e.target.value)}
                        />
                        <button
                            onClick={handleGenerate}
                            disabled={isGenerating}
                            className="w-full mt-2 border-2 border-green-200 bg-gray-600 text-white py-2 rounded-xl font-medium text-sm hover:bg-gray-700 disabled:opacity-50"
                        >
                            {isGenerating ? 'Generating...' : 'Generate Message'}
                        </button>
                    </div>
                )}

                <div className="mb-4 mt-4">
                    <label className="block text-sm font-medium text-gray-700 mb-1">Message</label>
                    <textarea
                        className="w-full border border-gray-300 rounded-xl p-3 text-sm focus:outline-none focus:ring-2 focus:ring-gray-500"
                        placeholder="Type or edit your message here..."
                        maxLength={1000}
                        rows={4}
                        value={message}
                        onChange={e => setMessage(e.target.value)}
                    />
                    <div className="text-right text-xs text-gray-500 mt-1">{message.length}/1000</div>
                </div>

                <div className="mb-4">
                    <label className="block text-sm font-medium text-gray-700 mb-1">Schedule Time</label>
                    <div className="flex gap-3">
                        <input
                            type="date"
                            className="flex-1 border border-gray-300 p-2.5 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-gray-500"
                            value={date}
                            onChange={e => setDate(e.target.value)}
                        />
                        <input
                            type="time"
                            className="flex-1 border border-gray-300 p-2.5 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-gray-500"
                            value={time}
                            onChange={e => setTime(e.target.value)}
                        />
                    </div>
                </div>

                <div className="mb-4">
                    <GroupSelector selectedGroups={selectedGroups} onChange={setSelectedGroups} />
                    {selectedGroups.length > 0 && (
                        <div className="flex flex-wrap gap-2 mt-3">
                            {selectedGroups.map(g => (
                                <span
                                    key={g.id}
                                    className="bg-green-100 text-green-700 text-xs px-3 py-1 rounded-full font-medium"
                                >
                                    {g.name}
                                </span>
                            ))}
                        </div>
                    )}
                </div>

                {error && <p className="text-sm text-red-600 mb-2">{error}</p>}

                <button
                    onClick={handleSchedule}
                    disabled={isScheduling}
                    className="w-full border-2 border-green-200 bg-gray-600 text-white py-3 rounded-xl font-semibold text-sm hover:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-gray-400 transition disabled:opacity-50"
                >
                    {isScheduling ? 'Scheduling...' : 'Schedule Message'}
                </button>
            </div>

            {showSuccessModal && (
                <div
                    className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm"
                    onClick={() => setShowSuccessModal(false)}
                >
                    <div
                        className="bg-white p-6 rounded-2xl max-w-md w-full shadow-lg"
                        onClick={e => e.stopPropagation()}
                    >
                        <h3 className="text-lg font-semibold text-gray-800 mb-3">Message Scheduled 🎉</h3>
                        <p className="text-sm text-gray-700 whitespace-pre-line mb-4">{successMessage}</p>
                        <div className="flex justify-end">
                            <button
                                onClick={() => setShowSuccessModal(false)}
                                className="bg-gray-700 text-white px-4 py-2 rounded-lg text-sm hover:bg-gray-800"
                            >
                                Close
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </>
    )
}
