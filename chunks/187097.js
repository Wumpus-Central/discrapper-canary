var i = n(477900),
    r = n(582128),
    l = n(503698),
    a = n.n(l),
    u = n(598748),
    o = n(855986),
    s = n(284460),
    d = n(531913),
    c = n(587895),
    f = n(633075),
    h = n(139730),
    m = n(591410),
    p = n(287809),
    g = n(238490),
    w = n(685364),
    b = n(9039),
    v = n(178630),
    x = n(844474);
function y(e) {
    let { applicationId: t, user: n } = e,
        l = (0, o.bG)([c.A], () => c.A.getApplication(t)),
        a = r.useMemo(() => new f.R({ applicationId: t }), [t]),
        p = (0, d.A)(n.id, t),
        w = p.surfaceConfigs,
        v = (0, g.yZ)({
            widgetTop: null != w[u.m.WIDGET_TOP],
            widgetBottom: null != w[u.m.WIDGET_BOTTOM],
            miniProfile: null != w[u.m.MINI_PROFILE],
        }),
        y = v.hasPopoutCard && null != l;
    return v.hasMainCard || y
        ? (0, i.jsx)("div", {
              className: x.$C,
              children: (0, i.jsxs)("div", {
                  className: x.PV,
                  children: [
                      !p.isLoading && p.hasIdentity ? (0, i.jsx)(b.Sl, {}) : null,
                      v.hasMainCard
                          ? (0, i.jsx)(A, {
                                className: x.a9,
                                children: (0, i.jsx)(m.A, {
                                    user: n,
                                    widget: a,
                                    allowEditing: !1,
                                    disableInteraction: !0,
                                    interactiveLinks: !0,
                                    disableCTAActions: !0,
                                }),
                            })
                          : null,
                      y
                          ? (0, i.jsx)(A, {
                                className: x.ql,
                                children: (0, i.jsx)(h.A, { application: l, rendererProps: p, renderText: s.hO }),
                            })
                          : null,
                  ],
              }),
          })
        : null;
}
function A(e) {
    let { className: t, children: n } = e,
        l = r.useRef(null);
    return (
        (0, w.Ay)(l),
        (0, i.jsx)("div", {
            ref: l,
            className: a()(t, v.Gt, v.kH),
            children: (0, i.jsx)("div", { className: v.hv, children: n }),
        })
    );
}
n.d(
    t,
    {},
    {
        A: function (e) {
            let { applicationId: t } = e,
                n = (0, o.bG)([p.default], () => p.default.getCurrentUser());
            return null == n ? null : (0, i.jsx)(y, { applicationId: t, user: n });
        },
    },
);
