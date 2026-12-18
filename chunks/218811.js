var s = r(236272),
    n = r(825467);
let a = s.B,
    l = Symbol("invalidCapData"),
    i = new Set(["__proto__", "constructor", "prototype"]);
function u(e) {
    return null == e.$ref ? e : a[e.$ref];
}
function d(e, t) {
    let r = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
    if (r > 64) return !1;
    let s = u(t);
    return "const" in s
        ? e === s.const
        : null != s.anyOf
          ? s.anyOf.some((t) => d(e, t, r + 1))
          : null != s.allOf
            ? s.allOf.every((t) => d(e, t, r + 1))
            : "undefined" === s.type
              ? void 0 === e
              : "null" === s.type
                ? null === e
                : "array" === s.type
                  ? Array.isArray(e) &&
                    e.length >= (s.minItems ?? 0) &&
                    e.length <= (s.maxItems ?? 1 / 0) &&
                    e.every((e, t) => d(e, s.prefixItems?.[t] ?? s.items ?? {}, r + 1))
                  : "object" === s.type
                    ? (0, n.n)(e) &&
                      (s.required ?? []).every((t) => t in e) &&
                      Object.entries(e).every((e) => {
                          let [t, n] = e;
                          return !i.has(t) && d(n, s.properties?.[t] ?? s.additionalProperties ?? {}, r + 1);
                      })
                    : (null == s.type || typeof e === s.type) &&
                      (function e(t, r) {
                          return (
                              !(r > 64) &&
                              (null == t ||
                                  "string" == typeof t ||
                                  "boolean" == typeof t ||
                                  ("number" == typeof t
                                      ? Number.isFinite(t)
                                      : Array.isArray(t)
                                        ? t.every((t) => e(t, r + 1))
                                        : (0, n.n)(t) &&
                                          Object.entries(t).every((t) => {
                                              let [s, n] = t;
                                              return !i.has(s) && e(n, r + 1);
                                          })))
                          );
                      })(e, r);
}
function o(e) {
    return d(e, s.a.r8);
}
function c(e) {
    return d(e, s.a.As);
}
r.d(
    t,
    {},
    {
        Sl: o,
        ci: function (e) {
            let t = u(s.a.r8);
            function r(e, r) {
                if (!d(r, t.properties?.[e] ?? {})) throw Error("Invalid pending Cap account value");
            }
            for (let t of e.fields) {
                let e = void 0 === t.value ? void 0 : JSON.parse(t.value);
                if ("users" === t.key || ("version" === t.key && 3 !== e) || !d(e, {}))
                    throw Error("Invalid pending Cap snapshot value");
            }
            for (let s of e.accounts)
                if (!s.remove) {
                    for (let e of s.fields) r(e.key, void 0 === e.value ? void 0 : JSON.parse(e.value));
                    for (let [e, t] of Object.entries(s.collections)) t || r(e, void 0);
                    if (s.create) {
                        let e = new Set(s.fields.filter((e) => void 0 !== e.value).map((e) => e.key));
                        for (let [t, r] of Object.entries(s.collections)) r && e.add(t);
                        if ((t.required ?? []).some((t) => !e.has(t))) throw Error("Incomplete pending Cap account");
                    }
                }
            for (let t of e.records) void 0 !== t.value && r(t.collection, { [t.id]: JSON.parse(t.value) });
        },
        k9: c,
        kz: function (e, t) {
            let r = (function e(t, r, s) {
                let a = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
                if (a > 64) return l;
                if (d(t, r)) return t;
                let o = u(r);
                if (null != o.allOf) {
                    let r = t;
                    for (let t of o.allOf) if ((r = e(r, t, s, a + 1)) === l) return l;
                    return r;
                }
                if (null != o.anyOf) {
                    for (let r of o.anyOf) {
                        let n = e(t, r, s, a + 1);
                        if (n !== l) return n;
                    }
                    return l;
                }
                if ("array" === o.type && null != o.prefixItems) return l;
                if ("array" === o.type && Array.isArray(t))
                    return t.map((t) => e(t, o.items ?? {}, void 0, a + 1)).filter((e) => e !== l);
                if ("object" !== o.type || !(0, n.n)(t)) return l;
                let c = {};
                for (let [r, s] of Object.entries(t)) {
                    if (i.has(r)) continue;
                    let t = e(s, o.properties?.[r] ?? o.additionalProperties ?? {}, void 0, a + 1);
                    t !== l && (c[r] = t);
                }
                for (let e of o.required ?? [])
                    if (!(e in c))
                        if (null == s || !(e in s)) return l;
                        else c[e] = s[e];
                return c;
            })((0, n.n)(e) ? e : {}, s.a.r8, t);
            return o(r) ? r : t;
        },
        sm: function (e) {
            return d(e, s.a.Zq);
        },
        yD: function (e, t) {
            return c({ clientId: "validation", accounts: { [t]: e } });
        },
    },
);
