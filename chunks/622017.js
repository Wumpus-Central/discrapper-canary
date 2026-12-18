var n = i(582128),
    s = i(855986),
    a = i(73153),
    l = i(233317);
i.d(
    t,
    {},
    {
        A: function (e) {
            let { useCachedData: t = !1, fetch: i = !0 } =
                    arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                {
                    premiumGroupMembers: r,
                    isFetchingMembers: c,
                    isUpdatingMembers: o,
                } = (0, s.cf)([l.A], () => ({
                    premiumGroupMembers: l.A.getMembers(),
                    isFetchingMembers: l.A.isFetchingMembers(),
                    isUpdatingMembers: l.A.isUpdatingMembers(),
                }));
            return (
                (0, n.useEffect)(() => {
                    !i ||
                        (t && l.A.hasFetchedMembers()) ||
                        (null != e && a.h.dispatch({ type: "PREMIUM_GROUP_MEMBERS_REQUEST", subscriptionId: e }));
                }, [i, e, t]),
                { premiumGroupMembers: r, isLoading: c || o }
            );
        },
    },
);
