var l = n(855986),
    r = n(46653),
    d = n(851767),
    i = n(61881);
n.d(
    t,
    {},
    {
        A: function (e) {
            let t = (0, l.bG)(
                    [r.default],
                    () => {
                        let t = r.default.getId();
                        return null != e && t === e;
                    },
                    [e],
                ),
                n = (0, l.bG)([i.A], () => i.A.getPendingWidgets()),
                u = (0, l.yK)(
                    [d.A],
                    () => {
                        if (null == e) return [];
                        let t = d.A.getUserProfile(e);
                        return t?.widgets ?? [];
                    },
                    [e],
                );
            return t && null !== n ? n : u;
        },
    },
);
