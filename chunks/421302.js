n.d(t, { A: () => tN });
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
    N = n(283498),
    v = n(147472),
    T = n(237248),
    k = n(895220),
    _ = n(105415),
    j = n(258204),
    R = n(776931),
    O = n(613173),
    P = n(232212),
    w = n(148866),
    L = n(253932),
    D = n(495867),
    M = n(977997),
    U = n(927578),
    V = n(126136),
    F = n(837381),
    W = n(27232),
    B = n(406810),
    G = n(111159),
    K = n(403581),
    H = n(369606),
    z = n(329921),
    q = n(775602),
    Q = n(521588),
    $ = n(318845),
    Z = n(246042),
    X = n(114028),
    Y = n(587056),
    J = n(531685),
    ee = n(400041),
    et = n(950979),
    en = n(360627),
    el = n(462180),
    ei = n(646514),
    er = n(805251),
    es = n(537652),
    ea = n(520117),
    eo = n(962125),
    eu = n(314836),
    ec = n(419287),
    ed = n(240248),
    eh = n(814174),
    ef = n(546117),
    em = n(37925),
    ep = n(182694),
    eg = n(565645),
    ex = n(415078);
function eS(e) {
    return null != e.emojiId || null != e.emojiName;
}
let eE = i.memo(function (e) {
    let { items: t, className: n } = e,
        i = t.flatMap((e) => (e.type === I.uq.SOUND ? [e.sound] : []));
    if (0 === i.length) return null;
    let r = i.filter(eS),
        s = (r.length > 0 ? r : i).slice(0, 3);
    return (0, l.jsx)(ex.A, {
        items: s.map((e) =>
            eS(e)
                ? (0, l.jsx)(eg.A, { emojiId: e.emojiId, emojiName: e.emojiName }, e.soundId)
                : (0, l.jsx)(c.VoiceNormalIcon, { size: "xs", color: "currentColor" }, e.soundId),
        ),
        totalCount: i.length,
        framed: !0,
        className: n,
    });
});
var ey = n(250804),
    eA = n(146587),
    eC = n(760754);
function eI(e) {
    switch (e.type) {
        case I.Cx.FAVORITES:
            return eA.intl.string(eA.t.k8fFjp);
        case I.Cx.FREQUENTLY_USED:
            return eA.intl.string(eA.t["+cGVV6"]);
        case I.Cx.GUILD:
            return e.guild.name;
        case I.Cx.TOP_SOUNDS:
            return eA.intl.formatToPlainString(eA.t.GXs41w, { guildName: e.guild.name });
        case I.Cx.DEFAULTS:
            return eA.intl.string(eA.t.Rtvk9X);
        case I.Cx.NITRO_PREMIUM:
            return eA.intl.string(eC.default.zzXrvT);
        case I.Cx.SEARCH:
            return eA.intl.string(ey.default.bGjkAy);
    }
}
var eb = n(435558),
    eN = n(240864),
    ev = n(89366),
    eT = n(202639),
    ek = n(521440),
    e_ = n(129230),
    ej = n(652215),
    eR = n(682901),
    eO = n(703305);
let eP = (0, eb.throttle)(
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
            { isNitroLockedSectionVisible: o } = (0, eN.s)({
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
var ew = n(698279),
    eL = n(524177),
    eD = n(663183);
let eM = (0, ed.xI)(ei.A.space.PX_8),
    eU = (0, ed.xI)(ei.A.space.PX_8),
    eV = (0, ed.xI)(ei.A.space.PX_8),
    eF = (0, ed.xI)(ei.A.space.PX_8),
    eW = (0, ed.xI)(ei.A.space.PX_48),
    eB = (0, ed.xI)(ei.A.space.PX_40),
    eG = (0, ed.xI)(ei.A.space.PX_16),
    eK = [0, eF, 72, eV],
    eH = [0, eF, 142, eV];
function ez(e) {
    return `${e.key}`;
}
function eq(e) {
    let { onSeen: t } = e,
        n = (0, ea.A)({ onVisible: t, minTimeVisibleMs: 500 });
    return (0, l.jsx)("span", { ref: n, "aria-hidden": !0 });
}
let eQ = function (e) {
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
            isSearching: N,
            isNewSound: v,
            guildIdsWithNewSounds: T,
            markGuildSeen: k,
            analyticsLocation: _,
            openPremiumUpsellForSound: j,
            listHeader: R,
            ref: O,
        } = e,
        P = i.useRef(!1),
        L = i.useRef(null),
        [M, V, F] = p.LW.useStore(
            (e) => [
                e.activeCategoryIndex,
                e.inspectedExpressionPosition.rowIndex,
                e.inspectedExpressionPosition.source === x.t.MOUSE_EVENT,
            ],
            el.x,
        ),
        z = (0, g.RQ)((e) => e.searchQuery),
        q = (0, ec.A)(b),
        {
            toggleSection: Q,
            isHeaderCollapsed: $,
            getSectionClassName: Y,
            getPreview: J,
        } = (0, ep.Ay)({ listRef: L, collapsedSections: n, setCollapsedSections: r }),
        et = i.useMemo(() => t.map((e) => ({ isNitroLocked: (0, X.B)(e.categoryInfo, A, y) })), [t, A, y]),
        ei = i.useCallback((e) => et[e]?.isNitroLocked === !0, [et]),
        ea = i.useCallback((e) => !ei(e) && ei(e + 1), [ei]),
        ed = i.useCallback((e) => ei(e) && !ei(e + 1), [ei]),
        eg = i.useCallback((e) => (ea(e) ? 41 : 33 * !!ed(e)), [ea, ed]),
        ex = i.useCallback(
            (e) =>
                ea(e)
                    ? (0, l.jsx)(em.p, {}, "nitro-start-divider")
                    : ed(e)
                      ? (0, l.jsx)(em.v, {}, "nitro-end-divider")
                      : null,
            [ea, ed],
        ),
        eS = et.some((e) => e.isNitroLocked),
        { onScroll: ey, upsell: eC } = (function (e) {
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
                        eP({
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
                    e_.default.track(ej.HAw.PREMIUM_UPSELL_VIEWED, {
                        type: eR.e.SOUNDBOARD_PICKER_FLOATING_UPSELL,
                        location: n,
                        location_stack: d,
                        sku_id: U.Ay.getSkuIdForPremiumType(eR.PremiumTypes.TIER_2),
                        voice_guild_id: D.A.getGuildId() ?? null,
                    });
            }, [x, n, d]),
            t)
                ? {
                      onScroll: g,
                      upsell: (0, l.jsx)(eT.d, {
                          className: eO.Kv,
                          showUpsell: x,
                          text: eA.intl.format(eA.t["tw/SSq"], {
                              nitroTierName: (0, U.Dd)(eR.PremiumTypes.TIER_2),
                              onClick: c,
                          }),
                          button: (0, U.LE)((0, ev.qD)(), eR.pe.TIER_2) ?? eA.intl.string(eA.t.pj0XBN),
                          buttonAnalyticsObject: { section: ej.JJy.SOUND_PICKER_FLOATING_UPSELL },
                          leadingAction: (0, l.jsx)(ek.l, {
                              size: "sm",
                              className: eO.ij,
                              location: h.A.PREMIUM_WISHLIST_SOUNDBOARD_UPSELL,
                              forceDarkTheme: !0,
                          }),
                      }),
                  }
                : { onScroll: g, upsell: null };
        })({
            canShowUpsell: eS,
            analyticsLocation: _,
            listRef: L,
            searchQuery: z,
            nitroLockedSectionStates: et,
            sectionHeaderHeight: eB,
            sectionFooterHeight: eg,
            onNitroLinkClick: j,
        });
    i.useEffect(() => {
        ey(L.current?.getScrollerNode()?.scrollTop ?? 0);
    }, [ey, u, R?.height]);
    let eb = i.useCallback(
            (e, n) => {
                let l = t[e];
                if (null == l) return;
                let i = Q(ez(l), e);
                (0, en.sj)({
                    location: { page: ej.liQ.SOUNDBOARD_POPOUT },
                    tab: ew.kx.SOUNDBOARD,
                    collapsed: !i,
                    section: (0, Z.A)(l.categoryInfo.type),
                    sectionIndex: e,
                    source: (0, en.zs)(n),
                    guildId: y ?? null,
                    numExpressions: l.items.length,
                });
            },
            [t, y, Q],
        ),
        eN = i.useCallback(
            (e, n) => {
                let { sectionIndex: i } = n,
                    r = a[e],
                    s = t[i];
                if (null == r || null == s) return null;
                let o = d(e),
                    u = ei(i),
                    h = V === e;
                return (0, l.jsx)(
                    "ul",
                    {
                        ...o,
                        className: eD.nM,
                        children: r.map((t, n) =>
                            (0, l.jsx)(
                                eu.A,
                                {
                                    descriptor: t,
                                    soundButtonProps: {
                                        channel: E,
                                        interactive: C,
                                        forceSecondaryActions: !0,
                                        analyticsLocations: (0, w.M)(b, t.category),
                                        section: s.categoryInfo.type,
                                        lockStyle: "badge",
                                    },
                                    rowIndex: e,
                                    columnIndex: n,
                                    isUsingKeyboardNavigation: h && !F,
                                    getItemProps: (t) => c(e, t),
                                    onSelectItem: m,
                                    onItemMouseEnter: (t) => p.LW.setInspectedExpressionPosition(t, e, x.t.MOUSE_EVENT),
                                    isNitroLocked: u,
                                    showLockForDisabledSound: !0,
                                    inExpressionPicker: !0,
                                    isNew: t.item.type === I.uq.SOUND && v(t.item.sound),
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
            [a, t, d, c, ei, V, F, E, C, b, m, v],
        ),
        eM = i.useCallback(
            (e) => {
                let n = t[e];
                if (null == n) return null;
                let { categoryInfo: i } = n,
                    r = ez(n);
                if (i.type === I.Cx.SEARCH) return (0, l.jsx)(ef.Ay, { className: eL.ln, children: eI(i) }, r);
                let a = $(r),
                    o = J(r),
                    u = i.type === I.Cx.NITRO_PREMIUM,
                    c = i.type === I.Cx.GUILD && T.has(i.guild.id) ? i.guild.id : null;
                return (0, l.jsx)(
                    ef.Ay,
                    {
                        className: s()(eL.ln, eO.bV),
                        icon: (function (e) {
                            switch (e.type) {
                                case I.Cx.FAVORITES:
                                    return (0, l.jsx)(W.StarIcon, { size: "xs", color: "currentColor" });
                                case I.Cx.FREQUENTLY_USED:
                                    return (0, l.jsx)(B.ClockIcon, { size: "xs", color: "currentColor" });
                                case I.Cx.GUILD:
                                    return (0, l.jsx)(ee.A, {
                                        guild: e.guild,
                                        size: eG,
                                        shouldAnimate: !1,
                                        className: eL.I4,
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
                        collapsedPreview: (0, l.jsx)(eE, { items: n.items, className: o.className }),
                        isPreviewShown: o.isVisible,
                        badge: u ? (0, l.jsx)(er.E, { type: "beta", variant: "primary" }) : void 0,
                        trailing: (0, l.jsxs)(l.Fragment, {
                            children: [
                                null != c
                                    ? (0, l.jsxs)("span", {
                                          className: eD.Ad,
                                          children: [
                                              (0, l.jsx)(er.E, { type: "new", variant: "primary" }),
                                              a ? null : (0, l.jsx)(eq, { onSeen: () => k(c) }),
                                          ],
                                      })
                                    : null,
                                u && !a ? (0, l.jsx)(eq, { onSeen: () => q(n.items) }) : null,
                            ],
                        }),
                        onClick: (t) => eb(e, t),
                        children: eI(i),
                    },
                    r,
                );
            },
            [t, $, J, T, k, eb, q],
        ),
        eU = i.useCallback(
            (e, n) => {
                let i = t[e],
                    r = ei(e);
                return (0, l.jsx)(
                    "div",
                    {
                        role: "rowgroup",
                        [ep.uQ]: e,
                        className: s()(eL.uW, null == i ? void 0 : Y(ez(i)), {
                            [eO.ES]: r,
                            [eO.yW]: r && !ei(e - 1),
                            [eO.Mk]: ed(e),
                        }),
                        children: n,
                    },
                    e,
                );
            },
            [t, Y, ei, ed],
        ),
        eV = (0, S.Fk)({
            activeCategoryIndex: M,
            isScrolling: P,
            listRef: L,
            onActiveCategoryIndexChange: p.LW.setActiveCategoryIndex,
            scrollOffset: 20,
            searchQuery: z,
        }),
        eF = i.useCallback(
            (e) => {
                (eV(e), ey(e));
            },
            [eV, ey],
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
    let eQ = null != R ? () => (0, l.jsx)("div", { className: eD.gr, children: R.node }, "list-header") : void 0;
    return N && 0 === t.length
        ? (0, l.jsx)(es.A, { message: eA.intl.string(eA.t.bgDdNK) })
        : (0, l.jsxs)(l.Fragment, {
              children: [
                  (0, l.jsx)(eo.A, {
                      role: "none presentation",
                      className: eD.p_,
                      listPadding: eS ? eH : eK,
                      onScroll: eF,
                      renderRow: eN,
                      renderSection: eU,
                      renderSectionHeader: eM,
                      renderSectionFooter: ex,
                      rowCount: o,
                      rowCountBySection: u,
                      rowHeight: eW,
                      sectionHeaderHeight: eB,
                      sectionFooterHeight: eg,
                      stickyHeaders: !0,
                      renderListHeader: eQ,
                      listHeaderHeight: R?.height,
                      ref: L,
                  }),
                  (0, l.jsx)(eh.A, { children: eC }),
              ],
          });
};
var e$ = n(599768);
let eZ = "soundboard-picker-category-",
    { itemIdForIndex: eX } = (0, $.J)(eZ);
function eY() {
    return 0;
}
function eJ() {
    return eB;
}
function e0(e) {
    return e?.type === I.Cx.GUILD;
}
function e1(e, t) {
    let n = e[t + 1];
    return null != n && e0(e[t]?.categoryInfo) && !e0(n.categoryInfo);
}
function e2(e) {
    let { categoryInfo: t, className: n } = e,
        i = { size: "custom", color: "currentColor", className: s()(et.FB.categoryIcon, n), height: 20, width: 20 };
    switch (t.type) {
        case I.Cx.FAVORITES:
            return (0, l.jsx)(W.StarIcon, { ...i });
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
function e5(e) {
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
        f = (0, F.rm)(eX(n)),
        { categoryInfo: m } = t,
        p = m.type === I.Cx.GUILD ? m.guild : null;
    return (0, l.jsxs)(i.Fragment, {
        children: [
            (0, l.jsx)(et.tC, {
                label: eI(m),
                className: c ? e$.O4 : void 0,
                isSelected: s,
                isGlyph: null == p && !c,
                listItemProps: f,
                onClick: (e) => {
                    ((0, en.t_)(e, {
                        location: { page: ej.liQ.SOUNDBOARD_POPOUT },
                        tab: ew.kx.SOUNDBOARD,
                        section: (0, Z.A)(m.type),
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
                                  (0, l.jsx)(ee.A, { guild: p, isSelected: s, shouldAnimate: a, isLocked: o }),
                                  u ? (0, l.jsx)(Q.a, { bottom: -2, right: -2, showBlurpleTreatment: !0 }) : null,
                              ],
                          })
                        : (0, l.jsxs)(l.Fragment, {
                              children: [
                                  c ? (0, l.jsx)("span", { className: e$.OL, "aria-hidden": !0 }) : null,
                                  (0, l.jsx)(e2, { categoryInfo: m, className: c ? e$.$J : void 0 }),
                                  c ? (0, l.jsx)(z.N, { className: e$.g, size: "md", cutout: "base-lower" }) : null,
                              ],
                          }),
            }),
            e1(r, n) ? (0, l.jsx)(et.iQ, {}) : null,
        ],
    });
}
function e8(e) {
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
        x = (0, u.bG)([J.A], () => J.A.isFocused()),
        S = !g && x,
        E = i.useCallback((e) => e1(r, e), [r]),
        {
            railClassName: y,
            updateScrollState: A,
            getScrollOffsetForIndex: C,
        } = (0, et.gc)({
            categoryListRef: m,
            categoryCount: r.length,
            hasShortcut: !1,
            getShortcutTop: eY,
            hasSeparatorAt: E,
        }),
        b = i.useCallback((e) => d.has(e), [d]),
        N = i.useCallback(
            (e) =>
                (0, Y.s)({
                    categoryIndex: e,
                    categories: r,
                    soundsGrid: a,
                    list: n.current,
                    hasNewSounds: b,
                    isNewSound: h,
                    getSectionHeaderHeight: eJ,
                }),
            [r, a, n, b, h],
        ),
        v = i.useCallback(
            (e, t, n, i) => {
                let s = r[t],
                    { categoryInfo: a } = s,
                    u = null != f && a.type === I.Cx.NITRO_PREMIUM;
                return (0, l.jsx)(
                    e5,
                    {
                        category: s,
                        categoryIndex: t,
                        categories: r,
                        isSelected: i,
                        shouldAnimate: S,
                        isNitroLocked: (0, X.B)(a, c, o),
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
        T = i.useCallback((e, t) => 52 + 13 * !!E(t), [E]);
    return (0, l.jsx)($.A, {
        className: s()(t, y),
        categoryListRef: m,
        expressionsListRef: n,
        store: p.LW,
        listPadding: et.yq,
        onScroll: A,
        renderCategoryListItem: v,
        rowCount: r.length,
        categories: r,
        categoryHeight: T,
        getScrollOffsetForIndex: C,
        getScrollOffsetForCategory: N,
        navId: "soundboard-picker-categories",
        itemIdPrefix: eZ,
    });
}
var e3 = n(554146),
    e6 = n(191023),
    e4 = n(192308),
    e7 = n(695366),
    e9 = n(834730),
    te = n(28863),
    tt = n(939249),
    tn = n(789645),
    tl = n(826673),
    ti = n(209932),
    tr = n(71393),
    ts = n(532624),
    ta = n(723702),
    to = n(350535),
    tu = n(974504),
    tc = n(377912),
    td = n(697803);
function th(e) {
    let { sound: t, className: n, isClosing: i } = e,
        r = (0, u.bG)([ti.A], () => ti.A.isFavoriteSound(t.soundId), [t.soundId]),
        s = (0, u.bG)([tr.A], () => tr.A.getGuild(t.guildId), [t.guildId]),
        a = (0, u.bG)([q.Ay], () => q.Ay.useReducedMotion, []),
        o = (0, u.bG)([J.A], () => J.A.isFocused()),
        c = null != t.emojiId || null != t.emojiName;
    return (0, l.jsx)(tu.Ay, {
        className: n,
        isClosing: i,
        graphicPrimary: c
            ? (0, l.jsx)(eg.A, { emojiId: t.emojiId, emojiName: t.emojiName, className: td.Zg })
            : (0, l.jsx)(e6.ImageIcon, { size: "md", color: "currentColor", className: td.Zg }),
        graphicSecondary: null != s ? (0, l.jsx)(ee.A, { guild: s, size: 32, shouldAnimate: !a && o }) : null,
        titlePrimary: (0, C._9)(t),
        titleSecondary: s?.name,
        isFavorite: r,
    });
}
function tf(e) {
    let { className: t, onClose: r } = e,
        a = (0, u.bG)([ts.Ay], () => ts.Ay.getKeybindForAction(ej.hCu.SOUNDBOARD_HOLD)),
        [o, c] = i.useState(() => (0, tl.k8)(e3.M.SOUNDBOARD_KEYBIND_TIP));
    if (null == a || !(0, ta.uF)() || o) return null;
    let d = () => {
        (r(),
            (0, e4.mM)(async () => {
                let { default: e } = await Promise.all([n.e(161411), n.e(498640), n.e(454085), n.e(912618)]).then(
                    n.bind(n, 29681),
                );
                return (t) => (0, l.jsx)(e, { ...t });
            }));
    };
    return (0, l.jsxs)("div", {
        className: s()(td.g, t),
        children: [
            (0, l.jsx)(e7.CircleErrorIcon, {
                size: "custom",
                width: 20,
                height: 20,
                color: "currentColor",
                className: td.QW,
            }),
            (0, l.jsx)(e9.E, {
                variant: "body-sm/medium",
                color: "text-default",
                className: td.L5,
                children: eA.intl.format(eA.t.udMTth, {
                    keybind: (0, to.dI)(a.shortcut, !0),
                    openSettingsHook: (e, t) => (0, l.jsx)(te.Anchor, { onClick: d, children: e }, t),
                }),
            }),
            (0, l.jsx)(tt.D, {
                className: td.b,
                "aria-label": eA.intl.string(eA.t.cpT0Cq),
                onClick: () => {
                    ((0, tl.Dr)(e3.M.SOUNDBOARD_KEYBIND_TIP), c(!0));
                },
                children: (0, l.jsx)(tn.XSmallIcon, { size: "xs", color: "currentColor" }),
            }),
        ],
    });
}
function tm(e) {
    let { className: t, hintClassName: n, expressionsGrid: i, onClose: r } = e,
        s = p.LW.useStore((e) => e.inspectedExpressionPosition),
        a = i[s.rowIndex]?.[s.columnIndex],
        o = a?.item.type === I.uq.SOUND ? a.item.sound : null,
        { item: u, isClosing: c } = (0, tc.A)(o);
    return null != u
        ? (0, l.jsx)(th, { sound: u, className: t, isClosing: c })
        : (0, l.jsx)(tf, { className: n, onClose: r });
}
var tp = n(49999),
    tg = n(732139);
n(270888);
var tx = n(980504),
    tS = n(22736);
let tE = "soundboard-picker-grid",
    ty = `${I.Cx.SEARCH}`;
function tA() {
    return -153;
}
function tC(e, t) {
    p.LW.setInspectedExpressionPosition(e, t, x.t.GRID_NAVIGATOR_EVENT);
}
function tI(e) {
    return "tab" === e ? { id: tg.AA, "aria-labelledby": tg.N6, role: "tabpanel" } : {};
}
function tb(e) {
    let {
            guildId: t,
            channel: n,
            containerWidth: r,
            onClose: d,
            onSelect: h,
            analyticsSource: f,
            presentation: T = "tab",
            gridNotice: F,
            canShowNitroSoundsCarousel: W = !1,
        } = e,
        B = i.useRef(null),
        G = i.useRef(null),
        K = i.useRef(null),
        H = (0, g.RQ)((e) => e.searchQuery),
        z = null == h,
        { placement: q } = b.fe.useConfig({ location: tx.K1 }, { autoTrackExposure: z }),
        Q = (0, k.A)(tx.K1),
        $ = z && q !== b.XQ.OFF,
        {
            analyticsLocation: Z,
            analyticsLocations: X,
            currentUser: Y,
            handleSelectItem: J,
            openPremiumUpsellForSound: ee,
        } = (0, w.A)({
            channel: n,
            onClose: d,
            onSelect: h,
            shouldValidateSelectedSound: !0,
            suppressPlaySound: !1,
            shouldShowLockedSounds: !0,
            shouldIncludeNitroPremiumSounds: $,
        }),
        et = (0, U.TW)(Y, eR.PremiumTypes.TIER_2),
        [en, el] = (0, P.Ay)(q, W && $ && Q.length > 0),
        ei = (0, u.bG)([M.A], () => M.A.getVoiceState(t, Y?.id ?? "")),
        er = ei?.selfDeaf === !0 || ei?.mute === !0 || ei?.suppress === !0,
        {
            categories: es,
            availableSounds: ea,
            soundCounts: eo,
        } = (0, _.Ay)(n, { favoritableNitroPremiumSounds: $ ? Q : tx.pD }),
        { sections: eu, availableSounds: ec } = i.useMemo(
            () =>
                $ && 0 !== Q.length
                    ? { sections: (0, _.Er)(es, Q, et), availableSounds: [...ea, ...Q] }
                    : { sections: es, availableSounds: ea },
            [es, ea, Q, $, et],
        ),
        { isNewSound: ed, markGuildSeen: eh } = (0, j.A)(),
        ef = i.useMemo(() => {
            let e = new Set();
            for (let { categoryInfo: t, items: n } of eu)
                t.type === I.Cx.GUILD && n.some((e) => e.type === I.uq.SOUND && ed(e.sound)) && e.add(t.guild.id);
            return e;
        }, [eu, ed]),
        em = i.useMemo(() => (0, v.D8)(H, ec, Y, n), [H, ec, Y, n]),
        ep = i.useMemo(() => ($ ? em : em.filter((e) => !(0, C.LS)(e))), [em, $]);
    i.useEffect(() => {
        (0, v.by)(H, ec, em, n, X);
    }, [H, ec, em, n, X]);
    let eg = (0, _.Ip)(eu, ep, H),
        ex = i.useMemo(() => eg.filter((e) => e.items.length > 0), [eg]),
        eS = "" !== H,
        eE = L.b0.useSetting(),
        ey = i.useMemo(() => new Set(eE.filter((e) => e !== ty)), [eE]),
        eC = i.useCallback(
            (e) => {
                let t = Array.from(e);
                L.b0.updateSetting(eE.includes(ty) ? [...t, ty] : t);
            },
            [eE],
        ),
        eI = (0, y.A)({ expressionsListRef: G, store: p.LW, getScrollOffsetForCategory: tA }),
        eb = i.useCallback(() => {
            let e = (0, O.A)(
                eu.filter((e) => {
                    let { items: t } = e;
                    return t.length > 0;
                }),
            );
            e < 0 || eI(e);
        }, [eu, eI]),
        eN = i.useCallback(() => {
            ((0, P.$u)(), el(tp.i.TAKE_ACTION), eb());
        }, [el, eb]),
        ev = i.useCallback(() => K.current?.focus(), []),
        eT = (0, S.oV)({ gridWrapperRef: B, containerWidth: r, showingEmptyState: eS, listPaddingLeft: eV + eU }),
        {
            expressionsGrid: ek,
            rowCount: e_,
            rowCountBySection: ej,
            columnCounts: eO,
            maxColumns: eP,
        } = (0, S.se)({
            categories: ex,
            collapsedCategories: ey,
            gridWidth: eT,
            listPaddingRight: eF,
            itemNodeWidth: 136,
            itemNodeMargin: eM,
        }),
        {
            gridDispatch: ew,
            getItemProps: eL,
            getRowProps: eD,
            gridContainerProps: eW,
            handleGridContainerKeyDown: eB,
        } = (0, S.Ff)({
            columnCounts: eO,
            gridNavigatorId: tE,
            itemGrid: ek,
            itemList: G,
            onGridNavigatorItemSelect: J,
            onGridNavigatorPositionChange: tC,
        });
    i.useEffect(
        () =>
            p.LW.subscribe(
                (e) => e.inspectedExpressionPosition,
                (e) => {
                    null != e &&
                        e.source !== x.t.GRID_NAVIGATOR_EVENT &&
                        ew({ type: o.n.SET_FOCUSED_POSITION, x: e.columnIndex, y: e.rowIndex });
                },
            ),
        [ew],
    );
    let eG = (0, u.bG)([D.A], () => D.A.getMediaSessionId()),
        eK = i.useMemo(() => (0, N.A)(eu), [eu]);
    (0, m.A)({
        type: a.ImpressionTypes.POPOUT,
        name: a.ImpressionNames.SOUNDBOARD_POPOUT,
        properties: {
            source: f,
            guild_id: t,
            media_session_id: eG,
            available_custom_sounds_count: eo.unlockedCustomSoundCount,
            unavailable_custom_sounds_count: eo.lockedCustomSoundCount,
            favorite_sounds_count: eo.favoriteSoundCount,
            type: tx.c4.FULL_PICKER,
            premium_default_sounds_shown: eK,
        },
    });
    let eH = en
            ? {
                  node: (0, l.jsx)(R.A, {
                      sounds: Q,
                      hasNitro: et,
                      guildId: t,
                      markAsDismissed: el,
                      onCheckItOutClick: eb,
                      onDismissFocus: ev,
                  }),
                  height: 153,
              }
            : void 0,
        ez = en ? null : F;
    return (
        i.useEffect(() => p.LW.resetStoreState, []),
        i.useLayoutEffect(() => {
            K.current?.focus();
        }, []),
        (0, l.jsxs)("div", {
            className: s()(tS.iE, { [tS.jD]: "popout" === T }),
            ...tI(T),
            children: [
                (0, l.jsxs)("div", {
                    className: tS.wx,
                    children: [
                        (0, l.jsx)(E.A, {
                            ref: K,
                            store: p.LW,
                            hasSendableExpressions: !0,
                            onKeyDown: eB,
                            expressionsListRef: G,
                            gridNavigatorId: tE,
                            defaultSearchPlaceholder: eA.intl.string(eA.t.sKt3xS),
                        }),
                        (0, l.jsx)(A.Gq, {
                            renderPopout: () => (0, l.jsx)(A.qn, {}),
                            tooltipText: eA.intl.string(eA.t["19lt24"]),
                            position: "top",
                            clickableClassName: tS.bk,
                            children: (0, l.jsx)(c.VoiceNormalIcon, { size: "md", color: "currentColor" }),
                        }),
                    ],
                }),
                null != ez && !1 !== ez ? (0, l.jsx)("div", { className: tS.lm, children: ez }) : null,
                (0, l.jsx)("div", {
                    ref: B,
                    className: tS.AD,
                    style: { "--custom-soundboard-columns": eP },
                    id: tE,
                    onMouseLeave: () => (0, V.Uf)(p.LW),
                    onMouseMove: (e) => (0, V.Hn)(p.LW, e),
                    ...eW,
                    children: (0, l.jsx)(eQ, {
                        ref: G,
                        categories: ex,
                        collapsedCategories: ey,
                        setCollapsedCategories: eC,
                        expressionsGrid: ek,
                        rowCount: e_,
                        rowCountBySection: ej,
                        getItemProps: eL,
                        getRowProps: eD,
                        onSelectItem: J,
                        channel: n,
                        guildId: t,
                        hasNitro: et,
                        isInteractive: !er,
                        analyticsLocations: X,
                        isSearching: eS,
                        isNewSound: ed,
                        guildIdsWithNewSounds: ef,
                        markGuildSeen: eh,
                        analyticsLocation: Z,
                        openPremiumUpsellForSound: ee,
                        listHeader: eH,
                    }),
                }),
                eS
                    ? null
                    : (0, l.jsx)(e8, {
                          className: tS.jv,
                          soundsListRef: G,
                          categories: ex,
                          expressionsGrid: ek,
                          guildId: t,
                          hasNitro: et,
                          guildIdsWithNewSounds: ef,
                          isNewSound: ed,
                          onNitroSoundsCategoryClick: en ? eN : void 0,
                      }),
                (0, l.jsx)(tm, { className: tS.qV, hintClassName: tS.g, expressionsGrid: ek, onClose: d }),
            ],
        })
    );
}
let tN = function (e) {
    let { fetching: t, maybeFetchData: n } = (0, T.A)(),
        { analyticsLocations: r } = (0, f.Ay)(h.A.SOUNDBOARD_POPOUT);
    return (
        i.useEffect(() => {
            n();
        }, [n]),
        (0, l.jsx)(f.f5, {
            value: r,
            children: t
                ? (0, l.jsx)("div", {
                      className: s()(tS.iE, { [tS.jD]: "popout" === e.presentation }),
                      ...tI(e.presentation ?? "tab"),
                      children: (0, l.jsx)(d.y, { className: tS.Mz }),
                  })
                : (0, l.jsx)(tb, { ...e }),
        })
    );
};
