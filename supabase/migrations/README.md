# Migrations

Run these in order in the Supabase Dashboard → SQL Editor.

## removed_at vs archived_at (event_instance)

**removed_at** = deleted. Set only by the `delete_event_instance()` function
(admin + typed confirm-name required). Never shows up anywhere in the app, including the Archived page.

**archived_at** = hidden, not deleted. Set directly from the Archive button on the event details page. Hidden from the normal event list, but still visible on the Archived page and can be un-archived at any time.

If `removed_at` is set, `archived_at` doesn't matter — the event is gone either way.