import { /*useEffect,*/ useState } from "react";
import { useNavigate } from "react-router";
import Button from "../../components/ui/Button.jsx";
//import EventInstanceCard from "../../components/ui/EventInstanceCard.jsx";
import { fetchPresetTemplates } from "../../services/eventAdminService.js";
import { Card, CardBody, CardTitle } from "../../components/ui/Card.jsx";

export default function TemplatesPage() {
    const navigate = useNavigate();
    const [events, setEvents] = useState([]);
    const [eventsError, setEventsError] = useState("");

    async function loadEvents() {
        //setEventsError("");
        try {
            const data = await fetchPresetTemplates();
            setEvents(data);
        } catch (error) {
            console.error(error);
            setEventsError("Could not load templates.");
        }
    }
    loadEvents();

    return (
        <div className="max-w-6xl mx-auto p-6">
            <div className="mb-6">
                <Button variant="outline" onClick={() => navigate("/admin")}>
                    ← Back to Admin
                </Button>
            </div>
            <div className="flex items-center justify-between mb-8">
                <h1 className="text-3xl font-bold text-[#004785]">Templates</h1>
            </div>

            {eventsError && (
                <p className="text-sm text-red-600 mb-4">
                    Templates could not load properly.
                </p>
            )}

            {!events.length && !eventsError && (
                <p className="text-[#55616D] text-center py-10">
                    No templates yet.
                </p>
            )}

            <ul className="grid gap-8 grid-cols-1 md:grid-cols-2 xl:grid-cols-3">
                {events.map((evt) => (
                    <Card key={evt.eventName}>
                        <CardTitle>{evt.eventName}</CardTitle>
                        <CardBody>{evt.eventDescription}</CardBody>
                    </Card>
                    /*/<EventInstanceCard
                        key={evt.id}
                        event={evt}
                        onClick={() => navigate(`/admin/events/${evt.id}`)}
                        action={
                            <Button
                                variant="primary"
                                onClick={() =>
                                    navigate(`/admin/events/${evt.id}`)
                                }
                            >
                                Manage
                            </Button>
                        }
                    />
                    /*/
                ))}
            </ul>
        </div>
    );
}
