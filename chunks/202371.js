t.d(n, { Ay: () => J });
var s = t(477900),
    i = t(582128),
    a = t(503698),
    l = t.n(a),
    r = t(156150),
    o = t(607399),
    c = t(855986),
    d = t(646514),
    u = t(866665),
    m = t(682697),
    x = t(834730),
    h = t(534514),
    j = t(192308),
    g = t(939249),
    N = t(241541),
    p = t(821609),
    f = t(38021),
    I = t(366010),
    b = t(454938),
    A = t(855687),
    v = t(876798),
    k = t(997146),
    C = t(606096),
    E = t(935063),
    y = t(408278),
    M = t(143838),
    B = t(334738),
    D = t(217366),
    R = t(932883),
    S = t(599486),
    T = t(394953),
    F = t(849077),
    L = t(146587);
function O() {
    let e = (0, R.op)(),
        { selectedFilter: n, setSelectedFilter: t } = (0, S.A)(),
        i = n === F.Io.BOOKMARKS,
        a = i ? L.intl.string(L.t.HcoRu0) : L.intl.string(L.t["2pAkDA"]);
    return (0, s.jsx)(u.m, {
        position: "bottom",
        text: a,
        asContainer: !0,
        children: (0, s.jsx)(v.k, {
            icon: k.BookmarkOutlineIcon,
            selectedIcon: C.BookmarkIcon,
            pressed: i,
            variant: "icon-only",
            size: "sm",
            "aria-label": a,
            onClick: function () {
                let n = i ? F.Io.ALL : F.Io.BOOKMARKS;
                (t(n), (0, R.Ut)({ section: n, enabled: !0, viewId: e }));
            },
        }),
    });
}
function G() {
    let e = (0, R.op)(),
        { selectedFilter: n, setSelectedFilter: t } = (0, S.A)(),
        i = n === F.Io.MENTIONS,
        a = i ? L.intl.string(L.t.HcoRu0) : L.intl.string(L.t.jbV6MM);
    return (0, s.jsx)(u.m, {
        position: "bottom",
        text: a,
        asContainer: !0,
        children: (0, s.jsx)(v.k, {
            icon: E.AtIcon,
            pressed: i,
            variant: "icon-only",
            size: "sm",
            "aria-label": a,
            onClick: function () {
                let n = i ? F.Io.ALL : F.Io.MENTIONS;
                (t(n), (0, R.Ut)({ section: n, enabled: !0, viewId: e }));
            },
        }),
    });
}
function U() {
    let { unreadChannelIds: e } = (0, T.U4)();
    return (0, s.jsx)(u.m, {
        position: "bottom",
        text: L.intl.string(L.t["8k+6QY"]),
        asContainer: !0,
        children: (0, s.jsx)(y.K, {
            icon: M.DoubleCheckmarkIcon,
            variant: "icon-only",
            size: "sm",
            "aria-label": L.intl.string(L.t["8k+6QY"]),
            onClick: function () {
                let n = e
                    .map((e) => ({ channelId: e, messageId: D.Ay.lastMessageId(e) }))
                    .filter((e) => null != e.messageId);
                0 !== n.length && B.Uq(n);
            },
            disabled: 0 === e.length,
        }),
    });
}
var V = t(648787),
    _ = t(351894),
    w = t(413599),
    P = t(253932),
    K = t(576705),
    z = t(486020),
    Y = t(885631),
    $ = t(877126),
    H = t(652215),
    W = t(486506);
function q(e) {
    let { guild: n, controller: t, guildBanner: i, animate: a } = e,
        { value: c } = t.springs;
    return (0, s.jsx)(r.animated.div, {
        className: W.nI,
        style: { opacity: c, transform: c.to((e) => `translateY(-${(1 - e) * 90}px)`) },
        children: (0, s.jsx)(r.animated.div, {
            className: l()(W._e, { [W.fr]: o.Fr }),
            style: { transform: c.to((e) => `translateY(${(1 - e) * 90}px)`) },
            children: (0, s.jsx)("img", {
                className: l()(W.Q, { [W.fr]: o.Fr }),
                src: z.Ay.getGuildBannerURL({ id: n.id, banner: i }, a) ?? "",
                alt: "",
                "aria-hidden": !0,
            }),
        }),
    });
}
function Q(e) {
    let { guild: n, controller: t, hasBanner: i, hasSubheader: a } = e,
        { value: o } = t.springs,
        c = n.features.has(H.GuildFeatures.DISCOVERABLE),
        h = (0, s.jsx)("div", {
            className: W.WV,
            children:
                c &&
                (0, s.jsx)(u.m, {
                    text: L.intl.string(L.t.O8lDI2),
                    position: "right",
                    children: (0, s.jsxs)("div", {
                        className: W.Pl,
                        children: [
                            (0, s.jsx)(m.ExperimentalWebBadgeIcon, {
                                size: "custom",
                                color: d.A.colors.BADGE_INVERTED_BACKGROUND,
                                secondaryColor: d.A.colors.BADGE_INVERTED_TEXT,
                                width: 16,
                                height: 16,
                                className: W.ju,
                            }),
                            (0, s.jsx)(x.E, {
                                variant: "body-xs/normal",
                                color: "none",
                                children: L.intl.string(L.t["B/vjCu"]),
                            }),
                        ],
                    }),
                }),
        });
    return a
        ? (0, s.jsx)("div", { className: l()(W.pS, W.W$), children: h })
        : (0, s.jsx)(r.animated.div, {
              className: W.pS,
              style: i ? { opacity: o } : { height: o.to((e) => `${20 * e}px`) },
              children: h,
          });
}
function X(e) {
    let { guild: n } = e;
    return (0, s.jsx)(h.D, { variant: "body-md/semibold", lineClamp: 1, className: W.UU, children: (0, V.Zj)(n) });
}
function Z(e) {
    let { bannerVisible: n, guild: a, onClick: l, onContextMenu: r, ariaControls: o, ariaExpanded: d, children: m } = e,
        x = (0, V.Zj)(a),
        h = (0, _.X)(a.id)?.sidebar.header,
        p = h?.Icon,
        f = h?.ActionButton,
        I = (0, V.s8)(a.id),
        b = !I || h?.PopoutMenu != null,
        v = (0, c.bG)([K.A], () => (0, A.K)(K.A, a)),
        k = i.useCallback(() => {
            v
                ? (0, j.mM)(async () => {
                      let { default: e } = await Promise.all([
                          t.e(683621),
                          t.e(711162),
                          t.e(159957),
                          t.e(728136),
                          t.e(680029),
                          t.e(635864),
                          t.e(447864),
                          t.e(794704),
                      ]).then(t.bind(t, 137811));
                      return (n) => (0, s.jsx)(e, { ...n, guild: a, source: H.PE1.GUILD_HEADER_INVITE_BUTTON });
                  })
                : (0, j.mM)(async () => {
                      let { default: e } = await t.e(962751).then(t.bind(t, 132610));
                      return (n) => (0, s.jsx)(e, { ...n });
                  });
        }, [v, a]),
        C = (0, s.jsxs)(s.Fragment, {
            children: [
                (0, s.jsxs)("div", {
                    className: W.LO,
                    children: [
                        (0, s.jsx)($.A, { guild: a, isBannerVisible: n }),
                        null != p && (0, s.jsx)(p, { className: W.FA }),
                        (0, s.jsx)(X, { guild: a }),
                    ],
                }),
                (0, s.jsx)("div", { className: W.dx, children: m }),
            ],
        });
    return (0, s.jsxs)(s.Fragment, {
        children: [
            a.id !== H.gNP && b
                ? (0, s.jsx)(g.D, {
                      className: W.Vm,
                      "aria-label": L.intl.formatToPlainString(L.t.xMXpl3, { guildName: x }),
                      "aria-controls": o,
                      "aria-expanded": d,
                      onContextMenu: r,
                      onClick: l,
                      children: C,
                  })
                : (0, s.jsx)("div", { className: W.Bd, children: C }),
            null != f && (0, s.jsx)(f, { className: W.sq }),
            !I &&
                a.id !== H.gNP &&
                (0, s.jsx)(u.m, {
                    text: L.intl.string(L.t.Sd8Ixw),
                    position: "bottom",
                    asContainer: !0,
                    ariaHidden: !0,
                    children: (0, s.jsx)(g.D, {
                        "aria-label": L.intl.string(L.t.Sd8Ixw),
                        className: W.ak,
                        onClick: () => {
                            k();
                        },
                        children: (0, s.jsx)(N.GroupPlusIcon, { size: "refresh_sm", color: "currentColor" }),
                    }),
                }),
            a.id === H.gNP &&
                (0, s.jsxs)("div", {
                    className: W.aZ,
                    children: [(0, s.jsx)(G, {}), (0, s.jsx)(O, {}), (0, s.jsx)(U, {})],
                }),
        ],
    });
}
let J = i.memo(function (e) {
    let {
            ref: n,
            bannerVisible: t,
            controller: a,
            className: r,
            onClick: d,
            onContextMenu: u,
            onMouseDown: m,
            disableBannerAnimation: x,
            "aria-expanded": h,
            "aria-controls": j,
            guild: g,
            guildBanner: N,
            animationOverlayHeight: f,
            children: I,
            headerClassName: A,
            communityInfoVisible: v,
            hasSubheader: k,
        } = e,
        C = g.features.has(H.GuildFeatures.ANIMATED_BANNER),
        E = (0, b.A)(g),
        y = !E && (0, Y.A)(g),
        M = !E && v,
        B = (0, z.VI)(N) && C && !x,
        [D, R] = i.useState(!1),
        S = i.useRef(!1),
        T = i.useRef(null),
        F = n ?? T,
        L = i.useRef(void 0),
        O = P.kt.getSetting(),
        G = (0, c.bG)([w.A], () => w.A.theme);
    function U() {
        let { renderBanner: n, guildBanner: t } = e;
        return null != t && !n;
    }
    return (
        i.useEffect(() => {
            if (B && t && !S.current && O)
                return (
                    R(!0),
                    (L.current = setTimeout(() => {
                        R(!1);
                    }, 5e3)),
                    () => {
                        clearTimeout(L.current);
                    }
                );
        }, [B, t, O]),
        i.useEffect(() => {
            S.current = t;
        }, [t]),
        (0, s.jsx)(p.N, {
            theme: G,
            children: (e) =>
                (0, s.jsxs)(s.Fragment, {
                    children: [
                        (0, s.jsxs)("div", {
                            "data-has-banner": U(),
                            "data-banner-visible": t,
                            ref: F,
                            className: l()(r, { [W.kL]: !0, [W.r9]: U(), [W.Pi]: t, [e]: !1, [W.Iv]: M || (k && y) }),
                            onMouseDown: m,
                            onContextMenu: u,
                            children: [
                                (0, s.jsxs)("header", {
                                    className: l()(W.wx, A, { [W.jD]: o.Fr }),
                                    children: [
                                        (0, s.jsx)("div", {
                                            className: l()(W.VW, W.Nk),
                                            children: (0, s.jsx)(Z, {
                                                bannerVisible: t,
                                                guild: g,
                                                onClick: d,
                                                onContextMenu: u,
                                                ariaControls: j,
                                                ariaExpanded: h,
                                                children: I,
                                            }),
                                        }),
                                        y &&
                                            (0, s.jsx)(Q, {
                                                guild: g,
                                                controller: a,
                                                hasBanner: null != N,
                                                hasSubheader: k ?? !1,
                                            }),
                                    ],
                                }),
                                null != N
                                    ? (0, s.jsx)(q, { guild: g, controller: a, guildBanner: N, animate: D })
                                    : null,
                                (0, s.jsx)(ee, { controller: a }),
                            ],
                        }),
                        B && U()
                            ? (0, s.jsx)("div", {
                                  className: W.rt,
                                  onMouseEnter: () => {
                                      (R(!0), clearTimeout(L.current));
                                  },
                                  onMouseLeave: () => R(!1),
                                  style: { height: f },
                              })
                            : null,
                    ],
                }),
        })
    );
});
function ee(e) {
    let { controller: n } = e,
        { theme: t } = (0, f.wR)(),
        i = n.springs.value;
    return (0, s.jsxs)(s.Fragment, {
        children: [
            (0, s.jsx)(r.animated.div, { className: W.UL, style: { opacity: i.to((e) => 0.5 * e) } }),
            (0, s.jsx)(r.animated.div, { className: W.ze, style: { opacity: i.to((e) => e) } }),
            (0, s.jsx)(r.animated.div, {
                className: W.iI,
                style: {
                    opacity: i.to((e) => (1 - e) * 6),
                    filter: (0, I.q)(t) ? i.to((e) => `brightness(${0.75 + 0.25 * e})`) : void 0,
                },
            }),
        ],
    });
}
