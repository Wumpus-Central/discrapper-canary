var n = e(582128),
    u = e(435558),
    r = e(819169),
    l = e(855986),
    s = e(812020),
    d = e(711014),
    a = e(851767);
e.d(
    i,
    {},
    {
        A: function (t) {
            let [i, e, o, A, g] = (0, l.yK)([a.A], () => [
                    a.A.getMutualFriendsCount(t.id),
                    a.A.getMutualFriends(t.id),
                    a.A.getMutualGuilds(t.id),
                    a.A.isFetchingProfile(t.id),
                    a.A.isFetchingFriends(t.id),
                ]),
                c = (0, l.bG)([s.A], () => s.A.getUserAffinitiesMap()),
                m = (0, l.bG)([d.Ay], () => d.Ay.getFlattenedGuildIds()),
                h = (0, n.useMemo)(
                    () =>
                        null == e || e.length < 2
                            ? e
                            : (0, u.sortBy)(e, (t) => {
                                  let { user: i } = t;
                                  return -((c.get(i.id)?.communicationProbability ?? -1) * 1);
                              }),
                    [e, c],
                ),
                p = (0, n.useMemo)(() => {
                    if (null == o || o.length < 2) return o;
                    let t = Object.fromEntries(m.map((t, i) => [t, i]));
                    return (0, u.sortBy)(o, (i) => {
                        let { guild: e } = i;
                        return t[e.id] ?? m.length;
                    });
                }, [o, m]),
                f = (0, r.A)(i),
                F = (0, r.A)(h),
                b = (0, r.A)(p);
            return {
                mutualFriendsCount: i ?? f,
                mutualFriends: h ?? F,
                mutualGuilds: p ?? b,
                isFetching: A,
                isFetchingFriends: g,
            };
        },
    },
);
