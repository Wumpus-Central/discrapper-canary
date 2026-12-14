n.d(t, { A: () => eJ });
var l = n(477900),
    i = n(582128),
    r = n(503698),
    s = n.n(r),
    a = n(305866),
    o = n(289873),
    u = n(793574),
    c = n(688810),
    d = n(151271),
    h = n(120246),
    f = n(237248);
n(30146);
var m = n(613412),
    p = n(855986),
    g = n(27232),
    x = n(406810),
    S = n(111159),
    E = n(403581),
    y = n(7689),
    A = n(369606),
    C = n(939249),
    I = n(534514),
    b = n(805251),
    v = n(358618),
    N = n(983851),
    k = n(442433),
    T = n(537652),
    j = n(139286),
    _ = n(520117),
    R = n(915089),
    O = n(724511),
    P = n(850992),
    w = n(887695),
    L = n(435558),
    D = n(962125),
    M = n(927578),
    U = n(240864),
    V = n(212633);
let W = (0, L.throttle)(
        function (e) {
            let {
                listRef: t,
                searchQuery: n,
                nitroLockedSectionStates: l,
                scrollTop: i,
                sectionHeaderHeight: r,
                sectionFooterHeight: s,
            } = e;
            if (null == t.current) return;
            let a = (0, U.s)({
                listRef: t,
                searchQuery: n,
                nitroLockedSectionStates: l,
                scrollTop: i,
                sectionHeaderHeight: r,
                sectionFooterHeight: s,
            });
            d.RQ.setState({
                isNitroLockedSectionVisible: a.isNitroLockedSectionVisible,
                areOnlyNitroLockedSectionsVisible: a.areOnlyNitroLockedSectionsVisible,
            });
        },
        300,
        { leading: !1, trailing: !0 },
    ),
    F = function (e) {
        let {
                categories: t,
                store: n,
                hasSearchResults: r,
                listPadding: s,
                renderRow: a,
                renderSection: o,
                renderSectionHeader: u,
                renderSectionFooter: c,
                renderInspector: h,
                renderEmptySearchState: f,
                rowCount: m,
                rowCountBySection: p,
                rowHeight: g,
                sectionHeaderHeight: x,
                sectionFooterHeight: S,
                renderUpsell: E,
                listHeader: y,
                listHeaderHeight: A,
                onScroll: C,
                ref: I,
            } = e,
            b = i.useRef(!1),
            v = i.useRef(null),
            N = (0, d.RQ)((e) => e.searchQuery),
            k = n.useStore((e) => e.activeCategoryIndex),
            T = i.useMemo(
                () =>
                    t.map((e) =>
                        (0, M.Em)(e.categoryInfo)
                            ? { isNitroLocked: e.categoryInfo.isNitroLocked }
                            : { isNitroLocked: !1 },
                    ),
                [t],
            ),
            j = (0, w.Fk)({
                activeCategoryIndex: k,
                isScrolling: b,
                listRef: v,
                onActiveCategoryIndexChange: n.setActiveCategoryIndex,
                scrollOffset: 20,
                searchQuery: N,
            }),
            _ = i.useCallback(
                (e) => {
                    (j(e),
                        W({
                            listRef: v,
                            searchQuery: N,
                            nitroLockedSectionStates: T,
                            scrollTop: e,
                            sectionHeaderHeight: x,
                            sectionFooterHeight: S,
                        }),
                        C?.(e));
                },
                [j, N, T, x, S, C],
            );
        (i.useEffect(() => {
            null != v.current && _(v.current.getScrollerNode()?.scrollTop ?? 0);
        }, [_, v]),
            (0, w.FV)({ searchQuery: N, activeCategoryIndex: k, listRef: v }),
            i.useImperativeHandle(
                I,
                () => ({
                    scrollTo: function () {
                        for (var e = arguments.length, t = Array(e), n = 0; n < e; n++) t[n] = arguments[n];
                        return v.current?.scrollTo(...t);
                    },
                    scrollToSync: function () {
                        for (var e = arguments.length, t = Array(e), n = 0; n < e; n++) t[n] = arguments[n];
                        return v.current?.scrollToSync(...t);
                    },
                    getRowDescriptors: () => v.current?.getRowDescriptors() ?? [],
                    getSectionDescriptors: () => v.current?.getSectionDescriptors() ?? [],
                    scrollToSectionTop: function () {
                        for (var e = arguments.length, t = Array(e), n = 0; n < e; n++) t[n] = arguments[n];
                        return v.current?.scrollToSectionTop(...t);
                    },
                    scrollRowIntoView: function () {
                        for (var e = arguments.length, t = Array(e), n = 0; n < e; n++) t[n] = arguments[n];
                        return v.current?.scrollRowIntoView(...t);
                    },
                    getScrollerNode: function () {
                        for (var e = arguments.length, t = Array(e), n = 0; n < e; n++) t[n] = arguments[n];
                        return v.current?.getScrollerNode(...t);
                    },
                    scrollIntoViewNode: function () {
                        for (var e = arguments.length, t = Array(e), n = 0; n < e; n++) t[n] = arguments[n];
                        return v.current?.scrollIntoViewNode(...t);
                    },
                    getListDimensions: function () {
                        for (var e = arguments.length, t = Array(e), n = 0; n < e; n++) t[n] = arguments[n];
                        return v.current?.getListDimensions(...t) ?? { height: -1, totalHeight: -1 };
                    },
                }),
                [],
            ));
        let R = null != y ? () => (0, l.jsx)(i.Fragment, { children: y }, "list-header") : void 0;
        return (0, l.jsxs)("div", {
            className: V.i,
            children: [
                N.length > 0 && !r && null != f
                    ? f()
                    : (0, l.jsx)(D.A, {
                          role: "none presentation",
                          listPadding: s,
                          onScroll: _,
                          renderRow: a,
                          renderSection: o,
                          renderSectionHeader: u,
                          renderSectionFooter: c,
                          rowCount: m,
                          rowCountBySection: p,
                          rowHeight: g,
                          sectionHeaderHeight: x,
                          sectionFooterHeight: S,
                          stickyHeaders: !0,
                          renderListHeader: R,
                          listHeaderHeight: null != y ? A : void 0,
                          ref: v,
                      }),
                E?.(),
                h?.(),
            ],
        });
    };
var B = n(101024),
    G = n(904289);
function K(e) {
    let {
            categories: t,
            collapsedCategories: n,
            containerWidth: r,
            store: s,
            onSelectItem: a,
            onSearchExpressions: o,
            onScroll: u,
            hasSearchResults: c,
            defaultSearchPlaceholder: h,
            emptySearchPlaceholder: f,
            renderEmptyState: m,
            renderRow: p,
            renderSection: g,
            renderSectionHeader: x,
            renderSectionFooter: S,
            renderInspector: E,
            renderEmptySearchState: y,
            renderCategoryList: A,
            renderHeaderAccessories: C,
            rowHeight: I,
            sectionHeaderHeight: b,
            sectionFooterHeight: v,
            itemNodeWidth: N,
            listPaddingRight: k,
            itemNodeMargin: T,
            listPadding: j,
            gridNavigatorId: _,
            gridNotice: R,
            renderListHeader: O,
            listHeaderHeight: P,
            renderHeader: L,
            renderUpsell: D,
            expressionsListRef: M,
        } = e,
        U = i.useRef(null),
        V = i.useRef(null),
        W = 0 === t.length,
        K = (0, d.RQ)((e) => e.searchQuery),
        H = s.useStore((e) => e.inspectedExpressionPosition),
        z = (0, w.oV)({ gridWrapperRef: U, containerWidth: r, showingEmptyState: W }),
        {
            expressionsGrid: q,
            rowCount: Q,
            rowCountBySection: $,
            columnCounts: Z,
            gutterWidth: X,
        } = (0, w.se)({
            categories: t,
            collapsedCategories: n,
            gridWidth: z,
            listPaddingRight: k,
            itemNodeWidth: N,
            itemNodeMargin: T,
        }),
        {
            getItemProps: Y,
            getRowProps: J,
            gridContainerProps: ee,
            handleGridContainerKeyDown: et,
            isUsingKeyboardNavigation: en,
        } = (0, w.JZ)({
            columnCounts: Z,
            expressionsListRef: M,
            expressionsGrid: q,
            onSelectItem: a,
            store: s,
            gridNavigatorId: _,
        }),
        el = i.useCallback(
            (e, t) =>
                p(
                    q[e],
                    J(e),
                    {
                        isUsingKeyboardNavigation: en.current,
                        gutterWidth: X,
                        rowIndex: e,
                        totalRowCount: Q,
                        sectionIndex: t.sectionIndex,
                    },
                    (t) => Y(e, t),
                    (t) => s.setInspectedExpressionPosition(t, e),
                ),
            [q, Y, J, X, en, p, s, Q],
        ),
        ei = i.useCallback((e) => x?.(t[e], e), [t, x]),
        er = i.useCallback((e) => S?.(t[e], e), [t, S]),
        es = i.useCallback(() => E?.(q?.[H.rowIndex]?.[H.columnIndex]), [q, H.columnIndex, H.rowIndex, E]);
    (i.useEffect(() => {
        o(K);
    }, [o, K]),
        i.useEffect(() => {
            s.setBottomPosition(U.current?.getBoundingClientRect().bottom ?? null);
        }),
        i.useEffect(() => s.resetStoreState, [s.resetStoreState]),
        i.useLayoutEffect(() => {
            V.current?.focus();
        }, []));
    let ea = i.useCallback(() => V.current?.focus(), []),
        eo = O?.({ focusSearchBar: ea }),
        eu = (0, l.jsxs)(l.Fragment, {
            children: [
                (0, l.jsx)(B.A, {
                    ref: V,
                    store: s,
                    hasSendableExpressions: !0,
                    onKeyDown: et,
                    expressionsListRef: M,
                    gridNavigatorId: _,
                    defaultSearchPlaceholder: h,
                    emptySearchPlaceholder: f,
                }),
                C?.(),
            ],
        });
    return (0, l.jsxs)(l.Fragment, {
        children: [
            null != L ? L(eu) : (0, l.jsxs)("div", { className: G.wx, children: [" ", eu, " "] }),
            W && null != m
                ? m(G.p$)
                : (0, l.jsxs)(l.Fragment, {
                      children: [
                          A(M, q),
                          null != R && null == eo && (0, l.jsx)("div", { className: G.Eb, children: R }),
                          (0, l.jsx)("div", {
                              ref: U,
                              className: G.AD,
                              id: _,
                              ...ee,
                              children:
                                  null != z
                                      ? (0, l.jsx)(F, {
                                            categories: t,
                                            ref: M,
                                            store: s,
                                            hasSearchResults: c,
                                            listPadding: j,
                                            renderRow: el,
                                            renderSection: g,
                                            renderSectionHeader: null != x ? ei : void 0,
                                            renderSectionFooter: null != S ? er : void 0,
                                            renderInspector: null != E ? es : void 0,
                                            renderEmptySearchState: y,
                                            rowCount: Q,
                                            rowCountBySection: $,
                                            rowHeight: I,
                                            sectionHeaderHeight: b,
                                            sectionFooterHeight: v,
                                            renderUpsell: D,
                                            listHeader: eo,
                                            listHeaderHeight: P,
                                            onScroll: u,
                                        })
                                      : null,
                          }),
                      ],
                  }),
        ],
    });
}
var H = n(100894),
    z = n(89366),
    q = n(456086),
    Q = n(202639),
    $ = n(414872),
    Z = n(521440),
    X = n(401507),
    Y = n(253932),
    J = n(495867),
    ee = n(287809),
    et = n(977997),
    en = n(147925),
    el = n(129230),
    ei = n(942875),
    er = n(209932),
    es = n(807348),
    ea = n(123741),
    eo = n(147472),
    eu = n(895220),
    ec = n(105415),
    ed = n(258204),
    eh = n(471489),
    ef = n(114028),
    em = n(164636),
    ep = n(554146),
    eg = n(191023),
    ex = n(192308),
    eS = n(28863),
    eE = n(695366),
    ey = n(834730),
    eA = n(789645),
    eC = n(565645),
    eI = n(775602),
    eb = n(826673),
    ev = n(371680),
    eN = n(71393),
    ek = n(532624),
    eT = n(531685),
    ej = n(723702),
    e_ = n(350535),
    eR = n(652215),
    eO = n(146587),
    eP = n(115023);
function ew(e) {
    let { soundboardSound: t, closePicker: i } = e,
        r = (0, d.RQ)((e) => e.searchQuery),
        s = (0, em.bG)([er.A], () => null != t && er.A.isFavoriteSound(t.soundId)),
        a = (0, em.bG)([eN.A], () => eN.A.getGuild(t?.guildId)),
        o = (0, em.bG)([eI.Ay], () => eI.Ay.useReducedMotion, []),
        u = (0, em.bG)([eT.A], () => eT.A.isFocused()),
        c = (0, em.bG)([ek.Ay], () => ek.Ay.getKeybindForAction(eR.hCu.SOUNDBOARD_HOLD));
    if (null != t && r.length > 0)
        return (0, l.jsx)(ev.A, {
            graphicPrimary:
                null != t.emojiId || null != t.emojiName
                    ? (0, l.jsx)(eC.A, { emojiId: t.emojiId, emojiName: t.emojiName, className: eP.Zg })
                    : (0, l.jsx)(eg.ImageIcon, { size: "md", color: "currentColor", className: eP.Zg }),
            graphicSecondary: null != a ? (0, l.jsx)(O.A, { guild: a, shouldAnimate: !o && u }) : null,
            titlePrimary: (0, ei._9)(t),
            titleSecondary: a?.name,
            isFavorite: s,
        });
    function h() {
        (i(),
            (0, ex.mM)(async () => {
                let { default: e } = await Promise.all([n.e(161411), n.e(498640), n.e(454085), n.e(912618)]).then(
                    n.bind(n, 29681),
                );
                return (t) => (0, l.jsx)(e, { ...t });
            }));
    }
    let f = (0, eb.k8)(ep.M.SOUNDBOARD_KEYBIND_TIP),
        m =
            null != c && (0, ej.uF)() && !f
                ? eO.intl.format(eO.t.udMTth, {
                      keybind: (0, e_.dI)(c.shortcut, !0),
                      openSettingsHook: (e, t) => (0, l.jsx)(eS.Anchor, { onClick: h, children: e }, t),
                  })
                : null;
    return null == m
        ? null
        : (0, l.jsxs)("div", {
              className: eP.g,
              children: [
                  (0, l.jsx)(eE.CircleErrorIcon, {
                      size: "custom",
                      width: 20,
                      height: 20,
                      color: "currentColor",
                      className: eP.QW,
                  }),
                  (0, l.jsx)(ey.E, { variant: "body-sm/medium", color: "text-default", className: eP.L5, children: m }),
                  (0, l.jsx)(C.D, {
                      className: eP.b,
                      onClick: function () {
                          return (0, eb.Dr)(ep.M.SOUNDBOARD_KEYBIND_TIP);
                      },
                      children: (0, l.jsx)(eA.XSmallIcon, { size: "xs", color: "currentColor" }),
                  }),
              ],
          });
}
var eL = n(613173),
    eD = n(314836),
    eM = n(734091),
    eU = n(232212),
    eV = n(148866),
    eW = n(980504),
    eF = n(49999),
    eB = n(698279),
    eG = n(682901);
n(270888);
var eK = n(130496),
    eH = n(635799);
function ez(e) {
    let { onSeen: t } = e,
        n = (0, _.A)({ onVisible: t, minTimeVisibleMs: 500 });
    return (0, l.jsx)("div", { ref: n, "aria-hidden": !0 });
}
function eq(e) {
    let {
        categoryInfo: t,
        collapsed: n,
        toggleCollapsed: i,
        isSectionNitroLocked: r,
        showNitroDivider: a,
        showNewBadge: o,
        onNewSoundsSeen: u,
    } = e;
    return (0, l.jsxs)(l.Fragment, {
        children: [
            a && (0, l.jsx)($.A, { className: eH.yH }),
            (0, l.jsxs)("div", {
                className: s()(eH.hd, { [eH.Jb]: r, [eH.VD]: r }),
                children: [
                    (0, l.jsx)(C.D, {
                        className: eH.bV,
                        onClick: i,
                        onKeyDown: (e) => e.stopPropagation(),
                        "aria-expanded": !n,
                        children: (0, l.jsxs)("div", {
                            className: eH.M2,
                            children: [
                                (function () {
                                    switch (t.type) {
                                        case es.Cx.FAVORITES:
                                            return (0, l.jsx)(g.StarIcon, {
                                                size: "xs",
                                                color: "currentColor",
                                                className: eH.nr,
                                            });
                                        case es.Cx.FREQUENTLY_USED:
                                            return (0, l.jsx)(x.ClockIcon, {
                                                size: "xs",
                                                color: "currentColor",
                                                className: eH.nr,
                                            });
                                        case es.Cx.GUILD:
                                            return (0, l.jsx)(O.A, { guild: t.guild, height: 16, width: 16 });
                                        case es.Cx.DEFAULTS:
                                            return (0, l.jsx)(S.ClydeIcon, {
                                                size: "custom",
                                                width: 28,
                                                height: 28,
                                                color: "currentColor",
                                                className: eH.nr,
                                            });
                                        case es.Cx.NITRO_PREMIUM:
                                            return (0, l.jsx)(E.NitroWheelIcon, {
                                                size: "custom",
                                                width: 14,
                                                height: 14,
                                                color: "currentColor",
                                                className: eH.nr,
                                            });
                                        case es.Cx.SEARCH:
                                            return (0, l.jsx)(y.MagnifyingGlassIcon, {
                                                size: "md",
                                                color: "currentColor",
                                                className: eH.nr,
                                            });
                                        case es.Cx.TOP_SOUNDS:
                                            return (0, l.jsx)(A.TrophyIcon, {
                                                size: "xs",
                                                color: "currentColor",
                                                className: eH.nr,
                                            });
                                    }
                                })(),
                                (0, l.jsx)(I.D, {
                                    variant: "body-sm/semibold",
                                    color: "none",
                                    className: eH.Gf,
                                    children: (function () {
                                        switch (t.type) {
                                            case es.Cx.FAVORITES:
                                                return eO.intl.string(eO.t.k8fFjp);
                                            case es.Cx.FREQUENTLY_USED:
                                                return eO.intl.string(eO.t["+cGVV6"]);
                                            case es.Cx.GUILD:
                                                return t.guild.name;
                                            case es.Cx.DEFAULTS:
                                                return eO.intl.string(eO.t.Rtvk9X);
                                            case es.Cx.NITRO_PREMIUM:
                                                return eO.intl.string(eK.default.zzXrvT);
                                            case es.Cx.SEARCH:
                                                return eO.intl.string(eO.t["zkoeq/"]);
                                            case es.Cx.TOP_SOUNDS:
                                                return eO.intl.formatToPlainString(eO.t.GXs41w, {
                                                    guildName: t.guild.name,
                                                });
                                        }
                                    })(),
                                }),
                                t.type === es.Cx.NITRO_PREMIUM &&
                                    (0, l.jsx)("span", {
                                        className: eH.Ad,
                                        children: (0, l.jsx)(b.E, { type: "beta", variant: "primary" }),
                                    }),
                                o &&
                                    (0, l.jsx)("span", {
                                        className: eH.Ad,
                                        children: (0, l.jsx)(b.E, { type: "new", variant: "primary" }),
                                    }),
                                (0, l.jsx)(en.A, {
                                    className: eH.nr,
                                    direction: n ? en.A.Directions.RIGHT : en.A.Directions.DOWN,
                                }),
                            ],
                        }),
                    }),
                    null != u && (0, l.jsx)(ez, { onSeen: u }),
                ],
            }),
        ],
    });
}
function eQ() {
    return (0, l.jsx)(T.A, { message: eO.intl.string(eO.t.bgDdNK) });
}
function e$(e) {
    let { className: t } = e,
        n = (0, p.bG)([er.A], () => er.A.isSoundboardVolumeMuted()) ? v.VoiceXIcon : N.VoiceNormalIcon;
    return (0, l.jsx)(n, { size: "md", color: "currentColor", className: t });
}
function eZ() {
    return -153;
}
function eX(e) {
    let {
            guildId: t,
            channel: r,
            containerWidth: a,
            onClose: o,
            onSelect: h,
            shouldValidateSelectedSound: f = !1,
            suppressPlaySound: g = !1,
            shouldShowLockedSounds: x = !0,
            gridNotice: S,
            soundButtonOverlay: E,
            listPadding: y,
            renderHeader: A,
            defaultSoundsOnly: I = !1,
            allowPremiumEntranceSounds: b = !1,
            inExpressionPicker: v,
            analyticsSource: T,
            opensAtNitroSoundsSection: _ = !1,
            canShowNitroSoundsCarousel: O = !1,
        } = e,
        { analyticsLocations: w } = (0, c.Ay)(u.A.PREMIUM_UPSELL),
        [L, D] = i.useState(null),
        U = (0, R.GV)(),
        V = (0, p.bG)([ee.default], () => ee.default.getCurrentUser()),
        W = !I && (null == h || (b && M.Ay.canUseSoundboardEverywhere(V))),
        { placement: F } = ea.fe.useConfig({ location: eW.K1 }, { autoTrackExposure: W }),
        B = (0, eu.A)(eW.K1),
        G = W && F !== ea.XQ.OFF,
        {
            analyticsLocations: $,
            analyticsLocation: en,
            handleSelectItem: em,
            openPremiumUpsellForSound: ep,
        } = (0, eV.A)({
            channel: r,
            onClose: o,
            onSelect: h,
            shouldValidateSelectedSound: f,
            suppressPlaySound: g,
            shouldShowLockedSounds: x,
            shouldIncludeNitroPremiumSounds: G,
        }),
        eg = (0, M.TW)(V, eG.PremiumTypes.TIER_2),
        ex = (0, p.bG)([et.A], () => et.A.getVoiceState(t, V?.id ?? "")),
        eS = ex?.selfDeaf || ex?.mute || ex?.suppress,
        eE = (0, d.RQ)((e) => e.searchQuery),
        [ey, eA] = (0, eU.Ay)(F, O && G && B.length > 0),
        {
            categories: eC,
            availableSounds: eI,
            soundCounts: eb,
            isFetching: ev,
        } = (0, ec.Ay)(r, { favoritableNitroPremiumSounds: G ? B : eW.pD }, I),
        { sections: eN, searchableSounds: ek } = i.useMemo(
            () =>
                G && 0 !== B.length
                    ? { sections: (0, ec.Er)(eC, B, eg), searchableSounds: [...eI, ...B] }
                    : { sections: eC, searchableSounds: eI },
            [eC, eI, B, G, eg],
        ),
        { isNewSound: eT, markGuildSeen: ej } = (0, ed.A)(),
        e_ = i.useMemo(() => {
            let e = new Map();
            for (let { categoryInfo: t, items: n } of eN) {
                if (t.type !== es.Cx.GUILD) continue;
                let l = n.filter((e) => e.type === es.uq.SOUND && eT(e.sound)).length;
                l > 0 && e.set(t.guild.id, l);
            }
            return e;
        }, [eN, eT]),
        eP = e_.size > 0,
        [eK, ez] = i.useState([]),
        eX = i.useMemo(() => (G ? eK : eK.filter((e) => !(0, ei.LS)(e))), [eK, G]),
        eY = (0, ec.Ip)(eN, eX, eE),
        eJ = (0, d.RQ)((e) => e.isNitroLockedSectionVisible),
        e0 = i.useMemo(() => eY.filter((e) => e.items.length > 0), [eY]),
        e1 = (0, eL.A)(e0),
        [e2, e5] = i.useState(_);
    e2 && !ev && "" === eE && (e5(!1), e1 >= 0 && P.LW.setActiveCategoryIndex(e1));
    let e8 = i.useMemo(
            () => e0.findLastIndex((e) => !!(0, M.Em)(e.categoryInfo) && e.categoryInfo.isNitroLocked),
            [e0],
        ),
        e3 = !eg && x && -1 !== e8,
        e6 = !eg && x && -1 !== e8,
        e4 = Y.b0.useSetting(),
        e7 = i.useMemo(() => new Set(e4), [e4]),
        e9 = null == r,
        te = M.Ay.canUseCustomCallSounds(V),
        tt = i.useCallback(
            (e) => {
                (e7.has(e) ? e7.delete(e) : e7.add(e), Y.b0.updateSetting(Array.from(e7)));
            },
            [e7],
        ),
        tn = i.useRef(null),
        tl = (0, H.A)({ expressionsListRef: tn, store: P.LW, getScrollOffsetForCategory: eZ }),
        ti = i.useCallback(() => {
            let e = eN.filter((e) => {
                    let { items: t } = e;
                    return t.length > 0;
                }),
                t = (0, eL.A)(e);
            if (t < 0) return;
            let n = `${e[t].key}`;
            (e7.has(n) && tt(n), tl(t));
        }, [eN, e7, tt, tl]),
        tr = i.useCallback(() => {
            ((0, eU.$u)(), eA(eF.i.TAKE_ACTION));
        }, [eA]),
        ts = i.useCallback(() => {
            (0, eM.A)({ upsellType: eG.e.SOUND_QUICK_ACCESS_PICKER_SOUND_CLICKED, analyticsLocations: w });
        }, [w]),
        ta = ey
            ? (e) => {
                  let { focusSearchBar: t } = e;
                  return (0, l.jsx)(eh.A, {
                      sounds: B,
                      hasNitro: eg,
                      markAsDismissed: eA,
                      onCheckItOutClick: ti,
                      onGetNitroClick: ts,
                      onDismissFocus: t,
                  });
              }
            : void 0,
        to = i.useCallback(
            (e, n, i, a, o) => {
                let u = e0[i.sectionIndex],
                    c = x && (0, ef.B)(u.categoryInfo, eg, t) && e3;
                return (0, l.jsx)(
                    "ul",
                    {
                        ...n,
                        className: s()(eH.a, { [eH.uL]: c }),
                        children: e.map((e, t) => {
                            let n =
                                e.item.type === es.uq.SOUND
                                    ? `sound-${e.item.sound.soundId}`
                                    : `add-sound-${e.item.guild.id}`;
                            return (0, l.jsx)(
                                eD.A,
                                {
                                    descriptor: e,
                                    soundButtonProps: {
                                        channel: r,
                                        interactive: e9 ? te : !eS,
                                        forceSecondaryActions: !0,
                                        analyticsLocations: (0, eV.M)($, e.category),
                                    },
                                    rowIndex: i.rowIndex,
                                    columnIndex: t,
                                    isUsingKeyboardNavigation: i.isUsingKeyboardNavigation,
                                    suppressPlaySound: g,
                                    getItemProps: a,
                                    onSelectItem: em,
                                    onItemMouseEnter: o,
                                    buttonOverlay: E,
                                    isNitroLocked: c,
                                    showLockForDisabledSound: x,
                                    inExpressionPicker: v,
                                    isNew: eP && e.item.type === es.uq.SOUND && eT(e.item.sound),
                                },
                                n,
                            );
                        }),
                    },
                    `row-${n["aria-rowindex"]}`,
                );
            },
            [e0, x, eg, t, g, em, r, e9, te, eS, $, E, e3, v, eP, eT],
        ),
        tu = i.useCallback(
            (e, t) => {
                if (e <= 0 || !x) return !1;
                let n = e0[e],
                    l = e0[e - 1],
                    i = (0, ef.B)(n.categoryInfo, eg, t),
                    r = (0, ef.B)(l.categoryInfo, eg, t);
                return i && !r;
            },
            [e0, x, eg],
        ),
        tc = i.useCallback(() => {
            null != er.A.getSoundById("3") && ep();
        }, [ep]),
        td = i.useCallback(() => {
            let e = (0, M.Dd)(eG.PremiumTypes.TIER_2);
            return eO.intl.format(eO.t["tw/SSq"], { nitroTierName: e, onClick: tc });
        }, [tc]),
        th = i.useCallback((e) => (tu(e, t) ? 65 : 32), [t, tu]),
        tf = i.useCallback(
            (e) => {
                let t = e === e0.length - 1;
                return e6 && t ? 70 : e3 && e === e8 ? 20 : 0;
            },
            [e0.length, e3, e6, e8],
        ),
        tm = i.useCallback((e, t) => (0, l.jsx)("div", { children: t }, e), []),
        tp = i.useCallback(
            (e, n) => {
                let i = `${e.key}`,
                    r = x && (0, ef.B)(e.categoryInfo, eg, t),
                    s = tu(n, t),
                    a = e7.has(i),
                    { categoryInfo: o } = e,
                    u = o.type === es.Cx.GUILD && e_.has(o.guild.id) ? o.guild.id : null;
                return (0, l.jsx)(
                    eq,
                    {
                        categoryInfo: e.categoryInfo,
                        toggleCollapsed: function () {
                            (el.default.track(eR.HAw.EXPRESSION_PICKER_CATEGORY_COLLAPSE_TOGGLED, {
                                location: { page: eR.liQ.SOUNDBOARD_POPOUT },
                                tab: eB.kx.SOUNDBOARD,
                                guild_id: t ?? null,
                                collapsed: !a,
                                sticker_pack_id: null,
                                num_expressions: e.items.length,
                            }),
                                tt(i));
                        },
                        collapsed: a,
                        isSectionNitroLocked: r && e3,
                        showNitroDivider: s && e3,
                        showNewBadge: eP && null != u,
                        onNewSoundsSeen: null == u || a ? void 0 : () => ej(u),
                    },
                    `header-${i}`,
                );
            },
            [e7, tt, t, tu, x, eg, e3, e_, eP, ej],
        ),
        tg = i.useCallback(
            (e, t) => {
                let n = t === e0.length - 1,
                    i = t === e8;
                return e6 && n
                    ? (0, l.jsx)("div", { className: s()(eH.Lk, { [eH.Ns]: i }) })
                    : e3 && t === e8
                      ? (0, l.jsx)("div", { className: s()(eH.a3, { [eH.Ns]: i }) })
                      : null;
            },
            [e8, e3, e6, e0.length],
        ),
        tx = i.useCallback((e) => ez((0, eo.lG)(e, ek, V, r, $)), [r, V, ek, $]),
        tS = i.useCallback(
            (e) => {
                (0, k.L3)(e, async () => {
                    let { default: e } = await n.e(702894).then(n.bind(n, 507773));
                    return (t) => (0, l.jsx)(e, { sourceAnalyticsLocations: $, ...t });
                });
            },
            [$],
        ),
        tE = i.useCallback(
            () =>
                v
                    ? (0, l.jsx)(q.Gq, {
                          renderPopout: () => (0, l.jsx)(q.qn, {}),
                          tooltipText: eO.intl.string(eO.t["19lt24"]),
                          position: "top",
                          clickableClassName: s()(eH.Jm, eH.Zz),
                          children: (0, l.jsx)(N.VoiceNormalIcon, {
                              size: "md",
                              color: "currentColor",
                              className: eH.By,
                          }),
                      })
                    : (0, l.jsx)(C.D, {
                          tabIndex: 0,
                          className: eH.Jm,
                          onClick: tS,
                          "aria-label": eO.intl.string(eO.t.wQKOBb),
                          children: (0, l.jsx)(e$, { className: eH.By }),
                      }),
            [v, tS],
        ),
        ty = i.useCallback(
            (e, n) =>
                (0, l.jsx)(ef.A, {
                    soundboardListRef: e,
                    soundsGrid: n,
                    categories: eN,
                    shouldUpsellLockedCategories: e3,
                    listPadding: y,
                    guildId: t,
                    inExpressionPicker: v,
                    newSoundCountByGuildId: eP ? e_ : void 0,
                    isNewSound: eT,
                    getSectionHeaderHeight: th,
                    isNitroSoundsCarouselVisible: ey,
                    onNitroSoundsCategoryClick: tr,
                }),
            [eN, y, e3, t, v, eP, e_, eT, th, ey, tr],
        ),
        tA = i.useCallback(() => {
            let e = (0, z.qD)();
            return (0, M.LE)(e, eG.pe.TIER_2) ?? eO.intl.string(eO.t.pj0XBN);
        }, []);
    i.useEffect(() => {
        e6 &&
            eJ &&
            el.default.track(eR.HAw.PREMIUM_UPSELL_VIEWED, {
                type: eG.e.SOUNDBOARD_PICKER_FLOATING_UPSELL,
                location: en,
                location_stack: w,
                sku_id: M.Ay.getSkuIdForPremiumType(eG.PremiumTypes.TIER_2),
                voice_guild_id: J.A.getGuildId() ?? null,
            });
    }, [en, w, e6, eJ]);
    let tC = i.useCallback(
            () =>
                e6
                    ? (0, l.jsx)(Q.d, {
                          showUpsell: eJ,
                          text: td(),
                          button: tA(),
                          buttonAnalyticsObject: { section: eR.JJy.SOUND_PICKER_FLOATING_UPSELL },
                          leadingAction: (0, l.jsx)(Z.l, {
                              size: "sm",
                              className: eH.ij,
                              location: u.A.PREMIUM_WISHLIST_SOUNDBOARD_UPSELL,
                              forceDarkTheme: !0,
                          }),
                      })
                    : null,
            [td, tA, e6, eJ],
        ),
        tI = i.useCallback(
            (e) =>
                e?.item.type === es.uq.SOUND
                    ? (0, l.jsx)(ew, { closePicker: o, soundboardSound: e?.item.sound ?? null })
                    : null,
            [o],
        ),
        tb = (0, p.bG)([J.A], () => J.A.getMediaSessionId());
    return ((0, j.A)({
        type: m.ImpressionTypes.POPOUT,
        name: m.ImpressionNames.SOUNDBOARD_POPOUT,
        properties: {
            source: T,
            guild_id: t,
            media_session_id: tb,
            available_custom_sounds_count: eb.unlockedCustomSoundCount,
            unavailable_custom_sounds_count: eb.lockedCustomSoundCount,
            favorite_sounds_count: eb.favoriteSoundCount,
            type: eW.c4.FULL_PICKER,
        },
    }),
    e2)
        ? null
        : (0, l.jsxs)(l.Fragment, {
              children: [
                  null != L
                      ? (0, l.jsx)(X.A, {
                            title: eO.intl.string(v ? eO.t.rZEEvU : eO.t.jGDYF0),
                            description: eO.intl.string(v ? eO.t.ZPNG5A : eO.t["grL/hg"]),
                            analyticsLocationSection: eR.JJy.SOUNDBOARD_SOUND_PICKER_UPSELL,
                            upsellViewedTrackingData: {
                                type: eG.e.SOUND_PICKER_SOUND_CLICKED,
                                is_external: !0,
                                location: { ...en, object: eR.ZSU.SOUNDBOARD_SOUND },
                                location_stack: w,
                                sku_id: M.Ay.getSkuIdForPremiumType(eG.PremiumTypes.TIER_2),
                                voice_guild_id: J.A.getGuildId(),
                            },
                            onClose: () => D(null),
                            onUpsellClicked: o,
                        })
                      : void 0,
                  (0, l.jsx)(K, {
                      categories: e0,
                      collapsedCategories: e7,
                      containerWidth: a,
                      store: P.LW,
                      onSelectItem: em,
                      onSearchExpressions: tx,
                      hasSearchResults: eX.length > 0,
                      defaultSearchPlaceholder: eO.intl.string(eO.t.sKt3xS),
                      renderRow: to,
                      renderSectionHeader: tp,
                      renderSectionFooter: tg,
                      renderSection: tm,
                      renderCategoryList: ty,
                      renderHeaderAccessories: tE,
                      rowHeight: 48,
                      sectionHeaderHeight: th,
                      sectionFooterHeight: tf,
                      itemNodeWidth: 150,
                      gridNavigatorId: U,
                      renderEmptySearchState: eQ,
                      renderInspector: tI,
                      gridNotice: S,
                      renderListHeader: ta,
                      listHeaderHeight: 153,
                      renderHeader: A,
                      renderUpsell: tC,
                      expressionsListRef: tn,
                  }),
              ],
          });
}
var eY = n(70317);
function eJ(e) {
    let {
            guildId: t,
            channel: n,
            containerWidth: r,
            onClose: m,
            onSelect: p,
            analyticsSource: g,
            suppressPlaySound: x,
            shouldValidateSelectedSound: S,
            shouldShowLockedSounds: E = !0,
            gridNotice: y,
            inExpressionPicker: A,
            soundButtonOverlay: C,
            listPadding: I,
            renderHeader: b,
            defaultSoundsOnly: v,
            allowPremiumEntranceSounds: N = !1,
            showEchoes: k = !1,
            opensAtNitroSoundsSection: T,
            canShowNitroSoundsCarousel: j,
        } = e,
        { fetching: _, maybeFetchData: R } = (0, f.A)(),
        { analyticsLocations: O } = (0, c.Ay)(u.A.SOUNDBOARD_POPOUT),
        P = A ? void 0 : { height: 520 };
    return (
        i.useEffect(() => {
            R();
        }, [R]),
        i.useEffect(() => {
            A || (0, d.Ri)("");
        }, [A]),
        (0, l.jsx)(c.f5, {
            value: O,
            children: (0, l.jsxs)(a.l, {
                style: P,
                className: s()(eY.Nz, { [eY.Bg]: _, [eY.yV]: A }),
                children: [
                    k && null != t && n?.id != null ? (0, l.jsx)(h.A, { guildId: t, channelId: n.id }) : null,
                    _
                        ? (0, l.jsx)(o.y, {})
                        : (0, l.jsx)(eX, {
                              guildId: t,
                              channel: n,
                              onClose: m,
                              onSelect: p,
                              shouldValidateSelectedSound: S,
                              containerWidth: r,
                              suppressPlaySound: x,
                              shouldShowLockedSounds: E,
                              gridNotice: y,
                              soundButtonOverlay: C,
                              listPadding: I,
                              renderHeader: b,
                              defaultSoundsOnly: v,
                              allowPremiumEntranceSounds: N,
                              inExpressionPicker: A,
                              analyticsSource: g,
                              opensAtNitroSoundsSection: T,
                              canShowNitroSoundsCarousel: j,
                          }),
                ],
            }),
        })
    );
}
