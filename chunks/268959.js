(n(134528), n(947204));
var r = n(477900);
n(582128);
var i = n(298072),
    s = n(623373),
    l = n(844477),
    a = n(561769),
    u = n(953546),
    o = n(758836);
function c(e) {
    let {
            productRecord: t,
            selectedProduct: n,
            badgeOverride: i,
            className: s,
            prioritizedCurrency: a,
            tabIndex: c,
        } = e,
        d = (0, u.$6)({ productRecord: t, selectedProduct: n, prioritizedCurrency: a, skipGenericPromoBadge: !0 }),
        p =
            null != i
                ? (function (e, t) {
                      switch (e) {
                          case o.Le.DYNAMIC:
                          case o.Le.NEW:
                          case o.Le.ORBS_EXCLUSIVE:
                          case o.Le.NITRO_EXCLUSIVE:
                              return { type: e };
                          case o.Le.LIMITED_TIME:
                              return t.find((t) => t.type === e) ?? { type: e, unpublishedAt: null };
                          default:
                              return t.find((t) => t.type === e) ?? null;
                      }
                  })(i, d)
                : d.at(0);
    return null == p ? null : (0, r.jsx)(l.A, { badge: p, className: s, tabIndex: c });
}
n.d(
    t,
    {},
    {
        A: function (e) {
            let { skuId: t, badgeOverride: n, className: l, prioritizedCurrency: u, tabIndex: o } = e,
                d = (0, a.Vm)(t),
                p = (0, i.Q)(d);
            if (null == d || d.hideBadge) return null;
            let f = (0, s.rb)(d, p);
            return (0, r.jsx)(c, {
                productRecord: d,
                selectedProduct: f,
                badgeOverride: n,
                className: l,
                prioritizedCurrency: u,
                tabIndex: o,
            });
        },
    },
);
