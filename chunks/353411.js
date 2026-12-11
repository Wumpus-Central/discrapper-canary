var i = n(582128),
    r = n(855986),
    a = n(451988),
    s = n(475743),
    l = n(46653),
    o = n(927813),
    d = n(427262),
    c = n(655116),
    u = n(160768),
    _ = n(341335),
    E = n(286617),
    A = n(533207),
    f = n(881335),
    h = n(272984);
let I = 30 * o.A.Millis.SECOND;
function p(e) {
    let { currentUserTrackId: t, syncingWithUser: n, syncingWithParty: r } = e,
        [l, o] = i.useState(!1),
        [d] = i.useState(() => new a.Ep()),
        c = (0, s.Ay)(t);
    i.useEffect(() => {
        l && (t !== c || n || r) && (o(!1), d.stop());
    }, [t, c, n, r, l, d]);
    let u = i.useCallback(() => {
            (o(!0), d.start(I, () => o(!1)));
        }, [d]),
        _ = i.useCallback(() => {
            (o(!1), d.stop());
        }, [d]);
    return (i.useEffect(() => () => d.stop(), [d]), { loading: l, startLoading: u, clearLoading: _ });
}
function m(e, t) {
    return (0, r.cf)([c.A, l.default], () => (0, E.A)(c.A, l.default, t, e), [e, t]);
}
n.d(
    t,
    {},
    {
        Gq: function (e, t, n) {
            let r = m(e, t),
                { notPlayable: a, syncingWithUser: s, syncingWithParty: l, isCurrentUser: o } = r,
                { loading: d, startLoading: c, clearLoading: E } = p(r),
                f = i.useCallback(() => {
                    (c(), (0, A.A)(r, h.Qp.EMBED_SYNC, n).catch(E));
                }, [r, n, c, E]);
            return {
                label: (0, u.A)(r, h.Qp.EMBED_SYNC),
                tooltip: (0, _.A)(r, h.Qp.EMBED_SYNC),
                disabled: !d && (o || s || l || a),
                loading: d,
                onClick: f,
                spotifyData: r,
            };
        },
        J$: function (e, t, n, r) {
            let a = r ?? d.Ay.getName(t),
                s = m(e, t),
                { notPlayable: l, syncingWithUser: o, syncingWithParty: c, isCurrentUser: E } = s,
                { loading: f, startLoading: I, clearLoading: g } = p(s),
                T = i.useCallback(() => {
                    (I(), (0, A.A)(s, h.Qp.USER_ACTIVITY_SYNC, n).catch(g));
                }, [s, n, I, g]);
            return {
                label: (0, u.A)(s, h.Qp.USER_ACTIVITY_SYNC),
                tooltip: (0, _.A)(s, h.Qp.USER_ACTIVITY_SYNC, a),
                disabled: !f && (l || E || o || c),
                loading: f,
                onClick: T,
                spotifyData: s,
            };
        },
        _B: function (e, t, n) {
            let r = m(e, t),
                { notPlayable: a, isCurrentUser: s, playingSameTrack: l } = r,
                { loading: o, startLoading: d, clearLoading: c } = p(r),
                E = i.useCallback(() => {
                    (d(), (0, f.A)(r, h.Qp.USER_ACTIVITY_PLAY, n).catch(c));
                }, [r, n, d, c]);
            return {
                label: (0, u.A)(r, h.Qp.USER_ACTIVITY_PLAY),
                tooltip: (0, _.A)(r, h.Qp.USER_ACTIVITY_PLAY),
                disabled: !o && (s || a || l),
                loading: o,
                onClick: E,
                spotifyData: r,
            };
        },
    },
);
