n.d(t, { A: () => tf });
var l = n(477900),
    i = n(582128),
    r = n(503698),
    s = n.n(r),
    a = n(613412),
    o = n(788413),
    u = n(855986),
    c = n(983851),
    d = n(289873),
    h = n(793574),
    m = n(688810),
    f = n(139286),
    p = n(850992),
    g = n(151271),
    x = n(60587),
    S = n(887695),
    y = n(101024),
    E = n(456086),
    C = n(942875),
    A = n(807348),
    I = n(123741),
    b = n(147472),
    N = n(237248),
    v = n(895220),
    T = n(105415),
    k = n(258204),
    j = n(148866),
    _ = n(253932),
    R = n(495867),
    w = n(977997),
    O = n(448645),
    P = n(126136),
    L = n(837381),
    M = n(27232),
    D = n(406810),
    U = n(111159),
    V = n(403581),
    F = n(369606),
    W = n(775602),
    G = n(521588),
    B = n(318845),
    K = n(114028),
    H = n(587056),
    z = n(531685),
    q = n(400041),
    Q = n(950979),
    $ = n(360627),
    Z = n(462180),
    X = n(646514),
    Y = n(805251),
    J = n(537652),
    ee = n(520117),
    et = n(962125),
    en = n(314836),
    el = n(240248),
    ei = n(814174),
    er = n(546117),
    es = n(37925),
    ea = n(182694),
    eo = n(565645),
    eu = n(415078);
function ec(e) {
    return null != e.emojiId || null != e.emojiName;
}
let ed = i.memo(function (e) {
    let { items: t, className: n } = e,
        i = t.flatMap((e) => (e.type === A.uq.SOUND ? [e.sound] : []));
    if (0 === i.length) return null;
    let r = i.filter(ec),
        s = (r.length > 0 ? r : i).slice(0, 3);
    return (0, l.jsx)(eu.A, {
        items: s.map((e) =>
            ec(e)
                ? (0, l.jsx)(eo.A, { emojiId: e.emojiId, emojiName: e.emojiName }, e.soundId)
                : (0, l.jsx)(c.VoiceNormalIcon, { size: "xs", color: "currentColor" }, e.soundId),
        ),
        totalCount: i.length,
        framed: !0,
        className: n,
    });
});
var eh = n(522174),
    em = n(792996),
    ef = n(130496);
function ep(e) {
    switch (e.type) {
        case A.Cx.FAVORITES:
            return em.intl.string(em.t.k8fFjp);
        case A.Cx.FREQUENTLY_USED:
            return em.intl.string(em.t["+cGVV6"]);
        case A.Cx.GUILD:
            return e.guild.name;
        case A.Cx.TOP_SOUNDS:
            return em.intl.formatToPlainString(em.t.GXs41w, { guildName: e.guild.name });
        case A.Cx.DEFAULTS:
            return em.intl.string(em.t.Rtvk9X);
        case A.Cx.NITRO_PREMIUM:
            return em.intl.string(ef.default.Nws1CD);
        case A.Cx.SEARCH:
            return em.intl.string(eh.default.bGjkAy);
    }
}
var eg = n(435558),
    ex = n(240864),
    eS = n(89366),
    ey = n(202639),
    eE = n(521440),
    eC = n(129230),
    eA = n(652215),
    eI = n(682901),
    eb = n(703305);
let eN = (0, eg.throttle)(
    (e) => {
        let {
                listRef: t,
                searchQuery: n,
                nitroLockedSectionStates: l,
                scrollTop: i,
                sectionHeaderHeight: r,
                sectionFooterHeight: s,
                setIsVisible: a,
            } = e,
            { isNitroLockedSectionVisible: o } = (0, ex.s)({
                listRef: t,
                searchQuery: n,
                nitroLockedSectionStates: l,
                scrollTop: i,
                sectionHeaderHeight: r,
                sectionFooterHeight: s,
            });
        a(o);
    },
    300,
    { leading: !1, trailing: !0 },
);
var ev = n(698279),
    eT = n(524177),
    ek = n(663183);
let ej = (0, el.xI)(X.A.space.PX_8),
    e_ = (0, el.xI)(X.A.space.PX_8),
    eR = (0, el.xI)(X.A.space.PX_8),
    ew = (0, el.xI)(X.A.space.PX_8),
    eO = (0, el.xI)(X.A.space.PX_48),
    eP = (0, el.xI)(X.A.space.PX_40),
    eL = (0, el.xI)(X.A.space.PX_16),
    eM = [0, ew, 72, eR],
    eD = [0, ew, 142, eR];
function eU(e) {
    return `${e.key}`;
}
function eV(e) {
    let { onSeen: t } = e,
        n = (0, ee.A)({ onVisible: t, minTimeVisibleMs: 500 });
    return (0, l.jsx)("span", { ref: n, "aria-hidden": !0 });
}
let eF = function (e) {
        let {
                categories: t,
                collapsedCategories: n,
                setCollapsedCategories: r,
                expressionsGrid: a,
                rowCount: o,
                rowCountBySection: u,
                getItemProps: c,
                getRowProps: d,
                isUsingKeyboardNavigation: f,
                onSelectItem: y,
                channel: E,
                guildId: C,
                hasNitro: I,
                isInteractive: b,
                analyticsLocations: N,
                isSearching: v,
                isNewSound: T,
                guildIdsWithNewSounds: k,
                markGuildSeen: _,
                analyticsLocation: w,
                openPremiumUpsellForSound: P,
                ref: L,
            } = e,
            W = i.useRef(!1),
            G = i.useRef(null),
            [B, H] = p.LW.useStore((e) => [e.activeCategoryIndex, e.inspectedExpressionPosition.rowIndex], Z.x),
            z = (0, g.RQ)((e) => e.searchQuery),
            {
                toggleSection: Q,
                isHeaderCollapsed: X,
                getSectionClassName: ee,
                getPreview: el,
            } = (0, ea.Ay)({ listRef: G, collapsedSections: n, setCollapsedSections: r }),
            eo = i.useMemo(() => t.map((e) => ({ isNitroLocked: (0, K.B)(e.categoryInfo, I, C) })), [t, I, C]),
            eu = i.useCallback((e) => eo[e]?.isNitroLocked === !0, [eo]),
            ec = i.useCallback((e) => !eu(e) && eu(e + 1), [eu]),
            eh = i.useCallback((e) => eu(e) && !eu(e + 1), [eu]),
            ef = i.useCallback((e) => (ec(e) ? 41 : 33 * !!eh(e)), [ec, eh]),
            eg = i.useCallback(
                (e) =>
                    ec(e)
                        ? (0, l.jsx)(es.p, {}, "nitro-start-divider")
                        : eh(e)
                          ? (0, l.jsx)(es.v, {}, "nitro-end-divider")
                          : null,
                [ec, eh],
            ),
            ex = eo.some((e) => e.isNitroLocked),
            { onScroll: ej, upsell: e_ } = (function (e) {
                let {
                        canShowUpsell: t,
                        analyticsLocation: n,
                        listRef: r,
                        searchQuery: s,
                        nitroLockedSectionStates: a,
                        sectionHeaderHeight: o,
                        sectionFooterHeight: u,
                        onNitroLinkClick: c,
                    } = e,
                    { analyticsLocations: d } = (0, m.Ay)(h.A.PREMIUM_UPSELL),
                    [f, p] = i.useState(!1),
                    g = i.useCallback(
                        (e) =>
                            eN({
                                listRef: r,
                                searchQuery: s,
                                nitroLockedSectionStates: a,
                                scrollTop: e,
                                sectionHeaderHeight: o,
                                sectionFooterHeight: u,
                                setIsVisible: p,
                            }),
                        [r, s, a, o, u],
                    ),
                    x = t && f && "" === s;
                return (i.useEffect(() => {
                    x &&
                        eC.default.track(eA.HAw.PREMIUM_UPSELL_VIEWED, {
                            type: eI.e.SOUNDBOARD_PICKER_FLOATING_UPSELL,
                            location: n,
                            location_stack: d,
                            sku_id: O.Ay.getSkuIdForPremiumType(eI.PremiumTypes.TIER_2),
                            voice_guild_id: R.A.getGuildId() ?? null,
                        });
                }, [x, n, d]),
                t)
                    ? {
                          onScroll: g,
                          upsell: (0, l.jsx)(ey.d, {
                              className: eb.Kv,
                              showUpsell: x,
                              text: em.intl.format(em.t["tw/SSq"], {
                                  nitroTierName: (0, O.Dd)(eI.PremiumTypes.TIER_2),
                                  onClick: c,
                              }),
                              button: (0, O.LE)((0, eS.qD)(), eI.pe.TIER_2) ?? em.intl.string(em.t.pj0XBN),
                              buttonAnalyticsObject: { section: eA.JJy.SOUND_PICKER_FLOATING_UPSELL },
                              leadingAction: (0, l.jsx)(eE.l, {
                                  size: "sm",
                                  className: eb.ij,
                                  location: h.A.PREMIUM_WISHLIST_SOUNDBOARD_UPSELL,
                                  forceDarkTheme: !0,
                              }),
                          }),
                      }
                    : { onScroll: g, upsell: null };
            })({
                canShowUpsell: ex,
                analyticsLocation: w,
                listRef: G,
                searchQuery: z,
                nitroLockedSectionStates: eo,
                sectionHeaderHeight: eP,
                sectionFooterHeight: ef,
                onNitroLinkClick: P,
            });
        i.useEffect(() => {
            ej(G.current?.getScrollerNode()?.scrollTop ?? 0);
        }, [ej, u]);
        let eR = i.useCallback(
                (e, n) => {
                    let l = t[e];
                    if (null == l) return;
                    let i = Q(eU(l), e);
                    (0, $.sj)({
                        location: { page: eA.liQ.SOUNDBOARD_POPOUT },
                        tab: ev.kx.SOUNDBOARD,
                        collapsed: !i,
                        section: (0, $.Pk)(l.categoryInfo.type),
                        sectionIndex: e,
                        source: (0, $.zs)(n),
                        guildId: C ?? null,
                        numExpressions: l.items.length,
                    });
                },
                [t, C, Q],
            ),
            ew = i.useCallback(
                (e, n) => {
                    let { sectionIndex: i } = n,
                        r = a[e],
                        s = t[i];
                    if (null == r || null == s) return null;
                    let o = d(e),
                        u = eu(i),
                        h = H === e;
                    return (0, l.jsx)(
                        "ul",
                        {
                            ...o,
                            className: ek.nM,
                            children: r.map((t, n) =>
                                (0, l.jsx)(
                                    en.A,
                                    {
                                        descriptor: t,
                                        soundButtonProps: {
                                            channel: E,
                                            interactive: b,
                                            forceSecondaryActions: !0,
                                            analyticsLocations: (0, j.M)(N, t.category),
                                            lockStyle: "badge",
                                        },
                                        rowIndex: e,
                                        columnIndex: n,
                                        isUsingKeyboardNavigation: h && f.current,
                                        getItemProps: (t) => c(e, t),
                                        onSelectItem: y,
                                        onItemMouseEnter: (t) =>
                                            p.LW.setInspectedExpressionPosition(t, e, x.t.MOUSE_EVENT),
                                        isNitroLocked: u,
                                        showLockForDisabledSound: !0,
                                        inExpressionPicker: !0,
                                        isNew: t.item.type === A.uq.SOUND && T(t.item.sound),
                                    },
                                    t.item.type === A.uq.SOUND
                                        ? `sound-${t.item.sound.soundId}`
                                        : `add-sound-${t.item.guild.id}`,
                                ),
                            ),
                        },
                        `row-${o["aria-rowindex"]}`,
                    );
                },
                [a, t, d, c, eu, H, E, b, N, f, y, T],
            ),
            eF = i.useCallback(
                (e) => {
                    let n = t[e];
                    if (null == n) return null;
                    let { categoryInfo: i } = n,
                        r = eU(n);
                    if (i.type === A.Cx.SEARCH) return (0, l.jsx)(er.A, { className: eT.ln, children: ep(i) }, r);
                    let a = X(r),
                        o = el(r),
                        u = i.type === A.Cx.GUILD && k.has(i.guild.id) ? i.guild.id : null;
                    return (0, l.jsx)(
                        er.A,
                        {
                            className: s()(eT.ln, eb.bV),
                            icon: (function (e) {
                                switch (e.type) {
                                    case A.Cx.FAVORITES:
                                        return (0, l.jsx)(M.StarIcon, { size: "xs", color: "currentColor" });
                                    case A.Cx.FREQUENTLY_USED:
                                        return (0, l.jsx)(D.ClockIcon, { size: "xs", color: "currentColor" });
                                    case A.Cx.GUILD:
                                        return (0, l.jsx)(q.A, {
                                            guild: e.guild,
                                            size: eL,
                                            shouldAnimate: !1,
                                            className: eT.I4,
                                        });
                                    case A.Cx.TOP_SOUNDS:
                                        return (0, l.jsx)(F.TrophyIcon, { size: "xs", color: "currentColor" });
                                    case A.Cx.DEFAULTS:
                                        return (0, l.jsx)(U.ClydeIcon, { size: "xs", color: "currentColor" });
                                    case A.Cx.NITRO_PREMIUM:
                                        return (0, l.jsx)(V.NitroWheelIcon, { size: "xs", color: "currentColor" });
                                    case A.Cx.SEARCH:
                                        return null;
                                }
                            })(i),
                            isCollapsed: a,
                            collapsedPreview: (0, l.jsx)(ed, { items: n.items, className: o.className }),
                            isPreviewShown: o.isVisible,
                            trailing:
                                null != u
                                    ? (0, l.jsxs)("span", {
                                          className: ek.Ad,
                                          children: [
                                              (0, l.jsx)(Y.E, { type: "new", variant: "primary" }),
                                              a ? null : (0, l.jsx)(eV, { onSeen: () => _(u) }),
                                          ],
                                      })
                                    : void 0,
                            onClick: (t) => eR(e, t),
                            children: ep(i),
                        },
                        r,
                    );
                },
                [t, X, el, k, _, eR],
            ),
            eW = i.useCallback(
                (e, n) => {
                    let i = t[e],
                        r = eu(e);
                    return (0, l.jsx)(
                        "div",
                        {
                            role: "rowgroup",
                            [ea.uQ]: e,
                            className: s()(eT.uW, null == i ? void 0 : ee(eU(i)), {
                                [eb.ES]: r,
                                [eb.yW]: r && !eu(e - 1),
                                [eb.Mk]: eh(e),
                            }),
                            children: n,
                        },
                        e,
                    );
                },
                [t, ee, eu, eh],
            ),
            eG = (0, S.Fk)({
                activeCategoryIndex: B,
                isScrolling: W,
                listRef: G,
                onActiveCategoryIndexChange: p.LW.setActiveCategoryIndex,
                scrollOffset: 20,
                searchQuery: z,
            }),
            eB = i.useCallback(
                (e) => {
                    (eG(e), ej(e));
                },
                [eG, ej],
            );
        return ((0, S.FV)({ searchQuery: z, activeCategoryIndex: B, listRef: G }),
        i.useImperativeHandle(
            L,
            () => ({
                scrollTo: function () {
                    for (var e = arguments.length, t = Array(e), n = 0; n < e; n++) t[n] = arguments[n];
                    return G.current?.scrollTo(...t);
                },
                scrollToSync: function () {
                    for (var e = arguments.length, t = Array(e), n = 0; n < e; n++) t[n] = arguments[n];
                    return G.current?.scrollToSync(...t);
                },
                getRowDescriptors: () => G.current?.getRowDescriptors() ?? [],
                getSectionDescriptors: () => G.current?.getSectionDescriptors() ?? [],
                scrollToSectionTop: function () {
                    for (var e = arguments.length, t = Array(e), n = 0; n < e; n++) t[n] = arguments[n];
                    return G.current?.scrollToSectionTop(...t);
                },
                scrollRowIntoView: function () {
                    for (var e = arguments.length, t = Array(e), n = 0; n < e; n++) t[n] = arguments[n];
                    return G.current?.scrollRowIntoView(...t);
                },
                getScrollerNode: function () {
                    for (var e = arguments.length, t = Array(e), n = 0; n < e; n++) t[n] = arguments[n];
                    return G.current?.getScrollerNode(...t);
                },
                scrollIntoViewNode: function () {
                    for (var e = arguments.length, t = Array(e), n = 0; n < e; n++) t[n] = arguments[n];
                    return G.current?.scrollIntoViewNode(...t);
                },
                getListDimensions: function () {
                    for (var e = arguments.length, t = Array(e), n = 0; n < e; n++) t[n] = arguments[n];
                    return G.current?.getListDimensions(...t) ?? { height: -1, totalHeight: -1 };
                },
            }),
            [],
        ),
        v && 0 === t.length)
            ? (0, l.jsx)(J.A, { message: em.intl.string(em.t.bgDdNK) })
            : (0, l.jsxs)(l.Fragment, {
                  children: [
                      (0, l.jsx)(et.A, {
                          role: "none presentation",
                          className: ek.p_,
                          listPadding: ex ? eD : eM,
                          onScroll: eB,
                          renderRow: ew,
                          renderSection: eW,
                          renderSectionHeader: eF,
                          renderSectionFooter: eg,
                          rowCount: o,
                          rowCountBySection: u,
                          rowHeight: eO,
                          sectionHeaderHeight: eP,
                          sectionFooterHeight: ef,
                          stickyHeaders: !0,
                          ref: G,
                      }),
                      (0, l.jsx)(ei.A, { children: e_ }),
                  ],
              });
    },
    eW = "soundboard-picker-category-",
    { itemIdForIndex: eG } = (0, B.J)(eW);
function eB() {
    return 0;
}
function eK() {
    return eP;
}
function eH(e) {
    return e?.type === A.Cx.GUILD;
}
function ez(e, t) {
    let n = e[t + 1];
    return null != n && eH(e[t]?.categoryInfo) && !eH(n.categoryInfo);
}
function eq(e) {
    let { categoryInfo: t } = e,
        n = { size: "custom", color: "currentColor", className: Q.FB.categoryIcon, height: 20, width: 20 };
    switch (t.type) {
        case A.Cx.FAVORITES:
            return (0, l.jsx)(M.StarIcon, { ...n });
        case A.Cx.FREQUENTLY_USED:
            return (0, l.jsx)(D.ClockIcon, { ...n });
        case A.Cx.DEFAULTS:
            return (0, l.jsx)(U.ClydeIcon, { ...n });
        case A.Cx.NITRO_PREMIUM:
            return (0, l.jsx)(V.NitroWheelIcon, { ...n });
        case A.Cx.TOP_SOUNDS:
            return (0, l.jsx)(F.TrophyIcon, { ...n });
        default:
            return null;
    }
}
function eQ(e) {
    let {
            category: t,
            categoryIndex: n,
            categories: r,
            isSelected: s,
            shouldAnimate: a,
            isNitroLocked: o,
            hasNewSounds: u,
            guildId: c,
            onClick: d,
        } = e,
        h = (0, L.rm)(eG(n)),
        { categoryInfo: m } = t,
        f = m.type === A.Cx.GUILD ? m.guild : null;
    return (0, l.jsxs)(i.Fragment, {
        children: [
            (0, l.jsx)(Q.tC, {
                label: ep(m),
                isSelected: s,
                isGlyph: null == f,
                listItemProps: h,
                onClick: (e) => {
                    ((0, $.t_)(e, {
                        location: { page: eA.liQ.SOUNDBOARD_POPOUT },
                        tab: ev.kx.SOUNDBOARD,
                        section: (0, $.Pk)(m.type),
                        categoryIndex: n,
                        numCategories: r.length,
                        guildId: c ?? null,
                        numExpressions: t.items.length,
                    }),
                        d());
                },
                children:
                    null != f
                        ? (0, l.jsxs)(l.Fragment, {
                              children: [
                                  (0, l.jsx)(q.A, { guild: f, isSelected: s, shouldAnimate: a, isLocked: o }),
                                  u ? (0, l.jsx)(G.a, { bottom: -2, right: -2, showBlurpleTreatment: !0 }) : null,
                              ],
                          })
                        : (0, l.jsx)(eq, { categoryInfo: m }),
            }),
            ez(r, n) ? (0, l.jsx)(Q.iQ, {}) : null,
        ],
    });
}
function e$(e) {
    let {
            className: t,
            soundsListRef: n,
            categories: r,
            expressionsGrid: a,
            guildId: o,
            hasNitro: c,
            guildIdsWithNewSounds: d,
            isNewSound: h,
        } = e,
        m = i.useRef(null),
        f = (0, u.bG)([W.Ay], () => W.Ay.useReducedMotion),
        g = (0, u.bG)([z.A], () => z.A.isFocused()),
        x = !f && g,
        S = i.useCallback((e) => ez(r, e), [r]),
        {
            railClassName: y,
            updateScrollState: E,
            getScrollOffsetForIndex: C,
        } = (0, Q.gc)({
            categoryListRef: m,
            categoryCount: r.length,
            hasShortcut: !1,
            getShortcutTop: eB,
            hasSeparatorAt: S,
        }),
        I = i.useCallback((e) => d.has(e), [d]),
        b = i.useCallback(
            (e) =>
                (0, H.s)({
                    categoryIndex: e,
                    categories: r,
                    soundsGrid: a,
                    list: n.current,
                    hasNewSounds: I,
                    isNewSound: h,
                    getSectionHeaderHeight: eK,
                }),
            [r, a, n, I, h],
        ),
        N = i.useCallback(
            (e, t, n, i) => {
                let s = r[t],
                    { categoryInfo: a } = s;
                return (0, l.jsx)(
                    eQ,
                    {
                        category: s,
                        categoryIndex: t,
                        categories: r,
                        isSelected: i,
                        shouldAnimate: x,
                        isNitroLocked: (0, K.B)(a, c, o),
                        hasNewSounds: a.type === A.Cx.GUILD && d.has(a.guild.id),
                        guildId: o,
                        onClick: n,
                    },
                    `${s.key}`,
                );
            },
            [r, x, c, o, d],
        ),
        v = i.useCallback((e, t) => 52 + 13 * !!S(t), [S]);
    return (0, l.jsx)(B.A, {
        className: s()(t, y),
        categoryListRef: m,
        expressionsListRef: n,
        store: p.LW,
        listPadding: Q.yq,
        onScroll: E,
        renderCategoryListItem: N,
        rowCount: r.length,
        categories: r,
        categoryHeight: v,
        getScrollOffsetForIndex: C,
        getScrollOffsetForCategory: b,
        navId: "soundboard-picker-categories",
        itemIdPrefix: eW,
    });
}
var eZ = n(554146),
    eX = n(191023),
    eY = n(192308),
    eJ = n(695366),
    e0 = n(834730),
    e1 = n(28863),
    e2 = n(939249),
    e5 = n(789645),
    e8 = n(826673),
    e3 = n(209932),
    e6 = n(71393),
    e4 = n(532624),
    e7 = n(723702),
    e9 = n(350535),
    te = n(974504),
    tt = n(377912),
    tn = n(697803);
function tl(e) {
    let { sound: t, className: n, isClosing: i } = e,
        r = (0, u.bG)([e3.A], () => e3.A.isFavoriteSound(t.soundId), [t.soundId]),
        s = (0, u.bG)([e6.A], () => e6.A.getGuild(t.guildId), [t.guildId]),
        a = (0, u.bG)([W.Ay], () => W.Ay.useReducedMotion, []),
        o = (0, u.bG)([z.A], () => z.A.isFocused()),
        c = null != t.emojiId || null != t.emojiName;
    return (0, l.jsx)(te.A, {
        className: n,
        isClosing: i,
        graphicPrimary: c
            ? (0, l.jsx)(eo.A, { emojiId: t.emojiId, emojiName: t.emojiName, className: tn.Zg })
            : (0, l.jsx)(eX.ImageIcon, { size: "md", color: "currentColor", className: tn.Zg }),
        graphicSecondary: null != s ? (0, l.jsx)(q.A, { guild: s, size: 32, shouldAnimate: !a && o }) : null,
        titlePrimary: (0, C._9)(t),
        titleSecondary: s?.name,
        isFavorite: r,
    });
}
function ti(e) {
    let { className: t, onClose: r } = e,
        a = (0, u.bG)([e4.Ay], () => e4.Ay.getKeybindForAction(eA.hCu.SOUNDBOARD_HOLD)),
        [o, c] = i.useState(() => (0, e8.k8)(eZ.M.SOUNDBOARD_KEYBIND_TIP));
    if (null == a || !(0, e7.uF)() || o) return null;
    let d = () => {
        (r(),
            (0, eY.mM)(async () => {
                let { default: e } = await Promise.all([n.e(161411), n.e(498640), n.e(454085), n.e(912618)]).then(
                    n.bind(n, 29681),
                );
                return (t) => (0, l.jsx)(e, { ...t });
            }));
    };
    return (0, l.jsxs)("div", {
        className: s()(tn.g, t),
        children: [
            (0, l.jsx)(eJ.CircleErrorIcon, {
                size: "custom",
                width: 20,
                height: 20,
                color: "currentColor",
                className: tn.QW,
            }),
            (0, l.jsx)(e0.E, {
                variant: "body-sm/medium",
                color: "text-default",
                className: tn.L5,
                children: em.intl.format(em.t.udMTth, {
                    keybind: (0, e9.dI)(a.shortcut, !0),
                    openSettingsHook: (e, t) => (0, l.jsx)(e1.Anchor, { onClick: d, children: e }, t),
                }),
            }),
            (0, l.jsx)(e2.D, {
                className: tn.b,
                "aria-label": em.intl.string(em.t.cpT0Cq),
                onClick: () => {
                    ((0, e8.Dr)(eZ.M.SOUNDBOARD_KEYBIND_TIP), c(!0));
                },
                children: (0, l.jsx)(e5.XSmallIcon, { size: "xs", color: "currentColor" }),
            }),
        ],
    });
}
function tr(e) {
    let { className: t, hintClassName: n, expressionsGrid: i, onClose: r } = e,
        s = p.LW.useStore((e) => e.inspectedExpressionPosition),
        a = i[s.rowIndex]?.[s.columnIndex],
        o = null != s.source && a?.item.type === A.uq.SOUND ? a.item.sound : null,
        { item: u, isClosing: c } = (0, tt.A)(o);
    return null != u
        ? (0, l.jsx)(tl, { sound: u, className: t, isClosing: c })
        : (0, l.jsx)(ti, { className: n, onClose: r });
}
var ts = n(732139),
    ta = n(980504),
    to = n(22736);
let tu = "soundboard-picker-grid",
    tc = `${A.Cx.SEARCH}`;
function td(e, t) {
    p.LW.setInspectedExpressionPosition(e, t, x.t.GRID_NAVIGATOR_EVENT);
}
function th(e) {
    return "tab" === e ? { id: ts.AA, "aria-labelledby": ts.N6, role: "tabpanel" } : {};
}
function tm(e) {
    let {
            guildId: t,
            channel: n,
            containerWidth: r,
            onClose: d,
            onSelect: h,
            analyticsSource: m,
            presentation: N = "tab",
            gridNotice: L,
        } = e,
        M = i.useRef(null),
        D = i.useRef(null),
        U = i.useRef(null),
        V = (0, g.RQ)((e) => e.searchQuery),
        F = null == h,
        { placement: W } = I.fe.useConfig({ location: ta.K1 }, { autoTrackExposure: F }),
        G = (0, v.A)(ta.K1),
        B = F && W !== I.XQ.OFF,
        {
            analyticsLocation: K,
            analyticsLocations: H,
            currentUser: z,
            handleSelectItem: q,
            openPremiumUpsellForSound: Q,
        } = (0, j.A)({
            channel: n,
            onClose: d,
            onSelect: h,
            shouldValidateSelectedSound: !0,
            suppressPlaySound: !1,
            shouldShowLockedSounds: !0,
            shouldIncludeNitroPremiumSounds: B,
        }),
        $ = (0, O.TW)(z, eI.PremiumTypes.TIER_2),
        Z = (0, u.bG)([w.A], () => w.A.getVoiceState(t, z?.id ?? "")),
        X = Z?.selfDeaf === !0 || Z?.mute === !0 || Z?.suppress === !0,
        {
            categories: Y,
            availableSounds: J,
            soundCounts: ee,
        } = (0, T.Ay)(n, { favoritableNitroPremiumSounds: B ? G : ta.pD }),
        { sections: et, availableSounds: en } = i.useMemo(
            () =>
                B && 0 !== G.length
                    ? { sections: (0, T.Er)(Y, G, $), availableSounds: [...J, ...G] }
                    : { sections: Y, availableSounds: J },
            [Y, J, G, B, $],
        ),
        { isNewSound: el, markGuildSeen: ei } = (0, k.A)(),
        er = i.useMemo(() => {
            let e = new Set();
            for (let { categoryInfo: t, items: n } of et)
                t.type === A.Cx.GUILD && n.some((e) => e.type === A.uq.SOUND && el(e.sound)) && e.add(t.guild.id);
            return e;
        }, [et, el]),
        es = i.useMemo(() => (0, b.D8)(V, en, z, n), [V, en, z, n]),
        ea = i.useMemo(() => (B ? es : es.filter((e) => !(0, C.LS)(e))), [es, B]);
    i.useEffect(() => {
        (0, b.by)(V, en, es, n, H);
    }, [V, en, es, n, H]);
    let eo = (0, T.Ip)(et, ea, V),
        eu = i.useMemo(() => eo.filter((e) => e.items.length > 0), [eo]),
        ec = "" !== V,
        ed = _.b0.useSetting(),
        eh = i.useMemo(() => new Set(ed.filter((e) => e !== tc)), [ed]),
        ef = i.useCallback(
            (e) => {
                let t = Array.from(e);
                _.b0.updateSetting(ed.includes(tc) ? [...t, tc] : t);
            },
            [ed],
        ),
        ep = (0, S.oV)({ gridWrapperRef: M, containerWidth: r, showingEmptyState: ec, listPaddingLeft: eR + e_ }),
        {
            expressionsGrid: eg,
            rowCount: ex,
            rowCountBySection: eS,
            columnCounts: ey,
            maxColumns: eE,
        } = (0, S.se)({
            categories: eu,
            collapsedCategories: eh,
            gridWidth: ep,
            listPaddingRight: ew,
            itemNodeWidth: 136,
            itemNodeMargin: ej,
        }),
        {
            gridDispatch: eC,
            getItemProps: eA,
            getRowProps: eb,
            gridContainerProps: eN,
            handleGridContainerKeyDown: ev,
            isUsingKeyboardNavigation: eT,
        } = (0, S.Ff)({
            columnCounts: ey,
            gridNavigatorId: tu,
            itemGrid: eg,
            itemList: D,
            onGridNavigatorItemSelect: q,
            onGridNavigatorPositionChange: td,
        });
    i.useEffect(
        () =>
            p.LW.subscribe(
                (e) => e.inspectedExpressionPosition,
                (e) => {
                    null != e &&
                        e.source !== x.t.GRID_NAVIGATOR_EVENT &&
                        eC({ type: o.n.SET_FOCUSED_POSITION, x: e.columnIndex, y: e.rowIndex });
                },
            ),
        [eC],
    );
    let ek = (0, u.bG)([R.A], () => R.A.getMediaSessionId());
    return (
        (0, f.A)({
            type: a.ImpressionTypes.POPOUT,
            name: a.ImpressionNames.SOUNDBOARD_POPOUT,
            properties: {
                source: m,
                guild_id: t,
                media_session_id: ek,
                available_custom_sounds_count: ee.unlockedCustomSoundCount,
                unavailable_custom_sounds_count: ee.lockedCustomSoundCount,
                favorite_sounds_count: ee.favoriteSoundCount,
                type: ta.c4.FULL_PICKER,
            },
        }),
        i.useEffect(() => p.LW.resetStoreState, []),
        i.useLayoutEffect(() => {
            U.current?.focus();
        }, []),
        (0, l.jsxs)("div", {
            className: s()(to.iE, { [to.jD]: "popout" === N }),
            ...th(N),
            children: [
                (0, l.jsxs)("div", {
                    className: to.wx,
                    children: [
                        (0, l.jsx)(y.A, {
                            ref: U,
                            store: p.LW,
                            hasSendableExpressions: !0,
                            onKeyDown: ev,
                            expressionsListRef: D,
                            gridNavigatorId: tu,
                            defaultSearchPlaceholder: em.intl.string(em.t.sKt3xS),
                        }),
                        (0, l.jsx)(E.Gq, {
                            renderPopout: () => (0, l.jsx)(E.qn, {}),
                            tooltipText: em.intl.string(em.t["19lt24"]),
                            position: "top",
                            clickableClassName: to.bk,
                            children: (0, l.jsx)(c.VoiceNormalIcon, { size: "md", color: "currentColor" }),
                        }),
                    ],
                }),
                null != L && !1 !== L ? (0, l.jsx)("div", { className: to.lm, children: L }) : null,
                (0, l.jsx)("div", {
                    ref: M,
                    className: to.AD,
                    style: { "--custom-soundboard-columns": eE },
                    id: tu,
                    onMouseLeave: () => (0, P.Uf)(p.LW),
                    onMouseMove: (e) => (0, P.Hn)(p.LW, e),
                    ...eN,
                    children: (0, l.jsx)(eF, {
                        ref: D,
                        categories: eu,
                        collapsedCategories: eh,
                        setCollapsedCategories: ef,
                        expressionsGrid: eg,
                        rowCount: ex,
                        rowCountBySection: eS,
                        getItemProps: eA,
                        getRowProps: eb,
                        isUsingKeyboardNavigation: eT,
                        onSelectItem: q,
                        channel: n,
                        guildId: t,
                        hasNitro: $,
                        isInteractive: !X,
                        analyticsLocations: H,
                        isSearching: ec,
                        isNewSound: el,
                        guildIdsWithNewSounds: er,
                        markGuildSeen: ei,
                        analyticsLocation: K,
                        openPremiumUpsellForSound: Q,
                    }),
                }),
                ec
                    ? null
                    : (0, l.jsx)(e$, {
                          className: to.jv,
                          soundsListRef: D,
                          categories: eu,
                          expressionsGrid: eg,
                          guildId: t,
                          hasNitro: $,
                          guildIdsWithNewSounds: er,
                          isNewSound: el,
                      }),
                (0, l.jsx)(tr, { className: to.qV, hintClassName: to.g, expressionsGrid: eg, onClose: d }),
            ],
        })
    );
}
let tf = function (e) {
    let { fetching: t, maybeFetchData: n } = (0, N.A)(),
        { analyticsLocations: r } = (0, m.Ay)(h.A.SOUNDBOARD_POPOUT);
    return (
        i.useEffect(() => {
            n();
        }, [n]),
        (0, l.jsx)(m.f5, {
            value: r,
            children: t
                ? (0, l.jsx)("div", {
                      className: s()(to.iE, { [to.jD]: "popout" === e.presentation }),
                      ...th(e.presentation ?? "tab"),
                      children: (0, l.jsx)(d.y, { className: to.Mz }),
                  })
                : (0, l.jsx)(tm, { ...e }),
        })
    );
};
