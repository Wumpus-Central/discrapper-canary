var n = r(477900),
    l = r(939249),
    a = r(976860),
    i = r(364801),
    c = r(197498),
    s = r(498381),
    u = r(891167),
    o = r(948111);
r.d(
    t,
    {},
    {
        A: function (e) {
            let { backgroundImage: t, logoSrc: r, supplementalImage: d, href: h, ctaText: m } = e,
                f = null != h,
                p = (0, n.jsx)("div", {
                    className: o.rf,
                    children: (0, n.jsxs)("div", {
                        className: o.kb,
                        children: [
                            (0, n.jsx)("div", {}),
                            null != r && (0, n.jsx)("div", { className: o.wm, children: (0, n.jsx)(u.A, { src: r }) }),
                            null != m && (0, n.jsx)(s.aF, { ctaText: m, variant: "overlay-primary", href: h }),
                        ],
                    }),
                });
            return (0, n.jsxs)(l.D, {
                className: o.rJ,
                onClick: f
                    ? (e) => {
                          (e.preventDefault(), (0, a.pX)(h));
                      }
                    : void 0,
                children: [
                    (0, n.jsx)(c.A, {
                        overflowable: !0,
                        children:
                            null != t
                                ? (0, n.jsx)(i.A, {
                                      backgroundImage: t,
                                      backgroundPosition: "left",
                                      padding: 24,
                                      children: p,
                                  })
                                : (0, n.jsx)("div", { className: o._$, children: p }),
                    }),
                    null != d && (0, n.jsx)("div", { className: o.hP, children: (0, n.jsx)(u.A, { src: d }) }),
                ],
            });
        },
    },
);
