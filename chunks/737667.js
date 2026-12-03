var r = n(582128),
    a = n(855986),
    d = n(682618),
    s = n(257339),
    i = n(988341);
function c(e) {
    return i.IG.has(e);
}
n.d(
    t,
    {},
    {
        Ce: c,
        G5: function (e) {
            let { badgeId: t, enabled: n } = e;
            r.useEffect(() => {
                null != t && n && c(t) && (0, d.PV)(t);
            }, [t, n]);
        },
        Vv: function (e) {
            let { badges: t, enabled: n } = e,
                d = (0, a.bG)([s.A], () => s.A.getSeenBadgeIndicators());
            return {
                badgeIndicatorIds: r.useMemo(
                    () =>
                        n
                            ? new Set(
                                  t
                                      .filter((e) => {
                                          let { badge_id: t } = e;
                                          return c(t) && !d.has(t);
                                      })
                                      .map((e) => {
                                          let { badge_id: t } = e;
                                          return t;
                                      }),
                              )
                            : new Set(),
                    [t, n, d],
                ),
            };
        },
    },
);
