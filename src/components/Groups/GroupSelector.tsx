import { useEffect, useState } from 'react'
import { groupService } from '@src/api/groupService'
import { WhatsAppGroup } from '@src/types'
import { CheckCircle2 } from 'lucide-react'

type GroupSelectorProps = {
    selectedGroups: WhatsAppGroup[]
    onChange: (groups: WhatsAppGroup[]) => void
}

export function GroupSelector({ selectedGroups, onChange }: GroupSelectorProps) {
    const [groups, setGroups] = useState<WhatsAppGroup[]>([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState<string | null>(null)

    useEffect(() => {
        const fetchGroups = async () => {
            try {
                const data = await groupService.getGroups()
                setGroups(data)
            } catch (err: any) {
                setError('Failed to fetch groups')
            } finally {
                setLoading(false)
            }
        }

        fetchGroups()
    }, [])

    const isSelected = (group: WhatsAppGroup) =>
        selectedGroups.some((g) => g.id === group.id)

    const toggleGroup = (group: WhatsAppGroup) => {
        if (isSelected(group)) {
            onChange(selectedGroups.filter((g) => g.id !== group.id))
        } else {
            onChange([...selectedGroups, group])
        }
    }

    if (loading) return <p>Loading groups...</p>
    if (error) return <p className="text-red-500">{error}</p>

    return (
        <div className="space-y-3">
            <h2 className="text-sm font-medium text-gray-700 mb-1">Select Groups</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {groups.map((group) => {
                    const selected = isSelected(group)
                    return (
                        <div
                            key={group.id}
                            onClick={() => toggleGroup(group)}
                            className={`relative flex flex-col p-3 border rounded-xl cursor-pointer transition 
                                ${selected ? 'bg-gray-100 border-gray-400' : 'bg-white border-gray-200 hover:border-gray-300'}`}
                        >
                            {selected && (
                                <CheckCircle2
                                    className="absolute top-2 right-2 text-green-600 w-5 h-5"
                                    strokeWidth={2.5}
                                />
                            )}
                            <span className="text-sm font-medium text-gray-800">{group.name}</span>
                            <span className="text-xs text-gray-500">{group.phone_number}</span>
                        </div>
                    )
                })}
            </div>
        </div>
    )
}
