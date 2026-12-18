var n = i(582128),
    s = i(855986),
    a = i(73153),
    l = i(233317);
i.d(
    t,
    {},
    {
        A: function () {
            let { useCachedData: e = !1, fetch: t = !0 } =
                    arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
                { premiumGroupMembership: i, isFetchingMembership: r } = (0, s.cf)([l.A], () => ({
                    premiumGroupMembership: l.A.getMembership(),
                    isFetchingMembership: l.A.isFetchingMembership(),
                }));
            return (
                (0, n.useEffect)(() => {
                    !t ||
                        (e && l.A.hasFetchedMembership()) ||
                        a.h.dispatch({ type: "PREMIUM_GROUP_MEMBERSHIP_REQUEST" });
                }, [t, e]),
                { premiumGroupMembership: i, isLoading: r }
            );
        },
    },
);
