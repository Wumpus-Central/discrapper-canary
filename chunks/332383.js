var i = n(582128),
    r = n(429582),
    a = n(484697),
    s = n(165610);
let l = new WeakSet(),
    o = new Set(),
    d = new Set(),
    c = 0;
function u(e) {
    return (d.add(e), () => d.delete(e));
}
function _() {
    return c;
}
function E() {
    for (let e of ((c += 1), d)) e();
}
function A(e) {
    let { iframeId: t, proxyTicketRefreshing: n } = e.data,
        i = null == t ? null : (0, a.fl)(t);
    return { loaded: !n && null != i && l.has(i), waitingOnUser: o.has(e.id), nativeView: null != i && (0, r.t8)(i) };
}
n.d(
    t,
    {},
    {
        Fh: function (e, t) {
            return (
                i.useSyncExternalStore(u, _),
                e.every((e) => {
                    if (!(0, s.x1)(e)) return !1;
                    let { loaded: n, waitingOnUser: i } = A(e);
                    return n || (i && e.id !== t);
                })
            );
        },
        Nw: function (e) {
            l.has(e) || (l.add(e), E());
        },
        X7: function (e) {
            return (i.useSyncExternalStore(u, _), A(e));
        },
        hY: function (e, t) {
            o.has(e) !== t && (t ? o.add(e) : o.delete(e), E());
        },
    },
);
