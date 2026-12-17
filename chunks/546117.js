var i = n(477900),
    l = n(582128),
    s = n(503698),
    r = n.n(s),
    o = n(939249),
    a = n(834730),
    c = n(847374),
    u = n(650583),
    d = n(628095);
let m = "data-expression-section-heading",
    f = l.memo(function (e) {
        let {
                children: t,
                collapsedPreview: n,
                isPreviewShown: s,
                accessory: f,
                badge: h,
                trailing: g,
                className: E,
                style: p,
                icon: I,
                isCollapsed: A,
                onClick: y,
                "aria-label": x,
            } = e,
            [C, _] = l.useState(null),
            { isPinned: j, isReady: S } = (function (e) {
                let [t, n] = l.useState(!1),
                    [i, s] = l.useState(!1);
                return (
                    l.useLayoutEffect(() => {
                        let t,
                            i = e?.parentElement,
                            l =
                                null != e
                                    ? (function (e) {
                                          for (let t = e.parentElement; null != t; t = t.parentElement) {
                                              let { overflowY: e } = getComputedStyle(t);
                                              if ("auto" === e || "scroll" === e) return t;
                                          }
                                          return null;
                                      })(e)
                                    : null;
                        if (null == e || null == i || null == l) return;
                        let r = null;
                        function o() {
                            ((r = null),
                                null != e &&
                                    null != i &&
                                    n(e.getBoundingClientRect().top - i.getBoundingClientRect().top > 0.5));
                        }
                        function a() {
                            r ??= requestAnimationFrame(o);
                        }
                        o();
                        let c = requestAnimationFrame(() => s(!0));
                        l.addEventListener("scroll", a, { passive: !0 });
                        let u = new ResizeObserver(function () {
                            (a(), clearTimeout(t), (t = setTimeout(a, 300)));
                        });
                        return (
                            u.observe(i),
                            u.observe(l),
                            null != l.firstElementChild && u.observe(l.firstElementChild),
                            () => {
                                (l.removeEventListener("scroll", a),
                                    u.disconnect(),
                                    clearTimeout(t),
                                    cancelAnimationFrame(c),
                                    null != r && cancelAnimationFrame(r));
                            }
                        );
                    }, [e]),
                    { isPinned: t, isReady: i }
                );
            })(C);
        return (0, i.jsxs)("div", {
            ref: _,
            className: r()(d.iE, E),
            style: p,
            [m]: !0,
            "data-expression-section-heading-pinned": !!j || void 0,
            "data-expression-section-heading-pin-ready": !!S || void 0,
            children: [
                (0, i.jsxs)(o.D, {
                    onClick: y,
                    onKeyDown: (e) => {
                        e.key !== u.dh.ESCAPE && e.stopPropagation();
                    },
                    className: r()(d.wx, { [d.bG]: null != A || null != y }),
                    "aria-expanded": null != A ? !A : void 0,
                    "aria-label": x,
                    children: [
                        null != I && (0, i.jsx)("div", { "aria-hidden": !0, className: d.nr, children: I }),
                        (0, i.jsx)(a.E, {
                            tag: "span",
                            variant: "body-sm/semibold",
                            color: "none",
                            lineClamp: 1,
                            className: d.Gp,
                            children: t,
                        }),
                        null != h ? (0, i.jsx)("div", { className: d.b4, children: h }) : null,
                        null != A
                            ? (0, i.jsx)(c.ChevronSmallDownIcon, {
                                  size: "custom",
                                  color: "currentColor",
                                  className: r()(d.Cj, { [d.Tu]: A }),
                                  height: 16,
                                  width: 16,
                              })
                            : null,
                        (s ?? !0 === A) ? n : null,
                        f,
                    ],
                }),
                g,
            ],
        });
    });
n.d(t, {}, { Ay: f, y3: m });
