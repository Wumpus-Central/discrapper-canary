var i = n(582128),
    r = n(855986),
    a = n(451988),
    s = n(287809),
    l = n(875112),
    o = n(927578),
    d = n(682901),
    u = n(652215);
n.d(
    t,
    {},
    {
        A: function (e, t) {
            let n = (0, r.bG)([l.A], () => l.A.getUserDiscountOffer(e)),
                [c, _] = i.useState(n?.hasExpired() === !0 ? e : null),
                E = null != e && c === e,
                f = (0, r.bG)([s.default], () => (0, o.TW)(s.default.getCurrentUser())),
                A = null != e && d.i_.includes(e);
            return (
                i.useEffect(() => {
                    if (E || !n?.hasAcknowledged()) return;
                    let e = new a.Ep();
                    return (
                        !(function t() {
                            if (!n?.hasAcknowledged()) return;
                            let i = null != n.expiresAt ? n.expiresAt.getTime() - Date.now() : 0;
                            e?.start(Math.min(i, u.mnr), () => {
                                n.hasExpired() ? _(n.discountId) : t();
                            });
                        })(),
                        () => e.stop()
                    );
                }, [E, n]),
                !E && (!f || t || A) ? n : null
            );
        },
    },
);
