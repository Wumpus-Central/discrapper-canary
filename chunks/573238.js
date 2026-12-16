var n = i(342442),
    l = i(855986),
    s = i(107563),
    a = i(634110),
    r = i(287809),
    d = i(419731),
    o = i(851767),
    u = i(695904),
    c = i(280272),
    g = i(419341);
let A = {
    hasNewWishlistItems: !1,
    newWishlistItemCount: 0,
    shouldLogExposure: !1,
    hasNewWidgets: !1,
    shouldLogWidgetExposure: !1,
};
i.d(
    t,
    {},
    {
        A: function (e) {
            let { isItemShown: t } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                i = (0, u.bq)(),
                f = (0, c.jq)(),
                m = (0, g.A)(e),
                h = (0, l.bG)(
                    [o.A, r.default],
                    () => {
                        if (null == i || e.id === r.default.getCurrentUser()?.id) return null;
                        let t = o.A.getFirstWishlistId(e.id);
                        if (null == t) return null;
                        let l = o.A.getWishlistSettings(e.id, t),
                            s = o.A.getProfileReadStateSectionAckedAt(e.id, n.o.WISHLIST);
                        return (0, d.L2)(l, s) ? t : null;
                    },
                    [e, i],
                );
            return (
                (0, a.fw)({ wishlistId: h, userId: e.id }),
                (0, l.cf)(
                    [o.A, r.default, s.A],
                    () => {
                        if (e.id === r.default.getCurrentUser()?.id) return A;
                        let l = 0,
                            a = o.A.getProfileReadStateSectionAckedAt(e.id, n.o.WISHLIST);
                        if (null != i && null != a) {
                            let i = m ? o.A.getFirstWishlistId(e.id) : null;
                            l = (null != i ? (s.A.getWishlist(i)?.items ?? []) : []).filter(
                                (e) => (t?.(e) ?? !0) && (0, d.f3)(e.addedAt, a),
                            ).length;
                        }
                        let u = 0;
                        return (
                            null != f &&
                                (u = (0, d.QR)(
                                    o.A.getWidgets(e.id),
                                    o.A.getProfileReadStateSectionAckedAt(e.id, n.o.WIDGETS),
                                ).length),
                            {
                                hasNewWishlistItems: i?.enabled === !0 && l > 0,
                                newWishlistItemCount: l,
                                shouldLogExposure: l > 0,
                                hasNewWidgets: f?.enabled === !0 && u > 0,
                                shouldLogWidgetExposure: u > 0,
                            }
                        );
                    },
                    [e, i, f, m, t],
                )
            );
        },
    },
);
