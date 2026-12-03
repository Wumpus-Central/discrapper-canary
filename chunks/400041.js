var i = n(477900);
n(582128);
var s = n(503698),
    l = n.n(s),
    r = n(834730),
    a = n(194261),
    o = n(260509),
    c = n(69379);
n.d(
    t,
    {},
    {
        A: function (e) {
            let {
                    className: t,
                    guild: n,
                    isSelected: s = !0,
                    shouldAnimate: u = !0,
                    isLocked: d = !1,
                    size: m = 40,
                } = e,
                E = (0, o.Iv)(n, m, u && s);
            return (0, i.jsxs)("div", {
                className: l()(c.Vs, t),
                children: [
                    (0, i.jsx)("div", {
                        className: c.Kk,
                        children:
                            null == E
                                ? (0, i.jsx)(r.E, {
                                      variant: "body-xs/medium",
                                      color: "text-default",
                                      className: c.Hj,
                                      children: (0, o.Rb)(n),
                                  })
                                : (0, i.jsx)("img", { alt: n.name, src: E, className: c.Sl }),
                    }),
                    d
                        ? (0, i.jsx)("div", {
                              className: c.NE,
                              children: (0, i.jsx)(a.LockIcon, {
                                  size: "custom",
                                  color: "currentColor",
                                  width: 10,
                                  height: 10,
                                  className: c.hz,
                              }),
                          })
                        : null,
                ],
            });
        },
    },
);
