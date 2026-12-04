var i = n(477900);
n(582128);
var s = n(503698),
    l = n.n(s),
    r = n(206471),
    a = n(834730),
    o = n(194261),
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
                    className: s,
                    guild: r,
                    isSelected: E = !0,
                    shouldAnimate: h = !0,
                    isLocked: I = !1,
                    size: p = 40,
                } = e,
                A = (0, u.Iv)(r, p, h && E),
                x = (0, u.Rb)(r);
            return (0, i.jsxs)("div", {
                className: l()(d.Vs, s),
                children: [
                    (0, i.jsx)("div", {
                        className: d.Kk,
                        children:
                            null == A
                                ? (0, i.jsx)(a.E, {
                                      variant: m,
                                      color: "text-default",
                                      className: d.Hj,
                                      style: {
                                          "--custom-guild-acronym-scale":
                                              ((t = g.filter((e) => c.iu[e] <= p).pop() ?? c.DN.SMOL),
                                              Math.min(1, ((n = c.s[t])[x.length] ?? n[n.length - 1]) / f)),
                                      },
                                      children: x,
                                  })
                                : (0, i.jsx)("img", { alt: r.name, src: A, className: d.Sl }),
                    }),
                    I
                        ? (0, i.jsx)("div", {
                              className: d.NE,
                              children: (0, i.jsx)(o.LockIcon, {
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
