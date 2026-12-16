var l = n(582128),
    r = n(855986),
    i = n(994500),
    u = n(287809),
    a = n(922590);
let s = [];
n.d(
    t,
    {},
    {
        q: function (e) {
            let { userId: t } = e,
                n = (0, r.bG)([i.A, u.default], () => i.A.isFriend(t) || u.default.getUser(t)?.isProvisional),
                o = (0, a.f1)(t);
            return l.useMemo(
                () =>
                    n
                        ? s
                        : o.map((e) => {
                              let { applicationId: t } = e;
                              return t;
                          }),
                [o, n],
            );
        },
    },
);
