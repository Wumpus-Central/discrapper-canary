n.d(t, { A: () => tb });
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
    E = n(855986),
    y = n(27232),
    S = n(406810),
    A = n(111159),
    C = n(7689),
    I = n(369606),
    b = n(939249),
    v = n(534514),
    N = n(805251),
    j = n(358618),
    T = n(983851),
    k = n(442433),
    _ = n(537652),
    O = n(212245),
    R = n(139286),
    w = n(520117),
    M = n(915089),
    L = n(724511),
    P = n(850992),
    D = n(887695),
    U = n(435558),
    V = n(962125),
    F = n(448645),
    W = n(240864),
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
            let a = (0, W.s)({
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
                sectionFooterHeight: E,
                renderUpsell: y,
                onScroll: S,
                ref: A,
            } = e,
            C = i.useRef(!1),
            I = i.useRef(null),
            b = (0, d.RQ)((e) => e.searchQuery),
            v = n.useStore((e) => e.activeCategoryIndex),
            N = i.useMemo(
                () =>
                    t.map((e) =>
                        (0, F.Em)(e.categoryInfo)
                            ? { isNitroLocked: e.categoryInfo.isNitroLocked }
                            : { isNitroLocked: !1 },
                    ),
                [t],
            ),
            j = (0, D.Fk)({
                activeCategoryIndex: v,
                isScrolling: C,
                listRef: I,
                onActiveCategoryIndexChange: n.setActiveCategoryIndex,
                scrollOffset: 20,
                searchQuery: b,
            }),
            T = i.useCallback(
                (e) => {
                    (j(e),
                        G({
                            listRef: I,
                            searchQuery: b,
                            nitroLockedSectionStates: N,
                            scrollTop: e,
                            sectionHeaderHeight: x,
                            sectionFooterHeight: E,
                        }),
                        S?.(e));
                },
                [j, b, N, x, E, S],
            );
        return (
            i.useEffect(() => {
                null != I.current && T(I.current.getScrollerNode()?.scrollTop ?? 0);
            }, [T, I]),
            (0, D.FV)({ searchQuery: b, activeCategoryIndex: v, listRef: I }),
            i.useImperativeHandle(
                A,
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
                              onScroll: T,
                              renderRow: a,
                              renderSection: o,
                              renderSectionHeader: u,
                              renderSectionFooter: c,
                              rowCount: f,
                              rowCountBySection: p,
                              rowHeight: g,
                              sectionHeaderHeight: x,
                              sectionFooterHeight: E,
                              stickyHeaders: !0,
                              ref: I,
                          }),
                    y?.(),
                    h?.(),
                ],
            })
        );
    };
var H = n(462180),
    z = n(602034),
    q = n(683438),
    $ = n(642232);
let J = function (e) {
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
        E = i.useCallback(
            (e) => {
                (t.setActiveCategoryIndex("" === e ? 0 : -1),
                    t.setInspectedExpressionPosition(0, 0),
                    t.setSearchPlaceholder(null),
                    (0, d.Ri)(e),
                    a.current?.scrollTo(0));
            },
            [a, t],
        ),
        y = i.useCallback(() => {
            E("");
        }, [E]);
    return (
        i.useImperativeHandle(c, () => ({ focus: () => h.current?.focus() })),
        i.useLayoutEffect(() => {
            f && h.current?.focus();
        }, [f]),
        (0, l.jsx)("div", {
            className: $.i,
            children: (0, l.jsx)(q.I, {
                autoFocus: n,
                disabled: !n,
                query: m,
                ref: h,
                placeholder: null != p ? p : n || null == u ? o : u,
                onClear: y,
                onKeyDown: r,
                onChange: E,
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
function Q(e) {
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
            renderSectionFooter: E,
            renderInspector: y,
            renderEmptySearchState: S,
            renderCategoryList: A,
            renderHeaderAccessories: C,
            rowHeight: I,
            sectionHeaderHeight: b,
            sectionFooterHeight: v,
            itemNodeWidth: N,
            listPaddingRight: j,
            itemNodeMargin: T,
            listPadding: k,
            gridNavigatorId: _,
            gridNotice: O,
            renderHeader: R,
            renderUpsell: w,
        } = e,
        M = i.useRef(null),
        L = i.useRef(null),
        P = i.useRef(null),
        U = 0 === t.length,
        V = (0, d.RQ)((e) => e.searchQuery),
        F = s.useStore((e) => e.inspectedExpressionPosition),
        W = (0, D.oV)({ gridWrapperRef: M, containerWidth: r, showingEmptyState: U }),
        {
            expressionsGrid: B,
            rowCount: G,
            rowCountBySection: H,
            columnCounts: z,
            gutterWidth: q,
        } = (0, D.se)({
            categories: t,
            collapsedCategories: n,
            gridWidth: W,
            listPaddingRight: j,
            itemNodeWidth: N,
            itemNodeMargin: T,
        }),
        {
            getItemProps: $,
            getRowProps: Q,
            gridContainerProps: X,
            handleGridContainerKeyDown: Y,
            isUsingKeyboardNavigation: ee,
        } = (0, D.JZ)({
            columnCounts: z,
            expressionsListRef: L,
            expressionsGrid: B,
            onSelectItem: a,
            store: s,
            gridNavigatorId: _,
        }),
        et = i.useCallback(
            (e, t) =>
                p(
                    B[e],
                    Q(e),
                    {
                        isUsingKeyboardNavigation: ee.current,
                        gutterWidth: q,
                        rowIndex: e,
                        totalRowCount: G,
                        sectionIndex: t.sectionIndex,
                    },
                    (t) => $(e, t),
                    (t) => s.setInspectedExpressionPosition(t, e),
                ),
            [B, $, Q, q, ee, p, s, G],
        ),
        en = i.useCallback((e) => x?.(t[e], e), [t, x]),
        el = i.useCallback((e) => E?.(t[e], e), [t, E]),
        ei = i.useCallback(() => y?.(B?.[F.rowIndex]?.[F.columnIndex]), [B, F.columnIndex, F.rowIndex, y]);
    (i.useEffect(() => {
        o(V);
    }, [o, V]),
        i.useEffect(() => {
            s.setBottomPosition(M.current?.getBoundingClientRect().bottom ?? null);
        }),
        i.useEffect(() => s.resetStoreState, [s.resetStoreState]),
        i.useLayoutEffect(() => {
            P.current?.focus();
        }, []));
    let er = (0, l.jsxs)(l.Fragment, {
        children: [
            (0, l.jsx)(J, {
                ref: P,
                store: s,
                hasSendableExpressions: !0,
                onKeyDown: Y,
                expressionsListRef: L,
                gridNavigatorId: _,
                defaultSearchPlaceholder: h,
                emptySearchPlaceholder: m,
            }),
            C?.(),
        ],
    });
    return (0, l.jsxs)(l.Fragment, {
        children: [
            null != R ? R(er) : (0, l.jsxs)("div", { className: Z.wx, children: [" ", er, " "] }),
            U && null != f
                ? f(Z.p$)
                : (0, l.jsxs)(l.Fragment, {
                      children: [
                          A(L, B),
                          null != O && (0, l.jsx)("div", { className: Z.Eb, children: O }),
                          (0, l.jsx)("div", {
                              ref: M,
                              className: Z.AD,
                              id: _,
                              ...X,
                              children:
                                  null != W
                                      ? (0, l.jsx)(K, {
                                            categories: t,
                                            ref: L,
                                            store: s,
                                            hasSearchResults: c,
                                            listPadding: k,
                                            renderRow: et,
                                            renderSection: g,
                                            renderSectionHeader: null != x ? en : void 0,
                                            renderSectionFooter: null != E ? el : void 0,
                                            renderInspector: null != y ? ei : void 0,
                                            renderEmptySearchState: S,
                                            rowCount: G,
                                            rowCountBySection: H,
                                            rowHeight: I,
                                            sectionHeaderHeight: b,
                                            sectionFooterHeight: v,
                                            renderUpsell: w,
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
    Y = n(456086),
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
    eE = n(309010),
    ey = n(473145),
    eS = n(620632),
    eA = n(73153),
    eC = n(463347),
    eI = n(125831),
    eb = n(652215),
    ev = n(805143),
    eN = n(194567),
    ej = n(980504),
    eT = n(682901);
function ek(e, t) {
    return (null != t && (e = t(e)), e.map((e, t) => ({ type: ec.uq.SOUND, sound: e, index: t })));
}
function e_(e) {
    let { sections: t, guildIds: n, allSounds: l, potentialSoundIdsForSection: i, sectionType: r, sortSoundsFn: s } = e,
        a = {};
    for (let e of [...n, "0"])
        for (let t of l.get(e) ?? []) null != i.find((e) => e === t.soundId) && (a[t.soundId] = t);
    let o = [];
    for (let e of i) {
        let t = a[e];
        null != t && o.push(t);
    }
    let u = ek(o, s);
    u.length > 0 && t.push({ key: r, categoryInfo: { type: r }, items: u });
}
function eO(e, t) {
    let n = t.get("0") ?? ej.pD;
    e.push({ key: ec.Cx.DEFAULTS, categoryInfo: { type: ec.Cx.DEFAULTS }, items: ek(n, eN.U9) });
}
var eR = n(258204),
    ew = n(340368),
    eM = n(837381),
    eL = n(866665),
    eP = n(521588),
    eD = n(713517),
    eU = n(318845),
    eV = n(407698),
    eF = n(941971),
    eW = n(698279),
    eB = n(792996),
    eG = n(120052);
let eK = [8, 8, 8, 8],
    eH = "soundboard_guild_",
    { itemIdForIndex: ez } = (0, eU.J)(eH);
function eq(e) {
    let { children: t, className: n, isSelected: r, listItemProps: s, onClick: a, ref: o, onFocus: u, ...c } = e,
        d = i.useRef(null),
        { isHoveringOrFocusing: h } = (0, eD.A)(d),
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
                className: eG.a$,
                children: (0, l.jsx)(eF.A, { hovered: h, selected: r, size: "small" }),
            }),
            t,
        ],
    });
}
function e$(e) {
    let { icon: t, isSelected: n, onClick: i, listItemProps: r } = e;
    return (0, l.jsx)(eq, {
        className: s()(eG.Yl, { [eG.wH]: n }),
        isSelected: n,
        listItemProps: r,
        onClick: i,
        children: (0, l.jsx)(t, { className: eG.xi, color: "currentColor" }),
    });
}
function eJ(e, t, n, i, r, s) {
    switch (e.categoryInfo.type) {
        case ec.Cx.FAVORITES:
            return (0, l.jsx)(e$, { icon: y.StarIcon, onClick: t, isSelected: n, listItemProps: i }, e.key);
        case ec.Cx.FREQUENTLY_USED:
            return (0, l.jsx)(e$, { icon: S.ClockIcon, onClick: t, isSelected: n, listItemProps: i }, e.key);
        case ec.Cx.GUILD:
            return (0, l.jsxs)(
                eq,
                {
                    className: eG.L1,
                    isSelected: n,
                    listItemProps: i,
                    onClick: t,
                    children: [
                        (0, l.jsx)(L.A, { guild: e.categoryInfo.guild, isSelected: n, isLocked: r }),
                        s && (0, l.jsx)(eP.a, { bottom: -2, right: -2, showBlurpleTreatment: !0 }),
                    ],
                },
                e.key,
            );
        case ec.Cx.DEFAULTS:
            return (0, l.jsx)(e$, { icon: A.ClydeIcon, onClick: t, isSelected: n, listItemProps: i }, e.key);
        case ec.Cx.TOP_SOUNDS:
            return (0, l.jsx)(e$, { icon: I.TrophyIcon, onClick: t, isSelected: n, listItemProps: i }, e.key);
        default:
            return null;
    }
}
function eZ(e) {
    let { category: t, categoryIndex: n, onClick: i, isSelected: r, isNitroLocked: s, newSoundCount: a } = e,
        o = (0, eM.rm)(ez(n));
    return t.categoryInfo.type === ec.Cx.GUILD
        ? (0, l.jsx)(eV.Q, {
              guild: t.categoryInfo.guild,
              subtitle: a > 0 ? eB.intl.formatToPlainString(eB.t.uXsbSw, { count: a }) : void 0,
              children: eJ(t, i, r, o, s, a > 0),
          })
        : (0, l.jsx)(eL.m, {
              text: (function (e) {
                  switch (e.categoryInfo.type) {
                      case ec.Cx.FAVORITES:
                          return eB.intl.string(eB.t.k8fFjp);
                      case ec.Cx.FREQUENTLY_USED:
                          return eB.intl.string(eB.t["+cGVV6"]);
                      case ec.Cx.GUILD:
                          return e.categoryInfo.guild.name;
                      case ec.Cx.DEFAULTS:
                          return eB.intl.string(eB.t.Rtvk9X);
                      case ec.Cx.TOP_SOUNDS:
                          return eB.intl.formatToPlainString(eB.t.GXs41w, { guildName: e.categoryInfo.guild.name });
                  }
              })(t),
              position: "right",
              align: "center",
              children: eJ(t, i, r, o, s, !1),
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
        p = (0, E.bG)([es.default], () => es.default.getCurrentUser()),
        g = (0, F.TW)(p, eT.PremiumTypes.TIER_2),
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
                let E = 0 === o ? 0 : x.offset.top,
                    y = p.offset.bottom - x.offset.top <= a.getListDimensions().height;
                return null == g || y ? 0 : (g.offset.top + g.offset.bottom) / 2 - m(o) - E;
            },
            [r, d, n, h, t, m],
        ),
        y = i.useCallback(
            (e, t, n, i) => {
                let r = a && eX(e.categoryInfo, g, u);
                return (0, l.jsx)(eZ, {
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
    return (0, l.jsx)(eU.A, {
        className: s()(c ? eG.HZ : eG.jv),
        categoryListRef: f,
        expressionsListRef: t,
        store: P.LW,
        categories: r,
        listPadding: o,
        renderCategoryListItem: y,
        getScrollOffsetForCategory: x,
        rowCount: r.length,
        categoryHeight: 40,
        navId: "soundboard-picker-categories",
        itemIdPrefix: eH,
    });
}
function eX(e, t, n) {
    return (null == n && e.type === ec.Cx.GUILD && !t) || (e.type === ec.Cx.GUILD && e.guild.id !== n && !t);
}
var eY = n(554146),
    e0 = n(191023),
    e1 = n(192308),
    e2 = n(28863),
    e5 = n(695366),
    e3 = n(834730),
    e8 = n(789645),
    e6 = n(565645),
    e4 = n(775602),
    e7 = n(826673),
    e9 = n(371680),
    te = n(532624),
    tt = n(531685),
    tn = n(723702),
    tl = n(350535),
    ti = n(115023);
function tr(e) {
    let { soundboardSound: t, closePicker: i } = e,
        r = (0, d.RQ)((e) => e.searchQuery),
        s = (0, m.bG)([g.A], () => null != t && g.A.isFavoriteSound(t.soundId)),
        a = (0, m.bG)([eg.A], () => eg.A.getGuild(t?.guildId)),
        o = (0, m.bG)([e4.Ay], () => e4.Ay.useReducedMotion, []),
        u = (0, m.bG)([tt.A], () => tt.A.isFocused()),
        c = (0, m.bG)([te.Ay], () => te.Ay.getKeybindForAction(eb.hCu.SOUNDBOARD_HOLD));
    if (null != t && r.length > 0)
        return (0, l.jsx)(e9.A, {
            graphicPrimary:
                null != t.emojiId || null != t.emojiName
                    ? (0, l.jsx)(e6.A, { emojiId: t.emojiId, emojiName: t.emojiName, className: ti.Zg })
                    : (0, l.jsx)(e0.ImageIcon, { size: "md", color: "currentColor", className: ti.Zg }),
            graphicSecondary: null != a ? (0, l.jsx)(L.A, { guild: a, shouldAnimate: !o && u }) : null,
            titlePrimary: t.name,
            titleSecondary: a?.name,
            isFavorite: s,
        });
    function h() {
        (i(),
            (0, e1.mM)(async () => {
                let { default: e } = await Promise.all([n.e(161411), n.e(498640), n.e(454085), n.e(912618)]).then(
                    n.bind(n, 29681),
                );
                return (t) => (0, l.jsx)(e, { ...t });
            }));
    }
    let f = (0, e7.k8)(eY.M.SOUNDBOARD_KEYBIND_TIP),
        p =
            null != c && (0, tn.uF)() && !f
                ? eB.intl.format(eB.t.udMTth, {
                      keybind: (0, tl.dI)(c.shortcut, !0),
                      openSettingsHook: (e, t) => (0, l.jsx)(e2.Anchor, { onClick: h, children: e }, t),
                  })
                : null;
    return null == p
        ? null
        : (0, l.jsxs)("div", {
              className: ti.g,
              children: [
                  (0, l.jsx)(e5.CircleErrorIcon, {
                      size: "custom",
                      width: 20,
                      height: 20,
                      color: "currentColor",
                      className: ti.QW,
                  }),
                  (0, l.jsx)(e3.E, { variant: "body-sm/medium", color: "text-default", className: ti.L5, children: p }),
                  (0, l.jsx)(b.D, {
                      className: ti.b,
                      onClick: function () {
                          return (0, e7.Dr)(eY.M.SOUNDBOARD_KEYBIND_TIP);
                      },
                      children: (0, l.jsx)(e8.XSmallIcon, { size: "xs", color: "currentColor" }),
                  }),
              ],
          });
}
var ts = n(49714),
    ta = n(533491),
    to = n(890856),
    tu = n(307301),
    tc = n(727419);
function td(e) {
    (tc.A.open(e, eb.BEX.SOUNDBOARD),
        (0, e1.mM)(async () => {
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
var th = n(948611),
    tm = n(308078);
function tf(e) {
    let { guild: t, focused: n, onSelectItem: i, ...r } = e,
        { canCreateExpressions: a } = (0, ef.nr)(t);
    return (0, l.jsx)(eL.m, {
        text: eB.intl.string(eB.t["fHo+z1"]),
        shouldShow: !a,
        children: (0, l.jsx)("li", {
            className: th.H,
            children: (0, l.jsxs)(to.s, {
                ...r,
                "aria-label": eB.intl.formatToPlainString(eB.t.c1qVYh, { guildName: t.name }),
                className: s()(tm.n4, { [tm.in]: n, [tm.r9]: !a }),
                onClick: () => (null != i ? i() : td(t.id)),
                children: [
                    (0, l.jsx)(tu.PlusSmallIcon, { size: "sm", color: "currentColor" }),
                    (0, l.jsx)(e3.E, {
                        variant: "body-xs/semibold",
                        color: a ? "currentColor" : "text-muted",
                        children: eB.intl.string(eB.t["8Fu/S7"]),
                    }),
                ],
            }),
        }),
    });
}
function tp(e) {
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
        g = P.LW.useStore((e) => e.inspectedExpressionPosition),
        x = `${l}-${r}`,
        E = s && g.rowIndex === l && g.columnIndex === r;
    switch (t.item.type) {
        case ec.uq.SOUND:
            return (0, i.createElement)(ta.Ay, {
                ...o(r),
                ...n,
                key: x,
                sound: t.item.sound,
                suppressPlaySound: a,
                focused: E,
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
            return (0, i.createElement)(tf, {
                ...o(r),
                key: x,
                guild: t.item.guild,
                focused: E,
                onSelectItem: () => u(t),
            });
    }
}
var tg = n(635799);
let tx = {
    [ec.Cx.SEARCH]: u.A.SOUNDBOARD_SEARCH_RESULTS_SECTION,
    [ec.Cx.DEFAULTS]: u.A.SOUNDBOARD_DEFAULT_SOUNDS_SECTION,
    [ec.Cx.GUILD]: u.A.SOUNDBOARD_GUILD_SOUNDS_SECTION,
    [ec.Cx.FAVORITES]: u.A.SOUNDBOARD_FAVORITES_SECTION,
    [ec.Cx.FREQUENTLY_USED]: u.A.SOUNDBOARD_FREQUENTLY_USED_SECTION,
    [ec.Cx.TOP_SOUNDS]: u.A.SOUNDBOARD_TOP_SOUNDS_SECTION,
};
function tE(e) {
    let { onSeen: t } = e,
        n = (0, w.A)({ onVisible: t, minTimeVisibleMs: 500 });
    return (0, l.jsx)("div", { ref: n, "aria-hidden": !0 });
}
function ty(e) {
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
            a && (0, l.jsx)(et.A, { className: tg.yH }),
            (0, l.jsxs)("div", {
                className: s()(tg.hd, { [tg.Jb]: r, [tg.VD]: r }),
                children: [
                    (0, l.jsx)(b.D, {
                        className: tg.bV,
                        onClick: i,
                        onKeyDown: (e) => e.stopPropagation(),
                        "aria-expanded": !n,
                        children: (0, l.jsxs)("div", {
                            className: tg.M2,
                            children: [
                                (function () {
                                    switch (t.type) {
                                        case ec.Cx.FAVORITES:
                                            return (0, l.jsx)(y.StarIcon, {
                                                size: "xs",
                                                color: "currentColor",
                                                className: tg.nr,
                                            });
                                        case ec.Cx.FREQUENTLY_USED:
                                            return (0, l.jsx)(S.ClockIcon, {
                                                size: "xs",
                                                color: "currentColor",
                                                className: tg.nr,
                                            });
                                        case ec.Cx.GUILD:
                                            return (0, l.jsx)(L.A, { guild: t.guild, height: 16, width: 16 });
                                        case ec.Cx.DEFAULTS:
                                            return (0, l.jsx)(A.ClydeIcon, {
                                                size: "custom",
                                                width: 28,
                                                height: 28,
                                                color: "currentColor",
                                                className: tg.nr,
                                            });
                                        case ec.Cx.SEARCH:
                                            return (0, l.jsx)(C.MagnifyingGlassIcon, {
                                                size: "md",
                                                color: "currentColor",
                                                className: tg.nr,
                                            });
                                        case ec.Cx.TOP_SOUNDS:
                                            return (0, l.jsx)(I.TrophyIcon, {
                                                size: "xs",
                                                color: "currentColor",
                                                className: tg.nr,
                                            });
                                    }
                                })(),
                                (0, l.jsx)(v.D, {
                                    variant: "body-sm/semibold",
                                    color: "none",
                                    className: tg.Gf,
                                    children: (function () {
                                        switch (t.type) {
                                            case ec.Cx.FAVORITES:
                                                return eB.intl.string(eB.t.k8fFjp);
                                            case ec.Cx.FREQUENTLY_USED:
                                                return eB.intl.string(eB.t["+cGVV6"]);
                                            case ec.Cx.GUILD:
                                                return t.guild.name;
                                            case ec.Cx.DEFAULTS:
                                                return eB.intl.string(eB.t.Rtvk9X);
                                            case ec.Cx.SEARCH:
                                                return eB.intl.string(eB.t["zkoeq/"]);
                                            case ec.Cx.TOP_SOUNDS:
                                                return eB.intl.formatToPlainString(eB.t.GXs41w, {
                                                    guildName: t.guild.name,
                                                });
                                        }
                                    })(),
                                }),
                                o &&
                                    (0, l.jsx)("span", {
                                        className: tg.Ad,
                                        children: (0, l.jsx)(N.E, { type: "new", variant: "primary" }),
                                    }),
                                (0, l.jsx)(eo.A, {
                                    className: tg.nr,
                                    direction: n ? eo.A.Directions.RIGHT : eo.A.Directions.DOWN,
                                }),
                            ],
                        }),
                    }),
                    null != u && (0, l.jsx)(tE, { onSeen: u }),
                ],
            }),
        ],
    });
}
function tS() {
    return (0, l.jsx)(_.A, { message: eB.intl.string(eB.t.bgDdNK) });
}
function tA(e) {
    let { className: t } = e,
        n = (0, E.bG)([g.A], () => g.A.isSoundboardVolumeMuted()) ? j.VoiceXIcon : T.VoiceNormalIcon;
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
            gridNotice: y,
            soundButtonOverlay: S,
            listPadding: A,
            renderHeader: C,
            defaultSoundsOnly: I = !1,
            inExpressionPicker: v,
            analyticsSource: N,
        } = e,
        { analyticsLocations: j } = (0, c.Ay)(),
        { analyticsLocations: _ } = (0, c.Ay)(u.A.PREMIUM_UPSELL),
        { location: w } = (0, O.p)(),
        L = i.useMemo(() => ({ ...w, section: eb.JJy.SOUNDBOARD_SOUND_PICKER }), [w]),
        [D, U] = i.useState(null),
        V = (0, E.bG)([es.default], () => es.default.getCurrentUser()),
        W = (0, F.TW)(V, eT.PremiumTypes.TIER_2),
        B = (0, E.bG)([ea.A], () => ea.A.getVoiceState(t, V?.id ?? "")),
        G = B?.selfDeaf || B?.mute || B?.suppress,
        K = (0, d.RQ)((e) => e.searchQuery),
        H = null != K && "" !== K,
        z = (0, M.GV)(),
        {
            categories: q,
            availableSounds: $,
            soundCounts: J,
        } = (function (e) {
            let { filterOutEmptyCurrentGuild: t = !1 } =
                    arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                n = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
                l = (0, E.bG)([es.default], () => es.default.getCurrentUser()),
                r = F.Ay.isPremium(l, eT.PremiumTypes.TIER_2),
                [s, a, o, u] = (0, E.yK)([g.A], () => [
                    g.A.getSounds(),
                    g.A.getFavorites(),
                    g.A.getFrequentlyUsedSoundIds(),
                    g.A.isFetching(),
                ]),
                c = (0, eN.IJ)(),
                d = (0, ev.Y)(e, !1),
                h = (0, E.yK)([eg.A], () => {
                    let e = [];
                    return (
                        d.forEach((t) => {
                            let n = eg.A.getGuild(t);
                            null != n && e.push(n);
                        }),
                        e
                    );
                }),
                m = F.Ay.canUseSoundboardEverywhere(l),
                f = (0, E.bG)([eg.A], () => eg.A.getGuild(e?.guild_id)),
                p = (0, E.bG)(
                    [ex.A],
                    () => {
                        let { canCreateExpressions: e } = (0, ef.ie)(f);
                        return e;
                    },
                    [f],
                ),
                x = i.useMemo(() => o.filter((e) => !a.has(e)).slice(0, 3), [o, a]),
                y = (0, E.bG)([eE.Ay, ep.A, eg.A], () => {
                    let e = eE.Ay.getVoiceChannelId(),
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
                        (0, eC.tZ)(t) ||
                            (eA.h.dispatch({ type: "TOP_SOUNDBOARD_SOUNDS_FETCH", guildId: t }),
                            eS.Bo.get({
                                url: eb.Rsh.TOP_SOUNDBOARD_SOUNDS_FOR_GUILD(t),
                                oldFormErrors: !0,
                                rejectWithError: !0,
                            }).then(
                                (e) =>
                                    eA.h.dispatch({
                                        type: "TOP_SOUNDBOARD_SOUNDS_FETCH_SUCCESS",
                                        guildId: t,
                                        topSoundsMetadata: e.body.items
                                            .map((e) => ({ soundId: e.sound_id, rank: e.sound_rank }))
                                            .sort((e, t) => e.rank - t.rank),
                                    }),
                                () => eA.h.dispatch({ type: "TOP_SOUNDBOARD_SOUNDS_FETCH_FAILURE", guildId: t }),
                            )));
                })(y?.id);
            });
            let S = (0, E.yK)([g.A], () => g.A.getTopSoundboardSoundIds(y?.id)),
                A = i.useMemo(() => S.slice(0, 3), [S]);
            return i.useMemo(() => {
                let e = 0,
                    l = 0,
                    i = [];
                return n
                    ? (eO(i, s),
                      {
                          categories: i,
                          availableSounds: s.get("0") ?? ej.pD,
                          isFetching: u,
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
                                      items: ek(s),
                                  });
                          })(i, y, { allSounds: s, topSoundIds: A }),
                      e_({
                          sections: i,
                          guildIds: d,
                          allSounds: s,
                          potentialSoundIdsForSection: Array.from(a),
                          sectionType: ec.Cx.FAVORITES,
                          sortSoundsFn: eN.XP,
                      }),
                      x.length > 0 &&
                          e_({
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
                                  o = ek(a, s),
                                  u = a.length < (0, ey.fA)(t) && l,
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
                      m || eO(i, s),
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
                              let n = ek(i.get(e.id) ?? [], s);
                              n.length > 0 &&
                                  t.push({
                                      categoryInfo: { type: ec.Cx.GUILD, guild: e, isNitroLocked: !r },
                                      key: e.id,
                                      items: n,
                                  });
                          }
                      })({ sections: i, guilds: h, currentGuildId: f?.id, allSounds: s, hasNitro: r, sortSoundsFn: c }),
                      m && eO(i, s),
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
            }, [d, s, a, !0, f, p, t, m, h, n, u, r, c, x, y, A]);
        })(r, void 0, I),
        { isNewSound: Z, markGuildSeen: et } = (0, eR.A)(),
        eo = i.useMemo(() => {
            let e = new Map();
            for (let { categoryInfo: t, items: n } of q) {
                if (t.type !== ec.Cx.GUILD) continue;
                let l = n.filter((e) => e.type === ec.uq.SOUND && Z(e.sound)).length;
                l > 0 && e.set(t.guild.id, l);
            }
            return e;
        }, [q, Z]),
        eM = eo.size > 0,
        [eL, eP] = i.useState([]),
        eD = i.useMemo(
            () => (K.length > 0 ? [{ key: ec.Cx.SEARCH, categoryInfo: { type: ec.Cx.SEARCH }, items: ek(eL) }] : q),
            [q, K.length, eL],
        ),
        eU = (0, d.RQ)((e) => e.isNitroLockedSectionVisible),
        eV = i.useMemo(() => eD.filter((e) => e.items.length > 0), [eD]),
        eF = i.useMemo(
            () => eV.findLastIndex((e) => !!(0, F.Em)(e.categoryInfo) && e.categoryInfo.isNitroLocked),
            [eV],
        ),
        eG = !W && p && -1 !== eF,
        eK = !W && p && -1 !== eF,
        eH = ei.b0.useSetting(),
        ez = i.useMemo(() => new Set(eH), [eH]),
        eq = null == r,
        e$ = F.Ay.canUseCustomCallSounds(V),
        eJ = i.useCallback(
            (e) => {
                (ez.has(e) ? ez.delete(e) : ez.add(e), ei.b0.updateSetting(Array.from(ez)));
            },
            [ez],
        ),
        eZ = i.useCallback(() => {
            (o(),
                (0, ts.p)(j, {
                    upsellType: eT.e.SOUND_PICKER_SOUND_CLICKED,
                    location: { ...L, object: eb.ZSU.SOUNDBOARD_SOUND },
                }));
        }, [o, j, L]),
        eY = i.useCallback(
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
                                query: K,
                                location_stack: t,
                            }));
                else {
                    if ((0, ed.Ir)(V, e, r)) return;
                    p && eZ();
                }
            },
            [f, V, r, p, H, K, h, m, eZ],
        ),
        e0 = i.useCallback(
            (e, t) => {
                switch (e.item.type) {
                    case ec.uq.SOUND:
                        var n;
                        let l = e?.item.index;
                        return eY(e.item.sound, ((n = e.category), [...j, tx[n]]), t?.shiftKey !== !0, l);
                    case ec.uq.ADD_SOUND:
                        return (o(), td(e.item.guild.id));
                }
            },
            [j, eY, o],
        ),
        e1 = i.useCallback(
            (e, n, i, a, o) => {
                let u = eV[i.sectionIndex],
                    c = p && eX(u.categoryInfo, W, t) && eG;
                return (0, l.jsx)(
                    "ul",
                    {
                        ...n,
                        className: s()(tg.a, { [tg.uL]: c }),
                        children: e.map((e, t) => {
                            var n;
                            let s =
                                e.item.type === ec.uq.SOUND
                                    ? `sound-${e.item.sound.soundId}`
                                    : `add-sound-${e.item.guild.id}`;
                            return (0, l.jsx)(
                                tp,
                                {
                                    descriptor: e,
                                    soundButtonProps: {
                                        channel: r,
                                        interactive: eq ? e$ : !G,
                                        forceSecondaryActions: !0,
                                        analyticsLocations: ((n = e.category), [...j, tx[n]]),
                                    },
                                    rowIndex: i.rowIndex,
                                    columnIndex: t,
                                    isUsingKeyboardNavigation: i.isUsingKeyboardNavigation,
                                    suppressPlaySound: f,
                                    getItemProps: a,
                                    onSelectItem: e0,
                                    onItemMouseEnter: o,
                                    buttonOverlay: S,
                                    isNitroLocked: c,
                                    showLockForDisabledSound: p,
                                    inExpressionPicker: v,
                                    isNew: eM && e.item.type === ec.uq.SOUND && Z(e.item.sound),
                                },
                                s,
                            );
                        }),
                    },
                    `row-${n["aria-rowindex"]}`,
                );
            },
            [eV, p, W, t, f, e0, r, eq, e$, G, j, S, eG, v, eM, Z],
        ),
        e2 = i.useCallback(
            (e, t) => {
                if (e <= 0 || !p) return !1;
                let n = eV[e],
                    l = eV[e - 1],
                    i = eX(n.categoryInfo, W, t),
                    r = eX(l.categoryInfo, W, t);
                return i && !r;
            },
            [eV, p, W],
        ),
        e5 = i.useCallback(() => {
            null != g.A.getSoundById("3") && eZ();
        }, [eZ]),
        e3 = i.useCallback(() => {
            let e = (0, F.Dd)(eT.PremiumTypes.TIER_2);
            return eB.intl.format(eB.t["tw/SSq"], { nitroTierName: e, onClick: e5 });
        }, [e5]),
        e8 = i.useCallback((e) => (e2(e, t) ? 65 : 32), [t, e2]),
        e6 = i.useCallback(
            (e) => {
                let t = e === eV.length - 1;
                return eK && t ? 70 : eG && e === eF ? 20 : 0;
            },
            [eV.length, eG, eK, eF],
        ),
        e4 = i.useCallback((e, t) => (0, l.jsx)("div", { children: t }, e), []),
        e7 = i.useCallback(
            (e, n) => {
                let i = `${e.key}`,
                    r = p && eX(e.categoryInfo, W, t),
                    s = e2(n, t),
                    a = ez.has(i),
                    { categoryInfo: o } = e,
                    u = o.type === ec.Cx.GUILD && eo.has(o.guild.id) ? o.guild.id : null;
                return (0, l.jsx)(
                    ty,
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
                                eJ(i));
                        },
                        collapsed: a,
                        isSectionNitroLocked: r && eG,
                        showNitroDivider: s && eG,
                        showNewBadge: eM && null != u,
                        onNewSoundsSeen: null == u || a ? void 0 : () => et(u),
                    },
                    `header-${i}`,
                );
            },
            [ez, eJ, t, e2, p, W, eG, eo, eM, et],
        ),
        e9 = i.useCallback(
            (e, t) => {
                let n = t === eV.length - 1,
                    i = t === eF;
                return eK && n
                    ? (0, l.jsx)("div", { className: s()(tg.Lk, { [tg.Ns]: i }) })
                    : eG && t === eF
                      ? (0, l.jsx)("div", { className: s()(tg.a3, { [tg.Ns]: i }) })
                      : null;
            },
            [eF, eG, eK, eV.length],
        ),
        te = i.useCallback((e) => eP((0, eh.lG)(e, $, V, r, j)), [r, V, $, j]),
        tt = i.useCallback(
            (e) => {
                (0, k.L3)(e, async () => {
                    let { default: e } = await n.e(702894).then(n.bind(n, 507773));
                    return (t) => (0, l.jsx)(e, { sourceAnalyticsLocations: j, ...t });
                });
            },
            [j],
        ),
        tn = (0, ew._)("SoundboardSoundGrid"),
        tl = i.useCallback(
            () =>
                v
                    ? (0, l.jsx)(Y.Gq, {
                          renderPopout: () => (0, l.jsx)(Y.qn, {}),
                          tooltipText: eB.intl.string(eB.t["19lt24"]),
                          position: "top",
                          clickableClassName: s()(tg.Jm, tg.Zz),
                          children: (0, l.jsx)(T.VoiceNormalIcon, {
                              size: "md",
                              color: "currentColor",
                              className: tg.By,
                          }),
                      })
                    : (0, l.jsx)(b.D, {
                          tabIndex: 0,
                          className: tg.Jm,
                          onClick: tt,
                          "aria-label": tn ? eB.intl.string(eB.t.wQKOBb) : eB.intl.string(eB.t.kbFsAD),
                          children: (0, l.jsx)(tA, { className: tg.By }),
                      }),
            [v, tt, tn],
        ),
        ti = i.useCallback(
            (e, n) =>
                (0, l.jsx)(eQ, {
                    soundboardListRef: e,
                    soundsGrid: n,
                    categories: q,
                    shouldUpsellLockedCategories: eG,
                    listPadding: A,
                    guildId: t,
                    inExpressionPicker: v,
                    newSoundCountByGuildId: eM ? eo : void 0,
                    isNewSound: Z,
                    getSectionHeaderHeight: e8,
                }),
            [q, A, eG, t, v, eM, eo, Z, e8],
        ),
        ta = i.useCallback(() => {
            let e = (0, X.qD)();
            return (0, F.LE)(e, eT.pe.TIER_2) ?? eB.intl.string(eB.t.pj0XBN);
        }, []);
    i.useEffect(() => {
        eK &&
            eU &&
            eu.default.track(eb.HAw.PREMIUM_UPSELL_VIEWED, {
                type: eT.e.SOUNDBOARD_PICKER_FLOATING_UPSELL,
                location: L,
                location_stack: _,
                sku_id: F.Ay.getSkuIdForPremiumType(eT.PremiumTypes.TIER_2),
                voice_guild_id: er.A.getGuildId() ?? null,
            });
    }, [L, _, eK, eU]);
    let to = i.useCallback(
            () =>
                eK
                    ? (0, l.jsx)(ee.d, {
                          showUpsell: eU,
                          text: e3(),
                          button: ta(),
                          buttonAnalyticsObject: { section: eb.JJy.SOUND_PICKER_FLOATING_UPSELL },
                          leadingAction: (0, l.jsx)(en.l, {
                              size: "sm",
                              className: tg.ij,
                              location: u.A.PREMIUM_WISHLIST_SOUNDBOARD_UPSELL,
                              forceDarkTheme: !0,
                          }),
                      })
                    : null,
            [e3, ta, eK, eU],
        ),
        tu = i.useCallback(
            (e) =>
                e?.item.type === ec.uq.SOUND
                    ? (0, l.jsx)(tr, { closePicker: o, soundboardSound: e?.item.sound ?? null })
                    : null,
            [o],
        ),
        tc = (0, E.bG)([er.A], () => er.A.getMediaSessionId());
    return (
        (0, R.A)({
            type: x.ImpressionTypes.POPOUT,
            name: x.ImpressionNames.SOUNDBOARD_POPOUT,
            properties: {
                source: N,
                guild_id: t,
                media_session_id: tc,
                available_custom_sounds_count: J.unlockedCustomSoundCount,
                unavailable_custom_sounds_count: J.lockedCustomSoundCount,
                favorite_sounds_count: J.favoriteSoundCount,
                type: ej.c4.FULL_PICKER,
            },
        }),
        (0, l.jsxs)(l.Fragment, {
            children: [
                null != D
                    ? (0, l.jsx)(el.A, {
                          title: eB.intl.string(v ? eB.t.rZEEvU : eB.t.jGDYF0),
                          description: eB.intl.string(v ? eB.t.ZPNG5A : eB.t["grL/hg"]),
                          analyticsLocationSection: eb.JJy.SOUNDBOARD_SOUND_PICKER_UPSELL,
                          upsellViewedTrackingData: {
                              type: eT.e.SOUND_PICKER_SOUND_CLICKED,
                              is_external: !0,
                              location: { ...L, object: eb.ZSU.SOUNDBOARD_SOUND },
                              location_stack: _,
                              sku_id: F.Ay.getSkuIdForPremiumType(eT.PremiumTypes.TIER_2),
                              voice_guild_id: er.A.getGuildId(),
                          },
                          onClose: () => U(null),
                          onUpsellClicked: o,
                      })
                    : void 0,
                (0, l.jsx)(Q, {
                    categories: eV,
                    collapsedCategories: ez,
                    containerWidth: a,
                    store: P.LW,
                    onSelectItem: e0,
                    onSearchExpressions: te,
                    hasSearchResults: eL.length > 0,
                    defaultSearchPlaceholder: eB.intl.string(eB.t.sKt3xS),
                    renderRow: e1,
                    renderSectionHeader: e7,
                    renderSectionFooter: e9,
                    renderSection: e4,
                    renderCategoryList: ti,
                    renderHeaderAccessories: tl,
                    rowHeight: 48,
                    sectionHeaderHeight: e8,
                    sectionFooterHeight: e6,
                    itemNodeWidth: 150,
                    gridNavigatorId: z,
                    renderEmptySearchState: tS,
                    renderInspector: tu,
                    gridNotice: y,
                    renderHeader: C,
                    renderUpsell: to,
                }),
            ],
        })
    );
}
var tI = n(70317);
function tb(e) {
    let {
            guildId: t,
            channel: n,
            containerWidth: r,
            onClose: x,
            onSelect: E,
            analyticsSource: y,
            suppressPlaySound: S,
            shouldValidateSelectedSound: A,
            shouldShowLockedSounds: C = !0,
            gridNotice: I,
            inExpressionPicker: b,
            soundButtonOverlay: v,
            listPadding: N,
            renderHeader: j,
            defaultSoundsOnly: T,
            showEchoes: k = !1,
        } = e,
        { fetching: _, maybeFetchData: O } = {
            fetching: (0, m.bG)([g.A], () => g.A.isFetchingAnySounds()),
            maybeFetchData: i.useCallback(() => {
                (p.E7(), f.bW.loadIfNecessary());
            }, []),
        },
        { analyticsLocations: R } = (0, c.Ay)(u.A.SOUNDBOARD_POPOUT),
        w = b ? void 0 : { height: 520 };
    return (
        i.useEffect(() => {
            O();
        }, [O]),
        i.useEffect(() => {
            b || (0, d.Ri)("");
        }, [b]),
        (0, l.jsx)(c.f5, {
            value: R,
            children: (0, l.jsxs)(a.l, {
                style: w,
                className: s()(tI.Nz, { [tI.Bg]: _, [tI.yV]: b }),
                children: [
                    k && null != t && n?.id != null ? (0, l.jsx)(h.A, { guildId: t, channelId: n.id }) : null,
                    _
                        ? (0, l.jsx)(o.y, {})
                        : (0, l.jsx)(tC, {
                              guildId: t,
                              channel: n,
                              onClose: x,
                              onSelect: E,
                              shouldValidateSelectedSound: A,
                              containerWidth: r,
                              suppressPlaySound: S,
                              shouldShowLockedSounds: C,
                              gridNotice: I,
                              soundButtonOverlay: v,
                              listPadding: N,
                              renderHeader: j,
                              defaultSoundsOnly: T,
                              inExpressionPicker: b,
                              analyticsSource: y,
                          }),
                ],
            }),
        })
    );
}
