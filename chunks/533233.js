var i = t(855986),
    l = t(628983),
    s = t(71393),
    r = t(576705),
    a = t(113783),
    o = t(597886),
    c = t(233993),
    u = t(96566),
    d = t(652215);
t.d(
    n,
    {},
    {
        A: function (e) {
            let n = (0, i.bG)([l.A], () => l.A.getStageVideoLimitBoostUpsellDismissed(e.id), [e.id]),
                t = (0, a.uy)(e.id),
                A = (0, a.zy)(e.id, o.ip.AUDIENCE),
                h = (0, u.qT)(e.id),
                m = (0, i.bG)([s.A], () => s.A.getGuild(e.guild_id), [e.guild_id]),
                g = (0, i.bG)([r.A], () => r.A.can(c.QY, e), [e]),
                C = m?.maxStageVideoChannelUsers ?? 0,
                x = null != m && m.features.has(d.GuildFeatures.COMMUNITY);
            return h && !n && g && !(!x && C > 300) && t + A >= C;
        },
    },
);
