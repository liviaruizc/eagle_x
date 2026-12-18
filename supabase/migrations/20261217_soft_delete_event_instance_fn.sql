-- ============================================================
-- FGCU Eagle-X Scoring System — Soft-Delete Event Instance
-- Run this in: Supabase Dashboard → SQL Editor → New query
-- Safe to re-run: the column add is guarded and the function is
-- replaced.
-- Requires public.is_admin() from 20260408_rls_policies.sql.
-- ============================================================

BEGIN;

-- ============================================================
-- SECTION 1: REMOVED_AT COLUMN
--
-- Nothing is ever deleted from the database. A deleted event
-- instance is just hidden by setting removed_at. Kept separate
-- from the archived_at column planned for the archive feature:
-- removed events never show anywhere in the app, archived events
-- stay visible.
-- ============================================================

ALTER TABLE public.event_instance ADD COLUMN IF NOT EXISTS removed_at timestamptz;


-- ============================================================
-- SECTION 2: DELETE_EVENT_INSTANCE
--
-- Same name, parameters, admin check, and confirm-name check as
-- the original delete_event_instance (20261113). Instead of
-- deleting the event instance and its child rows, it marks the
-- event instance removed. Nothing under it needs its own flag;
-- it's hidden because the event instance is.
-- ============================================================

CREATE OR REPLACE FUNCTION public.delete_event_instance(
  p_event_instance_id bigint,
  p_confirm_name      text
)
RETURNS jsonb
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_name text;
BEGIN
  -- SECURITY DEFINER bypasses RLS, so this check is the only access control.
  IF NOT public.is_admin() THEN
    RAISE EXCEPTION 'Only admins can delete an event.'
      USING ERRCODE = '42501';
  END IF;

  SELECT name
    INTO v_name
    FROM public.event_instance
   WHERE event_instance_id = p_event_instance_id
     FOR UPDATE;

  IF NOT FOUND THEN
    RAISE EXCEPTION 'Event instance % was not found.', p_event_instance_id
      USING ERRCODE = 'P0002';
  END IF;

  -- Checked here so the typed-name confirmation cannot be skipped by
  -- calling the function directly.
  IF p_confirm_name IS DISTINCT FROM v_name THEN
    RAISE EXCEPTION 'The confirmation name does not match the event name.'
      USING ERRCODE = '22023';
  END IF;

  UPDATE public.event_instance
     SET removed_at = now()
   WHERE event_instance_id = p_event_instance_id;

  RETURN jsonb_build_object(
    'event_instance_id', p_event_instance_id,
    'name',              v_name
  );
END;
$$;


-- ============================================================
-- SECTION 3: PERMISSIONS
--
-- New functions are executable by PUBLIC and anon by default.
-- Restrict to authenticated users; is_admin() limits it to admins.
-- ============================================================

REVOKE ALL ON FUNCTION public.delete_event_instance(bigint, text) FROM PUBLIC;
REVOKE ALL ON FUNCTION public.delete_event_instance(bigint, text) FROM anon;
GRANT EXECUTE ON FUNCTION public.delete_event_instance(bigint, text) TO authenticated;

COMMIT;
