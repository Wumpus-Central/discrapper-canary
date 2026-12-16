n.d(t, { Ay: () => Q });
var i = n(477900),
    l = n(582128),
    s = n(503698),
    r = n.n(s),
    a = n(156150),
    o = n(607399),
    d = n(855986),
    c = n(646514),
    u = n(866665),
    h = n(682697),
    m = n(834730),
    g = n(534514),
    A = n(192308),
    f = n(939249),
    p = n(241541),
    C = n(821609),
    x = n(38021),
    E = n(366010),
    N = n(454938),
    I = n(855687),
    S = n(876798),
    _ = n(997146),
    b = n(606096),
    j = n(935063),
    v = n(408278),
    G = n(143838),
    y = n(334738),
    R = n(217366),
    M = n(932883),
    T = n(599486),
    L = n(394953),
    U = n(849077),
    D = n(146587);
function O() {
    let e = (0, M.op)(),
        { selectedFilter: t, setSelectedFilter: n } = (0, T.A)(),
        l = t === U.Io.BOOKMARKS,
        s = l ? D.intl.string(D.t.HcoRu0) : D.intl.string(D.t["2pAkDA"]);
    return (0, i.jsx)(u.m, {
        position: "bottom",
        text: s,
        asContainer: !0,
        children: (0, i.jsx)(S.k, {
            icon: _.BookmarkOutlineIcon,
            selectedIcon: b.BookmarkIcon,
            pressed: l,
            variant: "icon-only",
            size: "sm",
            "aria-label": s,
            onClick: function () {
                let t = l ? U.Io.ALL : U.Io.BOOKMARKS;
                (n(t), (0, M.Ut)({ section: t, enabled: !0, viewId: e }));
            },
        }),
    });
}
function P() {
    let e = (0, M.op)(),
        { selectedFilter: t, setSelectedFilter: n } = (0, T.A)(),
        l = t === U.Io.MENTIONS,
        s = l ? D.intl.string(D.t.HcoRu0) : D.intl.string(D.t.jbV6MM);
    return (0, i.jsx)(u.m, {
        position: "bottom",
        text: s,
        asContainer: !0,
        children: (0, i.jsx)(S.k, {
            icon: j.AtIcon,
            pressed: l,
            variant: "icon-only",
            size: "sm",
            "aria-label": s,
            onClick: function () {
                let t = l ? U.Io.ALL : U.Io.MENTIONS;
                (n(t), (0, M.Ut)({ section: t, enabled: !0, viewId: e }));
            },
        }),
    });
}
function w() {
    let { unreadChannelIds: e } = (0, L.U4)();
    return (0, i.jsx)(u.m, {
        position: "bottom",
        text: D.intl.string(D.t["8k+6QY"]),
        asContainer: !0,
        children: (0, i.jsx)(v.K, {
            icon: G.DoubleCheckmarkIcon,
            variant: "icon-only",
            size: "sm",
            "aria-label": D.intl.string(D.t["8k+6QY"]),
            onClick: function () {
                let t = e
                    .map((e) => ({ channelId: e, messageId: R.Ay.lastMessageId(e) }))
                    .filter((e) => null != e.messageId);
                0 !== t.length && y.Uq(t);
            },
            disabled: 0 === e.length,
        }),
    });
}
var V = n(648787),
    H = n(600282),
    k = n(413599),
    B = n(253932),
    F = n(576705),
    W = n(486020),
    z = n(885631),
    K = n(877126),
    Y = n(652215),
    X = n(486506);
function $(e) {
    let { guild: t, controller: n, guildBanner: l, animate: s } = e,
        { value: d } = n.springs;
    return (0, i.jsx)(a.animated.div, {
        className: X.nI,
        style: { opacity: d, transform: d.to((e) => `translateY(-${(1 - e) * 90}px)`) },
        children: (0, i.jsx)(a.animated.div, {
            className: r()(X._e, { [X.fr]: o.Fr }),
            style: { transform: d.to((e) => `translateY(${(1 - e) * 90}px)`) },
            children: (0, i.jsx)("img", {
                className: r()(X.Q, { [X.fr]: o.Fr }),
                src: W.Ay.getGuildBannerURL({ id: t.id, banner: l }, s) ?? "",
                alt: "",
                "aria-hidden": !0,
            }),
        }),
    });
}
function q(e) {
    let { guild: t, controller: n, hasBanner: l, hasSubheader: s } = e,
        { value: o } = n.springs,
        d = t.features.has(Y.GuildFeatures.DISCOVERABLE),
        g = (0, i.jsx)("div", {
            className: X.WV,
            children:
                d &&
                (0, i.jsx)(u.m, {
                    text: D.intl.string(D.t.O8lDI2),
                    position: "right",
                    children: (0, i.jsxs)("div", {
                        className: X.Pl,
                        children: [
                            (0, i.jsx)(h.ExperimentalWebBadgeIcon, {
                                size: "custom",
                                color: c.A.colors.BADGE_INVERTED_BACKGROUND,
                                secondaryColor: c.A.colors.BADGE_INVERTED_TEXT,
                                width: 16,
                                height: 16,
                                className: X.ju,
                            }),
                            (0, i.jsx)(m.E, {
                                variant: "body-xs/normal",
                                color: "none",
                                children: D.intl.string(D.t["B/vjCu"]),
                            }),
                        ],
                    }),
                }),
        });
    return s
        ? (0, i.jsx)("div", { className: r()(X.pS, X.W$), children: g })
        : (0, i.jsx)(a.animated.div, {
              className: X.pS,
              style: l ? { opacity: o } : { height: o.to((e) => `${20 * e}px`) },
              children: g,
          });
}
function Z(e) {
    let { guild: t } = e;
    return (0, i.jsx)(g.D, { variant: "body-md/semibold", lineClamp: 1, className: X.UU, children: (0, V.Zj)(t) });
}
function J(e) {
    let { bannerVisible: t, guild: s, onClick: r, onContextMenu: a, ariaControls: o, ariaExpanded: c, children: h } = e,
        m = (0, V.Zj)(s),
        g = (0, H.CR)(s.id)?.header,
        C = g?.Icon,
        x = g?.ActionButton,
        E = (0, V.s8)(s.id),
        N = !E || g?.PopoutMenu != null,
        S = (0, d.bG)([F.A], () => (0, I.K)(F.A, s)),
        _ = l.useCallback(() => {
            S
                ? (0, A.mM)(async () => {
                      let { default: e } = await Promise.all([
                          n.e(683621),
                          n.e(711162),
                          n.e(159957),
                          n.e(728136),
                          n.e(680029),
                          n.e(635864),
                          n.e(447864),
                          n.e(794704),
                      ]).then(n.bind(n, 137811));
                      return (t) => (0, i.jsx)(e, { ...t, guild: s, source: Y.PE1.GUILD_HEADER_INVITE_BUTTON });
                  })
                : (0, A.mM)(async () => {
                      let { default: e } = await n.e(962751).then(n.bind(n, 910229));
                      return (t) => (0, i.jsx)(e, { ...t });
                  });
        }, [S, s]),
        b = (0, i.jsxs)(i.Fragment, {
            children: [
                (0, i.jsxs)("div", {
                    className: X.LO,
                    children: [
                        (0, i.jsx)(K.A, { guild: s, isBannerVisible: t }),
                        null != C && (0, i.jsx)(C, { className: X.FA }),
                        (0, i.jsx)(Z, { guild: s }),
                    ],
                }),
                (0, i.jsx)("div", { className: X.dx, children: h }),
            ],
        });
    return (0, i.jsxs)(i.Fragment, {
        children: [
            s.id !== Y.gNP && N
                ? (0, i.jsx)(f.D, {
                      className: X.Vm,
                      "aria-label": D.intl.formatToPlainString(D.t.xMXpl3, { guildName: m }),
                      "aria-controls": o,
                      "aria-expanded": c,
                      onContextMenu: a,
                      onClick: r,
                      children: b,
                  })
                : (0, i.jsx)("div", { className: X.Bd, children: b }),
            null != x && (0, i.jsx)(x, { className: X.sq }),
            !E &&
                s.id !== Y.gNP &&
                (0, i.jsx)(u.m, {
                    text: D.intl.string(D.t.Sd8Ixw),
                    position: "bottom",
                    asContainer: !0,
                    ariaHidden: !0,
                    children: (0, i.jsx)(f.D, {
                        "aria-label": D.intl.string(D.t.Sd8Ixw),
                        className: X.ak,
                        onClick: () => {
                            _();
                        },
                        children: (0, i.jsx)(p.GroupPlusIcon, { size: "refresh_sm", color: "currentColor" }),
                    }),
                }),
            s.id === Y.gNP &&
                (0, i.jsxs)("div", {
                    className: X.aZ,
                    children: [(0, i.jsx)(P, {}), (0, i.jsx)(O, {}), (0, i.jsx)(w, {})],
                }),
        ],
    });
}
let Q = l.memo(function (e) {
    let {
            ref: t,
            bannerVisible: n,
            controller: s,
            className: a,
            onClick: c,
            onContextMenu: u,
            onMouseDown: h,
            disableBannerAnimation: m,
            "aria-expanded": g,
            "aria-controls": A,
            guild: f,
            guildBanner: p,
            animationOverlayHeight: x,
            children: E,
            headerClassName: I,
            communityInfoVisible: S,
            hasSubheader: _,
        } = e,
        b = f.features.has(Y.GuildFeatures.ANIMATED_BANNER),
        j = (0, N.A)(f),
        v = !j && (0, z.A)(f),
        G = !j && S,
        y = (0, W.VI)(p) && b && !m,
        [R, M] = l.useState(!1),
        T = l.useRef(!1),
        L = l.useRef(null),
        U = t ?? L,
        D = l.useRef(void 0),
        O = B.kt.getSetting(),
        P = (0, d.bG)([k.A], () => k.A.theme);
    function w() {
        let { renderBanner: t, guildBanner: n } = e;
        return null != n && !t;
    }
    return (
        l.useEffect(() => {
            if (y && n && !T.current && O)
                return (
                    M(!0),
                    (D.current = setTimeout(() => {
                        M(!1);
                    }, 5e3)),
                    () => {
                        clearTimeout(D.current);
                    }
                );
        }, [y, n, O]),
        l.useEffect(() => {
            T.current = n;
        }, [n]),
        (0, i.jsx)(C.N, {
            theme: P,
            children: (e) =>
                (0, i.jsxs)(i.Fragment, {
                    children: [
                        (0, i.jsxs)("div", {
                            "data-has-banner": w(),
                            "data-banner-visible": n,
                            ref: U,
                            className: r()(a, { [X.kL]: !0, [X.r9]: w(), [X.Pi]: n, [e]: !1, [X.Iv]: G || (_ && v) }),
                            onMouseDown: h,
                            onContextMenu: u,
                            children: [
                                (0, i.jsxs)("header", {
                                    className: r()(X.wx, I, { [X.jD]: o.Fr }),
                                    children: [
                                        (0, i.jsx)("div", {
                                            className: r()(X.VW, X.Nk),
                                            children: (0, i.jsx)(J, {
                                                bannerVisible: n,
                                                guild: f,
                                                onClick: c,
                                                onContextMenu: u,
                                                ariaControls: A,
                                                ariaExpanded: g,
                                                children: E,
                                            }),
                                        }),
                                        v &&
                                            (0, i.jsx)(q, {
                                                guild: f,
                                                controller: s,
                                                hasBanner: null != p,
                                                hasSubheader: _ ?? !1,
                                            }),
                                    ],
                                }),
                                null != p
                                    ? (0, i.jsx)($, { guild: f, controller: s, guildBanner: p, animate: R })
                                    : null,
                                (0, i.jsx)(ee, { controller: s }),
                            ],
                        }),
                        y && w()
                            ? (0, i.jsx)("div", {
                                  className: X.rt,
                                  onMouseEnter: () => {
                                      (M(!0), clearTimeout(D.current));
                                  },
                                  onMouseLeave: () => M(!1),
                                  style: { height: x },
                              })
                            : null,
                    ],
                }),
        })
    );
});
function ee(e) {
    let { controller: t } = e,
        { theme: n } = (0, x.wR)(),
        l = t.springs.value;
    return (0, i.jsxs)(i.Fragment, {
        children: [
            (0, i.jsx)(a.animated.div, { className: X.UL, style: { opacity: l.to((e) => 0.5 * e) } }),
            (0, i.jsx)(a.animated.div, { className: X.ze, style: { opacity: l.to((e) => e) } }),
            (0, i.jsx)(a.animated.div, {
                className: X.iI,
                style: {
                    opacity: l.to((e) => (1 - e) * 6),
                    filter: (0, E.q)(n) ? l.to((e) => `brightness(${0.75 + 0.25 * e})`) : void 0,
                },
            }),
        ],
    });
}
