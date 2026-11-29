var i = n(582128),
    r = n(429582),
    a = n(484697);
let s = new WeakSet(),
    l = new Set(),
    o = new Set(),
    d = 0;
function c(e) {
    return (o.add(e), () => o.delete(e));
}
function u() {
    return d;
}
function _() {
    for (let e of ((d += 1), o)) e();
}
n.d(
    t,
    {},
    {
        Nw: function (e) {
            s.has(e) || (s.add(e), _());
        },
        X7: function (e) {
            i.useSyncExternalStore(c, u);
            let { iframeId: t, proxyTicketRefreshing: n } = e.data,
                o = null == t ? null : (0, a.fl)(t);
            return {
                loaded: !n && null != o && s.has(o),
                waitingOnUser: l.has(e.id),
                nativeView: null != o && (0, r.t8)(o),
            };
        },
        hY: function (e, t) {
            l.has(e) !== t && (t ? l.add(e) : l.delete(e), _());
        },
    },
);
