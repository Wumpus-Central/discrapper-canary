var s = r(582128),
    a = r(855986),
    n = r(803306),
    c = r(287809),
    f = r(851746);
r.d(
    t,
    {},
    {
        J: function () {
            let e = (0, a.yK)([f.A], () => f.A.getSentUserIds()),
                t = (0, a.yK)([c.default], () => e.map((e) => c.default.getUser(e)).filter((e) => null != e));
            return (
                s.useEffect(() => {
                    e.forEach((e) => {
                        !(async function (e) {
                            try {
                                await (0, n.wz)(e);
                            } catch {}
                        })(e);
                    });
                }, [e]),
                {
                    referralSentUsers: t,
                    hasSentAllReferrals: 3 === e.length,
                    refreshAt: (0, a.bG)([f.A], () => f.A.getRefreshAt()),
                }
            );
        },
    },
);
