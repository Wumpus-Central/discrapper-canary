var i = n(477900),
    l = n(582128),
    s = n(503698),
    r = n.n(s),
    a = n(703413);
let o = "data-expression-loading";
n.d(
    t,
    {},
    {
        A: (e) => {
            let { src: t, alt: n, size: s, "aria-label": c, className: u } = e,
                d = l.useRef(null),
                m = l.useRef(!1),
                [f, h] = l.useState(!1),
                g = m.current ? a.S : a.Y,
                E = g === a.Y && !f;
            return (0, i.jsx)("img", {
                className: r()(g, u),
                alt: n,
                src: t,
                ref: d,
                [o]: !!E || void 0,
                "aria-label": c,
                onError: () => h(!0),
                style: { backgroundSize: s, height: s, width: s },
                onLoad: m.current
                    ? void 0
                    : (e) => {
                          (e.currentTarget?.ownerDocument?.defaultView ?? window).requestAnimationFrame(() => {
                              null != d.current &&
                                  ((m.current = !0),
                                  d.current.classList.remove(a.Y),
                                  d.current.classList.add(a.S),
                                  d.current.removeAttribute(o));
                          });
                      },
            });
        },
        J: o,
    },
);
