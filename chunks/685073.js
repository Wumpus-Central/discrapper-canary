var i = n(855986),
    r = n(229527),
    a = n(696451),
    s = n(71393),
    l = n(287809),
    o = n(743981),
    d = n(652215);
function c(e) {
    return null != e && e.identityEnabled ? { guildId: e.identityGuildId, tag: e.tag, badge: e.badge } : {};
}
n.d(
    t,
    {},
    {
        Rg: function (e) {
            return e.features.has(d.GuildFeatures.GUILD_TAGS);
        },
        Wb: function (e, t, n) {
            let s = (0, i.bG)([l.default], () => l.default.getUser(e), [e]),
                o = (0, i.bG)(
                    [a.Ay],
                    () => {
                        if (null == t || null == e) return null;
                        let n = a.Ay.getMember(t, e);
                        return (0, r.TR)(n);
                    },
                    [t, e],
                ),
                { tag: d, guildId: u } = c(void 0 !== n ? n : s?.primaryGuild);
            return null != u && null != d && !o;
        },
        Zo: c,
        gC: function (e, t) {
            let n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : o.Sl.SIZE_12;
            if (null == t) return;
            let { CDN_HOST: i } = window.GLOBAL_ENV;
            if (null == i) return;
            let r = o.lv[n];
            return `https://${i}/clan-badges/${e}/${t}.png?size=${r}`;
        },
        gS: function (e) {
            let t = (0, i.bG)([s.A], () => s.A.getGuild(e), [e]);
            return null == e
                ? e
                : null == t
                  ? t
                  : {
                        identityGuildId: t.id,
                        identityEnabled: !0,
                        tag: t.profile?.tag ?? void 0,
                        badge: t.profile?.badge ?? void 0,
                    };
        },
        q0: function (e) {
            return e?.profile?.tag != null;
        },
    },
);
