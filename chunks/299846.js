var i = n(855986),
    r = n(287809),
    a = n(20805),
    s = n(327098);
n.d(
    t,
    {},
    {
        u: function (e) {
            let t = (0, i.bG)([r.default], () => r.default.getUser(e.author_id)),
                { activity: n, embeddedActivity: l } = (0, s.A)(e);
            if (null == n)
                return {
                    isRich: !1,
                    appName: (0, a.zD)(e) ? e.extra.game_name : void 0,
                    user: t,
                    activity: void 0,
                    embeddedActivity: void 0,
                    state: void 0,
                    details: void 0,
                    party: void 0,
                };
            let o = n.assets?.large_image != null || n.assets?.small_image != null,
                d = n.assets?.large_text != null || n.assets?.small_text != null,
                c = n.name ?? ("game_name" in e.extra ? e.extra.game_name : void 0),
                u = n.details,
                _ = n.state,
                E = n.party;
            return {
                isRich: o || d || null != u || null != _ || null != E,
                user: t,
                activity: n,
                state: _,
                details: u,
                party: E,
                appName: c,
                embeddedActivity: l,
            };
        },
    },
);
