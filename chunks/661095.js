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
function r(e, t) {
    return JSON.stringify(e) === JSON.stringify(t);
}
function s(e, t) {
    return t ?? ("checkbox" !== e.type && null);
}
n.d(
    t,
    {},
    {
        DG: function (e, t) {
            let n = {};
            for (let [l, a] of Object.entries(t)) {
                let t = e?.schema.find((e) => e.key === l);
                if (null == t) continue;
                let u = i(t, a);
                void 0 === u || r(u, s(t, e?.values[l])) || (n[l] = u);
            }
            return Object.keys(n).length > 0 ? { values: n } : {};
        },
        L8: function (e, t, n) {
            let l = e?.schema.find((e) => e.key === t);
            if (null == l) return !1;
            let a = i(l, n);
            return void 0 !== a && r(a, s(l, e?.values[t]));
        },
        MQ: function (e, t) {
            let n = e.values[t.key];
            return null != n && "" !== n ? n : void 0;
        },
        OD: function (e, t, n) {
            let i = e?.schema.find((e) => e.key === t);
            if (null == i) return !1;
            let s = e?.values[t] ?? ("checkbox" !== i.type && "");
            return r(n, s) || ("string" == typeof n && "number" == typeof s && n === String(s));
        },
        Ui: i,
        mU: function (e, t) {
            if (0 === Object.keys(t).length) return {};
            let n = {};
            for (let i of Object.keys(t)) {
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
