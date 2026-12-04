n.d(t, { A: () => tj });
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
    m = n(164636),
    f = n(594061),
    p = n(796774),
    g = n(209932);
n(30146);
var x = n(613412),
    S = n(855986),
    E = n(27232),
    y = n(406810),
    C = n(111159),
    A = n(403581),
    I = n(7689),
    b = n(369606),
    v = n(939249),
    N = n(534514),
    T = n(805251),
    k = n(358618),
    j = n(983851),
    _ = n(442433),
    R = n(537652),
    w = n(139286),
    O = n(520117),
    P = n(915089),
    M = n(724511),
    L = n(850992),
    D = n(887695),
    U = n(435558),
    V = n(962125),
    W = n(463057),
    F = n(240864),
    B = n(212633);
let G = (0, U.throttle)(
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
            let a = (0, F.s)({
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
    K = function (e) {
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
                renderEmptySearchState: m,
                rowCount: f,
                rowCountBySection: p,
                rowHeight: g,
                sectionHeaderHeight: x,
                sectionFooterHeight: S,
                renderUpsell: E,
                onScroll: y,
                ref: C,
            } = e,
            A = i.useRef(!1),
            I = i.useRef(null),
            b = (0, d.RQ)((e) => e.searchQuery),
            v = n.useStore((e) => e.activeCategoryIndex),
            N = i.useMemo(
                () =>
                    t.map((e) =>
                        (0, W.Em)(e.categoryInfo)
                            ? { isNitroLocked: e.categoryInfo.isNitroLocked }
                            : { isNitroLocked: !1 },
                    ),
                [t],
            ),
            T = (0, D.Fk)({
                activeCategoryIndex: v,
                isScrolling: A,
                listRef: I,
                onActiveCategoryIndexChange: n.setActiveCategoryIndex,
                scrollOffset: 20,
                searchQuery: b,
            }),
            k = i.useCallback(
                (e) => {
                    (T(e),
                        G({
                            listRef: I,
                            searchQuery: b,
                            nitroLockedSectionStates: N,
                            scrollTop: e,
                            sectionHeaderHeight: x,
                            sectionFooterHeight: S,
                        }),
                        y?.(e));
                },
                [T, b, N, x, S, y],
            );
        return (
            i.useEffect(() => {
                null != I.current && k(I.current.getScrollerNode()?.scrollTop ?? 0);
            }, [k, I]),
            (0, D.FV)({ searchQuery: b, activeCategoryIndex: v, listRef: I }),
            i.useImperativeHandle(
                C,
                () => ({
                    scrollTo: function () {
                        for (var e = arguments.length, t = Array(e), n = 0; n < e; n++) t[n] = arguments[n];
                        return I.current?.scrollTo(...t);
                    },
                    scrollToSync: function () {
                        for (var e = arguments.length, t = Array(e), n = 0; n < e; n++) t[n] = arguments[n];
                        return I.current?.scrollToSync(...t);
                    },
                    getRowDescriptors: () => I.current?.getRowDescriptors() ?? [],
                    getSectionDescriptors: () => I.current?.getSectionDescriptors() ?? [],
                    scrollToSectionTop: function () {
                        for (var e = arguments.length, t = Array(e), n = 0; n < e; n++) t[n] = arguments[n];
                        return I.current?.scrollToSectionTop(...t);
                    },
                    scrollRowIntoView: function () {
                        for (var e = arguments.length, t = Array(e), n = 0; n < e; n++) t[n] = arguments[n];
                        return I.current?.scrollRowIntoView(...t);
                    },
                    getScrollerNode: function () {
                        for (var e = arguments.length, t = Array(e), n = 0; n < e; n++) t[n] = arguments[n];
                        return I.current?.getScrollerNode(...t);
                    },
                    scrollIntoViewNode: function () {
                        for (var e = arguments.length, t = Array(e), n = 0; n < e; n++) t[n] = arguments[n];
                        return I.current?.scrollIntoViewNode(...t);
                    },
                    getListDimensions: function () {
                        for (var e = arguments.length, t = Array(e), n = 0; n < e; n++) t[n] = arguments[n];
                        return I.current?.getListDimensions(...t) ?? { height: -1, totalHeight: -1 };
                    },
                }),
                [],
            ),
            (0, l.jsxs)("div", {
                className: B.i,
                children: [
                    b.length > 0 && !r && null != m
                        ? m()
                        : (0, l.jsx)(V.A, {
                              role: "none presentation",
                              listPadding: s,
                              onScroll: k,
                              renderRow: a,
                              renderSection: o,
                              renderSectionHeader: u,
                              renderSectionFooter: c,
                              rowCount: f,
                              rowCountBySection: p,
                              rowHeight: g,
                              sectionHeaderHeight: x,
                              sectionFooterHeight: S,
                              stickyHeaders: !0,
                              ref: I,
                          }),
                    E?.(),
                    h?.(),
                ],
            })
        );
    };
var H = n(462180),
    z = n(602034),
    q = n(683438),
    Q = n(642232);
let $ = function (e) {
    let {
            store: t,
            hasSendableExpressions: n,
            onKeyDown: r,
            gridNavigatorId: s,
            expressionsListRef: a,
            defaultSearchPlaceholder: o,
            emptySearchPlaceholder: u,
            ref: c,
        } = e,
        h = i.useRef(null),
        [m, f] = (0, d.RQ)((e) => [e.searchQuery, e.isSearchSuggestion], H.x),
        p = t.useStore((e) => e.searchPlaceholder),
        [g, x] = t.useStore((e) => [e.inspectedExpressionPosition, e.hasInteracted], H.x),
        S = i.useCallback(
            (e) => {
                (t.setActiveCategoryIndex("" === e ? 0 : -1),
                    t.setInspectedExpressionPosition(0, 0),
                    t.setSearchPlaceholder(null),
                    (0, d.Ri)(e),
                    a.current?.scrollTo(0));
            },
            [a, t],
        ),
        E = i.useCallback(() => {
            S("");
        }, [S]);
    return (
        i.useImperativeHandle(c, () => ({ focus: () => h.current?.focus() })),
        i.useLayoutEffect(() => {
            f && h.current?.focus();
        }, [f]),
        (0, l.jsx)("div", {
            className: Q.i,
            children: (0, l.jsx)(q.I, {
                autoFocus: n,
                disabled: !n,
                query: m,
                ref: h,
                placeholder: null != p ? p : n || null == u ? o : u,
                onClear: E,
                onKeyDown: r,
                onChange: S,
                inputProps: {
                    "aria-haspopup": "grid",
                    "aria-controls": s,
                    "aria-expanded": !0,
                    ...(x ? { "aria-activedescendant": (0, z.Aq)(s, g.columnIndex, g.rowIndex) } : void 0),
                },
            }),
        })
    );
};
var Z = n(904289);
function Y(e) {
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
            emptySearchPlaceholder: m,
            renderEmptyState: f,
            renderRow: p,
            renderSection: g,
            renderSectionHeader: x,
            renderSectionFooter: S,
            renderInspector: E,
            renderEmptySearchState: y,
            renderCategoryList: C,
            renderHeaderAccessories: A,
            rowHeight: I,
            sectionHeaderHeight: b,
            sectionFooterHeight: v,
            itemNodeWidth: N,
            listPaddingRight: T,
            itemNodeMargin: k,
            listPadding: j,
            gridNavigatorId: _,
            gridNotice: R,
            renderHeader: w,
            renderUpsell: O,
        } = e,
        P = i.useRef(null),
        M = i.useRef(null),
        L = i.useRef(null),
        U = 0 === t.length,
        V = (0, d.RQ)((e) => e.searchQuery),
        W = s.useStore((e) => e.inspectedExpressionPosition),
        F = (0, D.oV)({ gridWrapperRef: P, containerWidth: r, showingEmptyState: U }),
        {
            expressionsGrid: B,
            rowCount: G,
            rowCountBySection: H,
            columnCounts: z,
            gutterWidth: q,
        } = (0, D.se)({
            categories: t,
            collapsedCategories: n,
            gridWidth: F,
            listPaddingRight: T,
            itemNodeWidth: N,
            itemNodeMargin: k,
        }),
        {
            getItemProps: Q,
            getRowProps: Y,
            gridContainerProps: X,
            handleGridContainerKeyDown: J,
            isUsingKeyboardNavigation: ee,
        } = (0, D.JZ)({
            columnCounts: z,
            expressionsListRef: M,
            expressionsGrid: B,
            onSelectItem: a,
            store: s,
            gridNavigatorId: _,
        }),
        et = i.useCallback(
            (e, t) =>
                p(
                    B[e],
                    Y(e),
                    {
                        isUsingKeyboardNavigation: ee.current,
                        gutterWidth: q,
                        rowIndex: e,
                        totalRowCount: G,
                        sectionIndex: t.sectionIndex,
                    },
                    (t) => Q(e, t),
                    (t) => s.setInspectedExpressionPosition(t, e),
                ),
            [B, Q, Y, q, ee, p, s, G],
        ),
        en = i.useCallback((e) => x?.(t[e], e), [t, x]),
        el = i.useCallback((e) => S?.(t[e], e), [t, S]),
        ei = i.useCallback(() => E?.(B?.[W.rowIndex]?.[W.columnIndex]), [B, W.columnIndex, W.rowIndex, E]);
    (i.useEffect(() => {
        o(V);
    }, [o, V]),
        i.useEffect(() => {
            s.setBottomPosition(P.current?.getBoundingClientRect().bottom ?? null);
        }),
        i.useEffect(() => s.resetStoreState, [s.resetStoreState]),
        i.useLayoutEffect(() => {
            L.current?.focus();
        }, []));
    let er = (0, l.jsxs)(l.Fragment, {
        children: [
            (0, l.jsx)($, {
                ref: L,
                store: s,
                hasSendableExpressions: !0,
                onKeyDown: J,
                expressionsListRef: M,
                gridNavigatorId: _,
                defaultSearchPlaceholder: h,
                emptySearchPlaceholder: m,
            }),
            A?.(),
        ],
    });
    return (0, l.jsxs)(l.Fragment, {
        children: [
            null != w ? w(er) : (0, l.jsxs)("div", { className: Z.wx, children: [" ", er, " "] }),
            U && null != f
                ? f(Z.p$)
                : (0, l.jsxs)(l.Fragment, {
                      children: [
                          C(M, B),
                          null != R && (0, l.jsx)("div", { className: Z.Eb, children: R }),
                          (0, l.jsx)("div", {
                              ref: P,
                              className: Z.AD,
                              id: _,
                              ...X,
                              children:
                                  null != F
                                      ? (0, l.jsx)(K, {
                                            categories: t,
                                            ref: M,
                                            store: s,
                                            hasSearchResults: c,
                                            listPadding: j,
                                            renderRow: et,
                                            renderSection: g,
                                            renderSectionHeader: null != x ? en : void 0,
                                            renderSectionFooter: null != S ? el : void 0,
                                            renderInspector: null != E ? ei : void 0,
                                            renderEmptySearchState: y,
                                            rowCount: G,
                                            rowCountBySection: H,
                                            rowHeight: I,
                                            sectionHeaderHeight: b,
                                            sectionFooterHeight: v,
                                            renderUpsell: O,
                                            onScroll: u,
                                        })
                                      : null,
                          }),
                      ],
                  }),
        ],
    });
}
var X = n(89366),
    J = n(456086),
    ee = n(202639),
    et = n(414872),
    en = n(521440),
    el = n(401507),
    ei = n(253932),
    er = n(495867),
    es = n(977997),
    ea = n(147925),
    eo = n(129230),
    eu = n(942875),
    ec = n(807348);
let ed = (0, n(945810).mj)({
    name: "2026-11-nitro-default-sounds",
    kind: "user",
    defaultConfig: { placement: "off" },
    variations: {
        0: { placement: "off" },
        1: { placement: "action_bar" },
        2: { placement: "picker_carousel" },
        3: { placement: "quick_access_takeover" },
    },
});
var eh = n(147472),
    em = n(980504);
n(321073);
var ef = n(964486),
    ep = n(931991),
    eg = n(734057),
    ex = n(71393),
    eS = n(576705),
    eE = n(309010),
    ey = n(287809),
    eC = n(473145),
    eA = n(620632),
    eI = n(73153),
    eb = n(463347),
    ev = n(125831),
    eN = n(652215),
    eT = n(805143),
    ek = n(194567),
    ej = n(682901);
function e_(e, t) {
    return (null != t && (e = t(e)), e.map((e, t) => ({ type: ec.uq.SOUND, sound: e, index: t })));
}
function eR(e) {
    let {
            sections: t,
            guildIds: n,
            allSounds: l,
            potentialSoundIdsForSection: i,
            sectionType: r,
            sortSoundsFn: s,
            additionalSounds: a = em.pD,
        } = e,
        o = {};
    for (let e of [...[...n, "0"].map((e) => l.get(e) ?? []), a])
        for (let t of e) null != i.find((e) => e === t.soundId) && (o[t.soundId] = t);
    let u = [];
    for (let e of i) {
        let t = o[e];
        null != t && u.push(t);
    }
    let c = e_(u, s);
    c.length > 0 && t.push({ key: r, categoryInfo: { type: r }, items: c });
}
function ew(e, t) {
    let n = t.get("0") ?? em.pD;
    e.push({ key: ec.Cx.DEFAULTS, categoryInfo: { type: ec.Cx.DEFAULTS }, items: e_(n, ek.U9) });
}
function eO(e, t) {
    return e.find((e) => {
        let { categoryInfo: n } = e;
        return n.type === t;
    });
}
var eP = n(258204),
    eM = n(837381),
    eL = n(315629),
    eD = n(866665),
    eU = n(521588),
    eV = n(713517),
    eW = n(318845),
    eF = n(407698),
    eB = n(941971),
    eG = n(698279),
    eK = n(792996),
    eH = n(130496),
    ez = n(120052);
let eq = [8, 8, 8, 8],
    eQ = "soundboard_guild_",
    { itemIdForIndex: e$ } = (0, eW.J)(eQ);
function eZ(e) {
    let { children: t, className: n, isSelected: r, listItemProps: s, onClick: a, ref: o, onFocus: u, ...c } = e,
        d = i.useRef(null),
        { isHoveringOrFocusing: h } = (0, eV.A)(d),
        m = i.useCallback(
            (e) => {
                ((d.current = e), "function" == typeof o ? o(e) : null != o && (o.current = e));
            },
            [o],
        );
    return (0, l.jsxs)(v.D, {
        innerRef: m,
        ...s,
        ...c,
        onFocus: (e) => {
            (s.onFocus(), u?.(e));
        },
        className: n,
        onClick: a,
        children: [
            (0, l.jsx)("div", {
                className: ez.a$,
                children: (0, l.jsx)(eB.A, { hovered: h, selected: r, size: "small" }),
            }),
            t,
        ],
    });
}
function eY(e) {
    let { icon: t, isSelected: n, onClick: i, listItemProps: r, hasExpressiveGradient: a = !1 } = e;
    return (0, l.jsxs)(eZ, {
        className: s()(ez.Yl, { [ez.wH]: n, [ez.ks]: a }),
        isSelected: n,
        listItemProps: r,
        onClick: i,
        children: [
            (0, l.jsx)(eL.h, { color: "nitro-pink", className: ez.cN, hidden: !a, "aria-hidden": !0 }),
            (0, l.jsx)(t, { className: ez.xi, color: "currentColor" }),
        ],
    });
}
function eX(e, t, n, i, r, s) {
    switch (e.categoryInfo.type) {
        case ec.Cx.FAVORITES:
            return (0, l.jsx)(eY, { icon: E.StarIcon, onClick: t, isSelected: n, listItemProps: i }, e.key);
        case ec.Cx.FREQUENTLY_USED:
            return (0, l.jsx)(eY, { icon: y.ClockIcon, onClick: t, isSelected: n, listItemProps: i }, e.key);
        case ec.Cx.GUILD:
            return (0, l.jsxs)(
                eZ,
                {
                    className: ez.L1,
                    isSelected: n,
                    listItemProps: i,
                    onClick: t,
                    children: [
                        (0, l.jsx)(M.A, { guild: e.categoryInfo.guild, isSelected: n, isLocked: r }),
                        s && (0, l.jsx)(eU.a, { bottom: -2, right: -2, showBlurpleTreatment: !0 }),
                    ],
                },
                e.key,
            );
        case ec.Cx.DEFAULTS:
            return (0, l.jsx)(eY, { icon: C.ClydeIcon, onClick: t, isSelected: n, listItemProps: i }, e.key);
        case ec.Cx.NITRO_PREMIUM:
            return (0, l.jsx)(eY, { icon: A.NitroWheelIcon, onClick: t, isSelected: n, listItemProps: i }, e.key);
        case ec.Cx.TOP_SOUNDS:
            return (0, l.jsx)(eY, { icon: b.TrophyIcon, onClick: t, isSelected: n, listItemProps: i }, e.key);
        default:
            return null;
    }
}
function eJ(e) {
    let { category: t, categoryIndex: n, onClick: i, isSelected: r, isNitroLocked: s, newSoundCount: a } = e,
        o = (0, eM.rm)(e$(n));
    return t.categoryInfo.type === ec.Cx.GUILD
        ? (0, l.jsx)(eF.Q, {
              guild: t.categoryInfo.guild,
              subtitle: a > 0 ? eK.intl.formatToPlainString(eK.t.uXsbSw, { count: a }) : void 0,
              children: eX(t, i, r, o, s, a > 0),
          })
        : (0, l.jsx)(eD.m, {
              text: (function (e) {
                  switch (e.categoryInfo.type) {
                      case ec.Cx.FAVORITES:
                          return eK.intl.string(eK.t.k8fFjp);
                      case ec.Cx.FREQUENTLY_USED:
                          return eK.intl.string(eK.t["+cGVV6"]);
                      case ec.Cx.GUILD:
                          return e.categoryInfo.guild.name;
                      case ec.Cx.DEFAULTS:
                          return eK.intl.string(eK.t.Rtvk9X);
                      case ec.Cx.NITRO_PREMIUM:
                          return eK.intl.string(eH.default.Nws1CD);
                      case ec.Cx.TOP_SOUNDS:
                          return eK.intl.formatToPlainString(eK.t.GXs41w, { guildName: e.categoryInfo.guild.name });
                  }
              })(t),
              position: "right",
              align: "center",
              children: eX(t, i, r, o, s, !1),
          });
}
function e0(e) {
    let {
            soundboardListRef: t,
            soundsGrid: n,
            categories: r,
            shouldUpsellLockedCategories: a,
            listPadding: o = eq,
            guildId: u,
            inExpressionPicker: c,
            newSoundCountByGuildId: d,
            isNewSound: h,
            getSectionHeaderHeight: m,
        } = e,
        f = i.useRef(null),
        p = (0, S.bG)([ey.default], () => ey.default.getCurrentUser()),
        g = (0, W.TW)(p, ej.PremiumTypes.TIER_2),
        x = i.useCallback(
            (e) =>
                (function (e) {
                    let {
                            categoryIndex: t,
                            categories: n,
                            soundsGrid: l,
                            list: i,
                            hasNewSounds: r,
                            isNewSound: s,
                            getSectionHeaderHeight: a,
                        } = e,
                        { categoryInfo: o } = n[t] ?? {};
                    if (o?.type !== ec.Cx.GUILD || !r(o.guild.id)) return 0;
                    let u = o.guild.id,
                        c = l.findIndex((e) =>
                            e.some((e) => {
                                let { item: t, category: n } = e;
                                return (
                                    n === ec.Cx.GUILD && t.type === ec.uq.SOUND && t.sound.guildId === u && s(t.sound)
                                );
                            }),
                        );
                    if (-1 === c || null == i) return 0;
                    let d = l[c][0].gridSectionIndex,
                        h = c - 3,
                        m = l[h]?.[0]?.gridSectionIndex === d,
                        f = i.getRowDescriptors(),
                        p = f[c],
                        g = m ? f[h] : null,
                        x = i.getSectionDescriptors()[d];
                    if (null == p || null == x) return 0;
                    let S = 0 === d ? 0 : x.offset.top,
                        E = p.offset.bottom - x.offset.top <= i.getListDimensions().height;
                    return null == g || E ? 0 : (g.offset.top + g.offset.bottom) / 2 - a(d) - S;
                })({
                    categoryIndex: e,
                    categories: r,
                    soundsGrid: n,
                    list: t.current,
                    hasNewSounds: (e) => d?.has(e) === !0,
                    isNewSound: h,
                    getSectionHeaderHeight: m,
                }),
            [r, d, n, h, t, m],
        ),
        E = i.useCallback(
            (e, t, n, i) => {
                let r = a && e1(e.categoryInfo, g, u);
                return (0, l.jsx)(eJ, {
                    category: e,
                    categoryIndex: t,
                    onClick: function () {
                        (eo.default.track(eN.HAw.EXPRESSION_PICKER_CATEGORY_SELECTED, {
                            location: { page: eN.liQ.SOUNDBOARD_POPOUT },
                            guild_id: u ?? null,
                            num_expressions: e.items.length,
                            tab: eG.kx.SOUNDBOARD,
                            sticker_pack_id: null,
                            pack_id: null,
                        }),
                            n());
                    },
                    isSelected: i,
                    isNitroLocked: r,
                    newSoundCount: e.categoryInfo.type === ec.Cx.GUILD ? (d?.get(e.categoryInfo.guild.id) ?? 0) : 0,
                });
            },
            [u, a, g, d],
        );
    return (0, l.jsx)(eW.A, {
        className: s()(c ? ez.HZ : ez.jv),
        categoryListRef: f,
        expressionsListRef: t,
        store: L.LW,
        categories: r,
        listPadding: o,
        renderCategoryListItem: E,
        getScrollOffsetForCategory: x,
        rowCount: r.length,
        categoryHeight: 40,
        navId: "soundboard-picker-categories",
        itemIdPrefix: eQ,
    });
}
function e1(e, t, n) {
    return e.type === ec.Cx.NITRO_PREMIUM
        ? e.isNitroLocked
        : (null == n && e.type === ec.Cx.GUILD && !t) || (e.type === ec.Cx.GUILD && e.guild.id !== n && !t);
}
var e2 = n(554146),
    e5 = n(191023),
    e3 = n(192308),
    e6 = n(28863),
    e8 = n(695366),
    e7 = n(834730),
    e4 = n(789645),
    e9 = n(565645),
    te = n(775602),
    tt = n(826673),
    tn = n(371680),
    tl = n(532624),
    ti = n(531685),
    tr = n(723702),
    ts = n(350535),
    ta = n(115023);
function to(e) {
    let { soundboardSound: t, closePicker: i } = e,
        r = (0, d.RQ)((e) => e.searchQuery),
        s = (0, m.bG)([g.A], () => null != t && g.A.isFavoriteSound(t.soundId)),
        a = (0, m.bG)([ex.A], () => ex.A.getGuild(t?.guildId)),
        o = (0, m.bG)([te.Ay], () => te.Ay.useReducedMotion, []),
        u = (0, m.bG)([ti.A], () => ti.A.isFocused()),
        c = (0, m.bG)([tl.Ay], () => tl.Ay.getKeybindForAction(eN.hCu.SOUNDBOARD_HOLD));
    if (null != t && r.length > 0)
        return (0, l.jsx)(tn.A, {
            graphicPrimary:
                null != t.emojiId || null != t.emojiName
                    ? (0, l.jsx)(e9.A, { emojiId: t.emojiId, emojiName: t.emojiName, className: ta.Zg })
                    : (0, l.jsx)(e5.ImageIcon, { size: "md", color: "currentColor", className: ta.Zg }),
            graphicSecondary: null != a ? (0, l.jsx)(M.A, { guild: a, shouldAnimate: !o && u }) : null,
            titlePrimary: (0, eu._9)(t),
            titleSecondary: a?.name,
            isFavorite: s,
        });
    function h() {
        (i(),
            (0, e3.mM)(async () => {
                let { default: e } = await Promise.all([n.e(161411), n.e(498640), n.e(454085), n.e(912618)]).then(
                    n.bind(n, 29681),
                );
                return (t) => (0, l.jsx)(e, { ...t });
            }));
    }
    let f = (0, tt.k8)(e2.M.SOUNDBOARD_KEYBIND_TIP),
        p =
            null != c && (0, tr.uF)() && !f
                ? eK.intl.format(eK.t.udMTth, {
                      keybind: (0, ts.dI)(c.shortcut, !0),
                      openSettingsHook: (e, t) => (0, l.jsx)(e6.Anchor, { onClick: h, children: e }, t),
                  })
                : null;
    return null == p
        ? null
        : (0, l.jsxs)("div", {
              className: ta.g,
              children: [
                  (0, l.jsx)(e8.CircleErrorIcon, {
                      size: "custom",
                      width: 20,
                      height: 20,
                      color: "currentColor",
                      className: ta.QW,
                  }),
                  (0, l.jsx)(e7.E, { variant: "body-sm/medium", color: "text-default", className: ta.L5, children: p }),
                  (0, l.jsx)(v.D, {
                      className: ta.b,
                      onClick: function () {
                          return (0, tt.Dr)(e2.M.SOUNDBOARD_KEYBIND_TIP);
                      },
                      children: (0, l.jsx)(e4.XSmallIcon, { size: "xs", color: "currentColor" }),
                  }),
              ],
          });
}
var tu = n(533491),
    tc = n(890856),
    td = n(307301),
    th = n(727419);
function tm(e) {
    (th.A.open(e, eN.BEX.SOUNDBOARD),
        (0, e3.mM)(async () => {
            let { default: t } = await Promise.all([
                n.e(860350),
                n.e(207998),
                n.e(699733),
                n.e(401295),
                n.e(775417),
                n.e(253255),
                n.e(308555),
                n.e(848625),
                n.e(883952),
                n.e(220287),
                n.e(66580),
                n.e(808979),
                n.e(280559),
                n.e(420643),
                n.e(974049),
                n.e(4328),
                n.e(1795),
                n.e(68027),
            ]).then(n.bind(n, 122998));
            return (n) => (0, l.jsx)(t, { ...n, guildId: e });
        }));
}
var tf = n(948611),
    tp = n(308078);
function tg(e) {
    let { guild: t, focused: n, onSelectItem: i, ...r } = e,
        { canCreateExpressions: a } = (0, ep.nr)(t);
    return (0, l.jsx)(eD.m, {
        text: eK.intl.string(eK.t["fHo+z1"]),
        shouldShow: !a,
        children: (0, l.jsx)("li", {
            className: tf.H,
            children: (0, l.jsxs)(tc.s, {
                ...r,
                "aria-label": eK.intl.formatToPlainString(eK.t.c1qVYh, { guildName: t.name }),
                className: s()(tp.n4, { [tp.in]: n, [tp.r9]: !a }),
                onClick: () => (null != i ? i() : tm(t.id)),
                children: [
                    (0, l.jsx)(td.PlusSmallIcon, { size: "sm", color: "currentColor" }),
                    (0, l.jsx)(e7.E, {
                        variant: "body-xs/semibold",
                        color: a ? "currentColor" : "text-muted",
                        children: eK.intl.string(eK.t["8Fu/S7"]),
                    }),
                ],
            }),
        }),
    });
}
function tx(e) {
    let {
            descriptor: t,
            soundButtonProps: n,
            rowIndex: l,
            columnIndex: r,
            isUsingKeyboardNavigation: s,
            suppressPlaySound: a,
            getItemProps: o,
            onSelectItem: u,
            onItemMouseEnter: c,
            buttonOverlay: d,
            isNitroLocked: h,
            showLockForDisabledSound: m,
            inExpressionPicker: f,
            isNew: p,
        } = e,
        g = L.LW.useStore((e) => e.inspectedExpressionPosition),
        x = `${l}-${r}`,
        S = s && g.rowIndex === l && g.columnIndex === r;
    switch (t.item.type) {
        case ec.uq.SOUND:
            return (0, i.createElement)(tu.Ay, {
                ...o(r),
                ...n,
                key: x,
                sound: t.item.sound,
                suppressPlaySound: a,
                focused: S,
                onMouseEnter: () => c(r),
                onSelectItem: (e) => u(t, e),
                enableSecondaryActions: !0,
                buttonOverlay: d,
                inNitroLockedSection: h,
                showLockForDisabledSound: m,
                isSoundmoji: !0 === f,
                isNew: p,
            });
        case ec.uq.ADD_SOUND:
            return (0, i.createElement)(tg, {
                ...o(r),
                key: x,
                guild: t.item.guild,
                focused: S,
                onSelectItem: () => u(t),
            });
    }
}
var tS = n(212245),
    tE = n(458976),
    ty = n(49714);
let tC = {
    [ec.Cx.SEARCH]: u.A.SOUNDBOARD_SEARCH_RESULTS_SECTION,
    [ec.Cx.DEFAULTS]: u.A.SOUNDBOARD_DEFAULT_SOUNDS_SECTION,
    [ec.Cx.NITRO_PREMIUM]: u.A.SOUNDBOARD_NITRO_SOUNDS_SECTION,
    [ec.Cx.GUILD]: u.A.SOUNDBOARD_GUILD_SOUNDS_SECTION,
    [ec.Cx.FAVORITES]: u.A.SOUNDBOARD_FAVORITES_SECTION,
    [ec.Cx.FREQUENTLY_USED]: u.A.SOUNDBOARD_FREQUENTLY_USED_SECTION,
    [ec.Cx.TOP_SOUNDS]: u.A.SOUNDBOARD_TOP_SOUNDS_SECTION,
};
var tA = n(635799);
function tI(e) {
    let { onSeen: t } = e,
        n = (0, O.A)({ onVisible: t, minTimeVisibleMs: 500 });
    return (0, l.jsx)("div", { ref: n, "aria-hidden": !0 });
}
function tb(e) {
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
            a && (0, l.jsx)(et.A, { className: tA.yH }),
            (0, l.jsxs)("div", {
                className: s()(tA.hd, { [tA.Jb]: r, [tA.VD]: r }),
                children: [
                    (0, l.jsx)(v.D, {
                        className: tA.bV,
                        onClick: i,
                        onKeyDown: (e) => e.stopPropagation(),
                        "aria-expanded": !n,
                        children: (0, l.jsxs)("div", {
                            className: tA.M2,
                            children: [
                                (function () {
                                    switch (t.type) {
                                        case ec.Cx.FAVORITES:
                                            return (0, l.jsx)(E.StarIcon, {
                                                size: "xs",
                                                color: "currentColor",
                                                className: tA.nr,
                                            });
                                        case ec.Cx.FREQUENTLY_USED:
                                            return (0, l.jsx)(y.ClockIcon, {
                                                size: "xs",
                                                color: "currentColor",
                                                className: tA.nr,
                                            });
                                        case ec.Cx.GUILD:
                                            return (0, l.jsx)(M.A, { guild: t.guild, height: 16, width: 16 });
                                        case ec.Cx.DEFAULTS:
                                            return (0, l.jsx)(C.ClydeIcon, {
                                                size: "custom",
                                                width: 28,
                                                height: 28,
                                                color: "currentColor",
                                                className: tA.nr,
                                            });
                                        case ec.Cx.NITRO_PREMIUM:
                                            return (0, l.jsx)(A.NitroWheelIcon, {
                                                size: "custom",
                                                width: 14,
                                                height: 14,
                                                color: "currentColor",
                                                className: tA.nr,
                                            });
                                        case ec.Cx.SEARCH:
                                            return (0, l.jsx)(I.MagnifyingGlassIcon, {
                                                size: "md",
                                                color: "currentColor",
                                                className: tA.nr,
                                            });
                                        case ec.Cx.TOP_SOUNDS:
                                            return (0, l.jsx)(b.TrophyIcon, {
                                                size: "xs",
                                                color: "currentColor",
                                                className: tA.nr,
                                            });
                                    }
                                })(),
                                (0, l.jsx)(N.D, {
                                    variant: "body-sm/semibold",
                                    color: "none",
                                    className: tA.Gf,
                                    children: (function () {
                                        switch (t.type) {
                                            case ec.Cx.FAVORITES:
                                                return eK.intl.string(eK.t.k8fFjp);
                                            case ec.Cx.FREQUENTLY_USED:
                                                return eK.intl.string(eK.t["+cGVV6"]);
                                            case ec.Cx.GUILD:
                                                return t.guild.name;
                                            case ec.Cx.DEFAULTS:
                                                return eK.intl.string(eK.t.Rtvk9X);
                                            case ec.Cx.NITRO_PREMIUM:
                                                return eK.intl.string(eH.default.Nws1CD);
                                            case ec.Cx.SEARCH:
                                                return eK.intl.string(eK.t["zkoeq/"]);
                                            case ec.Cx.TOP_SOUNDS:
                                                return eK.intl.formatToPlainString(eK.t.GXs41w, {
                                                    guildName: t.guild.name,
                                                });
                                        }
                                    })(),
                                }),
                                t.type === ec.Cx.NITRO_PREMIUM &&
                                    (0, l.jsx)("span", {
                                        className: tA.Ad,
                                        children: (0, l.jsx)(T.E, { type: "beta", variant: "primary" }),
                                    }),
                                o &&
                                    (0, l.jsx)("span", {
                                        className: tA.Ad,
                                        children: (0, l.jsx)(T.E, { type: "new", variant: "primary" }),
                                    }),
                                (0, l.jsx)(ea.A, {
                                    className: tA.nr,
                                    direction: n ? ea.A.Directions.RIGHT : ea.A.Directions.DOWN,
                                }),
                            ],
                        }),
                    }),
                    null != u && (0, l.jsx)(tI, { onSeen: u }),
                ],
            }),
        ],
    });
}
function tv() {
    return (0, l.jsx)(R.A, { message: eK.intl.string(eK.t.bgDdNK) });
}
function tN(e) {
    let { className: t } = e,
        n = (0, S.bG)([g.A], () => g.A.isSoundboardVolumeMuted()) ? k.VoiceXIcon : j.VoiceNormalIcon;
    return (0, l.jsx)(n, { size: "md", color: "currentColor", className: t });
}
function tT(e) {
    let t,
        r,
        {
            guildId: a,
            channel: o,
            containerWidth: h,
            onClose: m,
            onSelect: f,
            shouldValidateSelectedSound: p = !1,
            suppressPlaySound: E = !1,
            shouldShowLockedSounds: y = !0,
            gridNotice: C,
            soundButtonOverlay: A,
            listPadding: I,
            renderHeader: b,
            defaultSoundsOnly: N = !1,
            inExpressionPicker: T,
            analyticsSource: k,
        } = e,
        { analyticsLocations: R } = (0, c.Ay)(u.A.PREMIUM_UPSELL),
        [O, M] = i.useState(null),
        D = (0, P.GV)(),
        U = !N && null == f,
        { placement: V } = ed.useConfig({ location: em.K1 }, { autoTrackExposure: U }),
        F =
            ((t = (function (e) {
                let { placement: t } = ed.useConfig({ location: e }, { autoTrackExposure: !1 });
                return "off" !== t;
            })(em.K1)),
            (r = (0, S.bG)([g.A], () => g.A.getPremiumSounds())),
            t ? r : em.pD),
        B = U && "off" !== V,
        {
            analyticsLocations: G,
            analyticsLocation: K,
            currentUser: H,
            handleSelectItem: z,
            openPremiumUpsellForSound: q,
        } = (function (e) {
            let {
                    channel: t,
                    onClose: n,
                    onSelect: l,
                    shouldValidateSelectedSound: r,
                    suppressPlaySound: s,
                    shouldShowLockedSounds: a,
                    shouldIncludeNitroPremiumSounds: o,
                } = e,
                { analyticsLocations: u } = (0, c.Ay)(),
                { location: h } = (0, tS.p)(),
                m = i.useMemo(() => ({ ...h, section: eN.JJy.SOUNDBOARD_SOUND_PICKER }), [h]),
                f = (0, S.bG)([ey.default], () => ey.default.getCurrentUser()),
                p = (0, d.RQ)((e) => e.searchQuery),
                g = null != p && "" !== p,
                x = i.useCallback(() => {
                    (n(),
                        (0, ty.p)(u, {
                            upsellType: ej.e.SOUND_PICKER_SOUND_CLICKED,
                            location: { ...m, object: eN.ZSU.SOUNDBOARD_SOUND },
                        }));
                }, [n, u, m]),
                E = i.useCallback(
                    (e, n, i, u) => {
                        if ((0, eu.LS)(e) && !o) return;
                        if ((0, eu.LS)(e) && !e.available) return void x();
                        if (null != l && !r) return l(e, i);
                        let c = (0, tE.Ir)(f, e, t, !1);
                        if (null != l && r && c) l(e, i);
                        else if (!s && c && (0, tE.Au)(t))
                            ((0, tE.Ak)(e, t?.id ?? "", n, u),
                                g &&
                                    eo.default.track(eN.HAw.SEARCH_RESULT_SELECTED, {
                                        search_type: eN.I4_.SOUNDBOARD,
                                        channel_id: t?.id,
                                        query: p,
                                        location_stack: n,
                                    }));
                        else {
                            if ((0, tE.Ir)(f, e, t)) return;
                            a && x();
                        }
                    },
                    [s, f, t, a, g, p, l, r, o, x],
                ),
                y = i.useCallback(
                    (e, t) => {
                        switch (e.item.type) {
                            case ec.uq.SOUND:
                                var l;
                                return E(
                                    e.item.sound,
                                    ((l = e.category), [...u, tC[l]]),
                                    t?.shiftKey !== !0,
                                    e.item.index,
                                );
                            case ec.uq.ADD_SOUND:
                                return (n(), tm(e.item.guild.id));
                        }
                    },
                    [u, E, n],
                );
            return {
                analyticsLocations: u,
                analyticsLocation: m,
                currentUser: f,
                handleSelectItem: y,
                openPremiumUpsellForSound: x,
            };
        })({
            channel: o,
            onClose: m,
            onSelect: f,
            shouldValidateSelectedSound: p,
            suppressPlaySound: E,
            shouldShowLockedSounds: y,
            shouldIncludeNitroPremiumSounds: B,
        }),
        Q = (0, W.TW)(H, ej.PremiumTypes.TIER_2),
        $ = (0, S.bG)([es.A], () => es.A.getVoiceState(a, H?.id ?? "")),
        Z = $?.selfDeaf || $?.mute || $?.suppress,
        et = (0, d.RQ)((e) => e.searchQuery),
        {
            categories: ea,
            availableSounds: eM,
            soundCounts: eL,
        } = (function (e) {
            let { filterOutEmptyCurrentGuild: t = !1, favoritableNitroPremiumSounds: n = em.pD } =
                    arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                l = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
                r = (0, S.bG)([ey.default], () => ey.default.getCurrentUser()),
                s = W.Ay.isPremium(r, ej.PremiumTypes.TIER_2),
                [a, o, u, c] = (0, S.yK)([g.A], () => [
                    g.A.getSounds(),
                    g.A.getFavorites(),
                    g.A.getFrequentlyUsedSoundIds(),
                    g.A.isFetching(),
                ]),
                d = (0, ek.IJ)(),
                h = (0, eT.Y)(e, !1),
                m = (0, S.yK)([ex.A], () => {
                    let e = [];
                    return (
                        h.forEach((t) => {
                            let n = ex.A.getGuild(t);
                            null != n && e.push(n);
                        }),
                        e
                    );
                }),
                f = W.Ay.canUseSoundboardEverywhere(r),
                p = (0, S.bG)([ex.A], () => ex.A.getGuild(e?.guild_id)),
                x = (0, S.bG)(
                    [eS.A],
                    () => {
                        let { canCreateExpressions: e } = (0, ep.ie)(p);
                        return e;
                    },
                    [p],
                ),
                E = i.useMemo(() => {
                    let e = new Set([
                        ...[...h, "0"].flatMap((e) => (a.get(e) ?? em.pD).map((e) => e.soundId)),
                        ...n.map((e) => e.soundId),
                    ]);
                    return u.filter((t) => !o.has(t) && e.has(t)).slice(0, 3);
                }, [u, o, a, h, n]),
                y = (0, S.bG)([eE.Ay, eg.A, ex.A], () => {
                    let e = eE.Ay.getVoiceChannelId(),
                        t = null != e ? eg.A.getChannel(e) : null;
                    return t?.guild_id != null ? ex.A.getGuild(t.guild_id) : void 0;
                });
            (0, ef.Ay)(() => {
                !(function (e) {
                    var t;
                    if (null == e || null == ey.default.getCurrentUser()) return;
                    let n = g.A.getTopSoundboardSoundsMetadata(e);
                    if (null != n) {
                        let { topSoundsTTL: e } = n;
                        if (null == e || Date.now() < e) return;
                    }
                    ev.A.getIsFetching(e) ||
                        ((t = e),
                        (0, eb.tZ)(t) ||
                            (eI.h.dispatch({ type: "TOP_SOUNDBOARD_SOUNDS_FETCH", guildId: t }),
                            eA.Bo.get({
                                url: eN.Rsh.TOP_SOUNDBOARD_SOUNDS_FOR_GUILD(t),
                                oldFormErrors: !0,
                                rejectWithError: !0,
                            }).then(
                                (e) =>
                                    eI.h.dispatch({
                                        type: "TOP_SOUNDBOARD_SOUNDS_FETCH_SUCCESS",
                                        guildId: t,
                                        topSoundsMetadata: e.body.items
                                            .map((e) => ({ soundId: e.sound_id, rank: e.sound_rank }))
                                            .sort((e, t) => e.rank - t.rank),
                                    }),
                                () => eI.h.dispatch({ type: "TOP_SOUNDBOARD_SOUNDS_FETCH_FAILURE", guildId: t }),
                            )));
                })(y?.id);
            });
            let C = (0, S.yK)([g.A], () => g.A.getTopSoundboardSoundIds(y?.id)),
                A = i.useMemo(() => C.slice(0, 3), [C]);
            return i.useMemo(() => {
                let e = 0,
                    i = 0,
                    r = [];
                return l
                    ? (ew(r, a),
                      {
                          categories: r,
                          availableSounds: a.get("0") ?? em.pD,
                          isFetching: c,
                          soundCounts: {
                              favoriteSoundCount: 0,
                              unlockedCustomSoundCount: 0,
                              lockedCustomSoundCount: 0,
                          },
                      })
                    : (null != y &&
                          (function (e, t, n) {
                              let { allSounds: l, topSoundIds: i } = n,
                                  r = {};
                              for (let e of l.get(t.id) ?? []) r[e.soundId] = e;
                              let s = [];
                              for (let e of i) {
                                  let t = r[e];
                                  null != t && s.push(t);
                              }
                              0 !== s.length &&
                                  e.push({
                                      key: ec.Cx.TOP_SOUNDS,
                                      categoryInfo: { type: ec.Cx.TOP_SOUNDS, guild: t },
                                      items: e_(s),
                                  });
                          })(r, y, { allSounds: a, topSoundIds: A }),
                      eR({
                          sections: r,
                          guildIds: h,
                          allSounds: a,
                          potentialSoundIdsForSection: Array.from(o),
                          sectionType: ec.Cx.FAVORITES,
                          sortSoundsFn: ek.XP,
                          additionalSounds: n,
                      }),
                      E.length > 0 &&
                          eR({
                              sections: r,
                              guildIds: h,
                              allSounds: a,
                              potentialSoundIdsForSection: E,
                              sectionType: ec.Cx.FREQUENTLY_USED,
                              additionalSounds: n,
                          }),
                      void 0 !== p &&
                          (function (e, t, n) {
                              let {
                                      currentGuildHasAddPermissions: l,
                                      allSounds: i,
                                      filterOutEmptyCurrentGuild: r,
                                      sortSoundsFn: s,
                                  } = n,
                                  a = i.get(t.id) ?? [],
                                  o = e_(a, s),
                                  u = a.length < (0, eC.fA)(t) && l,
                                  c = 0 === o.length;
                              ((u || c) && !r && o.push({ type: ec.uq.ADD_SOUND, guild: t }),
                                  (r && c) ||
                                      e.push({
                                          categoryInfo: { type: ec.Cx.GUILD, guild: t, isNitroLocked: !1 },
                                          key: t.id,
                                          items: o,
                                      }));
                          })(r, p, {
                              currentGuildHasAddPermissions: x,
                              allSounds: a,
                              filterOutEmptyCurrentGuild: t,
                              sortSoundsFn: d,
                          }),
                      f || ew(r, a),
                      !(function (e) {
                          let {
                              sections: t,
                              guilds: n,
                              currentGuildId: l,
                              allSounds: i,
                              hasNitro: r,
                              sortSoundsFn: s,
                          } = e;
                          for (let e of n) {
                              if (e.id === l) continue;
                              let n = e_(i.get(e.id) ?? [], s);
                              n.length > 0 &&
                                  t.push({
                                      categoryInfo: { type: ec.Cx.GUILD, guild: e, isNitroLocked: !r },
                                      key: e.id,
                                      items: n,
                                  });
                          }
                      })({ sections: r, guilds: m, currentGuildId: p?.id, allSounds: a, hasNitro: s, sortSoundsFn: d }),
                      f && ew(r, a),
                      r.forEach((t) => {
                          t.categoryInfo.type === ec.Cx.GUILD &&
                              (t.categoryInfo.isNitroLocked ? (i += t.items.length) : (e += t.items.length));
                      }),
                      {
                          categories: r,
                          availableSounds: Array.from(a.values()).flat(),
                          isFetching: c,
                          soundCounts: {
                              favoriteSoundCount: o.size,
                              unlockedCustomSoundCount: e,
                              lockedCustomSoundCount: i,
                          },
                      });
            }, [h, a, o, !0, p, x, t, f, m, l, c, s, d, E, y, A, n]);
        })(o, { favoritableNitroPremiumSounds: B ? F : em.pD }, N),
        { sections: eD, searchableSounds: eU } = i.useMemo(
            () =>
                B && 0 !== F.length
                    ? {
                          sections: (function (e, t, n) {
                              if (0 === t.length) return e;
                              let l = {
                                      key: ec.Cx.NITRO_PREMIUM,
                                      categoryInfo: { type: ec.Cx.NITRO_PREMIUM, isNitroLocked: !n },
                                      items: e_(t),
                                  },
                                  i = n
                                      ? (eO(e, ec.Cx.FREQUENTLY_USED) ?? eO(e, ec.Cx.FAVORITES))
                                      : eO(e, ec.Cx.DEFAULTS);
                              if (null == i) return n ? [l, ...e] : e;
                              let r = e.indexOf(i) + 1;
                              return [...e.slice(0, r), l, ...e.slice(r)];
                          })(ea, F, Q),
                          searchableSounds: [...eM, ...F],
                      }
                    : { sections: ea, searchableSounds: eM },
            [ea, eM, F, B, Q],
        ),
        { isNewSound: eV, markGuildSeen: eW } = (0, eP.A)(),
        eF = i.useMemo(() => {
            let e = new Map();
            for (let { categoryInfo: t, items: n } of eD) {
                if (t.type !== ec.Cx.GUILD) continue;
                let l = n.filter((e) => e.type === ec.uq.SOUND && eV(e.sound)).length;
                l > 0 && e.set(t.guild.id, l);
            }
            return e;
        }, [eD, eV]),
        eB = eF.size > 0,
        [eH, ez] = i.useState([]),
        eq = i.useMemo(() => (B ? eH : eH.filter((e) => !(0, eu.LS)(e))), [eH, B]),
        eQ = i.useMemo(
            () => (et.length > 0 ? [{ key: ec.Cx.SEARCH, categoryInfo: { type: ec.Cx.SEARCH }, items: e_(eq) }] : eD),
            [eD, et.length, eq],
        ),
        e$ = (0, d.RQ)((e) => e.isNitroLockedSectionVisible),
        eZ = i.useMemo(() => eQ.filter((e) => e.items.length > 0), [eQ]),
        eY = i.useMemo(
            () => eZ.findLastIndex((e) => !!(0, W.Em)(e.categoryInfo) && e.categoryInfo.isNitroLocked),
            [eZ],
        ),
        eX = !Q && y && -1 !== eY,
        eJ = !Q && y && -1 !== eY,
        e2 = ei.b0.useSetting(),
        e5 = i.useMemo(() => new Set(e2), [e2]),
        e3 = null == o,
        e6 = W.Ay.canUseCustomCallSounds(H),
        e8 = i.useCallback(
            (e) => {
                (e5.has(e) ? e5.delete(e) : e5.add(e), ei.b0.updateSetting(Array.from(e5)));
            },
            [e5],
        ),
        e7 = i.useCallback(
            (e, t, n, i, r) => {
                let u = eZ[n.sectionIndex],
                    c = y && e1(u.categoryInfo, Q, a) && eX;
                return (0, l.jsx)(
                    "ul",
                    {
                        ...t,
                        className: s()(tA.a, { [tA.uL]: c }),
                        children: e.map((e, t) => {
                            var s;
                            let a =
                                e.item.type === ec.uq.SOUND
                                    ? `sound-${e.item.sound.soundId}`
                                    : `add-sound-${e.item.guild.id}`;
                            return (0, l.jsx)(
                                tx,
                                {
                                    descriptor: e,
                                    soundButtonProps: {
                                        channel: o,
                                        interactive: e3 ? e6 : !Z,
                                        forceSecondaryActions: !0,
                                        analyticsLocations: ((s = e.category), [...G, tC[s]]),
                                    },
                                    rowIndex: n.rowIndex,
                                    columnIndex: t,
                                    isUsingKeyboardNavigation: n.isUsingKeyboardNavigation,
                                    suppressPlaySound: E,
                                    getItemProps: i,
                                    onSelectItem: z,
                                    onItemMouseEnter: r,
                                    buttonOverlay: A,
                                    isNitroLocked: c,
                                    showLockForDisabledSound: y,
                                    inExpressionPicker: T,
                                    isNew: eB && e.item.type === ec.uq.SOUND && eV(e.item.sound),
                                },
                                a,
                            );
                        }),
                    },
                    `row-${t["aria-rowindex"]}`,
                );
            },
            [eZ, y, Q, a, E, z, o, e3, e6, Z, G, A, eX, T, eB, eV],
        ),
        e4 = i.useCallback(
            (e, t) => {
                if (e <= 0 || !y) return !1;
                let n = eZ[e],
                    l = eZ[e - 1],
                    i = e1(n.categoryInfo, Q, t),
                    r = e1(l.categoryInfo, Q, t);
                return i && !r;
            },
            [eZ, y, Q],
        ),
        e9 = i.useCallback(() => {
            null != g.A.getSoundById("3") && q();
        }, [q]),
        te = i.useCallback(() => {
            let e = (0, W.Dd)(ej.PremiumTypes.TIER_2);
            return eK.intl.format(eK.t["tw/SSq"], { nitroTierName: e, onClick: e9 });
        }, [e9]),
        tt = i.useCallback((e) => (e4(e, a) ? 65 : 32), [a, e4]),
        tn = i.useCallback(
            (e) => {
                let t = e === eZ.length - 1;
                return eJ && t ? 70 : eX && e === eY ? 20 : 0;
            },
            [eZ.length, eX, eJ, eY],
        ),
        tl = i.useCallback((e, t) => (0, l.jsx)("div", { children: t }, e), []),
        ti = i.useCallback(
            (e, t) => {
                let n = `${e.key}`,
                    i = y && e1(e.categoryInfo, Q, a),
                    r = e4(t, a),
                    s = e5.has(n),
                    { categoryInfo: o } = e,
                    u = o.type === ec.Cx.GUILD && eF.has(o.guild.id) ? o.guild.id : null;
                return (0, l.jsx)(
                    tb,
                    {
                        categoryInfo: e.categoryInfo,
                        toggleCollapsed: function () {
                            (eo.default.track(eN.HAw.EXPRESSION_PICKER_CATEGORY_COLLAPSE_TOGGLED, {
                                location: { page: eN.liQ.SOUNDBOARD_POPOUT },
                                tab: eG.kx.SOUNDBOARD,
                                guild_id: a ?? null,
                                collapsed: !s,
                                sticker_pack_id: null,
                                num_expressions: e.items.length,
                            }),
                                e8(n));
                        },
                        collapsed: s,
                        isSectionNitroLocked: i && eX,
                        showNitroDivider: r && eX,
                        showNewBadge: eB && null != u,
                        onNewSoundsSeen: null == u || s ? void 0 : () => eW(u),
                    },
                    `header-${n}`,
                );
            },
            [e5, e8, a, e4, y, Q, eX, eF, eB, eW],
        ),
        tr = i.useCallback(
            (e, t) => {
                let n = t === eZ.length - 1,
                    i = t === eY;
                return eJ && n
                    ? (0, l.jsx)("div", { className: s()(tA.Lk, { [tA.Ns]: i }) })
                    : eX && t === eY
                      ? (0, l.jsx)("div", { className: s()(tA.a3, { [tA.Ns]: i }) })
                      : null;
            },
            [eY, eX, eJ, eZ.length],
        ),
        ts = i.useCallback((e) => ez((0, eh.lG)(e, eU, H, o, G)), [o, H, eU, G]),
        ta = i.useCallback(
            (e) => {
                (0, _.L3)(e, async () => {
                    let { default: e } = await n.e(702894).then(n.bind(n, 507773));
                    return (t) => (0, l.jsx)(e, { sourceAnalyticsLocations: G, ...t });
                });
            },
            [G],
        ),
        tu = i.useCallback(
            () =>
                T
                    ? (0, l.jsx)(J.Gq, {
                          renderPopout: () => (0, l.jsx)(J.qn, {}),
                          tooltipText: eK.intl.string(eK.t["19lt24"]),
                          position: "top",
                          clickableClassName: s()(tA.Jm, tA.Zz),
                          children: (0, l.jsx)(j.VoiceNormalIcon, {
                              size: "md",
                              color: "currentColor",
                              className: tA.By,
                          }),
                      })
                    : (0, l.jsx)(v.D, {
                          tabIndex: 0,
                          className: tA.Jm,
                          onClick: ta,
                          "aria-label": eK.intl.string(eK.t.wQKOBb),
                          children: (0, l.jsx)(tN, { className: tA.By }),
                      }),
            [T, ta],
        ),
        tc = i.useCallback(
            (e, t) =>
                (0, l.jsx)(e0, {
                    soundboardListRef: e,
                    soundsGrid: t,
                    categories: eD,
                    shouldUpsellLockedCategories: eX,
                    listPadding: I,
                    guildId: a,
                    inExpressionPicker: T,
                    newSoundCountByGuildId: eB ? eF : void 0,
                    isNewSound: eV,
                    getSectionHeaderHeight: tt,
                }),
            [eD, I, eX, a, T, eB, eF, eV, tt],
        ),
        td = i.useCallback(() => {
            let e = (0, X.qD)();
            return (0, W.LE)(e, ej.pe.TIER_2) ?? eK.intl.string(eK.t.pj0XBN);
        }, []);
    i.useEffect(() => {
        eJ &&
            e$ &&
            eo.default.track(eN.HAw.PREMIUM_UPSELL_VIEWED, {
                type: ej.e.SOUNDBOARD_PICKER_FLOATING_UPSELL,
                location: K,
                location_stack: R,
                sku_id: W.Ay.getSkuIdForPremiumType(ej.PremiumTypes.TIER_2),
                voice_guild_id: er.A.getGuildId() ?? null,
            });
    }, [K, R, eJ, e$]);
    let th = i.useCallback(
            () =>
                eJ
                    ? (0, l.jsx)(ee.d, {
                          showUpsell: e$,
                          text: te(),
                          button: td(),
                          buttonAnalyticsObject: { section: eN.JJy.SOUND_PICKER_FLOATING_UPSELL },
                          leadingAction: (0, l.jsx)(en.l, {
                              size: "sm",
                              className: tA.ij,
                              location: u.A.PREMIUM_WISHLIST_SOUNDBOARD_UPSELL,
                              forceDarkTheme: !0,
                          }),
                      })
                    : null,
            [te, td, eJ, e$],
        ),
        tf = i.useCallback(
            (e) =>
                e?.item.type === ec.uq.SOUND
                    ? (0, l.jsx)(to, { closePicker: m, soundboardSound: e?.item.sound ?? null })
                    : null,
            [m],
        ),
        tp = (0, S.bG)([er.A], () => er.A.getMediaSessionId());
    return (
        (0, w.A)({
            type: x.ImpressionTypes.POPOUT,
            name: x.ImpressionNames.SOUNDBOARD_POPOUT,
            properties: {
                source: k,
                guild_id: a,
                media_session_id: tp,
                available_custom_sounds_count: eL.unlockedCustomSoundCount,
                unavailable_custom_sounds_count: eL.lockedCustomSoundCount,
                favorite_sounds_count: eL.favoriteSoundCount,
                type: em.c4.FULL_PICKER,
            },
        }),
        (0, l.jsxs)(l.Fragment, {
            children: [
                null != O
                    ? (0, l.jsx)(el.A, {
                          title: eK.intl.string(T ? eK.t.rZEEvU : eK.t.jGDYF0),
                          description: eK.intl.string(T ? eK.t.ZPNG5A : eK.t["grL/hg"]),
                          analyticsLocationSection: eN.JJy.SOUNDBOARD_SOUND_PICKER_UPSELL,
                          upsellViewedTrackingData: {
                              type: ej.e.SOUND_PICKER_SOUND_CLICKED,
                              is_external: !0,
                              location: { ...K, object: eN.ZSU.SOUNDBOARD_SOUND },
                              location_stack: R,
                              sku_id: W.Ay.getSkuIdForPremiumType(ej.PremiumTypes.TIER_2),
                              voice_guild_id: er.A.getGuildId(),
                          },
                          onClose: () => M(null),
                          onUpsellClicked: m,
                      })
                    : void 0,
                (0, l.jsx)(Y, {
                    categories: eZ,
                    collapsedCategories: e5,
                    containerWidth: h,
                    store: L.LW,
                    onSelectItem: z,
                    onSearchExpressions: ts,
                    hasSearchResults: eq.length > 0,
                    defaultSearchPlaceholder: eK.intl.string(eK.t.sKt3xS),
                    renderRow: e7,
                    renderSectionHeader: ti,
                    renderSectionFooter: tr,
                    renderSection: tl,
                    renderCategoryList: tc,
                    renderHeaderAccessories: tu,
                    rowHeight: 48,
                    sectionHeaderHeight: tt,
                    sectionFooterHeight: tn,
                    itemNodeWidth: 150,
                    gridNavigatorId: D,
                    renderEmptySearchState: tv,
                    renderInspector: tf,
                    gridNotice: C,
                    renderHeader: b,
                    renderUpsell: th,
                }),
            ],
        })
    );
}
var tk = n(70317);
function tj(e) {
    let {
            guildId: t,
            channel: n,
            containerWidth: r,
            onClose: x,
            onSelect: S,
            analyticsSource: E,
            suppressPlaySound: y,
            shouldValidateSelectedSound: C,
            shouldShowLockedSounds: A = !0,
            gridNotice: I,
            inExpressionPicker: b,
            soundButtonOverlay: v,
            listPadding: N,
            renderHeader: T,
            defaultSoundsOnly: k,
            showEchoes: j = !1,
        } = e,
        { fetching: _, maybeFetchData: R } = {
            fetching: (0, m.bG)([g.A], () => g.A.isFetchingAnySounds()),
            maybeFetchData: i.useCallback(() => {
                (p.E7(), f.bW.loadIfNecessary());
            }, []),
        },
        { analyticsLocations: w } = (0, c.Ay)(u.A.SOUNDBOARD_POPOUT),
        O = b ? void 0 : { height: 520 };
    return (
        i.useEffect(() => {
            R();
        }, [R]),
        i.useEffect(() => {
            b || (0, d.Ri)("");
        }, [b]),
        (0, l.jsx)(c.f5, {
            value: w,
            children: (0, l.jsxs)(a.l, {
                style: O,
                className: s()(tk.Nz, { [tk.Bg]: _, [tk.yV]: b }),
                children: [
                    j && null != t && n?.id != null ? (0, l.jsx)(h.A, { guildId: t, channelId: n.id }) : null,
                    _
                        ? (0, l.jsx)(o.y, {})
                        : (0, l.jsx)(tT, {
                              guildId: t,
                              channel: n,
                              onClose: x,
                              onSelect: S,
                              shouldValidateSelectedSound: C,
                              containerWidth: r,
                              suppressPlaySound: y,
                              shouldShowLockedSounds: A,
                              gridNotice: I,
                              soundButtonOverlay: v,
                              listPadding: N,
                              renderHeader: T,
                              defaultSoundsOnly: k,
                              inExpressionPicker: b,
                              analyticsSource: E,
                          }),
                ],
            }),
        })
    );
}
