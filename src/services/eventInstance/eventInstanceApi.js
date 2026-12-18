import { supabase } from "../../lib/supabaseClient.js";

const EVENT_INSTANCE_LIST_SELECT =
    "event_instance_id, event_id, name, start_at, end_at, pre_scoring_start_at, pre_scoring_end_at, location, status";

const EVENT_INSTANCE_DETAIL_SELECT =
    "event_instance_id, event_id, name, start_at, end_at, pre_scoring_start_at, pre_scoring_end_at, location, status, timezone, archived_at";

const EVENT_DETAIL_SELECT = "event_id, name, description, host_org, is_active";

const TRACK_SELECT =
    "track_id, name, track_type_id, submission_open_at, submission_close_at, scoring_open_at, scoring_close_at, display_order";

export async function fetchEventInstanceRows() {
    const { data, error } = await supabase
        .from("event_instance")
        .select(EVENT_INSTANCE_LIST_SELECT)
        .is("removed_at", null)
        .is("archived_at", null)
        .order("created_at", { ascending: false });

    if (error) throw error;
    return data ?? [];
}

export async function fetchArchivedEventInstanceRows() {
    const { data, error } = await supabase
        .from("event_instance")
        .select(EVENT_INSTANCE_LIST_SELECT)
        .is("removed_at", null)
        .not("archived_at", "is", null)
        .order("created_at", { ascending: false });

    if (error) throw error;
    return data ?? [];
}

export async function fetchEventByIds(eventIds) {
    if (!eventIds?.length) return [];

    const { data, error } = await supabase
        .from("event")
        .select(EVENT_DETAIL_SELECT)
        .in("event_id", eventIds);

    if (error) throw error;
    return data ?? [];
}

export async function fetchEventInstanceById(eventInstanceId) {
    const { data, error } = await supabase
        .from("event_instance")
        .select(EVENT_INSTANCE_DETAIL_SELECT)
        .eq("event_instance_id", eventInstanceId)
        .is("removed_at", null)
        .single();

    if (error) throw error;
    return data;
}

export async function fetchEventById(eventId) {
    const { data, error } = await supabase
        .from("event")
        .select(EVENT_DETAIL_SELECT)
        .eq("event_id", eventId)
        .single();

    if (error) throw error;
    return data;
}

export async function fetchTracksByEventInstanceId(eventInstanceId) {
    const { data, error } = await supabase
        .from("track")
        .select(TRACK_SELECT)
        .eq("event_instance_id", eventInstanceId)
        .order("display_order", { ascending: true });

    if (error) throw error;
    return data ?? [];
}

export async function findEventIdByName(eventName) {
    const { data, error } = await supabase
        .from("event")
        .select("event_id")
        .eq("name", eventName)
        .maybeSingle();

    if (error) throw error;
    return data?.event_id ?? null;
}

export async function createEvent(payload) {
    const { data, error } = await supabase
        .from("event")
        .insert(payload)
        .select("event_id")
        .single();

    if (error) throw error;
    return data.event_id;
}

export async function createEventInstance(payload) {
    const { data, error } = await supabase
        .from("event_instance")
        .insert(payload)
        .select("event_instance_id")
        .single();

    if (error) throw error;
    return data.event_instance_id;
}

export async function updateEventInstanceById(eventInstanceId, payload) {
    const { error } = await supabase
        .from("event_instance")
        .update(payload)
        .eq("event_instance_id", eventInstanceId);

    if (error) throw error;
}

export async function insertTracks(trackRows) {
    const { error } = await supabase.from("track").insert(trackRows);
    if (error) throw error;
}

// Calls the delete_event_instance database function, which removes the event
// instance and everything under it in one transaction (admin only).
export async function deleteEventInstanceAndData(eventInstanceId, confirmName) {
    const { data, error } = await supabase.rpc("delete_event_instance", {
        p_event_instance_id: eventInstanceId,
        p_confirm_name: confirmName,
    });

    if (error) throw error;
    return data;
}
