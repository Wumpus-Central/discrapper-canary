var l = t(855986),
    u = t(705912),
    s = t(386649);
(t(163839),
    t.d(
        n,
        {},
        {
            H: function (e, n) {
                let { source: t, windowSize: a = 3 } = n,
                    i = (0, u.fu)(e?.guildId, t);
                return {
                    suggestedSearches: (0, l.yK)([s.A], () => (null != e && i ? s.A.getNextSuggestions(e, a) : s.v), [
                        e,
                        i,
                        a,
                    ]),
                    isLoadingSuggestedSearches: (0, l.bG)(
                        [s.A],
                        () => null != e && !!i && s.A.isLoadingSuggestedSearches(e),
                        [e, i],
                    ),
                };
            },
        },
    ));
