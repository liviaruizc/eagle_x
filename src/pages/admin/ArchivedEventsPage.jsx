import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import EventInstanceCard from "../../components/ui/EventInstanceCard.jsx";
import { fetchArchivedEventInstances } from "../../services/eventAdminService.js";

export default function ArchivedEventsPage() {
    const navigate = useNavigate();
    const [events, setEvents] = useState([]);
    const [eventsError, setEventsError] = useState("");

    useEffect(() => {
        const loadEvents = async () => {
            setEventsError("");
            try {
                const data = await fetchArchivedEventInstances();
                setEvents(data);
            } catch (error) {
                console.error(error);
                setEventsError("Could not load archived events from Supabase.");
            }
        };

        loadEvents();
    }, []);

    return (
        <div className="max-w-6xl mx-auto p-6">
            <div className="flex items-center justify-between mb-8">
                <h1 className="text-3xl font-bold text-[#004785]">
                    Archived Events
                </h1>
            </div>

            {eventsError && (
                <p className="text-sm text-red-600 mb-4">{eventsError}</p>
            )}

            {!events.length && !eventsError && (
                <p className="text-[#55616D] text-center py-10">
                    No archived events.
                </p>
            )}

            <ul className="grid gap-8 grid-cols-1 md:grid-cols-2 xl:grid-cols-3">
                {events.map((evt) => (
                    <EventInstanceCard
                        key={evt.id}
                        event={evt}
                        onClick={() => navigate(`/admin/events/${evt.id}`)}
                    />
                ))}
            </ul>
        </div>
    );
}
