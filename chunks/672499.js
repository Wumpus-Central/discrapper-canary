var t = s(855986),
    l = s(705912),
    u = s(386649);
(s(163839),
    s.d(
        n,
        {},
        {
            H: function (e, n) {
                let { source: s, windowSize: a = 3 } = n,
                    i = (0, l.fu)(e?.guildId, s);
                return {
                    suggestedSearches: (0, t.yK)([u.A], () => (null != e && i ? u.A.getNextSuggestions(e, a) : u.v), [
                        e,
                        i,
                        a,
                    ]),
                    isLoadingSuggestedSearches: (0, t.bG)(
                        [u.A],
                        () => null != e && !!i && u.A.isLoadingSuggestedSearches(e),
                        [e, i],
                    ),
                };
            },
        },
    ));
