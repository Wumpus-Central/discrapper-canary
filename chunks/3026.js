var l = n(477900),
    s = n(582128),
    a = n(503698),
    i = n.n(a),
    r = n(664343),
    o = n(113278);
n.d(
    t,
    {},
    {
        A: function (e) {
            let { children: t, "aria-label": n, className: a, position: u, delay: c, lineClamp: d = 1, ...m } = e,
                h = s.useRef(null),
                x = n ?? ("string" == typeof t && t),
                p = {};
            return (
                null != d && d > 1 && (p = { lineClamp: d, WebkitLineClamp: d }),
                (0, l.jsx)(r.ST, {
                    ...m,
                    position: u ?? "top",
                    delay: c ?? 500,
                    text: t,
                    "aria-label": x,
                    children: (n) => {
                        let { onMouseEnter: s, onMouseLeave: r } = n;
                        return (0, l.jsx)("div", {
                            className: i()(a, { [o.j]: 1 === d, [o.E]: d > 1 }),
                            ref: h,
                            "aria-hidden": e["aria-hidden"],
                            onMouseEnter: () => {
                                let { current: e } = h;
                                null == e ||
                                    (d > 1 && e.offsetHeight + 1 >= e.scrollHeight) ||
                                    (1 === d && e.offsetWidth >= e.scrollWidth) ||
                                    s?.();
                            },
                            onMouseLeave: r,
                            style: p,
                            children: t,
                        });
                    },
                })
            );
        },
    },
);
