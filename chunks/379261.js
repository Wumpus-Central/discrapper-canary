var i = n(477900),
    r = n(582128),
    a = n(503698),
    s = n.n(a),
    l = n(535185),
    o = n(834730),
    d = n(869431);
n.d(
    t,
    {},
    {
        r: function (e) {
            let { children: t, className: n, style: a, variant: u = "body-sm/medium" } = e,
                c = r.useRef(null),
                _ = r.useRef(null),
                [E, f] = r.useState(null),
                A = r.useCallback(() => {
                    let e = c.current,
                        t = _.current;
                    if (null == e || null == t) return;
                    let n = t.scrollWidth - e.clientWidth;
                    f(n > 0 ? n : null);
                }, []);
            return (
                (0, l.g)(c, A, [t]),
                (0, i.jsx)("div", {
                    ref: c,
                    className: s()(d.kL, n),
                    "data-marquee-overflow": null != E,
                    style: a,
                    children: (0, i.jsx)(o.E, {
                        variant: u,
                        color: "none",
                        tag: "span",
                        ref: _,
                        className: d.Qq,
                        style:
                            null != E
                                ? { "--custom-marquee-overflow": `${E}px`, "--custom-marquee-duration": `${E / 60}s` }
                                : void 0,
                        children: t,
                    }),
                })
            );
        },
    },
);
