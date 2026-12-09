n.d(t, { A: () => eH });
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
    P = n(724511),
    O = n(850992),
    w = n(887695),
    L = n(435558),
    M = n(962125),
    D = n(927578),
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
                onScroll: y,
                ref: A,
            } = e,
            C = i.useRef(!1),
            I = i.useRef(null),
            b = (0, d.RQ)((e) => e.searchQuery),
            v = n.useStore((e) => e.activeCategoryIndex),
            N = i.useMemo(
                () =>
                    t.map((e) =>
                        (0, D.Em)(e.categoryInfo)
                            ? { isNitroLocked: e.categoryInfo.isNitroLocked }
                            : { isNitroLocked: !1 },
                    ),
                [t],
            ),
            k = (0, w.Fk)({
                activeCategoryIndex: v,
                isScrolling: C,
                listRef: I,
                onActiveCategoryIndexChange: n.setActiveCategoryIndex,
                scrollOffset: 20,
                searchQuery: b,
            }),
            T = i.useCallback(
                (e) => {
                    (k(e),
                        W({
                            listRef: I,
                            searchQuery: b,
                            nitroLockedSectionStates: N,
                            scrollTop: e,
                            sectionHeaderHeight: x,
                            sectionFooterHeight: S,
                        }),
                        y?.(e));
                },
                [k, b, N, x, S, y],
            );
        return (
            i.useEffect(() => {
                null != I.current && T(I.current.getScrollerNode()?.scrollTop ?? 0);
            }, [T, I]),
            (0, w.FV)({ searchQuery: b, activeCategoryIndex: v, listRef: I }),
            i.useImperativeHandle(
                A,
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
                className: V.i,
                children: [
                    b.length > 0 && !r && null != f
                        ? f()
                        : (0, l.jsx)(M.A, {
                              role: "none presentation",
                              listPadding: s,
                              onScroll: T,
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
                              ref: I,
                          }),
                    E?.(),
                    h?.(),
                ],
            })
        );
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
            renderHeader: P,
            renderUpsell: O,
            expressionsListRef: L,
        } = e,
        M = i.useRef(null),
        D = i.useRef(null),
        U = 0 === t.length,
        V = (0, d.RQ)((e) => e.searchQuery),
        W = s.useStore((e) => e.inspectedExpressionPosition),
        K = (0, w.oV)({ gridWrapperRef: M, containerWidth: r, showingEmptyState: U }),
        {
            expressionsGrid: H,
            rowCount: z,
            rowCountBySection: q,
            columnCounts: Q,
            gutterWidth: $,
        } = (0, w.se)({
            categories: t,
            collapsedCategories: n,
            gridWidth: K,
            listPaddingRight: k,
            itemNodeWidth: N,
            itemNodeMargin: T,
        }),
        {
            getItemProps: Z,
            getRowProps: X,
            gridContainerProps: Y,
            handleGridContainerKeyDown: J,
            isUsingKeyboardNavigation: ee,
        } = (0, w.JZ)({
            columnCounts: Q,
            expressionsListRef: L,
            expressionsGrid: H,
            onSelectItem: a,
            store: s,
            gridNavigatorId: _,
        }),
        et = i.useCallback(
            (e, t) =>
                p(
                    H[e],
                    X(e),
                    {
                        isUsingKeyboardNavigation: ee.current,
                        gutterWidth: $,
                        rowIndex: e,
                        totalRowCount: z,
                        sectionIndex: t.sectionIndex,
                    },
                    (t) => Z(e, t),
                    (t) => s.setInspectedExpressionPosition(t, e),
                ),
            [H, Z, X, $, ee, p, s, z],
        ),
        en = i.useCallback((e) => x?.(t[e], e), [t, x]),
        el = i.useCallback((e) => S?.(t[e], e), [t, S]),
        ei = i.useCallback(() => E?.(H?.[W.rowIndex]?.[W.columnIndex]), [H, W.columnIndex, W.rowIndex, E]);
    (i.useEffect(() => {
        o(V);
    }, [o, V]),
        i.useEffect(() => {
            s.setBottomPosition(M.current?.getBoundingClientRect().bottom ?? null);
        }),
        i.useEffect(() => s.resetStoreState, [s.resetStoreState]),
        i.useLayoutEffect(() => {
            D.current?.focus();
        }, []));
    let er = (0, l.jsxs)(l.Fragment, {
        children: [
            (0, l.jsx)(B.A, {
                ref: D,
                store: s,
                hasSendableExpressions: !0,
                onKeyDown: J,
                expressionsListRef: L,
                gridNavigatorId: _,
                defaultSearchPlaceholder: h,
                emptySearchPlaceholder: f,
            }),
            C?.(),
        ],
    });
    return (0, l.jsxs)(l.Fragment, {
        children: [
            null != P ? P(er) : (0, l.jsxs)("div", { className: G.wx, children: [" ", er, " "] }),
            U && null != m
                ? m(G.p$)
                : (0, l.jsxs)(l.Fragment, {
                      children: [
                          A(L, H),
                          null != R && (0, l.jsx)("div", { className: G.Eb, children: R }),
                          (0, l.jsx)("div", {
                              ref: M,
                              className: G.AD,
                              id: _,
                              ...Y,
                              children:
                                  null != K
                                      ? (0, l.jsx)(F, {
                                            categories: t,
                                            ref: L,
                                            store: s,
                                            hasSearchResults: c,
                                            listPadding: j,
                                            renderRow: et,
                                            renderSection: g,
                                            renderSectionHeader: null != x ? en : void 0,
                                            renderSectionFooter: null != S ? el : void 0,
                                            renderInspector: null != E ? ei : void 0,
                                            renderEmptySearchState: y,
                                            rowCount: z,
                                            rowCountBySection: q,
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
var H = n(89366),
    z = n(456086),
    q = n(202639),
    Q = n(414872),
    $ = n(521440),
    Z = n(401507),
    X = n(253932),
    Y = n(495867),
    J = n(977997),
    ee = n(147925),
    et = n(129230),
    en = n(942875),
    el = n(209932),
    ei = n(807348),
    er = n(123741),
    es = n(147472),
    ea = n(895220),
    eo = n(105415),
    eu = n(258204),
    ec = n(114028),
    ed = n(164636),
    eh = n(554146),
    ef = n(191023),
    em = n(192308),
    ep = n(28863),
    eg = n(695366),
    ex = n(834730),
    eS = n(789645),
    eE = n(565645),
    ey = n(775602),
    eA = n(826673),
    eC = n(371680),
    eI = n(71393),
    eb = n(532624),
    ev = n(531685),
    eN = n(723702),
    ek = n(350535),
    eT = n(652215),
    ej = n(792996),
    e_ = n(115023);
function eR(e) {
    let { soundboardSound: t, closePicker: i } = e,
        r = (0, d.RQ)((e) => e.searchQuery),
        s = (0, ed.bG)([el.A], () => null != t && el.A.isFavoriteSound(t.soundId)),
        a = (0, ed.bG)([eI.A], () => eI.A.getGuild(t?.guildId)),
        o = (0, ed.bG)([ey.Ay], () => ey.Ay.useReducedMotion, []),
        u = (0, ed.bG)([ev.A], () => ev.A.isFocused()),
        c = (0, ed.bG)([eb.Ay], () => eb.Ay.getKeybindForAction(eT.hCu.SOUNDBOARD_HOLD));
    if (null != t && r.length > 0)
        return (0, l.jsx)(eC.A, {
            graphicPrimary:
                null != t.emojiId || null != t.emojiName
                    ? (0, l.jsx)(eE.A, { emojiId: t.emojiId, emojiName: t.emojiName, className: e_.Zg })
                    : (0, l.jsx)(ef.ImageIcon, { size: "md", color: "currentColor", className: e_.Zg }),
            graphicSecondary: null != a ? (0, l.jsx)(P.A, { guild: a, shouldAnimate: !o && u }) : null,
            titlePrimary: (0, en._9)(t),
            titleSecondary: a?.name,
            isFavorite: s,
        });
    function h() {
        (i(),
            (0, em.mM)(async () => {
                let { default: e } = await Promise.all([n.e(161411), n.e(498640), n.e(454085), n.e(912618)]).then(
                    n.bind(n, 29681),
                );
                return (t) => (0, l.jsx)(e, { ...t });
            }));
    }
    let f = (0, eA.k8)(eh.M.SOUNDBOARD_KEYBIND_TIP),
        m =
            null != c && (0, eN.uF)() && !f
                ? ej.intl.format(ej.t.udMTth, {
                      keybind: (0, ek.dI)(c.shortcut, !0),
                      openSettingsHook: (e, t) => (0, l.jsx)(ep.Anchor, { onClick: h, children: e }, t),
                  })
                : null;
    return null == m
        ? null
        : (0, l.jsxs)("div", {
              className: e_.g,
              children: [
                  (0, l.jsx)(eg.CircleErrorIcon, {
                      size: "custom",
                      width: 20,
                      height: 20,
                      color: "currentColor",
                      className: e_.QW,
                  }),
                  (0, l.jsx)(ex.E, { variant: "body-sm/medium", color: "text-default", className: e_.L5, children: m }),
                  (0, l.jsx)(C.D, {
                      className: e_.b,
                      onClick: function () {
                          return (0, eA.Dr)(eh.M.SOUNDBOARD_KEYBIND_TIP);
                      },
                      children: (0, l.jsx)(eS.XSmallIcon, { size: "xs", color: "currentColor" }),
                  }),
              ],
          });
}
var eP = n(314836),
    eO = n(148866),
    ew = n(980504),
    eL = n(698279),
    eM = n(682901),
    eD = n(130496),
    eU = n(635799);
function eV(e) {
    let { onSeen: t } = e,
        n = (0, _.A)({ onVisible: t, minTimeVisibleMs: 500 });
    return (0, l.jsx)("div", { ref: n, "aria-hidden": !0 });
}
function eW(e) {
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
            a && (0, l.jsx)(Q.A, { className: eU.yH }),
            (0, l.jsxs)("div", {
                className: s()(eU.hd, { [eU.Jb]: r, [eU.VD]: r }),
                children: [
                    (0, l.jsx)(C.D, {
                        className: eU.bV,
                        onClick: i,
                        onKeyDown: (e) => e.stopPropagation(),
                        "aria-expanded": !n,
                        children: (0, l.jsxs)("div", {
                            className: eU.M2,
                            children: [
                                (function () {
                                    switch (t.type) {
                                        case ei.Cx.FAVORITES:
                                            return (0, l.jsx)(g.StarIcon, {
                                                size: "xs",
                                                color: "currentColor",
                                                className: eU.nr,
                                            });
                                        case ei.Cx.FREQUENTLY_USED:
                                            return (0, l.jsx)(x.ClockIcon, {
                                                size: "xs",
                                                color: "currentColor",
                                                className: eU.nr,
                                            });
                                        case ei.Cx.GUILD:
                                            return (0, l.jsx)(P.A, { guild: t.guild, height: 16, width: 16 });
                                        case ei.Cx.DEFAULTS:
                                            return (0, l.jsx)(S.ClydeIcon, {
                                                size: "custom",
                                                width: 28,
                                                height: 28,
                                                color: "currentColor",
                                                className: eU.nr,
                                            });
                                        case ei.Cx.NITRO_PREMIUM:
                                            return (0, l.jsx)(E.NitroWheelIcon, {
                                                size: "custom",
                                                width: 14,
                                                height: 14,
                                                color: "currentColor",
                                                className: eU.nr,
                                            });
                                        case ei.Cx.SEARCH:
                                            return (0, l.jsx)(y.MagnifyingGlassIcon, {
                                                size: "md",
                                                color: "currentColor",
                                                className: eU.nr,
                                            });
                                        case ei.Cx.TOP_SOUNDS:
                                            return (0, l.jsx)(A.TrophyIcon, {
                                                size: "xs",
                                                color: "currentColor",
                                                className: eU.nr,
                                            });
                                    }
                                })(),
                                (0, l.jsx)(I.D, {
                                    variant: "body-sm/semibold",
                                    color: "none",
                                    className: eU.Gf,
                                    children: (function () {
                                        switch (t.type) {
                                            case ei.Cx.FAVORITES:
                                                return ej.intl.string(ej.t.k8fFjp);
                                            case ei.Cx.FREQUENTLY_USED:
                                                return ej.intl.string(ej.t["+cGVV6"]);
                                            case ei.Cx.GUILD:
                                                return t.guild.name;
                                            case ei.Cx.DEFAULTS:
                                                return ej.intl.string(ej.t.Rtvk9X);
                                            case ei.Cx.NITRO_PREMIUM:
                                                return ej.intl.string(eD.default.Nws1CD);
                                            case ei.Cx.SEARCH:
                                                return ej.intl.string(ej.t["zkoeq/"]);
                                            case ei.Cx.TOP_SOUNDS:
                                                return ej.intl.formatToPlainString(ej.t.GXs41w, {
                                                    guildName: t.guild.name,
                                                });
                                        }
                                    })(),
                                }),
                                t.type === ei.Cx.NITRO_PREMIUM &&
                                    (0, l.jsx)("span", {
                                        className: eU.Ad,
                                        children: (0, l.jsx)(b.E, { type: "beta", variant: "primary" }),
                                    }),
                                o &&
                                    (0, l.jsx)("span", {
                                        className: eU.Ad,
                                        children: (0, l.jsx)(b.E, { type: "new", variant: "primary" }),
                                    }),
                                (0, l.jsx)(ee.A, {
                                    className: eU.nr,
                                    direction: n ? ee.A.Directions.RIGHT : ee.A.Directions.DOWN,
                                }),
                            ],
                        }),
                    }),
                    null != u && (0, l.jsx)(eV, { onSeen: u }),
                ],
            }),
        ],
    });
}
function eF() {
    return (0, l.jsx)(T.A, { message: ej.intl.string(ej.t.bgDdNK) });
}
function eB(e) {
    let { className: t } = e,
        n = (0, p.bG)([el.A], () => el.A.isSoundboardVolumeMuted()) ? v.VoiceXIcon : N.VoiceNormalIcon;
    return (0, l.jsx)(n, { size: "md", color: "currentColor", className: t });
}
function eG(e) {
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
            inExpressionPicker: b,
            analyticsSource: v,
            opensAtNitroSoundsSection: T = !1,
        } = e,
        { analyticsLocations: _ } = (0, c.Ay)(u.A.PREMIUM_UPSELL),
        [P, w] = i.useState(null),
        L = (0, R.GV)(),
        M = !I && null == h,
        { placement: U } = er.fe.useConfig({ location: ew.K1 }, { autoTrackExposure: M }),
        V = (0, ea.A)(ew.K1),
        W = M && U !== er.XQ.OFF,
        {
            analyticsLocations: F,
            analyticsLocation: B,
            currentUser: G,
            handleSelectItem: Q,
            openPremiumUpsellForSound: ee,
        } = (0, eO.A)({
            channel: r,
            onClose: o,
            onSelect: h,
            shouldValidateSelectedSound: f,
            suppressPlaySound: g,
            shouldShowLockedSounds: x,
            shouldIncludeNitroPremiumSounds: W,
        }),
        ed = (0, D.TW)(G, eM.PremiumTypes.TIER_2),
        eh = (0, p.bG)([J.A], () => J.A.getVoiceState(t, G?.id ?? "")),
        ef = eh?.selfDeaf || eh?.mute || eh?.suppress,
        em = (0, d.RQ)((e) => e.searchQuery),
        {
            categories: ep,
            availableSounds: eg,
            soundCounts: ex,
            isFetching: eS,
        } = (0, eo.Ay)(r, { favoritableNitroPremiumSounds: W ? V : ew.pD }, I),
        { sections: eE, searchableSounds: ey } = i.useMemo(
            () =>
                W && 0 !== V.length
                    ? { sections: (0, eo.Er)(ep, V, ed), searchableSounds: [...eg, ...V] }
                    : { sections: ep, searchableSounds: eg },
            [ep, eg, V, W, ed],
        ),
        { isNewSound: eA, markGuildSeen: eC } = (0, eu.A)(),
        eI = i.useMemo(() => {
            let e = new Map();
            for (let { categoryInfo: t, items: n } of eE) {
                if (t.type !== ei.Cx.GUILD) continue;
                let l = n.filter((e) => e.type === ei.uq.SOUND && eA(e.sound)).length;
                l > 0 && e.set(t.guild.id, l);
            }
            return e;
        }, [eE, eA]),
        eb = eI.size > 0,
        [ev, eN] = i.useState([]),
        ek = i.useMemo(() => (W ? ev : ev.filter((e) => !(0, en.LS)(e))), [ev, W]),
        e_ = (0, eo.Ip)(eE, ek, em),
        eD = (0, d.RQ)((e) => e.isNitroLockedSectionVisible),
        eV = i.useMemo(() => e_.filter((e) => e.items.length > 0), [e_]),
        eG = eV.findIndex((e) => {
            let { categoryInfo: t } = e;
            return t.type === ei.Cx.NITRO_PREMIUM;
        }),
        [eK, eH] = i.useState(T);
    eK && !eS && "" === em && (eH(!1), eG >= 0 && O.LW.setActiveCategoryIndex(eG));
    let ez = i.useMemo(
            () => eV.findLastIndex((e) => !!(0, D.Em)(e.categoryInfo) && e.categoryInfo.isNitroLocked),
            [eV],
        ),
        eq = !ed && x && -1 !== ez,
        eQ = !ed && x && -1 !== ez,
        e$ = X.b0.useSetting(),
        eZ = i.useMemo(() => new Set(e$), [e$]),
        eX = null == r,
        eY = D.Ay.canUseCustomCallSounds(G),
        eJ = i.useCallback(
            (e) => {
                (eZ.has(e) ? eZ.delete(e) : eZ.add(e), X.b0.updateSetting(Array.from(eZ)));
            },
            [eZ],
        ),
        e0 = i.useRef(null),
        e1 = i.useCallback(
            (e, n, i, a, o) => {
                let u = eV[i.sectionIndex],
                    c = x && (0, ec.B)(u.categoryInfo, ed, t) && eq;
                return (0, l.jsx)(
                    "ul",
                    {
                        ...n,
                        className: s()(eU.a, { [eU.uL]: c }),
                        children: e.map((e, t) => {
                            let n =
                                e.item.type === ei.uq.SOUND
                                    ? `sound-${e.item.sound.soundId}`
                                    : `add-sound-${e.item.guild.id}`;
                            return (0, l.jsx)(
                                eP.A,
                                {
                                    descriptor: e,
                                    soundButtonProps: {
                                        channel: r,
                                        interactive: eX ? eY : !ef,
                                        forceSecondaryActions: !0,
                                        analyticsLocations: (0, eO.M)(F, e.category),
                                    },
                                    rowIndex: i.rowIndex,
                                    columnIndex: t,
                                    isUsingKeyboardNavigation: i.isUsingKeyboardNavigation,
                                    suppressPlaySound: g,
                                    getItemProps: a,
                                    onSelectItem: Q,
                                    onItemMouseEnter: o,
                                    buttonOverlay: E,
                                    isNitroLocked: c,
                                    showLockForDisabledSound: x,
                                    inExpressionPicker: b,
                                    isNew: eb && e.item.type === ei.uq.SOUND && eA(e.item.sound),
                                },
                                n,
                            );
                        }),
                    },
                    `row-${n["aria-rowindex"]}`,
                );
            },
            [eV, x, ed, t, g, Q, r, eX, eY, ef, F, E, eq, b, eb, eA],
        ),
        e2 = i.useCallback(
            (e, t) => {
                if (e <= 0 || !x) return !1;
                let n = eV[e],
                    l = eV[e - 1],
                    i = (0, ec.B)(n.categoryInfo, ed, t),
                    r = (0, ec.B)(l.categoryInfo, ed, t);
                return i && !r;
            },
            [eV, x, ed],
        ),
        e5 = i.useCallback(() => {
            null != el.A.getSoundById("3") && ee();
        }, [ee]),
        e8 = i.useCallback(() => {
            let e = (0, D.Dd)(eM.PremiumTypes.TIER_2);
            return ej.intl.format(ej.t["tw/SSq"], { nitroTierName: e, onClick: e5 });
        }, [e5]),
        e3 = i.useCallback((e) => (e2(e, t) ? 65 : 32), [t, e2]),
        e6 = i.useCallback(
            (e) => {
                let t = e === eV.length - 1;
                return eQ && t ? 70 : eq && e === ez ? 20 : 0;
            },
            [eV.length, eq, eQ, ez],
        ),
        e7 = i.useCallback((e, t) => (0, l.jsx)("div", { children: t }, e), []),
        e9 = i.useCallback(
            (e, n) => {
                let i = `${e.key}`,
                    r = x && (0, ec.B)(e.categoryInfo, ed, t),
                    s = e2(n, t),
                    a = eZ.has(i),
                    { categoryInfo: o } = e,
                    u = o.type === ei.Cx.GUILD && eI.has(o.guild.id) ? o.guild.id : null;
                return (0, l.jsx)(
                    eW,
                    {
                        categoryInfo: e.categoryInfo,
                        toggleCollapsed: function () {
                            (et.default.track(eT.HAw.EXPRESSION_PICKER_CATEGORY_COLLAPSE_TOGGLED, {
                                location: { page: eT.liQ.SOUNDBOARD_POPOUT },
                                tab: eL.kx.SOUNDBOARD,
                                guild_id: t ?? null,
                                collapsed: !a,
                                sticker_pack_id: null,
                                num_expressions: e.items.length,
                            }),
                                eJ(i));
                        },
                        collapsed: a,
                        isSectionNitroLocked: r && eq,
                        showNitroDivider: s && eq,
                        showNewBadge: eb && null != u,
                        onNewSoundsSeen: null == u || a ? void 0 : () => eC(u),
                    },
                    `header-${i}`,
                );
            },
            [eZ, eJ, t, e2, x, ed, eq, eI, eb, eC],
        ),
        e4 = i.useCallback(
            (e, t) => {
                let n = t === eV.length - 1,
                    i = t === ez;
                return eQ && n
                    ? (0, l.jsx)("div", { className: s()(eU.Lk, { [eU.Ns]: i }) })
                    : eq && t === ez
                      ? (0, l.jsx)("div", { className: s()(eU.a3, { [eU.Ns]: i }) })
                      : null;
            },
            [ez, eq, eQ, eV.length],
        ),
        te = i.useCallback((e) => eN((0, es.lG)(e, ey, G, r, F)), [r, G, ey, F]),
        tt = i.useCallback(
            (e) => {
                (0, k.L3)(e, async () => {
                    let { default: e } = await n.e(702894).then(n.bind(n, 507773));
                    return (t) => (0, l.jsx)(e, { sourceAnalyticsLocations: F, ...t });
                });
            },
            [F],
        ),
        tn = i.useCallback(
            () =>
                b
                    ? (0, l.jsx)(z.Gq, {
                          renderPopout: () => (0, l.jsx)(z.qn, {}),
                          tooltipText: ej.intl.string(ej.t["19lt24"]),
                          position: "top",
                          clickableClassName: s()(eU.Jm, eU.Zz),
                          children: (0, l.jsx)(N.VoiceNormalIcon, {
                              size: "md",
                              color: "currentColor",
                              className: eU.By,
                          }),
                      })
                    : (0, l.jsx)(C.D, {
                          tabIndex: 0,
                          className: eU.Jm,
                          onClick: tt,
                          "aria-label": ej.intl.string(ej.t.wQKOBb),
                          children: (0, l.jsx)(eB, { className: eU.By }),
                      }),
            [b, tt],
        ),
        tl = i.useCallback(
            (e, n) =>
                (0, l.jsx)(ec.A, {
                    soundboardListRef: e,
                    soundsGrid: n,
                    categories: eE,
                    shouldUpsellLockedCategories: eq,
                    listPadding: y,
                    guildId: t,
                    inExpressionPicker: b,
                    newSoundCountByGuildId: eb ? eI : void 0,
                    isNewSound: eA,
                    getSectionHeaderHeight: e3,
                }),
            [eE, y, eq, t, b, eb, eI, eA, e3],
        ),
        ti = i.useCallback(() => {
            let e = (0, H.qD)();
            return (0, D.LE)(e, eM.pe.TIER_2) ?? ej.intl.string(ej.t.pj0XBN);
        }, []);
    i.useEffect(() => {
        eQ &&
            eD &&
            et.default.track(eT.HAw.PREMIUM_UPSELL_VIEWED, {
                type: eM.e.SOUNDBOARD_PICKER_FLOATING_UPSELL,
                location: B,
                location_stack: _,
                sku_id: D.Ay.getSkuIdForPremiumType(eM.PremiumTypes.TIER_2),
                voice_guild_id: Y.A.getGuildId() ?? null,
            });
    }, [B, _, eQ, eD]);
    let tr = i.useCallback(
            () =>
                eQ
                    ? (0, l.jsx)(q.d, {
                          showUpsell: eD,
                          text: e8(),
                          button: ti(),
                          buttonAnalyticsObject: { section: eT.JJy.SOUND_PICKER_FLOATING_UPSELL },
                          leadingAction: (0, l.jsx)($.l, {
                              size: "sm",
                              className: eU.ij,
                              location: u.A.PREMIUM_WISHLIST_SOUNDBOARD_UPSELL,
                              forceDarkTheme: !0,
                          }),
                      })
                    : null,
            [e8, ti, eQ, eD],
        ),
        ts = i.useCallback(
            (e) =>
                e?.item.type === ei.uq.SOUND
                    ? (0, l.jsx)(eR, { closePicker: o, soundboardSound: e?.item.sound ?? null })
                    : null,
            [o],
        ),
        ta = (0, p.bG)([Y.A], () => Y.A.getMediaSessionId());
    return ((0, j.A)({
        type: m.ImpressionTypes.POPOUT,
        name: m.ImpressionNames.SOUNDBOARD_POPOUT,
        properties: {
            source: v,
            guild_id: t,
            media_session_id: ta,
            available_custom_sounds_count: ex.unlockedCustomSoundCount,
            unavailable_custom_sounds_count: ex.lockedCustomSoundCount,
            favorite_sounds_count: ex.favoriteSoundCount,
            type: ew.c4.FULL_PICKER,
        },
    }),
    eK)
        ? null
        : (0, l.jsxs)(l.Fragment, {
              children: [
                  null != P
                      ? (0, l.jsx)(Z.A, {
                            title: ej.intl.string(b ? ej.t.rZEEvU : ej.t.jGDYF0),
                            description: ej.intl.string(b ? ej.t.ZPNG5A : ej.t["grL/hg"]),
                            analyticsLocationSection: eT.JJy.SOUNDBOARD_SOUND_PICKER_UPSELL,
                            upsellViewedTrackingData: {
                                type: eM.e.SOUND_PICKER_SOUND_CLICKED,
                                is_external: !0,
                                location: { ...B, object: eT.ZSU.SOUNDBOARD_SOUND },
                                location_stack: _,
                                sku_id: D.Ay.getSkuIdForPremiumType(eM.PremiumTypes.TIER_2),
                                voice_guild_id: Y.A.getGuildId(),
                            },
                            onClose: () => w(null),
                            onUpsellClicked: o,
                        })
                      : void 0,
                  (0, l.jsx)(K, {
                      categories: eV,
                      collapsedCategories: eZ,
                      containerWidth: a,
                      store: O.LW,
                      onSelectItem: Q,
                      onSearchExpressions: te,
                      hasSearchResults: ek.length > 0,
                      defaultSearchPlaceholder: ej.intl.string(ej.t.sKt3xS),
                      renderRow: e1,
                      renderSectionHeader: e9,
                      renderSectionFooter: e4,
                      renderSection: e7,
                      renderCategoryList: tl,
                      renderHeaderAccessories: tn,
                      rowHeight: 48,
                      sectionHeaderHeight: e3,
                      sectionFooterHeight: e6,
                      itemNodeWidth: 150,
                      gridNavigatorId: L,
                      renderEmptySearchState: eF,
                      renderInspector: ts,
                      gridNotice: S,
                      renderHeader: A,
                      renderUpsell: tr,
                      expressionsListRef: e0,
                  }),
              ],
          });
}
var eK = n(70317);
function eH(e) {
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
            showEchoes: N = !1,
            opensAtNitroSoundsSection: k,
        } = e,
        { fetching: T, maybeFetchData: j } = (0, f.A)(),
        { analyticsLocations: _ } = (0, c.Ay)(u.A.SOUNDBOARD_POPOUT),
        R = A ? void 0 : { height: 520 };
    return (
        i.useEffect(() => {
            j();
        }, [j]),
        i.useEffect(() => {
            A || (0, d.Ri)("");
        }, [A]),
        (0, l.jsx)(c.f5, {
            value: _,
            children: (0, l.jsxs)(a.l, {
                style: R,
                className: s()(eK.Nz, { [eK.Bg]: T, [eK.yV]: A }),
                children: [
                    N && null != t && n?.id != null ? (0, l.jsx)(h.A, { guildId: t, channelId: n.id }) : null,
                    T
                        ? (0, l.jsx)(o.y, {})
                        : (0, l.jsx)(eG, {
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
                              inExpressionPicker: A,
                              analyticsSource: g,
                              opensAtNitroSoundsSection: k,
                          }),
                ],
            }),
        })
    );
}
