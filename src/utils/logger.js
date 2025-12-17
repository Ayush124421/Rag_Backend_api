/**
 * Simple logger utility
 * Can be replaced with winston, pino, etc.
 */

const levels = {
  error: "❌",
  warn: "⚠️ ",
  info: "ℹ️ ",
  debug: "🐛"
};

function formatTimestamp() {
  return new Date().toISOString();
}

function log(level, message) {
  const timestamp = formatTimestamp();
  const icon = levels[level] || "📝";
  console.log(`${icon} [${timestamp}] [${level.toUpperCase()}] ${message}`);
}

module.exports = {
  error: (message) => log("error", message),
  warn: (message) => log("warn", message),
  info: (message) => log("info", message),
  debug: (message) => log("debug", message)
};