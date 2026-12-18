n.d(t, { default: () => e9 });
var l = n(477900),
    r = n(582128),
    i = n(613412),
    s = n(683438),
    a = n(834730),
    o = n(252452),
    c = n(139286),
    u = n(200921),
    d = n(729934),
    h = n(324593),
    g = n(855986),
    m = n(521489),
    x = n(568602),
    f = n(775602),
    y = n(531685),
    A = n(203982),
    v = n(140735),
    p = n(534514),
    j = n(707554),
    S = n(964486);
(n(667532), n(134528), n(947204));
var E = n(503698),
    N = n.n(E),
    b = n(607399),
    C = n(408278),
    I = n(477155),
    k = n(821609),
    P = n(331322),
    _ = n(668953),
    T = n(972213),
    R = n(97469),
    M = n(963935),
    D = n(894858),
    w = n(272053),
    B = n(528689),
    O = n(939249),
    L = n(215566),
    F = n(146587),
    G = n(764318);
function K(e) {
    let { node: t, isLast: n } = e,
        r = t.useTitle(),
        i = t.usePersistentBadge?.(),
        s = (0, l.jsxs)(P.B, {
            direction: "horizontal",
            align: "center",
            gap: "xs",
            className: G.Ze,
            children: [
                (0, l.jsx)(a.E, {
                    variant: n ? "body-md/medium" : "body-md/normal",
                    color: n ? "text-default" : void 0,
                    className: G.b,
                    children: r,
                }),
                n && null != i && (0, l.jsx)(L.A, { badge: i }),
                !n &&
                    (0, l.jsx)(a.E, {
                        variant: "body-md/normal",
                        color: "interactive-text-default",
                        "aria-hidden": !0,
                        children: "/",
                    }),
            ],
        });
    return (0, l.jsx)("li", {
        "aria-current": n ? "page" : void 0,
        className: G.QF,
        children: n
            ? s
            : (0, l.jsx)(O.D, {
                  onClick: function () {
                      w.A.navigate(t.key);
                  },
                  className: G.vk,
                  children: s,
              }),
    });
}
function z(e) {
    let { path: t } = e;
    return (0, l.jsx)("nav", {
        "aria-label": F.intl.string(F.t["bM+M/m"]),
        className: G.m7,
        children: (0, l.jsx)(P.B, {
            direction: "horizontal",
            role: "list",
            className: G.jD,
            children: t.map((e, n) => (0, l.jsx)(K, { node: e, isLast: n === t.length - 1 }, e.key)),
        }),
    });
}
var U = n(444493);
function H(e) {
    let { icon: t, label: n, onClick: r } = e;
    return (0, l.jsx)(C.K, { onClick: r, icon: t, size: "sm", variant: "icon-only", "aria-label": n });
}
function V(e) {
    let { setting: t, onClose: n } = e,
        r = (0, R.NC)(),
        i =
            null != t
                ? (function (e) {
                      let t = [e];
                      for (let n = e.parent; null != n && n.type !== M.Z6.SIDEBAR_ITEM; n = n.parent)
                          n.type === M.Z6.PANEL && t.unshift(n);
                      return t;
                  })(t)
                : [],
        s = i.at(-2),
        a = b.Fr && i.length <= 1,
        o = i.length > 1 && null != s;
    return (0, l.jsx)(k.N, {
        theme: r,
        children: (e) =>
            (0, l.jsxs)("div", {
                className: N()(U.$Q, e, { [U.HW]: a || o }),
                children: [
                    (0, l.jsxs)(P.B, {
                        direction: "horizontal",
                        align: "center",
                        className: U.y9,
                        children: [
                            a &&
                                (0, l.jsx)(H, {
                                    icon: _.ChevronLargeLeftIcon,
                                    onClick: () => D.A.setState({ showNavigationMobile: !0 }),
                                    label: F.intl.string(F.t["13/7kX"]),
                                }),
                            o &&
                                (0, l.jsx)(H, {
                                    icon: I.ArrowSmallLeftIcon,
                                    onClick: () => w.A.navigate(s.key),
                                    label: F.intl.string(F.t["13/7kX"]),
                                }),
                            null != t && (0, l.jsx)(z, { path: i }),
                        ],
                    }),
                    (0, l.jsx)(H, { icon: T.XLargeIcon, onClick: n, label: F.intl.string(F.t.cpT0Cq) }),
                ],
            }),
    });
}
let X = r.memo(function (e) {
    let { onClose: t, setting: n } = e,
        r = D.A.useField("showNavigationMobile");
    return (0, l.jsxs)("div", {
        className: N()(U.Qs, { [U.Hw]: b.Fr, [U.n7]: r }),
        children: [
            (0, l.jsx)(V, { setting: n, onClose: t }),
            (0, l.jsx)("div", { className: U.yp, children: null != n && (0, l.jsx)(B.A, { node: n }) }),
        ],
    });
});
n(321073);
var W = n(837381),
    q = n(741918),
    Y = n(516521),
    $ = n(928039),
    Q = n(263775),
    Z = n(199966),
    J = n(466448),
    ee = n(397274);
function et(e, t, n) {
    let { nodeKeyToDismissibleContents: l, dismissibleContentToBadge: r } = n,
        i = l.get(e);
    return null != t && null != i && i.has(t) ? r.get(t) : null;
}
var en = n(646514),
    el = n(805251),
    er = n(274065);
let ei = function (e) {
    let { badge: t } = e;
    switch (t.badgeType) {
        case er.Xi.NEW:
            return (0, l.jsx)(el.E, { type: "new", variant: "primary" });
        case er.Xi.STRONGLY_DISCOURAGED_CUSTOM:
            let { StronglyDiscouragedCustomComponent: n } = t;
            return (0, l.jsx)(n, {});
    }
};
var es = n(284009),
    ea = n.n(es),
    eo = n(156150),
    ec = n(935399),
    eu = n(319354),
    ed = n(717421),
    eh = n(253932),
    eg = n(480423);
let em = "refresh_sm";
function ex(e) {
    let { category: t, onClick: n, active: i, dismissibleBadge: s } = e,
        { useTitle: o, useSubnavLabel: c, key: u, usePersistentBadge: d } = t,
        h = d?.(),
        g = r.useMemo(
            () =>
                null != s
                    ? i
                        ? null
                        : (0, l.jsx)(ei, { badge: s })
                    : null != h
                      ? (0, l.jsx)(L.A, { badge: h })
                      : void 0,
            [i, s, h],
        ),
        m = o?.(),
        x = c?.() ?? m;
    return (
        ea()(null != x, "[SettingsSubnavigationCategory] Category must have a title"),
        (0, l.jsx)(W.tG, {
            id: u,
            children: (e) =>
                (0, l.jsx)("div", {
                    role: "listitem",
                    children: (0, l.jsxs)(
                        O.D,
                        {
                            onClick: n,
                            className: N()(eg.AS, { [eg.vu]: i }),
                            ...e,
                            role: "link",
                            "aria-current": i ? "location" : void 0,
                            children: [(0, l.jsx)(a.E, { variant: "body-md/normal", color: "none", children: x }), g],
                        },
                        u,
                    ),
                }),
        })
    );
}
function ef(e) {
    let t,
        n,
        i,
        s,
        { active: a, isTopLevelPanelVisible: o, visibleCategories: c, visibleContent: u, dismissibleBadges: d } = e,
        h = D.A.useField("currentCategoryKey"),
        [g, m] = r.useState(a);
    r.useLayoutEffect(() => {
        a && m(!0);
    }, [a]);
    let x = r.useMemo(() => c.findIndex((e) => e.key === h), [c, h]);
    r.useEffect(() => {
        if (!a) {
            let e = f.current;
            null != e &&
                ((e.style.height = `${e.scrollHeight}px`),
                window.getComputedStyle(e).height,
                (e.style.height = "0"),
                Promise.allSettled(e.getAnimations().map((e) => e.finished)).then(() => {
                    m(!1);
                }));
        }
    }, [a]);
    let f = r.useRef(null),
        [y, A] = r.useState(a ? "auto" : "0");
    return (
        (t = r.useRef(null)),
        (n = r.useRef(new Set())),
        (i = r.useRef(!1)),
        (s = r.useMemo(() => {
            let e = new Set();
            return (c.forEach((t) => e.add(t.key)), e);
        }, [c])),
        r.useEffect(() => {
            if (!o) return;
            let e = ee.A.getPanelScrollerNode();
            if (null == e) return;
            let l = e.querySelectorAll("[data-settings-category-key]"),
                r = e.querySelector("[data-panel-bottom]"),
                a = [];
            Array.from(l).forEach((e) => {
                let t = e.getAttribute("data-settings-category-key");
                null != t && s.has(t) && a.push(e);
            });
            let c = new Map(),
                u = [];
            return (
                a.forEach((e) => {
                    let t = e.getAttribute("data-settings-category-key");
                    null != t && (c.set(e, t), u.push(t));
                }),
                (t.current = new IntersectionObserver(
                    function (t) {
                        if (
                            null == e ||
                            (t.forEach((t) => {
                                let { isIntersecting: l, target: s } = t;
                                if (s === r) {
                                    let t = e.scrollHeight > e.clientHeight;
                                    i.current = l && t;
                                    return;
                                }
                                let a = c.get(s);
                                null != a && (l ? n.current.add(a) : n.current.delete(a));
                            }),
                            !ee.A.getIsSidebarCategoryAutoSelectEnabled())
                        )
                            return;
                        let l = [];
                        if (
                            (u.forEach((e) => {
                                n.current.has(e) && l.push(e);
                            }),
                            0 === l.length)
                        )
                            return;
                        let s = l.at(i.current ? -1 : 0);
                        D.A.getField("currentCategoryKey") !== s && D.A.setState({ currentCategoryKey: s });
                    },
                    { root: e, rootMargin: "0px 100000px 0px 100000px", threshold: 1 },
                )),
                a.forEach((e) => t.current?.observe(e)),
                null != r && t.current?.observe(r),
                () => {
                    (a.forEach((e) => t.current?.unobserve(e)),
                        null != r && t.current?.unobserve(r),
                        t.current?.disconnect(),
                        (t.current = null));
                }
            );
        }, [s, o]),
        (0, l.jsx)("div", {
            className: eg.lK,
            style: { height: y, opacity: +!!a },
            ref: f,
            children:
                g &&
                (0, l.jsx)(ey, {
                    index: x,
                    activeKey: h,
                    categories: c,
                    visibleContent: u,
                    dismissibleBadges: d,
                    onMount: function () {
                        let e = f.current;
                        null != e &&
                            ((e.style.height = `${e.scrollHeight}px`),
                            Promise.all(e.getAnimations().map((e) => e.finished))
                                .then(() => {
                                    ((e.style.height = "auto"),
                                        ee.A.scrollSidebarNodeIntoView(e, { animate: !0, block: "nearest" }));
                                })
                                .catch(() => {}));
                    },
                }),
        })
    );
}
function ey(e) {
    let { index: t, activeKey: n, categories: i, visibleContent: s, dismissibleBadges: a, onMount: o } = e,
        {
            thumbRef: c,
            trackRef: u,
            thumbAnchorRef: d,
            springs: h,
        } = (function (e) {
            let t = eh.Xi.useSetting(),
                n = r.useRef(null),
                l = r.useRef(null),
                i = r.useRef(null),
                s = r.useRef(!0),
                a = r.useRef(t),
                o = r.useRef(e),
                [c, u] = (0, ed.z)(() => ({ y: 0, height: 0, config: { mass: 0.1, friction: 20, tension: 300 } }));
            return (
                r.useLayoutEffect(() => {
                    let r = a.current !== t;
                    function d() {
                        if (null == n.current || null == l.current || null == i.current) return;
                        let [d, h] = [n.current.getBoundingClientRect(), i.current.getBoundingClientRect()],
                            g = d.width / 2,
                            m = (h.y - d.y) / g,
                            x = h.height / g;
                        (s.current || r || f.Ay.useReducedMotion || -1 === o.current
                            ? (c.y.set(m), c.height.set(x))
                            : u({ y: m, height: x }),
                            (s.current = !1),
                            (a.current = t),
                            (o.current = e));
                    }
                    let h = null;
                    return (
                        r
                            ? (h = requestAnimationFrame(() => {
                                  ((h = null), d());
                              }))
                            : d(),
                        () => {
                            null != h && cancelAnimationFrame(h);
                        }
                    );
                }, [e, u, c.y, c.height, t]),
                { thumbRef: l, trackRef: n, thumbAnchorRef: i, springs: c }
            );
        })(t);
    (0, ec.Ay)(o);
    let g = {
        "--custom-nav-count": i.length,
        "--custom-nav-index": Math.max(t, 0),
        "--custom-nav-width": "2px",
        "--custom-icon-size": `${eu.E[em]}px`,
    };
    return (0, l.jsxs)("div", {
        className: eg.o8,
        role: "list",
        style: g,
        children: [
            (0, l.jsx)("div", {
                className: eg.u4,
                "aria-hidden": "true",
                ref: u,
                children: (0, l.jsx)(eo.animated.div, {
                    className: N()(eg.FF, { [eg.R]: null == n }),
                    style: h,
                    ref: c,
                }),
            }),
            (0, l.jsx)("div", { className: eg.gu, "aria-hidden": "true", ref: d }),
            i.map((e) => {
                let t = et(e.key, s, a);
                return (0, l.jsx)(
                    ex,
                    {
                        onClick: () => {
                            var t;
                            return ((t = e.key), void w.A.navigate(t, { showNavigationMobile: !1 }));
                        },
                        active: e.key === n,
                        category: e,
                        dismissibleBadge: t,
                    },
                    e.key,
                );
            }),
        ],
    });
}
var eA = n(686380);
function ev(e) {
    let {
            onClick: t,
            active: n,
            "aria-expanded": i,
            node: s,
            dismissibleBadge: o,
            panelKey: c,
            listItemProps: u,
            children: d,
        } = e,
        {
            icon: h,
            StronglyDiscouragedCustomComponent: g,
            usePersistentBadge: m,
            useTitle: x,
            variant: f = "default",
        } = s,
        y = x?.(),
        A = (function (e) {
            switch (e) {
                case "default":
                    return "currentColor";
                case "destructive":
                    return "text-feedback-critical";
            }
        })(f),
        v = (function (e) {
            switch (e) {
                case "default":
                    return "currentColor";
                case "destructive":
                    return en.A.colors.ICON_FEEDBACK_CRITICAL;
            }
        })(f),
        p = m?.(n),
        j = r.useMemo(
            () =>
                null != o
                    ? n
                        ? null
                        : (0, l.jsx)(ei, { badge: o })
                    : null != p
                      ? (0, l.jsx)(L.A, { badge: p })
                      : void 0,
            [n, o, p],
        );
    return (0, l.jsxs)("li", {
        "data-settings-sidebar-item": c,
        className: eA.DB,
        children: [
            (0, l.jsxs)(O.D, {
                ...u,
                role: "link",
                "aria-current": n ? "page" : void 0,
                "aria-expanded": i,
                className: N()(eA.AS, { [eA.vu]: n, [eA.RD]: "destructive" === f }),
                onClick: t,
                children: [
                    null != g
                        ? (0, l.jsx)(g, {})
                        : (0, l.jsxs)("div", {
                              className: eA.Ly,
                              children: [
                                  (0, l.jsx)(h, { color: v, size: em, className: eA.Kk }),
                                  (0, l.jsx)(a.E, { variant: "body-md/medium", color: A, children: y }),
                              ],
                          }),
                    j,
                ],
            }),
            d,
        ],
    });
}
function ep(e) {
    let { node: t, visibleContent: n, dismissibleBadges: i, hoisted: s = !1 } = e,
        a = r.useMemo(() => t.layout[0], [t]),
        o = D.A.useField("currentPanelKey"),
        { accessibleDirectory: c } = (0, Z._)(),
        u = a?.key === o,
        d = r.useMemo(() => {
            if (null == o) return !1;
            let e = c.entry(o);
            return e?.parentSidebarItemKey === t.key;
        }, [o, t.key, c]),
        h = r.useMemo(() => {
            if (null == a || !(0, M.zS)(a.layout)) return null;
            let e = a.layout.filter(M.bJ);
            return e.length > 1 ? e : null;
        }, [a]),
        g =
            null != a
                ? () => {
                      let e = o === a.key && null != h ? h[0].key : a.key;
                      w.A.navigate(e, { animateSidebarScroll: !0, showNavigationMobile: !1 });
                  }
                : t.onClick,
        m = null != o,
        x = r.useMemo(
            () =>
                null != h && m
                    ? (0, l.jsx)(ef, {
                          active: d,
                          isTopLevelPanelVisible: u,
                          visibleCategories: h,
                          visibleContent: n,
                          dismissibleBadges: i,
                      })
                    : null,
            [h, m, d, u, n, i],
        ),
        f = r.useMemo(() => et(t.key, n, i), [t.key, n, i]);
    return s
        ? (0, l.jsx)(ev, {
              panelKey: a?.key,
              onClick: g,
              active: d,
              "aria-expanded": null != h ? d : void 0,
              node: t,
              dismissibleBadge: f,
              children: x,
          })
        : (0, l.jsx)(W.tG, {
              id: a?.key ?? t.key,
              children: (e) =>
                  (0, l.jsx)(ev, {
                      panelKey: a?.key,
                      onClick: g,
                      active: d,
                      "aria-expanded": null != h ? d : void 0,
                      node: t,
                      dismissibleBadge: f,
                      listItemProps: e,
                      children: x,
                  }),
          });
}
var ej = n(639876);
function eS(e) {
    let { currentPanelKey: t, root: n, onClose: i, footer: s, emptyState: a, searchBar: o } = e,
        c = D.A.useField("showNavigationMobile"),
        u = r.useRef(null),
        [d] = r.useState(n),
        { accessibleDirectory: h } = (0, Z._)(),
        g = r.useMemo(() => {
            let e, t, n, l;
            return (
                (e = []),
                (t = new Map()),
                (n = new Map()),
                (l = new Map()),
                !(function e(t, n) {
                    if ((n(t), (0, M.nW)(t))) for (let l of t.layout) e(l, n);
                })(d, (r) => {
                    if (!("getDismissibleBadges" in r)) return;
                    let i = r.getDismissibleBadges?.();
                    if (null == i) return;
                    let s = h.entry(r.key);
                    if (s?.parentSidebarItemKey == null) return;
                    let a = null;
                    if (null != s.parentCategoryKey) {
                        let e = h.get(s.parentCategoryKey);
                        e?.type === M.Z6.CATEGORY && (0, M.bJ)(e) && (a = s.parentCategoryKey);
                    }
                    let o = { sidebarItemKey: s.parentSidebarItemKey, categoryKey: a };
                    i.forEach((r) =>
                        (function (r, i) {
                            let { dismissibleContent: s } = r;
                            (e.push(s), t.set(s, i), l.set(s, r));
                            let a = n.get(i.sidebarItemKey) ?? new Set();
                            if ((a.add(s), n.set(i.sidebarItemKey, a), null != i.categoryKey)) {
                                let e = n.get(i.categoryKey) ?? new Set();
                                (e.add(s), n.set(i.categoryKey, e));
                            }
                        })(r, o),
                    );
                }),
                {
                    allDismissibleContents: e,
                    dismissibleContentToNodeKeys: t,
                    nodeKeyToDismissibleContents: n,
                    dismissibleContentToBadge: l,
                }
            );
        }, [d, h]),
        [m] = (0, Q.kn)(g.allDismissibleContents);
    r.useEffect(() => {
        J.A.registerBadges(g, m);
    }, [g, m]);
    let [x, f] = r.useMemo(() => {
            let e = [],
                t = [];
            return (
                n.layout.forEach((n) => {
                    n.hoisted ? e.push(n) : t.push(n);
                }),
                [e, t]
            );
        }, [n.layout]),
        y = (0, R.NC)(),
        A = (0, $.A)("settings-sidebar", u, { orientation: q.Gl.VERTICAL, defaultFocused: t }),
        [S, E] = r.useState(!1),
        I = r.useCallback(() => {
            let e = u.current?.getScrollerNode();
            E(null != e && e.scrollTop > 12);
        }, []),
        P = r.useId();
    return (0, l.jsx)(k.N, {
        theme: y,
        children: (e) =>
            (0, l.jsxs)("aside", {
                "aria-labelledby": P,
                className: N()(ej.pz, e, { [ej.Hw]: b.Fr, [ej.n7]: c }),
                children: [
                    (0, l.jsx)(v.A, {
                        children: (0, l.jsx)(p.D, {
                            variant: "body-sm/semibold",
                            id: P,
                            children: F.intl.string(F.t["ZU3/B4"]),
                        }),
                    }),
                    (0, l.jsxs)(j.F, {
                        children: [
                            (0, l.jsxs)("div", {
                                className: N()(ej.gM, { [ej.to]: S }),
                                children: [
                                    b.Fr &&
                                        (0, l.jsx)("div", {
                                            className: ej.hg,
                                            children: (0, l.jsx)(C.K, {
                                                icon: T.XLargeIcon,
                                                onClick: i,
                                                variant: "icon-only",
                                                size: "sm",
                                                "aria-label": F.intl.string(F.t.cpT0Cq),
                                            }),
                                        }),
                                    (0, l.jsx)("div", {
                                        children: x.map((e) =>
                                            (0, l.jsx)(
                                                eE,
                                                { section: e, visibleContent: m, dismissibleBadges: g },
                                                e.key,
                                            ),
                                        ),
                                    }),
                                    null != o && (0, l.jsx)(o, {}),
                                    null != a && 0 === f.length && (0, l.jsx)(a, {}),
                                ],
                            }),
                            (0, l.jsx)("nav", {
                                className: ej.C$,
                                "aria-label": F.intl.string(F.t.MqTGqz),
                                children: (0, l.jsx)(W.hD, {
                                    navigator: A,
                                    children: (0, l.jsx)(W.PR, {
                                        children: (e) => {
                                            let { ref: t, ...n } = e;
                                            return (0, l.jsxs)(Y.Ch, {
                                                ref: (e) => {
                                                    ((u.current = e), ee.A.setSidebarScrollerRef(e), I());
                                                },
                                                className: ej.Mt,
                                                fade: !0,
                                                onScroll: I,
                                                children: [
                                                    (0, l.jsx)("ul", {
                                                        className: ej.jV,
                                                        ...n,
                                                        ref: t,
                                                        children: f.map((e) =>
                                                            (0, l.jsx)(
                                                                eN,
                                                                { section: e, visibleContent: m, dismissibleBadges: g },
                                                                e.key,
                                                            ),
                                                        ),
                                                    }),
                                                    null != s && (0, l.jsx)(s, {}),
                                                ],
                                            });
                                        },
                                    }),
                                }),
                            }),
                        ],
                    }),
                ],
            }),
    });
}
function eE(e) {
    let { section: t, visibleContent: n, dismissibleBadges: r } = e;
    return (0, l.jsx)("div", {
        className: ej.uW,
        children: (0, l.jsx)("ul", {
            className: ej.C4,
            children: t.layout.map((e) =>
                (0, l.jsx)(ep, { node: e, visibleContent: n, dismissibleBadges: r, hoisted: !0 }, e.key),
            ),
        }),
    });
}
function eN(e) {
    let { section: t, visibleContent: n, dismissibleBadges: i } = e,
        s = t.useTitle?.() ?? F.intl.string(F.t["3D5yo/"]),
        a = r.useId();
    return (0, l.jsxs)("li", {
        className: ej.uW,
        "aria-labelledby": a,
        children: [
            t.hideTitle
                ? (0, l.jsx)(v.A, { children: (0, l.jsx)(p.D, { id: a, variant: "heading-xs/medium", children: s }) })
                : (0, l.jsx)("div", {
                      className: ej.a9,
                      children: (0, l.jsx)(p.D, {
                          id: a,
                          className: ej.Pf,
                          variant: "heading-xs/medium",
                          color: "text-muted",
                          children: s,
                      }),
                  }),
            (0, l.jsx)("ul", {
                className: ej.C4,
                children: t.layout.map((e) =>
                    (0, l.jsx)(ep, { node: e, visibleContent: n, dismissibleBadges: i }, e.key),
                ),
            }),
        ],
    });
}
var eb = n(823092),
    eC = n(122088),
    eI = n(759031);
function ek(e) {
    let {
            partialRoot: t,
            target: n,
            defaultTarget: i,
            onClose: s,
            sidebarFooter: a,
            searchBar: o,
            onViewChange: c,
            emptyState: u,
            searchQuery: d,
            clearSearchQuery: h,
        } = e,
        g = D.A.useField("currentPanelKey"),
        { node: m, visibleDirectory: x, accessibleDirectory: f } = (0, eC.Ay)(t, d ?? ""),
        y = null != n && x.entry(n)?.parentPanelKey != null ? n : i,
        A = r.useMemo(() => {
            let e = f.entry(g ?? y)?.parentPanelKey;
            if (null != e) return f.getPanelOrThrow(e);
        }, [g, f, y]),
        { navigateWithValidation: E } = (0, eb.L_)(),
        N = r.useMemo(() => () => E(s), [E, s]);
    r.useEffect(() => {
        w.A.init({
            accessibleDirectory: f,
            onViewChange: c,
            navigateWithValidation: (e, t) => {
                (null == x.entry(e) && h?.(), E(t));
            },
            closeWithValidation: N,
        });
    }, [f, E, c, h, x, N]);
    let [b, C] = r.useState(!0);
    (0, S.Ay)(
        () => (
            w.A.navigate(y, { animatePanelScroll: !1, animateSidebarScroll: !1, showNavigationMobile: null == n }),
            C(!1),
            () => {
                (J.A.reset(), w.A.reset(), ee.A.reset(), D.A.resetState());
            }
        ),
    );
    let I = r.useMemo(() => ({ visibleDirectory: x, accessibleDirectory: f }), [x, f]),
        k = null != g ? x.get(g) : void 0,
        P = b ? void 0 : (k ?? A),
        _ = P?.useTitle() ?? F.intl.string(F.t["3D5yo/"]);
    return (0, l.jsx)(Z.x.Provider, {
        value: I,
        children: (0, l.jsxs)("div", {
            className: eI.k,
            children: [
                (0, l.jsx)(v.A, { children: (0, l.jsx)(p.D, { variant: "body-sm/semibold", children: _ }) }),
                (0, l.jsxs)(j.F, {
                    children: [
                        (0, l.jsx)(eS, {
                            currentPanelKey: g,
                            root: m,
                            onClose: N,
                            footer: a,
                            emptyState: u,
                            searchBar: o,
                        }),
                        (0, l.jsx)(X, { onClose: N, setting: P }),
                    ],
                }),
            ],
        }),
    });
}
function eP(e) {
    return (0, l.jsx)(eb.ms, { children: (0, l.jsx)(ek, { ...e }) });
}
var e_ = n(652215);
function eT(e) {
    let {
            partialRoot: t,
            target: n,
            defaultTarget: i,
            onViewChange: s,
            sidebarFooter: a,
            emptyState: o,
            searchQuery: c,
            clearSearchQuery: u,
            searchBar: d,
            ...h
        } = e,
        [v, p] = r.useState(!1),
        [j, S] = r.useState(1.4),
        E = r.useRef(null),
        N = (0, g.bG)([f.Ay], () => f.Ay.useReducedMotion),
        b = (0, g.bG)([y.A], () => y.A.isFocused());
    return (
        r.useEffect(() => {
            function e(e) {
                let { intensity: t, duration: n } = e;
                !N &&
                    b &&
                    (p(!0), S(t ?? 1.4), clearTimeout(E.current), (E.current = setTimeout(() => p(!1), n ?? 1e3)));
            }
            return (
                A._.subscribe(e_.jej.SHAKE_SETTINGS_MODAL, e),
                () => {
                    (A._.unsubscribe(e_.jej.SHAKE_SETTINGS_MODAL, e), clearTimeout(E.current));
                }
            );
        }, [N, b]),
        (0, l.jsx)(x.b, {
            isShaking: v,
            intensity: j,
            children: (0, l.jsx)(m.N, {
                ...h,
                children: (0, l.jsx)(eP, {
                    onClose: h.onClose,
                    partialRoot: t,
                    target: n,
                    defaultTarget: i,
                    onViewChange: s,
                    emptyState: o,
                    sidebarFooter: a,
                    searchQuery: c,
                    clearSearchQuery: u,
                    searchBar: d,
                }),
            }),
        })
    );
}
var eR = n(46653),
    eM = n(287809),
    eD = n(152056),
    ew = n(780964),
    eB = n(260957),
    eO = n(165862),
    eL = n(477782),
    eF = n(28863),
    eG = n(265872),
    eK = n(975807),
    ez = n(212031),
    eU = n(975571),
    eH = n(481613),
    eV = n.n(eH),
    eX = n(77729),
    eW = n(521502),
    eq = n(915089),
    eY = n(206845),
    e$ = n(253400),
    eQ = n(415443),
    eZ = n(592739);
function eJ() {
    let e = (0, eq.GV)(),
        t = window.GLOBAL_ENV.RELEASE_CHANNEL,
        n = "699163",
        r = "dab64797f5669e76a46a0646c9a808dffc02fb8b".substring(0, 7),
        i = eX.A?.app.getVersion(),
        s = eX.A?.app.getBuildNumber(),
        o = eX.A?.app.getAppArch(),
        c = eW.A.getCurrentBuildOverride().overrides?.discord_web,
        u = null != c ? (0, eQ.A)("1797625108902", !1) : null,
        d = null != u ? ` (built ${u})` : "",
        h = (function () {
            let e = eV()?.os?.toString();
            if (null == e || null == eX.A) return null;
            let t = eX.A.os.release,
                [n, l, r] = e$.Ay.parsedOSRelease;
            return (
                e.includes("Windows 10") && void 0 !== r && r >= 22e3 && (e = e.replace("Windows 10", "Windows 11")),
                e.includes("OS X 10.15.7") && void 0 !== n && n >= 20 && (e = `macOS ${n >= 25 ? n + 1 : n - 9}`),
                `${e} (${t})`
            );
        })(),
        g = [t, n, `(${r})`];
    return (
        null != i && (g.push(`Host ${i}`), null != o && g.push(o.toLowerCase()), null != s && g.push(`(${s})`)),
        g.push(`Build Override: ${null != c ? c.id : "N/A"}${d}`),
        null != h && g.push(h),
        (0, l.jsxs)(l.Fragment, {
            children: [
                (0, l.jsx)(eY.A, {
                    copyValue: g.join(" "),
                    text: F.intl.string(F.t["9Al4Qd"]),
                    "aria-label": !1,
                    dataMeticulousIgnore: "true",
                    children: (u) =>
                        (0, l.jsxs)(O.D, {
                            ...u,
                            "aria-describedby": e,
                            className: N()(eZ.vk, eZ.oE),
                            children: [
                                (0, l.jsxs)("div", {
                                    className: eZ.Cr,
                                    "data-mtctest-ignore": "true",
                                    children: [
                                        (0, l.jsxs)(a.E, {
                                            tag: "span",
                                            variant: "footnote/normal",
                                            color: "text-muted",
                                            children: [
                                                t,
                                                " ",
                                                n,
                                                " ",
                                                (0, l.jsxs)("span", { className: eZ.Pc, children: ["(", r, ")"] }),
                                            ],
                                        }),
                                        null != i &&
                                            (0, l.jsxs)(a.E, {
                                                tag: "span",
                                                variant: "footnote/normal",
                                                color: "text-muted",
                                                children: [
                                                    i,
                                                    null != o &&
                                                        (0, l.jsxs)("span", {
                                                            className: eZ.GI,
                                                            children: [" ", o.toLowerCase()],
                                                        }),
                                                    null != s && (0, l.jsxs)("span", { children: [" (", s, ")"] }),
                                                ],
                                            }),
                                    ],
                                }),
                                null != c &&
                                    (0, l.jsx)(a.E, {
                                        tag: "span",
                                        variant: "footnote/normal",
                                        color: "text-muted",
                                        children: (0, l.jsxs)("span", {
                                            className: eZ.Pc,
                                            children: ["Build Override: ", c.id, d],
                                        }),
                                    }),
                            ],
                        }),
                }),
                (0, l.jsx)(v.A, { id: e, children: F.intl.string(F.t["9Al4Qd"]) }),
            ],
        })
    );
}
var e0 = n(370658);
function e5(e) {
    let { onClose: t } = e;
    return (0, l.jsx)(eO.W, {
        "data-menu-migrated-auto": !0,
        navId: "settings-footer-more-menu",
        onClose: t,
        onSelect: () => {},
        "aria-label": F.intl.string(F.t["6Ic4Ev"]),
        children: (0, l.jsxs)(eL.rX, {
            children: [
                (0, l.jsx)(eL.Dr, { id: "changelog", label: F.intl.string(F.t.LRmNAl), action: () => (0, ez.j)(!0) }),
                (0, l.jsx)(eL.Dr, {
                    id: "acknowledgements",
                    label: F.intl.string(F.t["0nUKy3"]),
                    action: () => (0, eK.A)(e_.X7G.ACKNOWLEDGEMENTS),
                }),
                (0, l.jsx)(eL.Dr, {
                    id: "support",
                    label: F.intl.string(F.t["Yl/Riu"]),
                    action: () => (0, eK.A)(eU.C),
                }),
            ],
        }),
    });
}
function e1() {
    let e = r.useRef(null);
    return (0, l.jsxs)("div", {
        children: [
            (0, l.jsx)(eJ, {}),
            (0, l.jsxs)("div", {
                className: e0.yJ,
                children: [
                    (0, l.jsx)(eF.Anchor, {
                        href: e_.X7G.PRIVACY,
                        children: (0, l.jsx)(a.E, {
                            tag: "span",
                            variant: "footnote/normal",
                            color: "currentColor",
                            children: F.intl.string(F.t["Knf/f/"]),
                        }),
                    }),
                    (0, l.jsx)("span", { className: e0.xE, "aria-hidden": "true", children: "\u2022" }),
                    (0, l.jsx)(eF.Anchor, {
                        href: e_.X7G.TERMS,
                        children: (0, l.jsx)(a.E, {
                            tag: "span",
                            variant: "footnote/normal",
                            color: "currentColor",
                            children: F.intl.string(F.t.uFSTGq),
                        }),
                    }),
                    (0, l.jsx)("span", { className: e0.xE, "aria-hidden": "true", children: "\u2022" }),
                    (0, l.jsx)(eG.Y, {
                        targetElementRef: e,
                        position: "top",
                        align: "center",
                        spacing: 0,
                        animation: eG.Y.Animation.NONE,
                        renderPopout: (e) => {
                            let { closePopout: t } = e;
                            return (0, l.jsx)(e5, { onClose: t });
                        },
                        children: (t, n) =>
                            (0, l.jsx)(eF.Anchor, {
                                ...t,
                                ref: e,
                                useDefaultUnderlineStyles: !1,
                                className: N()(e0.Mj, { [e0.vu]: n.isShown }),
                                children: (0, l.jsx)(a.E, {
                                    tag: "span",
                                    variant: "footnote/normal",
                                    color: "currentColor",
                                    children: F.intl.string(F.t["UKOtz+"]),
                                }),
                            }),
                    }),
                ],
            }),
        ],
    });
}
var e6 = n(402651),
    e2 = n(669067),
    e8 = n(830543),
    e3 = n(953056);
let e4 = new Set([
        ew.WebUserSettings.PROFILE_PANEL,
        ew.WebUserSettings.SUBSCRIPTIONS_PANEL,
        ew.WebUserSettings.FAMILY_CENTER_PANEL,
        ew.WebUserSettings.POGGERMODE_PANEL,
    ]),
    e7 = new Map([[ew.WebUserSettings.SESSIONS_PANEL, i.ImpressionNames.USER_SETTINGS_SESSIONS]]);
function e9(e) {
    let { target: t, ...n } = e,
        s = eD.A.useField("query"),
        a = r.useCallback(() => {
            (eD.A.setState({ query: "" }), h.A.terminate());
        }, []),
        [g, m] = r.useState(!1);
    return (r.useLayoutEffect(() => {
        function e() {
            null == eM.default.getCurrentUser() && (m(!0), (0, e8.default)());
        }
        return (
            eR.default.addChangeListener(e),
            () => {
                (eR.default.removeChangeListener(e), e6.A.resetState(), d.A.resetState(), o.A.close(), (0, u.ZQ)());
            }
        );
    }, []),
    g)
        ? null
        : (0, l.jsx)(eT, {
              partialRoot: eB.D,
              searchBar: te,
              emptyState: tt,
              sidebarFooter: e1,
              onViewChange: function (e) {
                  e4.has(e) || (0, e2._)(e);
                  let t = e7.get(e);
                  (null != t &&
                      (0, c.x)({
                          type: i.ImpressionTypes.PANE,
                          name: t,
                          properties: { source: e6.A.getField("source") },
                      }),
                      e6.A.setState({ source: void 0 }));
              },
              target: t,
              defaultTarget: ew.WebUserSettings.ACCOUNT_PANEL,
              searchQuery: s,
              clearSearchQuery: a,
              ...n,
          });
}
function te() {
    let e = eD.A.useField("query"),
        t = r.useCallback((e) => {
            (eD.A.setState({ query: e }), h.A.maybeTrackQueryEntered());
        }, []),
        n = r.useCallback(() => {
            h.A.isSessionActive() || h.A.initialize();
        }, []),
        i = r.useCallback(() => {
            0 === eD.A.getField("query").trim().length && h.A.terminate();
        }, []),
        a = r.useCallback(() => {
            (eD.A.setState({ query: "" }), h.A.terminate());
        }, []);
    return (
        r.useEffect(
            () => () => {
                (eD.A.resetState(), h.A.terminate());
            },
            [],
        ),
        (0, l.jsx)("div", {
            className: e3.P,
            children: (0, l.jsx)(s.I, { size: "md", query: e, onFocus: n, onBlur: i, onChange: t, onClear: a }),
        })
    );
}
function tt() {
    return (0, l.jsxs)("div", {
        className: e3.t,
        children: [
            (0, l.jsx)(a.E, { variant: "body-sm/semibold", color: "text-strong", children: F.intl.string(F.t.zihbmv) }),
            (0, l.jsx)(a.E, { variant: "body-sm/normal", color: "text-subtle", children: F.intl.string(F.t.XclvsB) }),
        ],
    });
}
