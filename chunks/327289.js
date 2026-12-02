n.d(t, { A: () => tI });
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
    A = n(7689),
    I = n(369606),
    b = n(939249),
    N = n(534514),
    v = n(805251),
    T = n(358618),
    k = n(983851),
    _ = n(442433),
    j = n(537652),
    R = n(212245),
    w = n(139286),
    O = n(520117),
    L = n(915089),
    P = n(724511),
    M = n(850992),
    D = n(887695),
    U = n(435558),
    V = n(962125),
    W = n(448645),
    F = n(240864),
    B = n(212633);
let K = (0, U.throttle)(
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
    G = function (e) {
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
            N = n.useStore((e) => e.activeCategoryIndex),
            v = i.useMemo(
                () =>
                    t.map((e) =>
                        (0, W.Em)(e.categoryInfo)
                            ? { isNitroLocked: e.categoryInfo.isNitroLocked }
                            : { isNitroLocked: !1 },
                    ),
                [t],
            ),
            T = (0, D.Fk)({
                activeCategoryIndex: N,
                isScrolling: A,
                listRef: I,
                onActiveCategoryIndexChange: n.setActiveCategoryIndex,
                scrollOffset: 20,
                searchQuery: b,
            }),
            k = i.useCallback(
                (e) => {
                    (T(e),
                        K({
                            listRef: I,
                            searchQuery: b,
                            nitroLockedSectionStates: v,
                            scrollTop: e,
                            sectionHeaderHeight: x,
                            sectionFooterHeight: S,
                        }),
                        y?.(e));
                },
                [T, b, v, x, S, y],
            );
        return (
            i.useEffect(() => {
                null != I.current && k(I.current.getScrollerNode()?.scrollTop ?? 0);
            }, [k, I]),
            (0, D.FV)({ searchQuery: b, activeCategoryIndex: N, listRef: I }),
            i.useImperativeHandle(
                C,
                () => ({
                    scrollTo: function () {
                        for (var e = arguments.length, t = Array(e), n = 0; n < e; n++) t[n] = arguments[n];
                        return I.current?.scrollTo(...t);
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
    Z = n(642232);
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
            className: Z.i,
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
var Q = n(904289);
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
            sectionFooterHeight: N,
            itemNodeWidth: v,
            listPaddingRight: T,
            itemNodeMargin: k,
            listPadding: _,
            gridNavigatorId: j,
            gridNotice: R,
            renderHeader: w,
            renderUpsell: O,
        } = e,
        L = i.useRef(null),
        P = i.useRef(null),
        M = i.useRef(null),
        U = 0 === t.length,
        V = (0, d.RQ)((e) => e.searchQuery),
        W = s.useStore((e) => e.inspectedExpressionPosition),
        F = (0, D.oV)({ gridWrapperRef: L, containerWidth: r, showingEmptyState: U }),
        {
            expressionsGrid: B,
            rowCount: K,
            rowCountBySection: H,
            columnCounts: z,
            gutterWidth: q,
        } = (0, D.se)({
            categories: t,
            collapsedCategories: n,
            gridWidth: F,
            listPaddingRight: T,
            itemNodeWidth: v,
            itemNodeMargin: k,
        }),
        {
            getItemProps: Z,
            getRowProps: Y,
            gridContainerProps: X,
            handleGridContainerKeyDown: J,
            isUsingKeyboardNavigation: ee,
        } = (0, D.JZ)({
            columnCounts: z,
            expressionsListRef: P,
            expressionsGrid: B,
            onSelectItem: a,
            store: s,
            gridNavigatorId: j,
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
                        totalRowCount: K,
                        sectionIndex: t.sectionIndex,
                    },
                    (t) => Z(e, t),
                    (t) => s.setInspectedExpressionPosition(t, e),
                ),
            [B, Z, Y, q, ee, p, s, K],
        ),
        en = i.useCallback((e) => x?.(t[e], e), [t, x]),
        el = i.useCallback((e) => S?.(t[e], e), [t, S]),
        ei = i.useCallback(() => E?.(B?.[W.rowIndex]?.[W.columnIndex]), [B, W.columnIndex, W.rowIndex, E]);
    (i.useEffect(() => {
        o(V);
    }, [o, V]),
        i.useEffect(() => {
            s.setBottomPosition(L.current?.getBoundingClientRect().bottom ?? null);
        }),
        i.useEffect(() => s.resetStoreState, [s.resetStoreState]),
        i.useLayoutEffect(() => {
            M.current?.focus();
        }, []));
    let er = (0, l.jsxs)(l.Fragment, {
        children: [
            (0, l.jsx)($, {
                ref: M,
                store: s,
                hasSendableExpressions: !0,
                onKeyDown: J,
                expressionsListRef: P,
                gridNavigatorId: j,
                defaultSearchPlaceholder: h,
                emptySearchPlaceholder: m,
            }),
            A?.(),
        ],
    });
    return (0, l.jsxs)(l.Fragment, {
        children: [
            null != w ? w(er) : (0, l.jsxs)("div", { className: Q.wx, children: [" ", er, " "] }),
            U && null != f
                ? f(Q.p$)
                : (0, l.jsxs)(l.Fragment, {
                      children: [
                          C(P, B),
                          null != R && (0, l.jsx)("div", { className: Q.Eb, children: R }),
                          (0, l.jsx)("div", {
                              ref: L,
                              className: Q.AD,
                              id: j,
                              ...X,
                              children:
                                  null != F
                                      ? (0, l.jsx)(G, {
                                            categories: t,
                                            ref: P,
                                            store: s,
                                            hasSearchResults: c,
                                            listPadding: _,
                                            renderRow: et,
                                            renderSection: g,
                                            renderSectionHeader: null != x ? en : void 0,
                                            renderSectionFooter: null != S ? el : void 0,
                                            renderInspector: null != E ? ei : void 0,
                                            renderEmptySearchState: y,
                                            rowCount: K,
                                            rowCountBySection: H,
                                            rowHeight: I,
                                            sectionHeaderHeight: b,
                                            sectionFooterHeight: N,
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
    es = n(287809),
    ea = n(977997),
    eo = n(147925),
    eu = n(129230),
    ec = n(807348),
    ed = n(458976),
    eh = n(147472);
n(321073);
var em = n(964486),
    ef = n(931991),
    ep = n(734057),
    eg = n(71393),
    ex = n(576705),
    eS = n(309010),
    eE = n(473145),
    ey = n(620632),
    eC = n(73153),
    eA = n(463347),
    eI = n(125831),
    eb = n(652215),
    eN = n(805143),
    ev = n(194567),
    eT = n(980504),
    ek = n(682901);
function e_(e, t) {
    return (null != t && (e = t(e)), e.map((e, t) => ({ type: ec.uq.SOUND, sound: e, index: t })));
}
function ej(e) {
    let { sections: t, guildIds: n, allSounds: l, potentialSoundIdsForSection: i, sectionType: r, sortSoundsFn: s } = e,
        a = {};
    for (let e of [...n, "0"])
        for (let t of l.get(e) ?? []) null != i.find((e) => e === t.soundId) && (a[t.soundId] = t);
    let o = [];
    for (let e of i) {
        let t = a[e];
        null != t && o.push(t);
    }
    let u = e_(o, s);
    u.length > 0 && t.push({ key: r, categoryInfo: { type: r }, items: u });
}
function eR(e, t) {
    let n = t.get("0") ?? eT.pD;
    e.push({ key: ec.Cx.DEFAULTS, categoryInfo: { type: ec.Cx.DEFAULTS }, items: e_(n, ev.U9) });
}
var ew = n(258204),
    eO = n(837381),
    eL = n(866665),
    eP = n(521588),
    eM = n(713517),
    eD = n(318845),
    eU = n(407698),
    eV = n(941971),
    eW = n(698279),
    eF = n(792996),
    eB = n(120052);
let eK = [8, 8, 8, 8],
    eG = "soundboard_guild_",
    { itemIdForIndex: eH } = (0, eD.J)(eG);
function ez(e) {
    let { children: t, className: n, isSelected: r, listItemProps: s, onClick: a, ref: o, onFocus: u, ...c } = e,
        d = i.useRef(null),
        { isHoveringOrFocusing: h } = (0, eM.A)(d),
        m = i.useCallback(
            (e) => {
                ((d.current = e), "function" == typeof o ? o(e) : null != o && (o.current = e));
            },
            [o],
        );
    return (0, l.jsxs)(b.D, {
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
                className: eB.a$,
                children: (0, l.jsx)(eV.A, { hovered: h, selected: r, size: "small" }),
            }),
            t,
        ],
    });
}
function eq(e) {
    let { icon: t, isSelected: n, onClick: i, listItemProps: r } = e;
    return (0, l.jsx)(ez, {
        className: s()(eB.Yl, { [eB.wH]: n }),
        isSelected: n,
        listItemProps: r,
        onClick: i,
        children: (0, l.jsx)(t, { className: eB.xi, color: "currentColor" }),
    });
}
function eZ(e, t, n, i, r, s) {
    switch (e.categoryInfo.type) {
        case ec.Cx.FAVORITES:
            return (0, l.jsx)(eq, { icon: E.StarIcon, onClick: t, isSelected: n, listItemProps: i }, e.key);
        case ec.Cx.FREQUENTLY_USED:
            return (0, l.jsx)(eq, { icon: y.ClockIcon, onClick: t, isSelected: n, listItemProps: i }, e.key);
        case ec.Cx.GUILD:
            return (0, l.jsxs)(
                ez,
                {
                    className: eB.L1,
                    isSelected: n,
                    listItemProps: i,
                    onClick: t,
                    children: [
                        (0, l.jsx)(P.A, { guild: e.categoryInfo.guild, isSelected: n, isLocked: r }),
                        s && (0, l.jsx)(eP.a, { bottom: -2, right: -2, showBlurpleTreatment: !0 }),
                    ],
                },
                e.key,
            );
        case ec.Cx.DEFAULTS:
            return (0, l.jsx)(eq, { icon: C.ClydeIcon, onClick: t, isSelected: n, listItemProps: i }, e.key);
        case ec.Cx.TOP_SOUNDS:
            return (0, l.jsx)(eq, { icon: I.TrophyIcon, onClick: t, isSelected: n, listItemProps: i }, e.key);
        default:
            return null;
    }
}
function e$(e) {
    let { category: t, categoryIndex: n, onClick: i, isSelected: r, isNitroLocked: s, newSoundCount: a } = e,
        o = (0, eO.rm)(eH(n));
    return t.categoryInfo.type === ec.Cx.GUILD
        ? (0, l.jsx)(eU.Q, {
              guild: t.categoryInfo.guild,
              subtitle: a > 0 ? eF.intl.formatToPlainString(eF.t.uXsbSw, { count: a }) : void 0,
              children: eZ(t, i, r, o, s, a > 0),
          })
        : (0, l.jsx)(eL.m, {
              text: (function (e) {
                  switch (e.categoryInfo.type) {
                      case ec.Cx.FAVORITES:
                          return eF.intl.string(eF.t.k8fFjp);
                      case ec.Cx.FREQUENTLY_USED:
                          return eF.intl.string(eF.t["+cGVV6"]);
                      case ec.Cx.GUILD:
                          return e.categoryInfo.guild.name;
                      case ec.Cx.DEFAULTS:
                          return eF.intl.string(eF.t.Rtvk9X);
                      case ec.Cx.TOP_SOUNDS:
                          return eF.intl.formatToPlainString(eF.t.GXs41w, { guildName: e.categoryInfo.guild.name });
                  }
              })(t),
              position: "right",
              align: "center",
              children: eZ(t, i, r, o, s, !1),
          });
}
function eQ(e) {
    let {
            soundboardListRef: t,
            soundsGrid: n,
            categories: r,
            shouldUpsellLockedCategories: a,
            listPadding: o = eK,
            guildId: u,
            inExpressionPicker: c,
            newSoundCountByGuildId: d,
            isNewSound: h,
            getSectionHeaderHeight: m,
        } = e,
        f = i.useRef(null),
        p = (0, S.bG)([es.default], () => es.default.getCurrentUser()),
        g = (0, W.TW)(p, ek.PremiumTypes.TIER_2),
        x = i.useCallback(
            (e) => {
                let { categoryInfo: l } = r[e] ?? {};
                if (l?.type !== ec.Cx.GUILD || d?.has(l.guild.id) !== !0) return 0;
                let i = l.guild.id,
                    s = n.findIndex((e) =>
                        e.some((e) => {
                            let { item: t, category: n } = e;
                            return n === ec.Cx.GUILD && t.type === ec.uq.SOUND && t.sound.guildId === i && h(t.sound);
                        }),
                    ),
                    a = t.current;
                if (-1 === s || null == a) return 0;
                let o = n[s][0].gridSectionIndex,
                    u = s - 3,
                    c = n[u]?.[0]?.gridSectionIndex === o,
                    f = a.getRowDescriptors(),
                    p = f[s],
                    g = c ? f[u] : null,
                    x = a.getSectionDescriptors()[o];
                if (null == p || null == x) return 0;
                let S = 0 === o ? 0 : x.offset.top,
                    E = p.offset.bottom - x.offset.top <= a.getListDimensions().height;
                return null == g || E ? 0 : (g.offset.top + g.offset.bottom) / 2 - m(o) - S;
            },
            [r, d, n, h, t, m],
        ),
        E = i.useCallback(
            (e, t, n, i) => {
                let r = a && eY(e.categoryInfo, g, u);
                return (0, l.jsx)(e$, {
                    category: e,
                    categoryIndex: t,
                    onClick: function () {
                        (eu.default.track(eb.HAw.EXPRESSION_PICKER_CATEGORY_SELECTED, {
                            location: { page: eb.liQ.SOUNDBOARD_POPOUT },
                            guild_id: u ?? null,
                            num_expressions: e.items.length,
                            tab: eW.kx.SOUNDBOARD,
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
    return (0, l.jsx)(eD.A, {
        className: s()(c ? eB.HZ : eB.jv),
        categoryListRef: f,
        expressionsListRef: t,
        store: M.LW,
        categories: r,
        listPadding: o,
        renderCategoryListItem: E,
        getScrollOffsetForCategory: x,
        rowCount: r.length,
        categoryHeight: 40,
        navId: "soundboard-picker-categories",
        itemIdPrefix: eG,
    });
}
function eY(e, t, n) {
    return (null == n && e.type === ec.Cx.GUILD && !t) || (e.type === ec.Cx.GUILD && e.guild.id !== n && !t);
}
var eX = n(554146),
    eJ = n(191023),
    e0 = n(192308),
    e1 = n(28863),
    e2 = n(695366),
    e5 = n(834730),
    e3 = n(789645),
    e8 = n(565645),
    e6 = n(775602),
    e4 = n(826673),
    e7 = n(371680),
    e9 = n(532624),
    te = n(531685),
    tt = n(723702),
    tn = n(350535),
    tl = n(115023);
function ti(e) {
    let { soundboardSound: t, closePicker: i } = e,
        r = (0, d.RQ)((e) => e.searchQuery),
        s = (0, m.bG)([g.A], () => null != t && g.A.isFavoriteSound(t.soundId)),
        a = (0, m.bG)([eg.A], () => eg.A.getGuild(t?.guildId)),
        o = (0, m.bG)([e6.Ay], () => e6.Ay.useReducedMotion, []),
        u = (0, m.bG)([te.A], () => te.A.isFocused()),
        c = (0, m.bG)([e9.Ay], () => e9.Ay.getKeybindForAction(eb.hCu.SOUNDBOARD_HOLD));
    if (null != t && r.length > 0)
        return (0, l.jsx)(e7.A, {
            graphicPrimary:
                null != t.emojiId || null != t.emojiName
                    ? (0, l.jsx)(e8.A, { emojiId: t.emojiId, emojiName: t.emojiName, className: tl.Zg })
                    : (0, l.jsx)(eJ.ImageIcon, { size: "md", color: "currentColor", className: tl.Zg }),
            graphicSecondary: null != a ? (0, l.jsx)(P.A, { guild: a, shouldAnimate: !o && u }) : null,
            titlePrimary: t.name,
            titleSecondary: a?.name,
            isFavorite: s,
        });
    function h() {
        (i(),
            (0, e0.mM)(async () => {
                let { default: e } = await Promise.all([n.e(161411), n.e(498640), n.e(454085), n.e(912618)]).then(
                    n.bind(n, 29681),
                );
                return (t) => (0, l.jsx)(e, { ...t });
            }));
    }
    let f = (0, e4.k8)(eX.M.SOUNDBOARD_KEYBIND_TIP),
        p =
            null != c && (0, tt.uF)() && !f
                ? eF.intl.format(eF.t.udMTth, {
                      keybind: (0, tn.dI)(c.shortcut, !0),
                      openSettingsHook: (e, t) => (0, l.jsx)(e1.Anchor, { onClick: h, children: e }, t),
                  })
                : null;
    return null == p
        ? null
        : (0, l.jsxs)("div", {
              className: tl.g,
              children: [
                  (0, l.jsx)(e2.CircleErrorIcon, {
                      size: "custom",
                      width: 20,
                      height: 20,
                      color: "currentColor",
                      className: tl.QW,
                  }),
                  (0, l.jsx)(e5.E, { variant: "body-sm/medium", color: "text-default", className: tl.L5, children: p }),
                  (0, l.jsx)(b.D, {
                      className: tl.b,
                      onClick: function () {
                          return (0, e4.Dr)(eX.M.SOUNDBOARD_KEYBIND_TIP);
                      },
                      children: (0, l.jsx)(e3.XSmallIcon, { size: "xs", color: "currentColor" }),
                  }),
              ],
          });
}
var tr = n(49714),
    ts = n(533491),
    ta = n(890856),
    to = n(307301),
    tu = n(727419);
function tc(e) {
    (tu.A.open(e, eb.BEX.SOUNDBOARD),
        (0, e0.mM)(async () => {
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
var td = n(948611),
    th = n(308078);
function tm(e) {
    let { guild: t, focused: n, onSelectItem: i, ...r } = e,
        { canCreateExpressions: a } = (0, ef.nr)(t);
    return (0, l.jsx)(eL.m, {
        text: eF.intl.string(eF.t["fHo+z1"]),
        shouldShow: !a,
        children: (0, l.jsx)("li", {
            className: td.H,
            children: (0, l.jsxs)(ta.s, {
                ...r,
                "aria-label": eF.intl.formatToPlainString(eF.t.c1qVYh, { guildName: t.name }),
                className: s()(th.n4, { [th.in]: n, [th.r9]: !a }),
                onClick: () => (null != i ? i() : tc(t.id)),
                children: [
                    (0, l.jsx)(to.PlusSmallIcon, { size: "sm", color: "currentColor" }),
                    (0, l.jsx)(e5.E, {
                        variant: "body-xs/semibold",
                        color: a ? "currentColor" : "text-muted",
                        children: eF.intl.string(eF.t["8Fu/S7"]),
                    }),
                ],
            }),
        }),
    });
}
function tf(e) {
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
        g = M.LW.useStore((e) => e.inspectedExpressionPosition),
        x = `${l}-${r}`,
        S = s && g.rowIndex === l && g.columnIndex === r;
    switch (t.item.type) {
        case ec.uq.SOUND:
            return (0, i.createElement)(ts.Ay, {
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
            return (0, i.createElement)(tm, {
                ...o(r),
                key: x,
                guild: t.item.guild,
                focused: S,
                onSelectItem: () => u(t),
            });
    }
}
var tp = n(635799);
let tg = {
    [ec.Cx.SEARCH]: u.A.SOUNDBOARD_SEARCH_RESULTS_SECTION,
    [ec.Cx.DEFAULTS]: u.A.SOUNDBOARD_DEFAULT_SOUNDS_SECTION,
    [ec.Cx.GUILD]: u.A.SOUNDBOARD_GUILD_SOUNDS_SECTION,
    [ec.Cx.FAVORITES]: u.A.SOUNDBOARD_FAVORITES_SECTION,
    [ec.Cx.FREQUENTLY_USED]: u.A.SOUNDBOARD_FREQUENTLY_USED_SECTION,
    [ec.Cx.TOP_SOUNDS]: u.A.SOUNDBOARD_TOP_SOUNDS_SECTION,
};
function tx(e) {
    let { onSeen: t } = e,
        n = (0, O.A)({ onVisible: t, minTimeVisibleMs: 500 });
    return (0, l.jsx)("div", { ref: n, "aria-hidden": !0 });
}
function tS(e) {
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
            a && (0, l.jsx)(et.A, { className: tp.yH }),
            (0, l.jsxs)("div", {
                className: s()(tp.hd, { [tp.Jb]: r, [tp.VD]: r }),
                children: [
                    (0, l.jsx)(b.D, {
                        className: tp.bV,
                        onClick: i,
                        onKeyDown: (e) => e.stopPropagation(),
                        "aria-expanded": !n,
                        children: (0, l.jsxs)("div", {
                            className: tp.M2,
                            children: [
                                (function () {
                                    switch (t.type) {
                                        case ec.Cx.FAVORITES:
                                            return (0, l.jsx)(E.StarIcon, {
                                                size: "xs",
                                                color: "currentColor",
                                                className: tp.nr,
                                            });
                                        case ec.Cx.FREQUENTLY_USED:
                                            return (0, l.jsx)(y.ClockIcon, {
                                                size: "xs",
                                                color: "currentColor",
                                                className: tp.nr,
                                            });
                                        case ec.Cx.GUILD:
                                            return (0, l.jsx)(P.A, { guild: t.guild, height: 16, width: 16 });
                                        case ec.Cx.DEFAULTS:
                                            return (0, l.jsx)(C.ClydeIcon, {
                                                size: "custom",
                                                width: 28,
                                                height: 28,
                                                color: "currentColor",
                                                className: tp.nr,
                                            });
                                        case ec.Cx.SEARCH:
                                            return (0, l.jsx)(A.MagnifyingGlassIcon, {
                                                size: "md",
                                                color: "currentColor",
                                                className: tp.nr,
                                            });
                                        case ec.Cx.TOP_SOUNDS:
                                            return (0, l.jsx)(I.TrophyIcon, {
                                                size: "xs",
                                                color: "currentColor",
                                                className: tp.nr,
                                            });
                                    }
                                })(),
                                (0, l.jsx)(N.D, {
                                    variant: "body-sm/semibold",
                                    color: "none",
                                    className: tp.Gf,
                                    children: (function () {
                                        switch (t.type) {
                                            case ec.Cx.FAVORITES:
                                                return eF.intl.string(eF.t.k8fFjp);
                                            case ec.Cx.FREQUENTLY_USED:
                                                return eF.intl.string(eF.t["+cGVV6"]);
                                            case ec.Cx.GUILD:
                                                return t.guild.name;
                                            case ec.Cx.DEFAULTS:
                                                return eF.intl.string(eF.t.Rtvk9X);
                                            case ec.Cx.SEARCH:
                                                return eF.intl.string(eF.t["zkoeq/"]);
                                            case ec.Cx.TOP_SOUNDS:
                                                return eF.intl.formatToPlainString(eF.t.GXs41w, {
                                                    guildName: t.guild.name,
                                                });
                                        }
                                    })(),
                                }),
                                o &&
                                    (0, l.jsx)("span", {
                                        className: tp.Ad,
                                        children: (0, l.jsx)(v.E, { type: "new", variant: "primary" }),
                                    }),
                                (0, l.jsx)(eo.A, {
                                    className: tp.nr,
                                    direction: n ? eo.A.Directions.RIGHT : eo.A.Directions.DOWN,
                                }),
                            ],
                        }),
                    }),
                    null != u && (0, l.jsx)(tx, { onSeen: u }),
                ],
            }),
        ],
    });
}
function tE() {
    return (0, l.jsx)(j.A, { message: eF.intl.string(eF.t.bgDdNK) });
}
function ty(e) {
    let { className: t } = e,
        n = (0, S.bG)([g.A], () => g.A.isSoundboardVolumeMuted()) ? T.VoiceXIcon : k.VoiceNormalIcon;
    return (0, l.jsx)(n, { size: "md", color: "currentColor", className: t });
}
function tC(e) {
    let {
            guildId: t,
            channel: r,
            containerWidth: a,
            onClose: o,
            onSelect: h,
            shouldValidateSelectedSound: m = !1,
            suppressPlaySound: f = !1,
            shouldShowLockedSounds: p = !0,
            gridNotice: E,
            soundButtonOverlay: y,
            listPadding: C,
            renderHeader: A,
            defaultSoundsOnly: I = !1,
            inExpressionPicker: N,
            analyticsSource: v,
        } = e,
        { analyticsLocations: T } = (0, c.Ay)(),
        { analyticsLocations: j } = (0, c.Ay)(u.A.PREMIUM_UPSELL),
        { location: O } = (0, R.p)(),
        P = i.useMemo(() => ({ ...O, section: eb.JJy.SOUNDBOARD_SOUND_PICKER }), [O]),
        [D, U] = i.useState(null),
        V = (0, S.bG)([es.default], () => es.default.getCurrentUser()),
        F = (0, W.TW)(V, ek.PremiumTypes.TIER_2),
        B = (0, S.bG)([ea.A], () => ea.A.getVoiceState(t, V?.id ?? "")),
        K = B?.selfDeaf || B?.mute || B?.suppress,
        G = (0, d.RQ)((e) => e.searchQuery),
        H = null != G && "" !== G,
        z = (0, L.GV)(),
        {
            categories: q,
            availableSounds: Z,
            soundCounts: $,
        } = (function (e) {
            let { filterOutEmptyCurrentGuild: t = !1 } =
                    arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                n = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
                l = (0, S.bG)([es.default], () => es.default.getCurrentUser()),
                r = W.Ay.isPremium(l, ek.PremiumTypes.TIER_2),
                [s, a, o, u] = (0, S.yK)([g.A], () => [
                    g.A.getSounds(),
                    g.A.getFavorites(),
                    g.A.getFrequentlyUsedSoundIds(),
                    g.A.isFetching(),
                ]),
                c = (0, ev.IJ)(),
                d = (0, eN.Y)(e, !1),
                h = (0, S.yK)([eg.A], () => {
                    let e = [];
                    return (
                        d.forEach((t) => {
                            let n = eg.A.getGuild(t);
                            null != n && e.push(n);
                        }),
                        e
                    );
                }),
                m = W.Ay.canUseSoundboardEverywhere(l),
                f = (0, S.bG)([eg.A], () => eg.A.getGuild(e?.guild_id)),
                p = (0, S.bG)(
                    [ex.A],
                    () => {
                        let { canCreateExpressions: e } = (0, ef.ie)(f);
                        return e;
                    },
                    [f],
                ),
                x = i.useMemo(() => o.filter((e) => !a.has(e)).slice(0, 3), [o, a]),
                E = (0, S.bG)([eS.Ay, ep.A, eg.A], () => {
                    let e = eS.Ay.getVoiceChannelId(),
                        t = null != e ? ep.A.getChannel(e) : null;
                    return t?.guild_id != null ? eg.A.getGuild(t.guild_id) : void 0;
                });
            (0, em.Ay)(() => {
                !(function (e) {
                    var t;
                    if (null == e || null == es.default.getCurrentUser()) return;
                    let n = g.A.getTopSoundboardSoundsMetadata(e);
                    if (null != n) {
                        let { topSoundsTTL: e } = n;
                        if (null == e || Date.now() < e) return;
                    }
                    eI.A.getIsFetching(e) ||
                        ((t = e),
                        (0, eA.tZ)(t) ||
                            (eC.h.dispatch({ type: "TOP_SOUNDBOARD_SOUNDS_FETCH", guildId: t }),
                            ey.Bo.get({
                                url: eb.Rsh.TOP_SOUNDBOARD_SOUNDS_FOR_GUILD(t),
                                oldFormErrors: !0,
                                rejectWithError: !0,
                            }).then(
                                (e) =>
                                    eC.h.dispatch({
                                        type: "TOP_SOUNDBOARD_SOUNDS_FETCH_SUCCESS",
                                        guildId: t,
                                        topSoundsMetadata: e.body.items
                                            .map((e) => ({ soundId: e.sound_id, rank: e.sound_rank }))
                                            .sort((e, t) => e.rank - t.rank),
                                    }),
                                () => eC.h.dispatch({ type: "TOP_SOUNDBOARD_SOUNDS_FETCH_FAILURE", guildId: t }),
                            )));
                })(E?.id);
            });
            let y = (0, S.yK)([g.A], () => g.A.getTopSoundboardSoundIds(E?.id)),
                C = i.useMemo(() => y.slice(0, 3), [y]);
            return i.useMemo(() => {
                let e = 0,
                    l = 0,
                    i = [];
                return n
                    ? (eR(i, s),
                      {
                          categories: i,
                          availableSounds: s.get("0") ?? eT.pD,
                          isFetching: u,
                          soundCounts: {
                              favoriteSoundCount: 0,
                              unlockedCustomSoundCount: 0,
                              lockedCustomSoundCount: 0,
                          },
                      })
                    : (null != E &&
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
                          })(i, E, { allSounds: s, topSoundIds: C }),
                      ej({
                          sections: i,
                          guildIds: d,
                          allSounds: s,
                          potentialSoundIdsForSection: Array.from(a),
                          sectionType: ec.Cx.FAVORITES,
                          sortSoundsFn: ev.XP,
                      }),
                      x.length > 0 &&
                          ej({
                              sections: i,
                              guildIds: d,
                              allSounds: s,
                              potentialSoundIdsForSection: x,
                              sectionType: ec.Cx.FREQUENTLY_USED,
                          }),
                      void 0 !== f &&
                          (function (e, t, n) {
                              let {
                                      currentGuildHasAddPermissions: l,
                                      allSounds: i,
                                      filterOutEmptyCurrentGuild: r,
                                      sortSoundsFn: s,
                                  } = n,
                                  a = i.get(t.id) ?? [],
                                  o = e_(a, s),
                                  u = a.length < (0, eE.fA)(t) && l,
                                  c = 0 === o.length;
                              ((u || c) && !r && o.push({ type: ec.uq.ADD_SOUND, guild: t }),
                                  (r && c) ||
                                      e.push({
                                          categoryInfo: { type: ec.Cx.GUILD, guild: t, isNitroLocked: !1 },
                                          key: t.id,
                                          items: o,
                                      }));
                          })(i, f, {
                              currentGuildHasAddPermissions: p,
                              allSounds: s,
                              filterOutEmptyCurrentGuild: t,
                              sortSoundsFn: c,
                          }),
                      m || eR(i, s),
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
                      })({ sections: i, guilds: h, currentGuildId: f?.id, allSounds: s, hasNitro: r, sortSoundsFn: c }),
                      m && eR(i, s),
                      i.forEach((t) => {
                          t.categoryInfo.type === ec.Cx.GUILD &&
                              (t.categoryInfo.isNitroLocked ? (l += t.items.length) : (e += t.items.length));
                      }),
                      {
                          categories: i,
                          availableSounds: Array.from(s.values()).flat(),
                          isFetching: u,
                          soundCounts: {
                              favoriteSoundCount: a.size,
                              unlockedCustomSoundCount: e,
                              lockedCustomSoundCount: l,
                          },
                      });
            }, [d, s, a, !0, f, p, t, m, h, n, u, r, c, x, E, C]);
        })(r, void 0, I),
        { isNewSound: Q, markGuildSeen: et } = (0, ew.A)(),
        eo = i.useMemo(() => {
            let e = new Map();
            for (let { categoryInfo: t, items: n } of q) {
                if (t.type !== ec.Cx.GUILD) continue;
                let l = n.filter((e) => e.type === ec.uq.SOUND && Q(e.sound)).length;
                l > 0 && e.set(t.guild.id, l);
            }
            return e;
        }, [q, Q]),
        eO = eo.size > 0,
        [eL, eP] = i.useState([]),
        eM = i.useMemo(
            () => (G.length > 0 ? [{ key: ec.Cx.SEARCH, categoryInfo: { type: ec.Cx.SEARCH }, items: e_(eL) }] : q),
            [q, G.length, eL],
        ),
        eD = (0, d.RQ)((e) => e.isNitroLockedSectionVisible),
        eU = i.useMemo(() => eM.filter((e) => e.items.length > 0), [eM]),
        eV = i.useMemo(
            () => eU.findLastIndex((e) => !!(0, W.Em)(e.categoryInfo) && e.categoryInfo.isNitroLocked),
            [eU],
        ),
        eB = !F && p && -1 !== eV,
        eK = !F && p && -1 !== eV,
        eG = ei.b0.useSetting(),
        eH = i.useMemo(() => new Set(eG), [eG]),
        ez = null == r,
        eq = W.Ay.canUseCustomCallSounds(V),
        eZ = i.useCallback(
            (e) => {
                (eH.has(e) ? eH.delete(e) : eH.add(e), ei.b0.updateSetting(Array.from(eH)));
            },
            [eH],
        ),
        e$ = i.useCallback(() => {
            (o(),
                (0, tr.p)(T, {
                    upsellType: ek.e.SOUND_PICKER_SOUND_CLICKED,
                    location: { ...P, object: eb.ZSU.SOUNDBOARD_SOUND },
                }));
        }, [o, T, P]),
        eX = i.useCallback(
            (e, t, n, l) => {
                if (null != h && !m) return h(e, n);
                let i = (0, ed.Ir)(V, e, r, !1);
                if (null != h && m && i) h(e, n);
                else if (!f && i && (0, ed.Au)(r))
                    ((0, ed.Ak)(e, r?.id ?? "", t, l),
                        H &&
                            eu.default.track(eb.HAw.SEARCH_RESULT_SELECTED, {
                                search_type: eb.I4_.SOUNDBOARD,
                                channel_id: r?.id,
                                query: G,
                                location_stack: t,
                            }));
                else {
                    if ((0, ed.Ir)(V, e, r)) return;
                    p && e$();
                }
            },
            [f, V, r, p, H, G, h, m, e$],
        ),
        eJ = i.useCallback(
            (e, t) => {
                switch (e.item.type) {
                    case ec.uq.SOUND:
                        var n;
                        let l = e?.item.index;
                        return eX(e.item.sound, ((n = e.category), [...T, tg[n]]), t?.shiftKey !== !0, l);
                    case ec.uq.ADD_SOUND:
                        return (o(), tc(e.item.guild.id));
                }
            },
            [T, eX, o],
        ),
        e0 = i.useCallback(
            (e, n, i, a, o) => {
                let u = eU[i.sectionIndex],
                    c = p && eY(u.categoryInfo, F, t) && eB;
                return (0, l.jsx)(
                    "ul",
                    {
                        ...n,
                        className: s()(tp.a, { [tp.uL]: c }),
                        children: e.map((e, t) => {
                            var n;
                            let s =
                                e.item.type === ec.uq.SOUND
                                    ? `sound-${e.item.sound.soundId}`
                                    : `add-sound-${e.item.guild.id}`;
                            return (0, l.jsx)(
                                tf,
                                {
                                    descriptor: e,
                                    soundButtonProps: {
                                        channel: r,
                                        interactive: ez ? eq : !K,
                                        forceSecondaryActions: !0,
                                        analyticsLocations: ((n = e.category), [...T, tg[n]]),
                                    },
                                    rowIndex: i.rowIndex,
                                    columnIndex: t,
                                    isUsingKeyboardNavigation: i.isUsingKeyboardNavigation,
                                    suppressPlaySound: f,
                                    getItemProps: a,
                                    onSelectItem: eJ,
                                    onItemMouseEnter: o,
                                    buttonOverlay: y,
                                    isNitroLocked: c,
                                    showLockForDisabledSound: p,
                                    inExpressionPicker: N,
                                    isNew: eO && e.item.type === ec.uq.SOUND && Q(e.item.sound),
                                },
                                s,
                            );
                        }),
                    },
                    `row-${n["aria-rowindex"]}`,
                );
            },
            [eU, p, F, t, f, eJ, r, ez, eq, K, T, y, eB, N, eO, Q],
        ),
        e1 = i.useCallback(
            (e, t) => {
                if (e <= 0 || !p) return !1;
                let n = eU[e],
                    l = eU[e - 1],
                    i = eY(n.categoryInfo, F, t),
                    r = eY(l.categoryInfo, F, t);
                return i && !r;
            },
            [eU, p, F],
        ),
        e2 = i.useCallback(() => {
            null != g.A.getSoundById("3") && e$();
        }, [e$]),
        e5 = i.useCallback(() => {
            let e = (0, W.Dd)(ek.PremiumTypes.TIER_2);
            return eF.intl.format(eF.t["tw/SSq"], { nitroTierName: e, onClick: e2 });
        }, [e2]),
        e3 = i.useCallback((e) => (e1(e, t) ? 65 : 32), [t, e1]),
        e8 = i.useCallback(
            (e) => {
                let t = e === eU.length - 1;
                return eK && t ? 70 : eB && e === eV ? 20 : 0;
            },
            [eU.length, eB, eK, eV],
        ),
        e6 = i.useCallback((e, t) => (0, l.jsx)("div", { children: t }, e), []),
        e4 = i.useCallback(
            (e, n) => {
                let i = `${e.key}`,
                    r = p && eY(e.categoryInfo, F, t),
                    s = e1(n, t),
                    a = eH.has(i),
                    { categoryInfo: o } = e,
                    u = o.type === ec.Cx.GUILD && eo.has(o.guild.id) ? o.guild.id : null;
                return (0, l.jsx)(
                    tS,
                    {
                        categoryInfo: e.categoryInfo,
                        toggleCollapsed: function () {
                            (eu.default.track(eb.HAw.EXPRESSION_PICKER_CATEGORY_COLLAPSE_TOGGLED, {
                                location: { page: eb.liQ.SOUNDBOARD_POPOUT },
                                tab: eW.kx.SOUNDBOARD,
                                guild_id: t ?? null,
                                collapsed: !a,
                                sticker_pack_id: null,
                                num_expressions: e.items.length,
                            }),
                                eZ(i));
                        },
                        collapsed: a,
                        isSectionNitroLocked: r && eB,
                        showNitroDivider: s && eB,
                        showNewBadge: eO && null != u,
                        onNewSoundsSeen: null == u || a ? void 0 : () => et(u),
                    },
                    `header-${i}`,
                );
            },
            [eH, eZ, t, e1, p, F, eB, eo, eO, et],
        ),
        e7 = i.useCallback(
            (e, t) => {
                let n = t === eU.length - 1,
                    i = t === eV;
                return eK && n
                    ? (0, l.jsx)("div", { className: s()(tp.Lk, { [tp.Ns]: i }) })
                    : eB && t === eV
                      ? (0, l.jsx)("div", { className: s()(tp.a3, { [tp.Ns]: i }) })
                      : null;
            },
            [eV, eB, eK, eU.length],
        ),
        e9 = i.useCallback((e) => eP((0, eh.lG)(e, Z, V, r, T)), [r, V, Z, T]),
        te = i.useCallback(
            (e) => {
                (0, _.L3)(e, async () => {
                    let { default: e } = await n.e(702894).then(n.bind(n, 507773));
                    return (t) => (0, l.jsx)(e, { sourceAnalyticsLocations: T, ...t });
                });
            },
            [T],
        ),
        tt = i.useCallback(
            () =>
                N
                    ? (0, l.jsx)(J.Gq, {
                          renderPopout: () => (0, l.jsx)(J.qn, {}),
                          tooltipText: eF.intl.string(eF.t["19lt24"]),
                          position: "top",
                          clickableClassName: s()(tp.Jm, tp.Zz),
                          children: (0, l.jsx)(k.VoiceNormalIcon, {
                              size: "md",
                              color: "currentColor",
                              className: tp.By,
                          }),
                      })
                    : (0, l.jsx)(b.D, {
                          tabIndex: 0,
                          className: tp.Jm,
                          onClick: te,
                          "aria-label": eF.intl.string(eF.t.wQKOBb),
                          children: (0, l.jsx)(ty, { className: tp.By }),
                      }),
            [N, te],
        ),
        tn = i.useCallback(
            (e, n) =>
                (0, l.jsx)(eQ, {
                    soundboardListRef: e,
                    soundsGrid: n,
                    categories: q,
                    shouldUpsellLockedCategories: eB,
                    listPadding: C,
                    guildId: t,
                    inExpressionPicker: N,
                    newSoundCountByGuildId: eO ? eo : void 0,
                    isNewSound: Q,
                    getSectionHeaderHeight: e3,
                }),
            [q, C, eB, t, N, eO, eo, Q, e3],
        ),
        tl = i.useCallback(() => {
            let e = (0, X.qD)();
            return (0, W.LE)(e, ek.pe.TIER_2) ?? eF.intl.string(eF.t.pj0XBN);
        }, []);
    i.useEffect(() => {
        eK &&
            eD &&
            eu.default.track(eb.HAw.PREMIUM_UPSELL_VIEWED, {
                type: ek.e.SOUNDBOARD_PICKER_FLOATING_UPSELL,
                location: P,
                location_stack: j,
                sku_id: W.Ay.getSkuIdForPremiumType(ek.PremiumTypes.TIER_2),
                voice_guild_id: er.A.getGuildId() ?? null,
            });
    }, [P, j, eK, eD]);
    let ts = i.useCallback(
            () =>
                eK
                    ? (0, l.jsx)(ee.d, {
                          showUpsell: eD,
                          text: e5(),
                          button: tl(),
                          buttonAnalyticsObject: { section: eb.JJy.SOUND_PICKER_FLOATING_UPSELL },
                          leadingAction: (0, l.jsx)(en.l, {
                              size: "sm",
                              className: tp.ij,
                              location: u.A.PREMIUM_WISHLIST_SOUNDBOARD_UPSELL,
                              forceDarkTheme: !0,
                          }),
                      })
                    : null,
            [e5, tl, eK, eD],
        ),
        ta = i.useCallback(
            (e) =>
                e?.item.type === ec.uq.SOUND
                    ? (0, l.jsx)(ti, { closePicker: o, soundboardSound: e?.item.sound ?? null })
                    : null,
            [o],
        ),
        to = (0, S.bG)([er.A], () => er.A.getMediaSessionId());
    return (
        (0, w.A)({
            type: x.ImpressionTypes.POPOUT,
            name: x.ImpressionNames.SOUNDBOARD_POPOUT,
            properties: {
                source: v,
                guild_id: t,
                media_session_id: to,
                available_custom_sounds_count: $.unlockedCustomSoundCount,
                unavailable_custom_sounds_count: $.lockedCustomSoundCount,
                favorite_sounds_count: $.favoriteSoundCount,
                type: eT.c4.FULL_PICKER,
            },
        }),
        (0, l.jsxs)(l.Fragment, {
            children: [
                null != D
                    ? (0, l.jsx)(el.A, {
                          title: eF.intl.string(N ? eF.t.rZEEvU : eF.t.jGDYF0),
                          description: eF.intl.string(N ? eF.t.ZPNG5A : eF.t["grL/hg"]),
                          analyticsLocationSection: eb.JJy.SOUNDBOARD_SOUND_PICKER_UPSELL,
                          upsellViewedTrackingData: {
                              type: ek.e.SOUND_PICKER_SOUND_CLICKED,
                              is_external: !0,
                              location: { ...P, object: eb.ZSU.SOUNDBOARD_SOUND },
                              location_stack: j,
                              sku_id: W.Ay.getSkuIdForPremiumType(ek.PremiumTypes.TIER_2),
                              voice_guild_id: er.A.getGuildId(),
                          },
                          onClose: () => U(null),
                          onUpsellClicked: o,
                      })
                    : void 0,
                (0, l.jsx)(Y, {
                    categories: eU,
                    collapsedCategories: eH,
                    containerWidth: a,
                    store: M.LW,
                    onSelectItem: eJ,
                    onSearchExpressions: e9,
                    hasSearchResults: eL.length > 0,
                    defaultSearchPlaceholder: eF.intl.string(eF.t.sKt3xS),
                    renderRow: e0,
                    renderSectionHeader: e4,
                    renderSectionFooter: e7,
                    renderSection: e6,
                    renderCategoryList: tn,
                    renderHeaderAccessories: tt,
                    rowHeight: 48,
                    sectionHeaderHeight: e3,
                    sectionFooterHeight: e8,
                    itemNodeWidth: 150,
                    gridNavigatorId: z,
                    renderEmptySearchState: tE,
                    renderInspector: ta,
                    gridNotice: E,
                    renderHeader: A,
                    renderUpsell: ts,
                }),
            ],
        })
    );
}
var tA = n(70317);
function tI(e) {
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
            soundButtonOverlay: N,
            listPadding: v,
            renderHeader: T,
            defaultSoundsOnly: k,
            showEchoes: _ = !1,
        } = e,
        { fetching: j, maybeFetchData: R } = {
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
                className: s()(tA.Nz, { [tA.Bg]: j, [tA.yV]: b }),
                children: [
                    _ && null != t && n?.id != null ? (0, l.jsx)(h.A, { guildId: t, channelId: n.id }) : null,
                    j
                        ? (0, l.jsx)(o.y, {})
                        : (0, l.jsx)(tC, {
                              guildId: t,
                              channel: n,
                              onClose: x,
                              onSelect: S,
                              shouldValidateSelectedSound: C,
                              containerWidth: r,
                              suppressPlaySound: y,
                              shouldShowLockedSounds: A,
                              gridNotice: I,
                              soundButtonOverlay: N,
                              listPadding: v,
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
