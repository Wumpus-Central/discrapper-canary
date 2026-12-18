let s = [
    "trackedPullRequests",
    "dismissedUrls",
    "earlierChoices",
    "expandedSections",
    "expandedEarlier",
    "historyEvents",
    "historyCursors",
    "deletedMessageIds",
    "entityHistory",
];
r.d(
    t,
    {},
    {
        n: function (e) {
            return Object.fromEntries(
                Object.entries(e)
                    .sort((e, t) => {
                        let [, r] = e,
                            [, s] = t;
                        return s.lastAccessedAt - r.lastAccessedAt;
                    })
                    .flatMap((e, t) => {
                        let [r, n] = e;
                        if (t < 200) return [[r, n]];
                        let a = Object.fromEntries(
                            s.flatMap((e) => {
                                let t = n[e];
                                return null == t || 0 === Object.keys(t).length ? [] : [[e, t]];
                            }),
                        );
                        return 0 === Object.keys(a).length
                            ? []
                            : [
                                  [
                                      r,
                                      {
                                          version: n.version,
                                          threadId: n.threadId,
                                          lastAccessedAt: n.lastAccessedAt,
                                          links: [],
                                          artifactGroups: [],
                                          linkMetadata: {},
                                          groupMetadata: {},
                                          ...a,
                                      },
                                  ],
                              ];
                    }),
            );
        },
    },
);
