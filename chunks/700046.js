n.d(t, { A: () => e0 });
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
    N = n(358618),
    v = n(983851),
    T = n(442433),
    k = n(537652),
    _ = n(139286),
    j = n(520117),
    R = n(915089),
    O = n(724511),
    P = n(850992),
    w = n(887695),
    L = n(435558),
    D = n(962125),
    M = n(927578),
    U = n(240864),
    V = n(212633);
let F = (0, L.throttle)(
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
    W = function (e) {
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
            N = i.useRef(null),
            v = (0, d.RQ)((e) => e.searchQuery),
            T = n.useStore((e) => e.activeCategoryIndex),
            k = i.useMemo(
                () =>
                    t.map((e) =>
                        (0, M.Em)(e.categoryInfo)
                            ? { isNitroLocked: e.categoryInfo.isNitroLocked }
                            : { isNitroLocked: !1 },
                    ),
                [t],
            ),
            _ = (0, w.Fk)({
                activeCategoryIndex: T,
                isScrolling: b,
                listRef: N,
                onActiveCategoryIndexChange: n.setActiveCategoryIndex,
                scrollOffset: 20,
                searchQuery: v,
            }),
            j = i.useCallback(
                (e) => {
                    (_(e),
                        F({
                            listRef: N,
                            searchQuery: v,
                            nitroLockedSectionStates: k,
                            scrollTop: e,
                            sectionHeaderHeight: x,
                            sectionFooterHeight: S,
                        }),
                        C?.(e));
                },
                [_, v, k, x, S, C],
            );
        (i.useEffect(() => {
            null != N.current && j(N.current.getScrollerNode()?.scrollTop ?? 0);
        }, [j, N]),
            (0, w.FV)({ searchQuery: v, activeCategoryIndex: T, listRef: N }),
            i.useImperativeHandle(
                I,
                () => ({
                    scrollTo: function () {
                        for (var e = arguments.length, t = Array(e), n = 0; n < e; n++) t[n] = arguments[n];
                        return N.current?.scrollTo(...t);
                    },
                    scrollToSync: function () {
                        for (var e = arguments.length, t = Array(e), n = 0; n < e; n++) t[n] = arguments[n];
                        return N.current?.scrollToSync(...t);
                    },
                    getRowDescriptors: () => N.current?.getRowDescriptors() ?? [],
                    getSectionDescriptors: () => N.current?.getSectionDescriptors() ?? [],
                    scrollToSectionTop: function () {
                        for (var e = arguments.length, t = Array(e), n = 0; n < e; n++) t[n] = arguments[n];
                        return N.current?.scrollToSectionTop(...t);
                    },
                    scrollRowIntoView: function () {
                        for (var e = arguments.length, t = Array(e), n = 0; n < e; n++) t[n] = arguments[n];
                        return N.current?.scrollRowIntoView(...t);
                    },
                    getScrollerNode: function () {
                        for (var e = arguments.length, t = Array(e), n = 0; n < e; n++) t[n] = arguments[n];
                        return N.current?.getScrollerNode(...t);
                    },
                    scrollIntoViewNode: function () {
                        for (var e = arguments.length, t = Array(e), n = 0; n < e; n++) t[n] = arguments[n];
                        return N.current?.scrollIntoViewNode(...t);
                    },
                    getListDimensions: function () {
                        for (var e = arguments.length, t = Array(e), n = 0; n < e; n++) t[n] = arguments[n];
                        return N.current?.getListDimensions(...t) ?? { height: -1, totalHeight: -1 };
                    },
                }),
                [],
            ));
        let R = null != y ? () => (0, l.jsx)(i.Fragment, { children: y }, "list-header") : void 0;
        return (0, l.jsxs)("div", {
            className: V.i,
            children: [
                v.length > 0 && !r && null != f
                    ? f()
                    : (0, l.jsx)(D.A, {
                          role: "none presentation",
                          listPadding: s,
                          onScroll: j,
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
                          ref: N,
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
            sectionFooterHeight: N,
            itemNodeWidth: v,
            listPaddingRight: T,
            itemNodeMargin: k,
            listPadding: _,
            gridNavigatorId: j,
            gridNotice: R,
            renderListHeader: O,
            listHeaderHeight: P,
            renderHeader: L,
            renderUpsell: D,
            expressionsListRef: M,
        } = e,
        U = i.useRef(null),
        V = i.useRef(null),
        F = 0 === t.length,
        K = (0, d.RQ)((e) => e.searchQuery),
        H = s.useStore((e) => e.inspectedExpressionPosition),
        z = (0, w.oV)({ gridWrapperRef: U, containerWidth: r, showingEmptyState: F }),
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
            listPaddingRight: T,
            itemNodeWidth: v,
            itemNodeMargin: k,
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
            gridNavigatorId: j,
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
                    gridNavigatorId: j,
                    defaultSearchPlaceholder: h,
                    emptySearchPlaceholder: f,
                }),
                C?.(),
            ],
        });
    return (0, l.jsxs)(l.Fragment, {
        children: [
            null != L ? L(eu) : (0, l.jsxs)("div", { className: G.wx, children: [" ", eu, " "] }),
            F && null != m
                ? m(G.p$)
                : (0, l.jsxs)(l.Fragment, {
                      children: [
                          A(M, q),
                          null != R && null == eo && (0, l.jsx)("div", { className: G.Eb, children: R }),
                          (0, l.jsx)("div", {
                              ref: U,
                              className: G.AD,
                              id: j,
                              ...ee,
                              children:
                                  null != z
                                      ? (0, l.jsx)(W, {
                                            categories: t,
                                            ref: M,
                                            store: s,
                                            hasSearchResults: c,
                                            listPadding: _,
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
                                            sectionFooterHeight: N,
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
    eo = n(283498),
    eu = n(147472),
    ec = n(895220),
    ed = n(105415),
    eh = n(258204),
    ef = n(776931),
    em = n(114028),
    ep = n(164636),
    eg = n(554146),
    ex = n(191023),
    eS = n(192308),
    eE = n(28863),
    ey = n(695366),
    eA = n(834730),
    eC = n(789645),
    eI = n(565645),
    eb = n(775602),
    eN = n(826673),
    ev = n(371680),
    eT = n(71393),
    ek = n(532624),
    e_ = n(531685),
    ej = n(723702),
    eR = n(350535),
    eO = n(652215),
    eP = n(146587),
    ew = n(115023);
function eL(e) {
    let { soundboardSound: t, closePicker: i } = e,
        r = (0, d.RQ)((e) => e.searchQuery),
        s = (0, ep.bG)([er.A], () => null != t && er.A.isFavoriteSound(t.soundId)),
        a = (0, ep.bG)([eT.A], () => eT.A.getGuild(t?.guildId)),
        o = (0, ep.bG)([eb.Ay], () => eb.Ay.useReducedMotion, []),
        u = (0, ep.bG)([e_.A], () => e_.A.isFocused()),
        c = (0, ep.bG)([ek.Ay], () => ek.Ay.getKeybindForAction(eO.hCu.SOUNDBOARD_HOLD));
    if (null != t && r.length > 0)
        return (0, l.jsx)(ev.A, {
            graphicPrimary:
                null != t.emojiId || null != t.emojiName
                    ? (0, l.jsx)(eI.A, { emojiId: t.emojiId, emojiName: t.emojiName, className: ew.Zg })
                    : (0, l.jsx)(ex.ImageIcon, { size: "md", color: "currentColor", className: ew.Zg }),
            graphicSecondary: null != a ? (0, l.jsx)(O.A, { guild: a, shouldAnimate: !o && u }) : null,
            titlePrimary: (0, ei._9)(t),
            titleSecondary: a?.name,
            isFavorite: s,
        });
    function h() {
        (i(),
            (0, eS.mM)(async () => {
                let { default: e } = await Promise.all([n.e(161411), n.e(498640), n.e(454085), n.e(912618)]).then(
                    n.bind(n, 29681),
                );
                return (t) => (0, l.jsx)(e, { ...t });
            }));
    }
    let f = (0, eN.k8)(eg.M.SOUNDBOARD_KEYBIND_TIP),
        m =
            null != c && (0, ej.uF)() && !f
                ? eP.intl.format(eP.t.udMTth, {
                      keybind: (0, eR.dI)(c.shortcut, !0),
                      openSettingsHook: (e, t) => (0, l.jsx)(eE.Anchor, { onClick: h, children: e }, t),
                  })
                : null;
    return null == m
        ? null
        : (0, l.jsxs)("div", {
              className: ew.g,
              children: [
                  (0, l.jsx)(ey.CircleErrorIcon, {
                      size: "custom",
                      width: 20,
                      height: 20,
                      color: "currentColor",
                      className: ew.QW,
                  }),
                  (0, l.jsx)(eA.E, { variant: "body-sm/medium", color: "text-default", className: ew.L5, children: m }),
                  (0, l.jsx)(C.D, {
                      className: ew.b,
                      onClick: function () {
                          return (0, eN.Dr)(eg.M.SOUNDBOARD_KEYBIND_TIP);
                      },
                      children: (0, l.jsx)(eC.XSmallIcon, { size: "xs", color: "currentColor" }),
                  }),
              ],
          });
}
var eD = n(613173),
    eM = n(314836),
    eU = n(232212),
    eV = n(148866),
    eF = n(419287),
    eW = n(980504),
    eB = n(49999),
    eG = n(698279),
    eK = n(682901);
n(270888);
var eH = n(130496),
    ez = n(635799);
function eq(e) {
    let { onSeen: t } = e,
        n = (0, j.A)({ onVisible: t, minTimeVisibleMs: 500 });
    return (0, l.jsx)("div", { ref: n, "aria-hidden": !0 });
}
function eQ(e) {
    let {
        categoryInfo: t,
        collapsed: n,
        toggleCollapsed: i,
        isSectionNitroLocked: r,
        showNitroDivider: a,
        showNewBadge: o,
        onSeen: u,
    } = e;
    return (0, l.jsxs)(l.Fragment, {
        children: [
            a && (0, l.jsx)($.A, { className: ez.yH }),
            (0, l.jsxs)("div", {
                className: s()(ez.hd, { [ez.Jb]: r, [ez.VD]: r }),
                children: [
                    (0, l.jsx)(C.D, {
                        className: ez.bV,
                        onClick: i,
                        onKeyDown: (e) => e.stopPropagation(),
                        "aria-expanded": !n,
                        children: (0, l.jsxs)("div", {
                            className: ez.M2,
                            children: [
                                (function () {
                                    switch (t.type) {
                                        case es.Cx.FAVORITES:
                                            return (0, l.jsx)(g.StarIcon, {
                                                size: "xs",
                                                color: "currentColor",
                                                className: ez.nr,
                                            });
                                        case es.Cx.FREQUENTLY_USED:
                                            return (0, l.jsx)(x.ClockIcon, {
                                                size: "xs",
                                                color: "currentColor",
                                                className: ez.nr,
                                            });
                                        case es.Cx.GUILD:
                                            return (0, l.jsx)(O.A, { guild: t.guild, height: 16, width: 16 });
                                        case es.Cx.DEFAULTS:
                                            return (0, l.jsx)(S.ClydeIcon, {
                                                size: "custom",
                                                width: 28,
                                                height: 28,
                                                color: "currentColor",
                                                className: ez.nr,
                                            });
                                        case es.Cx.NITRO_PREMIUM:
                                            return (0, l.jsx)(E.NitroWheelIcon, {
                                                size: "custom",
                                                width: 14,
                                                height: 14,
                                                color: "currentColor",
                                                className: ez.nr,
                                            });
                                        case es.Cx.SEARCH:
                                            return (0, l.jsx)(y.MagnifyingGlassIcon, {
                                                size: "md",
                                                color: "currentColor",
                                                className: ez.nr,
                                            });
                                        case es.Cx.TOP_SOUNDS:
                                            return (0, l.jsx)(A.TrophyIcon, {
                                                size: "xs",
                                                color: "currentColor",
                                                className: ez.nr,
                                            });
                                    }
                                })(),
                                (0, l.jsx)(I.D, {
                                    variant: "body-sm/semibold",
                                    color: "none",
                                    className: ez.Gf,
                                    children: (function () {
                                        switch (t.type) {
                                            case es.Cx.FAVORITES:
                                                return eP.intl.string(eP.t.k8fFjp);
                                            case es.Cx.FREQUENTLY_USED:
                                                return eP.intl.string(eP.t["+cGVV6"]);
                                            case es.Cx.GUILD:
                                                return t.guild.name;
                                            case es.Cx.DEFAULTS:
                                                return eP.intl.string(eP.t.Rtvk9X);
                                            case es.Cx.NITRO_PREMIUM:
                                                return eP.intl.string(eH.default.zzXrvT);
                                            case es.Cx.SEARCH:
                                                return eP.intl.string(eP.t["zkoeq/"]);
                                            case es.Cx.TOP_SOUNDS:
                                                return eP.intl.formatToPlainString(eP.t.GXs41w, {
                                                    guildName: t.guild.name,
                                                });
                                        }
                                    })(),
                                }),
                                t.type === es.Cx.NITRO_PREMIUM &&
                                    (0, l.jsx)("span", {
                                        className: ez.Ad,
                                        children: (0, l.jsx)(b.E, { type: "beta", variant: "primary" }),
                                    }),
                                o &&
                                    (0, l.jsx)("span", {
                                        className: ez.Ad,
                                        children: (0, l.jsx)(b.E, { type: "new", variant: "primary" }),
                                    }),
                                (0, l.jsx)(en.A, {
                                    className: ez.nr,
                                    direction: n ? en.A.Directions.RIGHT : en.A.Directions.DOWN,
                                }),
                            ],
                        }),
                    }),
                    null != u && (0, l.jsx)(eq, { onSeen: u }),
                ],
            }),
        ],
    });
}
function e$() {
    return (0, l.jsx)(k.A, { message: eP.intl.string(eP.t.bgDdNK) });
}
function eZ(e) {
    let { className: t } = e,
        n = (0, p.bG)([er.A], () => er.A.isSoundboardVolumeMuted()) ? N.VoiceXIcon : v.VoiceNormalIcon;
    return (0, l.jsx)(n, { size: "md", color: "currentColor", className: t });
}
function eX() {
    return -153;
}
function eY(e) {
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
            inExpressionPicker: N,
            analyticsSource: k,
            opensAtNitroSoundsSection: j = !1,
            canShowNitroSoundsCarousel: O = !1,
        } = e,
        { analyticsLocations: w } = (0, c.Ay)(u.A.PREMIUM_UPSELL),
        [L, D] = i.useState(null),
        U = (0, R.GV)(),
        V = (0, p.bG)([ee.default], () => ee.default.getCurrentUser()),
        F = !I && (null == h || (b && M.Ay.canUseSoundboardEverywhere(V))),
        { placement: W } = ea.fe.useConfig({ location: eW.K1 }, { autoTrackExposure: F }),
        B = (0, ec.A)(eW.K1),
        G = F && W !== ea.XQ.OFF,
        {
            analyticsLocations: $,
            analyticsLocation: en,
            handleSelectItem: ep,
            openPremiumUpsellForSound: eg,
        } = (0, eV.A)({
            channel: r,
            onClose: o,
            onSelect: h,
            shouldValidateSelectedSound: f,
            suppressPlaySound: g,
            shouldShowLockedSounds: x,
            shouldIncludeNitroPremiumSounds: G,
        }),
        ex = (0, M.TW)(V, eK.PremiumTypes.TIER_2),
        eS = (0, p.bG)([et.A], () => et.A.getVoiceState(t, V?.id ?? "")),
        eE = eS?.selfDeaf || eS?.mute || eS?.suppress,
        ey = (0, d.RQ)((e) => e.searchQuery),
        [eA, eC] = (0, eU.Ay)(W, O && G && B.length > 0),
        {
            categories: eI,
            availableSounds: eb,
            soundCounts: eN,
            isFetching: ev,
        } = (0, ed.Ay)(r, { favoritableNitroPremiumSounds: G ? B : eW.pD }, I),
        { sections: eT, searchableSounds: ek } = i.useMemo(
            () =>
                G && 0 !== B.length
                    ? { sections: (0, ed.Er)(eI, B, ex), searchableSounds: [...eb, ...B] }
                    : { sections: eI, searchableSounds: eb },
            [eI, eb, B, G, ex],
        ),
        { isNewSound: e_, markGuildSeen: ej } = (0, eh.A)(),
        eR = i.useMemo(() => {
            let e = new Map();
            for (let { categoryInfo: t, items: n } of eT) {
                if (t.type !== es.Cx.GUILD) continue;
                let l = n.filter((e) => e.type === es.uq.SOUND && e_(e.sound)).length;
                l > 0 && e.set(t.guild.id, l);
            }
            return e;
        }, [eT, e_]),
        ew = eR.size > 0,
        [eH, eq] = i.useState([]),
        eY = i.useMemo(() => (G ? eH : eH.filter((e) => !(0, ei.LS)(e))), [eH, G]),
        eJ = (0, ed.Ip)(eT, eY, ey),
        e0 = (0, d.RQ)((e) => e.isNitroLockedSectionVisible),
        e1 = i.useMemo(() => eJ.filter((e) => e.items.length > 0), [eJ]),
        e2 = (0, eD.A)(e1),
        [e5, e8] = i.useState(j);
    e5 && !ev && "" === ey && (e8(!1), e2 >= 0 && P.LW.setActiveCategoryIndex(e2));
    let e3 = i.useMemo(
            () => e1.findLastIndex((e) => !!(0, M.Em)(e.categoryInfo) && e.categoryInfo.isNitroLocked),
            [e1],
        ),
        e6 = !ex && x && -1 !== e3,
        e4 = !ex && x && -1 !== e3,
        e7 = Y.b0.useSetting(),
        e9 = i.useMemo(() => new Set(e7), [e7]),
        te = null == r,
        tt = M.Ay.canUseCustomCallSounds(V),
        tn = i.useCallback(
            (e) => {
                (e9.has(e) ? e9.delete(e) : e9.add(e), Y.b0.updateSetting(Array.from(e9)));
            },
            [e9],
        ),
        tl = i.useRef(null),
        ti = (0, eF.A)($),
        tr = (0, H.A)({ expressionsListRef: tl, store: P.LW, getScrollOffsetForCategory: eX }),
        ts = i.useCallback(() => {
            let e = eT.filter((e) => {
                    let { items: t } = e;
                    return t.length > 0;
                }),
                t = (0, eD.A)(e);
            if (t < 0) return;
            let n = `${e[t].key}`;
            (e9.has(n) && tn(n), tr(t));
        }, [eT, e9, tn, tr]),
        ta = i.useCallback(() => {
            ((0, eU.$u)(), eC(eB.i.TAKE_ACTION));
        }, [eC]),
        to = eA
            ? (e) => {
                  let { focusSearchBar: n } = e;
                  return (0, l.jsx)(ef.A, {
                      sounds: B,
                      hasNitro: ex,
                      guildId: t,
                      markAsDismissed: eC,
                      onCheckItOutClick: ts,
                      onDismissFocus: n,
                  });
              }
            : void 0,
        tu = i.useCallback(
            (e, n, i, a, o) => {
                let u = e1[i.sectionIndex],
                    c = x && (0, em.B)(u.categoryInfo, ex, t) && e6;
                return (0, l.jsx)(
                    "ul",
                    {
                        ...n,
                        className: s()(ez.a, { [ez.uL]: c }),
                        children: e.map((e, t) => {
                            let n =
                                e.item.type === es.uq.SOUND
                                    ? `sound-${e.item.sound.soundId}`
                                    : `add-sound-${e.item.guild.id}`;
                            return (0, l.jsx)(
                                eM.A,
                                {
                                    descriptor: e,
                                    soundButtonProps: {
                                        channel: r,
                                        interactive: te ? tt : !eE,
                                        forceSecondaryActions: !0,
                                        analyticsLocations: (0, eV.M)($, e.category),
                                        section: u.categoryInfo.type,
                                    },
                                    rowIndex: i.rowIndex,
                                    columnIndex: t,
                                    isUsingKeyboardNavigation: i.isUsingKeyboardNavigation,
                                    suppressPlaySound: g,
                                    getItemProps: a,
                                    onSelectItem: ep,
                                    onItemMouseEnter: o,
                                    buttonOverlay: E,
                                    isNitroLocked: c,
                                    showLockForDisabledSound: x,
                                    inExpressionPicker: N,
                                    isNew: ew && e.item.type === es.uq.SOUND && e_(e.item.sound),
                                },
                                n,
                            );
                        }),
                    },
                    `row-${n["aria-rowindex"]}`,
                );
            },
            [e1, x, ex, t, g, ep, r, te, tt, eE, $, E, e6, N, ew, e_],
        ),
        tc = i.useCallback(
            (e, t) => {
                if (e <= 0 || !x) return !1;
                let n = e1[e],
                    l = e1[e - 1],
                    i = (0, em.B)(n.categoryInfo, ex, t),
                    r = (0, em.B)(l.categoryInfo, ex, t);
                return i && !r;
            },
            [e1, x, ex],
        ),
        td = i.useCallback(() => {
            null != er.A.getSoundById("3") && eg();
        }, [eg]),
        th = i.useCallback(() => {
            let e = (0, M.Dd)(eK.PremiumTypes.TIER_2);
            return eP.intl.format(eP.t["tw/SSq"], { nitroTierName: e, onClick: td });
        }, [td]),
        tf = i.useCallback((e) => (tc(e, t) ? 65 : 32), [t, tc]),
        tm = i.useCallback(
            (e) => {
                let t = e === e1.length - 1;
                return e4 && t ? 70 : e6 && e === e3 ? 20 : 0;
            },
            [e1.length, e6, e4, e3],
        ),
        tp = i.useCallback((e, t) => (0, l.jsx)("div", { children: t }, e), []),
        tg = i.useCallback(
            (e, n) => {
                let i = `${e.key}`,
                    r = x && (0, em.B)(e.categoryInfo, ex, t),
                    s = tc(n, t),
                    a = e9.has(i),
                    { categoryInfo: o } = e,
                    u = o.type === es.Cx.GUILD && eR.has(o.guild.id) ? o.guild.id : null;
                return (0, l.jsx)(
                    eQ,
                    {
                        categoryInfo: e.categoryInfo,
                        toggleCollapsed: function () {
                            (el.default.track(eO.HAw.EXPRESSION_PICKER_CATEGORY_COLLAPSE_TOGGLED, {
                                location: { page: eO.liQ.SOUNDBOARD_POPOUT },
                                tab: eG.kx.SOUNDBOARD,
                                guild_id: t ?? null,
                                collapsed: !a,
                                sticker_pack_id: null,
                                num_expressions: e.items.length,
                            }),
                                tn(i));
                        },
                        collapsed: a,
                        isSectionNitroLocked: r && e6,
                        showNitroDivider: s && e6,
                        showNewBadge: ew && null != u,
                        onSeen: (function () {
                            if (!a) {
                                if (null != u) return () => ej(u);
                                if (o.type === es.Cx.NITRO_PREMIUM) return () => ti(e.items);
                            }
                        })(),
                    },
                    `header-${i}`,
                );
            },
            [e9, tn, t, tc, x, ex, e6, eR, ew, ej, ti],
        ),
        tx = i.useCallback(
            (e, t) => {
                let n = t === e1.length - 1,
                    i = t === e3;
                return e4 && n
                    ? (0, l.jsx)("div", { className: s()(ez.Lk, { [ez.Ns]: i }) })
                    : e6 && t === e3
                      ? (0, l.jsx)("div", { className: s()(ez.a3, { [ez.Ns]: i }) })
                      : null;
            },
            [e3, e6, e4, e1.length],
        ),
        tS = i.useCallback((e) => eq((0, eu.lG)(e, ek, V, r, $)), [r, V, ek, $]),
        tE = i.useCallback(
            (e) => {
                (0, T.L3)(e, async () => {
                    let { default: e } = await n.e(702894).then(n.bind(n, 507773));
                    return (t) => (0, l.jsx)(e, { sourceAnalyticsLocations: $, ...t });
                });
            },
            [$],
        ),
        ty = i.useCallback(
            () =>
                N
                    ? (0, l.jsx)(q.Gq, {
                          renderPopout: () => (0, l.jsx)(q.qn, {}),
                          tooltipText: eP.intl.string(eP.t["19lt24"]),
                          position: "top",
                          clickableClassName: s()(ez.Jm, ez.Zz),
                          children: (0, l.jsx)(v.VoiceNormalIcon, {
                              size: "md",
                              color: "currentColor",
                              className: ez.By,
                          }),
                      })
                    : (0, l.jsx)(C.D, {
                          tabIndex: 0,
                          className: ez.Jm,
                          onClick: tE,
                          "aria-label": eP.intl.string(eP.t.wQKOBb),
                          children: (0, l.jsx)(eZ, { className: ez.By }),
                      }),
            [N, tE],
        ),
        tA = i.useCallback(
            (e, n) =>
                (0, l.jsx)(em.A, {
                    soundboardListRef: e,
                    soundsGrid: n,
                    categories: eT,
                    shouldUpsellLockedCategories: e6,
                    listPadding: y,
                    guildId: t,
                    inExpressionPicker: N,
                    newSoundCountByGuildId: ew ? eR : void 0,
                    isNewSound: e_,
                    getSectionHeaderHeight: tf,
                    isNitroSoundsCarouselVisible: eA,
                    onNitroSoundsCategoryClick: ta,
                }),
            [eT, y, e6, t, N, ew, eR, e_, tf, eA, ta],
        ),
        tC = i.useCallback(() => {
            let e = (0, z.qD)();
            return (0, M.LE)(e, eK.pe.TIER_2) ?? eP.intl.string(eP.t.pj0XBN);
        }, []);
    i.useEffect(() => {
        e4 &&
            e0 &&
            el.default.track(eO.HAw.PREMIUM_UPSELL_VIEWED, {
                type: eK.e.SOUNDBOARD_PICKER_FLOATING_UPSELL,
                location: en,
                location_stack: w,
                sku_id: M.Ay.getSkuIdForPremiumType(eK.PremiumTypes.TIER_2),
                voice_guild_id: J.A.getGuildId() ?? null,
            });
    }, [en, w, e4, e0]);
    let tI = i.useCallback(
            () =>
                e4
                    ? (0, l.jsx)(Q.d, {
                          showUpsell: e0,
                          text: th(),
                          button: tC(),
                          buttonAnalyticsObject: { section: eO.JJy.SOUND_PICKER_FLOATING_UPSELL },
                          leadingAction: (0, l.jsx)(Z.l, {
                              size: "sm",
                              className: ez.ij,
                              location: u.A.PREMIUM_WISHLIST_SOUNDBOARD_UPSELL,
                              forceDarkTheme: !0,
                          }),
                      })
                    : null,
            [th, tC, e4, e0],
        ),
        tb = i.useCallback(
            (e) =>
                e?.item.type === es.uq.SOUND
                    ? (0, l.jsx)(eL, { closePicker: o, soundboardSound: e?.item.sound ?? null })
                    : null,
            [o],
        ),
        tN = (0, p.bG)([J.A], () => J.A.getMediaSessionId()),
        tv = i.useMemo(() => (0, eo.A)(eT), [eT]);
    return ((0, _.A)({
        type: m.ImpressionTypes.POPOUT,
        name: m.ImpressionNames.SOUNDBOARD_POPOUT,
        properties: {
            source: k,
            guild_id: t,
            media_session_id: tN,
            available_custom_sounds_count: eN.unlockedCustomSoundCount,
            unavailable_custom_sounds_count: eN.lockedCustomSoundCount,
            favorite_sounds_count: eN.favoriteSoundCount,
            type: eW.c4.FULL_PICKER,
            premium_default_sounds_shown: tv,
        },
    }),
    e5)
        ? null
        : (0, l.jsxs)(l.Fragment, {
              children: [
                  null != L
                      ? (0, l.jsx)(X.A, {
                            title: eP.intl.string(N ? eP.t.rZEEvU : eP.t.jGDYF0),
                            description: eP.intl.string(N ? eP.t.ZPNG5A : eP.t["grL/hg"]),
                            analyticsLocationSection: eO.JJy.SOUNDBOARD_SOUND_PICKER_UPSELL,
                            upsellViewedTrackingData: {
                                type: eK.e.SOUND_PICKER_SOUND_CLICKED,
                                is_external: !0,
                                location: { ...en, object: eO.ZSU.SOUNDBOARD_SOUND },
                                location_stack: w,
                                sku_id: M.Ay.getSkuIdForPremiumType(eK.PremiumTypes.TIER_2),
                                voice_guild_id: J.A.getGuildId(),
                            },
                            onClose: () => D(null),
                            onUpsellClicked: o,
                        })
                      : void 0,
                  (0, l.jsx)(K, {
                      categories: e1,
                      collapsedCategories: e9,
                      containerWidth: a,
                      store: P.LW,
                      onSelectItem: ep,
                      onSearchExpressions: tS,
                      hasSearchResults: eY.length > 0,
                      defaultSearchPlaceholder: eP.intl.string(eP.t.sKt3xS),
                      renderRow: tu,
                      renderSectionHeader: tg,
                      renderSectionFooter: tx,
                      renderSection: tp,
                      renderCategoryList: tA,
                      renderHeaderAccessories: ty,
                      rowHeight: 48,
                      sectionHeaderHeight: tf,
                      sectionFooterHeight: tm,
                      itemNodeWidth: 150,
                      gridNavigatorId: U,
                      renderEmptySearchState: e$,
                      renderInspector: tb,
                      gridNotice: S,
                      renderListHeader: to,
                      listHeaderHeight: 153,
                      renderHeader: A,
                      renderUpsell: tI,
                      expressionsListRef: tl,
                  }),
              ],
          });
}
var eJ = n(70317);
function e0(e) {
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
            defaultSoundsOnly: N,
            allowPremiumEntranceSounds: v = !1,
            showEchoes: T = !1,
            opensAtNitroSoundsSection: k,
            canShowNitroSoundsCarousel: _,
            entryAnalyticsLocation: j,
        } = e,
        { fetching: R, maybeFetchData: O } = (0, f.A)(),
        { analyticsLocations: P } = (0, c.Ay)(null != j ? [j, u.A.SOUNDBOARD_POPOUT] : u.A.SOUNDBOARD_POPOUT),
        w = A ? void 0 : { height: 520 };
    return (
        i.useEffect(() => {
            O();
        }, [O]),
        i.useEffect(() => {
            A || (0, d.Ri)("");
        }, [A]),
        (0, l.jsx)(c.f5, {
            value: P,
            children: (0, l.jsxs)(a.l, {
                style: w,
                className: s()(eJ.Nz, { [eJ.Bg]: R, [eJ.yV]: A }),
                children: [
                    T && null != t && n?.id != null ? (0, l.jsx)(h.A, { guildId: t, channelId: n.id }) : null,
                    R
                        ? (0, l.jsx)(o.y, {})
                        : (0, l.jsx)(eY, {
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
                              defaultSoundsOnly: N,
                              allowPremiumEntranceSounds: v,
                              inExpressionPicker: A,
                              analyticsSource: g,
                              opensAtNitroSoundsSection: k,
                              canShowNitroSoundsCarousel: _,
                          }),
                ],
            }),
        })
    );
}
