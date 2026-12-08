const info = (...values) => console.info("[info]", ...values);
const warn = (...values) => console.warn("[warn]", ...values);
const error = (...values) => console.error("[error]", ...values);

module.exports = { info, warn, error };
