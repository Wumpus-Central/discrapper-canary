var i = n(477900),
    r = n(582128),
    a = n(503698),
    s = n.n(a),
    l = n(664343),
    o = n(113278);
n.d(
    t,
    {},
    {
        A: function (e) {
            let { children: t, "aria-label": n, className: a, position: d, delay: u, lineClamp: c = 1, ..._ } = e,
                E = r.useRef(null),
                f = n ?? ("string" == typeof t && t),
                A = {};
            return (
                null != c && c > 1 && (A = { lineClamp: c, WebkitLineClamp: c }),
                (0, i.jsx)(l.ST, {
                    ..._,
                    position: d ?? "top",
                    delay: u ?? 500,
                    text: t,
                    "aria-label": f,
                    children: (n) => {
                        let { onMouseEnter: r, onMouseLeave: l } = n;
                        return (0, i.jsx)("div", {
                            className: s()(a, { [o.j]: 1 === c, [o.E]: c > 1 }),
                            ref: E,
                            "aria-hidden": e["aria-hidden"],
                            onMouseEnter: () => {
                                let { current: e } = E;
                                null == e ||
                                    (c > 1 && e.offsetHeight + 1 >= e.scrollHeight) ||
                                    (1 === c && e.offsetWidth >= e.scrollWidth) ||
                                    r?.();
                            },
                            onMouseLeave: l,
                            style: A,
                            children: t,
                        });
                    },
                })
            );
        },
    },
);
