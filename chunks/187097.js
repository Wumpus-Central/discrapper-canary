var n = i(477900),
    r = i(582128),
    a = i(503698),
    l = i.n(a),
    u = i(598748),
    o = i(855986),
    s = i(284460),
    d = i(531913),
    c = i(587895),
    f = i(633075),
    h = i(139730),
    m = i(591410),
    p = i(287809),
    g = i(238490),
    w = i(685364),
    b = i(178630),
    v = i(844474);
function x(e) {
    let { applicationId: t, user: i } = e,
        a = (0, o.bG)([c.A], () => c.A.getApplication(t)),
        l = r.useMemo(() => new f.R({ applicationId: t }), [t]),
        p = (0, d.A)(i.id, t),
        w = p.surfaceConfigs,
        b = (0, g.yZ)({
            widgetTop: null != w[u.m.WIDGET_TOP],
            widgetBottom: null != w[u.m.WIDGET_BOTTOM],
            miniProfile: null != w[u.m.MINI_PROFILE],
        });
    return b.hasAny
        ? (0, n.jsx)("div", {
              className: v.$C,
              children: (0, n.jsxs)("div", {
                  className: v.PV,
                  children: [
                      b.hasMainCard
                          ? (0, n.jsx)(A, {
                                className: v.a9,
                                children: (0, n.jsx)(m.A, {
                                    user: i,
                                    widget: l,
                                    allowEditing: !1,
                                    disableInteraction: !0,
                                    interactiveLinks: !0,
                                    disableCTAActions: !0,
                                }),
                            })
                          : null,
                      b.hasPopoutCard && null != a
                          ? (0, n.jsx)(A, {
                                className: v.ql,
                                children: (0, n.jsx)(h.A, { application: a, rendererProps: p, renderText: s.hO }),
                            })
                          : null,
                  ],
              }),
          })
        : null;
}
function A(e) {
    let { className: t, children: i } = e,
        a = r.useRef(null);
    return (
        (0, w.Ay)(a),
        (0, n.jsx)("div", {
            ref: a,
            className: l()(t, b.Gt, b.kH),
            children: (0, n.jsx)("div", { className: b.hv, children: i }),
        })
    );
}
i.d(
    t,
    {},
    {
        A: function (e) {
            let { applicationId: t } = e,
                i = (0, o.bG)([p.default], () => p.default.getCurrentUser());
            return null == i ? null : (0, n.jsx)(x, { applicationId: t, user: i });
        },
    },
);
