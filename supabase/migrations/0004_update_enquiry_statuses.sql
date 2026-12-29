-- =============================================================================
-- Migration 0004: Align enquiry status constraint with Prompt 6 workflow
-- Allowed statuses: new, contacted, quoted, confirmed, completed, cancelled
-- =============================================================================

-- Map any legacy rows before replacing the CHECK constraint.
update public.enquiries set status = 'completed' where status = 'closed';
update public.enquiries set status = 'cancelled' where status = 'spam';

alter table public.enquiries
  drop constraint if exists enquiries_status_check;

alter table public.enquiries
  add constraint enquiries_status_check
  check (status in ('new', 'contacted', 'quoted', 'confirmed', 'completed', 'cancelled'));
