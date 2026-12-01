var n = i(477900),
    a = i(582128),
    r = i(503698),
    l = i.n(r),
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
    A = i(178630),
    v = i(844474);
function x(e) {
    let { applicationId: t, user: i } = e,
        r = (0, o.bG)([c.A], () => c.A.getApplication(t)),
        l = a.useMemo(() => new f.R({ applicationId: t }), [t]),
        p = (0, d.A)(i.id, t),
        w = p.surfaceConfigs,
        A = (0, g.yZ)({
            widgetTop: null != w[u.m.WIDGET_TOP],
            widgetBottom: null != w[u.m.WIDGET_BOTTOM],
            miniProfile: null != w[u.m.MINI_PROFILE],
        });
    return A.hasAny
        ? (0, n.jsx)("div", {
              className: v.$C,
              children: (0, n.jsxs)("div", {
                  className: v.PV,
                  children: [
                      A.hasMainCard
                          ? (0, n.jsx)(b, {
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
                      A.hasPopoutCard && null != r
                          ? (0, n.jsx)(b, {
                                className: v.ql,
                                children: (0, n.jsx)(h.A, { application: r, rendererProps: p, renderText: s.hO }),
                            })
                          : null,
                  ],
              }),
          })
        : null;
}
function b(e) {
    let { className: t, children: i } = e,
        r = a.useRef(null);
    return (
        (0, w.Ay)(r),
        (0, n.jsx)("div", {
            ref: r,
            className: l()(t, A.Gt, A.kH),
            children: (0, n.jsx)("div", { className: A.hv, children: i }),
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
