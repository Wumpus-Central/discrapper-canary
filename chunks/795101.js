n.d(t, { A: () => eK });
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
    m = n(237248);
n(30146);
var f = n(613412),
    p = n(855986),
    g = n(27232),
    x = n(406810),
    S = n(111159),
    E = n(403581),
    y = n(7689),
    C = n(369606),
    A = n(939249),
    I = n(534514),
    b = n(805251),
    N = n(358618),
    v = n(983851),
    T = n(442433),
    k = n(537652),
    j = n(139286),
    _ = n(520117),
    R = n(915089),
    O = n(724511),
    w = n(850992),
    P = n(887695),
    L = n(435558),
    M = n(962125),
    D = n(448645),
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
                        (0, D.Em)(e.categoryInfo)
                            ? { isNitroLocked: e.categoryInfo.isNitroLocked }
                            : { isNitroLocked: !1 },
                    ),
                [t],
            ),
            T = (0, P.Fk)({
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
                        F({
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
            (0, P.FV)({ searchQuery: b, activeCategoryIndex: N, listRef: I }),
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
                className: V.i,
                children: [
                    b.length > 0 && !r && null != m
                        ? m()
                        : (0, l.jsx)(M.A, {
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
var G = n(101024),
    B = n(904289);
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
            listPadding: j,
            gridNavigatorId: _,
            gridNotice: R,
            renderHeader: O,
            renderUpsell: w,
            expressionsListRef: L,
        } = e,
        M = i.useRef(null),
        D = i.useRef(null),
        U = 0 === t.length,
        V = (0, d.RQ)((e) => e.searchQuery),
        F = s.useStore((e) => e.inspectedExpressionPosition),
        K = (0, P.oV)({ gridWrapperRef: M, containerWidth: r, showingEmptyState: U }),
        {
            expressionsGrid: H,
            rowCount: z,
            rowCountBySection: q,
            columnCounts: Q,
            gutterWidth: $,
        } = (0, P.se)({
            categories: t,
            collapsedCategories: n,
            gridWidth: K,
            listPaddingRight: T,
            itemNodeWidth: v,
            itemNodeMargin: k,
        }),
        {
            getItemProps: Z,
            getRowProps: X,
            gridContainerProps: Y,
            handleGridContainerKeyDown: J,
            isUsingKeyboardNavigation: ee,
        } = (0, P.JZ)({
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
        ei = i.useCallback(() => E?.(H?.[F.rowIndex]?.[F.columnIndex]), [H, F.columnIndex, F.rowIndex, E]);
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
            (0, l.jsx)(G.A, {
                ref: D,
                store: s,
                hasSendableExpressions: !0,
                onKeyDown: J,
                expressionsListRef: L,
                gridNavigatorId: _,
                defaultSearchPlaceholder: h,
                emptySearchPlaceholder: m,
            }),
            A?.(),
        ],
    });
    return (0, l.jsxs)(l.Fragment, {
        children: [
            null != O ? O(er) : (0, l.jsxs)("div", { className: B.wx, children: [" ", er, " "] }),
            U && null != f
                ? f(B.p$)
                : (0, l.jsxs)(l.Fragment, {
                      children: [
                          C(L, H),
                          null != R && (0, l.jsx)("div", { className: B.Eb, children: R }),
                          (0, l.jsx)("div", {
                              ref: M,
                              className: B.AD,
                              id: _,
                              ...Y,
                              children:
                                  null != K
                                      ? (0, l.jsx)(W, {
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
                                            sectionFooterHeight: N,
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
    ea = n(980504),
    eo = n(105415),
    eu = n(258204),
    ec = n(114028),
    ed = n(164636),
    eh = n(554146),
    em = n(191023),
    ef = n(192308),
    ep = n(28863),
    eg = n(695366),
    ex = n(834730),
    eS = n(789645),
    eE = n(565645),
    ey = n(775602),
    eC = n(826673),
    eA = n(371680),
    eI = n(71393),
    eb = n(532624),
    eN = n(531685),
    ev = n(723702),
    eT = n(350535),
    ek = n(652215),
    ej = n(792996),
    e_ = n(115023);
function eR(e) {
    let { soundboardSound: t, closePicker: i } = e,
        r = (0, d.RQ)((e) => e.searchQuery),
        s = (0, ed.bG)([el.A], () => null != t && el.A.isFavoriteSound(t.soundId)),
        a = (0, ed.bG)([eI.A], () => eI.A.getGuild(t?.guildId)),
        o = (0, ed.bG)([ey.Ay], () => ey.Ay.useReducedMotion, []),
        u = (0, ed.bG)([eN.A], () => eN.A.isFocused()),
        c = (0, ed.bG)([eb.Ay], () => eb.Ay.getKeybindForAction(ek.hCu.SOUNDBOARD_HOLD));
    if (null != t && r.length > 0)
        return (0, l.jsx)(eA.A, {
            graphicPrimary:
                null != t.emojiId || null != t.emojiName
                    ? (0, l.jsx)(eE.A, { emojiId: t.emojiId, emojiName: t.emojiName, className: e_.Zg })
                    : (0, l.jsx)(em.ImageIcon, { size: "md", color: "currentColor", className: e_.Zg }),
            graphicSecondary: null != a ? (0, l.jsx)(O.A, { guild: a, shouldAnimate: !o && u }) : null,
            titlePrimary: (0, en._9)(t),
            titleSecondary: a?.name,
            isFavorite: s,
        });
    function h() {
        (i(),
            (0, ef.mM)(async () => {
                let { default: e } = await Promise.all([n.e(161411), n.e(498640), n.e(454085), n.e(912618)]).then(
                    n.bind(n, 29681),
                );
                return (t) => (0, l.jsx)(e, { ...t });
            }));
    }
    let m = (0, eC.k8)(eh.M.SOUNDBOARD_KEYBIND_TIP),
        f =
            null != c && (0, ev.uF)() && !m
                ? ej.intl.format(ej.t.udMTth, {
                      keybind: (0, eT.dI)(c.shortcut, !0),
                      openSettingsHook: (e, t) => (0, l.jsx)(ep.Anchor, { onClick: h, children: e }, t),
                  })
                : null;
    return null == f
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
                  (0, l.jsx)(ex.E, { variant: "body-sm/medium", color: "text-default", className: e_.L5, children: f }),
                  (0, l.jsx)(A.D, {
                      className: e_.b,
                      onClick: function () {
                          return (0, eC.Dr)(eh.M.SOUNDBOARD_KEYBIND_TIP);
                      },
                      children: (0, l.jsx)(eS.XSmallIcon, { size: "xs", color: "currentColor" }),
                  }),
              ],
          });
}
var eO = n(314836),
    ew = n(148866),
    eP = n(698279),
    eL = n(682901),
    eM = n(130496),
    eD = n(635799);
function eU(e) {
    let { onSeen: t } = e,
        n = (0, _.A)({ onVisible: t, minTimeVisibleMs: 500 });
    return (0, l.jsx)("div", { ref: n, "aria-hidden": !0 });
}
function eV(e) {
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
            a && (0, l.jsx)(Q.A, { className: eD.yH }),
            (0, l.jsxs)("div", {
                className: s()(eD.hd, { [eD.Jb]: r, [eD.VD]: r }),
                children: [
                    (0, l.jsx)(A.D, {
                        className: eD.bV,
                        onClick: i,
                        onKeyDown: (e) => e.stopPropagation(),
                        "aria-expanded": !n,
                        children: (0, l.jsxs)("div", {
                            className: eD.M2,
                            children: [
                                (function () {
                                    switch (t.type) {
                                        case ei.Cx.FAVORITES:
                                            return (0, l.jsx)(g.StarIcon, {
                                                size: "xs",
                                                color: "currentColor",
                                                className: eD.nr,
                                            });
                                        case ei.Cx.FREQUENTLY_USED:
                                            return (0, l.jsx)(x.ClockIcon, {
                                                size: "xs",
                                                color: "currentColor",
                                                className: eD.nr,
                                            });
                                        case ei.Cx.GUILD:
                                            return (0, l.jsx)(O.A, { guild: t.guild, height: 16, width: 16 });
                                        case ei.Cx.DEFAULTS:
                                            return (0, l.jsx)(S.ClydeIcon, {
                                                size: "custom",
                                                width: 28,
                                                height: 28,
                                                color: "currentColor",
                                                className: eD.nr,
                                            });
                                        case ei.Cx.NITRO_PREMIUM:
                                            return (0, l.jsx)(E.NitroWheelIcon, {
                                                size: "custom",
                                                width: 14,
                                                height: 14,
                                                color: "currentColor",
                                                className: eD.nr,
                                            });
                                        case ei.Cx.SEARCH:
                                            return (0, l.jsx)(y.MagnifyingGlassIcon, {
                                                size: "md",
                                                color: "currentColor",
                                                className: eD.nr,
                                            });
                                        case ei.Cx.TOP_SOUNDS:
                                            return (0, l.jsx)(C.TrophyIcon, {
                                                size: "xs",
                                                color: "currentColor",
                                                className: eD.nr,
                                            });
                                    }
                                })(),
                                (0, l.jsx)(I.D, {
                                    variant: "body-sm/semibold",
                                    color: "none",
                                    className: eD.Gf,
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
                                                return ej.intl.string(eM.default.Nws1CD);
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
                                        className: eD.Ad,
                                        children: (0, l.jsx)(b.E, { type: "beta", variant: "primary" }),
                                    }),
                                o &&
                                    (0, l.jsx)("span", {
                                        className: eD.Ad,
                                        children: (0, l.jsx)(b.E, { type: "new", variant: "primary" }),
                                    }),
                                (0, l.jsx)(ee.A, {
                                    className: eD.nr,
                                    direction: n ? ee.A.Directions.RIGHT : ee.A.Directions.DOWN,
                                }),
                            ],
                        }),
                    }),
                    null != u && (0, l.jsx)(eU, { onSeen: u }),
                ],
            }),
        ],
    });
}
function eF() {
    return (0, l.jsx)(k.A, { message: ej.intl.string(ej.t.bgDdNK) });
}
function eW(e) {
    let { className: t } = e,
        n = (0, p.bG)([el.A], () => el.A.isSoundboardVolumeMuted()) ? N.VoiceXIcon : v.VoiceNormalIcon;
    return (0, l.jsx)(n, { size: "md", color: "currentColor", className: t });
}
function eG(e) {
    let t,
        r,
        {
            guildId: a,
            channel: o,
            containerWidth: h,
            onClose: m,
            onSelect: g,
            shouldValidateSelectedSound: x = !1,
            suppressPlaySound: S = !1,
            shouldShowLockedSounds: E = !0,
            gridNotice: y,
            soundButtonOverlay: C,
            listPadding: I,
            renderHeader: b,
            defaultSoundsOnly: N = !1,
            inExpressionPicker: k,
            analyticsSource: _,
            opensAtNitroSoundsSection: O = !1,
        } = e,
        { analyticsLocations: P } = (0, c.Ay)(u.A.PREMIUM_UPSELL),
        [L, M] = i.useState(null),
        U = (0, R.GV)(),
        V = !N && null == g,
        { placement: F } = er.fe.useConfig({ location: ea.K1 }, { autoTrackExposure: V }),
        W =
            ((t = (function (e) {
                let { placement: t } = er.fe.useConfig({ location: e }, { autoTrackExposure: !1 });
                return t !== er.XQ.OFF;
            })(ea.K1)),
            (r = (0, p.bG)([el.A], () => el.A.getPremiumSounds())),
            t ? r : ea.pD),
        G = V && F !== er.XQ.OFF,
        {
            analyticsLocations: B,
            analyticsLocation: Q,
            currentUser: ee,
            handleSelectItem: ed,
            openPremiumUpsellForSound: eh,
        } = (0, ew.A)({
            channel: o,
            onClose: m,
            onSelect: g,
            shouldValidateSelectedSound: x,
            suppressPlaySound: S,
            shouldShowLockedSounds: E,
            shouldIncludeNitroPremiumSounds: G,
        }),
        em = (0, D.TW)(ee, eL.PremiumTypes.TIER_2),
        ef = (0, p.bG)([J.A], () => J.A.getVoiceState(a, ee?.id ?? "")),
        ep = ef?.selfDeaf || ef?.mute || ef?.suppress,
        eg = (0, d.RQ)((e) => e.searchQuery),
        {
            categories: ex,
            availableSounds: eS,
            soundCounts: eE,
            isFetching: ey,
        } = (0, eo.Ay)(o, { favoritableNitroPremiumSounds: G ? W : ea.pD }, N),
        { sections: eC, searchableSounds: eA } = i.useMemo(
            () =>
                G && 0 !== W.length
                    ? { sections: (0, eo.Er)(ex, W, em), searchableSounds: [...eS, ...W] }
                    : { sections: ex, searchableSounds: eS },
            [ex, eS, W, G, em],
        ),
        { isNewSound: eI, markGuildSeen: eb } = (0, eu.A)(),
        eN = i.useMemo(() => {
            let e = new Map();
            for (let { categoryInfo: t, items: n } of eC) {
                if (t.type !== ei.Cx.GUILD) continue;
                let l = n.filter((e) => e.type === ei.uq.SOUND && eI(e.sound)).length;
                l > 0 && e.set(t.guild.id, l);
            }
            return e;
        }, [eC, eI]),
        ev = eN.size > 0,
        [eT, e_] = i.useState([]),
        eM = i.useMemo(() => (G ? eT : eT.filter((e) => !(0, en.LS)(e))), [eT, G]),
        eU = (0, eo.Ip)(eC, eM, eg),
        eG = (0, d.RQ)((e) => e.isNitroLockedSectionVisible),
        eB = i.useMemo(() => eU.filter((e) => e.items.length > 0), [eU]),
        eK = eB.findIndex((e) => {
            let { categoryInfo: t } = e;
            return t.type === ei.Cx.NITRO_PREMIUM;
        }),
        [eH, ez] = i.useState(O);
    eH && !ey && "" === eg && (ez(!1), eK >= 0 && w.LW.setActiveCategoryIndex(eK));
    let eq = i.useMemo(
            () => eB.findLastIndex((e) => !!(0, D.Em)(e.categoryInfo) && e.categoryInfo.isNitroLocked),
            [eB],
        ),
        eQ = !em && E && -1 !== eq,
        e$ = !em && E && -1 !== eq,
        eZ = X.b0.useSetting(),
        eX = i.useMemo(() => new Set(eZ), [eZ]),
        eY = null == o,
        eJ = D.Ay.canUseCustomCallSounds(ee),
        e0 = i.useCallback(
            (e) => {
                (eX.has(e) ? eX.delete(e) : eX.add(e), X.b0.updateSetting(Array.from(eX)));
            },
            [eX],
        ),
        e1 = i.useRef(null),
        e2 = i.useCallback(
            (e, t, n, i, r) => {
                let u = eB[n.sectionIndex],
                    c = E && (0, ec.B)(u.categoryInfo, em, a) && eQ;
                return (0, l.jsx)(
                    "ul",
                    {
                        ...t,
                        className: s()(eD.a, { [eD.uL]: c }),
                        children: e.map((e, t) => {
                            let s =
                                e.item.type === ei.uq.SOUND
                                    ? `sound-${e.item.sound.soundId}`
                                    : `add-sound-${e.item.guild.id}`;
                            return (0, l.jsx)(
                                eO.A,
                                {
                                    descriptor: e,
                                    soundButtonProps: {
                                        channel: o,
                                        interactive: eY ? eJ : !ep,
                                        forceSecondaryActions: !0,
                                        analyticsLocations: (0, ew.M)(B, e.category),
                                    },
                                    rowIndex: n.rowIndex,
                                    columnIndex: t,
                                    isUsingKeyboardNavigation: n.isUsingKeyboardNavigation,
                                    suppressPlaySound: S,
                                    getItemProps: i,
                                    onSelectItem: ed,
                                    onItemMouseEnter: r,
                                    buttonOverlay: C,
                                    isNitroLocked: c,
                                    showLockForDisabledSound: E,
                                    inExpressionPicker: k,
                                    isNew: ev && e.item.type === ei.uq.SOUND && eI(e.item.sound),
                                },
                                s,
                            );
                        }),
                    },
                    `row-${t["aria-rowindex"]}`,
                );
            },
            [eB, E, em, a, S, ed, o, eY, eJ, ep, B, C, eQ, k, ev, eI],
        ),
        e5 = i.useCallback(
            (e, t) => {
                if (e <= 0 || !E) return !1;
                let n = eB[e],
                    l = eB[e - 1],
                    i = (0, ec.B)(n.categoryInfo, em, t),
                    r = (0, ec.B)(l.categoryInfo, em, t);
                return i && !r;
            },
            [eB, E, em],
        ),
        e8 = i.useCallback(() => {
            null != el.A.getSoundById("3") && eh();
        }, [eh]),
        e3 = i.useCallback(() => {
            let e = (0, D.Dd)(eL.PremiumTypes.TIER_2);
            return ej.intl.format(ej.t["tw/SSq"], { nitroTierName: e, onClick: e8 });
        }, [e8]),
        e6 = i.useCallback((e) => (e5(e, a) ? 65 : 32), [a, e5]),
        e4 = i.useCallback(
            (e) => {
                let t = e === eB.length - 1;
                return e$ && t ? 70 : eQ && e === eq ? 20 : 0;
            },
            [eB.length, eQ, e$, eq],
        ),
        e9 = i.useCallback((e, t) => (0, l.jsx)("div", { children: t }, e), []),
        e7 = i.useCallback(
            (e, t) => {
                let n = `${e.key}`,
                    i = E && (0, ec.B)(e.categoryInfo, em, a),
                    r = e5(t, a),
                    s = eX.has(n),
                    { categoryInfo: o } = e,
                    u = o.type === ei.Cx.GUILD && eN.has(o.guild.id) ? o.guild.id : null;
                return (0, l.jsx)(
                    eV,
                    {
                        categoryInfo: e.categoryInfo,
                        toggleCollapsed: function () {
                            (et.default.track(ek.HAw.EXPRESSION_PICKER_CATEGORY_COLLAPSE_TOGGLED, {
                                location: { page: ek.liQ.SOUNDBOARD_POPOUT },
                                tab: eP.kx.SOUNDBOARD,
                                guild_id: a ?? null,
                                collapsed: !s,
                                sticker_pack_id: null,
                                num_expressions: e.items.length,
                            }),
                                e0(n));
                        },
                        collapsed: s,
                        isSectionNitroLocked: i && eQ,
                        showNitroDivider: r && eQ,
                        showNewBadge: ev && null != u,
                        onNewSoundsSeen: null == u || s ? void 0 : () => eb(u),
                    },
                    `header-${n}`,
                );
            },
            [eX, e0, a, e5, E, em, eQ, eN, ev, eb],
        ),
        te = i.useCallback(
            (e, t) => {
                let n = t === eB.length - 1,
                    i = t === eq;
                return e$ && n
                    ? (0, l.jsx)("div", { className: s()(eD.Lk, { [eD.Ns]: i }) })
                    : eQ && t === eq
                      ? (0, l.jsx)("div", { className: s()(eD.a3, { [eD.Ns]: i }) })
                      : null;
            },
            [eq, eQ, e$, eB.length],
        ),
        tt = i.useCallback((e) => e_((0, es.lG)(e, eA, ee, o, B)), [o, ee, eA, B]),
        tn = i.useCallback(
            (e) => {
                (0, T.L3)(e, async () => {
                    let { default: e } = await n.e(702894).then(n.bind(n, 507773));
                    return (t) => (0, l.jsx)(e, { sourceAnalyticsLocations: B, ...t });
                });
            },
            [B],
        ),
        tl = i.useCallback(
            () =>
                k
                    ? (0, l.jsx)(z.Gq, {
                          renderPopout: () => (0, l.jsx)(z.qn, {}),
                          tooltipText: ej.intl.string(ej.t["19lt24"]),
                          position: "top",
                          clickableClassName: s()(eD.Jm, eD.Zz),
                          children: (0, l.jsx)(v.VoiceNormalIcon, {
                              size: "md",
                              color: "currentColor",
                              className: eD.By,
                          }),
                      })
                    : (0, l.jsx)(A.D, {
                          tabIndex: 0,
                          className: eD.Jm,
                          onClick: tn,
                          "aria-label": ej.intl.string(ej.t.wQKOBb),
                          children: (0, l.jsx)(eW, { className: eD.By }),
                      }),
            [k, tn],
        ),
        ti = i.useCallback(
            (e, t) =>
                (0, l.jsx)(ec.A, {
                    soundboardListRef: e,
                    soundsGrid: t,
                    categories: eC,
                    shouldUpsellLockedCategories: eQ,
                    listPadding: I,
                    guildId: a,
                    inExpressionPicker: k,
                    newSoundCountByGuildId: ev ? eN : void 0,
                    isNewSound: eI,
                    getSectionHeaderHeight: e6,
                }),
            [eC, I, eQ, a, k, ev, eN, eI, e6],
        ),
        tr = i.useCallback(() => {
            let e = (0, H.qD)();
            return (0, D.LE)(e, eL.pe.TIER_2) ?? ej.intl.string(ej.t.pj0XBN);
        }, []);
    i.useEffect(() => {
        e$ &&
            eG &&
            et.default.track(ek.HAw.PREMIUM_UPSELL_VIEWED, {
                type: eL.e.SOUNDBOARD_PICKER_FLOATING_UPSELL,
                location: Q,
                location_stack: P,
                sku_id: D.Ay.getSkuIdForPremiumType(eL.PremiumTypes.TIER_2),
                voice_guild_id: Y.A.getGuildId() ?? null,
            });
    }, [Q, P, e$, eG]);
    let ts = i.useCallback(
            () =>
                e$
                    ? (0, l.jsx)(q.d, {
                          showUpsell: eG,
                          text: e3(),
                          button: tr(),
                          buttonAnalyticsObject: { section: ek.JJy.SOUND_PICKER_FLOATING_UPSELL },
                          leadingAction: (0, l.jsx)($.l, {
                              size: "sm",
                              className: eD.ij,
                              location: u.A.PREMIUM_WISHLIST_SOUNDBOARD_UPSELL,
                              forceDarkTheme: !0,
                          }),
                      })
                    : null,
            [e3, tr, e$, eG],
        ),
        ta = i.useCallback(
            (e) =>
                e?.item.type === ei.uq.SOUND
                    ? (0, l.jsx)(eR, { closePicker: m, soundboardSound: e?.item.sound ?? null })
                    : null,
            [m],
        ),
        to = (0, p.bG)([Y.A], () => Y.A.getMediaSessionId());
    return ((0, j.A)({
        type: f.ImpressionTypes.POPOUT,
        name: f.ImpressionNames.SOUNDBOARD_POPOUT,
        properties: {
            source: _,
            guild_id: a,
            media_session_id: to,
            available_custom_sounds_count: eE.unlockedCustomSoundCount,
            unavailable_custom_sounds_count: eE.lockedCustomSoundCount,
            favorite_sounds_count: eE.favoriteSoundCount,
            type: ea.c4.FULL_PICKER,
        },
    }),
    eH)
        ? null
        : (0, l.jsxs)(l.Fragment, {
              children: [
                  null != L
                      ? (0, l.jsx)(Z.A, {
                            title: ej.intl.string(k ? ej.t.rZEEvU : ej.t.jGDYF0),
                            description: ej.intl.string(k ? ej.t.ZPNG5A : ej.t["grL/hg"]),
                            analyticsLocationSection: ek.JJy.SOUNDBOARD_SOUND_PICKER_UPSELL,
                            upsellViewedTrackingData: {
                                type: eL.e.SOUND_PICKER_SOUND_CLICKED,
                                is_external: !0,
                                location: { ...Q, object: ek.ZSU.SOUNDBOARD_SOUND },
                                location_stack: P,
                                sku_id: D.Ay.getSkuIdForPremiumType(eL.PremiumTypes.TIER_2),
                                voice_guild_id: Y.A.getGuildId(),
                            },
                            onClose: () => M(null),
                            onUpsellClicked: m,
                        })
                      : void 0,
                  (0, l.jsx)(K, {
                      categories: eB,
                      collapsedCategories: eX,
                      containerWidth: h,
                      store: w.LW,
                      onSelectItem: ed,
                      onSearchExpressions: tt,
                      hasSearchResults: eM.length > 0,
                      defaultSearchPlaceholder: ej.intl.string(ej.t.sKt3xS),
                      renderRow: e2,
                      renderSectionHeader: e7,
                      renderSectionFooter: te,
                      renderSection: e9,
                      renderCategoryList: ti,
                      renderHeaderAccessories: tl,
                      rowHeight: 48,
                      sectionHeaderHeight: e6,
                      sectionFooterHeight: e4,
                      itemNodeWidth: 150,
                      gridNavigatorId: U,
                      renderEmptySearchState: eF,
                      renderInspector: ta,
                      gridNotice: y,
                      renderHeader: b,
                      renderUpsell: ts,
                      expressionsListRef: e1,
                  }),
              ],
          });
}
var eB = n(70317);
function eK(e) {
    let {
            guildId: t,
            channel: n,
            containerWidth: r,
            onClose: f,
            onSelect: p,
            analyticsSource: g,
            suppressPlaySound: x,
            shouldValidateSelectedSound: S,
            shouldShowLockedSounds: E = !0,
            gridNotice: y,
            inExpressionPicker: C,
            soundButtonOverlay: A,
            listPadding: I,
            renderHeader: b,
            defaultSoundsOnly: N,
            showEchoes: v = !1,
            opensAtNitroSoundsSection: T,
        } = e,
        { fetching: k, maybeFetchData: j } = (0, m.A)(),
        { analyticsLocations: _ } = (0, c.Ay)(u.A.SOUNDBOARD_POPOUT),
        R = C ? void 0 : { height: 520 };
    return (
        i.useEffect(() => {
            j();
        }, [j]),
        i.useEffect(() => {
            C || (0, d.Ri)("");
        }, [C]),
        (0, l.jsx)(c.f5, {
            value: _,
            children: (0, l.jsxs)(a.l, {
                style: R,
                className: s()(eB.Nz, { [eB.Bg]: k, [eB.yV]: C }),
                children: [
                    v && null != t && n?.id != null ? (0, l.jsx)(h.A, { guildId: t, channelId: n.id }) : null,
                    k
                        ? (0, l.jsx)(o.y, {})
                        : (0, l.jsx)(eG, {
                              guildId: t,
                              channel: n,
                              onClose: f,
                              onSelect: p,
                              shouldValidateSelectedSound: S,
                              containerWidth: r,
                              suppressPlaySound: x,
                              shouldShowLockedSounds: E,
                              gridNotice: y,
                              soundButtonOverlay: A,
                              listPadding: I,
                              renderHeader: b,
                              defaultSoundsOnly: N,
                              inExpressionPicker: C,
                              analyticsSource: g,
                              opensAtNitroSoundsSection: T,
                          }),
                ],
            }),
        })
    );
}
