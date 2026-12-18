n.d(t, { A: () => eS });
var l = n(477900),
    r = n(582128),
    i = n(855986),
    s = n(521489),
    a = n(568602),
    u = n(775602),
    o = n(531685),
    c = n(203982),
    d = n(140735),
    h = n(534514),
    m = n(707554),
    g = n(964486);
(n(667532), n(134528), n(947204));
var y = n(503698),
    f = n.n(y),
    x = n(607399),
    v = n(408278),
    j = n(477155),
    b = n(821609),
    p = n(331322),
    A = n(668953),
    C = n(972213),
    S = n(97469),
    k = n(963935),
    N = n(894858),
    M = n(272053),
    E = n(528689),
    w = n(834730),
    K = n(939249),
    R = n(215566),
    I = n(146587),
    B = n(764318);
function T(e) {
    let { node: t, isLast: n } = e,
        r = t.useTitle(),
        i = t.usePersistentBadge?.(),
        s = (0, l.jsxs)(p.B, {
            direction: "horizontal",
            align: "center",
            gap: "xs",
            className: B.Ze,
            children: [
                (0, l.jsx)(w.E, {
                    variant: n ? "body-md/medium" : "body-md/normal",
                    color: n ? "text-default" : void 0,
                    className: B.b,
                    children: r,
                }),
                n && null != i && (0, l.jsx)(R.A, { badge: i }),
                !n &&
                    (0, l.jsx)(w.E, {
                        variant: "body-md/normal",
                        color: "interactive-text-default",
                        "aria-hidden": !0,
                        children: "/",
                    }),
            ],
        });
    return (0, l.jsx)("li", {
        "aria-current": n ? "page" : void 0,
        className: B.QF,
        children: n
            ? s
            : (0, l.jsx)(K.D, {
                  onClick: function () {
                      M.A.navigate(t.key);
                  },
                  className: B.vk,
                  children: s,
              }),
    });
}
function D(e) {
    let { path: t } = e;
    return (0, l.jsx)("nav", {
        "aria-label": I.intl.string(I.t["bM+M/m"]),
        className: B.m7,
        children: (0, l.jsx)(p.B, {
            direction: "horizontal",
            role: "list",
            className: B.jD,
            children: t.map((e, n) => (0, l.jsx)(T, { node: e, isLast: n === t.length - 1 }, e.key)),
        }),
    });
}
var F = n(444493);
function L(e) {
    let { icon: t, label: n, onClick: r } = e;
    return (0, l.jsx)(v.K, { onClick: r, icon: t, size: "sm", variant: "icon-only", "aria-label": n });
}
function P(e) {
    let { setting: t, onClose: n } = e,
        r = (0, S.NC)(),
        i =
            null != t
                ? (function (e) {
                      let t = [e];
                      for (let n = e.parent; null != n && n.type !== k.Z6.SIDEBAR_ITEM; n = n.parent)
                          n.type === k.Z6.PANEL && t.unshift(n);
                      return t;
                  })(t)
                : [],
        s = i.at(-2),
        a = x.Fr && i.length <= 1,
        u = i.length > 1 && null != s;
    return (0, l.jsx)(b.N, {
        theme: r,
        children: (e) =>
            (0, l.jsxs)("div", {
                className: f()(F.$Q, e, { [F.HW]: a || u }),
                children: [
                    (0, l.jsxs)(p.B, {
                        direction: "horizontal",
                        align: "center",
                        className: F.y9,
                        children: [
                            a &&
                                (0, l.jsx)(L, {
                                    icon: A.ChevronLargeLeftIcon,
                                    onClick: () => N.A.setState({ showNavigationMobile: !0 }),
                                    label: I.intl.string(I.t["13/7kX"]),
                                }),
                            u &&
                                (0, l.jsx)(L, {
                                    icon: j.ArrowSmallLeftIcon,
                                    onClick: () => M.A.navigate(s.key),
                                    label: I.intl.string(I.t["13/7kX"]),
                                }),
                            null != t && (0, l.jsx)(D, { path: i }),
                        ],
                    }),
                    (0, l.jsx)(L, { icon: C.XLargeIcon, onClick: n, label: I.intl.string(I.t.cpT0Cq) }),
                ],
            }),
    });
}
let _ = r.memo(function (e) {
    let { onClose: t, setting: n } = e,
        r = N.A.useField("showNavigationMobile");
    return (0, l.jsxs)("div", {
        className: f()(F.Qs, { [F.Hw]: x.Fr, [F.n7]: r }),
        children: [
            (0, l.jsx)(P, { setting: n, onClose: t }),
            (0, l.jsx)("div", { className: F.yp, children: null != n && (0, l.jsx)(E.A, { node: n }) }),
        ],
    });
});
n(321073);
var z = n(837381),
    G = n(741918),
    H = n(516521),
    O = n(928039),
    q = n(263775),
    V = n(199966),
    W = n(466448),
    X = n(397274);
function Q(e, t, n) {
    let { nodeKeyToDismissibleContents: l, dismissibleContentToBadge: r } = n,
        i = l.get(e);
    return null != t && null != i && i.has(t) ? r.get(t) : null;
}
var Z = n(646514),
    $ = n(805251),
    U = n(274065);
let J = function (e) {
    let { badge: t } = e;
    switch (t.badgeType) {
        case U.Xi.NEW:
            return (0, l.jsx)($.E, { type: "new", variant: "primary" });
        case U.Xi.STRONGLY_DISCOURAGED_CUSTOM:
            let { StronglyDiscouragedCustomComponent: n } = t;
            return (0, l.jsx)(n, {});
    }
};
var Y = n(284009),
    ee = n.n(Y),
    et = n(156150),
    en = n(935399),
    el = n(319354),
    er = n(717421),
    ei = n(253932),
    es = n(480423);
let ea = "refresh_sm";
function eu(e) {
    let { category: t, onClick: n, active: i, dismissibleBadge: s } = e,
        { useTitle: a, useSubnavLabel: u, key: o, usePersistentBadge: c } = t,
        d = c?.(),
        h = r.useMemo(
            () =>
                null != s
                    ? i
                        ? null
                        : (0, l.jsx)(J, { badge: s })
                    : null != d
                      ? (0, l.jsx)(R.A, { badge: d })
                      : void 0,
            [i, s, d],
        ),
        m = a?.(),
        g = u?.() ?? m;
    return (
        ee()(null != g, "[SettingsSubnavigationCategory] Category must have a title"),
        (0, l.jsx)(z.tG, {
            id: o,
            children: (e) =>
                (0, l.jsx)("div", {
                    role: "listitem",
                    children: (0, l.jsxs)(
                        K.D,
                        {
                            onClick: n,
                            className: f()(es.AS, { [es.vu]: i }),
                            ...e,
                            role: "link",
                            "aria-current": i ? "location" : void 0,
                            children: [(0, l.jsx)(w.E, { variant: "body-md/normal", color: "none", children: g }), h],
                        },
                        o,
                    ),
                }),
        })
    );
}
function eo(e) {
    let t,
        n,
        i,
        s,
        { active: a, isTopLevelPanelVisible: u, visibleCategories: o, visibleContent: c, dismissibleBadges: d } = e,
        h = N.A.useField("currentCategoryKey"),
        [m, g] = r.useState(a);
    r.useLayoutEffect(() => {
        a && g(!0);
    }, [a]);
    let y = r.useMemo(() => o.findIndex((e) => e.key === h), [o, h]);
    r.useEffect(() => {
        if (!a) {
            let e = f.current;
            null != e &&
                ((e.style.height = `${e.scrollHeight}px`),
                window.getComputedStyle(e).height,
                (e.style.height = "0"),
                Promise.allSettled(e.getAnimations().map((e) => e.finished)).then(() => {
                    g(!1);
                }));
        }
    }, [a]);
    let f = r.useRef(null),
        [x, v] = r.useState(a ? "auto" : "0");
    return (
        (t = r.useRef(null)),
        (n = r.useRef(new Set())),
        (i = r.useRef(!1)),
        (s = r.useMemo(() => {
            let e = new Set();
            return (o.forEach((t) => e.add(t.key)), e);
        }, [o])),
        r.useEffect(() => {
            if (!u) return;
            let e = X.A.getPanelScrollerNode();
            if (null == e) return;
            let l = e.querySelectorAll("[data-settings-category-key]"),
                r = e.querySelector("[data-panel-bottom]"),
                a = [];
            Array.from(l).forEach((e) => {
                let t = e.getAttribute("data-settings-category-key");
                null != t && s.has(t) && a.push(e);
            });
            let o = new Map(),
                c = [];
            return (
                a.forEach((e) => {
                    let t = e.getAttribute("data-settings-category-key");
                    null != t && (o.set(e, t), c.push(t));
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
                                let a = o.get(s);
                                null != a && (l ? n.current.add(a) : n.current.delete(a));
                            }),
                            !X.A.getIsSidebarCategoryAutoSelectEnabled())
                        )
                            return;
                        let l = [];
                        if (
                            (c.forEach((e) => {
                                n.current.has(e) && l.push(e);
                            }),
                            0 === l.length)
                        )
                            return;
                        let s = l.at(i.current ? -1 : 0);
                        N.A.getField("currentCategoryKey") !== s && N.A.setState({ currentCategoryKey: s });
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
        }, [s, u]),
        (0, l.jsx)("div", {
            className: es.lK,
            style: { height: x, opacity: +!!a },
            ref: f,
            children:
                m &&
                (0, l.jsx)(ec, {
                    index: y,
                    activeKey: h,
                    categories: o,
                    visibleContent: c,
                    dismissibleBadges: d,
                    onMount: function () {
                        let e = f.current;
                        null != e &&
                            ((e.style.height = `${e.scrollHeight}px`),
                            Promise.all(e.getAnimations().map((e) => e.finished))
                                .then(() => {
                                    ((e.style.height = "auto"),
                                        X.A.scrollSidebarNodeIntoView(e, { animate: !0, block: "nearest" }));
                                })
                                .catch(() => {}));
                    },
                }),
        })
    );
}
function ec(e) {
    let { index: t, activeKey: n, categories: i, visibleContent: s, dismissibleBadges: a, onMount: o } = e,
        {
            thumbRef: c,
            trackRef: d,
            thumbAnchorRef: h,
            springs: m,
        } = (function (e) {
            let t = ei.Xi.useSetting(),
                n = r.useRef(null),
                l = r.useRef(null),
                i = r.useRef(null),
                s = r.useRef(!0),
                a = r.useRef(t),
                o = r.useRef(e),
                [c, d] = (0, er.z)(() => ({ y: 0, height: 0, config: { mass: 0.1, friction: 20, tension: 300 } }));
            return (
                r.useLayoutEffect(() => {
                    let r = a.current !== t;
                    function h() {
                        if (null == n.current || null == l.current || null == i.current) return;
                        let [h, m] = [n.current.getBoundingClientRect(), i.current.getBoundingClientRect()],
                            g = h.width / 2,
                            y = (m.y - h.y) / g,
                            f = m.height / g;
                        (s.current || r || u.Ay.useReducedMotion || -1 === o.current
                            ? (c.y.set(y), c.height.set(f))
                            : d({ y: y, height: f }),
                            (s.current = !1),
                            (a.current = t),
                            (o.current = e));
                    }
                    let m = null;
                    return (
                        r
                            ? (m = requestAnimationFrame(() => {
                                  ((m = null), h());
                              }))
                            : h(),
                        () => {
                            null != m && cancelAnimationFrame(m);
                        }
                    );
                }, [e, d, c.y, c.height, t]),
                { thumbRef: l, trackRef: n, thumbAnchorRef: i, springs: c }
            );
        })(t);
    (0, en.Ay)(o);
    let g = {
        "--custom-nav-count": i.length,
        "--custom-nav-index": Math.max(t, 0),
        "--custom-nav-width": "2px",
        "--custom-icon-size": `${el.E[ea]}px`,
    };
    return (0, l.jsxs)("div", {
        className: es.o8,
        role: "list",
        style: g,
        children: [
            (0, l.jsx)("div", {
                className: es.u4,
                "aria-hidden": "true",
                ref: d,
                children: (0, l.jsx)(et.animated.div, {
                    className: f()(es.FF, { [es.R]: null == n }),
                    style: m,
                    ref: c,
                }),
            }),
            (0, l.jsx)("div", { className: es.gu, "aria-hidden": "true", ref: h }),
            i.map((e) => {
                let t = Q(e.key, s, a);
                return (0, l.jsx)(
                    eu,
                    {
                        onClick: () => {
                            var t;
                            return ((t = e.key), void M.A.navigate(t, { showNavigationMobile: !1 }));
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
var ed = n(686380);
function eh(e) {
    let {
            onClick: t,
            active: n,
            "aria-expanded": i,
            node: s,
            dismissibleBadge: a,
            panelKey: u,
            listItemProps: o,
            children: c,
        } = e,
        {
            icon: d,
            StronglyDiscouragedCustomComponent: h,
            usePersistentBadge: m,
            useTitle: g,
            variant: y = "default",
        } = s,
        x = g?.(),
        v = (function (e) {
            switch (e) {
                case "default":
                    return "currentColor";
                case "destructive":
                    return "text-feedback-critical";
            }
        })(y),
        j = (function (e) {
            switch (e) {
                case "default":
                    return "currentColor";
                case "destructive":
                    return Z.A.colors.ICON_FEEDBACK_CRITICAL;
            }
        })(y),
        b = m?.(n),
        p = r.useMemo(
            () =>
                null != a
                    ? n
                        ? null
                        : (0, l.jsx)(J, { badge: a })
                    : null != b
                      ? (0, l.jsx)(R.A, { badge: b })
                      : void 0,
            [n, a, b],
        );
    return (0, l.jsxs)("li", {
        "data-settings-sidebar-item": u,
        className: ed.DB,
        children: [
            (0, l.jsxs)(K.D, {
                ...o,
                role: "link",
                "aria-current": n ? "page" : void 0,
                "aria-expanded": i,
                className: f()(ed.AS, { [ed.vu]: n, [ed.RD]: "destructive" === y }),
                onClick: t,
                children: [
                    null != h
                        ? (0, l.jsx)(h, {})
                        : (0, l.jsxs)("div", {
                              className: ed.Ly,
                              children: [
                                  (0, l.jsx)(d, { color: j, size: ea, className: ed.Kk }),
                                  (0, l.jsx)(w.E, { variant: "body-md/medium", color: v, children: x }),
                              ],
                          }),
                    p,
                ],
            }),
            c,
        ],
    });
}
function em(e) {
    let { node: t, visibleContent: n, dismissibleBadges: i, hoisted: s = !1 } = e,
        a = r.useMemo(() => t.layout[0], [t]),
        u = N.A.useField("currentPanelKey"),
        { accessibleDirectory: o } = (0, V._)(),
        c = a?.key === u,
        d = r.useMemo(() => {
            if (null == u) return !1;
            let e = o.entry(u);
            return e?.parentSidebarItemKey === t.key;
        }, [u, t.key, o]),
        h = r.useMemo(() => {
            if (null == a || !(0, k.zS)(a.layout)) return null;
            let e = a.layout.filter(k.bJ);
            return e.length > 1 ? e : null;
        }, [a]),
        m =
            null != a
                ? () => {
                      let e = u === a.key && null != h ? h[0].key : a.key;
                      M.A.navigate(e, { animateSidebarScroll: !0, showNavigationMobile: !1 });
                  }
                : t.onClick,
        g = null != u,
        y = r.useMemo(
            () =>
                null != h && g
                    ? (0, l.jsx)(eo, {
                          active: d,
                          isTopLevelPanelVisible: c,
                          visibleCategories: h,
                          visibleContent: n,
                          dismissibleBadges: i,
                      })
                    : null,
            [h, g, d, c, n, i],
        ),
        f = r.useMemo(() => Q(t.key, n, i), [t.key, n, i]);
    return s
        ? (0, l.jsx)(eh, {
              panelKey: a?.key,
              onClick: m,
              active: d,
              "aria-expanded": null != h ? d : void 0,
              node: t,
              dismissibleBadge: f,
              children: y,
          })
        : (0, l.jsx)(z.tG, {
              id: a?.key ?? t.key,
              children: (e) =>
                  (0, l.jsx)(eh, {
                      panelKey: a?.key,
                      onClick: m,
                      active: d,
                      "aria-expanded": null != h ? d : void 0,
                      node: t,
                      dismissibleBadge: f,
                      listItemProps: e,
                      children: y,
                  }),
          });
}
var eg = n(639876);
function ey(e) {
    let { currentPanelKey: t, root: n, onClose: i, footer: s, emptyState: a, searchBar: u } = e,
        o = N.A.useField("showNavigationMobile"),
        c = r.useRef(null),
        [g] = r.useState(n),
        { accessibleDirectory: y } = (0, V._)(),
        j = r.useMemo(() => {
            let e, t, n, l;
            return (
                (e = []),
                (t = new Map()),
                (n = new Map()),
                (l = new Map()),
                !(function e(t, n) {
                    if ((n(t), (0, k.nW)(t))) for (let l of t.layout) e(l, n);
                })(g, (r) => {
                    if (!("getDismissibleBadges" in r)) return;
                    let i = r.getDismissibleBadges?.();
                    if (null == i) return;
                    let s = y.entry(r.key);
                    if (s?.parentSidebarItemKey == null) return;
                    let a = null;
                    if (null != s.parentCategoryKey) {
                        let e = y.get(s.parentCategoryKey);
                        e?.type === k.Z6.CATEGORY && (0, k.bJ)(e) && (a = s.parentCategoryKey);
                    }
                    let u = { sidebarItemKey: s.parentSidebarItemKey, categoryKey: a };
                    i.forEach((r) =>
                        (function (r, i) {
                            let { dismissibleContent: s } = r;
                            (e.push(s), t.set(s, i), l.set(s, r));
                            let a = n.get(i.sidebarItemKey) ?? new Set();
                            if ((a.add(s), n.set(i.sidebarItemKey, a), null != i.categoryKey)) {
                                let e = n.get(i.categoryKey) ?? new Set();
                                (e.add(s), n.set(i.categoryKey, e));
                            }
                        })(r, u),
                    );
                }),
                {
                    allDismissibleContents: e,
                    dismissibleContentToNodeKeys: t,
                    nodeKeyToDismissibleContents: n,
                    dismissibleContentToBadge: l,
                }
            );
        }, [g, y]),
        [p] = (0, q.kn)(j.allDismissibleContents);
    r.useEffect(() => {
        W.A.registerBadges(j, p);
    }, [j, p]);
    let [A, M] = r.useMemo(() => {
            let e = [],
                t = [];
            return (
                n.layout.forEach((n) => {
                    n.hoisted ? e.push(n) : t.push(n);
                }),
                [e, t]
            );
        }, [n.layout]),
        E = (0, S.NC)(),
        w = (0, O.A)("settings-sidebar", c, { orientation: G.Gl.VERTICAL, defaultFocused: t }),
        [K, R] = r.useState(!1),
        B = r.useCallback(() => {
            let e = c.current?.getScrollerNode();
            R(null != e && e.scrollTop > 12);
        }, []),
        T = r.useId();
    return (0, l.jsx)(b.N, {
        theme: E,
        children: (e) =>
            (0, l.jsxs)("aside", {
                "aria-labelledby": T,
                className: f()(eg.pz, e, { [eg.Hw]: x.Fr, [eg.n7]: o }),
                children: [
                    (0, l.jsx)(d.A, {
                        children: (0, l.jsx)(h.D, {
                            variant: "body-sm/semibold",
                            id: T,
                            children: I.intl.string(I.t["ZU3/B4"]),
                        }),
                    }),
                    (0, l.jsxs)(m.F, {
                        children: [
                            (0, l.jsxs)("div", {
                                className: f()(eg.gM, { [eg.to]: K }),
                                children: [
                                    x.Fr &&
                                        (0, l.jsx)("div", {
                                            className: eg.hg,
                                            children: (0, l.jsx)(v.K, {
                                                icon: C.XLargeIcon,
                                                onClick: i,
                                                variant: "icon-only",
                                                size: "sm",
                                                "aria-label": I.intl.string(I.t.cpT0Cq),
                                            }),
                                        }),
                                    (0, l.jsx)("div", {
                                        children: A.map((e) =>
                                            (0, l.jsx)(
                                                ef,
                                                { section: e, visibleContent: p, dismissibleBadges: j },
                                                e.key,
                                            ),
                                        ),
                                    }),
                                    null != u && (0, l.jsx)(u, {}),
                                    null != a && 0 === M.length && (0, l.jsx)(a, {}),
                                ],
                            }),
                            (0, l.jsx)("nav", {
                                className: eg.C$,
                                "aria-label": I.intl.string(I.t.MqTGqz),
                                children: (0, l.jsx)(z.hD, {
                                    navigator: w,
                                    children: (0, l.jsx)(z.PR, {
                                        children: (e) => {
                                            let { ref: t, ...n } = e;
                                            return (0, l.jsxs)(H.Ch, {
                                                ref: (e) => {
                                                    ((c.current = e), X.A.setSidebarScrollerRef(e), B());
                                                },
                                                className: eg.Mt,
                                                fade: !0,
                                                onScroll: B,
                                                children: [
                                                    (0, l.jsx)("ul", {
                                                        className: eg.jV,
                                                        ...n,
                                                        ref: t,
                                                        children: M.map((e) =>
                                                            (0, l.jsx)(
                                                                ex,
                                                                { section: e, visibleContent: p, dismissibleBadges: j },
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
function ef(e) {
    let { section: t, visibleContent: n, dismissibleBadges: r } = e;
    return (0, l.jsx)("div", {
        className: eg.uW,
        children: (0, l.jsx)("ul", {
            className: eg.C4,
            children: t.layout.map((e) =>
                (0, l.jsx)(em, { node: e, visibleContent: n, dismissibleBadges: r, hoisted: !0 }, e.key),
            ),
        }),
    });
}
function ex(e) {
    let { section: t, visibleContent: n, dismissibleBadges: i } = e,
        s = t.useTitle?.() ?? I.intl.string(I.t["3D5yo/"]),
        a = r.useId();
    return (0, l.jsxs)("li", {
        className: eg.uW,
        "aria-labelledby": a,
        children: [
            t.hideTitle
                ? (0, l.jsx)(d.A, { children: (0, l.jsx)(h.D, { id: a, variant: "heading-xs/medium", children: s }) })
                : (0, l.jsx)("div", {
                      className: eg.a9,
                      children: (0, l.jsx)(h.D, {
                          id: a,
                          className: eg.Pf,
                          variant: "heading-xs/medium",
                          color: "text-muted",
                          children: s,
                      }),
                  }),
            (0, l.jsx)("ul", {
                className: eg.C4,
                children: t.layout.map((e) =>
                    (0, l.jsx)(em, { node: e, visibleContent: n, dismissibleBadges: i }, e.key),
                ),
            }),
        ],
    });
}
var ev = n(823092),
    ej = n(122088),
    eb = n(759031);
function ep(e) {
    let {
            partialRoot: t,
            target: n,
            defaultTarget: i,
            onClose: s,
            sidebarFooter: a,
            searchBar: u,
            onViewChange: o,
            emptyState: c,
            searchQuery: y,
            clearSearchQuery: f,
        } = e,
        x = N.A.useField("currentPanelKey"),
        { node: v, visibleDirectory: j, accessibleDirectory: b } = (0, ej.Ay)(t, y ?? ""),
        p = null != n && j.entry(n)?.parentPanelKey != null ? n : i,
        A = r.useMemo(() => {
            let e = b.entry(x ?? p)?.parentPanelKey;
            if (null != e) return b.getPanelOrThrow(e);
        }, [x, b, p]),
        { navigateWithValidation: C } = (0, ev.L_)(),
        S = r.useMemo(() => () => C(s), [C, s]);
    r.useEffect(() => {
        M.A.init({
            accessibleDirectory: b,
            onViewChange: o,
            navigateWithValidation: (e, t) => {
                (null == j.entry(e) && f?.(), C(t));
            },
            closeWithValidation: S,
        });
    }, [b, C, o, f, j, S]);
    let [k, E] = r.useState(!0);
    (0, g.Ay)(
        () => (
            M.A.navigate(p, { animatePanelScroll: !1, animateSidebarScroll: !1, showNavigationMobile: null == n }),
            E(!1),
            () => {
                (W.A.reset(), M.A.reset(), X.A.reset(), N.A.resetState());
            }
        ),
    );
    let w = r.useMemo(() => ({ visibleDirectory: j, accessibleDirectory: b }), [j, b]),
        K = null != x ? j.get(x) : void 0,
        R = k ? void 0 : (K ?? A),
        B = R?.useTitle() ?? I.intl.string(I.t["3D5yo/"]);
    return (0, l.jsx)(V.x.Provider, {
        value: w,
        children: (0, l.jsxs)("div", {
            className: eb.k,
            children: [
                (0, l.jsx)(d.A, { children: (0, l.jsx)(h.D, { variant: "body-sm/semibold", children: B }) }),
                (0, l.jsxs)(m.F, {
                    children: [
                        (0, l.jsx)(ey, {
                            currentPanelKey: x,
                            root: v,
                            onClose: S,
                            footer: a,
                            emptyState: c,
                            searchBar: u,
                        }),
                        (0, l.jsx)(_, { onClose: S, setting: R }),
                    ],
                }),
            ],
        }),
    });
}
function eA(e) {
    return (0, l.jsx)(ev.ms, { children: (0, l.jsx)(ep, { ...e }) });
}
var eC = n(652215);
function eS(e) {
    let {
            partialRoot: t,
            target: n,
            defaultTarget: d,
            onViewChange: h,
            sidebarFooter: m,
            emptyState: g,
            searchQuery: y,
            clearSearchQuery: f,
            searchBar: x,
            ...v
        } = e,
        [j, b] = r.useState(!1),
        [p, A] = r.useState(1.4),
        C = r.useRef(null),
        S = (0, i.bG)([u.Ay], () => u.Ay.useReducedMotion),
        k = (0, i.bG)([o.A], () => o.A.isFocused());
    return (
        r.useEffect(() => {
            function e(e) {
                let { intensity: t, duration: n } = e;
                !S &&
                    k &&
                    (b(!0), A(t ?? 1.4), clearTimeout(C.current), (C.current = setTimeout(() => b(!1), n ?? 1e3)));
            }
            return (
                c._.subscribe(eC.jej.SHAKE_SETTINGS_MODAL, e),
                () => {
                    (c._.unsubscribe(eC.jej.SHAKE_SETTINGS_MODAL, e), clearTimeout(C.current));
                }
            );
        }, [S, k]),
        (0, l.jsx)(a.b, {
            isShaking: j,
            intensity: p,
            children: (0, l.jsx)(s.N, {
                ...v,
                children: (0, l.jsx)(eA, {
                    onClose: v.onClose,
                    partialRoot: t,
                    target: n,
                    defaultTarget: d,
                    onViewChange: h,
                    emptyState: g,
                    sidebarFooter: m,
                    searchQuery: y,
                    clearSearchQuery: f,
                    searchBar: x,
                }),
            }),
        })
    );
}
