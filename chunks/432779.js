var i = n(582128),
    r = n(855986),
    a = n(451988),
    s = n(287809),
    l = n(875112),
    o = n(927578),
    d = n(682901),
    c = n(652215);
n.d(
    t,
    {},
    {
        A: function (e, t) {
            let n = (0, r.bG)([l.A], () => l.A.getUserDiscountOffer(e)),
                [u, _] = i.useState(n?.hasExpired() === !0 ? e : null),
                E = null != e && u === e,
                A = (0, r.bG)([s.default], () => (0, o.TW)(s.default.getCurrentUser())),
                f = null != e && d.i_.includes(e);
            return (
                i.useEffect(() => {
                    if (E || !n?.hasAcknowledged()) return;
                    let e = new a.Ep();
                    return (
                        !(function t() {
                            if (!n?.hasAcknowledged()) return;
                            let i = null != n.expiresAt ? n.expiresAt.getTime() - Date.now() : 0;
                            e?.start(Math.min(i, c.mnr), () => {
                                n.hasExpired() ? _(n.discountId) : t();
                            });
                        })(),
                        () => e.stop()
                    );
                }, [E, n]),
                !E && (!A || t || f) ? n : null
            );
        },
    },
);
