var l = n(477900);
n(582128);
var i = n(503698),
    s = n.n(i),
    r = n(206471),
    o = n(834730),
    a = n(194261),
    c = n(682163),
    u = n(260509),
    d = n(69379);
let m = "body-xs/medium",
    f = r.n.find((e) => e.name === m)?.size ?? 12,
    g = Object.values(c.DN).sort((e, t) => c.iu[e] - c.iu[t]);
n.d(
    t,
    {},
    {
        A: function (e) {
            let t,
                n,
                {
                    className: i,
                    guild: r,
                    isSelected: h = !0,
                    shouldAnimate: E = !0,
                    isLocked: p = !1,
                    size: I = 40,
                } = e,
                A = (0, u.Iv)(r, I, E && h),
                y = (0, u.Rb)(r);
            return (0, l.jsxs)("div", {
                className: s()(d.Vs, i),
                children: [
                    (0, l.jsx)("div", {
                        className: d.Kk,
                        children:
                            null == A
                                ? (0, l.jsx)(o.E, {
                                      variant: m,
                                      color: "text-default",
                                      className: d.Hj,
                                      style: {
                                          "--custom-guild-acronym-scale":
                                              ((t = g.filter((e) => c.iu[e] <= I).pop() ?? c.DN.SMOL),
                                              Math.min(1, ((n = c.s[t])[y.length] ?? n[n.length - 1]) / f)),
                                      },
                                      children: y,
                                  })
                                : (0, l.jsx)("img", { alt: r.name, src: A, className: d.Sl }),
                    }),
                    p
                        ? (0, l.jsx)("div", {
                              className: d.NE,
                              children: (0, l.jsx)(a.LockIcon, {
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
