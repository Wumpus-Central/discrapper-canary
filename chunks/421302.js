n.d(t, { A: () => tb });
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
    W = n(803246),
    F = n(837381),
    B = n(27232),
    G = n(406810),
    K = n(111159),
    H = n(403581),
    z = n(369606),
    q = n(329921),
    Q = n(775602),
    $ = n(521588),
    Z = n(318845),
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
    ec = n(240248),
    ed = n(814174),
    eh = n(546117),
    ef = n(37925),
    em = n(182694),
    ep = n(565645),
    eg = n(415078);
function ex(e) {
    return null != e.emojiId || null != e.emojiName;
}
let eS = i.memo(function (e) {
    let { items: t, className: n } = e,
        i = t.flatMap((e) => (e.type === I.uq.SOUND ? [e.sound] : []));
    if (0 === i.length) return null;
    let r = i.filter(ex),
        s = (r.length > 0 ? r : i).slice(0, 3);
    return (0, l.jsx)(eg.A, {
        items: s.map((e) =>
            ex(e)
                ? (0, l.jsx)(ep.A, { emojiId: e.emojiId, emojiName: e.emojiName }, e.soundId)
                : (0, l.jsx)(c.VoiceNormalIcon, { size: "xs", color: "currentColor" }, e.soundId),
        ),
        totalCount: i.length,
        framed: !0,
        className: n,
    });
});
var eE = n(522174),
    ey = n(146587),
    eA = n(130496);
function eC(e) {
    switch (e.type) {
        case I.Cx.FAVORITES:
            return ey.intl.string(ey.t.k8fFjp);
        case I.Cx.FREQUENTLY_USED:
            return ey.intl.string(ey.t["+cGVV6"]);
        case I.Cx.GUILD:
            return e.guild.name;
        case I.Cx.TOP_SOUNDS:
            return ey.intl.formatToPlainString(ey.t.GXs41w, { guildName: e.guild.name });
        case I.Cx.DEFAULTS:
            return ey.intl.string(ey.t.Rtvk9X);
        case I.Cx.NITRO_PREMIUM:
            return ey.intl.string(eA.default.zzXrvT);
        case I.Cx.SEARCH:
            return ey.intl.string(eE.default.bGjkAy);
    }
}
var eI = n(435558),
    eb = n(240864),
    ev = n(89366),
    eN = n(202639),
    ek = n(521440),
    eT = n(129230),
    ej = n(652215),
    e_ = n(682901),
    eR = n(703305);
let eO = (0, eI.throttle)(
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
            { isNitroLockedSectionVisible: o } = (0, eb.s)({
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
var eP = n(698279),
    ew = n(524177),
    eL = n(663183);
let eD = (0, ec.xI)(ei.A.space.PX_8),
    eM = (0, ec.xI)(ei.A.space.PX_8),
    eU = (0, ec.xI)(ei.A.space.PX_8),
    eV = (0, ec.xI)(ei.A.space.PX_8),
    eW = (0, ec.xI)(ei.A.space.PX_48),
    eF = (0, ec.xI)(ei.A.space.PX_40),
    eB = (0, ec.xI)(ei.A.space.PX_16),
    eG = [0, eV, 72, eU],
    eK = [0, eV, 142, eU];
function eH(e) {
    return `${e.key}`;
}
function ez(e) {
    let { onSeen: t } = e,
        n = (0, ea.A)({ onVisible: t, minTimeVisibleMs: 500 });
    return (0, l.jsx)("span", { ref: n, "aria-hidden": !0 });
}
let eq = function (e) {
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
            hasNitro: C,
            isInteractive: b,
            analyticsLocations: v,
            isSearching: N,
            isNewSound: k,
            guildIdsWithNewSounds: T,
            markGuildSeen: j,
            analyticsLocation: _,
            openPremiumUpsellForSound: R,
            listHeader: O,
            ref: P,
        } = e,
        L = i.useRef(!1),
        M = i.useRef(null),
        [V, W, F] = p.LW.useStore(
            (e) => [
                e.activeCategoryIndex,
                e.inspectedExpressionPosition.rowIndex,
                e.inspectedExpressionPosition.source === x.t.INITIAL_FOCUS,
            ],
            el.x,
        ),
        q = (0, g.RQ)((e) => e.searchQuery),
        {
            toggleSection: Q,
            isHeaderCollapsed: $,
            getSectionClassName: Z,
            getPreview: Y,
        } = (0, em.Ay)({ listRef: M, collapsedSections: n, setCollapsedSections: r }),
        J = i.useMemo(() => t.map((e) => ({ isNitroLocked: (0, X.B)(e.categoryInfo, C, A) })), [t, C, A]),
        et = i.useCallback((e) => J[e]?.isNitroLocked === !0, [J]),
        ei = i.useCallback((e) => !et(e) && et(e + 1), [et]),
        ea = i.useCallback((e) => et(e) && !et(e + 1), [et]),
        ec = i.useCallback((e) => (ei(e) ? 41 : 33 * !!ea(e)), [ei, ea]),
        ep = i.useCallback(
            (e) =>
                ei(e)
                    ? (0, l.jsx)(ef.p, {}, "nitro-start-divider")
                    : ea(e)
                      ? (0, l.jsx)(ef.v, {}, "nitro-end-divider")
                      : null,
            [ei, ea],
        ),
        eg = J.some((e) => e.isNitroLocked),
        { onScroll: ex, upsell: eE } = (function (e) {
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
                        eO({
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
                    eT.default.track(ej.HAw.PREMIUM_UPSELL_VIEWED, {
                        type: e_.e.SOUNDBOARD_PICKER_FLOATING_UPSELL,
                        location: n,
                        location_stack: d,
                        sku_id: U.Ay.getSkuIdForPremiumType(e_.PremiumTypes.TIER_2),
                        voice_guild_id: D.A.getGuildId() ?? null,
                    });
            }, [x, n, d]),
            t)
                ? {
                      onScroll: g,
                      upsell: (0, l.jsx)(eN.d, {
                          className: eR.Kv,
                          showUpsell: x,
                          text: ey.intl.format(ey.t["tw/SSq"], {
                              nitroTierName: (0, U.Dd)(e_.PremiumTypes.TIER_2),
                              onClick: c,
                          }),
                          button: (0, U.LE)((0, ev.qD)(), e_.pe.TIER_2) ?? ey.intl.string(ey.t.pj0XBN),
                          buttonAnalyticsObject: { section: ej.JJy.SOUND_PICKER_FLOATING_UPSELL },
                          leadingAction: (0, l.jsx)(ek.l, {
                              size: "sm",
                              className: eR.ij,
                              location: h.A.PREMIUM_WISHLIST_SOUNDBOARD_UPSELL,
                              forceDarkTheme: !0,
                          }),
                      }),
                  }
                : { onScroll: g, upsell: null };
        })({
            canShowUpsell: eg,
            analyticsLocation: _,
            listRef: M,
            searchQuery: q,
            nitroLockedSectionStates: J,
            sectionHeaderHeight: eF,
            sectionFooterHeight: ec,
            onNitroLinkClick: R,
        });
    i.useEffect(() => {
        ex(M.current?.getScrollerNode()?.scrollTop ?? 0);
    }, [ex, u, O?.height]);
    let eA = i.useCallback(
            (e, n) => {
                let l = t[e];
                if (null == l) return;
                let i = Q(eH(l), e);
                (0, en.sj)({
                    location: { page: ej.liQ.SOUNDBOARD_POPOUT },
                    tab: eP.kx.SOUNDBOARD,
                    collapsed: !i,
                    section: (0, en.Pk)(l.categoryInfo.type),
                    sectionIndex: e,
                    source: (0, en.zs)(n),
                    guildId: A ?? null,
                    numExpressions: l.items.length,
                });
            },
            [t, A, Q],
        ),
        eI = i.useCallback(
            (e, n) => {
                let { sectionIndex: i } = n,
                    r = a[e],
                    s = t[i];
                if (null == r || null == s) return null;
                let o = d(e),
                    u = et(i),
                    h = W === e;
                return (0, l.jsx)(
                    "ul",
                    {
                        ...o,
                        className: eL.nM,
                        children: r.map((t, n) =>
                            (0, l.jsx)(
                                eu.A,
                                {
                                    descriptor: t,
                                    soundButtonProps: {
                                        channel: y,
                                        interactive: b,
                                        forceSecondaryActions: !0,
                                        analyticsLocations: (0, w.M)(v, t.category),
                                        lockStyle: "badge",
                                    },
                                    rowIndex: e,
                                    columnIndex: n,
                                    isUsingKeyboardNavigation: h && (m.current || F),
                                    getItemProps: (t) => c(e, t),
                                    onSelectItem: E,
                                    onItemMouseEnter: (t) => p.LW.setInspectedExpressionPosition(t, e, x.t.MOUSE_EVENT),
                                    isNitroLocked: u,
                                    showLockForDisabledSound: !0,
                                    inExpressionPicker: !0,
                                    isNew: t.item.type === I.uq.SOUND && k(t.item.sound),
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
            [a, t, d, c, et, W, F, y, b, v, m, E, k],
        ),
        eb = i.useCallback(
            (e) => {
                let n = t[e];
                if (null == n) return null;
                let { categoryInfo: i } = n,
                    r = eH(n);
                if (i.type === I.Cx.SEARCH) return (0, l.jsx)(eh.A, { className: ew.ln, children: eC(i) }, r);
                let a = $(r),
                    o = Y(r),
                    u = i.type === I.Cx.NITRO_PREMIUM,
                    c = i.type === I.Cx.GUILD && T.has(i.guild.id) ? i.guild.id : null;
                return (0, l.jsx)(
                    eh.A,
                    {
                        className: s()(ew.ln, eR.bV),
                        icon: (function (e) {
                            switch (e.type) {
                                case I.Cx.FAVORITES:
                                    return (0, l.jsx)(B.StarIcon, { size: "xs", color: "currentColor" });
                                case I.Cx.FREQUENTLY_USED:
                                    return (0, l.jsx)(G.ClockIcon, { size: "xs", color: "currentColor" });
                                case I.Cx.GUILD:
                                    return (0, l.jsx)(ee.A, {
                                        guild: e.guild,
                                        size: eB,
                                        shouldAnimate: !1,
                                        className: ew.I4,
                                    });
                                case I.Cx.TOP_SOUNDS:
                                    return (0, l.jsx)(z.TrophyIcon, { size: "xs", color: "currentColor" });
                                case I.Cx.DEFAULTS:
                                    return (0, l.jsx)(K.ClydeIcon, { size: "xs", color: "currentColor" });
                                case I.Cx.NITRO_PREMIUM:
                                    return (0, l.jsx)(H.NitroWheelIcon, { size: "xs", color: "currentColor" });
                                case I.Cx.SEARCH:
                                    return null;
                            }
                        })(i),
                        isCollapsed: a,
                        collapsedPreview: (0, l.jsx)(eS, { items: n.items, className: o.className }),
                        isPreviewShown: o.isVisible,
                        badge: u ? (0, l.jsx)(er.E, { type: "beta", variant: "primary" }) : void 0,
                        trailing:
                            null != c
                                ? (0, l.jsxs)("span", {
                                      className: eL.Ad,
                                      children: [
                                          (0, l.jsx)(er.E, { type: "new", variant: "primary" }),
                                          a ? null : (0, l.jsx)(ez, { onSeen: () => j(c) }),
                                      ],
                                  })
                                : void 0,
                        onClick: (t) => eA(e, t),
                        children: eC(i),
                    },
                    r,
                );
            },
            [t, $, Y, T, j, eA],
        ),
        eD = i.useCallback(
            (e, n) => {
                let i = t[e],
                    r = et(e);
                return (0, l.jsx)(
                    "div",
                    {
                        role: "rowgroup",
                        [em.uQ]: e,
                        className: s()(ew.uW, null == i ? void 0 : Z(eH(i)), {
                            [eR.ES]: r,
                            [eR.yW]: r && !et(e - 1),
                            [eR.Mk]: ea(e),
                        }),
                        children: n,
                    },
                    e,
                );
            },
            [t, Z, et, ea],
        ),
        eM = (0, S.Fk)({
            activeCategoryIndex: V,
            isScrolling: L,
            listRef: M,
            onActiveCategoryIndexChange: p.LW.setActiveCategoryIndex,
            scrollOffset: 20,
            searchQuery: q,
        }),
        eU = i.useCallback(
            (e) => {
                (eM(e), ex(e));
            },
            [eM, ex],
        );
    ((0, S.FV)({ searchQuery: q, activeCategoryIndex: V, listRef: M }),
        i.useImperativeHandle(
            P,
            () => ({
                scrollTo: function () {
                    for (var e = arguments.length, t = Array(e), n = 0; n < e; n++) t[n] = arguments[n];
                    return M.current?.scrollTo(...t);
                },
                scrollToSync: function () {
                    for (var e = arguments.length, t = Array(e), n = 0; n < e; n++) t[n] = arguments[n];
                    return M.current?.scrollToSync(...t);
                },
                getRowDescriptors: () => M.current?.getRowDescriptors() ?? [],
                getSectionDescriptors: () => M.current?.getSectionDescriptors() ?? [],
                scrollToSectionTop: function () {
                    for (var e = arguments.length, t = Array(e), n = 0; n < e; n++) t[n] = arguments[n];
                    return M.current?.scrollToSectionTop(...t);
                },
                scrollRowIntoView: function () {
                    for (var e = arguments.length, t = Array(e), n = 0; n < e; n++) t[n] = arguments[n];
                    return M.current?.scrollRowIntoView(...t);
                },
                getScrollerNode: function () {
                    for (var e = arguments.length, t = Array(e), n = 0; n < e; n++) t[n] = arguments[n];
                    return M.current?.getScrollerNode(...t);
                },
                scrollIntoViewNode: function () {
                    for (var e = arguments.length, t = Array(e), n = 0; n < e; n++) t[n] = arguments[n];
                    return M.current?.scrollIntoViewNode(...t);
                },
                getListDimensions: function () {
                    for (var e = arguments.length, t = Array(e), n = 0; n < e; n++) t[n] = arguments[n];
                    return M.current?.getListDimensions(...t) ?? { height: -1, totalHeight: -1 };
                },
            }),
            [],
        ));
    let eV = null != O ? () => (0, l.jsx)("div", { className: eL.gr, children: O.node }, "list-header") : void 0;
    return N && 0 === t.length
        ? (0, l.jsx)(es.A, { message: ey.intl.string(ey.t.bgDdNK) })
        : (0, l.jsxs)(l.Fragment, {
              children: [
                  (0, l.jsx)(eo.A, {
                      role: "none presentation",
                      className: eL.p_,
                      listPadding: eg ? eK : eG,
                      onScroll: eU,
                      renderRow: eI,
                      renderSection: eD,
                      renderSectionHeader: eb,
                      renderSectionFooter: ep,
                      rowCount: o,
                      rowCountBySection: u,
                      rowHeight: eW,
                      sectionHeaderHeight: eF,
                      sectionFooterHeight: ec,
                      stickyHeaders: !0,
                      renderListHeader: eV,
                      listHeaderHeight: O?.height,
                      ref: M,
                  }),
                  (0, l.jsx)(ed.A, { children: eE }),
              ],
          });
};
var eQ = n(599768);
let e$ = "soundboard-picker-category-",
    { itemIdForIndex: eZ } = (0, Z.J)(e$);
function eX() {
    return 0;
}
function eY() {
    return eF;
}
function eJ(e) {
    return e?.type === I.Cx.GUILD;
}
function e0(e, t) {
    let n = e[t + 1];
    return null != n && eJ(e[t]?.categoryInfo) && !eJ(n.categoryInfo);
}
function e1(e) {
    let { categoryInfo: t, className: n } = e,
        i = { size: "custom", color: "currentColor", className: s()(et.FB.categoryIcon, n), height: 20, width: 20 };
    switch (t.type) {
        case I.Cx.FAVORITES:
            return (0, l.jsx)(B.StarIcon, { ...i });
        case I.Cx.FREQUENTLY_USED:
            return (0, l.jsx)(G.ClockIcon, { ...i });
        case I.Cx.DEFAULTS:
            return (0, l.jsx)(K.ClydeIcon, { ...i });
        case I.Cx.NITRO_PREMIUM:
            return (0, l.jsx)(H.NitroWheelIcon, { ...i });
        case I.Cx.TOP_SOUNDS:
            return (0, l.jsx)(z.TrophyIcon, { ...i });
        default:
            return null;
    }
}
function e2(e) {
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
        f = (0, F.rm)(eZ(n)),
        { categoryInfo: m } = t,
        p = m.type === I.Cx.GUILD ? m.guild : null;
    return (0, l.jsxs)(i.Fragment, {
        children: [
            (0, l.jsx)(et.tC, {
                label: eC(m),
                className: c ? eQ.O4 : void 0,
                isSelected: s,
                isGlyph: null == p && !c,
                listItemProps: f,
                onClick: (e) => {
                    ((0, en.t_)(e, {
                        location: { page: ej.liQ.SOUNDBOARD_POPOUT },
                        tab: eP.kx.SOUNDBOARD,
                        section: (0, en.Pk)(m.type),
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
                                  u ? (0, l.jsx)($.a, { bottom: -2, right: -2, showBlurpleTreatment: !0 }) : null,
                              ],
                          })
                        : (0, l.jsxs)(l.Fragment, {
                              children: [
                                  c ? (0, l.jsx)("span", { className: eQ.OL, "aria-hidden": !0 }) : null,
                                  (0, l.jsx)(e1, { categoryInfo: m, className: c ? eQ.$J : void 0 }),
                                  c ? (0, l.jsx)(q.N, { className: eQ.g, size: "md", cutout: "base-lower" }) : null,
                              ],
                          }),
            }),
            e0(r, n) ? (0, l.jsx)(et.iQ, {}) : null,
        ],
    });
}
function e5(e) {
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
        g = (0, u.bG)([Q.Ay], () => Q.Ay.useReducedMotion),
        x = (0, u.bG)([J.A], () => J.A.isFocused()),
        S = !g && x,
        E = i.useCallback((e) => e0(r, e), [r]),
        {
            railClassName: y,
            updateScrollState: A,
            getScrollOffsetForIndex: C,
        } = (0, et.gc)({
            categoryListRef: m,
            categoryCount: r.length,
            hasShortcut: !1,
            getShortcutTop: eX,
            hasSeparatorAt: E,
        }),
        b = i.useCallback((e) => d.has(e), [d]),
        v = i.useCallback(
            (e) =>
                (0, Y.s)({
                    categoryIndex: e,
                    categories: r,
                    soundsGrid: a,
                    list: n.current,
                    hasNewSounds: b,
                    isNewSound: h,
                    getSectionHeaderHeight: eY,
                }),
            [r, a, n, b, h],
        ),
        N = i.useCallback(
            (e, t, n, i) => {
                let s = r[t],
                    { categoryInfo: a } = s,
                    u = null != f && a.type === I.Cx.NITRO_PREMIUM;
                return (0, l.jsx)(
                    e2,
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
        k = i.useCallback((e, t) => 52 + 13 * !!E(t), [E]);
    return (0, l.jsx)(Z.A, {
        className: s()(t, y),
        categoryListRef: m,
        expressionsListRef: n,
        store: p.LW,
        listPadding: et.yq,
        onScroll: A,
        renderCategoryListItem: N,
        rowCount: r.length,
        categories: r,
        categoryHeight: k,
        getScrollOffsetForIndex: C,
        getScrollOffsetForCategory: v,
        navId: "soundboard-picker-categories",
        itemIdPrefix: e$,
    });
}
var e8 = n(554146),
    e3 = n(191023),
    e6 = n(192308),
    e4 = n(695366),
    e7 = n(834730),
    e9 = n(28863),
    te = n(939249),
    tt = n(789645),
    tn = n(826673),
    tl = n(209932),
    ti = n(71393),
    tr = n(532624),
    ts = n(723702),
    ta = n(350535),
    to = n(974504),
    tu = n(377912),
    tc = n(697803);
function td(e) {
    let { sound: t, className: n, isClosing: i } = e,
        r = (0, u.bG)([tl.A], () => tl.A.isFavoriteSound(t.soundId), [t.soundId]),
        s = (0, u.bG)([ti.A], () => ti.A.getGuild(t.guildId), [t.guildId]),
        a = (0, u.bG)([Q.Ay], () => Q.Ay.useReducedMotion, []),
        o = (0, u.bG)([J.A], () => J.A.isFocused()),
        c = null != t.emojiId || null != t.emojiName;
    return (0, l.jsx)(to.A, {
        className: n,
        isClosing: i,
        graphicPrimary: c
            ? (0, l.jsx)(ep.A, { emojiId: t.emojiId, emojiName: t.emojiName, className: tc.Zg })
            : (0, l.jsx)(e3.ImageIcon, { size: "md", color: "currentColor", className: tc.Zg }),
        graphicSecondary: null != s ? (0, l.jsx)(ee.A, { guild: s, size: 32, shouldAnimate: !a && o }) : null,
        titlePrimary: (0, C._9)(t),
        titleSecondary: s?.name,
        isFavorite: r,
    });
}
function th(e) {
    let { className: t, onClose: r } = e,
        a = (0, u.bG)([tr.Ay], () => tr.Ay.getKeybindForAction(ej.hCu.SOUNDBOARD_HOLD)),
        [o, c] = i.useState(() => (0, tn.k8)(e8.M.SOUNDBOARD_KEYBIND_TIP));
    if (null == a || !(0, ts.uF)() || o) return null;
    let d = () => {
        (r(),
            (0, e6.mM)(async () => {
                let { default: e } = await Promise.all([n.e(161411), n.e(498640), n.e(454085), n.e(912618)]).then(
                    n.bind(n, 29681),
                );
                return (t) => (0, l.jsx)(e, { ...t });
            }));
    };
    return (0, l.jsxs)("div", {
        className: s()(tc.g, t),
        children: [
            (0, l.jsx)(e4.CircleErrorIcon, {
                size: "custom",
                width: 20,
                height: 20,
                color: "currentColor",
                className: tc.QW,
            }),
            (0, l.jsx)(e7.E, {
                variant: "body-sm/medium",
                color: "text-default",
                className: tc.L5,
                children: ey.intl.format(ey.t.udMTth, {
                    keybind: (0, ta.dI)(a.shortcut, !0),
                    openSettingsHook: (e, t) => (0, l.jsx)(e9.Anchor, { onClick: d, children: e }, t),
                }),
            }),
            (0, l.jsx)(te.D, {
                className: tc.b,
                "aria-label": ey.intl.string(ey.t.cpT0Cq),
                onClick: () => {
                    ((0, tn.Dr)(e8.M.SOUNDBOARD_KEYBIND_TIP), c(!0));
                },
                children: (0, l.jsx)(tt.XSmallIcon, { size: "xs", color: "currentColor" }),
            }),
        ],
    });
}
function tf(e) {
    let { className: t, hintClassName: n, expressionsGrid: i, onClose: r } = e,
        s = p.LW.useStore((e) => e.inspectedExpressionPosition),
        a = i[s.rowIndex]?.[s.columnIndex],
        o = (0, W.I)(s) && a?.item.type === I.uq.SOUND ? a.item.sound : null,
        { item: u, isClosing: c } = (0, tu.A)(o);
    return null != u
        ? (0, l.jsx)(td, { sound: u, className: t, isClosing: c })
        : (0, l.jsx)(th, { className: n, onClose: r });
}
var tm = n(49999),
    tp = n(732139);
n(270888);
var tg = n(980504),
    tx = n(22736);
let tS = "soundboard-picker-grid",
    tE = `${I.Cx.SEARCH}`;
function ty() {
    return -153;
}
function tA(e, t) {
    p.LW.setInspectedExpressionPosition(e, t, x.t.GRID_NAVIGATOR_EVENT);
}
function tC(e) {
    return "tab" === e ? { id: tp.AA, "aria-labelledby": tp.N6, role: "tabpanel" } : {};
}
function tI(e) {
    let {
            guildId: t,
            channel: n,
            containerWidth: r,
            onClose: d,
            onSelect: N,
            analyticsSource: F,
            presentation: B = "tab",
            gridNotice: G,
            canShowNitroSoundsCarousel: K = !1,
        } = e,
        H = i.useRef(null),
        z = i.useRef(null),
        q = i.useRef(null),
        Q = (0, g.RQ)((e) => e.searchQuery),
        $ = null == N,
        { placement: Z } = b.fe.useConfig({ location: tg.K1 }, { autoTrackExposure: $ }),
        X = (0, k.A)(tg.K1),
        Y = $ && Z !== b.XQ.OFF,
        {
            analyticsLocation: J,
            analyticsLocations: ee,
            currentUser: et,
            handleSelectItem: en,
            openPremiumUpsellForSound: el,
        } = (0, w.A)({
            channel: n,
            onClose: d,
            onSelect: N,
            shouldValidateSelectedSound: !0,
            suppressPlaySound: !1,
            shouldShowLockedSounds: !0,
            shouldIncludeNitroPremiumSounds: Y,
        }),
        ei = (0, U.TW)(et, e_.PremiumTypes.TIER_2),
        { analyticsLocations: er } = (0, f.Ay)(h.A.PREMIUM_UPSELL),
        [es, ea] = (0, P.Ay)(Z, K && Y && X.length > 0),
        eo = (0, u.bG)([M.A], () => M.A.getVoiceState(t, et?.id ?? "")),
        eu = eo?.selfDeaf === !0 || eo?.mute === !0 || eo?.suppress === !0,
        {
            categories: ec,
            availableSounds: ed,
            soundCounts: eh,
        } = (0, T.Ay)(n, { favoritableNitroPremiumSounds: Y ? X : tg.pD }),
        { sections: ef, availableSounds: em } = i.useMemo(
            () =>
                Y && 0 !== X.length
                    ? { sections: (0, T.Er)(ec, X, ei), availableSounds: [...ed, ...X] }
                    : { sections: ec, availableSounds: ed },
            [ec, ed, X, Y, ei],
        ),
        { isNewSound: ep, markGuildSeen: eg } = (0, j.A)(),
        ex = i.useMemo(() => {
            let e = new Set();
            for (let { categoryInfo: t, items: n } of ef)
                t.type === I.Cx.GUILD && n.some((e) => e.type === I.uq.SOUND && ep(e.sound)) && e.add(t.guild.id);
            return e;
        }, [ef, ep]),
        eS = i.useMemo(() => (0, v.D8)(Q, em, et, n), [Q, em, et, n]),
        eE = i.useMemo(() => (Y ? eS : eS.filter((e) => !(0, C.LS)(e))), [eS, Y]);
    i.useEffect(() => {
        (0, v.by)(Q, em, eS, n, ee);
    }, [Q, em, eS, n, ee]);
    let eA = (0, T.Ip)(ef, eE, Q),
        eC = i.useMemo(() => eA.filter((e) => e.items.length > 0), [eA]),
        eI = "" !== Q,
        eb = L.b0.useSetting(),
        ev = i.useMemo(() => new Set(eb.filter((e) => e !== tE)), [eb]),
        eN = i.useCallback(
            (e) => {
                let t = Array.from(e);
                L.b0.updateSetting(eb.includes(tE) ? [...t, tE] : t);
            },
            [eb],
        ),
        ek = (0, y.A)({ expressionsListRef: z, store: p.LW, getScrollOffsetForCategory: ty }),
        eT = i.useCallback(() => {
            let e = (0, R.A)(
                ef.filter((e) => {
                    let { items: t } = e;
                    return t.length > 0;
                }),
            );
            e < 0 || ek(e);
        }, [ef, ek]),
        ej = i.useCallback(() => {
            ((0, P.$u)(), ea(tm.i.TAKE_ACTION), eT());
        }, [ea, eT]),
        eR = i.useCallback(() => q.current?.focus(), []),
        eO = i.useCallback(() => {
            (0, O.A)({ upsellType: e_.e.SOUND_QUICK_ACCESS_PICKER_SOUND_CLICKED, analyticsLocations: er });
        }, [er]),
        eP = (0, S.oV)({ gridWrapperRef: H, containerWidth: r, showingEmptyState: eI, listPaddingLeft: eU + eM }),
        {
            expressionsGrid: ew,
            rowCount: eL,
            rowCountBySection: eW,
            columnCounts: eF,
            maxColumns: eB,
        } = (0, S.se)({
            categories: eC,
            collapsedCategories: ev,
            gridWidth: eP,
            listPaddingRight: eV,
            itemNodeWidth: 136,
            itemNodeMargin: eD,
        }),
        {
            gridDispatch: eG,
            getItemProps: eK,
            getRowProps: eH,
            gridContainerProps: ez,
            handleGridContainerKeyDown: eQ,
            isUsingKeyboardNavigation: e$,
        } = (0, S.Ff)({
            columnCounts: eF,
            gridNavigatorId: tS,
            itemGrid: ew,
            itemList: z,
            onGridNavigatorItemSelect: en,
            onGridNavigatorPositionChange: tA,
        });
    i.useEffect(
        () =>
            p.LW.subscribe(
                (e) => e.inspectedExpressionPosition,
                (e) => {
                    null != e &&
                        e.source !== x.t.GRID_NAVIGATOR_EVENT &&
                        eG({ type: o.n.SET_FOCUSED_POSITION, x: e.columnIndex, y: e.rowIndex });
                },
            ),
        [eG],
    );
    let eZ = (0, u.bG)([D.A], () => D.A.getMediaSessionId());
    (0, m.A)({
        type: a.ImpressionTypes.POPOUT,
        name: a.ImpressionNames.SOUNDBOARD_POPOUT,
        properties: {
            source: F,
            guild_id: t,
            media_session_id: eZ,
            available_custom_sounds_count: eh.unlockedCustomSoundCount,
            unavailable_custom_sounds_count: eh.lockedCustomSoundCount,
            favorite_sounds_count: eh.favoriteSoundCount,
            type: tg.c4.FULL_PICKER,
        },
    });
    let eX = es
            ? {
                  node: (0, l.jsx)(_.A, {
                      sounds: X,
                      hasNitro: ei,
                      markAsDismissed: ea,
                      onCheckItOutClick: eT,
                      onGetNitroClick: eO,
                      onDismissFocus: eR,
                  }),
                  height: 153,
              }
            : void 0,
        eY = es ? null : G;
    return (
        i.useEffect(() => p.LW.resetStoreState, []),
        (0, W.A)(ew[0]?.[0] != null, p.LW.setInitialExpressionPosition),
        i.useLayoutEffect(() => {
            q.current?.focus();
        }, []),
        (0, l.jsxs)("div", {
            className: s()(tx.iE, { [tx.jD]: "popout" === B }),
            ...tC(B),
            children: [
                (0, l.jsxs)("div", {
                    className: tx.wx,
                    children: [
                        (0, l.jsx)(E.A, {
                            ref: q,
                            store: p.LW,
                            hasSendableExpressions: !0,
                            onKeyDown: eQ,
                            expressionsListRef: z,
                            gridNavigatorId: tS,
                            defaultSearchPlaceholder: ey.intl.string(ey.t.sKt3xS),
                        }),
                        (0, l.jsx)(A.Gq, {
                            renderPopout: () => (0, l.jsx)(A.qn, {}),
                            tooltipText: ey.intl.string(ey.t["19lt24"]),
                            position: "top",
                            clickableClassName: tx.bk,
                            children: (0, l.jsx)(c.VoiceNormalIcon, { size: "md", color: "currentColor" }),
                        }),
                    ],
                }),
                null != eY && !1 !== eY ? (0, l.jsx)("div", { className: tx.lm, children: eY }) : null,
                (0, l.jsx)("div", {
                    ref: H,
                    className: tx.AD,
                    style: { "--custom-soundboard-columns": eB },
                    id: tS,
                    onMouseLeave: () => (0, V.Uf)(p.LW),
                    onMouseMove: (e) => (0, V.Hn)(p.LW, e),
                    ...ez,
                    children: (0, l.jsx)(eq, {
                        ref: z,
                        categories: eC,
                        collapsedCategories: ev,
                        setCollapsedCategories: eN,
                        expressionsGrid: ew,
                        rowCount: eL,
                        rowCountBySection: eW,
                        getItemProps: eK,
                        getRowProps: eH,
                        isUsingKeyboardNavigation: e$,
                        onSelectItem: en,
                        channel: n,
                        guildId: t,
                        hasNitro: ei,
                        isInteractive: !eu,
                        analyticsLocations: ee,
                        isSearching: eI,
                        isNewSound: ep,
                        guildIdsWithNewSounds: ex,
                        markGuildSeen: eg,
                        analyticsLocation: J,
                        openPremiumUpsellForSound: el,
                        listHeader: eX,
                    }),
                }),
                eI
                    ? null
                    : (0, l.jsx)(e5, {
                          className: tx.jv,
                          soundsListRef: z,
                          categories: eC,
                          expressionsGrid: ew,
                          guildId: t,
                          hasNitro: ei,
                          guildIdsWithNewSounds: ex,
                          isNewSound: ep,
                          onNitroSoundsCategoryClick: es ? ej : void 0,
                      }),
                (0, l.jsx)(tf, { className: tx.qV, hintClassName: tx.g, expressionsGrid: ew, onClose: d }),
            ],
        })
    );
}
let tb = function (e) {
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
                      className: s()(tx.iE, { [tx.jD]: "popout" === e.presentation }),
                      ...tC(e.presentation ?? "tab"),
                      children: (0, l.jsx)(d.y, { className: tx.Mz }),
                  })
                : (0, l.jsx)(tI, { ...e }),
        })
    );
};
