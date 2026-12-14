const BLOCKED = new Set(['__proto__', 'constructor', 'prototype']);
const isObj = (v) => v && typeof v === 'object' && !Array.isArray(v);

/** Deep-merge `saved` over `defaults`. Arrays are replaced, never merged. Safe against prototype pollution. */
export function deepMerge(defaults, saved) {
  if (!isObj(defaults)) return saved === undefined ? defaults : saved;
  const out = {};
  for (const k of Object.keys(defaults)) out[k] = defaults[k];
  if (!isObj(saved)) return out;
  for (const k of Object.keys(saved)) {
    if (BLOCKED.has(k)) continue;
    const dv = defaults[k];
    const sv = saved[k];
    if (isObj(dv) && isObj(sv)) out[k] = deepMerge(dv, sv);
    else if (isObj(sv) && dv === undefined) out[k] = deepMerge({}, sv);
    else if (sv !== undefined) out[k] = sv;
  }
  return out;
}
