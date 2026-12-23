// VAULT Games - Supabase connection

const SUPABASE_URL =
  "https://iruioquwdggaptcblddm.supabase.co";

const SUPABASE_KEY =
"sb_publishable_j9DI9l0rN0NRGlEvdT9aoA_CWCvmnnb";

const vaultSupabase = window.supabase.createClient(
  SUPABASE_URL,
  SUPABASE_KEY
);
