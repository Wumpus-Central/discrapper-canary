var i = n(477900),
    s = n(582128),
    l = n(503698),
    r = n.n(l),
    a = n(703413);
let o = "data-expression-loading";
n.d(
    t,
    {},
    {
        A: (e) => {
            let { src: t, alt: n, size: l, "aria-label": c, className: u } = e,
                d = s.useRef(null),
                m = s.useRef(!1),
                [f, g] = s.useState(!1),
                h = m.current ? a.S : a.Y,
                E = h === a.Y && !f;
            return (0, i.jsx)("img", {
                className: r()(h, u),
                alt: n,
                src: t,
                ref: d,
                [o]: !!E || void 0,
                "aria-label": c,
                onError: () => g(!0),
                style: { backgroundSize: l, height: l, width: l },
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
