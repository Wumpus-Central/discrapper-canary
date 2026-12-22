var i = n(582128),
    r = n(506774),
    a = n(93136),
    s = n(17683),
    l = n(490203),
    o = n(545007),
    d = n(46653);
let u = "PhoenixInstallRollout",
    c = { ownerId: null, client: null, version: 0 },
    _ = new Set(),
    E = 0;
function f() {
    var e;
    let t = r.w.get(u);
    if ("object" != typeof t || null == t) return c;
    let { ownerId: n, client: i, version: s } = t,
        l = "string" == typeof n && "" !== n ? n : null;
    return {
        ownerId: l,
        client: null != l && ((e = i) === a.N.PHOENIX || e === a.N.LEGACY) ? e : null,
        version: "number" == typeof s && Number.isSafeInteger(s) && s >= 0 && s <= 0x7fffffff ? s : 0,
    };
}
function A(e) {
    return (_.add(e), () => _.delete(e));
}
n.d(
    t,
    {},
    {
        Xh: function () {
            return i.useSyncExternalStore(A, () => E);
        },
        _S: A,
        kh: function (e) {
            (r.w.set(u, { ownerId: e.ownerId, client: null != e.ownerId ? e.client : null, version: e.version }),
                (E += 1),
                _.forEach((e) => e()));
        },
        oD: function (e) {
            let t = d.default.getId();
            if (null == t || "" === t) return null;
            let { forcedClient: n, v: i } = (0, s.$)(t, e),
                r = f(),
                a = (0, l.EC)(r, i) ?? r;
            return (0, l.Ko)(a, t, n, o.E) ? n : null != a.ownerId ? a.client : null;
        },
        vl: f,
    },
);
