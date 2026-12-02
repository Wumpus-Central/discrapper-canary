var l = n(477900),
    r = n(582128),
    s = n(503698),
    a = n.n(s),
    o = n(866665),
    i = n(36075),
    u = n(315886);
function c(e) {
    let { color: t, colors: n, className: s, background: o = !0, hoverOverride: c } = e,
        [d, p] = r.useState(!1),
        f = n?.primaryColor ?? t,
        {
            hasGradient: m,
            stops: h,
            gradientId: x,
            animatedGradientId: b,
        } = (0, i.RM)(f, n?.secondaryColor, n?.tertiaryColor);
    return null == f
        ? null
        : (0, l.jsxs)("svg", {
              className: a()(u.JW, s),
              viewBox: "0 0 20 20",
              fill: "none",
              onMouseEnter: () => {
                  p(!0);
              },
              onMouseLeave: () => {
                  p(!1);
              },
              children: [
                  m &&
                      (0, l.jsxs)("defs", {
                          children: [
                              (0, l.jsx)("linearGradient", {
                                  id: x,
                                  x1: "0%",
                                  y1: "0%",
                                  x2: "100%",
                                  y2: "0%",
                                  spreadMethod: "reflect",
                                  children: h,
                              }),
                              (0, l.jsxs)("linearGradient", {
                                  id: b,
                                  x1: "0%",
                                  y1: "0%",
                                  x2: "100%",
                                  y2: "0%",
                                  spreadMethod: "reflect",
                                  children: [
                                      h,
                                      (0, l.jsx)("animate", {
                                          attributeName: "x1",
                                          from: "0%",
                                          to: "200%",
                                          dur: "3s",
                                          repeatCount: "indefinite",
                                      }),
                                      (0, l.jsx)("animate", {
                                          attributeName: "x2",
                                          from: "100%",
                                          to: "300%",
                                          dur: "3s",
                                          repeatCount: "indefinite",
                                      }),
                                  ],
                              }),
                          ],
                      }),
                  o &&
                      (0, l.jsx)("path", {
                          className: u.Tp,
                          d: "M0 4C0 1.79086 1.79086 0 4 0H16C18.2091 0 20 1.79086 20 4V16C20 18.2091 18.2091 20 16 20H4C1.79086 20 0 18.2091 0 16V4Z",
                      }),
                  (0, l.jsx)("circle", { className: u.tH, cx: "10", cy: "10", r: "6" }),
                  (0, l.jsx)("circle", { className: u.NA, cx: "10", cy: "10", r: "6", fill: m ? `url(#${x})` : f }),
                  (0, l.jsx)("circle", {
                      className: u.Om,
                      cx: "10",
                      cy: "10",
                      r: "5",
                      fill: m ? `url(#${c || d ? b : x})` : f,
                  }),
              ],
          });
}
n.d(
    t,
    {},
    {
        R: function (e) {
            let { color: t, colors: n, className: r } = e,
                { gradientStyle: s, gradientClassname: o } = (0, i.v5)({ colorStrings: n, roleStyle: "dot" });
            if (null == t && null == n) return null;
            let c = null != n && null != n.primaryColor && null != n.secondaryColor,
                d = { ...(c ? s : { backgroundColor: t ?? void 0 }) };
            return (0, l.jsx)("span", { className: a()(u.Ni, r, { [o]: c }), style: d });
        },
        W: function (e) {
            let { color: t, colors: n, name: r, tooltip: s = !0 } = e;
            return null == t && null == n
                ? null
                : s
                  ? (0, l.jsx)(o.m, {
                        __unsupportedReactNodeAsText: r,
                        children: (0, l.jsx)("span", { "aria-hidden": !0, children: (0, l.jsx)(c, { ...e }) }),
                    })
                  : (0, l.jsx)(c, { ...e });
        },
    },
);
