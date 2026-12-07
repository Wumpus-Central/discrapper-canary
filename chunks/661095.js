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
n.d(
    t,
    {},
    {
        DG: function (e, t) {
            let n = {};
            for (let [s, l] of Object.entries(t)) {
                var r;
                let t = e?.schema.find((e) => e.key === s);
                if (null == t) continue;
                let a = i(t, l);
                void 0 === a ||
                    ((r = e?.values[s] ?? ("checkbox" !== t.type && null)), JSON.stringify(a) === JSON.stringify(r)) ||
                    (n[s] = a);
            }
            return Object.keys(n).length > 0 ? { values: n } : {};
        },
        MQ: function (e, t) {
            let n = e.values[t.key];
            return null != n && "" !== n ? n : void 0;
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
