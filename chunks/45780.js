var l = n(855986),
    i = n(554146),
    r = n(594061),
    a = n(617617),
    s = n(129230),
    o = n(460288),
    u = n(652215),
    c = n(49999),
    d = n(355097);
function m(e, t) {
    let n = a.A.getDismissedGuildContent(t);
    return null != n && (0, o.c0)(n, e);
}
function f(e, t, n, l, a) {
    ((0, r.TG)(
        n,
        (l) => {
            let i = m(t, n);
            if ((e && i) || (!e && !i)) return !1;
            l.dismissedGuildContent = (e ? o.Vf : o.We)(l.dismissedGuildContent, t);
        },
        e ? d.Sb.INFREQUENT_USER_ACTION : d.Sb.FREQUENT_USER_ACTION,
    ),
        l &&
            s.default.track(u.HAw.DISMISSIBLE_CONTENT_DISMISSED, {
                type: i.V[t],
                guild_id: n,
                action: a ?? c.i.UNKNOWN,
            }));
}
n.d(
    t,
    {},
    {
        G$: function (e, t) {
            return (0, l.bG)([a.A], () => m(e, t));
        },
        _$: function (e, t, n, l) {
            f(!0, e, t, n, l);
        },
        hk: function (e, t) {
            f(!1, e, t);
        },
        zs: m,
    },
);
