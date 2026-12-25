function i(e, t) {
    if ("number" === e.type) {
        if ("number" == typeof t) return t;
        let e = String(t).trim();
        if ("" === e) return null;
        let n = Number(e.replace(",", "."));
        return Number.isFinite(n) ? n : void 0;
    }
    if (!0 === e.multiple) {
        let n = Array.isArray(t)
            ? t
            : String(t)
                  .split(/[\s,]+/)
                  .filter((e) => "" !== e);
        return 0 === n.length ? ("game" === e.type && Array.isArray(t) ? [] : null) : n;
    }
    return "string" == typeof t && "" === t.trim() ? null : t;
}
function s(e, t) {
    return JSON.stringify(e) === JSON.stringify(t);
}
function r(e, t) {
    return t ?? ("checkbox" !== e.type && null);
}
n.d(
    t,
    {},
    {
        Cv: function (e, t, n) {
            if (null == n) return [...t];
            let i = new Set(t.filter((e) => e.set).map((e) => e.name));
            for (let [e, t] of Object.entries(n)) null == t ? i.delete(e) : i.add(e);
            let s = e.filter((e) => "secret" === e.type).map((e) => e.key);
            return [
                ...s.map((e) => ({ name: e, set: i.has(e) })),
                ...[...i].filter((e) => !s.includes(e)).map((e) => ({ name: e, set: !0 })),
            ];
        },
        D1: function (e, t) {
            if (null == e) return;
            let n = new Set(t.filter((e) => e.set).map((e) => e.name));
            return e.map((e) => {
                let t = e.type.toUpperCase().replace(/-/g, "_");
                return { ...e, configured: n.has(`${t}_CLIENT_ID`) && n.has(`${t}_CLIENT_SECRET`) };
            });
        },
        DG: function (e, t) {
            let n = {};
            for (let [l, a] of Object.entries(t)) {
                let t = e?.schema.find((e) => e.key === l);
                if (null == t) continue;
                let u = i(t, a);
                void 0 === u || s(u, r(t, e?.values[l])) || (n[l] = u);
            }
            return Object.keys(n).length > 0 ? { values: n } : {};
        },
        L8: function (e, t, n) {
            let l = e?.schema.find((e) => e.key === t);
            if (null == l) return !1;
            let a = i(l, n);
            return void 0 !== a && s(a, r(l, e?.values[t]));
        },
        MQ: function (e, t) {
            let n = e.values[t.key];
            return null != n && "" !== n ? n : void 0;
        },
        OD: function (e, t, n) {
            let i = e?.schema.find((e) => e.key === t);
            if (null == i) return !1;
            let r = e?.values[t] ?? ("checkbox" !== i.type && "");
            return s(n, r) || ("string" == typeof n && "number" == typeof r && n === String(r));
        },
        Ui: i,
        mU: function (e, t) {
            if (0 === Object.keys(t).length) return {};
            let n = {};
            for (let [i, s] of Object.entries(t)) {
                if (null == s) continue;
                let t = e.find((e) => e.key === i)?.hosts;
                null != t && t.length > 0 && (n[i] = t);
            }
            return { secrets: t, ...(Object.keys(n).length > 0 ? { hosts: n } : {}) };
        },
        yj: function (e, t) {
            let n = { ...e };
            for (let [e, i] of Object.entries(t ?? {})) null == i ? delete n[e] : (n[e] = i);
            return n;
        },
    },
);
