var l = t(477900),
    u = t(582128),
    s = t(503698),
    a = t.n(s),
    i = t(535185),
    r = t(834730),
    d = t(832706);
let c = d.nM;
t.d(
    n,
    {},
    {
        b: function (e) {
            let { children: n, variant: t, className: s } = e,
                c = u.useRef(null),
                g = u.useRef(null),
                [o, h] = u.useState(null),
                p = u.useCallback(() => {
                    let e = c.current,
                        n = g.current;
                    if (null == e || null == n) return;
                    let t = n.getBoundingClientRect().width;
                    h(t > e.clientWidth ? t + 32 : null);
                }, []);
            (0, i.g)(c, p, [n]);
            let v = null != o;
            return (0, l.jsx)("div", {
                ref: c,
                className: a()(d.kL, s),
                "data-overflowing": v,
                children: (0, l.jsxs)("div", {
                    className: d.u4,
                    style: v
                        ? {
                              gap: 32,
                              "--custom-suggestion-marquee-distance": `${o}px`,
                              "--custom-suggestion-marquee-duration": `${o / 40}s`,
                          }
                        : void 0,
                    children: [
                        (0, l.jsx)(r.E, {
                            ref: g,
                            tag: "span",
                            variant: t,
                            color: "none",
                            className: d.Qq,
                            children: n,
                        }),
                        v &&
                            (0, l.jsx)(r.E, {
                                tag: "span",
                                variant: t,
                                color: "none",
                                className: d.Qq,
                                "aria-hidden": !0,
                                children: n,
                            }),
                    ],
                }),
            });
        },
        u: c,
    },
);
