import { formatDateTimeLocal } from "../../services/eventInstance/eventInstanceUtils.js";

export function fetchPresetTemplates() {
    const fiveMinutes = 5 * 60 * 1000;
    const now = new Date(
        Math.round(new Date().getTime() / fiveMinutes) * fiveMinutes,
    );
    const plus30 = new Date(now.getTime() + 30 * 24 * 60 * 60 * 1000);
    const plus90 = new Date(now.getTime() + 90 * 24 * 60 * 60 * 1000);
    const TEMPLATE_PRESETS = [
        {
            id: 9000,
            eventName: "Hackathon",
            eventDescription:
                "Competitors submit their project's name, code repository, and a demo video.",
            isActive: true,
            instanceName: "",
            startAt: formatDateTimeLocal(now),
            endAt: formatDateTimeLocal(plus90),
            preScoringEnabled: "no",
            preScoringStartAt: formatDateTimeLocal(plus30),
            preScoringEndAt: formatDateTimeLocal(plus30),
            location: "",
            status: "closed",
            timezone: Intl.DateTimeFormat().resolvedOptions().timeZone || "UTC",
            submissionOpenAt: formatDateTimeLocal(now),
            submissionCloseAt: formatDateTimeLocal(plus30),
            selectedTrackTypeIds: [],
        },
        {
            id: 9001,
            eventName: "Cook-off",
            eventDescription:
                "Competitors submit their entry name and table number.",
            isActive: true,
            instanceName: "",
            startAt: formatDateTimeLocal(now),
            endAt: formatDateTimeLocal(plus90),
            preScoringEnabled: "no",
            preScoringStartAt: formatDateTimeLocal(plus30),
            preScoringEndAt: formatDateTimeLocal(plus30),
            location: "",
            status: "closed",
            timezone: Intl.DateTimeFormat().resolvedOptions().timeZone || "UTC",
            submissionOpenAt: formatDateTimeLocal(now),
            submissionCloseAt: formatDateTimeLocal(plus30),
            selectedTrackTypeIds: [],
        },
    ];
    return TEMPLATE_PRESETS;
}
