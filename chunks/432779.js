var i = n(582128),
    r = n(855986),
    a = n(451988),
    s = n(287809),
    l = n(241572),
    o = n(927578),
    d = n(682901);
n.d(
    t,
    {},
    {
        A: function (e, t) {
            let n = (0, r.bG)([l.A], () => l.A.getUserDiscountOffer(e)),
                [c, u] = i.useState(n?.hasExpired() === !0 ? e : null),
                _ = null != e && c === e,
                E = (0, r.bG)([s.default], () => (0, o.TW)(s.default.getCurrentUser())),
                A = null != e && d.i_.includes(e);
            return (
                i.useEffect(() => {
                    if (!n?.hasAcknowledged()) return;
                    let e = new a.Ep();
                    return (
                        !(function t() {
                            if (!n?.hasAcknowledged()) return;
                            let i = null != n.expiresAt ? n.expiresAt.getTime() - Date.now() : 0;
                            e?.start(i, () => {
                                !_ && n.hasExpired() ? u(n.discountId) : t();
                            });
                        })(),
                        () => e.stop()
                    );
                }, [_, n]),
                !_ && (!E || t || A) ? n : null
            );
        },
    },
);
