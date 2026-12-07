-- REVIEW ONLY: this file is not executed by application startup, builds or tests.
-- Apply to an explicitly authorized target using its migration owner, never the runtime DML role.
-- App Store Server Notifications V2 (POST /api/billing/appstore/notifications).
-- Non-personal fields only: no appAccountToken, originalTransactionId, transactionId or user id.
CREATE TABLE IF NOT EXISTS appstore_notification (
  notification_uuid text PRIMARY KEY,
  notification_type text NOT NULL,
  subtype text,
  bundle_id text NOT NULL,
  environment text NOT NULL CHECK (environment IN ('Production','Sandbox')),
  signed_date timestamptz NOT NULL,
  product_id text,
  price bigint,
  currency text,
  purchase_date timestamptz,
  original_purchase_date timestamptz,
  offer_type integer,
  offer_discount_type text,
  is_trial boolean NOT NULL DEFAULT false,
  transaction_reason text,
  received_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS appstore_notification_signed ON appstore_notification(environment,bundle_id,signed_date);
