n.d(e, { c: () => I });
var a = n(477900),
    i = n(582128),
    r = n(554146),
    l = n(192308),
    s = n(858899),
    c = n(765178),
    u = n(263775),
    d = n(855986),
    o = n(688810),
    h = n(851767),
    p = n(808247),
    f = n(634110),
    A = n(240248),
    g = n(146587),
    m = n(49999);
function I(t) {
    let { userId: e, skuId: s, nuxGraphic: I, onNuxShow: T, location: v, onAddSuccess: y, onError: E } = t,
        [O, P] = (0, u.kn)([r.M.WISHLIST_NUX_TOOLTIP_AND_MODAL], { bypassAutoDismiss: !0 }),
        w = O === r.M.WISHLIST_NUX_TOOLTIP_AND_MODAL;
    return {
        ...(function (t) {
            let {
                    userId: e,
                    skuId: n,
                    location: a,
                    onAddSuccess: r,
                    onRemoveSuccess: l,
                    onError: s,
                    skipAddAnnouncement: u,
                } = t,
                { analyticsLocations: m } = (0, o.Ay)((0, A.uJ)(a) ? [] : [a]),
                I = (0, d.bG)([h.A], () => h.A.getFirstWishlistId(e)),
                R = (0, f.rJ)(I, n),
                [T, v] = i.useState(null),
                [y, E] = i.useState(!1),
                O = null !== T ? T : R;
            i.useEffect(() => {
                (v(null), E(!1));
            }, [n]);
            let P = i.useCallback(async () => {
                if (!y)
                    if ((E(!0), O && null != I)) {
                        v(!1);
                        try {
                            (await p.A.removeSkuFromWishlist(I, n, m), c.O.announce(g.intl.string(g.t.DSXOiP)), l?.());
                        } catch (t) {
                            s?.(t);
                        } finally {
                            (v(null), E(!1));
                        }
                    } else {
                        v(!0);
                        try {
                            (await p.A.addSkuToWishlist(n, m), u || c.O.announce(g.intl.string(g.t["3T2jbf"])), r?.());
                        } catch (t) {
                            s?.(t);
                        } finally {
                            (v(null), E(!1));
                        }
                    }
            }, [y, O, I, n, m, r, l, s, u]);
            return { isWishlisted: O, isBusy: y, handleToggle: P };
        })({
            userId: e,
            skuId: s,
            location: v,
            onAddSuccess: i.useCallback(() => {
                (w &&
                    null != I &&
                    (T?.(),
                    (0, l.mM)(async () => {
                        let { default: t } = await n.e(864581).then(n.bind(n, 38884));
                        return (e) => (0, a.jsx)(t, { ...e, graphic: I });
                    }),
                    P(m.i.USER_DISMISS)),
                    y?.());
            }, [P, I, T, w, y]),
            onError: E ?? R,
        }),
        isFirstTimeWishlister: w,
    };
}
function R() {
    ((0, s.P0)({ text: g.intl.string(g.t.F8FvUy), variant: "critical" }), c.O.announce(g.intl.string(g.t.F8FvUy)));
}
