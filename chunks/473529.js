var i = n(164636),
    r = n(961973),
    a = n(164956),
    s = n(648787),
    l = n(734057),
    o = n(71393),
    d = n(701785),
    c = n(374084),
    u = n(707167),
    _ = n(978165),
    E = n(652215),
    f = n(746080);
function A(e, t) {
    let n = e.id,
        i = !(0, c.jJ)(t.getSettings(n)),
        r = t.getEnabled(n);
    return i && e.features.has(E.GuildFeatures.COMMUNITY) && !(e.features.has(E.GuildFeatures.GUILD_ONBOARDING) && !r);
}
n.d(
    t,
    {},
    {
        K: function (e) {
            let t = o.A.getGuild(e),
                n = a.A.isFullServerPreview(e);
            if (null == t || __OVERLAY__ || e === E.ME || (0, s.s8)(e)) return !1;
            if (n) return A(t, d.h);
            let i =
                (0, r.rs)(e) &&
                t.features.has(E.GuildFeatures.GUILD_ONBOARDING) &&
                t.features.has(E.GuildFeatures.GUILD_SERVER_GUIDE);
            return (
                ((t.features.has(E.GuildFeatures.GUILD_ONBOARDING) &&
                    t.features.has(E.GuildFeatures.GUILD_SERVER_GUIDE)) ||
                    i) &&
                t.features.has(E.GuildFeatures.COMMUNITY)
            );
        },
        d: function (e) {
            let t = (0, _.A)(e);
            return (0, i.bG)(
                [l.A, o.A, a.A, d.h],
                () => {
                    if (__OVERLAY__ || e === E.ME || (0, s.s8)(e)) return !1;
                    let n = o.A.getGuild(e);
                    return (
                        !!n?.features.has(E.GuildFeatures.COMMUNITY) &&
                        (a.A.isFullServerPreview(e)
                            ? A(n, d.h)
                            : !!(0, u.A)(n) &&
                              (t ||
                                  (function (e, t) {
                                      let n = t.getMutableGuildChannelsForGuild(e);
                                      for (let e in n) if (n[e].hasFlag(f.lx.IS_GUILD_RESOURCE_CHANNEL)) return !0;
                                      return !1;
                                  })(e, l.A)))
                    );
                },
                [e, t],
            );
        },
    },
);
