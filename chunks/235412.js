(r.d(t, {
    Cu: () => u,
    w5: () => g,
    qy: () => A,
    z5: () => b,
    El: () => C,
    EP: () => S,
    kE: () => E,
    Xl: () => I,
    Y2: () => N,
}),
    r(321073));
var n = r(687813),
    a = r(151754),
    i = r.n(a);
function s(e) {
    return e.startsWith("cap-writer:");
}
function o(e, t) {
    let r = e.updatedAt - t.updatedAt;
    return 0 !== r ? r : e.logical - t.logical;
}
function l(e, t) {
    let r = e.context?.[t.clientId];
    return null != r && o(r, { updatedAt: t.updatedAt, logical: t.logical ?? 0 }) >= 0;
}
function c(e) {
    let t = { ...e.context };
    for (let r of Object.values(e.records)) {
        if (!s(r.clientId)) continue;
        let e = { updatedAt: r.updatedAt, logical: r.logical ?? 0 };
        (null == t[r.clientId] || o(e, t[r.clientId]) > 0) && (t[r.clientId] = e);
    }
    let r = Object.fromEntries(
        Object.entries(e.records).filter((e) => {
            let [, t] = e;
            return !t.deleted || !0 === t.legacy || !s(t.clientId);
        }),
    );
    return 0 === Object.keys(t).length ? { ...e, records: r } : { ...e, records: r, context: t };
}
var d = r(784976);
let u = 0x4000000,
    h = new Set(["__proto__", "prototype", "constructor"]);
function f(e) {
    return null != e && "object" == typeof e && !Array.isArray(e);
}
function y(e) {
    let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
    return (
        !(t > 32) &&
        (null === e ||
            "string" == typeof e ||
            "boolean" == typeof e ||
            ("number" == typeof e
                ? Number.isFinite(e)
                : Array.isArray(e)
                  ? e.every((e) => y(e, t + 1))
                  : !!f(e) &&
                    Object.entries(e).every((e) => {
                        let [r, n] = e;
                        return !h.has(r) && y(n, t + 1);
                    })))
    );
}
function p(e) {
    let t = JSON.parse(e);
    if (
        !Array.isArray(t) ||
        0 === t.length ||
        t.length > 32 ||
        t.some((e) => "string" != typeof e || e.length > u || h.has(e)) ||
        JSON.stringify(t) !== e
    )
        throw Error("Invalid Cap sync record path.");
    return t;
}
function m(e) {
    return Array.isArray(e)
        ? `[${e.map(m).join(",")}]`
        : f(e)
          ? `{${Object.keys(e)
                .sort()
                .map((t) => `${JSON.stringify(t)}:${m(e[t])}`)
                .join(",")}}`
          : JSON.stringify(e);
}
class g extends Error {
    schemaVersion;
    constructor(e) {
        (super(`Cap sync uses schema v${e}; update this client before syncing.`),
            (this.schemaVersion = e),
            (this.name = "NewerCapSyncSchemaError"));
    }
}
function w(e) {
    return null != e && (!0 === e.legacy || !s(e.clientId));
}
function v(e) {
    return JSON.parse(JSON.stringify(e));
}
function b(e, t) {
    return { schemaVersion: 5, accountId: e, configVersion: t, rev: 0, records: {} };
}
function E(e, t) {
    if (e.length > u || (0, n.strToU8)(e).byteLength > u) throw Error("Cap sync attachment is too large.");
    let r = JSON.parse(e);
    if (f(r) && r.accountId === t && "number" == typeof r.schemaVersion && r.schemaVersion > 5)
        throw new g(r.schemaVersion);
    if (
        !f(r) ||
        (1 !== r.schemaVersion &&
            2 !== r.schemaVersion &&
            3 !== r.schemaVersion &&
            4 !== r.schemaVersion &&
            5 !== r.schemaVersion) ||
        r.accountId !== t ||
        !Number.isSafeInteger(r.configVersion) ||
        r.configVersion < 0 ||
        !Number.isSafeInteger(r.rev) ||
        r.rev < 0 ||
        !f(r.records) ||
        Object.keys(r.records).length > 1e5
    )
        throw Error("Unsupported or invalid Cap sync document.");
    if (
        null != r.context &&
        (!f(r.context) ||
            Object.keys(r.context).length > 1e5 ||
            Object.entries(r.context).some((e) => {
                let [t, r] = e;
                return (
                    !s(t) ||
                    t.length > 128 ||
                    h.has(t) ||
                    !f(r) ||
                    !Number.isSafeInteger(r.updatedAt) ||
                    0 > Number(r.updatedAt) ||
                    !Number.isSafeInteger(r.logical) ||
                    0 > Number(r.logical)
                );
            }))
    )
        throw Error("Invalid Cap sync causal context.");
    for (let [e, t] of Object.entries(r.records))
        if (
            (p(e),
            !f(t) ||
                !Number.isSafeInteger(t.updatedAt) ||
                t.updatedAt < 0 ||
                (null != t.logical && (!Number.isSafeInteger(t.logical) || t.logical < 0)) ||
                "string" != typeof t.clientId ||
                0 === t.clientId.length ||
                t.clientId.length > 128 ||
                (null != t.legacy && !0 !== t.legacy) ||
                (null != t.deleted && "boolean" != typeof t.deleted) ||
                (!0 === t.deleted ? "value" in t : !("value" in t) || !y(t.value)))
        )
            throw Error("Invalid Cap sync record.");
    return r;
}
function A(e, t) {
    return E(m(e), t);
}
function I(e) {
    let t = m(e);
    return (E(t, e.accountId), t);
}
function S(e, t) {
    if (e.accountId !== t.accountId) throw Error("Cannot merge Cap sync documents from different accounts.");
    let r = { ...e.context };
    for (let [e, n] of Object.entries(t.context ?? {})) (null == r[e] || o(n, r[e]) > 0) && (r[e] = n);
    let n = {};
    for (let r of new Set([...Object.keys(e.records), ...Object.keys(t.records)])) {
        let a = e.records[r],
            o = t.records[r];
        if (null == a) l(e, o) || (n[r] = o);
        else if (null == o) l(t, a) || (n[r] = a);
        else {
            let e = (0, d.I)(
                r,
                a,
                o,
                0 >
                    (function (e, t) {
                        if (e.updatedAt !== t.updatedAt) return e.updatedAt - t.updatedAt;
                        if ((e.logical ?? 0) !== (t.logical ?? 0)) return (e.logical ?? 0) - (t.logical ?? 0);
                        if (e.clientId !== t.clientId) return e.clientId < t.clientId ? -1 : 1;
                        if (e.deleted === t.deleted && i()(e.value, t.value)) return 0;
                        let r = m(!0 === e.deleted ? { deleted: !0 } : { value: e.value }),
                            n = m(!0 === t.deleted ? { deleted: !0 } : { value: t.value });
                        return r === n ? 0 : r < n ? -1 : 1;
                    })(a, o)
                    ? o
                    : a,
            );
            s(e.clientId) && (w(a) || w(o)) ? (n[r] = { ...e, legacy: !0 }) : (n[r] = e);
        }
    }
    return c({
        ...e,
        schemaVersion: 5,
        configVersion: Math.max(e.configVersion, t.configVersion),
        rev: Math.max(e.rev, t.rev),
        records: n,
        ...(0 === Object.keys(r).length ? {} : { context: r }),
    });
}
function C(e) {
    let t = {};
    for (let [r, n] of Object.entries(e.records).sort((e, t) => {
        let [r, n] = e,
            [a, i] = t,
            s = n.updatedAt - i.updatedAt;
        return 0 !== s
            ? s
            : (n.logical ?? 0) !== (i.logical ?? 0)
              ? (n.logical ?? 0) - (i.logical ?? 0)
              : n.clientId !== i.clientId
                ? n.clientId < i.clientId
                    ? -1
                    : 1
                : n.deleted !== i.deleted
                  ? !0 === n.deleted
                      ? -1
                      : 1
                  : r < a
                    ? -1
                    : +(r !== a);
    })) {
        let e = p(r),
            a = t,
            i = !1,
            s = [];
        for (let t of e.slice(0, -1)) {
            if (!f(a[t])) {
                if (!0 === n.deleted) {
                    i = !0;
                    break;
                }
                a[t] = {};
            }
            (s.push({ target: a, key: t }), (a = a[t]));
        }
        if (i) continue;
        let o = e[e.length - 1];
        if (!0 === n.deleted)
            for (let e of (delete a[o], s.reverse())) {
                let t = e.target[e.key];
                if (!f(t) || 0 !== Object.keys(t).length) break;
                delete e.target[e.key];
            }
        else (f(n.value) && 0 === Object.keys(n.value).length && f(a[o])) || (a[o] = v(n.value));
    }
    return t;
}
let O = new Set([
    "projectContextDeliveries",
    "capRequests",
    "projects",
    "channels",
    "rememberedThreads",
    "githubTitleCache",
    "statusObservations",
    "manualStatuses",
    "subconversations",
]);
function M(e) {
    let t = !(arguments.length > 1) || void 0 === arguments[1] || arguments[1],
        r = {};
    for (let [n, a] of Object.entries(e)) {
        if (h.has(n)) throw Error("Invalid Cap sync namespace.");
        void 0 !== a &&
            (function e(n, a) {
                if (a.length > 32) throw Error("Cap sync state is too deeply nested.");
                if (
                    !(
                        "account" === a[0] &&
                        ((3 === a.length && O.has(a[1])) ||
                            ("threadDetails" === a[1] && 5 === a.length) ||
                            ("threadSummaries" === a[1] && "messages" === a[3] && 5 === a.length))
                    ) &&
                    f(n) &&
                    0 !== Object.keys(n).length
                )
                    for (let [t, r] of Object.entries(n)) {
                        if (h.has(t)) throw Error("Invalid Cap sync state key.");
                        void 0 !== r && e(r, [...a, t]);
                    }
                else {
                    if (t && !y(n)) throw Error("Cap sync state must be JSON.");
                    if (a.some((e) => e.length > u)) throw Error("Invalid Cap sync record path.");
                    r[JSON.stringify(a)] = n;
                }
            })(a, [n]);
    }
    return r;
}
function N(e, t, r) {
    let n = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Date.now(),
        a = arguments.length > 4 ? arguments[4] : void 0,
        s = a?.get(e.records) ?? M(C(e));
    a?.set(e.records, s);
    let o = M(t, !1),
        l = {},
        d = { ...e.records },
        u = n,
        h = 0;
    for (let t of [...Object.values(d), ...Object.values(e.context ?? {})])
        t.updatedAt > u
            ? ((u = t.updatedAt), (h = (t.logical ?? 0) + 1))
            : t.updatedAt === u && (h = Math.max(h, (t.logical ?? 0) + 1));
    for (let t of new Set([...Object.keys(s), ...Object.keys(o)]))
        if (t in o)
            if (t in s && i()(s[t], o[t])) l[t] = s[t];
            else {
                if (!y(o[t])) throw Error("Cap sync state must be JSON.");
                let n = v(o[t]);
                ((d[t] = {
                    updatedAt: u,
                    logical: h,
                    clientId: r,
                    value: n,
                    ...(w(e.records[t]) ? { legacy: !0 } : {}),
                }),
                    (l[t] = n));
            }
        else
            f(s[t]) && 0 === Object.keys(s[t]).length
                ? delete d[t]
                : (d[t] = {
                      updatedAt: u,
                      logical: h,
                      clientId: r,
                      deleted: !0,
                      ...(w(e.records[t]) ? { legacy: !0 } : {}),
                  });
    let p = c({ ...e, schemaVersion: 5, records: d });
    return (a?.set(p.records, l), p);
}
