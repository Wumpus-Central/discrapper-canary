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
    w = n(212245),
    O = n(139286),
    M = n(520117),
    P = n(915089),
    L = n(724511),
    D = n(850992),
    U = n(887695),
    V = n(435558),
    W = n(962125),
    F = n(463057),
    B = n(240864),
    G = n(212633);
let K = (0, V.throttle)(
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
            let a = (0, B.s)({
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
    H = function (e) {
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
                        (0, F.Em)(e.categoryInfo)
                            ? { isNitroLocked: e.categoryInfo.isNitroLocked }
                            : { isNitroLocked: !1 },
                    ),
                [t],
            ),
            T = (0, U.Fk)({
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
                        K({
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
            (0, U.FV)({ searchQuery: b, activeCategoryIndex: v, listRef: I }),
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
                className: G.i,
                children: [
                    b.length > 0 && !r && null != m
                        ? m()
                        : (0, l.jsx)(W.A, {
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
var z = n(462180),
    q = n(602034),
    Q = n(683438),
    $ = n(642232);
let Z = function (e) {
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
        [m, f] = (0, d.RQ)((e) => [e.searchQuery, e.isSearchSuggestion], z.x),
        p = t.useStore((e) => e.searchPlaceholder),
        [g, x] = t.useStore((e) => [e.inspectedExpressionPosition, e.hasInteracted], z.x),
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
            className: $.i,
            children: (0, l.jsx)(Q.I, {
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
                    ...(x ? { "aria-activedescendant": (0, q.Aq)(s, g.columnIndex, g.rowIndex) } : void 0),
                },
            }),
        })
    );
};
var Y = n(904289);
function X(e) {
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
        M = i.useRef(null),
        P = i.useRef(null),
        L = i.useRef(null),
        D = 0 === t.length,
        V = (0, d.RQ)((e) => e.searchQuery),
        W = s.useStore((e) => e.inspectedExpressionPosition),
        F = (0, U.oV)({ gridWrapperRef: M, containerWidth: r, showingEmptyState: D }),
        {
            expressionsGrid: B,
            rowCount: G,
            rowCountBySection: K,
            columnCounts: z,
            gutterWidth: q,
        } = (0, U.se)({
            categories: t,
            collapsedCategories: n,
            gridWidth: F,
            listPaddingRight: T,
            itemNodeWidth: N,
            itemNodeMargin: k,
        }),
        {
            getItemProps: Q,
            getRowProps: $,
            gridContainerProps: X,
            handleGridContainerKeyDown: J,
            isUsingKeyboardNavigation: ee,
        } = (0, U.JZ)({
            columnCounts: z,
            expressionsListRef: P,
            expressionsGrid: B,
            onSelectItem: a,
            store: s,
            gridNavigatorId: _,
        }),
        et = i.useCallback(
            (e, t) =>
                p(
                    B[e],
                    $(e),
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
            [B, Q, $, q, ee, p, s, G],
        ),
        en = i.useCallback((e) => x?.(t[e], e), [t, x]),
        el = i.useCallback((e) => S?.(t[e], e), [t, S]),
        ei = i.useCallback(() => E?.(B?.[W.rowIndex]?.[W.columnIndex]), [B, W.columnIndex, W.rowIndex, E]);
    (i.useEffect(() => {
        o(V);
    }, [o, V]),
        i.useEffect(() => {
            s.setBottomPosition(M.current?.getBoundingClientRect().bottom ?? null);
        }),
        i.useEffect(() => s.resetStoreState, [s.resetStoreState]),
        i.useLayoutEffect(() => {
            L.current?.focus();
        }, []));
    let er = (0, l.jsxs)(l.Fragment, {
        children: [
            (0, l.jsx)(Z, {
                ref: L,
                store: s,
                hasSendableExpressions: !0,
                onKeyDown: J,
                expressionsListRef: P,
                gridNavigatorId: _,
                defaultSearchPlaceholder: h,
                emptySearchPlaceholder: m,
            }),
            A?.(),
        ],
    });
    return (0, l.jsxs)(l.Fragment, {
        children: [
            null != w ? w(er) : (0, l.jsxs)("div", { className: Y.wx, children: [" ", er, " "] }),
            D && null != f
                ? f(Y.p$)
                : (0, l.jsxs)(l.Fragment, {
                      children: [
                          C(P, B),
                          null != R && (0, l.jsx)("div", { className: Y.Eb, children: R }),
                          (0, l.jsx)("div", {
                              ref: M,
                              className: Y.AD,
                              id: _,
                              ...X,
                              children:
                                  null != F
                                      ? (0, l.jsx)(H, {
                                            categories: t,
                                            ref: P,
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
                                            rowCountBySection: K,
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
var J = n(89366),
    ee = n(456086),
    et = n(202639),
    en = n(414872),
    el = n(521440),
    ei = n(401507),
    er = n(253932),
    es = n(495867),
    ea = n(287809),
    eo = n(977997),
    eu = n(147925),
    ec = n(129230),
    ed = n(942875),
    eh = n(807348),
    em = n(458976);
let ef = (0, n(945810).mj)({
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
var ep = n(147472),
    eg = n(980504);
n(321073);
var ex = n(964486),
    eS = n(931991),
    eE = n(734057),
    ey = n(71393),
    eC = n(576705),
    eA = n(309010),
    eI = n(473145),
    eb = n(620632),
    ev = n(73153),
    eN = n(463347),
    eT = n(125831),
    ek = n(652215),
    ej = n(805143),
    e_ = n(194567),
    eR = n(682901);
function ew(e, t) {
    return (null != t && (e = t(e)), e.map((e, t) => ({ type: eh.uq.SOUND, sound: e, index: t })));
}
function eO(e) {
    let {
            sections: t,
            guildIds: n,
            allSounds: l,
            potentialSoundIdsForSection: i,
            sectionType: r,
            sortSoundsFn: s,
            additionalSounds: a = eg.pD,
        } = e,
        o = {};
    for (let e of [...[...n, "0"].map((e) => l.get(e) ?? []), a])
        for (let t of e) null != i.find((e) => e === t.soundId) && (o[t.soundId] = t);
    let u = [];
    for (let e of i) {
        let t = o[e];
        null != t && u.push(t);
    }
    let c = ew(u, s);
    c.length > 0 && t.push({ key: r, categoryInfo: { type: r }, items: c });
}
function eM(e, t) {
    let n = t.get("0") ?? eg.pD;
    e.push({ key: eh.Cx.DEFAULTS, categoryInfo: { type: eh.Cx.DEFAULTS }, items: ew(n, e_.U9) });
}
function eP(e, t) {
    return e.find((e) => {
        let { categoryInfo: n } = e;
        return n.type === t;
    });
}
var eL = n(258204),
    eD = n(837381),
    eU = n(315629),
    eV = n(866665),
    eW = n(521588),
    eF = n(713517),
    eB = n(318845),
    eG = n(407698),
    eK = n(941971),
    eH = n(698279),
    ez = n(792996),
    eq = n(130496),
    eQ = n(120052);
let e$ = [8, 8, 8, 8],
    eZ = "soundboard_guild_",
    { itemIdForIndex: eY } = (0, eB.J)(eZ);
function eX(e) {
    let { children: t, className: n, isSelected: r, listItemProps: s, onClick: a, ref: o, onFocus: u, ...c } = e,
        d = i.useRef(null),
        { isHoveringOrFocusing: h } = (0, eF.A)(d),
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
                className: eQ.a$,
                children: (0, l.jsx)(eK.A, { hovered: h, selected: r, size: "small" }),
            }),
            t,
        ],
    });
}
function eJ(e) {
    let { icon: t, isSelected: n, onClick: i, listItemProps: r, hasExpressiveGradient: a = !1 } = e;
    return (0, l.jsxs)(eX, {
        className: s()(eQ.Yl, { [eQ.wH]: n, [eQ.ks]: a }),
        isSelected: n,
        listItemProps: r,
        onClick: i,
        children: [
            (0, l.jsx)(eU.h, { color: "nitro-pink", className: eQ.cN, hidden: !a, "aria-hidden": !0 }),
            (0, l.jsx)(t, { className: eQ.xi, color: "currentColor" }),
        ],
    });
}
function e0(e, t, n, i, r, s) {
    switch (e.categoryInfo.type) {
        case eh.Cx.FAVORITES:
            return (0, l.jsx)(eJ, { icon: E.StarIcon, onClick: t, isSelected: n, listItemProps: i }, e.key);
        case eh.Cx.FREQUENTLY_USED:
            return (0, l.jsx)(eJ, { icon: y.ClockIcon, onClick: t, isSelected: n, listItemProps: i }, e.key);
        case eh.Cx.GUILD:
            return (0, l.jsxs)(
                eX,
                {
                    className: eQ.L1,
                    isSelected: n,
                    listItemProps: i,
                    onClick: t,
                    children: [
                        (0, l.jsx)(L.A, { guild: e.categoryInfo.guild, isSelected: n, isLocked: r }),
                        s && (0, l.jsx)(eW.a, { bottom: -2, right: -2, showBlurpleTreatment: !0 }),
                    ],
                },
                e.key,
            );
        case eh.Cx.DEFAULTS:
            return (0, l.jsx)(eJ, { icon: C.ClydeIcon, onClick: t, isSelected: n, listItemProps: i }, e.key);
        case eh.Cx.NITRO_PREMIUM:
            return (0, l.jsx)(eJ, { icon: A.NitroWheelIcon, onClick: t, isSelected: n, listItemProps: i }, e.key);
        case eh.Cx.TOP_SOUNDS:
            return (0, l.jsx)(eJ, { icon: b.TrophyIcon, onClick: t, isSelected: n, listItemProps: i }, e.key);
        default:
            return null;
    }
}
function e1(e) {
    let { category: t, categoryIndex: n, onClick: i, isSelected: r, isNitroLocked: s, newSoundCount: a } = e,
        o = (0, eD.rm)(eY(n));
    return t.categoryInfo.type === eh.Cx.GUILD
        ? (0, l.jsx)(eG.Q, {
              guild: t.categoryInfo.guild,
              subtitle: a > 0 ? ez.intl.formatToPlainString(ez.t.uXsbSw, { count: a }) : void 0,
              children: e0(t, i, r, o, s, a > 0),
          })
        : (0, l.jsx)(eV.m, {
              text: (function (e) {
                  switch (e.categoryInfo.type) {
                      case eh.Cx.FAVORITES:
                          return ez.intl.string(ez.t.k8fFjp);
                      case eh.Cx.FREQUENTLY_USED:
                          return ez.intl.string(ez.t["+cGVV6"]);
                      case eh.Cx.GUILD:
                          return e.categoryInfo.guild.name;
                      case eh.Cx.DEFAULTS:
                          return ez.intl.string(ez.t.Rtvk9X);
                      case eh.Cx.NITRO_PREMIUM:
                          return ez.intl.string(eq.default.Nws1CD);
                      case eh.Cx.TOP_SOUNDS:
                          return ez.intl.formatToPlainString(ez.t.GXs41w, { guildName: e.categoryInfo.guild.name });
                  }
              })(t),
              position: "right",
              align: "center",
              children: e0(t, i, r, o, s, !1),
          });
}
function e2(e) {
    let {
            soundboardListRef: t,
            soundsGrid: n,
            categories: r,
            shouldUpsellLockedCategories: a,
            listPadding: o = e$,
            guildId: u,
            inExpressionPicker: c,
            newSoundCountByGuildId: d,
            isNewSound: h,
            getSectionHeaderHeight: m,
        } = e,
        f = i.useRef(null),
        p = (0, S.bG)([ea.default], () => ea.default.getCurrentUser()),
        g = (0, F.TW)(p, eR.PremiumTypes.TIER_2),
        x = i.useCallback(
            (e) => {
                let { categoryInfo: l } = r[e] ?? {};
                if (l?.type !== eh.Cx.GUILD || d?.has(l.guild.id) !== !0) return 0;
                let i = l.guild.id,
                    s = n.findIndex((e) =>
                        e.some((e) => {
                            let { item: t, category: n } = e;
                            return n === eh.Cx.GUILD && t.type === eh.uq.SOUND && t.sound.guildId === i && h(t.sound);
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
                let r = a && e5(e.categoryInfo, g, u);
                return (0, l.jsx)(e1, {
                    category: e,
                    categoryIndex: t,
                    onClick: function () {
                        (ec.default.track(ek.HAw.EXPRESSION_PICKER_CATEGORY_SELECTED, {
                            location: { page: ek.liQ.SOUNDBOARD_POPOUT },
                            guild_id: u ?? null,
                            num_expressions: e.items.length,
                            tab: eH.kx.SOUNDBOARD,
                            sticker_pack_id: null,
                            pack_id: null,
                        }),
                            n());
                    },
                    isSelected: i,
                    isNitroLocked: r,
                    newSoundCount: e.categoryInfo.type === eh.Cx.GUILD ? (d?.get(e.categoryInfo.guild.id) ?? 0) : 0,
                });
            },
            [u, a, g, d],
        );
    return (0, l.jsx)(eB.A, {
        className: s()(c ? eQ.HZ : eQ.jv),
        categoryListRef: f,
        expressionsListRef: t,
        store: D.LW,
        categories: r,
        listPadding: o,
        renderCategoryListItem: E,
        getScrollOffsetForCategory: x,
        rowCount: r.length,
        categoryHeight: 40,
        navId: "soundboard-picker-categories",
        itemIdPrefix: eZ,
    });
}
function e5(e, t, n) {
    return e.type === eh.Cx.NITRO_PREMIUM
        ? e.isNitroLocked
        : (null == n && e.type === eh.Cx.GUILD && !t) || (e.type === eh.Cx.GUILD && e.guild.id !== n && !t);
}
var e3 = n(554146),
    e6 = n(191023),
    e8 = n(192308),
    e7 = n(28863),
    e4 = n(695366),
    e9 = n(834730),
    te = n(789645),
    tt = n(565645),
    tn = n(775602),
    tl = n(826673),
    ti = n(371680),
    tr = n(532624),
    ts = n(531685),
    ta = n(723702),
    to = n(350535),
    tu = n(115023);
function tc(e) {
    let { soundboardSound: t, closePicker: i } = e,
        r = (0, d.RQ)((e) => e.searchQuery),
        s = (0, m.bG)([g.A], () => null != t && g.A.isFavoriteSound(t.soundId)),
        a = (0, m.bG)([ey.A], () => ey.A.getGuild(t?.guildId)),
        o = (0, m.bG)([tn.Ay], () => tn.Ay.useReducedMotion, []),
        u = (0, m.bG)([ts.A], () => ts.A.isFocused()),
        c = (0, m.bG)([tr.Ay], () => tr.Ay.getKeybindForAction(ek.hCu.SOUNDBOARD_HOLD));
    if (null != t && r.length > 0)
        return (0, l.jsx)(ti.A, {
            graphicPrimary:
                null != t.emojiId || null != t.emojiName
                    ? (0, l.jsx)(tt.A, { emojiId: t.emojiId, emojiName: t.emojiName, className: tu.Zg })
                    : (0, l.jsx)(e6.ImageIcon, { size: "md", color: "currentColor", className: tu.Zg }),
            graphicSecondary: null != a ? (0, l.jsx)(L.A, { guild: a, shouldAnimate: !o && u }) : null,
            titlePrimary: (0, ed._9)(t),
            titleSecondary: a?.name,
            isFavorite: s,
        });
    function h() {
        (i(),
            (0, e8.mM)(async () => {
                let { default: e } = await Promise.all([n.e(161411), n.e(498640), n.e(454085), n.e(912618)]).then(
                    n.bind(n, 29681),
                );
                return (t) => (0, l.jsx)(e, { ...t });
            }));
    }
    let f = (0, tl.k8)(e3.M.SOUNDBOARD_KEYBIND_TIP),
        p =
            null != c && (0, ta.uF)() && !f
                ? ez.intl.format(ez.t.udMTth, {
                      keybind: (0, to.dI)(c.shortcut, !0),
                      openSettingsHook: (e, t) => (0, l.jsx)(e7.Anchor, { onClick: h, children: e }, t),
                  })
                : null;
    return null == p
        ? null
        : (0, l.jsxs)("div", {
              className: tu.g,
              children: [
                  (0, l.jsx)(e4.CircleErrorIcon, {
                      size: "custom",
                      width: 20,
                      height: 20,
                      color: "currentColor",
                      className: tu.QW,
                  }),
                  (0, l.jsx)(e9.E, { variant: "body-sm/medium", color: "text-default", className: tu.L5, children: p }),
                  (0, l.jsx)(v.D, {
                      className: tu.b,
                      onClick: function () {
                          return (0, tl.Dr)(e3.M.SOUNDBOARD_KEYBIND_TIP);
                      },
                      children: (0, l.jsx)(te.XSmallIcon, { size: "xs", color: "currentColor" }),
                  }),
              ],
          });
}
var td = n(49714),
    th = n(533491),
    tm = n(890856),
    tf = n(307301),
    tp = n(727419);
function tg(e) {
    (tp.A.open(e, ek.BEX.SOUNDBOARD),
        (0, e8.mM)(async () => {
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
var tx = n(948611),
    tS = n(308078);
function tE(e) {
    let { guild: t, focused: n, onSelectItem: i, ...r } = e,
        { canCreateExpressions: a } = (0, eS.nr)(t);
    return (0, l.jsx)(eV.m, {
        text: ez.intl.string(ez.t["fHo+z1"]),
        shouldShow: !a,
        children: (0, l.jsx)("li", {
            className: tx.H,
            children: (0, l.jsxs)(tm.s, {
                ...r,
                "aria-label": ez.intl.formatToPlainString(ez.t.c1qVYh, { guildName: t.name }),
                className: s()(tS.n4, { [tS.in]: n, [tS.r9]: !a }),
                onClick: () => (null != i ? i() : tg(t.id)),
                children: [
                    (0, l.jsx)(tf.PlusSmallIcon, { size: "sm", color: "currentColor" }),
                    (0, l.jsx)(e9.E, {
                        variant: "body-xs/semibold",
                        color: a ? "currentColor" : "text-muted",
                        children: ez.intl.string(ez.t["8Fu/S7"]),
                    }),
                ],
            }),
        }),
    });
}
function ty(e) {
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
        g = D.LW.useStore((e) => e.inspectedExpressionPosition),
        x = `${l}-${r}`,
        S = s && g.rowIndex === l && g.columnIndex === r;
    switch (t.item.type) {
        case eh.uq.SOUND:
            return (0, i.createElement)(th.Ay, {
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
        case eh.uq.ADD_SOUND:
            return (0, i.createElement)(tE, {
                ...o(r),
                key: x,
                guild: t.item.guild,
                focused: S,
                onSelectItem: () => u(t),
            });
    }
}
var tC = n(635799);
let tA = {
    [eh.Cx.SEARCH]: u.A.SOUNDBOARD_SEARCH_RESULTS_SECTION,
    [eh.Cx.DEFAULTS]: u.A.SOUNDBOARD_DEFAULT_SOUNDS_SECTION,
    [eh.Cx.NITRO_PREMIUM]: u.A.SOUNDBOARD_NITRO_SOUNDS_SECTION,
    [eh.Cx.GUILD]: u.A.SOUNDBOARD_GUILD_SOUNDS_SECTION,
    [eh.Cx.FAVORITES]: u.A.SOUNDBOARD_FAVORITES_SECTION,
    [eh.Cx.FREQUENTLY_USED]: u.A.SOUNDBOARD_FREQUENTLY_USED_SECTION,
    [eh.Cx.TOP_SOUNDS]: u.A.SOUNDBOARD_TOP_SOUNDS_SECTION,
};
function tI(e) {
    let { onSeen: t } = e,
        n = (0, M.A)({ onVisible: t, minTimeVisibleMs: 500 });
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
            a && (0, l.jsx)(en.A, { className: tC.yH }),
            (0, l.jsxs)("div", {
                className: s()(tC.hd, { [tC.Jb]: r, [tC.VD]: r }),
                children: [
                    (0, l.jsx)(v.D, {
                        className: tC.bV,
                        onClick: i,
                        onKeyDown: (e) => e.stopPropagation(),
                        "aria-expanded": !n,
                        children: (0, l.jsxs)("div", {
                            className: tC.M2,
                            children: [
                                (function () {
                                    switch (t.type) {
                                        case eh.Cx.FAVORITES:
                                            return (0, l.jsx)(E.StarIcon, {
                                                size: "xs",
                                                color: "currentColor",
                                                className: tC.nr,
                                            });
                                        case eh.Cx.FREQUENTLY_USED:
                                            return (0, l.jsx)(y.ClockIcon, {
                                                size: "xs",
                                                color: "currentColor",
                                                className: tC.nr,
                                            });
                                        case eh.Cx.GUILD:
                                            return (0, l.jsx)(L.A, { guild: t.guild, height: 16, width: 16 });
                                        case eh.Cx.DEFAULTS:
                                            return (0, l.jsx)(C.ClydeIcon, {
                                                size: "custom",
                                                width: 28,
                                                height: 28,
                                                color: "currentColor",
                                                className: tC.nr,
                                            });
                                        case eh.Cx.NITRO_PREMIUM:
                                            return (0, l.jsx)(A.NitroWheelIcon, {
                                                size: "custom",
                                                width: 14,
                                                height: 14,
                                                color: "currentColor",
                                                className: tC.nr,
                                            });
                                        case eh.Cx.SEARCH:
                                            return (0, l.jsx)(I.MagnifyingGlassIcon, {
                                                size: "md",
                                                color: "currentColor",
                                                className: tC.nr,
                                            });
                                        case eh.Cx.TOP_SOUNDS:
                                            return (0, l.jsx)(b.TrophyIcon, {
                                                size: "xs",
                                                color: "currentColor",
                                                className: tC.nr,
                                            });
                                    }
                                })(),
                                (0, l.jsx)(N.D, {
                                    variant: "body-sm/semibold",
                                    color: "none",
                                    className: tC.Gf,
                                    children: (function () {
                                        switch (t.type) {
                                            case eh.Cx.FAVORITES:
                                                return ez.intl.string(ez.t.k8fFjp);
                                            case eh.Cx.FREQUENTLY_USED:
                                                return ez.intl.string(ez.t["+cGVV6"]);
                                            case eh.Cx.GUILD:
                                                return t.guild.name;
                                            case eh.Cx.DEFAULTS:
                                                return ez.intl.string(ez.t.Rtvk9X);
                                            case eh.Cx.NITRO_PREMIUM:
                                                return ez.intl.string(eq.default.Nws1CD);
                                            case eh.Cx.SEARCH:
                                                return ez.intl.string(ez.t["zkoeq/"]);
                                            case eh.Cx.TOP_SOUNDS:
                                                return ez.intl.formatToPlainString(ez.t.GXs41w, {
                                                    guildName: t.guild.name,
                                                });
                                        }
                                    })(),
                                }),
                                t.type === eh.Cx.NITRO_PREMIUM &&
                                    (0, l.jsx)("span", {
                                        className: tC.Ad,
                                        children: (0, l.jsx)(T.E, { type: "beta", variant: "primary" }),
                                    }),
                                o &&
                                    (0, l.jsx)("span", {
                                        className: tC.Ad,
                                        children: (0, l.jsx)(T.E, { type: "new", variant: "primary" }),
                                    }),
                                (0, l.jsx)(eu.A, {
                                    className: tC.nr,
                                    direction: n ? eu.A.Directions.RIGHT : eu.A.Directions.DOWN,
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
    return (0, l.jsx)(R.A, { message: ez.intl.string(ez.t.bgDdNK) });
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
        { analyticsLocations: R } = (0, c.Ay)(),
        { analyticsLocations: M } = (0, c.Ay)(u.A.PREMIUM_UPSELL),
        { location: L } = (0, w.p)(),
        U = i.useMemo(() => ({ ...L, section: ek.JJy.SOUNDBOARD_SOUND_PICKER }), [L]),
        [V, W] = i.useState(null),
        B = (0, S.bG)([ea.default], () => ea.default.getCurrentUser()),
        G = (0, F.TW)(B, eR.PremiumTypes.TIER_2),
        K = (0, S.bG)([eo.A], () => eo.A.getVoiceState(a, B?.id ?? "")),
        H = K?.selfDeaf || K?.mute || K?.suppress,
        z = (0, d.RQ)((e) => e.searchQuery),
        q = null != z && "" !== z,
        Q = (0, P.GV)(),
        $ = !N && null == f,
        { placement: Z } = ef.useConfig({ location: eg.K1 }, { autoTrackExposure: $ }),
        Y =
            ((t = (function (e) {
                let { placement: t } = ef.useConfig({ location: e }, { autoTrackExposure: !1 });
                return "off" !== t;
            })(eg.K1)),
            (r = (0, S.bG)([g.A], () => g.A.getPremiumSounds())),
            t ? r : eg.pD),
        en = $ && "off" !== Z,
        {
            categories: eu,
            availableSounds: eD,
            soundCounts: eU,
        } = (function (e) {
            let { filterOutEmptyCurrentGuild: t = !1, favoritableNitroPremiumSounds: n = eg.pD } =
                    arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                l = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
                r = (0, S.bG)([ea.default], () => ea.default.getCurrentUser()),
                s = F.Ay.isPremium(r, eR.PremiumTypes.TIER_2),
                [a, o, u, c] = (0, S.yK)([g.A], () => [
                    g.A.getSounds(),
                    g.A.getFavorites(),
                    g.A.getFrequentlyUsedSoundIds(),
                    g.A.isFetching(),
                ]),
                d = (0, e_.IJ)(),
                h = (0, ej.Y)(e, !1),
                m = (0, S.yK)([ey.A], () => {
                    let e = [];
                    return (
                        h.forEach((t) => {
                            let n = ey.A.getGuild(t);
                            null != n && e.push(n);
                        }),
                        e
                    );
                }),
                f = F.Ay.canUseSoundboardEverywhere(r),
                p = (0, S.bG)([ey.A], () => ey.A.getGuild(e?.guild_id)),
                x = (0, S.bG)(
                    [eC.A],
                    () => {
                        let { canCreateExpressions: e } = (0, eS.ie)(p);
                        return e;
                    },
                    [p],
                ),
                E = i.useMemo(() => {
                    let e = new Set([
                        ...[...h, "0"].flatMap((e) => (a.get(e) ?? eg.pD).map((e) => e.soundId)),
                        ...n.map((e) => e.soundId),
                    ]);
                    return u.filter((t) => !o.has(t) && e.has(t)).slice(0, 3);
                }, [u, o, a, h, n]),
                y = (0, S.bG)([eA.Ay, eE.A, ey.A], () => {
                    let e = eA.Ay.getVoiceChannelId(),
                        t = null != e ? eE.A.getChannel(e) : null;
                    return t?.guild_id != null ? ey.A.getGuild(t.guild_id) : void 0;
                });
            (0, ex.Ay)(() => {
                !(function (e) {
                    var t;
                    if (null == e || null == ea.default.getCurrentUser()) return;
                    let n = g.A.getTopSoundboardSoundsMetadata(e);
                    if (null != n) {
                        let { topSoundsTTL: e } = n;
                        if (null == e || Date.now() < e) return;
                    }
                    eT.A.getIsFetching(e) ||
                        ((t = e),
                        (0, eN.tZ)(t) ||
                            (ev.h.dispatch({ type: "TOP_SOUNDBOARD_SOUNDS_FETCH", guildId: t }),
                            eb.Bo.get({
                                url: ek.Rsh.TOP_SOUNDBOARD_SOUNDS_FOR_GUILD(t),
                                oldFormErrors: !0,
                                rejectWithError: !0,
                            }).then(
                                (e) =>
                                    ev.h.dispatch({
                                        type: "TOP_SOUNDBOARD_SOUNDS_FETCH_SUCCESS",
                                        guildId: t,
                                        topSoundsMetadata: e.body.items
                                            .map((e) => ({ soundId: e.sound_id, rank: e.sound_rank }))
                                            .sort((e, t) => e.rank - t.rank),
                                    }),
                                () => ev.h.dispatch({ type: "TOP_SOUNDBOARD_SOUNDS_FETCH_FAILURE", guildId: t }),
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
                    ? (eM(r, a),
                      {
                          categories: r,
                          availableSounds: a.get("0") ?? eg.pD,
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
                                      key: eh.Cx.TOP_SOUNDS,
                                      categoryInfo: { type: eh.Cx.TOP_SOUNDS, guild: t },
                                      items: ew(s),
                                  });
                          })(r, y, { allSounds: a, topSoundIds: A }),
                      eO({
                          sections: r,
                          guildIds: h,
                          allSounds: a,
                          potentialSoundIdsForSection: Array.from(o),
                          sectionType: eh.Cx.FAVORITES,
                          sortSoundsFn: e_.XP,
                          additionalSounds: n,
                      }),
                      E.length > 0 &&
                          eO({
                              sections: r,
                              guildIds: h,
                              allSounds: a,
                              potentialSoundIdsForSection: E,
                              sectionType: eh.Cx.FREQUENTLY_USED,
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
                                  o = ew(a, s),
                                  u = a.length < (0, eI.fA)(t) && l,
                                  c = 0 === o.length;
                              ((u || c) && !r && o.push({ type: eh.uq.ADD_SOUND, guild: t }),
                                  (r && c) ||
                                      e.push({
                                          categoryInfo: { type: eh.Cx.GUILD, guild: t, isNitroLocked: !1 },
                                          key: t.id,
                                          items: o,
                                      }));
                          })(r, p, {
                              currentGuildHasAddPermissions: x,
                              allSounds: a,
                              filterOutEmptyCurrentGuild: t,
                              sortSoundsFn: d,
                          }),
                      f || eM(r, a),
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
                              let n = ew(i.get(e.id) ?? [], s);
                              n.length > 0 &&
                                  t.push({
                                      categoryInfo: { type: eh.Cx.GUILD, guild: e, isNitroLocked: !r },
                                      key: e.id,
                                      items: n,
                                  });
                          }
                      })({ sections: r, guilds: m, currentGuildId: p?.id, allSounds: a, hasNitro: s, sortSoundsFn: d }),
                      f && eM(r, a),
                      r.forEach((t) => {
                          t.categoryInfo.type === eh.Cx.GUILD &&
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
        })(o, { favoritableNitroPremiumSounds: en ? Y : eg.pD }, N),
        { sections: eV, searchableSounds: eW } = i.useMemo(
            () =>
                en && 0 !== Y.length
                    ? {
                          sections: (function (e, t, n) {
                              if (0 === t.length) return e;
                              let l = {
                                      key: eh.Cx.NITRO_PREMIUM,
                                      categoryInfo: { type: eh.Cx.NITRO_PREMIUM, isNitroLocked: !n },
                                      items: ew(t),
                                  },
                                  i = n
                                      ? (eP(e, eh.Cx.FREQUENTLY_USED) ?? eP(e, eh.Cx.FAVORITES))
                                      : eP(e, eh.Cx.DEFAULTS);
                              if (null == i) return n ? [l, ...e] : e;
                              let r = e.indexOf(i) + 1;
                              return [...e.slice(0, r), l, ...e.slice(r)];
                          })(eu, Y, G),
                          searchableSounds: [...eD, ...Y],
                      }
                    : { sections: eu, searchableSounds: eD },
            [eu, eD, Y, en, G],
        ),
        { isNewSound: eF, markGuildSeen: eB } = (0, eL.A)(),
        eG = i.useMemo(() => {
            let e = new Map();
            for (let { categoryInfo: t, items: n } of eV) {
                if (t.type !== eh.Cx.GUILD) continue;
                let l = n.filter((e) => e.type === eh.uq.SOUND && eF(e.sound)).length;
                l > 0 && e.set(t.guild.id, l);
            }
            return e;
        }, [eV, eF]),
        eK = eG.size > 0,
        [eq, eQ] = i.useState([]),
        e$ = i.useMemo(() => (en ? eq : eq.filter((e) => !(0, ed.LS)(e))), [eq, en]),
        eZ = i.useMemo(
            () => (z.length > 0 ? [{ key: eh.Cx.SEARCH, categoryInfo: { type: eh.Cx.SEARCH }, items: ew(e$) }] : eV),
            [eV, z.length, e$],
        ),
        eY = (0, d.RQ)((e) => e.isNitroLockedSectionVisible),
        eX = i.useMemo(() => eZ.filter((e) => e.items.length > 0), [eZ]),
        eJ = i.useMemo(
            () => eX.findLastIndex((e) => !!(0, F.Em)(e.categoryInfo) && e.categoryInfo.isNitroLocked),
            [eX],
        ),
        e0 = !G && y && -1 !== eJ,
        e1 = !G && y && -1 !== eJ,
        e3 = er.b0.useSetting(),
        e6 = i.useMemo(() => new Set(e3), [e3]),
        e8 = null == o,
        e7 = F.Ay.canUseCustomCallSounds(B),
        e4 = i.useCallback(
            (e) => {
                (e6.has(e) ? e6.delete(e) : e6.add(e), er.b0.updateSetting(Array.from(e6)));
            },
            [e6],
        ),
        e9 = i.useCallback(() => {
            (m(),
                (0, td.p)(R, {
                    upsellType: eR.e.SOUND_PICKER_SOUND_CLICKED,
                    location: { ...U, object: ek.ZSU.SOUNDBOARD_SOUND },
                }));
        }, [m, R, U]),
        te = i.useCallback(
            (e, t, n, l) => {
                if ((0, ed.LS)(e) && !en) return;
                if ((0, ed.LS)(e) && !e.available) return void e9();
                if (null != f && !p) return f(e, n);
                let i = (0, em.Ir)(B, e, o, !1);
                if (null != f && p && i) f(e, n);
                else if (!E && i && (0, em.Au)(o))
                    ((0, em.Ak)(e, o?.id ?? "", t, l),
                        q &&
                            ec.default.track(ek.HAw.SEARCH_RESULT_SELECTED, {
                                search_type: ek.I4_.SOUNDBOARD,
                                channel_id: o?.id,
                                query: z,
                                location_stack: t,
                            }));
                else {
                    if ((0, em.Ir)(B, e, o)) return;
                    y && e9();
                }
            },
            [E, B, o, y, q, z, f, p, en, e9],
        ),
        tt = i.useCallback(
            (e, t) => {
                switch (e.item.type) {
                    case eh.uq.SOUND:
                        var n;
                        let l = e?.item.index;
                        return te(e.item.sound, ((n = e.category), [...R, tA[n]]), t?.shiftKey !== !0, l);
                    case eh.uq.ADD_SOUND:
                        return (m(), tg(e.item.guild.id));
                }
            },
            [R, te, m],
        ),
        tn = i.useCallback(
            (e, t, n, i, r) => {
                let u = eX[n.sectionIndex],
                    c = y && e5(u.categoryInfo, G, a) && e0;
                return (0, l.jsx)(
                    "ul",
                    {
                        ...t,
                        className: s()(tC.a, { [tC.uL]: c }),
                        children: e.map((e, t) => {
                            var s;
                            let a =
                                e.item.type === eh.uq.SOUND
                                    ? `sound-${e.item.sound.soundId}`
                                    : `add-sound-${e.item.guild.id}`;
                            return (0, l.jsx)(
                                ty,
                                {
                                    descriptor: e,
                                    soundButtonProps: {
                                        channel: o,
                                        interactive: e8 ? e7 : !H,
                                        forceSecondaryActions: !0,
                                        analyticsLocations: ((s = e.category), [...R, tA[s]]),
                                    },
                                    rowIndex: n.rowIndex,
                                    columnIndex: t,
                                    isUsingKeyboardNavigation: n.isUsingKeyboardNavigation,
                                    suppressPlaySound: E,
                                    getItemProps: i,
                                    onSelectItem: tt,
                                    onItemMouseEnter: r,
                                    buttonOverlay: A,
                                    isNitroLocked: c,
                                    showLockForDisabledSound: y,
                                    inExpressionPicker: T,
                                    isNew: eK && e.item.type === eh.uq.SOUND && eF(e.item.sound),
                                },
                                a,
                            );
                        }),
                    },
                    `row-${t["aria-rowindex"]}`,
                );
            },
            [eX, y, G, a, E, tt, o, e8, e7, H, R, A, e0, T, eK, eF],
        ),
        tl = i.useCallback(
            (e, t) => {
                if (e <= 0 || !y) return !1;
                let n = eX[e],
                    l = eX[e - 1],
                    i = e5(n.categoryInfo, G, t),
                    r = e5(l.categoryInfo, G, t);
                return i && !r;
            },
            [eX, y, G],
        ),
        ti = i.useCallback(() => {
            null != g.A.getSoundById("3") && e9();
        }, [e9]),
        tr = i.useCallback(() => {
            let e = (0, F.Dd)(eR.PremiumTypes.TIER_2);
            return ez.intl.format(ez.t["tw/SSq"], { nitroTierName: e, onClick: ti });
        }, [ti]),
        ts = i.useCallback((e) => (tl(e, a) ? 65 : 32), [a, tl]),
        ta = i.useCallback(
            (e) => {
                let t = e === eX.length - 1;
                return e1 && t ? 70 : e0 && e === eJ ? 20 : 0;
            },
            [eX.length, e0, e1, eJ],
        ),
        to = i.useCallback((e, t) => (0, l.jsx)("div", { children: t }, e), []),
        tu = i.useCallback(
            (e, t) => {
                let n = `${e.key}`,
                    i = y && e5(e.categoryInfo, G, a),
                    r = tl(t, a),
                    s = e6.has(n),
                    { categoryInfo: o } = e,
                    u = o.type === eh.Cx.GUILD && eG.has(o.guild.id) ? o.guild.id : null;
                return (0, l.jsx)(
                    tb,
                    {
                        categoryInfo: e.categoryInfo,
                        toggleCollapsed: function () {
                            (ec.default.track(ek.HAw.EXPRESSION_PICKER_CATEGORY_COLLAPSE_TOGGLED, {
                                location: { page: ek.liQ.SOUNDBOARD_POPOUT },
                                tab: eH.kx.SOUNDBOARD,
                                guild_id: a ?? null,
                                collapsed: !s,
                                sticker_pack_id: null,
                                num_expressions: e.items.length,
                            }),
                                e4(n));
                        },
                        collapsed: s,
                        isSectionNitroLocked: i && e0,
                        showNitroDivider: r && e0,
                        showNewBadge: eK && null != u,
                        onNewSoundsSeen: null == u || s ? void 0 : () => eB(u),
                    },
                    `header-${n}`,
                );
            },
            [e6, e4, a, tl, y, G, e0, eG, eK, eB],
        ),
        th = i.useCallback(
            (e, t) => {
                let n = t === eX.length - 1,
                    i = t === eJ;
                return e1 && n
                    ? (0, l.jsx)("div", { className: s()(tC.Lk, { [tC.Ns]: i }) })
                    : e0 && t === eJ
                      ? (0, l.jsx)("div", { className: s()(tC.a3, { [tC.Ns]: i }) })
                      : null;
            },
            [eJ, e0, e1, eX.length],
        ),
        tm = i.useCallback((e) => eQ((0, ep.lG)(e, eW, B, o, R)), [o, B, eW, R]),
        tf = i.useCallback(
            (e) => {
                (0, _.L3)(e, async () => {
                    let { default: e } = await n.e(702894).then(n.bind(n, 507773));
                    return (t) => (0, l.jsx)(e, { sourceAnalyticsLocations: R, ...t });
                });
            },
            [R],
        ),
        tp = i.useCallback(
            () =>
                T
                    ? (0, l.jsx)(ee.Gq, {
                          renderPopout: () => (0, l.jsx)(ee.qn, {}),
                          tooltipText: ez.intl.string(ez.t["19lt24"]),
                          position: "top",
                          clickableClassName: s()(tC.Jm, tC.Zz),
                          children: (0, l.jsx)(j.VoiceNormalIcon, {
                              size: "md",
                              color: "currentColor",
                              className: tC.By,
                          }),
                      })
                    : (0, l.jsx)(v.D, {
                          tabIndex: 0,
                          className: tC.Jm,
                          onClick: tf,
                          "aria-label": ez.intl.string(ez.t.wQKOBb),
                          children: (0, l.jsx)(tN, { className: tC.By }),
                      }),
            [T, tf],
        ),
        tx = i.useCallback(
            (e, t) =>
                (0, l.jsx)(e2, {
                    soundboardListRef: e,
                    soundsGrid: t,
                    categories: eV,
                    shouldUpsellLockedCategories: e0,
                    listPadding: I,
                    guildId: a,
                    inExpressionPicker: T,
                    newSoundCountByGuildId: eK ? eG : void 0,
                    isNewSound: eF,
                    getSectionHeaderHeight: ts,
                }),
            [eV, I, e0, a, T, eK, eG, eF, ts],
        ),
        tS = i.useCallback(() => {
            let e = (0, J.qD)();
            return (0, F.LE)(e, eR.pe.TIER_2) ?? ez.intl.string(ez.t.pj0XBN);
        }, []);
    i.useEffect(() => {
        e1 &&
            eY &&
            ec.default.track(ek.HAw.PREMIUM_UPSELL_VIEWED, {
                type: eR.e.SOUNDBOARD_PICKER_FLOATING_UPSELL,
                location: U,
                location_stack: M,
                sku_id: F.Ay.getSkuIdForPremiumType(eR.PremiumTypes.TIER_2),
                voice_guild_id: es.A.getGuildId() ?? null,
            });
    }, [U, M, e1, eY]);
    let tE = i.useCallback(
            () =>
                e1
                    ? (0, l.jsx)(et.d, {
                          showUpsell: eY,
                          text: tr(),
                          button: tS(),
                          buttonAnalyticsObject: { section: ek.JJy.SOUND_PICKER_FLOATING_UPSELL },
                          leadingAction: (0, l.jsx)(el.l, {
                              size: "sm",
                              className: tC.ij,
                              location: u.A.PREMIUM_WISHLIST_SOUNDBOARD_UPSELL,
                              forceDarkTheme: !0,
                          }),
                      })
                    : null,
            [tr, tS, e1, eY],
        ),
        tI = i.useCallback(
            (e) =>
                e?.item.type === eh.uq.SOUND
                    ? (0, l.jsx)(tc, { closePicker: m, soundboardSound: e?.item.sound ?? null })
                    : null,
            [m],
        ),
        tT = (0, S.bG)([es.A], () => es.A.getMediaSessionId());
    return (
        (0, O.A)({
            type: x.ImpressionTypes.POPOUT,
            name: x.ImpressionNames.SOUNDBOARD_POPOUT,
            properties: {
                source: k,
                guild_id: a,
                media_session_id: tT,
                available_custom_sounds_count: eU.unlockedCustomSoundCount,
                unavailable_custom_sounds_count: eU.lockedCustomSoundCount,
                favorite_sounds_count: eU.favoriteSoundCount,
                type: eg.c4.FULL_PICKER,
            },
        }),
        (0, l.jsxs)(l.Fragment, {
            children: [
                null != V
                    ? (0, l.jsx)(ei.A, {
                          title: ez.intl.string(T ? ez.t.rZEEvU : ez.t.jGDYF0),
                          description: ez.intl.string(T ? ez.t.ZPNG5A : ez.t["grL/hg"]),
                          analyticsLocationSection: ek.JJy.SOUNDBOARD_SOUND_PICKER_UPSELL,
                          upsellViewedTrackingData: {
                              type: eR.e.SOUND_PICKER_SOUND_CLICKED,
                              is_external: !0,
                              location: { ...U, object: ek.ZSU.SOUNDBOARD_SOUND },
                              location_stack: M,
                              sku_id: F.Ay.getSkuIdForPremiumType(eR.PremiumTypes.TIER_2),
                              voice_guild_id: es.A.getGuildId(),
                          },
                          onClose: () => W(null),
                          onUpsellClicked: m,
                      })
                    : void 0,
                (0, l.jsx)(X, {
                    categories: eX,
                    collapsedCategories: e6,
                    containerWidth: h,
                    store: D.LW,
                    onSelectItem: tt,
                    onSearchExpressions: tm,
                    hasSearchResults: e$.length > 0,
                    defaultSearchPlaceholder: ez.intl.string(ez.t.sKt3xS),
                    renderRow: tn,
                    renderSectionHeader: tu,
                    renderSectionFooter: th,
                    renderSection: to,
                    renderCategoryList: tx,
                    renderHeaderAccessories: tp,
                    rowHeight: 48,
                    sectionHeaderHeight: ts,
                    sectionFooterHeight: ta,
                    itemNodeWidth: 150,
                    gridNavigatorId: Q,
                    renderEmptySearchState: tv,
                    renderInspector: tI,
                    gridNotice: C,
                    renderHeader: b,
                    renderUpsell: tE,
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
