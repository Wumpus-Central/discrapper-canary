var i,
    s = n(477900),
    l = n(582128),
    r = n(503698),
    o = n.n(r),
    a = n(575675),
    c = n(359459),
    d = n(607399),
    u = n(628274),
    h = n(475825),
    m = n(559106),
    p = n(866323),
    b = n(871682),
    S = n(516521),
    f = n(761508),
    x = n(821609),
    j = n(475743),
    v = n(723702),
    C = n(684136),
    N = n(187065);
let g = l.createContext(null);
class y extends l.PureComponent {
    static defaultProps = { paddingTop: 60, paddingBottom: 60 };
    renderContent() {
        let { scrollerRef: e, ...t } = this.props;
        return (0, s.jsx)("div", {
            className: N.customContainer,
            children: (0, s.jsx)(h.Ei, { ...t, className: o()(N.customScroller, N.contentRegionScroller), ref: e }),
        });
    }
    render() {
        return (0, s.jsx)("div", { className: N.customColumn, children: this.renderContent() });
    }
}
var R =
    (((i = {}).MINIMAL = "minimal"),
    (i.CUSTOM = "custom"),
    (i.DEFAULT = "default"),
    (i.WIDE = "wide"),
    (i.SCROLLABLE_CUSTOM = "scrollableCustom"),
    i);
let E = Object.freeze({
    minimal: "contentColumnMinimal",
    custom: "contentColumnCustom",
    default: "contentColumnDefault",
    wide: "contentColumnWide",
    scrollableCustom: "contentColumnCustom",
});
function P(e) {
    let { isMobile: t, mobileSidebarOpen: n, closeAction: i } = e,
        r = l.useRef(null);
    return null == i
        ? null
        : (0, s.jsx)("div", {
              className: o()(N.toolsContainer, {
                  [N.mobileToolsContainer]: t,
                  [N.mobileSidebarTools]: t,
                  [N.closeIconOnly]: !n,
                  [N.isMobileAndroid]: !n && !0 === (0, v.Ct)(),
              }),
              ref: r,
              children: (0, s.jsx)(m.xp, {
                  containerRef: r,
                  children: (0, s.jsx)("div", {
                      className: N.tools,
                      children: (0, s.jsx)(C.A, {
                          className: o()({ [N.mobileToolsCloseIcon]: t }),
                          closeAction: i,
                          keybind: "ESC",
                      }),
                  }),
              }),
          });
}
n.d(
    t,
    {},
    {
        Ay: function (e) {
            let {
                    sidebar: t,
                    content: n,
                    notice: i,
                    section: r,
                    closeAction: h,
                    sidebarTheme: v,
                    contentType: C,
                    scrollerRef: y,
                    mobileSidebarOpen: R,
                    toggleSidebar: I,
                    hideSidebar: _ = !1,
                } = e,
                A = l.useRef(null),
                F = l.useRef(null),
                T = (0, j.Ay)(r),
                O = (0, p.p)(
                    _,
                    {
                        from: { position: "absolute", opacity: 0 },
                        enter: { opacity: 1 },
                        reverse: _,
                        config: a.config.stiff,
                    },
                    "animate-always",
                ),
                M = l.useCallback(
                    (e) => {
                        ((A.current = e), null != y && (y.current = e));
                    },
                    [y],
                );
            l.useLayoutEffect(() => {
                null != A.current && T !== r && A.current.scrollTo({ to: 0 });
            }, [r, T, A]);
            let U = (0, s.jsx)(P, { isMobile: d.Fr, mobileSidebarOpen: R, closeAction: h });
            function w() {
                return (0, s.jsx)(
                    u.F,
                    {
                        component: "div",
                        children:
                            null != i &&
                            (0, s.jsx)(
                                b.F,
                                { className: o()(N.noticeRegion, { [N.noticeRegionHiddenSidebar]: _ }), children: i },
                                r,
                            ),
                    },
                    "notice-transition-group",
                );
            }
            return (0, s.jsx)(s.Fragment, {
                children: O((e, i) =>
                    (0, s.jsxs)(a.animated.div, {
                        style: e,
                        className: N.standardSidebarView,
                        children: [
                            !i &&
                                (null == t
                                    ? null
                                    : (0, s.jsx)(x.N, {
                                          theme: v,
                                          children: (e) =>
                                              (0, s.jsx)("div", {
                                                  className: o()(N.sidebarRegion, e, {
                                                      [N.flexFullWidth]: d.Fr,
                                                      [N.hidden]: d.Fr && !1 === R,
                                                  }),
                                                  children: (0, s.jsx)(S.Ch, {
                                                      className: N.sidebarRegionScroller,
                                                      fade: !0,
                                                      children: (0, s.jsxs)("nav", {
                                                          className: o()(N.sidebar, { [N.mobileSidebar]: d.Fr }),
                                                          children: [
                                                              d.Fr &&
                                                                  (0, s.jsx)("div", {
                                                                      className: N.mobileSidebarHeader,
                                                                      children: U,
                                                                  }),
                                                              t,
                                                          ],
                                                      }),
                                                  }),
                                              }),
                                      })),
                            (function () {
                                let e = null != I && null != h && R,
                                    t =
                                        d.Fr &&
                                        (0, s.jsxs)("div", {
                                            className: o()(N.mobileContentHeader, { [N.hideHamburger]: !e }),
                                            children: [e && (0, s.jsx)(c._, { onClick: I }), U],
                                        });
                                if ("custom" === C)
                                    return (0, s.jsxs)("div", {
                                        className: N.contentRegion,
                                        children: [t, n, !d.Fr && U, w()],
                                    });
                                if ("scrollableCustom" === C)
                                    return (0, s.jsxs)("div", {
                                        className: N.contentRegion,
                                        children: [
                                            t,
                                            (0, s.jsxs)(S.Gt, {
                                                className: o()(
                                                    N.contentRegionScroller,
                                                    _ ? N.contentRegionHiddenSidebar : N.contentRegionShownSidebar,
                                                ),
                                                ref: M,
                                                children: [
                                                    (0, s.jsx)(g.Provider, {
                                                        value: A.current,
                                                        children: (0, s.jsx)("div", {
                                                            ref: F,
                                                            className: N.contentColumnScrollable,
                                                            children: (0, s.jsx)(m.xp, {
                                                                containerRef: F,
                                                                children: n,
                                                            }),
                                                        }),
                                                    }),
                                                    !d.Fr && U,
                                                ],
                                            }),
                                            w(),
                                        ],
                                    });
                                let i = E[C ?? "default"];
                                return (0, s.jsxs)("div", {
                                    className: o()(N.contentRegion, { [N.hidden]: d.Fr && !0 === R }),
                                    children: [
                                        t,
                                        (0, s.jsxs)(S.Gt, {
                                            className: o()(
                                                N.contentRegionScroller,
                                                _ ? N.contentRegionHiddenSidebar : N.contentRegionShownSidebar,
                                            ),
                                            ref: M,
                                            children: [
                                                (0, s.jsx)(g.Provider, {
                                                    value: A.current,
                                                    children: (0, s.jsx)(f.V.Panel, {
                                                        id: r,
                                                        className: o()(N.contentColumn, N[i], {
                                                            [N.mobileContent]: d.Fr,
                                                        }),
                                                        ref: F,
                                                        style: d.Fr ? { maxWidth: window.innerWidth } : void 0,
                                                        children: _
                                                            ? n
                                                            : (0, s.jsx)(m.xp, { containerRef: F, children: n }),
                                                    }),
                                                }),
                                                !d.Fr && U,
                                            ],
                                        }),
                                        w(),
                                    ],
                                });
                            })(),
                        ],
                    }),
                ),
            });
        },
        Fq: { HEADER: "HEADER", DIVIDER: "DIVIDER", CUSTOM: "CUSTOM" },
        Py: R,
        ic: y,
    },
);
