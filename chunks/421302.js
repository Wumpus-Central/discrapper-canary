n.d(t, { A: () => tI });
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
    y = n(100894),
    A = n(456086),
    C = n(942875),
    I = n(807348),
    b = n(123741),
    v = n(147472),
    N = n(237248),
    k = n(895220),
    T = n(105415),
    j = n(258204),
    _ = n(471489),
    R = n(613173),
    O = n(734091),
    P = n(232212),
    w = n(148866),
    L = n(253932),
    D = n(495867),
    M = n(977997),
    U = n(927578),
    V = n(126136),
    W = n(837381),
    F = n(27232),
    B = n(406810),
    G = n(111159),
    K = n(403581),
    H = n(369606),
    z = n(329921),
    q = n(775602),
    Q = n(521588),
    $ = n(318845),
    Z = n(114028),
    X = n(587056),
    Y = n(531685),
    J = n(400041),
    ee = n(950979),
    et = n(360627),
    en = n(462180),
    el = n(646514),
    ei = n(805251),
    er = n(537652),
    es = n(520117),
    ea = n(962125),
    eo = n(314836),
    eu = n(240248),
    ec = n(814174),
    ed = n(546117),
    eh = n(37925),
    ef = n(182694),
    em = n(565645),
    ep = n(415078);
function eg(e) {
    return null != e.emojiId || null != e.emojiName;
}
let ex = i.memo(function (e) {
    let { items: t, className: n } = e,
        i = t.flatMap((e) => (e.type === I.uq.SOUND ? [e.sound] : []));
    if (0 === i.length) return null;
    let r = i.filter(eg),
        s = (r.length > 0 ? r : i).slice(0, 3);
    return (0, l.jsx)(ep.A, {
        items: s.map((e) =>
            eg(e)
                ? (0, l.jsx)(em.A, { emojiId: e.emojiId, emojiName: e.emojiName }, e.soundId)
                : (0, l.jsx)(c.VoiceNormalIcon, { size: "xs", color: "currentColor" }, e.soundId),
        ),
        totalCount: i.length,
        framed: !0,
        className: n,
    });
});
var eS = n(522174),
    eE = n(146587),
    ey = n(130496);
function eA(e) {
    switch (e.type) {
        case I.Cx.FAVORITES:
            return eE.intl.string(eE.t.k8fFjp);
        case I.Cx.FREQUENTLY_USED:
            return eE.intl.string(eE.t["+cGVV6"]);
        case I.Cx.GUILD:
            return e.guild.name;
        case I.Cx.TOP_SOUNDS:
            return eE.intl.formatToPlainString(eE.t.GXs41w, { guildName: e.guild.name });
        case I.Cx.DEFAULTS:
            return eE.intl.string(eE.t.Rtvk9X);
        case I.Cx.NITRO_PREMIUM:
            return eE.intl.string(ey.default.zzXrvT);
        case I.Cx.SEARCH:
            return eE.intl.string(eS.default.bGjkAy);
    }
}
var eC = n(435558),
    eI = n(240864),
    eb = n(89366),
    ev = n(202639),
    eN = n(521440),
    ek = n(129230),
    eT = n(652215),
    ej = n(682901),
    e_ = n(703305);
let eR = (0, eC.throttle)(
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
            { isNitroLockedSectionVisible: o } = (0, eI.s)({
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
var eO = n(698279),
    eP = n(524177),
    ew = n(663183);
let eL = (0, eu.xI)(el.A.space.PX_8),
    eD = (0, eu.xI)(el.A.space.PX_8),
    eM = (0, eu.xI)(el.A.space.PX_8),
    eU = (0, eu.xI)(el.A.space.PX_8),
    eV = (0, eu.xI)(el.A.space.PX_48),
    eW = (0, eu.xI)(el.A.space.PX_40),
    eF = (0, eu.xI)(el.A.space.PX_16),
    eB = [0, eU, 72, eM],
    eG = [0, eU, 142, eM];
function eK(e) {
    return `${e.key}`;
}
function eH(e) {
    let { onSeen: t } = e,
        n = (0, es.A)({ onVisible: t, minTimeVisibleMs: 500 });
    return (0, l.jsx)("span", { ref: n, "aria-hidden": !0 });
}
let ez = function (e) {
    let {
            categories: t,
            collapsedCategories: n,
            setCollapsedCategories: r,
            expressionsGrid: a,
            rowCount: o,
            rowCountBySection: u,
            getItemProps: c,
            getRowProps: d,
            onSelectItem: m,
            channel: E,
            guildId: y,
            hasNitro: A,
            isInteractive: C,
            analyticsLocations: b,
            isSearching: v,
            isNewSound: N,
            guildIdsWithNewSounds: k,
            markGuildSeen: T,
            analyticsLocation: j,
            openPremiumUpsellForSound: _,
            listHeader: R,
            ref: O,
        } = e,
        P = i.useRef(!1),
        L = i.useRef(null),
        [M, V, W] = p.LW.useStore(
            (e) => [
                e.activeCategoryIndex,
                e.inspectedExpressionPosition.rowIndex,
                e.inspectedExpressionPosition.source === x.t.MOUSE_EVENT,
            ],
            en.x,
        ),
        z = (0, g.RQ)((e) => e.searchQuery),
        {
            toggleSection: q,
            isHeaderCollapsed: Q,
            getSectionClassName: $,
            getPreview: X,
        } = (0, ef.Ay)({ listRef: L, collapsedSections: n, setCollapsedSections: r }),
        Y = i.useMemo(() => t.map((e) => ({ isNitroLocked: (0, Z.B)(e.categoryInfo, A, y) })), [t, A, y]),
        ee = i.useCallback((e) => Y[e]?.isNitroLocked === !0, [Y]),
        el = i.useCallback((e) => !ee(e) && ee(e + 1), [ee]),
        es = i.useCallback((e) => ee(e) && !ee(e + 1), [ee]),
        eu = i.useCallback((e) => (el(e) ? 41 : 33 * !!es(e)), [el, es]),
        em = i.useCallback(
            (e) =>
                el(e)
                    ? (0, l.jsx)(eh.p, {}, "nitro-start-divider")
                    : es(e)
                      ? (0, l.jsx)(eh.v, {}, "nitro-end-divider")
                      : null,
            [el, es],
        ),
        ep = Y.some((e) => e.isNitroLocked),
        { onScroll: eg, upsell: eS } = (function (e) {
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
                        eR({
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
                    ek.default.track(eT.HAw.PREMIUM_UPSELL_VIEWED, {
                        type: ej.e.SOUNDBOARD_PICKER_FLOATING_UPSELL,
                        location: n,
                        location_stack: d,
                        sku_id: U.Ay.getSkuIdForPremiumType(ej.PremiumTypes.TIER_2),
                        voice_guild_id: D.A.getGuildId() ?? null,
                    });
            }, [x, n, d]),
            t)
                ? {
                      onScroll: g,
                      upsell: (0, l.jsx)(ev.d, {
                          className: e_.Kv,
                          showUpsell: x,
                          text: eE.intl.format(eE.t["tw/SSq"], {
                              nitroTierName: (0, U.Dd)(ej.PremiumTypes.TIER_2),
                              onClick: c,
                          }),
                          button: (0, U.LE)((0, eb.qD)(), ej.pe.TIER_2) ?? eE.intl.string(eE.t.pj0XBN),
                          buttonAnalyticsObject: { section: eT.JJy.SOUND_PICKER_FLOATING_UPSELL },
                          leadingAction: (0, l.jsx)(eN.l, {
                              size: "sm",
                              className: e_.ij,
                              location: h.A.PREMIUM_WISHLIST_SOUNDBOARD_UPSELL,
                              forceDarkTheme: !0,
                          }),
                      }),
                  }
                : { onScroll: g, upsell: null };
        })({
            canShowUpsell: ep,
            analyticsLocation: j,
            listRef: L,
            searchQuery: z,
            nitroLockedSectionStates: Y,
            sectionHeaderHeight: eW,
            sectionFooterHeight: eu,
            onNitroLinkClick: _,
        });
    i.useEffect(() => {
        eg(L.current?.getScrollerNode()?.scrollTop ?? 0);
    }, [eg, u, R?.height]);
    let ey = i.useCallback(
            (e, n) => {
                let l = t[e];
                if (null == l) return;
                let i = q(eK(l), e);
                (0, et.sj)({
                    location: { page: eT.liQ.SOUNDBOARD_POPOUT },
                    tab: eO.kx.SOUNDBOARD,
                    collapsed: !i,
                    section: (0, et.Pk)(l.categoryInfo.type),
                    sectionIndex: e,
                    source: (0, et.zs)(n),
                    guildId: y ?? null,
                    numExpressions: l.items.length,
                });
            },
            [t, y, q],
        ),
        eC = i.useCallback(
            (e, n) => {
                let { sectionIndex: i } = n,
                    r = a[e],
                    s = t[i];
                if (null == r || null == s) return null;
                let o = d(e),
                    u = ee(i),
                    h = V === e;
                return (0, l.jsx)(
                    "ul",
                    {
                        ...o,
                        className: ew.nM,
                        children: r.map((t, n) =>
                            (0, l.jsx)(
                                eo.A,
                                {
                                    descriptor: t,
                                    soundButtonProps: {
                                        channel: E,
                                        interactive: C,
                                        forceSecondaryActions: !0,
                                        analyticsLocations: (0, w.M)(b, t.category),
                                        lockStyle: "badge",
                                    },
                                    rowIndex: e,
                                    columnIndex: n,
                                    isUsingKeyboardNavigation: h && !W,
                                    getItemProps: (t) => c(e, t),
                                    onSelectItem: m,
                                    onItemMouseEnter: (t) => p.LW.setInspectedExpressionPosition(t, e, x.t.MOUSE_EVENT),
                                    isNitroLocked: u,
                                    showLockForDisabledSound: !0,
                                    inExpressionPicker: !0,
                                    isNew: t.item.type === I.uq.SOUND && N(t.item.sound),
                                },
                                t.item.type === I.uq.SOUND
                                    ? `sound-${t.item.sound.soundId}`
                                    : `add-sound-${t.item.guild.id}`,
                            ),
                        ),
                    },
                    `row-${o["aria-rowindex"]}`,
                );
            },
            [a, t, d, c, ee, V, W, E, C, b, m, N],
        ),
        eI = i.useCallback(
            (e) => {
                let n = t[e];
                if (null == n) return null;
                let { categoryInfo: i } = n,
                    r = eK(n);
                if (i.type === I.Cx.SEARCH) return (0, l.jsx)(ed.A, { className: eP.ln, children: eA(i) }, r);
                let a = Q(r),
                    o = X(r),
                    u = i.type === I.Cx.NITRO_PREMIUM,
                    c = i.type === I.Cx.GUILD && k.has(i.guild.id) ? i.guild.id : null;
                return (0, l.jsx)(
                    ed.A,
                    {
                        className: s()(eP.ln, e_.bV),
                        icon: (function (e) {
                            switch (e.type) {
                                case I.Cx.FAVORITES:
                                    return (0, l.jsx)(F.StarIcon, { size: "xs", color: "currentColor" });
                                case I.Cx.FREQUENTLY_USED:
                                    return (0, l.jsx)(B.ClockIcon, { size: "xs", color: "currentColor" });
                                case I.Cx.GUILD:
                                    return (0, l.jsx)(J.A, {
                                        guild: e.guild,
                                        size: eF,
                                        shouldAnimate: !1,
                                        className: eP.I4,
                                    });
                                case I.Cx.TOP_SOUNDS:
                                    return (0, l.jsx)(H.TrophyIcon, { size: "xs", color: "currentColor" });
                                case I.Cx.DEFAULTS:
                                    return (0, l.jsx)(G.ClydeIcon, { size: "xs", color: "currentColor" });
                                case I.Cx.NITRO_PREMIUM:
                                    return (0, l.jsx)(K.NitroWheelIcon, { size: "xs", color: "currentColor" });
                                case I.Cx.SEARCH:
                                    return null;
                            }
                        })(i),
                        isCollapsed: a,
                        collapsedPreview: (0, l.jsx)(ex, { items: n.items, className: o.className }),
                        isPreviewShown: o.isVisible,
                        badge: u ? (0, l.jsx)(ei.E, { type: "beta", variant: "primary" }) : void 0,
                        trailing:
                            null != c
                                ? (0, l.jsxs)("span", {
                                      className: ew.Ad,
                                      children: [
                                          (0, l.jsx)(ei.E, { type: "new", variant: "primary" }),
                                          a ? null : (0, l.jsx)(eH, { onSeen: () => T(c) }),
                                      ],
                                  })
                                : void 0,
                        onClick: (t) => ey(e, t),
                        children: eA(i),
                    },
                    r,
                );
            },
            [t, Q, X, k, T, ey],
        ),
        eL = i.useCallback(
            (e, n) => {
                let i = t[e],
                    r = ee(e);
                return (0, l.jsx)(
                    "div",
                    {
                        role: "rowgroup",
                        [ef.uQ]: e,
                        className: s()(eP.uW, null == i ? void 0 : $(eK(i)), {
                            [e_.ES]: r,
                            [e_.yW]: r && !ee(e - 1),
                            [e_.Mk]: es(e),
                        }),
                        children: n,
                    },
                    e,
                );
            },
            [t, $, ee, es],
        ),
        eD = (0, S.Fk)({
            activeCategoryIndex: M,
            isScrolling: P,
            listRef: L,
            onActiveCategoryIndexChange: p.LW.setActiveCategoryIndex,
            scrollOffset: 20,
            searchQuery: z,
        }),
        eM = i.useCallback(
            (e) => {
                (eD(e), eg(e));
            },
            [eD, eg],
        );
    ((0, S.FV)({ searchQuery: z, activeCategoryIndex: M, listRef: L }),
        i.useImperativeHandle(
            O,
            () => ({
                scrollTo: function () {
                    for (var e = arguments.length, t = Array(e), n = 0; n < e; n++) t[n] = arguments[n];
                    return L.current?.scrollTo(...t);
                },
                scrollToSync: function () {
                    for (var e = arguments.length, t = Array(e), n = 0; n < e; n++) t[n] = arguments[n];
                    return L.current?.scrollToSync(...t);
                },
                getRowDescriptors: () => L.current?.getRowDescriptors() ?? [],
                getSectionDescriptors: () => L.current?.getSectionDescriptors() ?? [],
                scrollToSectionTop: function () {
                    for (var e = arguments.length, t = Array(e), n = 0; n < e; n++) t[n] = arguments[n];
                    return L.current?.scrollToSectionTop(...t);
                },
                scrollRowIntoView: function () {
                    for (var e = arguments.length, t = Array(e), n = 0; n < e; n++) t[n] = arguments[n];
                    return L.current?.scrollRowIntoView(...t);
                },
                getScrollerNode: function () {
                    for (var e = arguments.length, t = Array(e), n = 0; n < e; n++) t[n] = arguments[n];
                    return L.current?.getScrollerNode(...t);
                },
                scrollIntoViewNode: function () {
                    for (var e = arguments.length, t = Array(e), n = 0; n < e; n++) t[n] = arguments[n];
                    return L.current?.scrollIntoViewNode(...t);
                },
                getListDimensions: function () {
                    for (var e = arguments.length, t = Array(e), n = 0; n < e; n++) t[n] = arguments[n];
                    return L.current?.getListDimensions(...t) ?? { height: -1, totalHeight: -1 };
                },
            }),
            [],
        ));
    let eU = null != R ? () => (0, l.jsx)("div", { className: ew.gr, children: R.node }, "list-header") : void 0;
    return v && 0 === t.length
        ? (0, l.jsx)(er.A, { message: eE.intl.string(eE.t.bgDdNK) })
        : (0, l.jsxs)(l.Fragment, {
              children: [
                  (0, l.jsx)(ea.A, {
                      role: "none presentation",
                      className: ew.p_,
                      listPadding: ep ? eG : eB,
                      onScroll: eM,
                      renderRow: eC,
                      renderSection: eL,
                      renderSectionHeader: eI,
                      renderSectionFooter: em,
                      rowCount: o,
                      rowCountBySection: u,
                      rowHeight: eV,
                      sectionHeaderHeight: eW,
                      sectionFooterHeight: eu,
                      stickyHeaders: !0,
                      renderListHeader: eU,
                      listHeaderHeight: R?.height,
                      ref: L,
                  }),
                  (0, l.jsx)(ec.A, { children: eS }),
              ],
          });
};
var eq = n(599768);
let eQ = "soundboard-picker-category-",
    { itemIdForIndex: e$ } = (0, $.J)(eQ);
function eZ() {
    return 0;
}
function eX() {
    return eW;
}
function eY(e) {
    return e?.type === I.Cx.GUILD;
}
function eJ(e, t) {
    let n = e[t + 1];
    return null != n && eY(e[t]?.categoryInfo) && !eY(n.categoryInfo);
}
function e0(e) {
    let { categoryInfo: t, className: n } = e,
        i = { size: "custom", color: "currentColor", className: s()(ee.FB.categoryIcon, n), height: 20, width: 20 };
    switch (t.type) {
        case I.Cx.FAVORITES:
            return (0, l.jsx)(F.StarIcon, { ...i });
        case I.Cx.FREQUENTLY_USED:
            return (0, l.jsx)(B.ClockIcon, { ...i });
        case I.Cx.DEFAULTS:
            return (0, l.jsx)(G.ClydeIcon, { ...i });
        case I.Cx.NITRO_PREMIUM:
            return (0, l.jsx)(K.NitroWheelIcon, { ...i });
        case I.Cx.TOP_SOUNDS:
            return (0, l.jsx)(H.TrophyIcon, { ...i });
        default:
            return null;
    }
}
function e1(e) {
    let {
            category: t,
            categoryIndex: n,
            categories: r,
            isSelected: s,
            shouldAnimate: a,
            isNitroLocked: o,
            hasNewSounds: u,
            isNitroSoundsHighlighted: c,
            guildId: d,
            onClick: h,
        } = e,
        f = (0, W.rm)(e$(n)),
        { categoryInfo: m } = t,
        p = m.type === I.Cx.GUILD ? m.guild : null;
    return (0, l.jsxs)(i.Fragment, {
        children: [
            (0, l.jsx)(ee.tC, {
                label: eA(m),
                className: c ? eq.O4 : void 0,
                isSelected: s,
                isGlyph: null == p && !c,
                listItemProps: f,
                onClick: (e) => {
                    ((0, et.t_)(e, {
                        location: { page: eT.liQ.SOUNDBOARD_POPOUT },
                        tab: eO.kx.SOUNDBOARD,
                        section: (0, et.Pk)(m.type),
                        categoryIndex: n,
                        numCategories: r.length,
                        guildId: d ?? null,
                        numExpressions: t.items.length,
                    }),
                        h());
                },
                children:
                    null != p
                        ? (0, l.jsxs)(l.Fragment, {
                              children: [
                                  (0, l.jsx)(J.A, { guild: p, isSelected: s, shouldAnimate: a, isLocked: o }),
                                  u ? (0, l.jsx)(Q.a, { bottom: -2, right: -2, showBlurpleTreatment: !0 }) : null,
                              ],
                          })
                        : (0, l.jsxs)(l.Fragment, {
                              children: [
                                  c ? (0, l.jsx)("span", { className: eq.OL, "aria-hidden": !0 }) : null,
                                  (0, l.jsx)(e0, { categoryInfo: m, className: c ? eq.$J : void 0 }),
                                  c ? (0, l.jsx)(z.N, { className: eq.g, size: "md", cutout: "base-lower" }) : null,
                              ],
                          }),
            }),
            eJ(r, n) ? (0, l.jsx)(ee.iQ, {}) : null,
        ],
    });
}
function e2(e) {
    let {
            className: t,
            soundsListRef: n,
            categories: r,
            expressionsGrid: a,
            guildId: o,
            hasNitro: c,
            guildIdsWithNewSounds: d,
            isNewSound: h,
            onNitroSoundsCategoryClick: f,
        } = e,
        m = i.useRef(null),
        g = (0, u.bG)([q.Ay], () => q.Ay.useReducedMotion),
        x = (0, u.bG)([Y.A], () => Y.A.isFocused()),
        S = !g && x,
        E = i.useCallback((e) => eJ(r, e), [r]),
        {
            railClassName: y,
            updateScrollState: A,
            getScrollOffsetForIndex: C,
        } = (0, ee.gc)({
            categoryListRef: m,
            categoryCount: r.length,
            hasShortcut: !1,
            getShortcutTop: eZ,
            hasSeparatorAt: E,
        }),
        b = i.useCallback((e) => d.has(e), [d]),
        v = i.useCallback(
            (e) =>
                (0, X.s)({
                    categoryIndex: e,
                    categories: r,
                    soundsGrid: a,
                    list: n.current,
                    hasNewSounds: b,
                    isNewSound: h,
                    getSectionHeaderHeight: eX,
                }),
            [r, a, n, b, h],
        ),
        N = i.useCallback(
            (e, t, n, i) => {
                let s = r[t],
                    { categoryInfo: a } = s,
                    u = null != f && a.type === I.Cx.NITRO_PREMIUM;
                return (0, l.jsx)(
                    e1,
                    {
                        category: s,
                        categoryIndex: t,
                        categories: r,
                        isSelected: i,
                        shouldAnimate: S,
                        isNitroLocked: (0, Z.B)(a, c, o),
                        hasNewSounds: a.type === I.Cx.GUILD && d.has(a.guild.id),
                        isNitroSoundsHighlighted: u,
                        guildId: o,
                        onClick: () => {
                            u ? f() : n();
                        },
                    },
                    `${s.key}`,
                );
            },
            [r, S, c, o, d, f],
        ),
        k = i.useCallback((e, t) => 52 + 13 * !!E(t), [E]);
    return (0, l.jsx)($.A, {
        className: s()(t, y),
        categoryListRef: m,
        expressionsListRef: n,
        store: p.LW,
        listPadding: ee.yq,
        onScroll: A,
        renderCategoryListItem: N,
        rowCount: r.length,
        categories: r,
        categoryHeight: k,
        getScrollOffsetForIndex: C,
        getScrollOffsetForCategory: v,
        navId: "soundboard-picker-categories",
        itemIdPrefix: eQ,
    });
}
var e5 = n(554146),
    e8 = n(191023),
    e3 = n(192308),
    e6 = n(695366),
    e4 = n(834730),
    e7 = n(28863),
    e9 = n(939249),
    te = n(789645),
    tt = n(826673),
    tn = n(209932),
    tl = n(71393),
    ti = n(532624),
    tr = n(723702),
    ts = n(350535),
    ta = n(974504),
    to = n(377912),
    tu = n(697803);
function tc(e) {
    let { sound: t, className: n, isClosing: i } = e,
        r = (0, u.bG)([tn.A], () => tn.A.isFavoriteSound(t.soundId), [t.soundId]),
        s = (0, u.bG)([tl.A], () => tl.A.getGuild(t.guildId), [t.guildId]),
        a = (0, u.bG)([q.Ay], () => q.Ay.useReducedMotion, []),
        o = (0, u.bG)([Y.A], () => Y.A.isFocused()),
        c = null != t.emojiId || null != t.emojiName;
    return (0, l.jsx)(ta.A, {
        className: n,
        isClosing: i,
        graphicPrimary: c
            ? (0, l.jsx)(em.A, { emojiId: t.emojiId, emojiName: t.emojiName, className: tu.Zg })
            : (0, l.jsx)(e8.ImageIcon, { size: "md", color: "currentColor", className: tu.Zg }),
        graphicSecondary: null != s ? (0, l.jsx)(J.A, { guild: s, size: 32, shouldAnimate: !a && o }) : null,
        titlePrimary: (0, C._9)(t),
        titleSecondary: s?.name,
        isFavorite: r,
    });
}
function td(e) {
    let { className: t, onClose: r } = e,
        a = (0, u.bG)([ti.Ay], () => ti.Ay.getKeybindForAction(eT.hCu.SOUNDBOARD_HOLD)),
        [o, c] = i.useState(() => (0, tt.k8)(e5.M.SOUNDBOARD_KEYBIND_TIP));
    if (null == a || !(0, tr.uF)() || o) return null;
    let d = () => {
        (r(),
            (0, e3.mM)(async () => {
                let { default: e } = await Promise.all([n.e(161411), n.e(498640), n.e(454085), n.e(912618)]).then(
                    n.bind(n, 29681),
                );
                return (t) => (0, l.jsx)(e, { ...t });
            }));
    };
    return (0, l.jsxs)("div", {
        className: s()(tu.g, t),
        children: [
            (0, l.jsx)(e6.CircleErrorIcon, {
                size: "custom",
                width: 20,
                height: 20,
                color: "currentColor",
                className: tu.QW,
            }),
            (0, l.jsx)(e4.E, {
                variant: "body-sm/medium",
                color: "text-default",
                className: tu.L5,
                children: eE.intl.format(eE.t.udMTth, {
                    keybind: (0, ts.dI)(a.shortcut, !0),
                    openSettingsHook: (e, t) => (0, l.jsx)(e7.Anchor, { onClick: d, children: e }, t),
                }),
            }),
            (0, l.jsx)(e9.D, {
                className: tu.b,
                "aria-label": eE.intl.string(eE.t.cpT0Cq),
                onClick: () => {
                    ((0, tt.Dr)(e5.M.SOUNDBOARD_KEYBIND_TIP), c(!0));
                },
                children: (0, l.jsx)(te.XSmallIcon, { size: "xs", color: "currentColor" }),
            }),
        ],
    });
}
function th(e) {
    let { className: t, hintClassName: n, expressionsGrid: i, onClose: r } = e,
        s = p.LW.useStore((e) => e.inspectedExpressionPosition),
        a = i[s.rowIndex]?.[s.columnIndex],
        o = a?.item.type === I.uq.SOUND ? a.item.sound : null,
        { item: u, isClosing: c } = (0, to.A)(o);
    return null != u
        ? (0, l.jsx)(tc, { sound: u, className: t, isClosing: c })
        : (0, l.jsx)(td, { className: n, onClose: r });
}
var tf = n(49999),
    tm = n(732139);
n(270888);
var tp = n(980504),
    tg = n(22736);
let tx = "soundboard-picker-grid",
    tS = `${I.Cx.SEARCH}`;
function tE() {
    return -153;
}
function ty(e, t) {
    p.LW.setInspectedExpressionPosition(e, t, x.t.GRID_NAVIGATOR_EVENT);
}
function tA(e) {
    return "tab" === e ? { id: tm.AA, "aria-labelledby": tm.N6, role: "tabpanel" } : {};
}
function tC(e) {
    let {
            guildId: t,
            channel: n,
            containerWidth: r,
            onClose: d,
            onSelect: N,
            analyticsSource: W,
            presentation: F = "tab",
            gridNotice: B,
            canShowNitroSoundsCarousel: G = !1,
        } = e,
        K = i.useRef(null),
        H = i.useRef(null),
        z = i.useRef(null),
        q = (0, g.RQ)((e) => e.searchQuery),
        Q = null == N,
        { placement: $ } = b.fe.useConfig({ location: tp.K1 }, { autoTrackExposure: Q }),
        Z = (0, k.A)(tp.K1),
        X = Q && $ !== b.XQ.OFF,
        {
            analyticsLocation: Y,
            analyticsLocations: J,
            currentUser: ee,
            handleSelectItem: et,
            openPremiumUpsellForSound: en,
        } = (0, w.A)({
            channel: n,
            onClose: d,
            onSelect: N,
            shouldValidateSelectedSound: !0,
            suppressPlaySound: !1,
            shouldShowLockedSounds: !0,
            shouldIncludeNitroPremiumSounds: X,
        }),
        el = (0, U.TW)(ee, ej.PremiumTypes.TIER_2),
        { analyticsLocations: ei } = (0, f.Ay)(h.A.PREMIUM_UPSELL),
        [er, es] = (0, P.Ay)($, G && X && Z.length > 0),
        ea = (0, u.bG)([M.A], () => M.A.getVoiceState(t, ee?.id ?? "")),
        eo = ea?.selfDeaf === !0 || ea?.mute === !0 || ea?.suppress === !0,
        {
            categories: eu,
            availableSounds: ec,
            soundCounts: ed,
        } = (0, T.Ay)(n, { favoritableNitroPremiumSounds: X ? Z : tp.pD }),
        { sections: eh, availableSounds: ef } = i.useMemo(
            () =>
                X && 0 !== Z.length
                    ? { sections: (0, T.Er)(eu, Z, el), availableSounds: [...ec, ...Z] }
                    : { sections: eu, availableSounds: ec },
            [eu, ec, Z, X, el],
        ),
        { isNewSound: em, markGuildSeen: ep } = (0, j.A)(),
        eg = i.useMemo(() => {
            let e = new Set();
            for (let { categoryInfo: t, items: n } of eh)
                t.type === I.Cx.GUILD && n.some((e) => e.type === I.uq.SOUND && em(e.sound)) && e.add(t.guild.id);
            return e;
        }, [eh, em]),
        ex = i.useMemo(() => (0, v.D8)(q, ef, ee, n), [q, ef, ee, n]),
        eS = i.useMemo(() => (X ? ex : ex.filter((e) => !(0, C.LS)(e))), [ex, X]);
    i.useEffect(() => {
        (0, v.by)(q, ef, ex, n, J);
    }, [q, ef, ex, n, J]);
    let ey = (0, T.Ip)(eh, eS, q),
        eA = i.useMemo(() => ey.filter((e) => e.items.length > 0), [ey]),
        eC = "" !== q,
        eI = L.b0.useSetting(),
        eb = i.useMemo(() => new Set(eI.filter((e) => e !== tS)), [eI]),
        ev = i.useCallback(
            (e) => {
                let t = Array.from(e);
                L.b0.updateSetting(eI.includes(tS) ? [...t, tS] : t);
            },
            [eI],
        ),
        eN = (0, y.A)({ expressionsListRef: H, store: p.LW, getScrollOffsetForCategory: tE }),
        ek = i.useCallback(() => {
            let e = (0, R.A)(
                eh.filter((e) => {
                    let { items: t } = e;
                    return t.length > 0;
                }),
            );
            e < 0 || eN(e);
        }, [eh, eN]),
        eT = i.useCallback(() => {
            ((0, P.$u)(), es(tf.i.TAKE_ACTION), ek());
        }, [es, ek]),
        e_ = i.useCallback(() => z.current?.focus(), []),
        eR = i.useCallback(() => {
            (0, O.A)({ upsellType: ej.e.SOUND_QUICK_ACCESS_PICKER_SOUND_CLICKED, analyticsLocations: ei });
        }, [ei]),
        eO = (0, S.oV)({ gridWrapperRef: K, containerWidth: r, showingEmptyState: eC, listPaddingLeft: eM + eD }),
        {
            expressionsGrid: eP,
            rowCount: ew,
            rowCountBySection: eV,
            columnCounts: eW,
            maxColumns: eF,
        } = (0, S.se)({
            categories: eA,
            collapsedCategories: eb,
            gridWidth: eO,
            listPaddingRight: eU,
            itemNodeWidth: 136,
            itemNodeMargin: eL,
        }),
        {
            gridDispatch: eB,
            getItemProps: eG,
            getRowProps: eK,
            gridContainerProps: eH,
            handleGridContainerKeyDown: eq,
        } = (0, S.Ff)({
            columnCounts: eW,
            gridNavigatorId: tx,
            itemGrid: eP,
            itemList: H,
            onGridNavigatorItemSelect: et,
            onGridNavigatorPositionChange: ty,
        });
    i.useEffect(
        () =>
            p.LW.subscribe(
                (e) => e.inspectedExpressionPosition,
                (e) => {
                    null != e &&
                        e.source !== x.t.GRID_NAVIGATOR_EVENT &&
                        eB({ type: o.n.SET_FOCUSED_POSITION, x: e.columnIndex, y: e.rowIndex });
                },
            ),
        [eB],
    );
    let eQ = (0, u.bG)([D.A], () => D.A.getMediaSessionId());
    (0, m.A)({
        type: a.ImpressionTypes.POPOUT,
        name: a.ImpressionNames.SOUNDBOARD_POPOUT,
        properties: {
            source: W,
            guild_id: t,
            media_session_id: eQ,
            available_custom_sounds_count: ed.unlockedCustomSoundCount,
            unavailable_custom_sounds_count: ed.lockedCustomSoundCount,
            favorite_sounds_count: ed.favoriteSoundCount,
            type: tp.c4.FULL_PICKER,
        },
    });
    let e$ = er
            ? {
                  node: (0, l.jsx)(_.A, {
                      sounds: Z,
                      hasNitro: el,
                      markAsDismissed: es,
                      onCheckItOutClick: ek,
                      onGetNitroClick: eR,
                      onDismissFocus: e_,
                  }),
                  height: 153,
              }
            : void 0,
        eZ = er ? null : B;
    return (
        i.useEffect(() => p.LW.resetStoreState, []),
        i.useLayoutEffect(() => {
            z.current?.focus();
        }, []),
        (0, l.jsxs)("div", {
            className: s()(tg.iE, { [tg.jD]: "popout" === F }),
            ...tA(F),
            children: [
                (0, l.jsxs)("div", {
                    className: tg.wx,
                    children: [
                        (0, l.jsx)(E.A, {
                            ref: z,
                            store: p.LW,
                            hasSendableExpressions: !0,
                            onKeyDown: eq,
                            expressionsListRef: H,
                            gridNavigatorId: tx,
                            defaultSearchPlaceholder: eE.intl.string(eE.t.sKt3xS),
                        }),
                        (0, l.jsx)(A.Gq, {
                            renderPopout: () => (0, l.jsx)(A.qn, {}),
                            tooltipText: eE.intl.string(eE.t["19lt24"]),
                            position: "top",
                            clickableClassName: tg.bk,
                            children: (0, l.jsx)(c.VoiceNormalIcon, { size: "md", color: "currentColor" }),
                        }),
                    ],
                }),
                null != eZ && !1 !== eZ ? (0, l.jsx)("div", { className: tg.lm, children: eZ }) : null,
                (0, l.jsx)("div", {
                    ref: K,
                    className: tg.AD,
                    style: { "--custom-soundboard-columns": eF },
                    id: tx,
                    onMouseLeave: () => (0, V.Uf)(p.LW),
                    onMouseMove: (e) => (0, V.Hn)(p.LW, e),
                    ...eH,
                    children: (0, l.jsx)(ez, {
                        ref: H,
                        categories: eA,
                        collapsedCategories: eb,
                        setCollapsedCategories: ev,
                        expressionsGrid: eP,
                        rowCount: ew,
                        rowCountBySection: eV,
                        getItemProps: eG,
                        getRowProps: eK,
                        onSelectItem: et,
                        channel: n,
                        guildId: t,
                        hasNitro: el,
                        isInteractive: !eo,
                        analyticsLocations: J,
                        isSearching: eC,
                        isNewSound: em,
                        guildIdsWithNewSounds: eg,
                        markGuildSeen: ep,
                        analyticsLocation: Y,
                        openPremiumUpsellForSound: en,
                        listHeader: e$,
                    }),
                }),
                eC
                    ? null
                    : (0, l.jsx)(e2, {
                          className: tg.jv,
                          soundsListRef: H,
                          categories: eA,
                          expressionsGrid: eP,
                          guildId: t,
                          hasNitro: el,
                          guildIdsWithNewSounds: eg,
                          isNewSound: em,
                          onNitroSoundsCategoryClick: er ? eT : void 0,
                      }),
                (0, l.jsx)(th, { className: tg.qV, hintClassName: tg.g, expressionsGrid: eP, onClose: d }),
            ],
        })
    );
}
let tI = function (e) {
    let { fetching: t, maybeFetchData: n } = (0, N.A)(),
        { analyticsLocations: r } = (0, f.Ay)(h.A.SOUNDBOARD_POPOUT);
    return (
        i.useEffect(() => {
            n();
        }, [n]),
        (0, l.jsx)(f.f5, {
            value: r,
            children: t
                ? (0, l.jsx)("div", {
                      className: s()(tg.iE, { [tg.jD]: "popout" === e.presentation }),
                      ...tA(e.presentation ?? "tab"),
                      children: (0, l.jsx)(d.y, { className: tg.Mz }),
                  })
                : (0, l.jsx)(tC, { ...e }),
        })
    );
};
