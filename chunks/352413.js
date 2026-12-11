var i = n(582128),
    r = n(164636),
    a = n(727170),
    s = n(919395),
    l = n(207803),
    o = n(84540),
    d = n(836602);
n.d(
    t,
    {},
    {
        A: function (e) {
            let { isTryItOut: t, analyticsLocations: n, guildId: c } = e,
                u = (0, a.A)(n),
                {
                    pendingAvatar: _,
                    pendingAvatarDecoration: E,
                    pendingErrors: A,
                } = (0, r.cf)([d.A], () => {
                    let e = d.A.getPendingChanges(c);
                    if (t) {
                        let t = d.A.getTryItOutChanges();
                        return {
                            pendingAvatar: t.tryItOutAvatar,
                            pendingAvatarDecoration: t.tryItOutAvatarDecoration ?? e.pendingAvatarDecoration,
                            pendingErrors: d.A.getErrors(c).avatarDecoration,
                        };
                    }
                    return {
                        pendingAvatar: e.pendingAvatar,
                        pendingAvatarDecoration: e.pendingAvatarDecoration,
                        pendingErrors: d.A.getErrors(c).avatarDecoration,
                    };
                }),
                f = (0, i.useCallback)(
                    (e) => {
                        ((0, o.p)({ guildId: c, avatar: e }), (0, s.WU)(null == e ? "remove" : "set"));
                    },
                    [c],
                ),
                h = (0, i.useCallback)(
                    (e) => {
                        ((0, o.p)({ guildId: c, avatarDecoration: e }), null != e && u(e));
                    },
                    [u, c],
                );
            return {
                pendingAvatar: _,
                pendingAvatarDecoration: E,
                pendingErrors: A,
                setPendingAvatar: t ? l.e$ : f,
                setPendingAvatarDecoration: t ? l.Go : h,
            };
        },
    },
);
