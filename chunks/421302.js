n.d(t, { A: () => tp });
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
    f = n(688810),
    m = n(139286),
    p = n(850992),
    g = n(151271),
    x = n(60587),
    S = n(887695),
    E = n(101024),
    y = n(456086),
    A = n(942875),
    C = n(807348),
    I = n(123741),
    b = n(147472),
    v = n(237248),
    N = n(895220),
    k = n(105415),
    T = n(258204),
    j = n(148866),
    _ = n(253932),
    R = n(495867),
    P = n(977997),
    O = n(927578),
    w = n(126136),
    L = n(803246),
    D = n(837381),
    M = n(27232),
    U = n(406810),
    V = n(111159),
    F = n(403581),
    W = n(369606),
    B = n(775602),
    G = n(521588),
    K = n(318845),
    H = n(114028),
    z = n(587056),
    q = n(531685),
    Q = n(400041),
    $ = n(950979),
    Z = n(360627),
    X = n(462180),
    Y = n(646514),
    J = n(805251),
    ee = n(537652),
    et = n(520117),
    en = n(962125),
    el = n(314836),
    ei = n(240248),
    er = n(814174),
    es = n(546117),
    ea = n(37925),
    eo = n(182694),
    eu = n(565645),
    ec = n(415078);
function ed(e) {
    return null != e.emojiId || null != e.emojiName;
}
let eh = i.memo(function (e) {
    let { items: t, className: n } = e,
        i = t.flatMap((e) => (e.type === C.uq.SOUND ? [e.sound] : []));
    if (0 === i.length) return null;
    let r = i.filter(ed),
        s = (r.length > 0 ? r : i).slice(0, 3);
    return (0, l.jsx)(ec.A, {
        items: s.map((e) =>
            ed(e)
                ? (0, l.jsx)(eu.A, { emojiId: e.emojiId, emojiName: e.emojiName }, e.soundId)
                : (0, l.jsx)(c.VoiceNormalIcon, { size: "xs", color: "currentColor" }, e.soundId),
        ),
        totalCount: i.length,
        framed: !0,
        className: n,
    });
});
var ef = n(522174),
    em = n(146587),
    ep = n(130496);
function eg(e) {
    switch (e.type) {
        case C.Cx.FAVORITES:
            return em.intl.string(em.t.k8fFjp);
        case C.Cx.FREQUENTLY_USED:
            return em.intl.string(em.t["+cGVV6"]);
        case C.Cx.GUILD:
            return e.guild.name;
        case C.Cx.TOP_SOUNDS:
            return em.intl.formatToPlainString(em.t.GXs41w, { guildName: e.guild.name });
        case C.Cx.DEFAULTS:
            return em.intl.string(em.t.Rtvk9X);
        case C.Cx.NITRO_PREMIUM:
            return em.intl.string(ep.default.Nws1CD);
        case C.Cx.SEARCH:
            return em.intl.string(ef.default.bGjkAy);
    }
}
var ex = n(435558),
    eS = n(240864),
    eE = n(89366),
    ey = n(202639),
    eA = n(521440),
    eC = n(129230),
    eI = n(652215),
    eb = n(682901),
    ev = n(703305);
let eN = (0, ex.throttle)(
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
            { isNitroLockedSectionVisible: o } = (0, eS.s)({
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
var ek = n(698279),
    eT = n(524177),
    ej = n(663183);
let e_ = (0, ei.xI)(Y.A.space.PX_8),
    eR = (0, ei.xI)(Y.A.space.PX_8),
    eP = (0, ei.xI)(Y.A.space.PX_8),
    eO = (0, ei.xI)(Y.A.space.PX_8),
    ew = (0, ei.xI)(Y.A.space.PX_48),
    eL = (0, ei.xI)(Y.A.space.PX_40),
    eD = (0, ei.xI)(Y.A.space.PX_16),
    eM = [0, eO, 72, eP],
    eU = [0, eO, 142, eP];
function eV(e) {
    return `${e.key}`;
}
function eF(e) {
    let { onSeen: t } = e,
        n = (0, et.A)({ onVisible: t, minTimeVisibleMs: 500 });
    return (0, l.jsx)("span", { ref: n, "aria-hidden": !0 });
}
let eW = function (e) {
        let {
                categories: t,
                collapsedCategories: n,
                setCollapsedCategories: r,
                expressionsGrid: a,
                rowCount: o,
                rowCountBySection: u,
                getItemProps: c,
                getRowProps: d,
                isUsingKeyboardNavigation: m,
                onSelectItem: E,
                channel: y,
                guildId: A,
                hasNitro: I,
                isInteractive: b,
                analyticsLocations: v,
                isSearching: N,
                isNewSound: k,
                guildIdsWithNewSounds: T,
                markGuildSeen: _,
                analyticsLocation: P,
                openPremiumUpsellForSound: w,
                ref: L,
            } = e,
            D = i.useRef(!1),
            B = i.useRef(null),
            [G, K, z] = p.LW.useStore(
                (e) => [
                    e.activeCategoryIndex,
                    e.inspectedExpressionPosition.rowIndex,
                    e.inspectedExpressionPosition.source === x.t.INITIAL_FOCUS,
                ],
                X.x,
            ),
            q = (0, g.RQ)((e) => e.searchQuery),
            {
                toggleSection: $,
                isHeaderCollapsed: Y,
                getSectionClassName: et,
                getPreview: ei,
            } = (0, eo.Ay)({ listRef: B, collapsedSections: n, setCollapsedSections: r }),
            eu = i.useMemo(() => t.map((e) => ({ isNitroLocked: (0, H.B)(e.categoryInfo, I, A) })), [t, I, A]),
            ec = i.useCallback((e) => eu[e]?.isNitroLocked === !0, [eu]),
            ed = i.useCallback((e) => !ec(e) && ec(e + 1), [ec]),
            ef = i.useCallback((e) => ec(e) && !ec(e + 1), [ec]),
            ep = i.useCallback((e) => (ed(e) ? 41 : 33 * !!ef(e)), [ed, ef]),
            ex = i.useCallback(
                (e) =>
                    ed(e)
                        ? (0, l.jsx)(ea.p, {}, "nitro-start-divider")
                        : ef(e)
                          ? (0, l.jsx)(ea.v, {}, "nitro-end-divider")
                          : null,
                [ed, ef],
            ),
            eS = eu.some((e) => e.isNitroLocked),
            { onScroll: e_, upsell: eR } = (function (e) {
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
                    { analyticsLocations: d } = (0, f.Ay)(h.A.PREMIUM_UPSELL),
                    [m, p] = i.useState(!1),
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
                    x = t && m && "" === s;
                return (i.useEffect(() => {
                    x &&
                        eC.default.track(eI.HAw.PREMIUM_UPSELL_VIEWED, {
                            type: eb.e.SOUNDBOARD_PICKER_FLOATING_UPSELL,
                            location: n,
                            location_stack: d,
                            sku_id: O.Ay.getSkuIdForPremiumType(eb.PremiumTypes.TIER_2),
                            voice_guild_id: R.A.getGuildId() ?? null,
                        });
                }, [x, n, d]),
                t)
                    ? {
                          onScroll: g,
                          upsell: (0, l.jsx)(ey.d, {
                              className: ev.Kv,
                              showUpsell: x,
                              text: em.intl.format(em.t["tw/SSq"], {
                                  nitroTierName: (0, O.Dd)(eb.PremiumTypes.TIER_2),
                                  onClick: c,
                              }),
                              button: (0, O.LE)((0, eE.qD)(), eb.pe.TIER_2) ?? em.intl.string(em.t.pj0XBN),
                              buttonAnalyticsObject: { section: eI.JJy.SOUND_PICKER_FLOATING_UPSELL },
                              leadingAction: (0, l.jsx)(eA.l, {
                                  size: "sm",
                                  className: ev.ij,
                                  location: h.A.PREMIUM_WISHLIST_SOUNDBOARD_UPSELL,
                                  forceDarkTheme: !0,
                              }),
                          }),
                      }
                    : { onScroll: g, upsell: null };
            })({
                canShowUpsell: eS,
                analyticsLocation: P,
                listRef: B,
                searchQuery: q,
                nitroLockedSectionStates: eu,
                sectionHeaderHeight: eL,
                sectionFooterHeight: ep,
                onNitroLinkClick: w,
            });
        i.useEffect(() => {
            e_(B.current?.getScrollerNode()?.scrollTop ?? 0);
        }, [e_, u]);
        let eP = i.useCallback(
                (e, n) => {
                    let l = t[e];
                    if (null == l) return;
                    let i = $(eV(l), e);
                    (0, Z.sj)({
                        location: { page: eI.liQ.SOUNDBOARD_POPOUT },
                        tab: ek.kx.SOUNDBOARD,
                        collapsed: !i,
                        section: (0, Z.Pk)(l.categoryInfo.type),
                        sectionIndex: e,
                        source: (0, Z.zs)(n),
                        guildId: A ?? null,
                        numExpressions: l.items.length,
                    });
                },
                [t, A, $],
            ),
            eO = i.useCallback(
                (e, n) => {
                    let { sectionIndex: i } = n,
                        r = a[e],
                        s = t[i];
                    if (null == r || null == s) return null;
                    let o = d(e),
                        u = ec(i),
                        h = K === e;
                    return (0, l.jsx)(
                        "ul",
                        {
                            ...o,
                            className: ej.nM,
                            children: r.map((t, n) =>
                                (0, l.jsx)(
                                    el.A,
                                    {
                                        descriptor: t,
                                        soundButtonProps: {
                                            channel: y,
                                            interactive: b,
                                            forceSecondaryActions: !0,
                                            analyticsLocations: (0, j.M)(v, t.category),
                                            lockStyle: "badge",
                                        },
                                        rowIndex: e,
                                        columnIndex: n,
                                        isUsingKeyboardNavigation: h && (m.current || z),
                                        getItemProps: (t) => c(e, t),
                                        onSelectItem: E,
                                        onItemMouseEnter: (t) =>
                                            p.LW.setInspectedExpressionPosition(t, e, x.t.MOUSE_EVENT),
                                        isNitroLocked: u,
                                        showLockForDisabledSound: !0,
                                        inExpressionPicker: !0,
                                        isNew: t.item.type === C.uq.SOUND && k(t.item.sound),
                                    },
                                    t.item.type === C.uq.SOUND
                                        ? `sound-${t.item.sound.soundId}`
                                        : `add-sound-${t.item.guild.id}`,
                                ),
                            ),
                        },
                        `row-${o["aria-rowindex"]}`,
                    );
                },
                [a, t, d, c, ec, K, z, y, b, v, m, E, k],
            ),
            eW = i.useCallback(
                (e) => {
                    let n = t[e];
                    if (null == n) return null;
                    let { categoryInfo: i } = n,
                        r = eV(n);
                    if (i.type === C.Cx.SEARCH) return (0, l.jsx)(es.A, { className: eT.ln, children: eg(i) }, r);
                    let a = Y(r),
                        o = ei(r),
                        u = i.type === C.Cx.GUILD && T.has(i.guild.id) ? i.guild.id : null;
                    return (0, l.jsx)(
                        es.A,
                        {
                            className: s()(eT.ln, ev.bV),
                            icon: (function (e) {
                                switch (e.type) {
                                    case C.Cx.FAVORITES:
                                        return (0, l.jsx)(M.StarIcon, { size: "xs", color: "currentColor" });
                                    case C.Cx.FREQUENTLY_USED:
                                        return (0, l.jsx)(U.ClockIcon, { size: "xs", color: "currentColor" });
                                    case C.Cx.GUILD:
                                        return (0, l.jsx)(Q.A, {
                                            guild: e.guild,
                                            size: eD,
                                            shouldAnimate: !1,
                                            className: eT.I4,
                                        });
                                    case C.Cx.TOP_SOUNDS:
                                        return (0, l.jsx)(W.TrophyIcon, { size: "xs", color: "currentColor" });
                                    case C.Cx.DEFAULTS:
                                        return (0, l.jsx)(V.ClydeIcon, { size: "xs", color: "currentColor" });
                                    case C.Cx.NITRO_PREMIUM:
                                        return (0, l.jsx)(F.NitroWheelIcon, { size: "xs", color: "currentColor" });
                                    case C.Cx.SEARCH:
                                        return null;
                                }
                            })(i),
                            isCollapsed: a,
                            collapsedPreview: (0, l.jsx)(eh, { items: n.items, className: o.className }),
                            isPreviewShown: o.isVisible,
                            trailing:
                                null != u
                                    ? (0, l.jsxs)("span", {
                                          className: ej.Ad,
                                          children: [
                                              (0, l.jsx)(J.E, { type: "new", variant: "primary" }),
                                              a ? null : (0, l.jsx)(eF, { onSeen: () => _(u) }),
                                          ],
                                      })
                                    : void 0,
                            onClick: (t) => eP(e, t),
                            children: eg(i),
                        },
                        r,
                    );
                },
                [t, Y, ei, T, _, eP],
            ),
            eB = i.useCallback(
                (e, n) => {
                    let i = t[e],
                        r = ec(e);
                    return (0, l.jsx)(
                        "div",
                        {
                            role: "rowgroup",
                            [eo.uQ]: e,
                            className: s()(eT.uW, null == i ? void 0 : et(eV(i)), {
                                [ev.ES]: r,
                                [ev.yW]: r && !ec(e - 1),
                                [ev.Mk]: ef(e),
                            }),
                            children: n,
                        },
                        e,
                    );
                },
                [t, et, ec, ef],
            ),
            eG = (0, S.Fk)({
                activeCategoryIndex: G,
                isScrolling: D,
                listRef: B,
                onActiveCategoryIndexChange: p.LW.setActiveCategoryIndex,
                scrollOffset: 20,
                searchQuery: q,
            }),
            eK = i.useCallback(
                (e) => {
                    (eG(e), e_(e));
                },
                [eG, e_],
            );
        return ((0, S.FV)({ searchQuery: q, activeCategoryIndex: G, listRef: B }),
        i.useImperativeHandle(
            L,
            () => ({
                scrollTo: function () {
                    for (var e = arguments.length, t = Array(e), n = 0; n < e; n++) t[n] = arguments[n];
                    return B.current?.scrollTo(...t);
                },
                scrollToSync: function () {
                    for (var e = arguments.length, t = Array(e), n = 0; n < e; n++) t[n] = arguments[n];
                    return B.current?.scrollToSync(...t);
                },
                getRowDescriptors: () => B.current?.getRowDescriptors() ?? [],
                getSectionDescriptors: () => B.current?.getSectionDescriptors() ?? [],
                scrollToSectionTop: function () {
                    for (var e = arguments.length, t = Array(e), n = 0; n < e; n++) t[n] = arguments[n];
                    return B.current?.scrollToSectionTop(...t);
                },
                scrollRowIntoView: function () {
                    for (var e = arguments.length, t = Array(e), n = 0; n < e; n++) t[n] = arguments[n];
                    return B.current?.scrollRowIntoView(...t);
                },
                getScrollerNode: function () {
                    for (var e = arguments.length, t = Array(e), n = 0; n < e; n++) t[n] = arguments[n];
                    return B.current?.getScrollerNode(...t);
                },
                scrollIntoViewNode: function () {
                    for (var e = arguments.length, t = Array(e), n = 0; n < e; n++) t[n] = arguments[n];
                    return B.current?.scrollIntoViewNode(...t);
                },
                getListDimensions: function () {
                    for (var e = arguments.length, t = Array(e), n = 0; n < e; n++) t[n] = arguments[n];
                    return B.current?.getListDimensions(...t) ?? { height: -1, totalHeight: -1 };
                },
            }),
            [],
        ),
        N && 0 === t.length)
            ? (0, l.jsx)(ee.A, { message: em.intl.string(em.t.bgDdNK) })
            : (0, l.jsxs)(l.Fragment, {
                  children: [
                      (0, l.jsx)(en.A, {
                          role: "none presentation",
                          className: ej.p_,
                          listPadding: eS ? eU : eM,
                          onScroll: eK,
                          renderRow: eO,
                          renderSection: eB,
                          renderSectionHeader: eW,
                          renderSectionFooter: ex,
                          rowCount: o,
                          rowCountBySection: u,
                          rowHeight: ew,
                          sectionHeaderHeight: eL,
                          sectionFooterHeight: ep,
                          stickyHeaders: !0,
                          ref: B,
                      }),
                      (0, l.jsx)(er.A, { children: eR }),
                  ],
              });
    },
    eB = "soundboard-picker-category-",
    { itemIdForIndex: eG } = (0, K.J)(eB);
function eK() {
    return 0;
}
function eH() {
    return eL;
}
function ez(e) {
    return e?.type === C.Cx.GUILD;
}
function eq(e, t) {
    let n = e[t + 1];
    return null != n && ez(e[t]?.categoryInfo) && !ez(n.categoryInfo);
}
function eQ(e) {
    let { categoryInfo: t } = e,
        n = { size: "custom", color: "currentColor", className: $.FB.categoryIcon, height: 20, width: 20 };
    switch (t.type) {
        case C.Cx.FAVORITES:
            return (0, l.jsx)(M.StarIcon, { ...n });
        case C.Cx.FREQUENTLY_USED:
            return (0, l.jsx)(U.ClockIcon, { ...n });
        case C.Cx.DEFAULTS:
            return (0, l.jsx)(V.ClydeIcon, { ...n });
        case C.Cx.NITRO_PREMIUM:
            return (0, l.jsx)(F.NitroWheelIcon, { ...n });
        case C.Cx.TOP_SOUNDS:
            return (0, l.jsx)(W.TrophyIcon, { ...n });
        default:
            return null;
    }
}
function e$(e) {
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
        h = (0, D.rm)(eG(n)),
        { categoryInfo: f } = t,
        m = f.type === C.Cx.GUILD ? f.guild : null;
    return (0, l.jsxs)(i.Fragment, {
        children: [
            (0, l.jsx)($.tC, {
                label: eg(f),
                isSelected: s,
                isGlyph: null == m,
                listItemProps: h,
                onClick: (e) => {
                    ((0, Z.t_)(e, {
                        location: { page: eI.liQ.SOUNDBOARD_POPOUT },
                        tab: ek.kx.SOUNDBOARD,
                        section: (0, Z.Pk)(f.type),
                        categoryIndex: n,
                        numCategories: r.length,
                        guildId: c ?? null,
                        numExpressions: t.items.length,
                    }),
                        d());
                },
                children:
                    null != m
                        ? (0, l.jsxs)(l.Fragment, {
                              children: [
                                  (0, l.jsx)(Q.A, { guild: m, isSelected: s, shouldAnimate: a, isLocked: o }),
                                  u ? (0, l.jsx)(G.a, { bottom: -2, right: -2, showBlurpleTreatment: !0 }) : null,
                              ],
                          })
                        : (0, l.jsx)(eQ, { categoryInfo: f }),
            }),
            eq(r, n) ? (0, l.jsx)($.iQ, {}) : null,
        ],
    });
}
function eZ(e) {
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
        f = i.useRef(null),
        m = (0, u.bG)([B.Ay], () => B.Ay.useReducedMotion),
        g = (0, u.bG)([q.A], () => q.A.isFocused()),
        x = !m && g,
        S = i.useCallback((e) => eq(r, e), [r]),
        {
            railClassName: E,
            updateScrollState: y,
            getScrollOffsetForIndex: A,
        } = (0, $.gc)({
            categoryListRef: f,
            categoryCount: r.length,
            hasShortcut: !1,
            getShortcutTop: eK,
            hasSeparatorAt: S,
        }),
        I = i.useCallback((e) => d.has(e), [d]),
        b = i.useCallback(
            (e) =>
                (0, z.s)({
                    categoryIndex: e,
                    categories: r,
                    soundsGrid: a,
                    list: n.current,
                    hasNewSounds: I,
                    isNewSound: h,
                    getSectionHeaderHeight: eH,
                }),
            [r, a, n, I, h],
        ),
        v = i.useCallback(
            (e, t, n, i) => {
                let s = r[t],
                    { categoryInfo: a } = s;
                return (0, l.jsx)(
                    e$,
                    {
                        category: s,
                        categoryIndex: t,
                        categories: r,
                        isSelected: i,
                        shouldAnimate: x,
                        isNitroLocked: (0, H.B)(a, c, o),
                        hasNewSounds: a.type === C.Cx.GUILD && d.has(a.guild.id),
                        guildId: o,
                        onClick: n,
                    },
                    `${s.key}`,
                );
            },
            [r, x, c, o, d],
        ),
        N = i.useCallback((e, t) => 52 + 13 * !!S(t), [S]);
    return (0, l.jsx)(K.A, {
        className: s()(t, E),
        categoryListRef: f,
        expressionsListRef: n,
        store: p.LW,
        listPadding: $.yq,
        onScroll: y,
        renderCategoryListItem: v,
        rowCount: r.length,
        categories: r,
        categoryHeight: N,
        getScrollOffsetForIndex: A,
        getScrollOffsetForCategory: b,
        navId: "soundboard-picker-categories",
        itemIdPrefix: eB,
    });
}
var eX = n(554146),
    eY = n(191023),
    eJ = n(192308),
    e0 = n(695366),
    e1 = n(834730),
    e2 = n(28863),
    e5 = n(939249),
    e8 = n(789645),
    e3 = n(826673),
    e6 = n(209932),
    e4 = n(71393),
    e7 = n(532624),
    e9 = n(723702),
    te = n(350535),
    tt = n(974504),
    tn = n(377912),
    tl = n(697803);
function ti(e) {
    let { sound: t, className: n, isClosing: i } = e,
        r = (0, u.bG)([e6.A], () => e6.A.isFavoriteSound(t.soundId), [t.soundId]),
        s = (0, u.bG)([e4.A], () => e4.A.getGuild(t.guildId), [t.guildId]),
        a = (0, u.bG)([B.Ay], () => B.Ay.useReducedMotion, []),
        o = (0, u.bG)([q.A], () => q.A.isFocused()),
        c = null != t.emojiId || null != t.emojiName;
    return (0, l.jsx)(tt.A, {
        className: n,
        isClosing: i,
        graphicPrimary: c
            ? (0, l.jsx)(eu.A, { emojiId: t.emojiId, emojiName: t.emojiName, className: tl.Zg })
            : (0, l.jsx)(eY.ImageIcon, { size: "md", color: "currentColor", className: tl.Zg }),
        graphicSecondary: null != s ? (0, l.jsx)(Q.A, { guild: s, size: 32, shouldAnimate: !a && o }) : null,
        titlePrimary: (0, A._9)(t),
        titleSecondary: s?.name,
        isFavorite: r,
    });
}
function tr(e) {
    let { className: t, onClose: r } = e,
        a = (0, u.bG)([e7.Ay], () => e7.Ay.getKeybindForAction(eI.hCu.SOUNDBOARD_HOLD)),
        [o, c] = i.useState(() => (0, e3.k8)(eX.M.SOUNDBOARD_KEYBIND_TIP));
    if (null == a || !(0, e9.uF)() || o) return null;
    let d = () => {
        (r(),
            (0, eJ.mM)(async () => {
                let { default: e } = await Promise.all([n.e(161411), n.e(498640), n.e(454085), n.e(912618)]).then(
                    n.bind(n, 29681),
                );
                return (t) => (0, l.jsx)(e, { ...t });
            }));
    };
    return (0, l.jsxs)("div", {
        className: s()(tl.g, t),
        children: [
            (0, l.jsx)(e0.CircleErrorIcon, {
                size: "custom",
                width: 20,
                height: 20,
                color: "currentColor",
                className: tl.QW,
            }),
            (0, l.jsx)(e1.E, {
                variant: "body-sm/medium",
                color: "text-default",
                className: tl.L5,
                children: em.intl.format(em.t.udMTth, {
                    keybind: (0, te.dI)(a.shortcut, !0),
                    openSettingsHook: (e, t) => (0, l.jsx)(e2.Anchor, { onClick: d, children: e }, t),
                }),
            }),
            (0, l.jsx)(e5.D, {
                className: tl.b,
                "aria-label": em.intl.string(em.t.cpT0Cq),
                onClick: () => {
                    ((0, e3.Dr)(eX.M.SOUNDBOARD_KEYBIND_TIP), c(!0));
                },
                children: (0, l.jsx)(e8.XSmallIcon, { size: "xs", color: "currentColor" }),
            }),
        ],
    });
}
function ts(e) {
    let { className: t, hintClassName: n, expressionsGrid: i, onClose: r } = e,
        s = p.LW.useStore((e) => e.inspectedExpressionPosition),
        a = i[s.rowIndex]?.[s.columnIndex],
        o = (0, L.I)(s) && a?.item.type === C.uq.SOUND ? a.item.sound : null,
        { item: u, isClosing: c } = (0, tn.A)(o);
    return null != u
        ? (0, l.jsx)(ti, { sound: u, className: t, isClosing: c })
        : (0, l.jsx)(tr, { className: n, onClose: r });
}
var ta = n(732139),
    to = n(980504),
    tu = n(22736);
let tc = "soundboard-picker-grid",
    td = `${C.Cx.SEARCH}`;
function th(e, t) {
    p.LW.setInspectedExpressionPosition(e, t, x.t.GRID_NAVIGATOR_EVENT);
}
function tf(e) {
    return "tab" === e ? { id: ta.AA, "aria-labelledby": ta.N6, role: "tabpanel" } : {};
}
function tm(e) {
    let {
            guildId: t,
            channel: n,
            containerWidth: r,
            onClose: d,
            onSelect: h,
            analyticsSource: f,
            presentation: v = "tab",
            gridNotice: D,
        } = e,
        M = i.useRef(null),
        U = i.useRef(null),
        V = i.useRef(null),
        F = (0, g.RQ)((e) => e.searchQuery),
        W = null == h,
        { placement: B } = I.fe.useConfig({ location: to.K1 }, { autoTrackExposure: W }),
        G = (0, N.A)(to.K1),
        K = W && B !== I.XQ.OFF,
        {
            analyticsLocation: H,
            analyticsLocations: z,
            currentUser: q,
            handleSelectItem: Q,
            openPremiumUpsellForSound: $,
        } = (0, j.A)({
            channel: n,
            onClose: d,
            onSelect: h,
            shouldValidateSelectedSound: !0,
            suppressPlaySound: !1,
            shouldShowLockedSounds: !0,
            shouldIncludeNitroPremiumSounds: K,
        }),
        Z = (0, O.TW)(q, eb.PremiumTypes.TIER_2),
        X = (0, u.bG)([P.A], () => P.A.getVoiceState(t, q?.id ?? "")),
        Y = X?.selfDeaf === !0 || X?.mute === !0 || X?.suppress === !0,
        {
            categories: J,
            availableSounds: ee,
            soundCounts: et,
        } = (0, k.Ay)(n, { favoritableNitroPremiumSounds: K ? G : to.pD }),
        { sections: en, availableSounds: el } = i.useMemo(
            () =>
                K && 0 !== G.length
                    ? { sections: (0, k.Er)(J, G, Z), availableSounds: [...ee, ...G] }
                    : { sections: J, availableSounds: ee },
            [J, ee, G, K, Z],
        ),
        { isNewSound: ei, markGuildSeen: er } = (0, T.A)(),
        es = i.useMemo(() => {
            let e = new Set();
            for (let { categoryInfo: t, items: n } of en)
                t.type === C.Cx.GUILD && n.some((e) => e.type === C.uq.SOUND && ei(e.sound)) && e.add(t.guild.id);
            return e;
        }, [en, ei]),
        ea = i.useMemo(() => (0, b.D8)(F, el, q, n), [F, el, q, n]),
        eo = i.useMemo(() => (K ? ea : ea.filter((e) => !(0, A.LS)(e))), [ea, K]);
    i.useEffect(() => {
        (0, b.by)(F, el, ea, n, z);
    }, [F, el, ea, n, z]);
    let eu = (0, k.Ip)(en, eo, F),
        ec = i.useMemo(() => eu.filter((e) => e.items.length > 0), [eu]),
        ed = "" !== F,
        eh = _.b0.useSetting(),
        ef = i.useMemo(() => new Set(eh.filter((e) => e !== td)), [eh]),
        ep = i.useCallback(
            (e) => {
                let t = Array.from(e);
                _.b0.updateSetting(eh.includes(td) ? [...t, td] : t);
            },
            [eh],
        ),
        eg = (0, S.oV)({ gridWrapperRef: M, containerWidth: r, showingEmptyState: ed, listPaddingLeft: eP + eR }),
        {
            expressionsGrid: ex,
            rowCount: eS,
            rowCountBySection: eE,
            columnCounts: ey,
            maxColumns: eA,
        } = (0, S.se)({
            categories: ec,
            collapsedCategories: ef,
            gridWidth: eg,
            listPaddingRight: eO,
            itemNodeWidth: 136,
            itemNodeMargin: e_,
        }),
        {
            gridDispatch: eC,
            getItemProps: eI,
            getRowProps: ev,
            gridContainerProps: eN,
            handleGridContainerKeyDown: ek,
            isUsingKeyboardNavigation: eT,
        } = (0, S.Ff)({
            columnCounts: ey,
            gridNavigatorId: tc,
            itemGrid: ex,
            itemList: U,
            onGridNavigatorItemSelect: Q,
            onGridNavigatorPositionChange: th,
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
    let ej = (0, u.bG)([R.A], () => R.A.getMediaSessionId());
    return (
        (0, m.A)({
            type: a.ImpressionTypes.POPOUT,
            name: a.ImpressionNames.SOUNDBOARD_POPOUT,
            properties: {
                source: f,
                guild_id: t,
                media_session_id: ej,
                available_custom_sounds_count: et.unlockedCustomSoundCount,
                unavailable_custom_sounds_count: et.lockedCustomSoundCount,
                favorite_sounds_count: et.favoriteSoundCount,
                type: to.c4.FULL_PICKER,
            },
        }),
        i.useEffect(() => p.LW.resetStoreState, []),
        (0, L.A)(ex[0]?.[0] != null, p.LW.setInitialExpressionPosition),
        i.useLayoutEffect(() => {
            V.current?.focus();
        }, []),
        (0, l.jsxs)("div", {
            className: s()(tu.iE, { [tu.jD]: "popout" === v }),
            ...tf(v),
            children: [
                (0, l.jsxs)("div", {
                    className: tu.wx,
                    children: [
                        (0, l.jsx)(E.A, {
                            ref: V,
                            store: p.LW,
                            hasSendableExpressions: !0,
                            onKeyDown: ek,
                            expressionsListRef: U,
                            gridNavigatorId: tc,
                            defaultSearchPlaceholder: em.intl.string(em.t.sKt3xS),
                        }),
                        (0, l.jsx)(y.Gq, {
                            renderPopout: () => (0, l.jsx)(y.qn, {}),
                            tooltipText: em.intl.string(em.t["19lt24"]),
                            position: "top",
                            clickableClassName: tu.bk,
                            children: (0, l.jsx)(c.VoiceNormalIcon, { size: "md", color: "currentColor" }),
                        }),
                    ],
                }),
                null != D && !1 !== D ? (0, l.jsx)("div", { className: tu.lm, children: D }) : null,
                (0, l.jsx)("div", {
                    ref: M,
                    className: tu.AD,
                    style: { "--custom-soundboard-columns": eA },
                    id: tc,
                    onMouseLeave: () => (0, w.Uf)(p.LW),
                    onMouseMove: (e) => (0, w.Hn)(p.LW, e),
                    ...eN,
                    children: (0, l.jsx)(eW, {
                        ref: U,
                        categories: ec,
                        collapsedCategories: ef,
                        setCollapsedCategories: ep,
                        expressionsGrid: ex,
                        rowCount: eS,
                        rowCountBySection: eE,
                        getItemProps: eI,
                        getRowProps: ev,
                        isUsingKeyboardNavigation: eT,
                        onSelectItem: Q,
                        channel: n,
                        guildId: t,
                        hasNitro: Z,
                        isInteractive: !Y,
                        analyticsLocations: z,
                        isSearching: ed,
                        isNewSound: ei,
                        guildIdsWithNewSounds: es,
                        markGuildSeen: er,
                        analyticsLocation: H,
                        openPremiumUpsellForSound: $,
                    }),
                }),
                ed
                    ? null
                    : (0, l.jsx)(eZ, {
                          className: tu.jv,
                          soundsListRef: U,
                          categories: ec,
                          expressionsGrid: ex,
                          guildId: t,
                          hasNitro: Z,
                          guildIdsWithNewSounds: es,
                          isNewSound: ei,
                      }),
                (0, l.jsx)(ts, { className: tu.qV, hintClassName: tu.g, expressionsGrid: ex, onClose: d }),
            ],
        })
    );
}
let tp = function (e) {
    let { fetching: t, maybeFetchData: n } = (0, v.A)(),
        { analyticsLocations: r } = (0, f.Ay)(h.A.SOUNDBOARD_POPOUT);
    return (
        i.useEffect(() => {
            n();
        }, [n]),
        (0, l.jsx)(f.f5, {
            value: r,
            children: t
                ? (0, l.jsx)("div", {
                      className: s()(tu.iE, { [tu.jD]: "popout" === e.presentation }),
                      ...tf(e.presentation ?? "tab"),
                      children: (0, l.jsx)(d.y, { className: tu.Mz }),
                  })
                : (0, l.jsx)(tm, { ...e }),
        })
    );
};
