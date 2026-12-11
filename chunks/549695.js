n.d(t, { A: () => tc });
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
            F && null != m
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
    ey = n(921853),
    eA = n(320448),
    eC = n(775602),
    eI = n(713517),
    eb = n(559106),
    ev = n(565645),
    eN = n(792348),
    ek = n(650583);
function eT(e) {
    (e.key === ek.dh.ENTER || e.key === ek.dh.SPACE) && e.stopPropagation();
}
var ej = n(146587),
    e_ = n(958623);
let eR = i.memo(function (e) {
        let { sound: t, isDecorative: n = !1, className: i, children: r, onPreview: a } = e,
            { direction: o } = (0, ed.Y)(),
            { previewSound: u } = (0, eN.A)(t, null),
            c = ej.intl.formatToPlainString(ej.t["/8fYO5"], { emojiName: t.emojiName, soundName: t.name }),
            d = (0, l.jsxs)(
                "span",
                {
                    className: e_.Us,
                    dir: o,
                    children: [
                        (0, l.jsx)("span", {
                            className: e_.aP,
                            "aria-hidden": "true",
                            children: (0, l.jsx)(ev.A, {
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
            ? (0, l.jsx)("span", { className: s()(e_.Vs, i), children: d })
            : (0, l.jsx)(eb.vN, {
                  children: (0, l.jsxs)("button", {
                      type: "button",
                      className: null == r ? e_.Vs : e_.A,
                      "aria-label": c,
                      onKeyDown: eT,
                      onClick: (e) => {
                          (e.stopPropagation(), a?.(), u());
                      },
                      children: [
                          r ?? d,
                          (0, l.jsxs)("span", {
                              className: e_.mP,
                              "aria-hidden": "true",
                              children: [
                                  (0, l.jsx)("span", { className: e_.x3 }),
                                  (0, l.jsx)(N.VoiceNormalIcon, {
                                      size: "sm",
                                      color: "currentColor",
                                      className: e_.Bp,
                                  }),
                              ],
                          }),
                      ],
                  }),
              });
    }),
    eP = "ArrowLeft",
    eO = "ArrowRight";
var ew = n(130496),
    eL = n(768755);
function eD(e) {
    let { sounds: t } = e,
        [n, r] = i.useState(0),
        [a, o] = i.useState(null),
        u = i.useRef(null),
        { isFocusing: c, isHoveringOrFocusing: d } = (0, eI.A)(u),
        h = i.useRef(null),
        f = (0, p.bG)([eC.Ay], () => eC.Ay.useReducedMotion),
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
        let e = setInterval(() => v(1), 4e3);
        return () => clearInterval(e);
    }, [f, d, g, a, v]),
    f && null != a && (r(A), o(null)),
    null == I)
        ? null
        : (0, l.jsxs)("div", {
              ref: u,
              role: "group",
              "aria-roledescription": ej.intl.string(ew.default.fUfSsZ),
              "aria-label": ej.intl.string(ew.default.ZDndBD),
              className: s()(eL.Dk, { [eL.$j]: 1 === a, [eL.FC]: -1 === a }),
              onKeyDown: function (e) {
                  g &&
                      (e.key === eP || e.key === eO) &&
                      (e.preventDefault(), e.stopPropagation(), v(e.key === (m ? eO : eP) ? -1 : 1));
              },
              children: [
                  (0, l.jsx)("div", {
                      className: eL.kn,
                      children: (0, l.jsx)(ex.K, {
                          "aria-label": ej.intl.string(ej.t.vgfxaA),
                          variant: "icon-only",
                          size: "sm",
                          icon: ey.ChevronSmallLeftIcon,
                          disabled: !g,
                          onKeyDown: eT,
                          onClick: () => v(-1),
                      }),
                  }),
                  (0, l.jsx)("div", {
                      className: eL.Q6,
                      dir: "ltr",
                      children: (0, l.jsxs)(eR, {
                          sound: b,
                          onPreview: N,
                          children: [
                              S
                                  ? (0, l.jsx)("span", {
                                        className: eL.u2,
                                        "aria-hidden": "true",
                                        children: (0, l.jsx)(eR, {
                                            sound: t[(C + 2) % t.length],
                                            isDecorative: !0,
                                            className: eL.N4,
                                        }),
                                    })
                                  : null,
                              x
                                  ? (0, l.jsx)("span", {
                                        className: eL.wQ,
                                        "aria-hidden": "true",
                                        children: (0, l.jsx)(eR, { sound: t[(C + 1) % t.length], isDecorative: !0 }),
                                    })
                                  : null,
                              (0, l.jsx)("span", {
                                  ref: h,
                                  className: eL.ip,
                                  "aria-hidden": "true",
                                  onAnimationEnd: (e) => {
                                      e.target === e.currentTarget && N();
                                  },
                                  children: (0, l.jsx)(eR, { sound: I, isDecorative: !0, className: eL.ZB }),
                              }),
                          ],
                      }),
                  }),
                  (0, l.jsx)("div", {
                      className: eL.K2,
                      children: (0, l.jsx)(ex.K, {
                          "aria-label": ej.intl.string(ej.t.XiOHRX),
                          variant: "icon-only",
                          size: "sm",
                          icon: eA.ChevronSmallRightIcon,
                          disabled: !g,
                          onKeyDown: eT,
                          onClick: () => v(1),
                      }),
                  }),
                  (0, l.jsx)("div", {
                      className: eL.uF,
                      "aria-live": c || f ? "polite" : "off",
                      "aria-atomic": "true",
                      children: ej.intl.formatToPlainString(ew.default.gi5HMy, {
                          soundName: I.name,
                          position: C + 1,
                          total: t.length,
                      }),
                  }),
              ],
          });
}
var eM = n(983622);
function eU(e) {
    let { sounds: t, hasNitro: n, onClose: i, onCheckItOutClick: r, onGetNitroClick: a } = e,
        { direction: o } = (0, ed.Y)(),
        u = (0, R.GV)(),
        { theme: c } = (0, eh.wR)(),
        d = (0, ef.q)(c);
    return 0 === t.length
        ? null
        : (0, l.jsx)("div", {
              className: eM.lm,
              children: (0, l.jsxs)("section", {
                  className: s()(eM.vK, { [eM.F6]: d }),
                  "aria-labelledby": u,
                  dir: o,
                  children: [
                      (0, l.jsxs)("div", {
                          className: eM.Zp,
                          children: [
                              (0, l.jsxs)(em.B, {
                                  gap: 12,
                                  justify: "center",
                                  fullWidth: !1,
                                  className: eM.Qs,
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
                                                          id: u,
                                                          variant: "heading-xs/semibold",
                                                          color: "text-default",
                                                          children: ej.intl.string(ew.default.zzXrvT),
                                                      }),
                                                      (0, l.jsx)(b.E, { type: "beta", variant: "primary" }),
                                                  ],
                                              }),
                                              (0, l.jsx)(ep.E, {
                                                  variant: "body-sm/medium",
                                                  color: "text-default",
                                                  children: ej.intl.format(ew.default.codVim, { count: 10 }),
                                              }),
                                          ],
                                      }),
                                      (0, l.jsx)("div", {
                                          children: (0, l.jsx)(eg.$, {
                                              size: "sm",
                                              minWidth: 64,
                                              variant: n ? "secondary" : "expressive",
                                              text: n
                                                  ? ej.intl.string(ew.default["2ChYpV"])
                                                  : ej.intl.string(ej.t.hIVbiP),
                                              icon: n ? void 0 : E.NitroWheelIcon,
                                              onKeyDown: eT,
                                              onClick: n ? r : a,
                                          }),
                                      }),
                                  ],
                              }),
                              (0, l.jsx)(eD, { sounds: t }),
                          ],
                      }),
                      (0, l.jsx)("div", {
                          className: eM.VN,
                          children: (0, l.jsx)(ex.K, {
                              "aria-label": ej.intl.string(ej.t.WAI6xu),
                              icon: eS.XXsmallIcon,
                              variant: "icon-only",
                              size: "sm",
                              onKeyDown: eT,
                              onClick: i,
                          }),
                      }),
                      (0, l.jsx)(eE.c, { gap: 8, className: eM.Eb }),
                      (0, l.jsx)("div", { "aria-hidden": !0, className: eM.D7 }),
                  ],
              }),
          });
}
var eV = n(232212),
    eF = n(49999);
function eW(e) {
    let { sounds: t, hasNitro: n, markAsDismissed: r, onCheckItOutClick: s, onGetNitroClick: a, onDismissFocus: o } = e,
        u = i.useRef(null),
        c = i.useRef(!1);
    function d(e, t) {
        c.current ||
            ((c.current = !0), u.current?.contains(document.activeElement) === !0 && o(), (0, eV.$u)(), r(e), t?.());
    }
    return (0, l.jsx)("div", {
        ref: u,
        children: (0, l.jsx)(eU, {
            sounds: t,
            hasNitro: n,
            onClose: () => d(eF.i.USER_DISMISS),
            onCheckItOutClick: () => d(eF.i.TAKE_ACTION, s),
            onGetNitroClick: () => d(eF.i.TAKE_ACTION, a),
        }),
    });
}
var eB = n(114028),
    eG = n(164636),
    eK = n(554146),
    eH = n(191023),
    ez = n(192308),
    eq = n(28863),
    eQ = n(695366),
    e$ = n(789645),
    eZ = n(826673),
    eX = n(371680),
    eY = n(71393),
    eJ = n(532624),
    e0 = n(531685),
    e1 = n(723702),
    e2 = n(350535),
    e5 = n(652215),
    e8 = n(115023);
function e3(e) {
    let { soundboardSound: t, closePicker: i } = e,
        r = (0, d.RQ)((e) => e.searchQuery),
        s = (0, eG.bG)([ei.A], () => null != t && ei.A.isFavoriteSound(t.soundId)),
        a = (0, eG.bG)([eY.A], () => eY.A.getGuild(t?.guildId)),
        o = (0, eG.bG)([eC.Ay], () => eC.Ay.useReducedMotion, []),
        u = (0, eG.bG)([e0.A], () => e0.A.isFocused()),
        c = (0, eG.bG)([eJ.Ay], () => eJ.Ay.getKeybindForAction(e5.hCu.SOUNDBOARD_HOLD));
    if (null != t && r.length > 0)
        return (0, l.jsx)(eX.A, {
            graphicPrimary:
                null != t.emojiId || null != t.emojiName
                    ? (0, l.jsx)(ev.A, { emojiId: t.emojiId, emojiName: t.emojiName, className: e8.Zg })
                    : (0, l.jsx)(eH.ImageIcon, { size: "md", color: "currentColor", className: e8.Zg }),
            graphicSecondary: null != a ? (0, l.jsx)(P.A, { guild: a, shouldAnimate: !o && u }) : null,
            titlePrimary: (0, el._9)(t),
            titleSecondary: a?.name,
            isFavorite: s,
        });
    function h() {
        (i(),
            (0, ez.mM)(async () => {
                let { default: e } = await Promise.all([n.e(161411), n.e(498640), n.e(454085), n.e(912618)]).then(
                    n.bind(n, 29681),
                );
                return (t) => (0, l.jsx)(e, { ...t });
            }));
    }
    let f = (0, eZ.k8)(eK.M.SOUNDBOARD_KEYBIND_TIP),
        m =
            null != c && (0, e1.uF)() && !f
                ? ej.intl.format(ej.t.udMTth, {
                      keybind: (0, e2.dI)(c.shortcut, !0),
                      openSettingsHook: (e, t) => (0, l.jsx)(eq.Anchor, { onClick: h, children: e }, t),
                  })
                : null;
    return null == m
        ? null
        : (0, l.jsxs)("div", {
              className: e8.g,
              children: [
                  (0, l.jsx)(eQ.CircleErrorIcon, {
                      size: "custom",
                      width: 20,
                      height: 20,
                      color: "currentColor",
                      className: e8.QW,
                  }),
                  (0, l.jsx)(ep.E, { variant: "body-sm/medium", color: "text-default", className: e8.L5, children: m }),
                  (0, l.jsx)(C.D, {
                      className: e8.b,
                      onClick: function () {
                          return (0, eZ.Dr)(eK.M.SOUNDBOARD_KEYBIND_TIP);
                      },
                      children: (0, l.jsx)(e$.XSmallIcon, { size: "xs", color: "currentColor" }),
                  }),
              ],
          });
}
var e6 = n(368309),
    e4 = n(314836),
    e7 = n(148866),
    e9 = n(980504),
    te = n(698279),
    tt = n(682901),
    tn = n(635799);
function tl(e) {
    let { onSeen: t } = e,
        n = (0, _.A)({ onVisible: t, minTimeVisibleMs: 500 });
    return (0, l.jsx)("div", { ref: n, "aria-hidden": !0 });
}
function ti(e) {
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
            a && (0, l.jsx)($.A, { className: tn.yH }),
            (0, l.jsxs)("div", {
                className: s()(tn.hd, { [tn.Jb]: r, [tn.VD]: r }),
                children: [
                    (0, l.jsx)(C.D, {
                        className: tn.bV,
                        onClick: i,
                        onKeyDown: (e) => e.stopPropagation(),
                        "aria-expanded": !n,
                        children: (0, l.jsxs)("div", {
                            className: tn.M2,
                            children: [
                                (function () {
                                    switch (t.type) {
                                        case er.Cx.FAVORITES:
                                            return (0, l.jsx)(g.StarIcon, {
                                                size: "xs",
                                                color: "currentColor",
                                                className: tn.nr,
                                            });
                                        case er.Cx.FREQUENTLY_USED:
                                            return (0, l.jsx)(x.ClockIcon, {
                                                size: "xs",
                                                color: "currentColor",
                                                className: tn.nr,
                                            });
                                        case er.Cx.GUILD:
                                            return (0, l.jsx)(P.A, { guild: t.guild, height: 16, width: 16 });
                                        case er.Cx.DEFAULTS:
                                            return (0, l.jsx)(S.ClydeIcon, {
                                                size: "custom",
                                                width: 28,
                                                height: 28,
                                                color: "currentColor",
                                                className: tn.nr,
                                            });
                                        case er.Cx.NITRO_PREMIUM:
                                            return (0, l.jsx)(E.NitroWheelIcon, {
                                                size: "custom",
                                                width: 14,
                                                height: 14,
                                                color: "currentColor",
                                                className: tn.nr,
                                            });
                                        case er.Cx.SEARCH:
                                            return (0, l.jsx)(y.MagnifyingGlassIcon, {
                                                size: "md",
                                                color: "currentColor",
                                                className: tn.nr,
                                            });
                                        case er.Cx.TOP_SOUNDS:
                                            return (0, l.jsx)(A.TrophyIcon, {
                                                size: "xs",
                                                color: "currentColor",
                                                className: tn.nr,
                                            });
                                    }
                                })(),
                                (0, l.jsx)(I.D, {
                                    variant: "body-sm/semibold",
                                    color: "none",
                                    className: tn.Gf,
                                    children: (function () {
                                        switch (t.type) {
                                            case er.Cx.FAVORITES:
                                                return ej.intl.string(ej.t.k8fFjp);
                                            case er.Cx.FREQUENTLY_USED:
                                                return ej.intl.string(ej.t["+cGVV6"]);
                                            case er.Cx.GUILD:
                                                return t.guild.name;
                                            case er.Cx.DEFAULTS:
                                                return ej.intl.string(ej.t.Rtvk9X);
                                            case er.Cx.NITRO_PREMIUM:
                                                return ej.intl.string(ew.default.Nws1CD);
                                            case er.Cx.SEARCH:
                                                return ej.intl.string(ej.t["zkoeq/"]);
                                            case er.Cx.TOP_SOUNDS:
                                                return ej.intl.formatToPlainString(ej.t.GXs41w, {
                                                    guildName: t.guild.name,
                                                });
                                        }
                                    })(),
                                }),
                                t.type === er.Cx.NITRO_PREMIUM &&
                                    (0, l.jsx)("span", {
                                        className: tn.Ad,
                                        children: (0, l.jsx)(b.E, { type: "beta", variant: "primary" }),
                                    }),
                                o &&
                                    (0, l.jsx)("span", {
                                        className: tn.Ad,
                                        children: (0, l.jsx)(b.E, { type: "new", variant: "primary" }),
                                    }),
                                (0, l.jsx)(et.A, {
                                    className: tn.nr,
                                    direction: n ? et.A.Directions.RIGHT : et.A.Directions.DOWN,
                                }),
                            ],
                        }),
                    }),
                    null != u && (0, l.jsx)(tl, { onSeen: u }),
                ],
            }),
        ],
    });
}
function tr() {
    return (0, l.jsx)(T.A, { message: ej.intl.string(ej.t.bgDdNK) });
}
function ts(e) {
    let { className: t } = e,
        n = (0, p.bG)([ei.A], () => ei.A.isSoundboardVolumeMuted()) ? v.VoiceXIcon : N.VoiceNormalIcon;
    return (0, l.jsx)(n, { size: "md", color: "currentColor", className: t });
}
function ta() {
    return -153;
}
function to(e) {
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
        { analyticsLocations: P } = (0, c.Ay)(u.A.PREMIUM_UPSELL),
        [w, L] = i.useState(null),
        D = (0, R.GV)(),
        U = !I && null == h,
        { placement: V } = es.fe.useConfig({ location: e9.K1 }, { autoTrackExposure: U }),
        F = (0, eo.A)(e9.K1),
        W = U && V !== es.XQ.OFF,
        {
            analyticsLocations: B,
            analyticsLocation: G,
            currentUser: $,
            handleSelectItem: et,
            openPremiumUpsellForSound: ed,
        } = (0, e7.A)({
            channel: r,
            onClose: o,
            onSelect: h,
            shouldValidateSelectedSound: f,
            suppressPlaySound: g,
            shouldShowLockedSounds: x,
            shouldIncludeNitroPremiumSounds: W,
        }),
        eh = (0, M.TW)($, tt.PremiumTypes.TIER_2),
        ef = (0, p.bG)([ee.A], () => ee.A.getVoiceState(t, $?.id ?? "")),
        em = ef?.selfDeaf || ef?.mute || ef?.suppress,
        ep = (0, d.RQ)((e) => e.searchQuery),
        [eg, ex] = (0, eV.Ay)(V, _ && W && F.length > 0),
        {
            categories: eS,
            availableSounds: eE,
            soundCounts: ey,
            isFetching: eA,
        } = (0, eu.Ay)(r, { favoritableNitroPremiumSounds: W ? F : e9.pD }, I),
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
        [eT, e_] = i.useState([]),
        eR = i.useMemo(() => (W ? eT : eT.filter((e) => !(0, el.LS)(e))), [eT, W]),
        eP = (0, eu.Ip)(eC, eR, ep),
        eO = (0, d.RQ)((e) => e.isNitroLockedSectionVisible),
        ew = i.useMemo(() => eP.filter((e) => e.items.length > 0), [eP]),
        eL = ew.findIndex((e) => {
            let { categoryInfo: t } = e;
            return t.type === er.Cx.NITRO_PREMIUM;
        }),
        [eD, eM] = i.useState(T);
    eD && !eA && "" === ep && (eM(!1), eL >= 0 && O.LW.setActiveCategoryIndex(eL));
    let eU = i.useMemo(
            () => ew.findLastIndex((e) => !!(0, M.Em)(e.categoryInfo) && e.categoryInfo.isNitroLocked),
            [ew],
        ),
        eG = !eh && x && -1 !== eU,
        eK = !eh && x && -1 !== eU,
        eH = Y.b0.useSetting(),
        ez = i.useMemo(() => new Set(eH), [eH]),
        eq = null == r,
        eQ = M.Ay.canUseCustomCallSounds($),
        e$ = i.useCallback(
            (e) => {
                (ez.has(e) ? ez.delete(e) : ez.add(e), Y.b0.updateSetting(Array.from(ez)));
            },
            [ez],
        ),
        eZ = i.useRef(null),
        eX = (0, H.A)({ expressionsListRef: eZ, store: O.LW, getScrollOffsetForCategory: ta }),
        eY = i.useCallback(() => {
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
            (ez.has(n) && e$(n), eX(t));
        }, [eC, ez, e$, eX]),
        eJ = i.useCallback(() => {
            ((0, eV.$u)(), ex(eF.i.TAKE_ACTION));
        }, [ex]),
        e0 = eg
            ? (e) => {
                  let { focusSearchBar: t } = e;
                  return (0, l.jsx)(eW, {
                      sounds: F,
                      hasNitro: eh,
                      markAsDismissed: ex,
                      onCheckItOutClick: eY,
                      onGetNitroClick: () => (0, e6.p)(B),
                      onDismissFocus: t,
                  });
              }
            : void 0,
        e1 = i.useCallback(
            (e, n, i, a, o) => {
                let u = ew[i.sectionIndex],
                    c = x && (0, eB.B)(u.categoryInfo, eh, t) && eG;
                return (0, l.jsx)(
                    "ul",
                    {
                        ...n,
                        className: s()(tn.a, { [tn.uL]: c }),
                        children: e.map((e, t) => {
                            let n =
                                e.item.type === er.uq.SOUND
                                    ? `sound-${e.item.sound.soundId}`
                                    : `add-sound-${e.item.guild.id}`;
                            return (0, l.jsx)(
                                e4.A,
                                {
                                    descriptor: e,
                                    soundButtonProps: {
                                        channel: r,
                                        interactive: eq ? eQ : !em,
                                        forceSecondaryActions: !0,
                                        analyticsLocations: (0, e7.M)(B, e.category),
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
            [ew, x, eh, t, g, et, r, eq, eQ, em, B, E, eG, b, ek, eb],
        ),
        e2 = i.useCallback(
            (e, t) => {
                if (e <= 0 || !x) return !1;
                let n = ew[e],
                    l = ew[e - 1],
                    i = (0, eB.B)(n.categoryInfo, eh, t),
                    r = (0, eB.B)(l.categoryInfo, eh, t);
                return i && !r;
            },
            [ew, x, eh],
        ),
        e8 = i.useCallback(() => {
            null != ei.A.getSoundById("3") && ed();
        }, [ed]),
        tl = i.useCallback(() => {
            let e = (0, M.Dd)(tt.PremiumTypes.TIER_2);
            return ej.intl.format(ej.t["tw/SSq"], { nitroTierName: e, onClick: e8 });
        }, [e8]),
        to = i.useCallback((e) => (e2(e, t) ? 65 : 32), [t, e2]),
        tu = i.useCallback(
            (e) => {
                let t = e === ew.length - 1;
                return eK && t ? 70 : eG && e === eU ? 20 : 0;
            },
            [ew.length, eG, eK, eU],
        ),
        tc = i.useCallback((e, t) => (0, l.jsx)("div", { children: t }, e), []),
        td = i.useCallback(
            (e, n) => {
                let i = `${e.key}`,
                    r = x && (0, eB.B)(e.categoryInfo, eh, t),
                    s = e2(n, t),
                    a = ez.has(i),
                    { categoryInfo: o } = e,
                    u = o.type === er.Cx.GUILD && eN.has(o.guild.id) ? o.guild.id : null;
                return (0, l.jsx)(
                    ti,
                    {
                        categoryInfo: e.categoryInfo,
                        toggleCollapsed: function () {
                            (en.default.track(e5.HAw.EXPRESSION_PICKER_CATEGORY_COLLAPSE_TOGGLED, {
                                location: { page: e5.liQ.SOUNDBOARD_POPOUT },
                                tab: te.kx.SOUNDBOARD,
                                guild_id: t ?? null,
                                collapsed: !a,
                                sticker_pack_id: null,
                                num_expressions: e.items.length,
                            }),
                                e$(i));
                        },
                        collapsed: a,
                        isSectionNitroLocked: r && eG,
                        showNitroDivider: s && eG,
                        showNewBadge: ek && null != u,
                        onNewSoundsSeen: null == u || a ? void 0 : () => ev(u),
                    },
                    `header-${i}`,
                );
            },
            [ez, e$, t, e2, x, eh, eG, eN, ek, ev],
        ),
        th = i.useCallback(
            (e, t) => {
                let n = t === ew.length - 1,
                    i = t === eU;
                return eK && n
                    ? (0, l.jsx)("div", { className: s()(tn.Lk, { [tn.Ns]: i }) })
                    : eG && t === eU
                      ? (0, l.jsx)("div", { className: s()(tn.a3, { [tn.Ns]: i }) })
                      : null;
            },
            [eU, eG, eK, ew.length],
        ),
        tf = i.useCallback((e) => e_((0, ea.lG)(e, eI, $, r, B)), [r, $, eI, B]),
        tm = i.useCallback(
            (e) => {
                (0, k.L3)(e, async () => {
                    let { default: e } = await n.e(702894).then(n.bind(n, 507773));
                    return (t) => (0, l.jsx)(e, { sourceAnalyticsLocations: B, ...t });
                });
            },
            [B],
        ),
        tp = i.useCallback(
            () =>
                b
                    ? (0, l.jsx)(q.Gq, {
                          renderPopout: () => (0, l.jsx)(q.qn, {}),
                          tooltipText: ej.intl.string(ej.t["19lt24"]),
                          position: "top",
                          clickableClassName: s()(tn.Jm, tn.Zz),
                          children: (0, l.jsx)(N.VoiceNormalIcon, {
                              size: "md",
                              color: "currentColor",
                              className: tn.By,
                          }),
                      })
                    : (0, l.jsx)(C.D, {
                          tabIndex: 0,
                          className: tn.Jm,
                          onClick: tm,
                          "aria-label": ej.intl.string(ej.t.wQKOBb),
                          children: (0, l.jsx)(ts, { className: tn.By }),
                      }),
            [b, tm],
        ),
        tg = i.useCallback(
            (e, n) =>
                (0, l.jsx)(eB.A, {
                    soundboardListRef: e,
                    soundsGrid: n,
                    categories: eC,
                    shouldUpsellLockedCategories: eG,
                    listPadding: y,
                    guildId: t,
                    inExpressionPicker: b,
                    newSoundCountByGuildId: ek ? eN : void 0,
                    isNewSound: eb,
                    getSectionHeaderHeight: to,
                    isNitroSoundsCarouselVisible: eg,
                    onNitroSoundsCategoryClick: eJ,
                }),
            [eC, y, eG, t, b, ek, eN, eb, to, eg, eJ],
        ),
        tx = i.useCallback(() => {
            let e = (0, z.qD)();
            return (0, M.LE)(e, tt.pe.TIER_2) ?? ej.intl.string(ej.t.pj0XBN);
        }, []);
    i.useEffect(() => {
        eK &&
            eO &&
            en.default.track(e5.HAw.PREMIUM_UPSELL_VIEWED, {
                type: tt.e.SOUNDBOARD_PICKER_FLOATING_UPSELL,
                location: G,
                location_stack: P,
                sku_id: M.Ay.getSkuIdForPremiumType(tt.PremiumTypes.TIER_2),
                voice_guild_id: J.A.getGuildId() ?? null,
            });
    }, [G, P, eK, eO]);
    let tS = i.useCallback(
            () =>
                eK
                    ? (0, l.jsx)(Q.d, {
                          showUpsell: eO,
                          text: tl(),
                          button: tx(),
                          buttonAnalyticsObject: { section: e5.JJy.SOUND_PICKER_FLOATING_UPSELL },
                          leadingAction: (0, l.jsx)(Z.l, {
                              size: "sm",
                              className: tn.ij,
                              location: u.A.PREMIUM_WISHLIST_SOUNDBOARD_UPSELL,
                              forceDarkTheme: !0,
                          }),
                      })
                    : null,
            [tl, tx, eK, eO],
        ),
        tE = i.useCallback(
            (e) =>
                e?.item.type === er.uq.SOUND
                    ? (0, l.jsx)(e3, { closePicker: o, soundboardSound: e?.item.sound ?? null })
                    : null,
            [o],
        ),
        ty = (0, p.bG)([J.A], () => J.A.getMediaSessionId());
    return ((0, j.A)({
        type: m.ImpressionTypes.POPOUT,
        name: m.ImpressionNames.SOUNDBOARD_POPOUT,
        properties: {
            source: v,
            guild_id: t,
            media_session_id: ty,
            available_custom_sounds_count: ey.unlockedCustomSoundCount,
            unavailable_custom_sounds_count: ey.lockedCustomSoundCount,
            favorite_sounds_count: ey.favoriteSoundCount,
            type: e9.c4.FULL_PICKER,
        },
    }),
    eD)
        ? null
        : (0, l.jsxs)(l.Fragment, {
              children: [
                  null != w
                      ? (0, l.jsx)(X.A, {
                            title: ej.intl.string(b ? ej.t.rZEEvU : ej.t.jGDYF0),
                            description: ej.intl.string(b ? ej.t.ZPNG5A : ej.t["grL/hg"]),
                            analyticsLocationSection: e5.JJy.SOUNDBOARD_SOUND_PICKER_UPSELL,
                            upsellViewedTrackingData: {
                                type: tt.e.SOUND_PICKER_SOUND_CLICKED,
                                is_external: !0,
                                location: { ...G, object: e5.ZSU.SOUNDBOARD_SOUND },
                                location_stack: P,
                                sku_id: M.Ay.getSkuIdForPremiumType(tt.PremiumTypes.TIER_2),
                                voice_guild_id: J.A.getGuildId(),
                            },
                            onClose: () => L(null),
                            onUpsellClicked: o,
                        })
                      : void 0,
                  (0, l.jsx)(K, {
                      categories: ew,
                      collapsedCategories: ez,
                      containerWidth: a,
                      store: O.LW,
                      onSelectItem: et,
                      onSearchExpressions: tf,
                      hasSearchResults: eR.length > 0,
                      defaultSearchPlaceholder: ej.intl.string(ej.t.sKt3xS),
                      renderRow: e1,
                      renderSectionHeader: td,
                      renderSectionFooter: th,
                      renderSection: tc,
                      renderCategoryList: tg,
                      renderHeaderAccessories: tp,
                      rowHeight: 48,
                      sectionHeaderHeight: to,
                      sectionFooterHeight: tu,
                      itemNodeWidth: 150,
                      gridNavigatorId: D,
                      renderEmptySearchState: tr,
                      renderInspector: tE,
                      gridNotice: S,
                      renderListHeader: e0,
                      listHeaderHeight: 153,
                      renderHeader: A,
                      renderUpsell: tS,
                      expressionsListRef: eZ,
                  }),
              ],
          });
}
var tu = n(70317);
function tc(e) {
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
        P = A ? void 0 : { height: 520 };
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
                style: P,
                className: s()(tu.Nz, { [tu.Bg]: j, [tu.yV]: A }),
                children: [
                    N && null != t && n?.id != null ? (0, l.jsx)(h.A, { guildId: t, channelId: n.id }) : null,
                    j
                        ? (0, l.jsx)(o.y, {})
                        : (0, l.jsx)(to, {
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
