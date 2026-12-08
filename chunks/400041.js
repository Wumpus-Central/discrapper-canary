var i = n(477900);
n(582128);
var l = n(503698),
    s = n.n(l),
    r = n(206471),
    o = n(834730),
    a = n(194261),
    c = n(682163),
    u = n(260509),
    d = n(69379);
let m = "body-xs/medium",
    f = r.n.find((e) => e.name === m)?.size ?? 12,
    h = Object.values(c.DN).sort((e, t) => c.iu[e] - c.iu[t]);
n.d(
    t,
    {},
    {
        A: function (e) {
            let t,
                n,
                {
                    className: l,
                    guild: r,
                    isSelected: g = !0,
                    shouldAnimate: E = !0,
                    isLocked: p = !1,
                    size: I = 40,
                } = e,
                A = (0, u.Iv)(r, I, E && g),
                y = (0, u.Rb)(r);
            return (0, i.jsxs)("div", {
                className: s()(d.Vs, l),
                children: [
                    (0, i.jsx)("div", {
                        className: d.Kk,
                        children:
                            null == A
                                ? (0, i.jsx)(o.E, {
                                      variant: m,
                                      color: "text-default",
                                      className: d.Hj,
                                      style: {
                                          "--custom-guild-acronym-scale":
                                              ((t = h.filter((e) => c.iu[e] <= I).pop() ?? c.DN.SMOL),
                                              Math.min(1, ((n = c.s[t])[y.length] ?? n[n.length - 1]) / f)),
                                      },
                                      children: y,
                                  })
                                : (0, i.jsx)("img", { alt: r.name, src: A, className: d.Sl }),
                    }),
                    p
                        ? (0, i.jsx)("div", {
                              className: d.NE,
                              children: (0, i.jsx)(a.LockIcon, {
                                  size: "custom",
                                  color: "currentColor",
                                  width: 10,
                                  height: 10,
                                  className: d.hz,
                              }),
                          })
                        : null,
                ],
            });
        },
    },
);
