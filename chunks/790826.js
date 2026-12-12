var i = n(582128),
    r = n(855986),
    a = n(451988),
    s = n(287809),
    l = n(875112),
    o = n(927578);
n.d(
    t,
    {},
    {
        k: function (e) {
            let t = (0, r.bG)([l.A], () => l.A.getUserTrialOffer(e)),
                [n, d] = i.useState(t?.hasExpired === !0 ? e : null),
                c = null != e && n === e,
                u =
                    !(0, r.bG)([s.default], () => (0, o.TW)(s.default.getCurrentUser())) ||
                    l.A.canFractionalPremiumUserUseOffer();
            return (
                i.useEffect(() => {
                    if (null != t && t.hasAcknowledged) {
                        let e = new a.Ep();
                        return (
                            !(function n() {
                                if (null == t) return;
                                let i = null != t.expiresAt ? t.expiresAt.getTime() - Date.now() : 0;
                                e?.start(i, () => {
                                    !c && t.hasExpired ? d(t.trialId) : n();
                                });
                            })(),
                            () => e.stop()
                        );
                    }
                }, [c, t]),
                !c && u ? t : null
            );
        },
    },
);
