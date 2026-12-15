var r = n(991690),
    s = n(51906),
    i = n(855986),
    t = n(173912),
    a = n(366430),
    o = n(260509),
    u = n(734057),
    d = n(71393),
    c = n(576705),
    p = n(951178),
    A = n(533835),
    v = n(693241);
n.d(
    e,
    {},
    {
        A: function (l, e, n) {
            let m = (0, A.A)(l),
                h = e.id,
                x = "guild" === l.install_scope ? l.guild_id : null,
                I = (0, i.bG)(
                    [d.A],
                    () => {
                        let l = d.A.getGuild(x);
                        return null != l && !(0, o.DG)(l);
                    },
                    [x],
                ),
                f = (0, a.It)(e),
                j = l.supported_surfaces?.includes(p.q7.ACTIVITY) && f.has(r.U.MAIN),
                g = !j && l.supported_surfaces?.includes(p.q7.APP_CHANNEL) && f.has(r.U.APP_CHANNEL),
                N = (0, i.bG)(
                    [u.A, c.A],
                    () => (g && I && null != x ? ((0, v.A)(x, h, n.channelId)?.channelId ?? null) : null),
                    [g, I, x, h, n.channelId],
                );
            return m && I && null != x && l.application_id === h && (j || null != N)
                ? () => {
                      let { launched: l } = (0, t.A)({
                          applicationId: h,
                          channel: null == N ? null : { guildId: x, channelId: N },
                          launch: { entry: "share", sourceChannelId: n.channelId ?? void 0, sourceGuildId: n.guildId },
                      });
                      (0, s.yO)(l);
                  }
                : null;
        },
    },
);
