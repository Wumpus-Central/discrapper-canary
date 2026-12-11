n.d(t, { A: () => th });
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
            renderListHeader: P,
            listHeaderHeight: O,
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
        eo = P?.({ focusSearchBar: ea }),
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
                                            listHeaderHeight: O,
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
    eh = n(677654),
    ef = n(38021),
    em = n(366010),
    ep = n(331322),
    eg = n(834730),
    ex = n(43990),
    eS = n(408278),
    eE = n(342917),
    ey = n(404778),
    eA = n(465794),
    eC = n(921853),
    eI = n(320448),
    eb = n(775602),
    ev = n(713517),
    eN = n(559106),
    ek = n(565645),
    eT = n(792348),
    ej = n(650583);
function e_(e) {
    (e.key === ej.dh.ENTER || e.key === ej.dh.SPACE) && e.stopPropagation();
}
var eR = n(146587),
    eP = n(958623);
let eO = i.memo(function (e) {
        let { sound: t, isDecorative: n = !1, className: i, children: r, onPreview: a } = e,
            { direction: o } = (0, eh.Y)(),
            { previewSound: u } = (0, eT.A)(t, null),
            c = eR.intl.formatToPlainString(eR.t["/8fYO5"], { emojiName: t.emojiName, soundName: t.name }),
            d = (0, l.jsxs)(
                "span",
                {
                    className: eP.Us,
                    dir: o,
                    children: [
                        (0, l.jsx)("span", {
                            className: eP.aP,
                            "aria-hidden": "true",
                            children: (0, l.jsx)(ek.A, {
                                emojiId: t.emojiId,
                                emojiName: t.emojiName ?? "\uD83D\uDD0A",
                                shouldAnimate: !1,
                                size: "jumbo",
                            }),
                        }),
                        (0, l.jsx)(eg.E, {
                            tag: "span",
                            variant: "body-md/medium",
                            color: "text-default",
                            lineClamp: 1,
                            children: t.name,
                        }),
                    ],
                },
                t.soundId,
            );
        return n
            ? (0, l.jsx)("span", { className: s()(eP.Vs, i), children: d })
            : (0, l.jsx)(eN.vN, {
                  children: (0, l.jsxs)("button", {
                      type: "button",
                      className: null == r ? eP.Vs : eP.A,
                      "aria-label": c,
                      onKeyDown: e_,
                      onClick: (e) => {
                          (e.stopPropagation(), a?.(), u());
                      },
                      children: [
                          r ?? d,
                          (0, l.jsxs)("span", {
                              className: eP.mP,
                              "aria-hidden": "true",
                              children: [
                                  (0, l.jsx)("span", { className: eP.x3 }),
                                  (0, l.jsx)(N.VoiceNormalIcon, {
                                      size: "sm",
                                      color: "currentColor",
                                      className: eP.Bp,
                                  }),
                              ],
                          }),
                      ],
                  }),
              });
    }),
    ew = "ArrowLeft",
    eL = "ArrowRight";
var eD = n(130496),
    eM = n(768755);
function eU(e) {
    let { sounds: t } = e,
        [n, r] = i.useState(0),
        [a, o] = i.useState(null),
        u = i.useRef(null),
        { isFocusing: c, isHoveringOrFocusing: d } = (0, ev.A)(u),
        h = i.useRef(null),
        f = (0, p.bG)([eb.Ay], () => eb.Ay.useReducedMotion),
        m = "rtl" === (0, eh.Y)().direction,
        g = t.length >= 2,
        x = t.length > 1,
        S = t.length > 2,
        E = t.length > 0,
        y = E ? n % t.length : 0,
        A = E ? (y + (a ?? 0) + t.length) % t.length : 0,
        C = -1 === a ? A : y,
        I = t[C],
        b = t[A],
        v = i.useCallback(
            (e) => {
                g && null == a && (f ? r((n) => (n + e + t.length) % t.length) : o(e));
            },
            [g, t.length, a, f],
        ),
        N = i.useCallback(() => {
            null != a && (r(A), o(null));
        }, [a, A]);
    return (i.useEffect(() => {
        var e;
        let t;
        if (null == a) return;
        let n = h.current,
            l = setTimeout(
                N,
                (Number.isFinite(
                    (t = Number.parseFloat(
                        (e = null == n ? "" : getComputedStyle(n).getPropertyValue("--motion-spring-subtle-duration")),
                    )),
                )
                    ? t * (e.trim().endsWith("ms") ? 1 : 1e3)
                    : 0) + 100,
            ),
            i = (e) => {
                e.target === n && N();
            };
        return (
            n?.addEventListener("animationcancel", i),
            () => {
                (clearTimeout(l), n?.removeEventListener("animationcancel", i));
            }
        );
    }, [a, N]),
    i.useEffect(() => {
        if (f || d || !g || null != a) return;
        let e = setInterval(() => v(1), 3e3);
        return () => clearInterval(e);
    }, [f, d, g, a, v]),
    f && null != a && (r(A), o(null)),
    null == I)
        ? null
        : (0, l.jsxs)("div", {
              ref: u,
              role: "group",
              "aria-roledescription": eR.intl.string(eD.default.fUfSsZ),
              "aria-label": eR.intl.string(eD.default.ZDndBD),
              className: s()(eM.Dk, { [eM.$j]: 1 === a, [eM.FC]: -1 === a }),
              onKeyDown: function (e) {
                  g &&
                      (e.key === ew || e.key === eL) &&
                      (e.preventDefault(), e.stopPropagation(), v(e.key === (m ? eL : ew) ? -1 : 1));
              },
              children: [
                  (0, l.jsx)("div", {
                      className: eM.kn,
                      children: (0, l.jsx)(eS.K, {
                          "aria-label": eR.intl.string(eR.t.vgfxaA),
                          variant: "icon-only",
                          size: "sm",
                          icon: eC.ChevronSmallLeftIcon,
                          disabled: !g,
                          onKeyDown: e_,
                          onClick: () => v(-1),
                      }),
                  }),
                  (0, l.jsx)("div", {
                      className: eM.Q6,
                      dir: "ltr",
                      children: (0, l.jsxs)(eO, {
                          sound: b,
                          onPreview: N,
                          children: [
                              S
                                  ? (0, l.jsx)("span", {
                                        className: eM.u2,
                                        "aria-hidden": "true",
                                        children: (0, l.jsx)(eO, {
                                            sound: t[(C + 2) % t.length],
                                            isDecorative: !0,
                                            className: eM.N4,
                                        }),
                                    })
                                  : null,
                              x
                                  ? (0, l.jsx)("span", {
                                        className: eM.wQ,
                                        "aria-hidden": "true",
                                        children: (0, l.jsx)(eO, { sound: t[(C + 1) % t.length], isDecorative: !0 }),
                                    })
                                  : null,
                              (0, l.jsx)("span", {
                                  ref: h,
                                  className: eM.ip,
                                  "aria-hidden": "true",
                                  onAnimationEnd: (e) => {
                                      e.target === e.currentTarget && N();
                                  },
                                  children: (0, l.jsx)(eO, { sound: I, isDecorative: !0, className: eM.ZB }),
                              }),
                          ],
                      }),
                  }),
                  (0, l.jsx)("div", {
                      className: eM.K2,
                      children: (0, l.jsx)(eS.K, {
                          "aria-label": eR.intl.string(eR.t.XiOHRX),
                          variant: "icon-only",
                          size: "sm",
                          icon: eI.ChevronSmallRightIcon,
                          disabled: !g,
                          onKeyDown: e_,
                          onClick: () => v(1),
                      }),
                  }),
                  (0, l.jsx)("div", {
                      className: eM.uF,
                      "aria-live": c || f ? "polite" : "off",
                      "aria-atomic": "true",
                      children: eR.intl.formatToPlainString(eD.default.gi5HMy, {
                          soundName: I.name,
                          position: C + 1,
                          total: t.length,
                      }),
                  }),
              ],
          });
}
var eV = n(682901),
    eW = n(983622);
function eF(e) {
    let { sounds: t, hasNitro: n, onClose: i, onCheckItOutClick: r, onGetNitroClick: a } = e,
        { direction: o } = (0, eh.Y)(),
        d = (0, R.GV)(),
        { theme: h } = (0, ef.wR)(),
        f = (0, em.q)(h),
        { analyticsLocations: m } = (0, c.Ay)(u.A.PREMIUM_UPSELL);
    return 0 === t.length
        ? null
        : (0, l.jsx)("div", {
              className: eW.lm,
              children: (0, l.jsxs)("section", {
                  className: s()(eW.vK, { [eW.F6]: f }),
                  "aria-labelledby": d,
                  dir: o,
                  children: [
                      (0, l.jsxs)("div", {
                          className: eW.Zp,
                          children: [
                              (0, l.jsxs)(ep.B, {
                                  gap: 12,
                                  justify: "center",
                                  fullWidth: !1,
                                  className: eW.Qs,
                                  children: [
                                      (0, l.jsxs)(ep.B, {
                                          gap: 4,
                                          fullWidth: !1,
                                          children: [
                                              (0, l.jsxs)(ep.B, {
                                                  direction: "horizontal",
                                                  align: "center",
                                                  wrap: !0,
                                                  gap: 4,
                                                  fullWidth: !1,
                                                  children: [
                                                      (0, l.jsx)(E.NitroWheelIcon, {
                                                          size: "xs",
                                                          color: "var(--icon-default)",
                                                      }),
                                                      (0, l.jsx)(I.D, {
                                                          id: d,
                                                          variant: "heading-xs/semibold",
                                                          color: "text-default",
                                                          children: eR.intl.string(eD.default.zzXrvT),
                                                      }),
                                                      (0, l.jsx)(b.E, { type: "beta", variant: "primary" }),
                                                  ],
                                              }),
                                              (0, l.jsx)(eg.E, {
                                                  variant: "body-sm/medium",
                                                  color: "text-default",
                                                  children: eR.intl.format(eD.default.codVim, { count: 10 }),
                                              }),
                                          ],
                                      }),
                                      (0, l.jsx)("div", {
                                          children: n
                                              ? (0, l.jsx)(ex.$, {
                                                    size: "sm",
                                                    minWidth: 64,
                                                    variant: "secondary",
                                                    text: eR.intl.string(eD.default["2ChYpV"]),
                                                    onKeyDown: e_,
                                                    onClick: r,
                                                })
                                              : (0, l.jsx)(c.f5, {
                                                    value: m,
                                                    children: (0, l.jsx)(eA.A, {
                                                        size: "sm",
                                                        minWidth: 64,
                                                        subscriptionTier: eV.pe.TIER_2,
                                                        buttonTextOverride: eR.intl.string(eR.t.hIVbiP),
                                                        onKeyDown: e_,
                                                        onClick: a,
                                                    }),
                                                }),
                                      }),
                                  ],
                              }),
                              (0, l.jsx)(eU, { sounds: t }),
                          ],
                      }),
                      (0, l.jsx)("div", {
                          className: eW.VN,
                          children: (0, l.jsx)(eS.K, {
                              "aria-label": eR.intl.string(eR.t.WAI6xu),
                              icon: eE.XXsmallIcon,
                              variant: "icon-only",
                              size: "sm",
                              onKeyDown: e_,
                              onClick: i,
                          }),
                      }),
                      (0, l.jsx)(ey.c, { gap: 8, className: eW.Eb }),
                      (0, l.jsx)("div", { "aria-hidden": !0, className: eW.D7 }),
                  ],
              }),
          });
}
var eB = n(232212),
    eG = n(49999);
function eK(e) {
    let { sounds: t, hasNitro: n, markAsDismissed: r, onCheckItOutClick: s, onGetNitroClick: a, onDismissFocus: o } = e,
        u = i.useRef(null),
        c = i.useRef(!1);
    function d(e, t) {
        c.current ||
            ((c.current = !0), u.current?.contains(document.activeElement) === !0 && o(), (0, eB.$u)(), r(e), t?.());
    }
    return (0, l.jsx)("div", {
        ref: u,
        children: (0, l.jsx)(eF, {
            sounds: t,
            hasNitro: n,
            onClose: () => d(eG.i.USER_DISMISS),
            onCheckItOutClick: () => d(eG.i.TAKE_ACTION, s),
            onGetNitroClick: () => d(eG.i.TAKE_ACTION, a),
        }),
    });
}
var eH = n(114028),
    ez = n(164636),
    eq = n(554146),
    eQ = n(191023),
    e$ = n(192308),
    eZ = n(28863),
    eX = n(695366),
    eY = n(789645),
    eJ = n(826673),
    e0 = n(371680),
    e1 = n(71393),
    e2 = n(532624),
    e5 = n(531685),
    e8 = n(723702),
    e3 = n(350535),
    e6 = n(652215),
    e4 = n(115023);
function e7(e) {
    let { soundboardSound: t, closePicker: i } = e,
        r = (0, d.RQ)((e) => e.searchQuery),
        s = (0, ez.bG)([er.A], () => null != t && er.A.isFavoriteSound(t.soundId)),
        a = (0, ez.bG)([e1.A], () => e1.A.getGuild(t?.guildId)),
        o = (0, ez.bG)([eb.Ay], () => eb.Ay.useReducedMotion, []),
        u = (0, ez.bG)([e5.A], () => e5.A.isFocused()),
        c = (0, ez.bG)([e2.Ay], () => e2.Ay.getKeybindForAction(e6.hCu.SOUNDBOARD_HOLD));
    if (null != t && r.length > 0)
        return (0, l.jsx)(e0.A, {
            graphicPrimary:
                null != t.emojiId || null != t.emojiName
                    ? (0, l.jsx)(ek.A, { emojiId: t.emojiId, emojiName: t.emojiName, className: e4.Zg })
                    : (0, l.jsx)(eQ.ImageIcon, { size: "md", color: "currentColor", className: e4.Zg }),
            graphicSecondary: null != a ? (0, l.jsx)(P.A, { guild: a, shouldAnimate: !o && u }) : null,
            titlePrimary: (0, ei._9)(t),
            titleSecondary: a?.name,
            isFavorite: s,
        });
    function h() {
        (i(),
            (0, e$.mM)(async () => {
                let { default: e } = await Promise.all([n.e(161411), n.e(498640), n.e(454085), n.e(912618)]).then(
                    n.bind(n, 29681),
                );
                return (t) => (0, l.jsx)(e, { ...t });
            }));
    }
    let f = (0, eJ.k8)(eq.M.SOUNDBOARD_KEYBIND_TIP),
        m =
            null != c && (0, e8.uF)() && !f
                ? eR.intl.format(eR.t.udMTth, {
                      keybind: (0, e3.dI)(c.shortcut, !0),
                      openSettingsHook: (e, t) => (0, l.jsx)(eZ.Anchor, { onClick: h, children: e }, t),
                  })
                : null;
    return null == m
        ? null
        : (0, l.jsxs)("div", {
              className: e4.g,
              children: [
                  (0, l.jsx)(eX.CircleErrorIcon, {
                      size: "custom",
                      width: 20,
                      height: 20,
                      color: "currentColor",
                      className: e4.QW,
                  }),
                  (0, l.jsx)(eg.E, { variant: "body-sm/medium", color: "text-default", className: e4.L5, children: m }),
                  (0, l.jsx)(C.D, {
                      className: e4.b,
                      onClick: function () {
                          return (0, eJ.Dr)(eq.M.SOUNDBOARD_KEYBIND_TIP);
                      },
                      children: (0, l.jsx)(eY.XSmallIcon, { size: "xs", color: "currentColor" }),
                  }),
              ],
          });
}
var e9 = n(314836),
    te = n(734091),
    tt = n(148866),
    tn = n(980504),
    tl = n(698279),
    ti = n(635799);
function tr(e) {
    let { onSeen: t } = e,
        n = (0, _.A)({ onVisible: t, minTimeVisibleMs: 500 });
    return (0, l.jsx)("div", { ref: n, "aria-hidden": !0 });
}
function ts(e) {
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
            a && (0, l.jsx)($.A, { className: ti.yH }),
            (0, l.jsxs)("div", {
                className: s()(ti.hd, { [ti.Jb]: r, [ti.VD]: r }),
                children: [
                    (0, l.jsx)(C.D, {
                        className: ti.bV,
                        onClick: i,
                        onKeyDown: (e) => e.stopPropagation(),
                        "aria-expanded": !n,
                        children: (0, l.jsxs)("div", {
                            className: ti.M2,
                            children: [
                                (function () {
                                    switch (t.type) {
                                        case es.Cx.FAVORITES:
                                            return (0, l.jsx)(g.StarIcon, {
                                                size: "xs",
                                                color: "currentColor",
                                                className: ti.nr,
                                            });
                                        case es.Cx.FREQUENTLY_USED:
                                            return (0, l.jsx)(x.ClockIcon, {
                                                size: "xs",
                                                color: "currentColor",
                                                className: ti.nr,
                                            });
                                        case es.Cx.GUILD:
                                            return (0, l.jsx)(P.A, { guild: t.guild, height: 16, width: 16 });
                                        case es.Cx.DEFAULTS:
                                            return (0, l.jsx)(S.ClydeIcon, {
                                                size: "custom",
                                                width: 28,
                                                height: 28,
                                                color: "currentColor",
                                                className: ti.nr,
                                            });
                                        case es.Cx.NITRO_PREMIUM:
                                            return (0, l.jsx)(E.NitroWheelIcon, {
                                                size: "custom",
                                                width: 14,
                                                height: 14,
                                                color: "currentColor",
                                                className: ti.nr,
                                            });
                                        case es.Cx.SEARCH:
                                            return (0, l.jsx)(y.MagnifyingGlassIcon, {
                                                size: "md",
                                                color: "currentColor",
                                                className: ti.nr,
                                            });
                                        case es.Cx.TOP_SOUNDS:
                                            return (0, l.jsx)(A.TrophyIcon, {
                                                size: "xs",
                                                color: "currentColor",
                                                className: ti.nr,
                                            });
                                    }
                                })(),
                                (0, l.jsx)(I.D, {
                                    variant: "body-sm/semibold",
                                    color: "none",
                                    className: ti.Gf,
                                    children: (function () {
                                        switch (t.type) {
                                            case es.Cx.FAVORITES:
                                                return eR.intl.string(eR.t.k8fFjp);
                                            case es.Cx.FREQUENTLY_USED:
                                                return eR.intl.string(eR.t["+cGVV6"]);
                                            case es.Cx.GUILD:
                                                return t.guild.name;
                                            case es.Cx.DEFAULTS:
                                                return eR.intl.string(eR.t.Rtvk9X);
                                            case es.Cx.NITRO_PREMIUM:
                                                return eR.intl.string(eD.default.zzXrvT);
                                            case es.Cx.SEARCH:
                                                return eR.intl.string(eR.t["zkoeq/"]);
                                            case es.Cx.TOP_SOUNDS:
                                                return eR.intl.formatToPlainString(eR.t.GXs41w, {
                                                    guildName: t.guild.name,
                                                });
                                        }
                                    })(),
                                }),
                                t.type === es.Cx.NITRO_PREMIUM &&
                                    (0, l.jsx)("span", {
                                        className: ti.Ad,
                                        children: (0, l.jsx)(b.E, { type: "beta", variant: "primary" }),
                                    }),
                                o &&
                                    (0, l.jsx)("span", {
                                        className: ti.Ad,
                                        children: (0, l.jsx)(b.E, { type: "new", variant: "primary" }),
                                    }),
                                (0, l.jsx)(en.A, {
                                    className: ti.nr,
                                    direction: n ? en.A.Directions.RIGHT : en.A.Directions.DOWN,
                                }),
                            ],
                        }),
                    }),
                    null != u && (0, l.jsx)(tr, { onSeen: u }),
                ],
            }),
        ],
    });
}
function ta() {
    return (0, l.jsx)(T.A, { message: eR.intl.string(eR.t.bgDdNK) });
}
function to(e) {
    let { className: t } = e,
        n = (0, p.bG)([er.A], () => er.A.isSoundboardVolumeMuted()) ? v.VoiceXIcon : N.VoiceNormalIcon;
    return (0, l.jsx)(n, { size: "md", color: "currentColor", className: t });
}
function tu() {
    return -153;
}
function tc(e) {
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
            canShowNitroSoundsCarousel: P = !1,
        } = e,
        { analyticsLocations: w } = (0, c.Ay)(u.A.PREMIUM_UPSELL),
        [L, D] = i.useState(null),
        U = (0, R.GV)(),
        V = (0, p.bG)([ee.default], () => ee.default.getCurrentUser()),
        W = !I && (null == h || (b && M.Ay.canUseSoundboardEverywhere(V))),
        { placement: F } = ea.fe.useConfig({ location: tn.K1 }, { autoTrackExposure: W }),
        B = (0, eu.A)(tn.K1),
        G = W && F !== ea.XQ.OFF,
        {
            analyticsLocations: $,
            analyticsLocation: en,
            handleSelectItem: eh,
            openPremiumUpsellForSound: ef,
        } = (0, tt.A)({
            channel: r,
            onClose: o,
            onSelect: h,
            shouldValidateSelectedSound: f,
            suppressPlaySound: g,
            shouldShowLockedSounds: x,
            shouldIncludeNitroPremiumSounds: G,
        }),
        em = (0, M.TW)(V, eV.PremiumTypes.TIER_2),
        ep = (0, p.bG)([et.A], () => et.A.getVoiceState(t, V?.id ?? "")),
        eg = ep?.selfDeaf || ep?.mute || ep?.suppress,
        ex = (0, d.RQ)((e) => e.searchQuery),
        [eS, eE] = (0, eB.Ay)(F, P && G && B.length > 0),
        {
            categories: ey,
            availableSounds: eA,
            soundCounts: eC,
            isFetching: eI,
        } = (0, ec.Ay)(r, { favoritableNitroPremiumSounds: G ? B : tn.pD }, I),
        { sections: eb, searchableSounds: ev } = i.useMemo(
            () =>
                G && 0 !== B.length
                    ? { sections: (0, ec.Er)(ey, B, em), searchableSounds: [...eA, ...B] }
                    : { sections: ey, searchableSounds: eA },
            [ey, eA, B, G, em],
        ),
        { isNewSound: eN, markGuildSeen: ek } = (0, ed.A)(),
        eT = i.useMemo(() => {
            let e = new Map();
            for (let { categoryInfo: t, items: n } of eb) {
                if (t.type !== es.Cx.GUILD) continue;
                let l = n.filter((e) => e.type === es.uq.SOUND && eN(e.sound)).length;
                l > 0 && e.set(t.guild.id, l);
            }
            return e;
        }, [eb, eN]),
        ej = eT.size > 0,
        [e_, eP] = i.useState([]),
        eO = i.useMemo(() => (G ? e_ : e_.filter((e) => !(0, ei.LS)(e))), [e_, G]),
        ew = (0, ec.Ip)(eb, eO, ex),
        eL = (0, d.RQ)((e) => e.isNitroLockedSectionVisible),
        eD = i.useMemo(() => ew.filter((e) => e.items.length > 0), [ew]),
        eM = eD.findIndex((e) => {
            let { categoryInfo: t } = e;
            return t.type === es.Cx.NITRO_PREMIUM;
        }),
        [eU, eW] = i.useState(_);
    eU && !eI && "" === ex && (eW(!1), eM >= 0 && O.LW.setActiveCategoryIndex(eM));
    let eF = i.useMemo(
            () => eD.findLastIndex((e) => !!(0, M.Em)(e.categoryInfo) && e.categoryInfo.isNitroLocked),
            [eD],
        ),
        ez = !em && x && -1 !== eF,
        eq = !em && x && -1 !== eF,
        eQ = Y.b0.useSetting(),
        e$ = i.useMemo(() => new Set(eQ), [eQ]),
        eZ = null == r,
        eX = M.Ay.canUseCustomCallSounds(V),
        eY = i.useCallback(
            (e) => {
                (e$.has(e) ? e$.delete(e) : e$.add(e), Y.b0.updateSetting(Array.from(e$)));
            },
            [e$],
        ),
        eJ = i.useRef(null),
        e0 = (0, H.A)({ expressionsListRef: eJ, store: O.LW, getScrollOffsetForCategory: tu }),
        e1 = i.useCallback(() => {
            let e = eb.filter((e) => {
                    let { items: t } = e;
                    return t.length > 0;
                }),
                t = e.findIndex((e) => {
                    let { categoryInfo: t } = e;
                    return t.type === es.Cx.NITRO_PREMIUM;
                });
            if (t < 0) return;
            let n = `${e[t].key}`;
            (e$.has(n) && eY(n), e0(t));
        }, [eb, e$, eY, e0]),
        e2 = i.useCallback(() => {
            ((0, eB.$u)(), eE(eG.i.TAKE_ACTION));
        }, [eE]),
        e5 = i.useCallback(() => {
            (0, te.A)({ upsellType: eV.e.SOUND_QUICK_ACCESS_PICKER_SOUND_CLICKED, analyticsLocations: w });
        }, [w]),
        e8 = eS
            ? (e) => {
                  let { focusSearchBar: t } = e;
                  return (0, l.jsx)(eK, {
                      sounds: B,
                      hasNitro: em,
                      markAsDismissed: eE,
                      onCheckItOutClick: e1,
                      onGetNitroClick: e5,
                      onDismissFocus: t,
                  });
              }
            : void 0,
        e3 = i.useCallback(
            (e, n, i, a, o) => {
                let u = eD[i.sectionIndex],
                    c = x && (0, eH.B)(u.categoryInfo, em, t) && ez;
                return (0, l.jsx)(
                    "ul",
                    {
                        ...n,
                        className: s()(ti.a, { [ti.uL]: c }),
                        children: e.map((e, t) => {
                            let n =
                                e.item.type === es.uq.SOUND
                                    ? `sound-${e.item.sound.soundId}`
                                    : `add-sound-${e.item.guild.id}`;
                            return (0, l.jsx)(
                                e9.A,
                                {
                                    descriptor: e,
                                    soundButtonProps: {
                                        channel: r,
                                        interactive: eZ ? eX : !eg,
                                        forceSecondaryActions: !0,
                                        analyticsLocations: (0, tt.M)($, e.category),
                                    },
                                    rowIndex: i.rowIndex,
                                    columnIndex: t,
                                    isUsingKeyboardNavigation: i.isUsingKeyboardNavigation,
                                    suppressPlaySound: g,
                                    getItemProps: a,
                                    onSelectItem: eh,
                                    onItemMouseEnter: o,
                                    buttonOverlay: E,
                                    isNitroLocked: c,
                                    showLockForDisabledSound: x,
                                    inExpressionPicker: v,
                                    isNew: ej && e.item.type === es.uq.SOUND && eN(e.item.sound),
                                },
                                n,
                            );
                        }),
                    },
                    `row-${n["aria-rowindex"]}`,
                );
            },
            [eD, x, em, t, g, eh, r, eZ, eX, eg, $, E, ez, v, ej, eN],
        ),
        e4 = i.useCallback(
            (e, t) => {
                if (e <= 0 || !x) return !1;
                let n = eD[e],
                    l = eD[e - 1],
                    i = (0, eH.B)(n.categoryInfo, em, t),
                    r = (0, eH.B)(l.categoryInfo, em, t);
                return i && !r;
            },
            [eD, x, em],
        ),
        tr = i.useCallback(() => {
            null != er.A.getSoundById("3") && ef();
        }, [ef]),
        tc = i.useCallback(() => {
            let e = (0, M.Dd)(eV.PremiumTypes.TIER_2);
            return eR.intl.format(eR.t["tw/SSq"], { nitroTierName: e, onClick: tr });
        }, [tr]),
        td = i.useCallback((e) => (e4(e, t) ? 65 : 32), [t, e4]),
        th = i.useCallback(
            (e) => {
                let t = e === eD.length - 1;
                return eq && t ? 70 : ez && e === eF ? 20 : 0;
            },
            [eD.length, ez, eq, eF],
        ),
        tf = i.useCallback((e, t) => (0, l.jsx)("div", { children: t }, e), []),
        tm = i.useCallback(
            (e, n) => {
                let i = `${e.key}`,
                    r = x && (0, eH.B)(e.categoryInfo, em, t),
                    s = e4(n, t),
                    a = e$.has(i),
                    { categoryInfo: o } = e,
                    u = o.type === es.Cx.GUILD && eT.has(o.guild.id) ? o.guild.id : null;
                return (0, l.jsx)(
                    ts,
                    {
                        categoryInfo: e.categoryInfo,
                        toggleCollapsed: function () {
                            (el.default.track(e6.HAw.EXPRESSION_PICKER_CATEGORY_COLLAPSE_TOGGLED, {
                                location: { page: e6.liQ.SOUNDBOARD_POPOUT },
                                tab: tl.kx.SOUNDBOARD,
                                guild_id: t ?? null,
                                collapsed: !a,
                                sticker_pack_id: null,
                                num_expressions: e.items.length,
                            }),
                                eY(i));
                        },
                        collapsed: a,
                        isSectionNitroLocked: r && ez,
                        showNitroDivider: s && ez,
                        showNewBadge: ej && null != u,
                        onNewSoundsSeen: null == u || a ? void 0 : () => ek(u),
                    },
                    `header-${i}`,
                );
            },
            [e$, eY, t, e4, x, em, ez, eT, ej, ek],
        ),
        tp = i.useCallback(
            (e, t) => {
                let n = t === eD.length - 1,
                    i = t === eF;
                return eq && n
                    ? (0, l.jsx)("div", { className: s()(ti.Lk, { [ti.Ns]: i }) })
                    : ez && t === eF
                      ? (0, l.jsx)("div", { className: s()(ti.a3, { [ti.Ns]: i }) })
                      : null;
            },
            [eF, ez, eq, eD.length],
        ),
        tg = i.useCallback((e) => eP((0, eo.lG)(e, ev, V, r, $)), [r, V, ev, $]),
        tx = i.useCallback(
            (e) => {
                (0, k.L3)(e, async () => {
                    let { default: e } = await n.e(702894).then(n.bind(n, 507773));
                    return (t) => (0, l.jsx)(e, { sourceAnalyticsLocations: $, ...t });
                });
            },
            [$],
        ),
        tS = i.useCallback(
            () =>
                v
                    ? (0, l.jsx)(q.Gq, {
                          renderPopout: () => (0, l.jsx)(q.qn, {}),
                          tooltipText: eR.intl.string(eR.t["19lt24"]),
                          position: "top",
                          clickableClassName: s()(ti.Jm, ti.Zz),
                          children: (0, l.jsx)(N.VoiceNormalIcon, {
                              size: "md",
                              color: "currentColor",
                              className: ti.By,
                          }),
                      })
                    : (0, l.jsx)(C.D, {
                          tabIndex: 0,
                          className: ti.Jm,
                          onClick: tx,
                          "aria-label": eR.intl.string(eR.t.wQKOBb),
                          children: (0, l.jsx)(to, { className: ti.By }),
                      }),
            [v, tx],
        ),
        tE = i.useCallback(
            (e, n) =>
                (0, l.jsx)(eH.A, {
                    soundboardListRef: e,
                    soundsGrid: n,
                    categories: eb,
                    shouldUpsellLockedCategories: ez,
                    listPadding: y,
                    guildId: t,
                    inExpressionPicker: v,
                    newSoundCountByGuildId: ej ? eT : void 0,
                    isNewSound: eN,
                    getSectionHeaderHeight: td,
                    isNitroSoundsCarouselVisible: eS,
                    onNitroSoundsCategoryClick: e2,
                }),
            [eb, y, ez, t, v, ej, eT, eN, td, eS, e2],
        ),
        ty = i.useCallback(() => {
            let e = (0, z.qD)();
            return (0, M.LE)(e, eV.pe.TIER_2) ?? eR.intl.string(eR.t.pj0XBN);
        }, []);
    i.useEffect(() => {
        eq &&
            eL &&
            el.default.track(e6.HAw.PREMIUM_UPSELL_VIEWED, {
                type: eV.e.SOUNDBOARD_PICKER_FLOATING_UPSELL,
                location: en,
                location_stack: w,
                sku_id: M.Ay.getSkuIdForPremiumType(eV.PremiumTypes.TIER_2),
                voice_guild_id: J.A.getGuildId() ?? null,
            });
    }, [en, w, eq, eL]);
    let tA = i.useCallback(
            () =>
                eq
                    ? (0, l.jsx)(Q.d, {
                          showUpsell: eL,
                          text: tc(),
                          button: ty(),
                          buttonAnalyticsObject: { section: e6.JJy.SOUND_PICKER_FLOATING_UPSELL },
                          leadingAction: (0, l.jsx)(Z.l, {
                              size: "sm",
                              className: ti.ij,
                              location: u.A.PREMIUM_WISHLIST_SOUNDBOARD_UPSELL,
                              forceDarkTheme: !0,
                          }),
                      })
                    : null,
            [tc, ty, eq, eL],
        ),
        tC = i.useCallback(
            (e) =>
                e?.item.type === es.uq.SOUND
                    ? (0, l.jsx)(e7, { closePicker: o, soundboardSound: e?.item.sound ?? null })
                    : null,
            [o],
        ),
        tI = (0, p.bG)([J.A], () => J.A.getMediaSessionId());
    return ((0, j.A)({
        type: m.ImpressionTypes.POPOUT,
        name: m.ImpressionNames.SOUNDBOARD_POPOUT,
        properties: {
            source: T,
            guild_id: t,
            media_session_id: tI,
            available_custom_sounds_count: eC.unlockedCustomSoundCount,
            unavailable_custom_sounds_count: eC.lockedCustomSoundCount,
            favorite_sounds_count: eC.favoriteSoundCount,
            type: tn.c4.FULL_PICKER,
        },
    }),
    eU)
        ? null
        : (0, l.jsxs)(l.Fragment, {
              children: [
                  null != L
                      ? (0, l.jsx)(X.A, {
                            title: eR.intl.string(v ? eR.t.rZEEvU : eR.t.jGDYF0),
                            description: eR.intl.string(v ? eR.t.ZPNG5A : eR.t["grL/hg"]),
                            analyticsLocationSection: e6.JJy.SOUNDBOARD_SOUND_PICKER_UPSELL,
                            upsellViewedTrackingData: {
                                type: eV.e.SOUND_PICKER_SOUND_CLICKED,
                                is_external: !0,
                                location: { ...en, object: e6.ZSU.SOUNDBOARD_SOUND },
                                location_stack: w,
                                sku_id: M.Ay.getSkuIdForPremiumType(eV.PremiumTypes.TIER_2),
                                voice_guild_id: J.A.getGuildId(),
                            },
                            onClose: () => D(null),
                            onUpsellClicked: o,
                        })
                      : void 0,
                  (0, l.jsx)(K, {
                      categories: eD,
                      collapsedCategories: e$,
                      containerWidth: a,
                      store: O.LW,
                      onSelectItem: eh,
                      onSearchExpressions: tg,
                      hasSearchResults: eO.length > 0,
                      defaultSearchPlaceholder: eR.intl.string(eR.t.sKt3xS),
                      renderRow: e3,
                      renderSectionHeader: tm,
                      renderSectionFooter: tp,
                      renderSection: tf,
                      renderCategoryList: tE,
                      renderHeaderAccessories: tS,
                      rowHeight: 48,
                      sectionHeaderHeight: td,
                      sectionFooterHeight: th,
                      itemNodeWidth: 150,
                      gridNavigatorId: U,
                      renderEmptySearchState: ta,
                      renderInspector: tC,
                      gridNotice: S,
                      renderListHeader: e8,
                      listHeaderHeight: 153,
                      renderHeader: A,
                      renderUpsell: tA,
                      expressionsListRef: eJ,
                  }),
              ],
          });
}
var td = n(70317);
function th(e) {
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
        { analyticsLocations: P } = (0, c.Ay)(u.A.SOUNDBOARD_POPOUT),
        O = A ? void 0 : { height: 520 };
    return (
        i.useEffect(() => {
            R();
        }, [R]),
        i.useEffect(() => {
            A || (0, d.Ri)("");
        }, [A]),
        (0, l.jsx)(c.f5, {
            value: P,
            children: (0, l.jsxs)(a.l, {
                style: O,
                className: s()(td.Nz, { [td.Bg]: _, [td.yV]: A }),
                children: [
                    k && null != t && n?.id != null ? (0, l.jsx)(h.A, { guildId: t, channelId: n.id }) : null,
                    _
                        ? (0, l.jsx)(o.y, {})
                        : (0, l.jsx)(tc, {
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
