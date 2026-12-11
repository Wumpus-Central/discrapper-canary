n.d(t, { A: () => td });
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
                        F({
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
    K = n(904289);
function G(e) {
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
        F = 0 === t.length,
        G = (0, d.RQ)((e) => e.searchQuery),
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
        o(G);
    }, [o, G]),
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
            null != L ? L(eu) : (0, l.jsxs)("div", { className: K.wx, children: [" ", eu, " "] }),
            F && null != m
                ? m(K.p$)
                : (0, l.jsxs)(l.Fragment, {
                      children: [
                          A(M, q),
                          null != R && null == eo && (0, l.jsx)("div", { className: K.Eb, children: R }),
                          (0, l.jsx)("div", {
                              ref: U,
                              className: K.AD,
                              id: _,
                              ...ee,
                              children:
                                  null != z
                                      ? (0, l.jsx)(W, {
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
    ee = n(977997),
    et = n(147925),
    en = n(129230),
    el = n(942875),
    ei = n(209932),
    er = n(807348),
    es = n(123741),
    ea = n(147472),
    eo = n(895220),
    eu = n(105415),
    ec = n(258204),
    ed = n(677654),
    eh = n(38021),
    ef = n(366010),
    em = n(331322),
    ep = n(834730),
    eg = n(43990),
    ex = n(408278),
    eS = n(342917),
    eE = n(404778),
    ey = n(465794),
    eA = n(921853),
    eC = n(320448),
    eI = n(775602),
    eb = n(713517),
    ev = n(559106),
    eN = n(565645),
    ek = n(792348),
    eT = n(650583);
function ej(e) {
    (e.key === eT.dh.ENTER || e.key === eT.dh.SPACE) && e.stopPropagation();
}
var e_ = n(146587),
    eR = n(958623);
let eO = i.memo(function (e) {
        let { sound: t, isDecorative: n = !1, className: i, children: r, onPreview: a } = e,
            { direction: o } = (0, ed.Y)(),
            { previewSound: u } = (0, ek.A)(t, null),
            c = e_.intl.formatToPlainString(e_.t["/8fYO5"], { emojiName: t.emojiName, soundName: t.name }),
            d = (0, l.jsxs)(
                "span",
                {
                    className: eR.Us,
                    dir: o,
                    children: [
                        (0, l.jsx)("span", {
                            className: eR.aP,
                            "aria-hidden": "true",
                            children: (0, l.jsx)(eN.A, {
                                emojiId: t.emojiId,
                                emojiName: t.emojiName ?? "\uD83D\uDD0A",
                                shouldAnimate: !1,
                                size: "jumbo",
                            }),
                        }),
                        (0, l.jsx)(ep.E, {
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
            ? (0, l.jsx)("span", { className: s()(eR.Vs, i), children: d })
            : (0, l.jsx)(ev.vN, {
                  children: (0, l.jsxs)("button", {
                      type: "button",
                      className: null == r ? eR.Vs : eR.A,
                      "aria-label": c,
                      onKeyDown: ej,
                      onClick: (e) => {
                          (e.stopPropagation(), a?.(), u());
                      },
                      children: [
                          r ?? d,
                          (0, l.jsxs)("span", {
                              className: eR.mP,
                              "aria-hidden": "true",
                              children: [
                                  (0, l.jsx)("span", { className: eR.x3 }),
                                  (0, l.jsx)(N.VoiceNormalIcon, {
                                      size: "sm",
                                      color: "currentColor",
                                      className: eR.Bp,
                                  }),
                              ],
                          }),
                      ],
                  }),
              });
    }),
    eP = "ArrowLeft",
    ew = "ArrowRight";
var eL = n(130496),
    eD = n(768755);
function eM(e) {
    let { sounds: t } = e,
        [n, r] = i.useState(0),
        [a, o] = i.useState(null),
        u = i.useRef(null),
        { isFocusing: c, isHoveringOrFocusing: d } = (0, eb.A)(u),
        h = i.useRef(null),
        f = (0, p.bG)([eI.Ay], () => eI.Ay.useReducedMotion),
        m = "rtl" === (0, ed.Y)().direction,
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
              "aria-roledescription": e_.intl.string(eL.default.fUfSsZ),
              "aria-label": e_.intl.string(eL.default.ZDndBD),
              className: s()(eD.Dk, { [eD.$j]: 1 === a, [eD.FC]: -1 === a }),
              onKeyDown: function (e) {
                  g &&
                      (e.key === eP || e.key === ew) &&
                      (e.preventDefault(), e.stopPropagation(), v(e.key === (m ? ew : eP) ? -1 : 1));
              },
              children: [
                  (0, l.jsx)("div", {
                      className: eD.kn,
                      children: (0, l.jsx)(ex.K, {
                          "aria-label": e_.intl.string(e_.t.vgfxaA),
                          variant: "icon-only",
                          size: "sm",
                          icon: eA.ChevronSmallLeftIcon,
                          disabled: !g,
                          onKeyDown: ej,
                          onClick: () => v(-1),
                      }),
                  }),
                  (0, l.jsx)("div", {
                      className: eD.Q6,
                      dir: "ltr",
                      children: (0, l.jsxs)(eO, {
                          sound: b,
                          onPreview: N,
                          children: [
                              S
                                  ? (0, l.jsx)("span", {
                                        className: eD.u2,
                                        "aria-hidden": "true",
                                        children: (0, l.jsx)(eO, {
                                            sound: t[(C + 2) % t.length],
                                            isDecorative: !0,
                                            className: eD.N4,
                                        }),
                                    })
                                  : null,
                              x
                                  ? (0, l.jsx)("span", {
                                        className: eD.wQ,
                                        "aria-hidden": "true",
                                        children: (0, l.jsx)(eO, { sound: t[(C + 1) % t.length], isDecorative: !0 }),
                                    })
                                  : null,
                              (0, l.jsx)("span", {
                                  ref: h,
                                  className: eD.ip,
                                  "aria-hidden": "true",
                                  onAnimationEnd: (e) => {
                                      e.target === e.currentTarget && N();
                                  },
                                  children: (0, l.jsx)(eO, { sound: I, isDecorative: !0, className: eD.ZB }),
                              }),
                          ],
                      }),
                  }),
                  (0, l.jsx)("div", {
                      className: eD.K2,
                      children: (0, l.jsx)(ex.K, {
                          "aria-label": e_.intl.string(e_.t.XiOHRX),
                          variant: "icon-only",
                          size: "sm",
                          icon: eC.ChevronSmallRightIcon,
                          disabled: !g,
                          onKeyDown: ej,
                          onClick: () => v(1),
                      }),
                  }),
                  (0, l.jsx)("div", {
                      className: eD.uF,
                      "aria-live": c || f ? "polite" : "off",
                      "aria-atomic": "true",
                      children: e_.intl.formatToPlainString(eL.default.gi5HMy, {
                          soundName: I.name,
                          position: C + 1,
                          total: t.length,
                      }),
                  }),
              ],
          });
}
var eU = n(682901),
    eV = n(983622);
function eF(e) {
    let { sounds: t, hasNitro: n, onClose: i, onCheckItOutClick: r, onGetNitroClick: a } = e,
        { direction: o } = (0, ed.Y)(),
        d = (0, R.GV)(),
        { theme: h } = (0, eh.wR)(),
        f = (0, ef.q)(h),
        { analyticsLocations: m } = (0, c.Ay)(u.A.PREMIUM_UPSELL);
    return 0 === t.length
        ? null
        : (0, l.jsx)("div", {
              className: eV.lm,
              children: (0, l.jsxs)("section", {
                  className: s()(eV.vK, { [eV.F6]: f }),
                  "aria-labelledby": d,
                  dir: o,
                  children: [
                      (0, l.jsxs)("div", {
                          className: eV.Zp,
                          children: [
                              (0, l.jsxs)(em.B, {
                                  gap: 12,
                                  justify: "center",
                                  fullWidth: !1,
                                  className: eV.Qs,
                                  children: [
                                      (0, l.jsxs)(em.B, {
                                          gap: 4,
                                          fullWidth: !1,
                                          children: [
                                              (0, l.jsxs)(em.B, {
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
                                                          children: e_.intl.string(eL.default.zzXrvT),
                                                      }),
                                                      (0, l.jsx)(b.E, { type: "beta", variant: "primary" }),
                                                  ],
                                              }),
                                              (0, l.jsx)(ep.E, {
                                                  variant: "body-sm/medium",
                                                  color: "text-default",
                                                  children: e_.intl.format(eL.default.codVim, { count: 10 }),
                                              }),
                                          ],
                                      }),
                                      (0, l.jsx)("div", {
                                          children: n
                                              ? (0, l.jsx)(eg.$, {
                                                    size: "sm",
                                                    minWidth: 64,
                                                    variant: "secondary",
                                                    text: e_.intl.string(eL.default["2ChYpV"]),
                                                    onKeyDown: ej,
                                                    onClick: r,
                                                })
                                              : (0, l.jsx)(c.f5, {
                                                    value: m,
                                                    children: (0, l.jsx)(ey.A, {
                                                        size: "sm",
                                                        minWidth: 64,
                                                        subscriptionTier: eU.pe.TIER_2,
                                                        buttonTextOverride: e_.intl.string(e_.t.hIVbiP),
                                                        onKeyDown: ej,
                                                        onClick: a,
                                                    }),
                                                }),
                                      }),
                                  ],
                              }),
                              (0, l.jsx)(eM, { sounds: t }),
                          ],
                      }),
                      (0, l.jsx)("div", {
                          className: eV.VN,
                          children: (0, l.jsx)(ex.K, {
                              "aria-label": e_.intl.string(e_.t.WAI6xu),
                              icon: eS.XXsmallIcon,
                              variant: "icon-only",
                              size: "sm",
                              onKeyDown: ej,
                              onClick: i,
                          }),
                      }),
                      (0, l.jsx)(eE.c, { gap: 8, className: eV.Eb }),
                      (0, l.jsx)("div", { "aria-hidden": !0, className: eV.D7 }),
                  ],
              }),
          });
}
var eW = n(232212),
    eB = n(49999);
function eK(e) {
    let { sounds: t, hasNitro: n, markAsDismissed: r, onCheckItOutClick: s, onGetNitroClick: a, onDismissFocus: o } = e,
        u = i.useRef(null),
        c = i.useRef(!1);
    function d(e, t) {
        c.current ||
            ((c.current = !0), u.current?.contains(document.activeElement) === !0 && o(), (0, eW.$u)(), r(e), t?.());
    }
    return (0, l.jsx)("div", {
        ref: u,
        children: (0, l.jsx)(eF, {
            sounds: t,
            hasNitro: n,
            onClose: () => d(eB.i.USER_DISMISS),
            onCheckItOutClick: () => d(eB.i.TAKE_ACTION, s),
            onGetNitroClick: () => d(eB.i.TAKE_ACTION, a),
        }),
    });
}
var eG = n(114028),
    eH = n(164636),
    ez = n(554146),
    eq = n(191023),
    eQ = n(192308),
    e$ = n(28863),
    eZ = n(695366),
    eX = n(789645),
    eY = n(826673),
    eJ = n(371680),
    e0 = n(71393),
    e1 = n(532624),
    e2 = n(531685),
    e5 = n(723702),
    e8 = n(350535),
    e3 = n(652215),
    e6 = n(115023);
function e4(e) {
    let { soundboardSound: t, closePicker: i } = e,
        r = (0, d.RQ)((e) => e.searchQuery),
        s = (0, eH.bG)([ei.A], () => null != t && ei.A.isFavoriteSound(t.soundId)),
        a = (0, eH.bG)([e0.A], () => e0.A.getGuild(t?.guildId)),
        o = (0, eH.bG)([eI.Ay], () => eI.Ay.useReducedMotion, []),
        u = (0, eH.bG)([e2.A], () => e2.A.isFocused()),
        c = (0, eH.bG)([e1.Ay], () => e1.Ay.getKeybindForAction(e3.hCu.SOUNDBOARD_HOLD));
    if (null != t && r.length > 0)
        return (0, l.jsx)(eJ.A, {
            graphicPrimary:
                null != t.emojiId || null != t.emojiName
                    ? (0, l.jsx)(eN.A, { emojiId: t.emojiId, emojiName: t.emojiName, className: e6.Zg })
                    : (0, l.jsx)(eq.ImageIcon, { size: "md", color: "currentColor", className: e6.Zg }),
            graphicSecondary: null != a ? (0, l.jsx)(O.A, { guild: a, shouldAnimate: !o && u }) : null,
            titlePrimary: (0, el._9)(t),
            titleSecondary: a?.name,
            isFavorite: s,
        });
    function h() {
        (i(),
            (0, eQ.mM)(async () => {
                let { default: e } = await Promise.all([n.e(161411), n.e(498640), n.e(454085), n.e(912618)]).then(
                    n.bind(n, 29681),
                );
                return (t) => (0, l.jsx)(e, { ...t });
            }));
    }
    let f = (0, eY.k8)(ez.M.SOUNDBOARD_KEYBIND_TIP),
        m =
            null != c && (0, e5.uF)() && !f
                ? e_.intl.format(e_.t.udMTth, {
                      keybind: (0, e8.dI)(c.shortcut, !0),
                      openSettingsHook: (e, t) => (0, l.jsx)(e$.Anchor, { onClick: h, children: e }, t),
                  })
                : null;
    return null == m
        ? null
        : (0, l.jsxs)("div", {
              className: e6.g,
              children: [
                  (0, l.jsx)(eZ.CircleErrorIcon, {
                      size: "custom",
                      width: 20,
                      height: 20,
                      color: "currentColor",
                      className: e6.QW,
                  }),
                  (0, l.jsx)(ep.E, { variant: "body-sm/medium", color: "text-default", className: e6.L5, children: m }),
                  (0, l.jsx)(C.D, {
                      className: e6.b,
                      onClick: function () {
                          return (0, eY.Dr)(ez.M.SOUNDBOARD_KEYBIND_TIP);
                      },
                      children: (0, l.jsx)(eX.XSmallIcon, { size: "xs", color: "currentColor" }),
                  }),
              ],
          });
}
var e7 = n(314836),
    e9 = n(734091),
    te = n(148866),
    tt = n(980504),
    tn = n(698279),
    tl = n(635799);
function ti(e) {
    let { onSeen: t } = e,
        n = (0, _.A)({ onVisible: t, minTimeVisibleMs: 500 });
    return (0, l.jsx)("div", { ref: n, "aria-hidden": !0 });
}
function tr(e) {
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
            a && (0, l.jsx)($.A, { className: tl.yH }),
            (0, l.jsxs)("div", {
                className: s()(tl.hd, { [tl.Jb]: r, [tl.VD]: r }),
                children: [
                    (0, l.jsx)(C.D, {
                        className: tl.bV,
                        onClick: i,
                        onKeyDown: (e) => e.stopPropagation(),
                        "aria-expanded": !n,
                        children: (0, l.jsxs)("div", {
                            className: tl.M2,
                            children: [
                                (function () {
                                    switch (t.type) {
                                        case er.Cx.FAVORITES:
                                            return (0, l.jsx)(g.StarIcon, {
                                                size: "xs",
                                                color: "currentColor",
                                                className: tl.nr,
                                            });
                                        case er.Cx.FREQUENTLY_USED:
                                            return (0, l.jsx)(x.ClockIcon, {
                                                size: "xs",
                                                color: "currentColor",
                                                className: tl.nr,
                                            });
                                        case er.Cx.GUILD:
                                            return (0, l.jsx)(O.A, { guild: t.guild, height: 16, width: 16 });
                                        case er.Cx.DEFAULTS:
                                            return (0, l.jsx)(S.ClydeIcon, {
                                                size: "custom",
                                                width: 28,
                                                height: 28,
                                                color: "currentColor",
                                                className: tl.nr,
                                            });
                                        case er.Cx.NITRO_PREMIUM:
                                            return (0, l.jsx)(E.NitroWheelIcon, {
                                                size: "custom",
                                                width: 14,
                                                height: 14,
                                                color: "currentColor",
                                                className: tl.nr,
                                            });
                                        case er.Cx.SEARCH:
                                            return (0, l.jsx)(y.MagnifyingGlassIcon, {
                                                size: "md",
                                                color: "currentColor",
                                                className: tl.nr,
                                            });
                                        case er.Cx.TOP_SOUNDS:
                                            return (0, l.jsx)(A.TrophyIcon, {
                                                size: "xs",
                                                color: "currentColor",
                                                className: tl.nr,
                                            });
                                    }
                                })(),
                                (0, l.jsx)(I.D, {
                                    variant: "body-sm/semibold",
                                    color: "none",
                                    className: tl.Gf,
                                    children: (function () {
                                        switch (t.type) {
                                            case er.Cx.FAVORITES:
                                                return e_.intl.string(e_.t.k8fFjp);
                                            case er.Cx.FREQUENTLY_USED:
                                                return e_.intl.string(e_.t["+cGVV6"]);
                                            case er.Cx.GUILD:
                                                return t.guild.name;
                                            case er.Cx.DEFAULTS:
                                                return e_.intl.string(e_.t.Rtvk9X);
                                            case er.Cx.NITRO_PREMIUM:
                                                return e_.intl.string(eL.default.zzXrvT);
                                            case er.Cx.SEARCH:
                                                return e_.intl.string(e_.t["zkoeq/"]);
                                            case er.Cx.TOP_SOUNDS:
                                                return e_.intl.formatToPlainString(e_.t.GXs41w, {
                                                    guildName: t.guild.name,
                                                });
                                        }
                                    })(),
                                }),
                                t.type === er.Cx.NITRO_PREMIUM &&
                                    (0, l.jsx)("span", {
                                        className: tl.Ad,
                                        children: (0, l.jsx)(b.E, { type: "beta", variant: "primary" }),
                                    }),
                                o &&
                                    (0, l.jsx)("span", {
                                        className: tl.Ad,
                                        children: (0, l.jsx)(b.E, { type: "new", variant: "primary" }),
                                    }),
                                (0, l.jsx)(et.A, {
                                    className: tl.nr,
                                    direction: n ? et.A.Directions.RIGHT : et.A.Directions.DOWN,
                                }),
                            ],
                        }),
                    }),
                    null != u && (0, l.jsx)(ti, { onSeen: u }),
                ],
            }),
        ],
    });
}
function ts() {
    return (0, l.jsx)(T.A, { message: e_.intl.string(e_.t.bgDdNK) });
}
function ta(e) {
    let { className: t } = e,
        n = (0, p.bG)([ei.A], () => ei.A.isSoundboardVolumeMuted()) ? v.VoiceXIcon : N.VoiceNormalIcon;
    return (0, l.jsx)(n, { size: "md", color: "currentColor", className: t });
}
function to() {
    return -153;
}
function tu(e) {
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
            canShowNitroSoundsCarousel: _ = !1,
        } = e,
        { analyticsLocations: O } = (0, c.Ay)(u.A.PREMIUM_UPSELL),
        [w, L] = i.useState(null),
        D = (0, R.GV)(),
        U = !I && null == h,
        { placement: V } = es.fe.useConfig({ location: tt.K1 }, { autoTrackExposure: U }),
        F = (0, eo.A)(tt.K1),
        W = U && V !== es.XQ.OFF,
        {
            analyticsLocations: B,
            analyticsLocation: K,
            currentUser: $,
            handleSelectItem: et,
            openPremiumUpsellForSound: ed,
        } = (0, te.A)({
            channel: r,
            onClose: o,
            onSelect: h,
            shouldValidateSelectedSound: f,
            suppressPlaySound: g,
            shouldShowLockedSounds: x,
            shouldIncludeNitroPremiumSounds: W,
        }),
        eh = (0, M.TW)($, eU.PremiumTypes.TIER_2),
        ef = (0, p.bG)([ee.A], () => ee.A.getVoiceState(t, $?.id ?? "")),
        em = ef?.selfDeaf || ef?.mute || ef?.suppress,
        ep = (0, d.RQ)((e) => e.searchQuery),
        [eg, ex] = (0, eW.Ay)(V, _ && W && F.length > 0),
        {
            categories: eS,
            availableSounds: eE,
            soundCounts: ey,
            isFetching: eA,
        } = (0, eu.Ay)(r, { favoritableNitroPremiumSounds: W ? F : tt.pD }, I),
        { sections: eC, searchableSounds: eI } = i.useMemo(
            () =>
                W && 0 !== F.length
                    ? { sections: (0, eu.Er)(eS, F, eh), searchableSounds: [...eE, ...F] }
                    : { sections: eS, searchableSounds: eE },
            [eS, eE, F, W, eh],
        ),
        { isNewSound: eb, markGuildSeen: ev } = (0, ec.A)(),
        eN = i.useMemo(() => {
            let e = new Map();
            for (let { categoryInfo: t, items: n } of eC) {
                if (t.type !== er.Cx.GUILD) continue;
                let l = n.filter((e) => e.type === er.uq.SOUND && eb(e.sound)).length;
                l > 0 && e.set(t.guild.id, l);
            }
            return e;
        }, [eC, eb]),
        ek = eN.size > 0,
        [eT, ej] = i.useState([]),
        eR = i.useMemo(() => (W ? eT : eT.filter((e) => !(0, el.LS)(e))), [eT, W]),
        eO = (0, eu.Ip)(eC, eR, ep),
        eP = (0, d.RQ)((e) => e.isNitroLockedSectionVisible),
        ew = i.useMemo(() => eO.filter((e) => e.items.length > 0), [eO]),
        eL = ew.findIndex((e) => {
            let { categoryInfo: t } = e;
            return t.type === er.Cx.NITRO_PREMIUM;
        }),
        [eD, eM] = i.useState(T);
    eD && !eA && "" === ep && (eM(!1), eL >= 0 && P.LW.setActiveCategoryIndex(eL));
    let eV = i.useMemo(
            () => ew.findLastIndex((e) => !!(0, M.Em)(e.categoryInfo) && e.categoryInfo.isNitroLocked),
            [ew],
        ),
        eF = !eh && x && -1 !== eV,
        eH = !eh && x && -1 !== eV,
        ez = Y.b0.useSetting(),
        eq = i.useMemo(() => new Set(ez), [ez]),
        eQ = null == r,
        e$ = M.Ay.canUseCustomCallSounds($),
        eZ = i.useCallback(
            (e) => {
                (eq.has(e) ? eq.delete(e) : eq.add(e), Y.b0.updateSetting(Array.from(eq)));
            },
            [eq],
        ),
        eX = i.useRef(null),
        eY = (0, H.A)({ expressionsListRef: eX, store: P.LW, getScrollOffsetForCategory: to }),
        eJ = i.useCallback(() => {
            let e = eC.filter((e) => {
                    let { items: t } = e;
                    return t.length > 0;
                }),
                t = e.findIndex((e) => {
                    let { categoryInfo: t } = e;
                    return t.type === er.Cx.NITRO_PREMIUM;
                });
            if (t < 0) return;
            let n = `${e[t].key}`;
            (eq.has(n) && eZ(n), eY(t));
        }, [eC, eq, eZ, eY]),
        e0 = i.useCallback(() => {
            ((0, eW.$u)(), ex(eB.i.TAKE_ACTION));
        }, [ex]),
        e1 = i.useCallback(() => {
            (0, e9.A)({ upsellType: eU.e.SOUND_QUICK_ACCESS_PICKER_SOUND_CLICKED, analyticsLocations: O });
        }, [O]),
        e2 = eg
            ? (e) => {
                  let { focusSearchBar: t } = e;
                  return (0, l.jsx)(eK, {
                      sounds: F,
                      hasNitro: eh,
                      markAsDismissed: ex,
                      onCheckItOutClick: eJ,
                      onGetNitroClick: e1,
                      onDismissFocus: t,
                  });
              }
            : void 0,
        e5 = i.useCallback(
            (e, n, i, a, o) => {
                let u = ew[i.sectionIndex],
                    c = x && (0, eG.B)(u.categoryInfo, eh, t) && eF;
                return (0, l.jsx)(
                    "ul",
                    {
                        ...n,
                        className: s()(tl.a, { [tl.uL]: c }),
                        children: e.map((e, t) => {
                            let n =
                                e.item.type === er.uq.SOUND
                                    ? `sound-${e.item.sound.soundId}`
                                    : `add-sound-${e.item.guild.id}`;
                            return (0, l.jsx)(
                                e7.A,
                                {
                                    descriptor: e,
                                    soundButtonProps: {
                                        channel: r,
                                        interactive: eQ ? e$ : !em,
                                        forceSecondaryActions: !0,
                                        analyticsLocations: (0, te.M)(B, e.category),
                                    },
                                    rowIndex: i.rowIndex,
                                    columnIndex: t,
                                    isUsingKeyboardNavigation: i.isUsingKeyboardNavigation,
                                    suppressPlaySound: g,
                                    getItemProps: a,
                                    onSelectItem: et,
                                    onItemMouseEnter: o,
                                    buttonOverlay: E,
                                    isNitroLocked: c,
                                    showLockForDisabledSound: x,
                                    inExpressionPicker: b,
                                    isNew: ek && e.item.type === er.uq.SOUND && eb(e.item.sound),
                                },
                                n,
                            );
                        }),
                    },
                    `row-${n["aria-rowindex"]}`,
                );
            },
            [ew, x, eh, t, g, et, r, eQ, e$, em, B, E, eF, b, ek, eb],
        ),
        e8 = i.useCallback(
            (e, t) => {
                if (e <= 0 || !x) return !1;
                let n = ew[e],
                    l = ew[e - 1],
                    i = (0, eG.B)(n.categoryInfo, eh, t),
                    r = (0, eG.B)(l.categoryInfo, eh, t);
                return i && !r;
            },
            [ew, x, eh],
        ),
        e6 = i.useCallback(() => {
            null != ei.A.getSoundById("3") && ed();
        }, [ed]),
        ti = i.useCallback(() => {
            let e = (0, M.Dd)(eU.PremiumTypes.TIER_2);
            return e_.intl.format(e_.t["tw/SSq"], { nitroTierName: e, onClick: e6 });
        }, [e6]),
        tu = i.useCallback((e) => (e8(e, t) ? 65 : 32), [t, e8]),
        tc = i.useCallback(
            (e) => {
                let t = e === ew.length - 1;
                return eH && t ? 70 : eF && e === eV ? 20 : 0;
            },
            [ew.length, eF, eH, eV],
        ),
        td = i.useCallback((e, t) => (0, l.jsx)("div", { children: t }, e), []),
        th = i.useCallback(
            (e, n) => {
                let i = `${e.key}`,
                    r = x && (0, eG.B)(e.categoryInfo, eh, t),
                    s = e8(n, t),
                    a = eq.has(i),
                    { categoryInfo: o } = e,
                    u = o.type === er.Cx.GUILD && eN.has(o.guild.id) ? o.guild.id : null;
                return (0, l.jsx)(
                    tr,
                    {
                        categoryInfo: e.categoryInfo,
                        toggleCollapsed: function () {
                            (en.default.track(e3.HAw.EXPRESSION_PICKER_CATEGORY_COLLAPSE_TOGGLED, {
                                location: { page: e3.liQ.SOUNDBOARD_POPOUT },
                                tab: tn.kx.SOUNDBOARD,
                                guild_id: t ?? null,
                                collapsed: !a,
                                sticker_pack_id: null,
                                num_expressions: e.items.length,
                            }),
                                eZ(i));
                        },
                        collapsed: a,
                        isSectionNitroLocked: r && eF,
                        showNitroDivider: s && eF,
                        showNewBadge: ek && null != u,
                        onNewSoundsSeen: null == u || a ? void 0 : () => ev(u),
                    },
                    `header-${i}`,
                );
            },
            [eq, eZ, t, e8, x, eh, eF, eN, ek, ev],
        ),
        tf = i.useCallback(
            (e, t) => {
                let n = t === ew.length - 1,
                    i = t === eV;
                return eH && n
                    ? (0, l.jsx)("div", { className: s()(tl.Lk, { [tl.Ns]: i }) })
                    : eF && t === eV
                      ? (0, l.jsx)("div", { className: s()(tl.a3, { [tl.Ns]: i }) })
                      : null;
            },
            [eV, eF, eH, ew.length],
        ),
        tm = i.useCallback((e) => ej((0, ea.lG)(e, eI, $, r, B)), [r, $, eI, B]),
        tp = i.useCallback(
            (e) => {
                (0, k.L3)(e, async () => {
                    let { default: e } = await n.e(702894).then(n.bind(n, 507773));
                    return (t) => (0, l.jsx)(e, { sourceAnalyticsLocations: B, ...t });
                });
            },
            [B],
        ),
        tg = i.useCallback(
            () =>
                b
                    ? (0, l.jsx)(q.Gq, {
                          renderPopout: () => (0, l.jsx)(q.qn, {}),
                          tooltipText: e_.intl.string(e_.t["19lt24"]),
                          position: "top",
                          clickableClassName: s()(tl.Jm, tl.Zz),
                          children: (0, l.jsx)(N.VoiceNormalIcon, {
                              size: "md",
                              color: "currentColor",
                              className: tl.By,
                          }),
                      })
                    : (0, l.jsx)(C.D, {
                          tabIndex: 0,
                          className: tl.Jm,
                          onClick: tp,
                          "aria-label": e_.intl.string(e_.t.wQKOBb),
                          children: (0, l.jsx)(ta, { className: tl.By }),
                      }),
            [b, tp],
        ),
        tx = i.useCallback(
            (e, n) =>
                (0, l.jsx)(eG.A, {
                    soundboardListRef: e,
                    soundsGrid: n,
                    categories: eC,
                    shouldUpsellLockedCategories: eF,
                    listPadding: y,
                    guildId: t,
                    inExpressionPicker: b,
                    newSoundCountByGuildId: ek ? eN : void 0,
                    isNewSound: eb,
                    getSectionHeaderHeight: tu,
                    isNitroSoundsCarouselVisible: eg,
                    onNitroSoundsCategoryClick: e0,
                }),
            [eC, y, eF, t, b, ek, eN, eb, tu, eg, e0],
        ),
        tS = i.useCallback(() => {
            let e = (0, z.qD)();
            return (0, M.LE)(e, eU.pe.TIER_2) ?? e_.intl.string(e_.t.pj0XBN);
        }, []);
    i.useEffect(() => {
        eH &&
            eP &&
            en.default.track(e3.HAw.PREMIUM_UPSELL_VIEWED, {
                type: eU.e.SOUNDBOARD_PICKER_FLOATING_UPSELL,
                location: K,
                location_stack: O,
                sku_id: M.Ay.getSkuIdForPremiumType(eU.PremiumTypes.TIER_2),
                voice_guild_id: J.A.getGuildId() ?? null,
            });
    }, [K, O, eH, eP]);
    let tE = i.useCallback(
            () =>
                eH
                    ? (0, l.jsx)(Q.d, {
                          showUpsell: eP,
                          text: ti(),
                          button: tS(),
                          buttonAnalyticsObject: { section: e3.JJy.SOUND_PICKER_FLOATING_UPSELL },
                          leadingAction: (0, l.jsx)(Z.l, {
                              size: "sm",
                              className: tl.ij,
                              location: u.A.PREMIUM_WISHLIST_SOUNDBOARD_UPSELL,
                              forceDarkTheme: !0,
                          }),
                      })
                    : null,
            [ti, tS, eH, eP],
        ),
        ty = i.useCallback(
            (e) =>
                e?.item.type === er.uq.SOUND
                    ? (0, l.jsx)(e4, { closePicker: o, soundboardSound: e?.item.sound ?? null })
                    : null,
            [o],
        ),
        tA = (0, p.bG)([J.A], () => J.A.getMediaSessionId());
    return ((0, j.A)({
        type: m.ImpressionTypes.POPOUT,
        name: m.ImpressionNames.SOUNDBOARD_POPOUT,
        properties: {
            source: v,
            guild_id: t,
            media_session_id: tA,
            available_custom_sounds_count: ey.unlockedCustomSoundCount,
            unavailable_custom_sounds_count: ey.lockedCustomSoundCount,
            favorite_sounds_count: ey.favoriteSoundCount,
            type: tt.c4.FULL_PICKER,
        },
    }),
    eD)
        ? null
        : (0, l.jsxs)(l.Fragment, {
              children: [
                  null != w
                      ? (0, l.jsx)(X.A, {
                            title: e_.intl.string(b ? e_.t.rZEEvU : e_.t.jGDYF0),
                            description: e_.intl.string(b ? e_.t.ZPNG5A : e_.t["grL/hg"]),
                            analyticsLocationSection: e3.JJy.SOUNDBOARD_SOUND_PICKER_UPSELL,
                            upsellViewedTrackingData: {
                                type: eU.e.SOUND_PICKER_SOUND_CLICKED,
                                is_external: !0,
                                location: { ...K, object: e3.ZSU.SOUNDBOARD_SOUND },
                                location_stack: O,
                                sku_id: M.Ay.getSkuIdForPremiumType(eU.PremiumTypes.TIER_2),
                                voice_guild_id: J.A.getGuildId(),
                            },
                            onClose: () => L(null),
                            onUpsellClicked: o,
                        })
                      : void 0,
                  (0, l.jsx)(G, {
                      categories: ew,
                      collapsedCategories: eq,
                      containerWidth: a,
                      store: P.LW,
                      onSelectItem: et,
                      onSearchExpressions: tm,
                      hasSearchResults: eR.length > 0,
                      defaultSearchPlaceholder: e_.intl.string(e_.t.sKt3xS),
                      renderRow: e5,
                      renderSectionHeader: th,
                      renderSectionFooter: tf,
                      renderSection: td,
                      renderCategoryList: tx,
                      renderHeaderAccessories: tg,
                      rowHeight: 48,
                      sectionHeaderHeight: tu,
                      sectionFooterHeight: tc,
                      itemNodeWidth: 150,
                      gridNavigatorId: D,
                      renderEmptySearchState: ts,
                      renderInspector: ty,
                      gridNotice: S,
                      renderListHeader: e2,
                      listHeaderHeight: 153,
                      renderHeader: A,
                      renderUpsell: tE,
                      expressionsListRef: eX,
                  }),
              ],
          });
}
var tc = n(70317);
function td(e) {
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
            canShowNitroSoundsCarousel: T,
        } = e,
        { fetching: j, maybeFetchData: _ } = (0, f.A)(),
        { analyticsLocations: R } = (0, c.Ay)(u.A.SOUNDBOARD_POPOUT),
        O = A ? void 0 : { height: 520 };
    return (
        i.useEffect(() => {
            _();
        }, [_]),
        i.useEffect(() => {
            A || (0, d.Ri)("");
        }, [A]),
        (0, l.jsx)(c.f5, {
            value: R,
            children: (0, l.jsxs)(a.l, {
                style: O,
                className: s()(tc.Nz, { [tc.Bg]: j, [tc.yV]: A }),
                children: [
                    N && null != t && n?.id != null ? (0, l.jsx)(h.A, { guildId: t, channelId: n.id }) : null,
                    j
                        ? (0, l.jsx)(o.y, {})
                        : (0, l.jsx)(tu, {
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
                              canShowNitroSoundsCarousel: T,
                          }),
                ],
            }),
        })
    );
}
