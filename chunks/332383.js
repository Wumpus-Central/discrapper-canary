var l = n(582128),
    r = n(429582),
    i = n(484697),
    a = n(165610);
let s = new WeakSet(),
    u = new Set(),
    o = new Set(),
    c = 0;
function d(e) {
    return (o.add(e), () => o.delete(e));
}
function f() {
    return c;
}
function m() {
    for (let e of ((c += 1), o)) e();
}
function h(e) {
    let { iframeId: t, proxyTicketRefreshing: n } = e.data,
        l = null == t ? null : (0, i.fl)(t);
    return { loaded: !n && null != l && s.has(l), waitingOnUser: u.has(e.id), nativeView: null != l && (0, r.t8)(l) };
}
n.d(
    t,
    {},
    {
        Fh: function (e, t) {
            return (
                l.useSyncExternalStore(d, f),
                e.every((e) => {
                    if (!(0, a.x1)(e)) return !1;
                    let { loaded: n, waitingOnUser: l } = h(e);
                    return n || (l && e.id !== t);
                })
            );
        },
        Nw: function (e) {
            s.has(e) || (s.add(e), m());
        },
        X7: function (e) {
            return (l.useSyncExternalStore(d, f), h(e));
        },
        hY: function (e, t) {
            u.has(e) !== t && (t ? u.add(e) : u.delete(e), m());
        },
    },
);
