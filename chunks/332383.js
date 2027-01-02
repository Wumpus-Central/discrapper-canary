var l = n(582128),
    r = n(429582),
    i = n(484697),
    a = n(165610);
let s = new WeakSet(),
    o = new Set(),
    u = new Set(),
    c = 0;
function d(e) {
    return (u.add(e), () => u.delete(e));
}
function f() {
    return c;
}
function m() {
    for (let e of ((c += 1), u)) e();
}
function h(e) {
    let { iframeId: t, proxyTicketRefreshing: n } = e.data,
        l = null == t ? null : (0, i.fl)(t);
    return { loaded: !n && null != l && s.has(l), waitingOnUser: o.has(e.id), nativeView: null != l && (0, r.t8)(l) };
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
            o.has(e) !== t && (t ? o.add(e) : o.delete(e), m());
        },
    },
);
