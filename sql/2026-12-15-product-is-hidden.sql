-- Registro: já aplicado em produção (Neon).
ALTER TABLE product ADD COLUMN IF NOT EXISTS is_hidden boolean NOT NULL DEFAULT false;
