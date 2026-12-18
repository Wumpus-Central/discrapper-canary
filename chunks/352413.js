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
            let { isTryItOut: t, analyticsLocations: n, guildId: u } = e,
                c = (0, a.A)(n),
                {
                    pendingAvatar: _,
                    pendingAvatarDecoration: E,
                    pendingErrors: f,
                } = (0, r.cf)([d.A], () => {
                    let e = d.A.getPendingChanges(u);
                    if (t) {
                        let t = d.A.getTryItOutChanges();
                        return {
                            pendingAvatar: t.tryItOutAvatar,
                            pendingAvatarDecoration: t.tryItOutAvatarDecoration ?? e.pendingAvatarDecoration,
                            pendingErrors: d.A.getErrors(u).avatarDecoration,
                        };
                    }
                    return {
                        pendingAvatar: e.pendingAvatar,
                        pendingAvatarDecoration: e.pendingAvatarDecoration,
                        pendingErrors: d.A.getErrors(u).avatarDecoration,
                    };
                }),
                A = (0, i.useCallback)(
                    (e) => {
                        ((0, o.p)({ guildId: u, avatar: e }), (0, s.WU)(null == e ? "remove" : "set"));
                    },
                    [u],
                ),
                h = (0, i.useCallback)(
                    (e) => {
                        ((0, o.p)({ guildId: u, avatarDecoration: e }), null != e && c(e));
                    },
                    [c, u],
                );
            return {
                pendingAvatar: _,
                pendingAvatarDecoration: E,
                pendingErrors: f,
                setPendingAvatar: t ? l.e$ : A,
                setPendingAvatarDecoration: t ? l.Go : h,
            };
        },
    },
);
