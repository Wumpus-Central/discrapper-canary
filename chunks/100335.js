var i = n(477900),
    l = n(582128),
    r = n(83827),
    a = n(665902),
    s = n(125858),
    o = n(855986),
    u = n(534514),
    d = n(834730),
    c = n(43990),
    m = n(265872),
    f = n(939249),
    h = n(964486),
    p = n(421773),
    A = n(378570),
    E = n(71393),
    g = n(309010),
    j = n(287809),
    v = n(129230),
    x = n(562153),
    b = n(49303),
    I = n(313627),
    _ = n(251812),
    y = n(651026),
    T = n(32090),
    N = n(652215),
    L = n(746080),
    P = n(925440),
    S = n(146587),
    C = n(631949),
    U = n(318626);
function k(e) {
    let { variant: t, isStreak: n, placement: l } = e,
        o = "leader" === t ? r.t : n ? a.m : s.b,
        u = "badge" === l ? 16 : 48;
    return (0, i.jsx)(o, { width: u, height: u, alt: "", ariaHidden: !0 });
}
function O(e) {
    let {
            guildId: t,
            userId: n,
            onClose: l,
            onMouseEnter: r,
            onMouseLeave: a,
            variant: s,
            isStreak: m,
            statName: f,
            title: p,
            detailText: E,
        } = e,
        I = (0, o.bG)([g.Ay], () => g.Ay.getChannelId(t)),
        _ = (0, o.bG)([j.default], () => j.default.getUser(n)),
        y = x.Ay.useName(t, I, _),
        T = "winner" === s ? "Leaderboard Winner Badge Popout" : "Leaderboard Leader Badge Popout";
    (0, h.Ay)(() => {
        v.default.track(N.HAw.OPEN_POPOUT, { type: T, guild_id: t, channel_id: I });
    });
    let U =
        "winner" === s
            ? S.intl.formatToPlainString(S.t["LRh/OJ"], { username: y, statName: f })
            : S.intl.formatToPlainString(P.default.HervnJ, { username: y, statName: f });
    return (0, i.jsxs)("div", {
        role: "dialog",
        "aria-label": U,
        className: C.Nr,
        onMouseEnter: r,
        onMouseLeave: a,
        children: [
            (0, i.jsxs)("div", {
                className: C.rb,
                children: [
                    (0, i.jsx)(k, { variant: s, isStreak: m, placement: "card" }),
                    (0, i.jsxs)("div", {
                        className: C.C,
                        children: [
                            (0, i.jsx)(u.D, { variant: "heading-sm/semibold", children: p }),
                            null != E
                                ? (0, i.jsx)(d.E, { variant: "body-sm/normal", color: "text-muted", children: E })
                                : null,
                        ],
                    }),
                ],
            }),
            (0, i.jsx)("div", {
                "data-button-hoisted-classname-wrapper": !0,
                children: (0, i.jsx)(c.$, {
                    variant: "secondary",
                    size: "sm",
                    text: S.intl.string(P.default.npZ6IB),
                    fullWidth: !0,
                    onClick: function () {
                        (l(),
                            (0, b.jb)(t, "winner" === s ? b.Rk.WINNER_BADGE : b.Rk.LEADER_BADGE),
                            (0, A.vn)(t, L.VV.GUILD_SPACE, { source: T }));
                    },
                }),
            }),
        ],
    });
}
function w(e) {
    let { guildId: t, userId: n, winnerData: r, leaderData: a } = e,
        s = (0, o.bG)([E.A], () => E.A.getGuild(t), [t]),
        u = (0, I.mN)(s),
        d = null != s && (0, I.W8)(s, u),
        c = l.useRef(null),
        { isHovered: h, setIsHovered: A, onMouseEnter: g, onMouseLeave: j, cancelTimers: v } = (0, p.A)(200, 100),
        x = l.useCallback(() => {
            (v(), A(!1));
        }, [v, A]),
        b = l.useCallback(
            (e) => {
                (e.preventDefault(), e.stopPropagation(), v(), A(!h));
            },
            [v, h, A],
        ),
        T = (function (e, t) {
            if (null != e) {
                let t = (0, _.K)(e.winningStat).name,
                    n = (e.winningStreak ?? 0) > 1;
                return {
                    variant: "winner",
                    isStreak: n,
                    statName: t,
                    title: n ? S.intl.string(P.default["/Z2sDF"]) : t,
                    detailText: (0, y.Hc)(e),
                };
            }
            if (null != t) {
                let e = (0, _.K)(t.currentLeaderStat).name;
                return { variant: "leader", isStreak: !1, statName: e, title: e, detailText: (0, y.Xf)() };
            }
            return null;
        })(r, a);
    if (null == T || !d) return null;
    let { variant: N, isStreak: L, title: C, detailText: w } = T,
        R = null != w ? `${C}. ${w}` : C;
    return (0, i.jsx)(m.Y, {
        targetElementRef: c,
        animation: m.Y.Animation.TRANSLATE,
        align: "center",
        autoInvert: !0,
        nudgeAlignIntoViewport: !0,
        position: "top",
        shouldShow: h && d,
        onRequestClose: x,
        renderPopout: (e) => {
            let { closePopout: l } = e;
            return (0, i.jsx)(O, { guildId: t, userId: n, onClose: l, onMouseEnter: g, onMouseLeave: j, ...T });
        },
        children: () =>
            (0, i.jsx)(f.D, {
                tag: "span",
                innerRef: c,
                className: U.UT,
                "aria-label": R,
                "aria-haspopup": "dialog",
                "aria-expanded": h && d,
                onClick: b,
                onMouseEnter: g,
                onMouseLeave: j,
                children: (0, i.jsx)(k, { variant: N, isStreak: L, placement: "badge" }),
            }),
    });
}
n.d(
    t,
    {},
    {
        A: function (e) {
            let { guildId: t, userId: n } = e,
                l = (0, T.Ay)(t, n),
                r = (0, T.iW)(t, n);
            return (0, i.jsx)(w, { guildId: t, userId: n, winnerData: l, leaderData: r });
        },
        J: w,
    },
);
