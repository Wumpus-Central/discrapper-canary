var n = i(342442),
    l = i(855986),
    s = i(107563),
    a = i(634110),
    r = i(287809),
    d = i(419731),
    o = i(851767),
    u = i(280272),
    c = i(419341);
let A = { hasNewWishlistItems: !1, newWishlistItemCount: 0, hasNewWidgets: !1, shouldLogWidgetExposure: !1 };
i.d(
    e,
    {},
    {
        A: function (t) {
            let { isItemShown: e } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                i = (0, u.jq)(),
                g = (0, c.A)(t),
                m = (0, l.bG)(
                    [o.A, r.default],
                    () => {
                        if (t.id === r.default.getCurrentUser()?.id) return null;
                        let e = o.A.getFirstWishlistId(t.id);
                        if (null == e) return null;
                        let i = o.A.getWishlistSettings(t.id, e),
                            l = o.A.getProfileReadStateSectionAckedAt(t.id, n.o.WISHLIST);
                        return (0, d.L2)(i, l) ? e : null;
                    },
                    [t],
                );
            return (
                (0, a.fw)({ wishlistId: m, userId: t.id }),
                (0, l.cf)(
                    [o.A, r.default, s.A],
                    () => {
                        if (t.id === r.default.getCurrentUser()?.id) return A;
                        let l = 0,
                            a = o.A.getProfileReadStateSectionAckedAt(t.id, n.o.WISHLIST);
                        if (null != a) {
                            let i = g ? o.A.getFirstWishlistId(t.id) : null;
                            l = (null != i ? (s.A.getWishlist(i)?.items ?? []) : []).filter(
                                (t) => (e?.(t) ?? !0) && (0, d.f3)(t.addedAt, a),
                            ).length;
                        }
                        let u = 0;
                        return (
                            null != i &&
                                (u = (0, d.QR)(
                                    o.A.getWidgets(t.id),
                                    o.A.getProfileReadStateSectionAckedAt(t.id, n.o.WIDGETS),
                                ).length),
                            {
                                hasNewWishlistItems: l > 0,
                                newWishlistItemCount: l,
                                hasNewWidgets: i?.enabled === !0 && u > 0,
                                shouldLogWidgetExposure: u > 0,
                            }
                        );
                    },
                    [t, i, g, e],
                )
            );
        },
    },
);
