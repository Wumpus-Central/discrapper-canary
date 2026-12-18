var t = s(477900),
    l = s(582128),
    u = s(503698),
    a = s.n(u),
    i = s(535185),
    r = s(834730),
    c = s(832706);
let d = c.nM;
s.d(
    n,
    {},
    {
        b: function (e) {
            let { children: n, variant: s, className: u } = e,
                d = l.useRef(null),
                g = l.useRef(null),
                [o, h] = l.useState(null),
                p = l.useCallback(() => {
                    let e = d.current,
                        n = g.current;
                    if (null == e || null == n) return;
                    let s = n.getBoundingClientRect().width;
                    h(s > e.clientWidth ? s + 32 : null);
                }, []);
            (0, i.g)(d, p, [n]);
            let f = null != o;
            return (0, t.jsx)("div", {
                ref: d,
                className: a()(c.kL, u),
                "data-overflowing": f,
                children: (0, t.jsxs)("div", {
                    className: c.u4,
                    style: f
                        ? {
                              gap: 32,
                              "--custom-suggestion-marquee-distance": `${o}px`,
                              "--custom-suggestion-marquee-duration": `${o / 40}s`,
                          }
                        : void 0,
                    children: [
                        (0, t.jsx)(r.E, {
                            ref: g,
                            tag: "span",
                            variant: s,
                            color: "none",
                            className: c.Qq,
                            children: n,
                        }),
                        f &&
                            (0, t.jsx)(r.E, {
                                tag: "span",
                                variant: s,
                                color: "none",
                                className: c.Qq,
                                "aria-hidden": !0,
                                children: n,
                            }),
                    ],
                }),
            });
        },
        u: d,
    },
);
