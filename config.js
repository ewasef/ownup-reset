// Safe to commit: this is the anon/publishable key, the same one already
// compiled into the public OwnUp app bundle — it has no special access
// beyond what row-level security already allows any client. NOT the
// service_role key (that one stays in gitignored .secrets.env, never here).
window.OWNUP_RESET_CONFIG = {
  url: "https://ivojgrqyuyhlmiujpxor.supabase.co",
  anonKey: "sb_publishable_erLds7A33hHJ7X5xrdkyvg_lTc1nUBp",
};
