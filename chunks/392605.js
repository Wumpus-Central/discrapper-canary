var l = t(73153),
    a = t(976860),
    i = t(696451),
    r = t(317525),
    s = t(71393),
    o = t(652215),
    c = t(746080);
t.d(
    n,
    {},
    {
        i: function (e, n, t) {
            let d = s.A.getGuild(e);
            if (null != e && null != d)
                switch (n) {
                    case "home":
                    case "guide":
                        u(c.VV.GUILD_HOME);
                        break;
                    case "browse":
                        u(c.VV.CHANNEL_BROWSER);
                        break;
                    case "customize":
                        u(c.VV.CUSTOMIZE_COMMUNITY);
                        break;
                    case "linked-roles":
                        if (null != t) {
                            let n = i.Ay.getSelfMember(e);
                            if (null == n) return;
                            let a = r.A.getRole(e, t);
                            null == a || n.roles.includes(a.id)
                                ? l.h.dispatch({ type: "GUILD_ROLE_CONNECTIONS_MODAL_SHOW", guildId: e })
                                : l.h.dispatch({ type: "GUILD_ROLE_CONNECTIONS_MODAL_SHOW", guildId: e, role: a });
                        } else l.h.dispatch({ type: "GUILD_ROLE_CONNECTIONS_MODAL_SHOW", guildId: e });
                }
            function u(n) {
                null != e && null != d && d.features.has(o.GuildFeatures.COMMUNITY) && (0, a.pX)(o.BVt.CHANNEL(e, n));
            }
        },
    },
);
