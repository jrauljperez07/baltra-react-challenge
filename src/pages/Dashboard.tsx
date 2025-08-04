import Footer from '@src/components/Footer/Footer'
import MessageComposer from '@src/components/MessageComposer/MessageComposer'
import ScheduledMessagesTable from '@src/components/ScheduledMessagesTable/ScheduledMessagesTable'

export default function Dashboard() {
    return (
        <div className="min-h-screen bg-gray-50 p-6 sm:p-8">
            <header className="flex flex-col items-center gap-2 mb-10">
                <div className="flex items-center gap-2 text-gray-800">
                    <h1 className="text-xl sm:text-2xl font-semibold tracking-tight">
                        WhatsApp Message Scheduler
                    </h1>
                </div>
                <p className="text-sm text-gray-500 text-center max-w-md">
                    Create, schedule, and manage automated messages for your WhatsApp groups.
                </p>
            </header>

            <main className="flex flex-col lg:flex-row gap-6 max-w-7xl mx-auto">
                <MessageComposer />
                <ScheduledMessagesTable />
            </main>

            <Footer />
        </div>
    )
}
