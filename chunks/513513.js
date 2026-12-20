n.d(t, { G: () => eu });
var l = n(477900),
    s = n(582128),
    a = n(503698),
    i = n.n(a),
    r = n(696292),
    o = n(855986),
    c = n(939249),
    u = n(926268),
    d = n(34188),
    m = n(646514),
    g = n(770178),
    E = n(742589),
    h = n(321538),
    f = n(100663),
    C = n(318346),
    x = n(435775),
    p = n(287809),
    S = n(365491),
    A = n(115560),
    I = n(834730),
    _ = n(7689),
    b = n(683438),
    L = n(265872),
    v = n(775602),
    j = n(129230),
    N = n(857512),
    O = n(934584),
    T = n(502493),
    y = n(758836),
    R = n(652215),
    k = n(561529),
    M = n(146587),
    P = n(848913);
let G = "collectibles-search-suggestions",
    D = `${G}-header`;
function B(e) {
    e.preventDefault();
}
function F(e) {
    let { suggestions: t, selectedIndex: n, onSelect: s, onHover: a } = e;
    return (0, l.jsxs)("div", {
        className: P.Gn,
        onMouseDown: B,
        children: [
            (0, l.jsx)("div", {
                id: D,
                className: P.Xe,
                children: (0, l.jsx)(I.E, {
                    variant: "body-xs/semibold",
                    color: "text-subtle",
                    children: M.intl.string(M.t.eYMbUC),
                }),
            }),
            (0, l.jsx)("div", {
                role: "listbox",
                id: G,
                tabIndex: -1,
                "aria-labelledby": D,
                className: P.sq,
                children: t.map((e, t) =>
                    (0, l.jsx)(
                        c.D,
                        {
                            id: `${G}-${t}`,
                            role: "option",
                            tabIndex: -1,
                            "aria-selected": t === n,
                            className: P.h,
                            onClick: () => s(t),
                            onMouseEnter: () => a(t),
                            children: (0, l.jsx)(I.E, { variant: "body-sm/medium", color: "text-strong", children: e }),
                        },
                        e,
                    ),
                ),
            }),
        ],
    });
}
let H = (e) => {
    let { option: t, optionKey: n, isFocused: s, isResumed: a } = e;
    return (0, l.jsx)("div", {
        "aria-hidden": !0,
        className: i()(P.pQ, { [P.Eo]: s }),
        children: (0, l.jsx)(I.E, {
            tag: "span",
            variant: "body-sm/normal",
            color: "none",
            children: M.intl.format(k.default.bRwRwX, {
                option: (0, l.jsx)(
                    "span",
                    {
                        className: i()(P.I5, { [P.vZ]: a }),
                        children: (0, l.jsx)("span", { className: P.e_, children: t }),
                    },
                    n,
                ),
            }),
        }),
    });
};
function w(e) {
    let { handleTransition: t, selectedTab: n, isNarrow: a, hasText: r } = e,
        { searchSuggestions: u, placeholderIndex: d, setPlaceholderIndex: m } = (0, T.S)(),
        { searchQuery: g, onSetSearchQuery: E } = (0, S.vs)(),
        [h, f] = s.useState(""),
        C = s.useRef(!1),
        x = (0, N.uM)(),
        p = s.useRef(null),
        [I, k] = s.useState(!1),
        D = s.useRef(null),
        [B, w] = s.useState(!1),
        [U, z] = s.useState(!1),
        [V, K] = s.useState(-1),
        [Y, W] = s.useState(!1),
        $ = (0, O.Ay)(),
        q = B && !U && "" === h,
        Z = !(0, o.bG)([v.Ay], () => v.Ay.useReducedMotion),
        Q = M.intl.string(M.t.arz34K),
        X = u[d],
        J = "" === h ? (Z ? X : Q) : null;
    (s.useEffect(() => {
        f(g);
    }, [g]),
        s.useEffect(() => {
            C.current = !1;
        }, [n]),
        s.useEffect(() => {
            if (!Z || "" !== h || B) return;
            let e = setInterval(() => {
                (m((e) => (e + 1) % u.length), W(!1));
            }, 7e3);
            return () => clearInterval(e);
        }, [Z, h, B, u, m]),
        s.useEffect(() => {
            k(a && r);
        }, [a, r]));
    let ee = s.useCallback(
            (e, t) => {
                j.default.track(R.HAw.COLLECTIBLES_SHOP_ELEMENT_CLICKED, {
                    collectibles_shop_session_id: x?.sessionId,
                    page_section: x?.pageSection,
                    page_category: x?.pageCategory,
                    page_index: x?.pageIndex,
                    page_size: x?.pageSize,
                    cta_name: e,
                    page_type: n,
                    tile_type: t,
                });
            },
            [n, x],
        ),
        et = s.useCallback(
            (e, l, s) => {
                let a = e.trim(),
                    i = n === y.G2.CATALOG,
                    r = !i && C.current;
                (r || $(a, l, (0, A.A)(), i, s), f(a), i)
                    ? E(a)
                    : r || ((C.current = !0), t(y.G2.CATALOG, !1, { searchQuery: a }));
            },
            [n, E, t, $],
        ),
        en = s.useCallback(
            (e) => {
                let t = u[e];
                (f(t), et(t, y.Vf.SUGGESTION, { text: t, position: e }), K(-1));
            },
            [et, u],
        ),
        el = s.useCallback(
            (e) => {
                if (q && ("ArrowDown" === e.key || "ArrowUp" === e.key)) {
                    e.preventDefault();
                    let t = "ArrowDown" === e.key ? 1 : -1;
                    K((e) => {
                        let n = e + t;
                        return n < 0 ? u.length - 1 : n >= u.length ? 0 : n;
                    });
                    return;
                }
                if (q && "Escape" === e.key) {
                    (e.preventDefault(), z(!0), K(-1));
                    return;
                }
                if ("Enter" === e.key) {
                    if (q && V >= 0) return void en(V);
                    et(h, y.Vf.ENTER);
                }
            },
            [h, et, q, V, en, u],
        ),
        es = s.useCallback((e) => {
            (f(e), z(!1), K(-1));
        }, []),
        ea = s.useCallback(() => {
            (w(!0),
                W(!0),
                z(!1),
                K(-1),
                j.default.track(R.HAw.COLLECTIBLES_SHOP_SEARCH_STARTED, {
                    collectibles_shop_session_id: x?.sessionId,
                    placeholder_text: J,
                }));
        }, [x?.sessionId, J]),
        ei = s.useCallback(() => {
            (ee(y.uY.SEARCH_ICON, y.Xi.SEARCH), k(!0), setTimeout(() => p.current?.focus()));
        }, [ee]),
        er = s.useCallback(() => {
            ee(y.uY.SEARCH_BAR, y.Xi.SEARCH);
        }, [ee]),
        eo = s.useCallback(() => {
            (f(""), E(""), ee(y.uY.SEARCH_BAR_CLEAR, y.Xi.SEARCH), a && k(!1));
        }, [E, ee, a]),
        ec = s.useCallback(() => {
            (w(!1), a && "" === h && k(!1));
        }, [a, h]),
        eu = a && !I,
        ed = (0, l.jsx)(c.D, {
            className: P.qc,
            onClick: ei,
            "aria-label": Q,
            children: (0, l.jsx)(_.MagnifyingGlassIcon, { size: "xs", color: "currentColor" }),
        }),
        em = (0, l.jsxs)("div", {
            className: P.up,
            children: [
                (0, l.jsx)(b.I, {
                    size: "sm",
                    ref: p,
                    onKeyDown: el,
                    query: h,
                    onChange: es,
                    onClear: eo,
                    onFocus: ea,
                    onBlur: ec,
                    inputProps: {
                        maxLength: 256,
                        role: "combobox",
                        "aria-expanded": q,
                        "aria-controls": q ? G : void 0,
                        "aria-autocomplete": "list",
                        "aria-activedescendant": q && V >= 0 ? `${G}-${V}` : void 0,
                        onClick: er,
                    },
                    placeholder: Z ? "" : Q,
                    "aria-label": Q,
                }),
                Z && "" === h ? (0, l.jsx)(H, { option: X, optionKey: d, isFocused: B, isResumed: Y }) : null,
            ],
        }),
        eg = { "--custom-search-bar-width": "256px" };
    return eu
        ? (0, l.jsx)("div", { style: eg, children: ed })
        : (0, l.jsx)(L.Y, {
              targetElementRef: D,
              renderPopout: () =>
                  (0, l.jsx)("div", {
                      style: eg,
                      children: (0, l.jsx)(F, { suggestions: u, selectedIndex: V, onSelect: en, onHover: K }),
                  }),
              position: "bottom",
              align: "right",
              animation: L.Y.Animation.NONE,
              shouldShow: q,
              autoInvert: !1,
              children: () =>
                  (0, l.jsx)("div", {
                      className: i()(P.ON, { [P.Nz]: I }),
                      style: eg,
                      children: (0, l.jsx)("div", { ref: D, children: em }),
                  }),
          });
}
var U = n(971458);
n(321073);
var z = n(278416),
    V = n(196736),
    K = n(976860),
    Y = n(288106),
    W = n(223311),
    $ = n(65238),
    q = n(758461),
    Z = n(812729),
    Q = n.n(Z),
    X = n(627363),
    J = n(587895),
    ee = n(733391),
    et = n(832163),
    en = n(44724),
    el = n(486020),
    es = n(22007),
    ea = n(950250);
let ei = [
    { tab: y.G2.OFFER_ELIGIBLE, labelKey: M.t.hY8Ft1 },
    { tab: y.G2.AVATAR_DECORATIONS, labelKey: M.t.dRZYNE },
    { tab: y.G2.NAMEPLATES, labelKey: M.t.V68Fqz },
    { tab: y.G2.PROFILE_EFFECTS, labelKey: M.t["1cNjtx"] },
    { tab: y.G2.PROFILE_FRAMES, labelKey: M.t.ecTJkR },
    { tab: y.G2.BUNDLES, labelKey: M.t.FYFpps },
    { tab: y.G2.COLLABS, labelKey: M.t["+W8gb+"] },
    { tab: y.G2.CATALOG, labelKey: M.t.xFcotU },
];
var er = n(532603);
n(801416);
var eo = n(518477),
    ec = n(835018);
function eu(e) {
    let { selectedTab: t, selectedCollectionId: n, handleTransition: a } = e,
        A = (0, o.bG)([p.default], () => p.default.getCurrentUser()),
        I = (0, er.yB)("CollectiblesShopHeaderBar"),
        { searchQuery: _ } = (0, S.vs)(),
        b = s.useRef(null),
        [L, v] = s.useState(!1);
    (0, g.g)(
        b,
        s.useCallback((e) => {
            v(e.contentRect.width < 800);
        }, []),
    );
    let O = t === y.G2.ORBS ? R.liQ.SHOP_ORBS_TAB : R.liQ.COLLECTIBLES_SHOP,
        T = s.useCallback(() => {
            ((0, C.Y)({ pageType: O, sectionType: R.JJy.ORBS_BALANCE_MENU, ctaObject: R.ZSU.CTA_TO_QUEST_HOME }),
                (0, h.mA)({ fromContent: r.u.ORBS_BALANCE_MENU }));
        }, [O]),
        k = s.useCallback(() => {
            A?.id != null && (0, f.openUserProfileModal)({ userId: A.id, tabSection: eo.RP.WISHLIST });
        }, [A?.id]),
        P = (function (e) {
            let t,
                n,
                l,
                a,
                i,
                r,
                c,
                u,
                d,
                m,
                g,
                E,
                h,
                f,
                C,
                x,
                p,
                S,
                A,
                I,
                _,
                b = (0, V.H)({ location: "useCollectiblesShopNavigationMenuOptions" }),
                { gameShops: L, hasGameShops: v } =
                    ((t = (0, N.uM)()),
                    (n = (0, o.yK)(
                        [et.A],
                        () => (et.A.getConfig()?.storefronts ?? []).filter((e) => e.collectiblesShopNavigationEnabled),
                        [],
                    )),
                    s.useEffect(() => {
                        (0, ee.Xw)();
                    }, []),
                    s.useEffect(() => {
                        n.length > 0 &&
                            X.Ay.fetchApplications(
                                n.map((e) => e.applicationId),
                                !1,
                            );
                    }, [n]),
                    (l = s.useCallback(
                        (e) => {
                            (j.default.track(R.HAw.COLLECTIBLES_SHOP_ELEMENT_CLICKED, {
                                collectibles_shop_session_id: t?.sessionId,
                                page_type: y.G2.GAME_SHOPS,
                                page_category: t?.pageCategory,
                                page_section: t?.pageSection,
                                tile_type: "SOCIAL_LAYER_STOREFRONT_SHOP_TAB",
                                cta_name: "go_to_game_shop",
                            }),
                                (0, en.default)({ applicationId: e }).catch(() => {}));
                        },
                        [t],
                    )),
                    (a = (0, o.bG)(
                        [J.A],
                        () =>
                            n.flatMap((e) => {
                                let t = J.A.getApplication(e.applicationId),
                                    n = t?.name;
                                return null == n
                                    ? []
                                    : [
                                          {
                                              id: e.applicationId,
                                              label: n,
                                              iconSrc:
                                                  t?.icon != null
                                                      ? el.Ay.getApplicationIconURL({
                                                            id: t.id,
                                                            icon: t.icon,
                                                            size: 32,
                                                        })
                                                      : void 0,
                                          },
                                      ];
                            }),
                        [n],
                        Q(),
                    )),
                    {
                        gameShops: s.useMemo(
                            () =>
                                a.map((e) => ({
                                    type: "page",
                                    key: e.id,
                                    text: e.label,
                                    iconSrc: e.iconSrc,
                                    onClick: () => l(e.id),
                                })),
                            [a, l],
                        ),
                        hasGameShops: n.length > 0,
                    }),
                O = null != (0, q.HH)(),
                T =
                    ((i = (0, W.A)(R.FYj)),
                    (r = (0, $.XF)(i)),
                    (c = r?.shared.navigation?.tab),
                    (u = c?.title),
                    (d = r?.collectionId),
                    (S =
                        (null == u || null == d || i?.rewardStatus === Y.GM.CONSUMED
                            ? null
                            : { title: u, icon: c?.icon, collectionId: d }) ??
                        ((m = (0, $.NN)(i)),
                        (g = m?.navigation?.tab),
                        (E = g?.title),
                        (h = m?.collectionId),
                        null == E || null == h ? null : { title: E, icon: g?.icon, collectionId: h }) ??
                        ((f = (0, $.d3)(i)),
                        (C = f?.navigation?.tab),
                        (x = C?.title),
                        (p = f?.collectionId),
                        null == x || null == p ? null : { title: x, icon: C?.icon, collectionId: p })),
                    (A = S?.title),
                    (I = S?.icon),
                    (_ = S?.collectionId),
                    s.useMemo(
                        () => (null == A || null == _ ? null : { title: A, icon: I, collectionId: _ }),
                        [A, I, _],
                    ));
            return s.useMemo(() => {
                let t = (function (e) {
                        let { hasActivePromotion: t } = e;
                        return ei.filter((e) => {
                            let { tab: n } = e;
                            return n !== y.G2.OFFER_ELIGIBLE || !!t;
                        });
                    })({ hasActivePromotion: O }).map((t) => {
                        let { tab: n, labelKey: l } = t,
                            s = n === y.G2.OFFER_ELIGIBLE ? z.TagIcon : void 0;
                        return {
                            type: "page",
                            key: n,
                            text: M.intl.string(l),
                            onClick: () => e(n),
                            trailingIndicator: null != s ? { type: "icon", icon: s } : void 0,
                        };
                    }),
                    n = [
                        {
                            type: "page",
                            key: y.G2.HOME,
                            text: M.intl.string(M.t["xNiB/O"]),
                            route: R.BVt.COLLECTIBLES_SHOP_WITH_TAB(y.G2.HOME),
                            onClick: () => e(y.G2.HOME),
                        },
                        {
                            type: "menu",
                            key: y.G2.CATALOG,
                            text: M.intl.string(M.t.FshAeN),
                            route: R.BVt.COLLECTIBLES_SHOP_WITH_TAB(y.G2.CATALOG),
                            onClick: () => e(y.G2.CATALOG),
                            expandLabel: M.intl.string(M.t["+w36yH"]),
                            options: t,
                        },
                        {
                            type: "page",
                            key: y.G2.ORBS,
                            text: M.intl.string(M.t.fG3RIg),
                            route: R.BVt.COLLECTIBLES_SHOP_WITH_TAB(y.G2.ORBS),
                            onClick: () => e(y.G2.ORBS),
                        },
                    ];
                if (
                    (v &&
                        n.push({
                            type: "menu",
                            key: y.G2.GAME_SHOPS,
                            text: M.intl.string(M.t.FkjcWY),
                            expandLabel: M.intl.string(M.t.bf9uMH),
                            options: L,
                        }),
                    b &&
                        n.push({
                            type: "page",
                            key: y.G2.GAME_SERVERS,
                            text: M.intl.string(ea.default.vCzwM7),
                            route: R.BVt.COLLECTIBLES_SHOP_WITH_TAB(y.G2.GAME_SERVERS),
                            onClick: () => e(y.G2.GAME_SERVERS),
                            badge: "beta",
                        }),
                    null != T)
                ) {
                    let e = R.BVt.COLLECTIBLES_SHOP_COLLECTION_DETAIL(T.collectionId),
                        t = (0, es.s)(T.icon);
                    n.push({
                        type: "page",
                        key: y.G2.PROMOTION,
                        text: T.title,
                        route: e,
                        icon: t ?? void 0,
                        onClick: () => (0, K.pX)(e),
                    });
                }
                return n;
            }, [e, O, T, b, v, L]);
        })(
            s.useCallback(
                (e) => {
                    a(e);
                },
                [a],
            ),
        ),
        G = s.useMemo(() => {
            if (null == n) return !1;
            let e = P.find((e) => e.key === y.G2.PROMOTION);
            if (null == e) return !1;
            let t = R.BVt.COLLECTIBLES_SHOP_COLLECTION_DETAIL(n);
            return e.route === t;
        }, [P, n])
            ? y.G2.PROMOTION
            : t;
    return (0, l.jsx)("div", {
        ref: b,
        children: (0, l.jsxs)(E.A, {
            disableDoubleClick: !0,
            disableFocusRingScope: !0,
            keepToastsBelow: !0,
            className: i()(ec.jr, { [er.jP]: I }),
            toolbar: (0, l.jsxs)(l.Fragment, {
                children: [
                    (0, l.jsx)(w, { handleTransition: a, selectedTab: t, isNarrow: L, hasText: "" !== _ }),
                    (0, l.jsx)(c.D, {
                        className: ec.ij,
                        onClick: k,
                        "aria-label": M.intl.string(M.t["7lZ31J"]),
                        children: (0, l.jsx)(u.HeartIcon, { size: "xs", color: "currentColor" }),
                    }),
                    (0, l.jsx)(x.SS, {
                        analyticsPage: O,
                        cardAlignment: x.SS.CardAlignment.END,
                        ctaText: M.intl.string(M.t.VC4Mq0),
                        ctaOnClick: T,
                    }),
                ],
            }),
            hideSearch: !0,
            children: [
                (0, l.jsx)(c.D, {
                    className: ec.sU,
                    onClick: () => a(y.G2.HOME),
                    "aria-label": M.intl.string(M.t["5upuqx"]),
                    children: (0, l.jsx)(d.ShopIcon, { size: "md", color: m.A.colors.TEXT_DEFAULT }),
                }),
                (0, l.jsx)(U.A, {
                    "aria-label": M.intl.string(M.t["5upuqx"]),
                    className: ec.IV,
                    options: P,
                    selectedKey: G,
                    overflowLabel: M.intl.string(M.t["UKOtz+"]),
                    overflowExpandLabel: M.intl.string(M.t.PEtHiE),
                }),
            ],
        }),
    });
}
