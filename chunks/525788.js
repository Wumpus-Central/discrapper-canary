var i = n(477900),
    r = n(582128),
    a = n(503698),
    s = n.n(a),
    l = n(435558),
    o = n.n(l),
    d = n(855986),
    u = n(451988),
    c = n(305866),
    _ = n(516521),
    E = n(534514),
    f = n(866665),
    A = n(39623),
    h = n(97808),
    I = n(778712),
    p = n(954040),
    m = n(442433),
    g = n(820284),
    T = n(942857),
    S = n(538451),
    N = n(616356),
    C = n(287809),
    O = n(403362),
    R = n(562153),
    y = n(806931),
    L = n(652215),
    b = n(146587),
    D = n(552244);
function v(e, t) {
    switch (e) {
        case y.lp.ACTIVITY:
            return b.intl.formatToPlainString(b.t.TCM94S, { numUsers: t });
        case y.lp.STREAM:
            return b.intl.formatToPlainString(b.t.BR7Tno, { numViewers: t });
        default:
            throw Error("Unknown participant type.");
    }
}
function P(e) {
    let { users: t, disableInteraction: n, guildId: r, participantType: a, channelId: l, handleUserContextMenu: o } = e,
        d = v(a, t.length);
    return (0, i.jsx)(c.l, {
        "aria-label": d,
        className: D.XM,
        children: (0, i.jsxs)(_.Ch, {
            className: D.XG,
            disableFocusRingScope: !0,
            children: [
                (0, i.jsx)(E.D, { variant: "body-xs/semibold", className: D.o, children: d }),
                (0, i.jsx)("div", {
                    children: t.map((e) =>
                        (0, i.jsx)(
                            S.A,
                            {
                                user: e,
                                guildId: r ?? void 0,
                                channelId: l,
                                nick: R.Ay.getNickname(r, l, e),
                                className: s()(D.kp, { [D.YR]: n }),
                                textClassName: D.vc,
                                disablePopout: n,
                                onContextMenu: (t) => (n ? null : o(t, e)),
                            },
                            e.id,
                        ),
                    ),
                }),
            ],
        }),
    });
}
function M(e) {
    let { users: t, guildId: n, channelId: r, maxVisibleUsers: a = 3, className: l, participantType: o } = e,
        d = v(o, t.length),
        u =
            t.length < a
                ? b.intl.format(b.t["A+bT9O"], {
                      users: t.length,
                      user1: R.Ay.getName(n, r, t[0]),
                      user2: R.Ay.getName(n, r, t[1]),
                      commaSeparatedUsers: t
                          .slice(0, t.length - 1)
                          .map((e) => R.Ay.getName(n, r, e))
                          .join(", "),
                      lastUser: R.Ay.getName(n, r, t[t.length - 1]),
                  })
                : d;
    return (0, i.jsx)(f.m, {
        text: u,
        children: (0, i.jsxs)("div", {
            className: s()(D.Mj, l),
            children: [
                (0, i.jsx)(A.EyeIcon, { size: "xs", color: "currentColor", className: D.N0 }),
                (0, i.jsx)("span", { "aria-hidden": "true", children: t.length }),
            ],
        }),
    });
}
let U = [];
n.d(
    t,
    {},
    {
        A: function (e) {
            let {
                    channelId: t,
                    guildId: a,
                    participant: l,
                    className: c,
                    compact: _ = !1,
                    disableInteraction: E = !1,
                    maxVisibleUsers: f = 3,
                } = e,
                A = r.useRef(null),
                S = (0, T.A)(),
                [R, b] = r.useState(!1),
                v = r.useRef(new u.J_(150, () => b(!1))),
                w = (0, d.yK)(
                    [N.A, C.default],
                    () => {
                        if (l.type === y.lp.STREAM) {
                            let e = N.A.getViewerIds(l.id);
                            return e.length > 0 ? e.map((e) => C.default.getUser(e)).filter(O.Vq) : U;
                        }
                        return l.type === y.lp.ACTIVITY && l.participants.length > 0
                            ? Array.from(l.participants)
                                  .map((e) => C.default.getUser(e.userId))
                                  .filter(O.Vq)
                            : U;
                    },
                    [l],
                );
            r.useEffect(() => {
                S && (v.current.cancel(), b(!1));
            }, [S]);
            let G = r.useCallback(() => {
                    (v.current.cancel(), b(!0));
                }, []),
                x = r.useCallback(() => {
                    v.current.delay();
                }, []),
                k = r.useCallback(
                    (e, t) => {
                        (G(),
                            (0, m.L3)(
                                e,
                                async () => {
                                    let { default: e } = await Promise.all([
                                        n.e(790484),
                                        n.e(463317),
                                        n.e(399082),
                                        n.e(869316),
                                        n.e(723625),
                                        n.e(776273),
                                        n.e(893190),
                                        n.e(189673),
                                        n.e(936320),
                                        n.e(797558),
                                        n.e(576432),
                                        n.e(229787),
                                        n.e(451162),
                                        n.e(576665),
                                        n.e(194667),
                                        n.e(715038),
                                        n.e(624198),
                                        n.e(752516),
                                        n.e(60086),
                                        n.e(825486),
                                        n.e(856753),
                                        n.e(834552),
                                        n.e(708757),
                                        n.e(242204),
                                        n.e(349644),
                                        n.e(854037),
                                        n.e(172883),
                                        n.e(169103),
                                        n.e(532418),
                                    ]).then(n.bind(n, 668569));
                                    return (n) => (0, i.jsx)(e, { ...n, user: t });
                                },
                                { onClose: x },
                            ));
                    },
                    [x, G],
                );
            if (0 === w.length) return null;
            if (_)
                return (0, i.jsx)(M, {
                    maxVisibleUsers: f,
                    users: w,
                    guildId: a,
                    channelId: t,
                    className: c,
                    participantType: l.type,
                });
            let F = o()(w)
                .take(f)
                .map((e) =>
                    (0, i.jsx)(
                        h.eu,
                        { src: e.getAvatarURL(a, 24), "aria-label": e.username, size: I._3.SIZE_24, className: D.lJ },
                        e.id,
                    ),
                )
                .value();
            return (
                w.length > f &&
                    (F[F.length - 1] = (0, i.jsxs)(
                        "div",
                        { className: D.ju, children: ["+", w.length - f + 1] },
                        "overflow",
                    )),
                (0, i.jsx)(g.A, {
                    section: L.JJy.STREAM_VIEWER_POPOUT,
                    children: (0, i.jsx)("div", {
                        onMouseEnter: G,
                        onMouseLeave: x,
                        children: (0, i.jsx)(p.Y, {
                            targetElementRef: A,
                            renderPopout: () =>
                                (0, i.jsx)(P, {
                                    participantType: l.type,
                                    handleUserContextMenu: k,
                                    guildId: a,
                                    channelId: t,
                                    users: w,
                                    disableInteraction: E,
                                }),
                            shouldShow: R && !S,
                            position: "top",
                            children: () => (0, i.jsx)("div", { ref: A, className: s()(D.Mj, c), children: F }),
                        }),
                    }),
                })
            );
        },
    },
);
