var i = n(855986),
    r = n(506774);
let a = "ConjurePinnedApps",
    s = /^[1-9]\d{0,19}$/,
    l = BigInt("18446744073709551615"),
    o = [];
function d() {
    let e = i.Ay.PersistedStore.migrateAndReadStoreState(a, null).state?.projectIdsByUser;
    if (null == e || "object" != typeof e) return {};
    let t = {};
    for (let [n, i] of Object.entries(e)) {
        if (!Array.isArray(i)) continue;
        let e = [...new Set(i.filter((e) => "string" == typeof e && e.length > 0))];
        e.length > 0 && (t[n] = e);
    }
    return t;
}
n.d(
    t,
    {},
    {
        Fb: function (e) {
            return d()[e] ?? o;
        },
        Je: function (e, t) {
            let n = d(),
                i = n[e];
            if (null == i) return !1;
            let s = i.filter((e) => !t.has(e));
            if (s.length === i.length) return !1;
            let l = { ...n };
            return (
                s.length > 0 ? (l[e] = s) : delete l[e],
                0 === Object.keys(l).length
                    ? r.w.remove(a)
                    : r.w.set(a, { _state: { projectIdsByUser: l }, _version: 0 }),
                !0
            );
        },
        sk: function (e) {
            return "string" == typeof e && s.test(e) && BigInt(e) <= l;
        },
    },
);
