var t = n(582128),
    a = n(855986),
    i = n(287809);
(n(570597), n(427262));
var r = n(513425),
    u = n(503275);
(n(258576),
    n(792996),
    n.d(
        e,
        {},
        {
            yv: function (l) {
                let e = l?.id,
                    n = l?.owner_user_id,
                    s = (0, a.yK)(
                        [r.A],
                        () =>
                            null == e
                                ? []
                                : [
                                      ...new Set(
                                          r.A.getMessages(e)
                                              .flatMap((l) => (null != l.user_id && l.user_id !== n ? [l.user_id] : []))
                                              .reverse(),
                                      ),
                                  ],
                        [e, n],
                    );
                t.useEffect(() => {
                    null != n && ((0, u.Y_)(n), s.forEach(u.Y_));
                }, [n, s]);
                let c = (0, a.bG)([i.default], () => (null == n ? null : i.default.getUser(n)), [n]),
                    o = (0, a.yK)([i.default], () => s.map((l) => i.default.getUser(l)).filter((l) => null != l), [s]);
                return t.useMemo(() => ({ creator: c ?? null, collaborators: o }), [c, o]);
            },
        },
    ));
