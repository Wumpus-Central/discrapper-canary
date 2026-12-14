e.d(n, { A: () => f });
var u = e(477900);
e(582128);
var t = e(43990),
    a = e(991690),
    i = e(51906),
    d = e(855986),
    r = e(173912),
    p = e(366430),
    c = e(260509),
    o = e(734057),
    s = e(71393),
    y = e(576705),
    A = e(951178),
    h = e(533835),
    g = e(693241),
    _ = e(146587);
function f(l) {
    var n, e, f;
    let I,
        b,
        C,
        v,
        G,
        k,
        j,
        P,
        { shared: x, guildId: N, channelId: E = null, size: T, onClose: H } = l,
        U =
            ((n = x.project),
            (e = x.application),
            (f = { guildId: N, channelId: E }),
            (I = (0, h.A)(n)),
            (b = e.id),
            (C = "guild" === n.install_scope ? n.guild_id : null),
            (v = (0, d.bG)(
                [s.A],
                () => {
                    let l = s.A.getGuild(C);
                    return null != l && !(0, c.DG)(l);
                },
                [C],
            )),
            (G = (0, p.It)(e)),
            (j =
                !(k = n.supported_surfaces?.includes(A.q7.ACTIVITY) && G.has(a.U.MAIN)) &&
                n.supported_surfaces?.includes(A.q7.APP_CHANNEL) &&
                G.has(a.U.APP_CHANNEL)),
            (P = (0, d.bG)(
                [o.A, y.A],
                () => (j && v && null != C ? ((0, g.A)(C, b, f.channelId)?.channelId ?? null) : null),
                [j, v, C, b, f.channelId],
            )),
            I && v && null != C && n.application_id === b && (k || null != P)
                ? () => {
                      let { launched: l } = (0, r.A)({
                          applicationId: b,
                          channel: null == P ? null : { guildId: C, channelId: P },
                          launch: { entry: "share", sourceChannelId: f.channelId ?? void 0, sourceGuildId: f.guildId },
                      });
                      (0, i.yO)(l);
                  }
                : null);
    return null == U
        ? null
        : (0, u.jsx)(t.$, {
              variant: "secondary",
              size: T,
              fullWidth: !0,
              text: _.intl.string(_.t["Cia+A8"]),
              onClick: () => {
                  (H?.(), U());
              },
          });
}
