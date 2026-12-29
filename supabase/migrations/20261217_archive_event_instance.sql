-- ============================================================
-- FGCU Eagle-X Scoring System — Archive Event Instance
-- Run this in: Supabase Dashboard → SQL Editor → New query
-- Safe to re-run: the column add is guarded.
-- ============================================================

BEGIN;

-- ============================================================
-- SECTION 1: ARCHIVED_AT COLUMN
--
-- Archived events are hidden from the normal event list but can
-- still be viewed from the Archived page. Separate from
-- removed_at: a removed event never shows anywhere, archived or
-- not. Admins already have ALL access to event_instance via the
-- event_instance_admin_write RLS policy (20260408_rls_policies.sql),
-- so no new function is needed to set this column.
-- ============================================================

ALTER TABLE public.event_instance ADD COLUMN IF NOT EXISTS archived_at timestamptz;

COMMIT;
