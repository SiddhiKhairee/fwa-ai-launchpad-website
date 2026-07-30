// Placeholder controller — swap in real persistence (DB) once decided.
const signups = [];

export function createSignup(req, res) {
  const { name, email } = req.body || {};

  if (!name || !email) {
    return res.status(400).json({ error: "name and email are required" });
  }

  const entry = { name, email, submittedAt: new Date().toISOString() };
  signups.push(entry);

  return res.status(201).json({ message: "Signup received", entry });
}
