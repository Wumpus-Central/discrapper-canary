var i = n(582128),
    l = n(855986),
    s = n(287809),
    r = n(513425),
    a = n(503275);
n.d(
    t,
    {},
    {
        y: function (e) {
            let t = e?.id,
                n = e?.owner_user_id,
                o = (0, l.yK)(
                    [r.A],
                    () =>
                        null == t
                            ? []
                            : [
                                  ...new Set(
                                      r.A.getMessages(t)
                                          .flatMap((e) => (null != e.user_id && e.user_id !== n ? [e.user_id] : []))
                                          .reverse(),
                                  ),
                              ],
                    [t, n],
                );
            i.useEffect(() => {
                null != n && ((0, a.Y_)(n), o.forEach(a.Y_));
            }, [n, o]);
            let d = (0, l.bG)([s.default], () => (null == n ? null : s.default.getUser(n)), [n]),
                c = (0, l.yK)([s.default], () => o.map((e) => s.default.getUser(e)).filter((e) => null != e), [o]);
            return i.useMemo(() => ({ creator: d ?? null, collaborators: c }), [d, c]);
        },
    },
);
