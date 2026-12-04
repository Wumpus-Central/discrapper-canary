var l = n(477900),
    r = n(855986),
    i = n(646514),
    o = n(812993),
    s = n(403581),
    a = n(194261),
    c = n(590180),
    u = n(4227),
    d = n(993408),
    m = n(792996),
    A = n(623672);
n.d(
    t,
    {},
    {
        A: function (e) {
            let { skuId: t, canUsePremiumCollectibles: n, isPurchaseSection: h, isPremiumSection: E } = e,
                f = (0, r.bG)([c.A, u.A], () => {
                    let e = c.A.getProduct(t),
                        n = u.A.getPurchase(t);
                    return null != n ? (0, d.gA)(n) : (0, d.G0)(e);
                });
            return h || (E && n)
                ? null
                : (0, l.jsx)(o.fk, {
                      icon: f
                          ? () =>
                                (0, l.jsx)(s.NitroWheelIcon, {
                                    size: "custom",
                                    color: "currentColor",
                                    width: 14,
                                    height: 14,
                                })
                          : () => (0, l.jsx)(a.LockIcon, { size: "xxs", color: "currentColor" }),
                      color: i.A.colors.ICON_OVERLAY_DARK.css,
                      className: A.b,
                      "aria-label": f ? m.intl.string(m.t.X3Ekj8) : m.intl.string(m.t.Ac5fm1),
                  });
        },
    },
);
