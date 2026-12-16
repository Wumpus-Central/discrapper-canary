var t = n(991690),
    r = n(51906),
    o = n(855986),
    i = n(173912),
    u = n(366430),
    a = n(260509),
    s = n(734057),
    d = n(71393),
    c = n(576705),
    p = n(951178),
    v = n(533835),
    m = n(693241);
function f(e, l, n) {
    let r = (0, v.A)(e),
        i = l.id,
        f = "guild" === e.install_scope ? e.guild_id : null,
        g = (0, o.bG)(
            [d.A],
            () => {
                let e = d.A.getGuild(f);
                return null != e && !(0, a.DG)(e);
            },
            [f],
        ),
        A = (0, u.It)(l),
        h = e.supported_surfaces?.includes(p.q7.ACTIVITY) && A.has(t.U.MAIN),
        j = !h && e.supported_surfaces?.includes(p.q7.APP_CHANNEL) && A.has(t.U.APP_CHANNEL),
        x = (0, o.bG)(
            [s.A, c.A],
            () => (j && g && null != f ? ((0, m.A)(f, i, n.channelId)?.channelId ?? null) : null),
            [j, g, f, i, n.channelId],
        );
    return r && g && null != f && e.application_id === i && (h || null != x) ? { guildId: f, channelId: x } : null;
}
n.d(
    l,
    {},
    {
        A: function (e, l, n) {
            let t = f(e, l, n);
            if (null == t) return null;
            let { channelId: o, guildId: u } = t;
            return () => {
                let { launched: e } = (0, i.A)({
                    applicationId: l.id,
                    channel: null == o ? null : { guildId: u, channelId: o },
                    launch: { entry: "share", sourceChannelId: n.channelId ?? void 0, sourceGuildId: n.guildId },
                });
                (0, r.yO)(e);
            };
        },
        C: f,
    },
);
