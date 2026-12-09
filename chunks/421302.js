n.d(t, { A: () => tm });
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
    L = n(837381),
    M = n(27232),
    D = n(406810),
    U = n(111159),
    V = n(403581),
    W = n(369606),
    F = n(775602),
    B = n(521588),
    G = n(318845),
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
        i = t.flatMap((e) => (e.type === C.uq.SOUND ? [e.sound] : []));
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
    ef = n(792996),
    em = n(130496);
function ep(e) {
    switch (e.type) {
        case C.Cx.FAVORITES:
            return ef.intl.string(ef.t.k8fFjp);
        case C.Cx.FREQUENTLY_USED:
            return ef.intl.string(ef.t["+cGVV6"]);
        case C.Cx.GUILD:
            return e.guild.name;
        case C.Cx.TOP_SOUNDS:
            return ef.intl.formatToPlainString(ef.t.GXs41w, { guildName: e.guild.name });
        case C.Cx.DEFAULTS:
            return ef.intl.string(ef.t.Rtvk9X);
        case C.Cx.NITRO_PREMIUM:
            return ef.intl.string(em.default.Nws1CD);
        case C.Cx.SEARCH:
            return ef.intl.string(eh.default.bGjkAy);
    }
}
var eg = n(435558),
    ex = n(240864),
    eS = n(89366),
    eE = n(202639),
    ey = n(521440),
    eA = n(129230),
    eC = n(652215),
    eI = n(682901),
    eb = n(703305);
let ev = (0, eg.throttle)(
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
var eN = n(698279),
    ek = n(524177),
    eT = n(663183);
let ej = (0, el.xI)(X.A.space.PX_8),
    e_ = (0, el.xI)(X.A.space.PX_8),
    eR = (0, el.xI)(X.A.space.PX_8),
    eP = (0, el.xI)(X.A.space.PX_8),
    eO = (0, el.xI)(X.A.space.PX_48),
    ew = (0, el.xI)(X.A.space.PX_40),
    eL = (0, el.xI)(X.A.space.PX_16),
    eM = [0, eP, 72, eR],
    eD = [0, eP, 142, eR];
function eU(e) {
    return `${e.key}`;
}
function eV(e) {
    let { onSeen: t } = e,
        n = (0, ee.A)({ onVisible: t, minTimeVisibleMs: 500 });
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
            F = i.useRef(!1),
            B = i.useRef(null),
            [G, H] = p.LW.useStore((e) => [e.activeCategoryIndex, e.inspectedExpressionPosition.rowIndex], Z.x),
            z = (0, g.RQ)((e) => e.searchQuery),
            {
                toggleSection: Q,
                isHeaderCollapsed: X,
                getSectionClassName: ee,
                getPreview: el,
            } = (0, ea.Ay)({ listRef: B, collapsedSections: n, setCollapsedSections: r }),
            eo = i.useMemo(() => t.map((e) => ({ isNitroLocked: (0, K.B)(e.categoryInfo, I, A) })), [t, I, A]),
            eu = i.useCallback((e) => eo[e]?.isNitroLocked === !0, [eo]),
            ec = i.useCallback((e) => !eu(e) && eu(e + 1), [eu]),
            eh = i.useCallback((e) => eu(e) && !eu(e + 1), [eu]),
            em = i.useCallback((e) => (ec(e) ? 41 : 33 * !!eh(e)), [ec, eh]),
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
                    { analyticsLocations: d } = (0, f.Ay)(h.A.PREMIUM_UPSELL),
                    [m, p] = i.useState(!1),
                    g = i.useCallback(
                        (e) =>
                            ev({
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
                        eA.default.track(eC.HAw.PREMIUM_UPSELL_VIEWED, {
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
                          upsell: (0, l.jsx)(eE.d, {
                              className: eb.Kv,
                              showUpsell: x,
                              text: ef.intl.format(ef.t["tw/SSq"], {
                                  nitroTierName: (0, O.Dd)(eI.PremiumTypes.TIER_2),
                                  onClick: c,
                              }),
                              button: (0, O.LE)((0, eS.qD)(), eI.pe.TIER_2) ?? ef.intl.string(ef.t.pj0XBN),
                              buttonAnalyticsObject: { section: eC.JJy.SOUND_PICKER_FLOATING_UPSELL },
                              leadingAction: (0, l.jsx)(ey.l, {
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
                analyticsLocation: P,
                listRef: B,
                searchQuery: z,
                nitroLockedSectionStates: eo,
                sectionHeaderHeight: ew,
                sectionFooterHeight: em,
                onNitroLinkClick: w,
            });
        i.useEffect(() => {
            ej(B.current?.getScrollerNode()?.scrollTop ?? 0);
        }, [ej, u]);
        let eR = i.useCallback(
                (e, n) => {
                    let l = t[e];
                    if (null == l) return;
                    let i = Q(eU(l), e);
                    (0, $.sj)({
                        location: { page: eC.liQ.SOUNDBOARD_POPOUT },
                        tab: eN.kx.SOUNDBOARD,
                        collapsed: !i,
                        section: (0, $.Pk)(l.categoryInfo.type),
                        sectionIndex: e,
                        source: (0, $.zs)(n),
                        guildId: A ?? null,
                        numExpressions: l.items.length,
                    });
                },
                [t, A, Q],
            ),
            eP = i.useCallback(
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
                            className: eT.nM,
                            children: r.map((t, n) =>
                                (0, l.jsx)(
                                    en.A,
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
                                        isUsingKeyboardNavigation: h && m.current,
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
                [a, t, d, c, eu, H, y, b, v, m, E, k],
            ),
            eW = i.useCallback(
                (e) => {
                    let n = t[e];
                    if (null == n) return null;
                    let { categoryInfo: i } = n,
                        r = eU(n);
                    if (i.type === C.Cx.SEARCH) return (0, l.jsx)(er.A, { className: ek.ln, children: ep(i) }, r);
                    let a = X(r),
                        o = el(r),
                        u = i.type === C.Cx.GUILD && T.has(i.guild.id) ? i.guild.id : null;
                    return (0, l.jsx)(
                        er.A,
                        {
                            className: s()(ek.ln, eb.bV),
                            icon: (function (e) {
                                switch (e.type) {
                                    case C.Cx.FAVORITES:
                                        return (0, l.jsx)(M.StarIcon, { size: "xs", color: "currentColor" });
                                    case C.Cx.FREQUENTLY_USED:
                                        return (0, l.jsx)(D.ClockIcon, { size: "xs", color: "currentColor" });
                                    case C.Cx.GUILD:
                                        return (0, l.jsx)(q.A, {
                                            guild: e.guild,
                                            size: eL,
                                            shouldAnimate: !1,
                                            className: ek.I4,
                                        });
                                    case C.Cx.TOP_SOUNDS:
                                        return (0, l.jsx)(W.TrophyIcon, { size: "xs", color: "currentColor" });
                                    case C.Cx.DEFAULTS:
                                        return (0, l.jsx)(U.ClydeIcon, { size: "xs", color: "currentColor" });
                                    case C.Cx.NITRO_PREMIUM:
                                        return (0, l.jsx)(V.NitroWheelIcon, { size: "xs", color: "currentColor" });
                                    case C.Cx.SEARCH:
                                        return null;
                                }
                            })(i),
                            isCollapsed: a,
                            collapsedPreview: (0, l.jsx)(ed, { items: n.items, className: o.className }),
                            isPreviewShown: o.isVisible,
                            trailing:
                                null != u
                                    ? (0, l.jsxs)("span", {
                                          className: eT.Ad,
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
                [t, X, el, T, _, eR],
            ),
            eF = i.useCallback(
                (e, n) => {
                    let i = t[e],
                        r = eu(e);
                    return (0, l.jsx)(
                        "div",
                        {
                            role: "rowgroup",
                            [ea.uQ]: e,
                            className: s()(ek.uW, null == i ? void 0 : ee(eU(i)), {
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
            eB = (0, S.Fk)({
                activeCategoryIndex: G,
                isScrolling: F,
                listRef: B,
                onActiveCategoryIndexChange: p.LW.setActiveCategoryIndex,
                scrollOffset: 20,
                searchQuery: z,
            }),
            eG = i.useCallback(
                (e) => {
                    (eB(e), ej(e));
                },
                [eB, ej],
            );
        return ((0, S.FV)({ searchQuery: z, activeCategoryIndex: G, listRef: B }),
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
            ? (0, l.jsx)(J.A, { message: ef.intl.string(ef.t.bgDdNK) })
            : (0, l.jsxs)(l.Fragment, {
                  children: [
                      (0, l.jsx)(et.A, {
                          role: "none presentation",
                          className: eT.p_,
                          listPadding: ex ? eD : eM,
                          onScroll: eG,
                          renderRow: eP,
                          renderSection: eF,
                          renderSectionHeader: eW,
                          renderSectionFooter: eg,
                          rowCount: o,
                          rowCountBySection: u,
                          rowHeight: eO,
                          sectionHeaderHeight: ew,
                          sectionFooterHeight: em,
                          stickyHeaders: !0,
                          ref: B,
                      }),
                      (0, l.jsx)(ei.A, { children: e_ }),
                  ],
              });
    },
    eF = "soundboard-picker-category-",
    { itemIdForIndex: eB } = (0, G.J)(eF);
function eG() {
    return 0;
}
function eK() {
    return ew;
}
function eH(e) {
    return e?.type === C.Cx.GUILD;
}
function ez(e, t) {
    let n = e[t + 1];
    return null != n && eH(e[t]?.categoryInfo) && !eH(n.categoryInfo);
}
function eq(e) {
    let { categoryInfo: t } = e,
        n = { size: "custom", color: "currentColor", className: Q.FB.categoryIcon, height: 20, width: 20 };
    switch (t.type) {
        case C.Cx.FAVORITES:
            return (0, l.jsx)(M.StarIcon, { ...n });
        case C.Cx.FREQUENTLY_USED:
            return (0, l.jsx)(D.ClockIcon, { ...n });
        case C.Cx.DEFAULTS:
            return (0, l.jsx)(U.ClydeIcon, { ...n });
        case C.Cx.NITRO_PREMIUM:
            return (0, l.jsx)(V.NitroWheelIcon, { ...n });
        case C.Cx.TOP_SOUNDS:
            return (0, l.jsx)(W.TrophyIcon, { ...n });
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
        h = (0, L.rm)(eB(n)),
        { categoryInfo: f } = t,
        m = f.type === C.Cx.GUILD ? f.guild : null;
    return (0, l.jsxs)(i.Fragment, {
        children: [
            (0, l.jsx)(Q.tC, {
                label: ep(f),
                isSelected: s,
                isGlyph: null == m,
                listItemProps: h,
                onClick: (e) => {
                    ((0, $.t_)(e, {
                        location: { page: eC.liQ.SOUNDBOARD_POPOUT },
                        tab: eN.kx.SOUNDBOARD,
                        section: (0, $.Pk)(f.type),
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
                                  (0, l.jsx)(q.A, { guild: m, isSelected: s, shouldAnimate: a, isLocked: o }),
                                  u ? (0, l.jsx)(B.a, { bottom: -2, right: -2, showBlurpleTreatment: !0 }) : null,
                              ],
                          })
                        : (0, l.jsx)(eq, { categoryInfo: f }),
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
        f = i.useRef(null),
        m = (0, u.bG)([F.Ay], () => F.Ay.useReducedMotion),
        g = (0, u.bG)([z.A], () => z.A.isFocused()),
        x = !m && g,
        S = i.useCallback((e) => ez(r, e), [r]),
        {
            railClassName: E,
            updateScrollState: y,
            getScrollOffsetForIndex: A,
        } = (0, Q.gc)({
            categoryListRef: f,
            categoryCount: r.length,
            hasShortcut: !1,
            getShortcutTop: eG,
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
        v = i.useCallback(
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
    return (0, l.jsx)(G.A, {
        className: s()(t, E),
        categoryListRef: f,
        expressionsListRef: n,
        store: p.LW,
        listPadding: Q.yq,
        onScroll: y,
        renderCategoryListItem: v,
        rowCount: r.length,
        categories: r,
        categoryHeight: N,
        getScrollOffsetForIndex: A,
        getScrollOffsetForCategory: b,
        navId: "soundboard-picker-categories",
        itemIdPrefix: eF,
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
    e7 = n(532624),
    e9 = n(723702),
    e4 = n(350535),
    te = n(974504),
    tt = n(377912),
    tn = n(697803);
function tl(e) {
    let { sound: t, className: n, isClosing: i } = e,
        r = (0, u.bG)([e3.A], () => e3.A.isFavoriteSound(t.soundId), [t.soundId]),
        s = (0, u.bG)([e6.A], () => e6.A.getGuild(t.guildId), [t.guildId]),
        a = (0, u.bG)([F.Ay], () => F.Ay.useReducedMotion, []),
        o = (0, u.bG)([z.A], () => z.A.isFocused()),
        c = null != t.emojiId || null != t.emojiName;
    return (0, l.jsx)(te.A, {
        className: n,
        isClosing: i,
        graphicPrimary: c
            ? (0, l.jsx)(eo.A, { emojiId: t.emojiId, emojiName: t.emojiName, className: tn.Zg })
            : (0, l.jsx)(eX.ImageIcon, { size: "md", color: "currentColor", className: tn.Zg }),
        graphicSecondary: null != s ? (0, l.jsx)(q.A, { guild: s, size: 32, shouldAnimate: !a && o }) : null,
        titlePrimary: (0, A._9)(t),
        titleSecondary: s?.name,
        isFavorite: r,
    });
}
function ti(e) {
    let { className: t, onClose: r } = e,
        a = (0, u.bG)([e7.Ay], () => e7.Ay.getKeybindForAction(eC.hCu.SOUNDBOARD_HOLD)),
        [o, c] = i.useState(() => (0, e8.k8)(eZ.M.SOUNDBOARD_KEYBIND_TIP));
    if (null == a || !(0, e9.uF)() || o) return null;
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
                children: ef.intl.format(ef.t.udMTth, {
                    keybind: (0, e4.dI)(a.shortcut, !0),
                    openSettingsHook: (e, t) => (0, l.jsx)(e1.Anchor, { onClick: d, children: e }, t),
                }),
            }),
            (0, l.jsx)(e2.D, {
                className: tn.b,
                "aria-label": ef.intl.string(ef.t.cpT0Cq),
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
        o = null != s.source && a?.item.type === C.uq.SOUND ? a.item.sound : null,
        { item: u, isClosing: c } = (0, tt.A)(o);
    return null != u
        ? (0, l.jsx)(tl, { sound: u, className: t, isClosing: c })
        : (0, l.jsx)(ti, { className: n, onClose: r });
}
var ts = n(732139),
    ta = n(980504),
    to = n(22736);
let tu = "soundboard-picker-grid",
    tc = `${C.Cx.SEARCH}`;
function td(e, t) {
    p.LW.setInspectedExpressionPosition(e, t, x.t.GRID_NAVIGATOR_EVENT);
}
function th(e) {
    return "tab" === e ? { id: ts.AA, "aria-labelledby": ts.N6, role: "tabpanel" } : {};
}
function tf(e) {
    let {
            guildId: t,
            channel: n,
            containerWidth: r,
            onClose: d,
            onSelect: h,
            analyticsSource: f,
            presentation: v = "tab",
            gridNotice: L,
        } = e,
        M = i.useRef(null),
        D = i.useRef(null),
        U = i.useRef(null),
        V = (0, g.RQ)((e) => e.searchQuery),
        W = null == h,
        { placement: F } = I.fe.useConfig({ location: ta.K1 }, { autoTrackExposure: W }),
        B = (0, N.A)(ta.K1),
        G = W && F !== I.XQ.OFF,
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
            shouldIncludeNitroPremiumSounds: G,
        }),
        $ = (0, O.TW)(z, eI.PremiumTypes.TIER_2),
        Z = (0, u.bG)([P.A], () => P.A.getVoiceState(t, z?.id ?? "")),
        X = Z?.selfDeaf === !0 || Z?.mute === !0 || Z?.suppress === !0,
        {
            categories: Y,
            availableSounds: J,
            soundCounts: ee,
        } = (0, k.Ay)(n, { favoritableNitroPremiumSounds: G ? B : ta.pD }),
        { sections: et, availableSounds: en } = i.useMemo(
            () =>
                G && 0 !== B.length
                    ? { sections: (0, k.Er)(Y, B, $), availableSounds: [...J, ...B] }
                    : { sections: Y, availableSounds: J },
            [Y, J, B, G, $],
        ),
        { isNewSound: el, markGuildSeen: ei } = (0, T.A)(),
        er = i.useMemo(() => {
            let e = new Set();
            for (let { categoryInfo: t, items: n } of et)
                t.type === C.Cx.GUILD && n.some((e) => e.type === C.uq.SOUND && el(e.sound)) && e.add(t.guild.id);
            return e;
        }, [et, el]),
        es = i.useMemo(() => (0, b.D8)(V, en, z, n), [V, en, z, n]),
        ea = i.useMemo(() => (G ? es : es.filter((e) => !(0, A.LS)(e))), [es, G]);
    i.useEffect(() => {
        (0, b.by)(V, en, es, n, H);
    }, [V, en, es, n, H]);
    let eo = (0, k.Ip)(et, ea, V),
        eu = i.useMemo(() => eo.filter((e) => e.items.length > 0), [eo]),
        ec = "" !== V,
        ed = _.b0.useSetting(),
        eh = i.useMemo(() => new Set(ed.filter((e) => e !== tc)), [ed]),
        em = i.useCallback(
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
            columnCounts: eE,
            maxColumns: ey,
        } = (0, S.se)({
            categories: eu,
            collapsedCategories: eh,
            gridWidth: ep,
            listPaddingRight: eP,
            itemNodeWidth: 136,
            itemNodeMargin: ej,
        }),
        {
            gridDispatch: eA,
            getItemProps: eC,
            getRowProps: eb,
            gridContainerProps: ev,
            handleGridContainerKeyDown: eN,
            isUsingKeyboardNavigation: ek,
        } = (0, S.Ff)({
            columnCounts: eE,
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
                        eA({ type: o.n.SET_FOCUSED_POSITION, x: e.columnIndex, y: e.rowIndex });
                },
            ),
        [eA],
    );
    let eT = (0, u.bG)([R.A], () => R.A.getMediaSessionId());
    return (
        (0, m.A)({
            type: a.ImpressionTypes.POPOUT,
            name: a.ImpressionNames.SOUNDBOARD_POPOUT,
            properties: {
                source: f,
                guild_id: t,
                media_session_id: eT,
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
            className: s()(to.iE, { [to.jD]: "popout" === v }),
            ...th(v),
            children: [
                (0, l.jsxs)("div", {
                    className: to.wx,
                    children: [
                        (0, l.jsx)(E.A, {
                            ref: U,
                            store: p.LW,
                            hasSendableExpressions: !0,
                            onKeyDown: eN,
                            expressionsListRef: D,
                            gridNavigatorId: tu,
                            defaultSearchPlaceholder: ef.intl.string(ef.t.sKt3xS),
                        }),
                        (0, l.jsx)(y.Gq, {
                            renderPopout: () => (0, l.jsx)(y.qn, {}),
                            tooltipText: ef.intl.string(ef.t["19lt24"]),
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
                    style: { "--custom-soundboard-columns": ey },
                    id: tu,
                    onMouseLeave: () => (0, w.Uf)(p.LW),
                    onMouseMove: (e) => (0, w.Hn)(p.LW, e),
                    ...ev,
                    children: (0, l.jsx)(eW, {
                        ref: D,
                        categories: eu,
                        collapsedCategories: eh,
                        setCollapsedCategories: em,
                        expressionsGrid: eg,
                        rowCount: ex,
                        rowCountBySection: eS,
                        getItemProps: eC,
                        getRowProps: eb,
                        isUsingKeyboardNavigation: ek,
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
let tm = function (e) {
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
                      className: s()(to.iE, { [to.jD]: "popout" === e.presentation }),
                      ...th(e.presentation ?? "tab"),
                      children: (0, l.jsx)(d.y, { className: to.Mz }),
                  })
                : (0, l.jsx)(tf, { ...e }),
        })
    );
};
