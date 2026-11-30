var t = l(855986),
    u = l(705912),
    i = l(386649);
(l(163839),
    l.d(
        n,
        {},
        {
            H: function (e, n) {
                let { source: l, windowSize: s = 3 } = n,
                    r = (0, u.fu)(e?.guildId, l);
                return {
                    suggestedSearches: (0, t.yK)([i.A], () => (null != e && r ? i.A.getNextSuggestions(e, s) : i.v), [
                        e,
                        r,
                        s,
                    ]),
                    isLoadingSuggestedSearches: (0, t.bG)(
                        [i.A],
                        () => null != e && !!r && i.A.isLoadingSuggestedSearches(e),
                        [e, r],
                    ),
                };
            },
        },
    ));
