var i = n(582128),
    r = n(429913),
    a = n(454908);
n.d(
    t,
    {},
    {
        A: function (e) {
            let { applicationId: t, gameId: n } = e,
                s = (0, r.h)(null == n ? t : void 0),
                l = null == n && null != t && null == s,
                o = i.useMemo(() => (null != n ? n : null == s ? null : s.getCanonicalGameId()), [n, s]),
                { data: d, isLoading: c } = (0, a.I)(o);
            return { gameId: o, gameRecord: d ?? null, isLoading: l || c };
        },
    },
);
