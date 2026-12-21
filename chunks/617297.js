var i = n(233470),
    r = n(734057),
    a = n(576705),
    s = n(143454),
    l = n(700224),
    o = n(652215);
n.d(
    t,
    {},
    {
        A: async function (e) {
            let { preferredChannelId: t, fallback: n = !0 } =
                    arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                d = null != t ? r.A.getChannel(t) : null;
            if (null != d && d.type === o.rbe.GUILD_APP && d.application_id === e && a.A.can(o.xBc.VIEW_CHANNEL, d))
                return { guildId: d.guild_id, channelId: d.id };
            let c = null != t && null == d;
            if (!c && !n) return null;
            (0, s._)(e, l.m, { autoTrackExposure: !1 });
            let u = await (0, i.l5)(e),
                _ = (c ? u.find((e) => e.channel_id === t) : void 0) ?? (n ? u[0] : void 0);
            return null != _ ? { guildId: _.guild_id, channelId: _.channel_id } : null;
        },
    },
);
