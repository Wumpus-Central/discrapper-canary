var t = n(991690),
    r = n(51906),
    o = n(855986),
    i = n(173912),
    a = n(366430),
    s = n(260509),
    u = n(734057),
    d = n(71393),
    c = n(576705),
    p = n(951178),
    v = n(533835),
    m = n(693241);
function g(e, l, n) {
    let r = (0, v.A)(e),
        i = l.id,
        g = "guild" === e.install_scope ? e.guild_id : null,
        h = (0, o.bG)(
            [d.A],
            () => {
                let e = d.A.getGuild(g);
                return null != e && !(0, s.DG)(e);
            },
            [g],
        ),
        f = (0, a.It)(l),
        A = e.supported_surfaces?.includes(p.q7.ACTIVITY) && f.has(t.U.MAIN),
        x = !A && e.supported_surfaces?.includes(p.q7.APP_CHANNEL) && f.has(t.U.APP_CHANNEL),
        j = (0, o.bG)(
            [u.A, c.A],
            () => (x && h && null != g ? ((0, m.A)(g, i, n.channelId)?.channelId ?? null) : null),
            [x, h, g, i, n.channelId],
        );
    return r && h && null != g && e.application_id === i && (A || null != j) ? { guildId: g, channelId: j } : null;
}
n.d(
    l,
    {},
    {
        A: function (e, l, n) {
            let t = g(e, l, n);
            if (null == t) return null;
            let { channelId: o, guildId: a } = t;
            return () => {
                let { launched: e } = (0, i.A)({
                    applicationId: l.id,
                    channel: null == o ? null : { guildId: a, channelId: o },
                    launch: { entry: "share", sourceChannelId: n.channelId ?? void 0, sourceGuildId: n.guildId },
                });
                (0, r.yO)(e);
            };
        },
        C: g,
    },
);
