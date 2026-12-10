var e = n(582128),
    u = n(435558),
    r = n(819169),
    l = n(855986),
    s = n(812020),
    d = n(711014),
    a = n(851767);
n.d(
    i,
    {},
    {
        Ay: function (t) {
            let [i, n, o, A, g] = (0, l.yK)([a.A], () => [
                    a.A.getMutualFriendsCount(t.id),
                    a.A.getMutualFriends(t.id),
                    a.A.getMutualGuilds(t.id),
                    a.A.isFetchingProfile(t.id),
                    a.A.isFetchingFriends(t.id),
                ]),
                c = (0, l.bG)([s.A], () => s.A.getUserAffinitiesMap()),
                m = (0, l.bG)([d.Ay], () => d.Ay.getFlattenedGuildIds()),
                h = (0, e.useMemo)(
                    () =>
                        null != n
                            ? n.length < 2
                                ? n
                                : (0, u.sortBy)(n, (t) => {
                                      let { user: i } = t;
                                      return -((c.get(i.id)?.communicationProbability ?? -1) * 1);
                                  })
                            : n,
                    [n, c],
                ),
                f = (0, e.useMemo)(
                    () =>
                        null != o
                            ? (function (t, i) {
                                  if (t.length < 2) return t;
                                  let n = Object.fromEntries(i.map((t, i) => [t, i]));
                                  return (0, u.sortBy)(t, (t) => {
                                      let { guild: e } = t;
                                      return n[e.id] ?? i.length;
                                  });
                              })(o, m)
                            : o,
                    [o, m],
                ),
                p = (0, r.A)(i),
                y = (0, r.A)(h),
                F = (0, r.A)(f);
            return {
                mutualFriendsCount: i ?? p,
                mutualFriends: h ?? y,
                mutualGuilds: f ?? F,
                isFetching: A,
                isFetchingFriends: g,
            };
        },
    },
);
