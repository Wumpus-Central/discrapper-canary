n.d(t, { J: () => F, A: () => B });
var i = n(477900),
    r = n(582128),
    a = n(83827),
    s = n(62617);
let l =
        "https://cdn.discordapp.com/assets/content/b68abdf7f0b79c135850ee225775b37bc5c0dacfb9b590bc3f1ea58db9cc936d.png",
    o = `${l} 1x, https://cdn.discordapp.com/assets/content/5809f70341bbef0e0ecb3f843e543908271bdf63dfb95ef89e61d9db1c84d1e9.png 2x, https://cdn.discordapp.com/assets/content/3a44b1a9c01ae23b5f8363cd164a8ca92a10d5170d80e89f2727b2a52a8a246e.png 3x`;
function d(e) {
    let { alt: t, ariaLabel: n, ariaHidden: a, role: d, width: c, height: u, className: _, style: E } = e,
        f = r.useMemo(
            () => (0, s.H)({ width: c, height: u, intrinsicWidth: 24, intrinsicHeight: 24, style: E }),
            [c, u, E],
        );
    return (0, i.jsx)("img", {
        style: f,
        src: l,
        srcSet: o,
        className: (0, s.Z)(_),
        alt: t,
        "aria-label": n,
        "aria-hidden": a,
        role: d ?? "img",
    });
}
d.asset = { kind: "illustration", width: 24, height: 24 };
var c = n(125858),
    u = n(855986),
    _ = n(534514),
    E = n(834730),
    f = n(43990),
    A = n(265872),
    h = n(939249),
    I = n(964486),
    p = n(421773),
    m = n(378570),
    g = n(71393),
    T = n(309010),
    S = n(287809),
    N = n(129230),
    C = n(562153),
    O = n(49303),
    R = n(313627),
    y = n(251812),
    L = n(927813),
    b = n(518782),
    D = n(914618),
    v = n(146587),
    P = n(32090),
    M = n(652215),
    U = n(746080),
    w = n(631949),
    G = n(318626);
function x(e) {
    let { variant: t, isStreak: n, placement: r } = e,
        s = "leader" === t ? a.t : n ? d : c.b,
        l = "badge" === r ? 16 : 48;
    return (0, i.jsx)(s, { width: l, height: l, alt: "", ariaHidden: !0 });
}
function k(e) {
    let {
            guildId: t,
            userId: n,
            onClose: r,
            onMouseEnter: a,
            onMouseLeave: s,
            variant: l,
            isStreak: o,
            statName: d,
            title: c,
            detailText: A,
        } = e,
        h = (0, u.bG)([T.Ay], () => T.Ay.getChannelId(t)),
        p = (0, u.bG)([S.default], () => S.default.getUser(n)),
        g = C.Ay.useName(t, h, p),
        R = "winner" === l ? "Leaderboard Winner Badge Popout" : "Leaderboard Leader Badge Popout";
    (0, I.Ay)(() => {
        N.default.track(M.HAw.OPEN_POPOUT, { type: R, guild_id: t, channel_id: h });
    });
    let y =
        "winner" === l
            ? v.intl.formatToPlainString(v.t["LRh/OJ"], { username: g, statName: d })
            : v.intl.formatToPlainString(D.default.HervnJ, { username: g, statName: d });
    return (0, i.jsxs)("div", {
        role: "dialog",
        "aria-label": y,
        className: w.Nr,
        onMouseEnter: a,
        onMouseLeave: s,
        children: [
            (0, i.jsxs)("div", {
                className: w.rb,
                children: [
                    (0, i.jsx)(x, { variant: l, isStreak: o, placement: "card" }),
                    (0, i.jsxs)("div", {
                        className: w.C,
                        children: [
                            (0, i.jsx)(_.D, { variant: "heading-sm/semibold", children: c }),
                            null != A
                                ? (0, i.jsx)(E.E, { variant: "body-sm/normal", color: "text-muted", children: A })
                                : null,
                        ],
                    }),
                ],
            }),
            (0, i.jsx)("div", {
                "data-button-hoisted-classname-wrapper": !0,
                children: (0, i.jsx)(f.$, {
                    variant: "secondary",
                    size: "sm",
                    text: v.intl.string(D.default.npZ6IB),
                    fullWidth: !0,
                    onClick: function () {
                        (r(),
                            (0, O.jb)(t, "winner" === l ? O.Rk.WINNER_BADGE : O.Rk.LEADER_BADGE),
                            (0, m.vn)(t, U.VV.GUILD_SPACE, { source: R }));
                    },
                }),
            }),
        ],
    });
}
function F(e) {
    let { guildId: t, userId: n, winnerData: a, leaderData: s } = e,
        l = (0, u.bG)([g.A], () => g.A.getGuild(t), [t]),
        o = (0, R.mN)(l),
        d = null != l && (0, R.W8)(l, o),
        c = r.useRef(null),
        { isHovered: _, setIsHovered: E, onMouseEnter: f, onMouseLeave: I, cancelTimers: m } = (0, p.A)(200, 100),
        T = r.useCallback(() => {
            (m(), E(!1));
        }, [m, E]),
        S = r.useCallback(
            (e) => {
                (e.preventDefault(), e.stopPropagation(), m(), E(!_));
            },
            [m, _, E],
        ),
        N = (function (e, t) {
            if (null != e) {
                let t = (0, y.K)(e.winningStat).name,
                    n = (e.winningStreak ?? 0) > 1;
                return {
                    variant: "winner",
                    isStreak: n,
                    statName: t,
                    title: n ? v.intl.string(D.default["/Z2sDF"]) : t,
                    detailText: (function (e) {
                        let t = e.winningStreak ?? 0;
                        if (t > 1) return v.intl.formatToPlainString(D.default["ZCFDN+"], { streakCount: t });
                        let n = e.winningValue;
                        if (null == n || !Number.isFinite(n) || n < 0) return null;
                        switch (e.winningStat) {
                            case b.RE.GAMING_LEADERBOARD_STAT_HOURS_PLAYED: {
                                let e = Math.floor(n / L.A.Millis.MINUTE),
                                    t = Math.floor(e / L.A.Minutes.HOUR),
                                    i = e % L.A.Minutes.HOUR;
                                if (0 === t) return v.intl.formatToPlainString(D.default["/272et"], { minutes: i });
                                return v.intl.formatToPlainString(D.default.GC7N5H, { hours: t, minutes: i });
                            }
                            case b.RE.GAMING_LEADERBOARD_STAT_DAYS_PLAYED:
                                return v.intl.formatToPlainString(D.default.IXdbVJ, { days: n });
                            case b.RE.GAMING_LEADERBOARD_STAT_UNIQUE_GAMES_PLAYED:
                                return v.intl.formatToPlainString(D.default["/VAMco"], { count: n });
                            default:
                                return null;
                        }
                    })(e),
                };
            }
            if (null != t) {
                let e = (0, y.K)(t.currentLeaderStat).name;
                return {
                    variant: "leader",
                    isStreak: !1,
                    statName: e,
                    title: e,
                    detailText: v.intl.string(D.default.jCZgxQ),
                };
            }
            return null;
        })(a, s);
    if (null == N || !d) return null;
    let { variant: C, isStreak: O, title: P, detailText: M } = N,
        U = null != M ? `${P}. ${M}` : P;
    return (0, i.jsx)(A.Y, {
        targetElementRef: c,
        animation: A.Y.Animation.TRANSLATE,
        align: "center",
        autoInvert: !0,
        nudgeAlignIntoViewport: !0,
        position: "top",
        shouldShow: _ && d,
        onRequestClose: T,
        renderPopout: (e) => {
            let { closePopout: r } = e;
            return (0, i.jsx)(k, { guildId: t, userId: n, onClose: r, onMouseEnter: f, onMouseLeave: I, ...N });
        },
        children: () =>
            (0, i.jsx)(h.D, {
                tag: "span",
                innerRef: c,
                className: G.UT,
                "aria-label": U,
                "aria-haspopup": "dialog",
                "aria-expanded": _ && d,
                onClick: S,
                onMouseEnter: f,
                onMouseLeave: I,
                children: (0, i.jsx)(x, { variant: C, isStreak: O, placement: "badge" }),
            }),
    });
}
function B(e) {
    let { guildId: t, userId: n } = e,
        r = (0, P.Ay)(t, n),
        a = (0, P.iW)(t, n);
    return (0, i.jsx)(F, { guildId: t, userId: n, winnerData: r, leaderData: a });
}
