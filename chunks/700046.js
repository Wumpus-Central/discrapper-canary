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
    m = n(237248);
n(30146);
var f = n(613412),
    p = n(855986),
    g = n(27232),
    x = n(406810),
    S = n(111159),
    y = n(403581),
    E = n(7689),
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
    w = n(724511),
    O = n(850992),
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
                renderUpsell: y,
                onScroll: E,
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
                        E?.(e));
                },
                [T, b, v, x, S, E],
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
                    y?.(),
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
            renderInspector: y,
            renderEmptySearchState: E,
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
            renderHeader: w,
            renderUpsell: O,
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
        ei = i.useCallback(() => y?.(H?.[F.rowIndex]?.[F.columnIndex]), [H, F.columnIndex, F.rowIndex, y]);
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
            null != w ? w(er) : (0, l.jsxs)("div", { className: B.wx, children: [" ", er, " "] }),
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
                                            renderInspector: null != y ? ei : void 0,
                                            renderEmptySearchState: E,
                                            rowCount: z,
                                            rowCountBySection: q,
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
    em = n(191023),
    ef = n(192308),
    ep = n(28863),
    eg = n(695366),
    ex = n(834730),
    eS = n(789645),
    ey = n(565645),
    eE = n(775602),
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
        o = (0, ed.bG)([eE.Ay], () => eE.Ay.useReducedMotion, []),
        u = (0, ed.bG)([eN.A], () => eN.A.isFocused()),
        c = (0, ed.bG)([eb.Ay], () => eb.Ay.getKeybindForAction(ek.hCu.SOUNDBOARD_HOLD));
    if (null != t && r.length > 0)
        return (0, l.jsx)(eA.A, {
            graphicPrimary:
                null != t.emojiId || null != t.emojiName
                    ? (0, l.jsx)(ey.A, { emojiId: t.emojiId, emojiName: t.emojiName, className: e_.Zg })
                    : (0, l.jsx)(em.ImageIcon, { size: "md", color: "currentColor", className: e_.Zg }),
            graphicSecondary: null != a ? (0, l.jsx)(w.A, { guild: a, shouldAnimate: !o && u }) : null,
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
var ew = n(314836),
    eO = n(148866),
    eP = n(980504),
    eL = n(698279),
    eM = n(682901),
    eD = n(130496),
    eU = n(635799);
function eV(e) {
    let { onSeen: t } = e,
        n = (0, _.A)({ onVisible: t, minTimeVisibleMs: 500 });
    return (0, l.jsx)("div", { ref: n, "aria-hidden": !0 });
}
function eF(e) {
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
                    (0, l.jsx)(A.D, {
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
                                            return (0, l.jsx)(w.A, { guild: t.guild, height: 16, width: 16 });
                                        case ei.Cx.DEFAULTS:
                                            return (0, l.jsx)(S.ClydeIcon, {
                                                size: "custom",
                                                width: 28,
                                                height: 28,
                                                color: "currentColor",
                                                className: eU.nr,
                                            });
                                        case ei.Cx.NITRO_PREMIUM:
                                            return (0, l.jsx)(y.NitroWheelIcon, {
                                                size: "custom",
                                                width: 14,
                                                height: 14,
                                                color: "currentColor",
                                                className: eU.nr,
                                            });
                                        case ei.Cx.SEARCH:
                                            return (0, l.jsx)(E.MagnifyingGlassIcon, {
                                                size: "md",
                                                color: "currentColor",
                                                className: eU.nr,
                                            });
                                        case ei.Cx.TOP_SOUNDS:
                                            return (0, l.jsx)(C.TrophyIcon, {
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
function eW() {
    return (0, l.jsx)(k.A, { message: ej.intl.string(ej.t.bgDdNK) });
}
function eG(e) {
    let { className: t } = e,
        n = (0, p.bG)([el.A], () => el.A.isSoundboardVolumeMuted()) ? N.VoiceXIcon : v.VoiceNormalIcon;
    return (0, l.jsx)(n, { size: "md", color: "currentColor", className: t });
}
function eB(e) {
    let {
            guildId: t,
            channel: r,
            containerWidth: a,
            onClose: o,
            onSelect: h,
            shouldValidateSelectedSound: m = !1,
            suppressPlaySound: g = !1,
            shouldShowLockedSounds: x = !0,
            gridNotice: S,
            soundButtonOverlay: y,
            listPadding: E,
            renderHeader: C,
            defaultSoundsOnly: I = !1,
            inExpressionPicker: b,
            analyticsSource: N,
            opensAtNitroSoundsSection: k = !1,
        } = e,
        { analyticsLocations: _ } = (0, c.Ay)(u.A.PREMIUM_UPSELL),
        [w, P] = i.useState(null),
        L = (0, R.GV)(),
        M = !I && null == h,
        { placement: U } = er.fe.useConfig({ location: eP.K1 }, { autoTrackExposure: M }),
        V = (0, ea.A)(eP.K1),
        F = M && U !== er.XQ.OFF,
        {
            analyticsLocations: W,
            analyticsLocation: G,
            currentUser: B,
            handleSelectItem: Q,
            openPremiumUpsellForSound: ee,
        } = (0, eO.A)({
            channel: r,
            onClose: o,
            onSelect: h,
            shouldValidateSelectedSound: m,
            suppressPlaySound: g,
            shouldShowLockedSounds: x,
            shouldIncludeNitroPremiumSounds: F,
        }),
        ed = (0, D.TW)(B, eM.PremiumTypes.TIER_2),
        eh = (0, p.bG)([J.A], () => J.A.getVoiceState(t, B?.id ?? "")),
        em = eh?.selfDeaf || eh?.mute || eh?.suppress,
        ef = (0, d.RQ)((e) => e.searchQuery),
        {
            categories: ep,
            availableSounds: eg,
            soundCounts: ex,
            isFetching: eS,
        } = (0, eo.Ay)(r, { favoritableNitroPremiumSounds: F ? V : eP.pD }, I),
        { sections: ey, searchableSounds: eE } = i.useMemo(
            () =>
                F && 0 !== V.length
                    ? { sections: (0, eo.Er)(ep, V, ed), searchableSounds: [...eg, ...V] }
                    : { sections: ep, searchableSounds: eg },
            [ep, eg, V, F, ed],
        ),
        { isNewSound: eC, markGuildSeen: eA } = (0, eu.A)(),
        eI = i.useMemo(() => {
            let e = new Map();
            for (let { categoryInfo: t, items: n } of ey) {
                if (t.type !== ei.Cx.GUILD) continue;
                let l = n.filter((e) => e.type === ei.uq.SOUND && eC(e.sound)).length;
                l > 0 && e.set(t.guild.id, l);
            }
            return e;
        }, [ey, eC]),
        eb = eI.size > 0,
        [eN, ev] = i.useState([]),
        eT = i.useMemo(() => (F ? eN : eN.filter((e) => !(0, en.LS)(e))), [eN, F]),
        e_ = (0, eo.Ip)(ey, eT, ef),
        eD = (0, d.RQ)((e) => e.isNitroLockedSectionVisible),
        eV = i.useMemo(() => e_.filter((e) => e.items.length > 0), [e_]),
        eB = eV.findIndex((e) => {
            let { categoryInfo: t } = e;
            return t.type === ei.Cx.NITRO_PREMIUM;
        }),
        [eK, eH] = i.useState(k);
    eK && !eS && "" === ef && (eH(!1), eB >= 0 && O.LW.setActiveCategoryIndex(eB));
    let ez = i.useMemo(
            () => eV.findLastIndex((e) => !!(0, D.Em)(e.categoryInfo) && e.categoryInfo.isNitroLocked),
            [eV],
        ),
        eq = !ed && x && -1 !== ez,
        eQ = !ed && x && -1 !== ez,
        e$ = X.b0.useSetting(),
        eZ = i.useMemo(() => new Set(e$), [e$]),
        eX = null == r,
        eY = D.Ay.canUseCustomCallSounds(B),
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
                                ew.A,
                                {
                                    descriptor: e,
                                    soundButtonProps: {
                                        channel: r,
                                        interactive: eX ? eY : !em,
                                        forceSecondaryActions: !0,
                                        analyticsLocations: (0, eO.M)(W, e.category),
                                    },
                                    rowIndex: i.rowIndex,
                                    columnIndex: t,
                                    isUsingKeyboardNavigation: i.isUsingKeyboardNavigation,
                                    suppressPlaySound: g,
                                    getItemProps: a,
                                    onSelectItem: Q,
                                    onItemMouseEnter: o,
                                    buttonOverlay: y,
                                    isNitroLocked: c,
                                    showLockForDisabledSound: x,
                                    inExpressionPicker: b,
                                    isNew: eb && e.item.type === ei.uq.SOUND && eC(e.item.sound),
                                },
                                n,
                            );
                        }),
                    },
                    `row-${n["aria-rowindex"]}`,
                );
            },
            [eV, x, ed, t, g, Q, r, eX, eY, em, W, y, eq, b, eb, eC],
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
        e4 = i.useCallback((e, t) => (0, l.jsx)("div", { children: t }, e), []),
        e7 = i.useCallback(
            (e, n) => {
                let i = `${e.key}`,
                    r = x && (0, ec.B)(e.categoryInfo, ed, t),
                    s = e2(n, t),
                    a = eZ.has(i),
                    { categoryInfo: o } = e,
                    u = o.type === ei.Cx.GUILD && eI.has(o.guild.id) ? o.guild.id : null;
                return (0, l.jsx)(
                    eF,
                    {
                        categoryInfo: e.categoryInfo,
                        toggleCollapsed: function () {
                            (et.default.track(ek.HAw.EXPRESSION_PICKER_CATEGORY_COLLAPSE_TOGGLED, {
                                location: { page: ek.liQ.SOUNDBOARD_POPOUT },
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
                        onNewSoundsSeen: null == u || a ? void 0 : () => eA(u),
                    },
                    `header-${i}`,
                );
            },
            [eZ, eJ, t, e2, x, ed, eq, eI, eb, eA],
        ),
        e9 = i.useCallback(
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
        te = i.useCallback((e) => ev((0, es.lG)(e, eE, B, r, W)), [r, B, eE, W]),
        tt = i.useCallback(
            (e) => {
                (0, T.L3)(e, async () => {
                    let { default: e } = await n.e(702894).then(n.bind(n, 507773));
                    return (t) => (0, l.jsx)(e, { sourceAnalyticsLocations: W, ...t });
                });
            },
            [W],
        ),
        tn = i.useCallback(
            () =>
                b
                    ? (0, l.jsx)(z.Gq, {
                          renderPopout: () => (0, l.jsx)(z.qn, {}),
                          tooltipText: ej.intl.string(ej.t["19lt24"]),
                          position: "top",
                          clickableClassName: s()(eU.Jm, eU.Zz),
                          children: (0, l.jsx)(v.VoiceNormalIcon, {
                              size: "md",
                              color: "currentColor",
                              className: eU.By,
                          }),
                      })
                    : (0, l.jsx)(A.D, {
                          tabIndex: 0,
                          className: eU.Jm,
                          onClick: tt,
                          "aria-label": ej.intl.string(ej.t.wQKOBb),
                          children: (0, l.jsx)(eG, { className: eU.By }),
                      }),
            [b, tt],
        ),
        tl = i.useCallback(
            (e, n) =>
                (0, l.jsx)(ec.A, {
                    soundboardListRef: e,
                    soundsGrid: n,
                    categories: ey,
                    shouldUpsellLockedCategories: eq,
                    listPadding: E,
                    guildId: t,
                    inExpressionPicker: b,
                    newSoundCountByGuildId: eb ? eI : void 0,
                    isNewSound: eC,
                    getSectionHeaderHeight: e3,
                }),
            [ey, E, eq, t, b, eb, eI, eC, e3],
        ),
        ti = i.useCallback(() => {
            let e = (0, H.qD)();
            return (0, D.LE)(e, eM.pe.TIER_2) ?? ej.intl.string(ej.t.pj0XBN);
        }, []);
    i.useEffect(() => {
        eQ &&
            eD &&
            et.default.track(ek.HAw.PREMIUM_UPSELL_VIEWED, {
                type: eM.e.SOUNDBOARD_PICKER_FLOATING_UPSELL,
                location: G,
                location_stack: _,
                sku_id: D.Ay.getSkuIdForPremiumType(eM.PremiumTypes.TIER_2),
                voice_guild_id: Y.A.getGuildId() ?? null,
            });
    }, [G, _, eQ, eD]);
    let tr = i.useCallback(
            () =>
                eQ
                    ? (0, l.jsx)(q.d, {
                          showUpsell: eD,
                          text: e8(),
                          button: ti(),
                          buttonAnalyticsObject: { section: ek.JJy.SOUND_PICKER_FLOATING_UPSELL },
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
        type: f.ImpressionTypes.POPOUT,
        name: f.ImpressionNames.SOUNDBOARD_POPOUT,
        properties: {
            source: N,
            guild_id: t,
            media_session_id: ta,
            available_custom_sounds_count: ex.unlockedCustomSoundCount,
            unavailable_custom_sounds_count: ex.lockedCustomSoundCount,
            favorite_sounds_count: ex.favoriteSoundCount,
            type: eP.c4.FULL_PICKER,
        },
    }),
    eK)
        ? null
        : (0, l.jsxs)(l.Fragment, {
              children: [
                  null != w
                      ? (0, l.jsx)(Z.A, {
                            title: ej.intl.string(b ? ej.t.rZEEvU : ej.t.jGDYF0),
                            description: ej.intl.string(b ? ej.t.ZPNG5A : ej.t["grL/hg"]),
                            analyticsLocationSection: ek.JJy.SOUNDBOARD_SOUND_PICKER_UPSELL,
                            upsellViewedTrackingData: {
                                type: eM.e.SOUND_PICKER_SOUND_CLICKED,
                                is_external: !0,
                                location: { ...G, object: ek.ZSU.SOUNDBOARD_SOUND },
                                location_stack: _,
                                sku_id: D.Ay.getSkuIdForPremiumType(eM.PremiumTypes.TIER_2),
                                voice_guild_id: Y.A.getGuildId(),
                            },
                            onClose: () => P(null),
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
                      hasSearchResults: eT.length > 0,
                      defaultSearchPlaceholder: ej.intl.string(ej.t.sKt3xS),
                      renderRow: e1,
                      renderSectionHeader: e7,
                      renderSectionFooter: e9,
                      renderSection: e4,
                      renderCategoryList: tl,
                      renderHeaderAccessories: tn,
                      rowHeight: 48,
                      sectionHeaderHeight: e3,
                      sectionFooterHeight: e6,
                      itemNodeWidth: 150,
                      gridNavigatorId: L,
                      renderEmptySearchState: eW,
                      renderInspector: ts,
                      gridNotice: S,
                      renderHeader: C,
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
            onClose: f,
            onSelect: p,
            analyticsSource: g,
            suppressPlaySound: x,
            shouldValidateSelectedSound: S,
            shouldShowLockedSounds: y = !0,
            gridNotice: E,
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
                className: s()(eK.Nz, { [eK.Bg]: k, [eK.yV]: C }),
                children: [
                    v && null != t && n?.id != null ? (0, l.jsx)(h.A, { guildId: t, channelId: n.id }) : null,
                    k
                        ? (0, l.jsx)(o.y, {})
                        : (0, l.jsx)(eB, {
                              guildId: t,
                              channel: n,
                              onClose: f,
                              onSelect: p,
                              shouldValidateSelectedSound: S,
                              containerWidth: r,
                              suppressPlaySound: x,
                              shouldShowLockedSounds: y,
                              gridNotice: E,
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
