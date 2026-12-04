var i = l(582128),
    s = l(855986),
    a = l(326084),
    n = l(851746);
l.d(
    t,
    {},
    {
        p: function (e) {
            let t = (0, s.bG)([n.A], () => null != e && n.A.getEligibleUsers().has(e), [e]),
                l = (0, s.bG)([n.A], () => null != e && n.A.hasFetchedUserEligibility(e), [e]);
            return (
                i.useEffect(() => {
                    if (null != e && !l) {
                        let t = n.A.getSentUserIds();
                        n.A.isFetchingUserEligibility(e) || t.includes(e) || (0, a.dy)([e]);
                    }
                }, [e, l]),
                t
            );
        },
    },
);
