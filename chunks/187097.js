var i = n(477900),
    r = n(582128),
    l = n(503698),
    a = n.n(l),
    u = n(855986),
    o = n(284460),
    s = n(531913),
    d = n(587895),
    c = n(633075),
    f = n(139730),
    h = n(268925),
    p = n(287809),
    m = n(238490),
    g = n(685364),
    w = n(9039),
    b = n(178630),
    v = n(844474);
function x(e) {
    let { applicationId: t, user: n } = e,
        l = (0, u.bG)([d.A], () => d.A.getApplication(t)),
        a = r.useMemo(() => new c.R({ applicationId: t }), [t]),
        p = (0, s.A)(n.id, t),
        g = p.surfaceConfigs,
        b = (0, m.yZ)(g),
        x = b.hasPopoutCard && null != l;
    return b.hasMainCard || x
        ? (0, i.jsx)("div", {
              className: v.$C,
              children: (0, i.jsxs)("div", {
                  className: v.PV,
                  children: [
                      !p.isLoading && p.hasIdentity ? (0, i.jsx)(w.Sl, {}) : null,
                      b.hasMainCard
                          ? (0, i.jsx)(y, {
                                className: v.a9,
                                children: (0, i.jsx)(h.A, {
                                    user: n,
                                    widget: a,
                                    allowEditing: !1,
                                    disableInteraction: !0,
                                    interactiveLinks: !0,
                                    disableCTAActions: !0,
                                }),
                            })
                          : null,
                      x
                          ? (0, i.jsx)(y, {
                                className: v.ql,
                                children: (0, i.jsx)(f.A, { application: l, rendererProps: p, renderText: o.hO }),
                            })
                          : null,
                  ],
              }),
          })
        : null;
}
function y(e) {
    let { className: t, children: n } = e,
        l = r.useRef(null);
    return (
        (0, g.Ay)(l),
        (0, i.jsx)("div", {
            ref: l,
            className: a()(t, b.Gt, b.kH),
            children: (0, i.jsx)("div", { className: b.hv, children: n }),
        })
    );
}
n.d(
    t,
    {},
    {
        A: function (e) {
            let { applicationId: t } = e,
                n = (0, u.bG)([p.default], () => p.default.getCurrentUser());
            return null == n ? null : (0, i.jsx)(x, { applicationId: t, user: n });
        },
    },
);
