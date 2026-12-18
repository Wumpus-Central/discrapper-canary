var l = n(477900),
    i = n(582128),
    s = n(503698),
    r = n.n(s),
    o = n(703413);
let a = "data-expression-loading";
n.d(
    t,
    {},
    {
        A: (e) => {
            let { src: t, alt: n, size: s, "aria-label": c, className: u } = e,
                d = i.useRef(null),
                m = i.useRef(!1),
                [f, g] = i.useState(!1),
                h = m.current ? o.S : o.Y,
                E = h === o.Y && !f;
            return (0, l.jsx)("img", {
                className: r()(h, u),
                alt: n,
                src: t,
                ref: d,
                [a]: !!E || void 0,
                "aria-label": c,
                onError: () => g(!0),
                style: { backgroundSize: s, height: s, width: s },
                onLoad: m.current
                    ? void 0
                    : (e) => {
                          (e.currentTarget?.ownerDocument?.defaultView ?? window).requestAnimationFrame(() => {
                              null != d.current &&
                                  ((m.current = !0),
                                  d.current.classList.remove(o.Y),
                                  d.current.classList.add(o.S),
                                  d.current.removeAttribute(a));
                          });
                      },
            });
        },
        J: a,
    },
);
