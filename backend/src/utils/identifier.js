function normalizeIdentifier(value = '') {
  const trimmed = String(value).trim();
  if (!trimmed) return '';
  if (trimmed.includes('@')) return trimmed.toLowerCase();
  const compact = trimmed.replace(/[\s()-]/g, '');
  if (/^\+?91\d{10}$/.test(compact)) {
    return compact.slice(-10);
  }
  return compact;
}

function buildIdentifierQuery(identifier) {
  const clean = normalizeIdentifier(identifier);
  if (!clean) return null;
  return clean.includes('@') ? { email: clean } : { mobile: clean };
}

function createHttpError(status, message, code) {
  const err = new Error(message);
  err.status = status;
  if (code) err.code = code;
  return err;
}

function todayLabel() {
  return new Date().toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
}

module.exports = {
  normalizeIdentifier,
  buildIdentifierQuery,
  createHttpError,
  todayLabel,
};
