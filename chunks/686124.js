var l = i(582128),
    s = i(800754),
    a = i.n(s),
    r = i(855986),
    n = i(326084),
    c = i(851746);
function o(e) {
    return "" === e ? [] : e.split(",");
}
i.d(
    t,
    {},
    {
        A: function (e) {
            let t = e.join(","),
                i = (0, r.bG)(
                    [c.A],
                    () =>
                        o(t).some(
                            (e) =>
                                c.A.hasFetchedUserEligibility(e) &&
                                !c.A.isFetchingUserEligibility(e) &&
                                c.A.getEligibleUsers().has(e),
                        ),
                    [t],
                ),
                s = (0, r.bG)([c.A], () => o(t).every((e) => c.A.hasFetchedUserEligibility(e)), [t]);
            return (
                l.useEffect(() => {
                    if (!s) {
                        let e = c.A.getSentUserIds(),
                            i = o(t).filter(
                                (t) =>
                                    !c.A.hasFetchedUserEligibility(t) &&
                                    !c.A.isFetchingUserEligibility(t) &&
                                    !e.includes(t),
                            );
                        for (let e of a()(i, 10)) (0, n.dy)(e);
                    }
                }, [t, s]),
                i
            );
        },
    },
);
