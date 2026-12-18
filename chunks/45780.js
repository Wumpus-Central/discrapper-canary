var e = n(855986),
    u = n(554146),
    s = n(594061),
    d = n(617617),
    c = n(129230),
    o = n(460288),
    r = n(652215),
    N = n(49999),
    S = n(355097);
function _(t, i) {
    let n = d.A.getDismissedGuildContent(i);
    return null != n && (0, o.c0)(n, t);
}
function l(t, i, n, e, d) {
    ((0, s.TG)(
        n,
        (e) => {
            let u = _(i, n);
            if ((t && u) || (!t && !u)) return !1;
            e.dismissedGuildContent = (t ? o.Vf : o.We)(e.dismissedGuildContent, i);
        },
        t ? S.Sb.INFREQUENT_USER_ACTION : S.Sb.FREQUENT_USER_ACTION,
    ),
        e &&
            c.default.track(r.HAw.DISMISSIBLE_CONTENT_DISMISSED, {
                type: u.V[i],
                guild_id: n,
                action: d ?? N.i.UNKNOWN,
            }));
}
n.d(
    i,
    {},
    {
        G$: function (t, i) {
            return (0, e.bG)([d.A], () => _(t, i));
        },
        _$: function (t, i, n, e) {
            l(!0, t, i, n, e);
        },
        hk: function (t, i) {
            l(!1, t, i);
        },
        zs: _,
    },
);
