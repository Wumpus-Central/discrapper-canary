var t = l(477900),
    u = l(582128),
    i = l(503698),
    s = l.n(i),
    r = l(535185),
    a = l(834730),
    d = l(832706);
let c = d.nM;
l.d(
    n,
    {},
    {
        b: function (e) {
            let { children: n, variant: l, className: i } = e,
                c = u.useRef(null),
                g = u.useRef(null),
                [o, h] = u.useState(null),
                p = u.useCallback(() => {
                    let e = c.current,
                        n = g.current;
                    if (null == e || null == n) return;
                    let l = n.getBoundingClientRect().width;
                    h(l > e.clientWidth ? l + 32 : null);
                }, []);
            (0, r.g)(c, p, [n]);
            let f = null != o;
            return (0, t.jsx)("div", {
                ref: c,
                className: s()(d.kL, i),
                "data-overflowing": f,
                children: (0, t.jsxs)("div", {
                    className: d.u4,
                    style: f
                        ? {
                              gap: 32,
                              "--custom-suggestion-marquee-distance": `${o}px`,
                              "--custom-suggestion-marquee-duration": `${o / 40}s`,
                          }
                        : void 0,
                    children: [
                        (0, t.jsx)(a.E, {
                            ref: g,
                            tag: "span",
                            variant: l,
                            color: "none",
                            className: d.Qq,
                            children: n,
                        }),
                        f &&
                            (0, t.jsx)(a.E, {
                                tag: "span",
                                variant: l,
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
