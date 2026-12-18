var n = r(477900),
    l = r(582128),
    a = r(503698),
    i = r.n(a),
    c = r(855986),
    s = r(408278),
    u = r(548411),
    o = r(554830),
    d = r(331322),
    h = r(770178),
    m = r(59520),
    f = r(775602),
    p = r(968616),
    g = r(146587),
    v = r(619893);
function b(e) {
    return `var(--space-${e})`;
}
r.d(
    t,
    {},
    {
        A: function (e) {
            let {
                    children: t,
                    gap: r = 24,
                    edgeFade: a = "xl",
                    hideActionsWhenDisabled: E = !0,
                    className: x,
                    iconButtonSize: A,
                    scrollBehavior: y = p.Uf.PAGE,
                    "aria-label": T,
                    gridContainerProps: S,
                    gridRowProps: j,
                } = e,
                C = l.useId(),
                k = null != S,
                L = l.useRef(0),
                _ = l.useRef(0),
                I = l.useRef(0),
                M = l.useRef(!1),
                N = l.useRef(!1),
                O = l.useRef(null),
                w = l.useRef(null),
                P = (0, c.bG)([f.Ay], () => f.Ay.keyboardModeEnabled),
                F = (0, c.bG)([f.Ay], () => f.Ay.useReducedMotion),
                R = l.useMemo(
                    () =>
                        l.Children.map(t, (e) =>
                            l.isValidElement(e)
                                ? null != e && "object" == typeof e && e.$$typeof === Symbol.for("react.portal")
                                    ? e
                                    : l.cloneElement(e, { tabIndex: -1 })
                                : e,
                        ),
                    [t],
                ),
                [Y, H] = l.useState(!1),
                [U, $] = l.useState(!1),
                [B, D] = l.useState(!0);
            function G() {
                H(_.current > L.current);
            }
            let W = l.useCallback(() => {
                    let e;
                    if (k || N.current) return null;
                    let t = Q.current;
                    if (null == t || 0 === t.childElementCount) return null;
                    let r = I.current,
                        n = t.clientWidth,
                        l = t.scrollWidth - n;
                    if (r <= 0) e = 0;
                    else if (r >= l) e = t.childElementCount - 1;
                    else {
                        let l = r + n / 2,
                            a = 0,
                            i = 1 / 0;
                        for (let e = 0; e < t.children.length; e++) {
                            let r = t.children[e],
                                n = Math.abs(r.offsetLeft + r.offsetWidth / 2 - l);
                            n < i && ((i = n), (a = e));
                        }
                        e = a;
                    }
                    return ((O.current = e), e);
                }, [k]),
                V = l.useCallback(() => {
                    let e = Q.current;
                    null != e && ($(I.current > 0), D(I.current + e.clientWidth < e.scrollWidth), W());
                }, [W]),
                z = l.useCallback(() => {
                    if (k) return;
                    let e = Q.current;
                    if (null == e) return;
                    let t = O.current;
                    Array.from(e.children).forEach((e, r) => {
                        Array.from(e.children).forEach((e) => {
                            P && r !== t ? e.setAttribute("inert", "true") : e.removeAttribute("inert");
                        });
                    });
                }, [P, k]),
                K = (0, h.w)((e) => {
                    let { contentRect: t } = e;
                    ((L.current = t.width), null != Q.current && (I.current = Q.current?.scrollLeft), G(), V(), z());
                }),
                Q = l.useRef(null);
            l.useEffect(() => {
                let e = Q.current;
                if (null == e) return;
                let t = new ResizeObserver(() => {
                    ((_.current = e.scrollWidth), e.scrollLeft !== I.current && (e.scrollLeft = I.current), G(), V());
                });
                Array.from(e.children).forEach((e) => {
                    t.observe(e);
                });
                let r = new MutationObserver(() => {
                    (t.disconnect(),
                        Array.from(e.children).forEach((e) => {
                            t.observe(e);
                        }),
                        null != w.current && w.current >= e.childElementCount && (w.current = null));
                });
                function n() {
                    null != e && (y === p.Uf.ITEM && (I.current = e.scrollLeft), V());
                }
                return (
                    r.observe(e, { childList: !0 }),
                    e.addEventListener("scrollend", n),
                    () => {
                        (t.disconnect(), r.disconnect(), e.removeEventListener("scrollend", n));
                    }
                );
            }, [V, y]);
            let q = l.useCallback(
                    (e) => {
                        let t = Q.current;
                        if (null == t) return;
                        let r = F ? "auto" : "smooth",
                            n = Math.max(0, t.scrollWidth - t.clientWidth);
                        if (k) {
                            let l = "right" === e ? t.clientWidth : -t.clientWidth,
                                a = Math.max(0, Math.min(n, I.current + l));
                            ((I.current = a),
                                (M.current = !0),
                                t.addEventListener("scrollend", () => (M.current = !1), { once: !0 }),
                                t.scrollTo({ left: a, behavior: r }),
                                V());
                            return;
                        }
                        if (y === p.Uf.ITEM && null != t.firstElementChild) {
                            let l = O.current ?? W() ?? 0,
                                a = Math.max(0, Math.min(t.childElementCount - 1, l + ("right" === e ? 1 : -1))),
                                i = t.children[a];
                            if (null != i) {
                                let e = Math.max(0, Math.min(n, i.offsetLeft));
                                ((I.current = e),
                                    (M.current = !0),
                                    t.addEventListener(
                                        "scrollend",
                                        () => {
                                            ((M.current = !1), (O.current = a), (w.current = a));
                                        },
                                        { once: !0 },
                                    ),
                                    t.scrollTo({ left: e, behavior: r }),
                                    V(),
                                    (O.current = a),
                                    (w.current = a));
                            }
                            return;
                        }
                        let l = "right" === e ? L.current : -L.current,
                            a = Math.max(0, Math.min(n, I.current + l));
                        ((I.current = a),
                            (M.current = !0),
                            t.addEventListener("scrollend", () => (M.current = !1), { once: !0 }),
                            t.scrollTo({ left: a, behavior: r }),
                            V());
                        let i = W();
                        null != i && (w.current = i);
                    },
                    [k, y, F, V, W],
                ),
                J = l.useCallback(() => q("left"), [q]),
                X = l.useCallback(() => q("right"), [q]),
                Z = (0, m.I)(J, 200, [J]),
                ee = (0, m.I)(X, 200, [X]),
                et = l.useCallback(() => {
                    let e = Q.current;
                    if (null == e) return !1;
                    for (let t of e.children) if (t.contains(document.activeElement)) return !0;
                    return !1;
                }, []),
                er = l.useCallback(() => {
                    let e = Q.current;
                    if (null != e) {
                        for (let t of (e.setAttribute("tabIndex", "0"), e.children)) t.setAttribute("tabIndex", "-1");
                        z();
                    }
                }, [z]),
                en = l.useCallback(() => {
                    setTimeout(() => {
                        et() || er();
                    }, 10);
                }, [et, er]);
            (l.useLayoutEffect(() => {
                k || et() || er();
            }, [R, k, et, er]),
                l.useEffect(() => {
                    z();
                }, [P, z]));
            let el = { "--custom-edge-fade-width": b(a) };
            return (0, n.jsxs)("div", {
                ref: K,
                role: null != T ? "region" : void 0,
                "aria-label": T,
                style: el,
                className: i()(v.kL, x),
                children: [
                    Y &&
                        (0, n.jsxs)("div", {
                            className: v.o1,
                            role: "group",
                            children: [
                                (0, n.jsx)("div", {
                                    className: i()(v.x6, { [v.r9]: !U && E }),
                                    children: (0, n.jsx)(s.K, {
                                        icon: u.ArrowLargeLeftIcon,
                                        size: A,
                                        variant: "overlay-secondary",
                                        onClick: Z,
                                        disabled: !U,
                                        "aria-label": g.intl.string(g.t.FQx1Ru),
                                        "aria-hidden": !U && E,
                                        "aria-controls": C,
                                    }),
                                }),
                                (0, n.jsx)("div", {
                                    className: i()(v.x6, { [v.r9]: !B && E }),
                                    children: (0, n.jsx)(s.K, {
                                        icon: o.ArrowLargeRightIcon,
                                        size: A,
                                        variant: "overlay-secondary",
                                        onClick: ee,
                                        disabled: !B,
                                        "aria-label": g.intl.string(g.t.H4hwjn),
                                        "aria-hidden": !B && E,
                                        "aria-controls": C,
                                    }),
                                }),
                            ],
                        }),
                    k
                        ? (0, n.jsx)(d.B, {
                              direction: "horizontal",
                              gap: r,
                              id: C,
                              "aria-label": T,
                              ref: Q,
                              className: i()(v.Y_, { [v.jL]: U, [v.w6]: B, [v.XG]: U && B, [v.DY]: P }),
                              ...S,
                              tabIndex: -1,
                              onScroll: (e) => {
                                  M.current || ((I.current = e.target.scrollLeft), V());
                              },
                              children: (0, n.jsx)("div", { ...j, className: v.lJ, style: { gap: b(r) }, children: t }),
                          })
                        : (0, n.jsx)(d.B, {
                              direction: "horizontal",
                              gap: r,
                              id: C,
                              "aria-label": T,
                              ref: Q,
                              className: i()(v.Y_, { [v.jL]: U, [v.w6]: B, [v.XG]: U && B, [v.DY]: P }),
                              tabIndex: 0,
                              onFocus: (e) => {
                                  let t = Q.current;
                                  if (null != t) {
                                      if (
                                          (e.preventDefault(),
                                          (null == O.current || O.current >= t.childElementCount) && W(),
                                          -1 !== t.tabIndex)
                                      ) {
                                          let e = w.current,
                                              r = (null != e && e < t.childElementCount ? e : null) ?? 0,
                                              n = t.children[r];
                                          null != n &&
                                              (n.focus(), n.setAttribute("tabIndex", "0"), (O.current = r), z());
                                      }
                                      t.setAttribute("tabIndex", "-1");
                                  }
                              },
                              onBlur: (e) => {
                                  (e.preventDefault(), en());
                              },
                              onKeyDown: (e) => {
                                  let t = Q.current;
                                  if (null == t) return;
                                  let r = t.children,
                                      n = O.current ?? 0,
                                      l = r[n];
                                  null != l && l.setAttribute("tabIndex", "-1");
                                  let a = ["ArrowLeft"],
                                      i = ["ArrowRight"];
                                  if ([...a, ...i].includes(e.key))
                                      if (
                                          (e.preventDefault(),
                                          a.includes(e.key) && (n = Math.max(0, n - 1)),
                                          i.includes(e.key) && (n = Math.min(t.childElementCount - 1, n + 1)),
                                          null != (l = r[n]))
                                      ) {
                                          (l.setAttribute("tabIndex", "0"),
                                              t.setAttribute("tabIndex", "-1"),
                                              l.focus({ preventScroll: !0 }));
                                          let e = l.offsetLeft - t.clientWidth / 2 + l.offsetWidth / 2,
                                              r = Math.max(0, Math.min(t.scrollWidth - t.clientWidth, e));
                                          ((I.current = r),
                                              r !== t.scrollLeft &&
                                                  ((M.current = !0),
                                                  (N.current = !0),
                                                  t.addEventListener(
                                                      "scrollend",
                                                      () => {
                                                          ((M.current = !1), (N.current = !1));
                                                      },
                                                      { once: !0 },
                                                  ),
                                                  t.scrollTo({ left: r, behavior: F ? "auto" : "smooth" })),
                                              (O.current = n),
                                              (w.current = n),
                                              z());
                                      } else (t.setAttribute("tabIndex", "0"), W());
                              },
                              onScroll: (e) => {
                                  M.current || ((I.current = e.target.scrollLeft), V());
                              },
                              children: R,
                          }),
                ],
            });
        },
    },
);
