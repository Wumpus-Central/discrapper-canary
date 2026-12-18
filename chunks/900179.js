var l = t(477900),
    a = t(582128),
    r = t(503698),
    i = t.n(r),
    s = t(439047),
    o = t.n(s),
    d = t(646514),
    u = t(866665),
    c = t(140735),
    m = t(707554),
    g = t(534514),
    f = t(834730),
    x = t(915089),
    h = t(94343),
    p = t(716804),
    b = t(161185);
let A = Object.fromEntries(Object.keys(d.A.colors).map((e) => [o()(e), e]));
function v(e) {
    let { icon: n, size: t = "xxs", tooltip: a } = e,
        r = (0, l.jsx)(n, { size: t, color: "currentColor", className: b.yK, "aria-hidden": !0 });
    return null == a ? r : (0, l.jsx)(u.m, { text: a, asContainer: !0, children: r });
}
t.d(
    n,
    {},
    {
        A: function (e) {
            let {
                    children: n,
                    heading: t,
                    headingClassName: r,
                    headingVariant: s = "body-xs/semibold",
                    headingColor: o = "text-default",
                    headingIcon: u,
                    hideHeading: y = !1,
                    introText: j,
                    className: N,
                    scrollTargetId: I,
                } = e,
                C = (0, x.GV)(),
                _ = a.useRef(null),
                E = (0, p.g)(),
                S = null != I && E === I;
            (0, h.A)(_, S);
            let R = "function" == typeof u ? { icon: u } : u;
            return (0, l.jsxs)("section", {
                ref: S ? _ : void 0,
                className: i()(b.uW, N),
                "aria-labelledby": C,
                children: [
                    y
                        ? (0, l.jsx)(c.A, { children: (0, l.jsx)(m.H, { id: C, children: t }) })
                        : (0, l.jsxs)("div", {
                              className: b.so,
                              children: [
                                  (0, l.jsxs)("div", {
                                      className: b.wx,
                                      style: { color: d.A.colors[A[o]]?.css },
                                      children: [
                                          (0, l.jsx)(g.D, {
                                              variant: s,
                                              color: "currentColor",
                                              className: r,
                                              id: C,
                                              children: t,
                                          }),
                                          null != R && (0, l.jsx)(v, { ...R }),
                                      ],
                                  }),
                                  null != j && (0, l.jsx)(f.E, { variant: "body-xs/normal", children: j }),
                              ],
                          }),
                    (0, l.jsx)(m.F, { children: n }),
                ],
            });
        },
    },
);
