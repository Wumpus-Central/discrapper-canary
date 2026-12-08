var i = n(477900);
n(582128);
var l = n(503698),
    s = n.n(l),
    r = n(194261),
    o = n(573435),
    a = n(260509),
    c = n(82477);
n.d(
    t,
    {},
    {
        A: function (e) {
            let {
                    className: t,
                    guild: n,
                    isSelected: l = !0,
                    width: u = 32,
                    height: d = 32,
                    shouldAnimate: m = !0,
                    isLocked: f = !1,
                } = e,
                h = (0, a.Iv)(n, 32, m && l);
            return (0, i.jsxs)("div", {
                children: [
                    (0, i.jsx)(o.Ay, {
                        className: s()(c.dK, t),
                        mask: o.hW.SQUIRCLE,
                        width: u,
                        height: d,
                        children:
                            null == h
                                ? (0, i.jsx)("div", {
                                      className: s()(c.$f, c.Gc),
                                      children: (0, i.jsx)("div", { className: c.Hj, children: (0, a.Rb)(n) }),
                                  })
                                : (0, i.jsx)("img", { alt: n.name, src: h, className: c.$f }),
                    }),
                    f
                        ? (0, i.jsx)("div", {
                              className: c.bg,
                              children: (0, i.jsx)(r.LockIcon, {
                                  size: "custom",
                                  color: "currentColor",
                                  width: 10,
                                  height: 10,
                                  className: c.YL,
                              }),
                          })
                        : null,
                ],
            });
        },
    },
);
