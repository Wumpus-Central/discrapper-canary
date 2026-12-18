var n = i(477900);
i(582128);
var l = i(855986),
    a = i(477782),
    r = i(914430),
    d = i(832712),
    s = i(145408),
    u = i(543465),
    g = i(477427),
    b = i(812141),
    c = i(47167),
    h = i(652215),
    p = i(355097),
    v = i(146587);
function _() {
    return [
        { value: p.Xx.MINUTES_15, label: v.intl.string(v.t["8ot6gv"]) },
        { value: p.Xx.HOURS_1, label: v.intl.string(v.t.UMWBZr) },
        { value: p.Xx.HOURS_3, label: v.intl.string(v.t.QmYWtu) },
        { value: p.Xx.HOURS_8, label: v.intl.string(v.t.EpAXPC) },
        { value: p.Xx.HOURS_24, label: v.intl.string(v.t["755t4q"]) },
        { value: p.Xx.ALWAYS, label: v.intl.string(v.t.r3LawO) },
    ];
}
i.d(
    e,
    {},
    {
        A: function (t, e) {
            let i = !(arguments.length > 2) || void 0 === arguments[2] || arguments[2],
                [p, o] = (0, l.yK)([u.Ay], () => [
                    u.Ay.isChannelMuted(t.guild_id, t.id),
                    u.Ay.getChannelMuteConfig(t.guild_id, t.id),
                ]),
                O = (0, s.M)(o),
                m = (0, c.Ay)(t, !0);
            function A(e) {
                (e && t.type === h.rbe.GUILD_CATEGORY && (0, r.Gv)(t.id),
                    d.A.updateChannelOverrideSettings({
                        guildId: t.guild_id,
                        channelId: t.id,
                        settings: { muted: e },
                        label: g.G_.muted(e),
                    }));
            }
            let C = v.intl.string(v.t.tbeRRJ),
                f = v.intl.string(v.t.OYefme);
            switch (t.type) {
                case h.rbe.GUILD_CATEGORY:
                    ((C = v.intl.string(v.t.pNMCg2)), (f = v.intl.string(v.t.olaBeG)));
                    break;
                case h.rbe.GROUP_DM:
                    ((C = v.intl.string(v.t.LO3kaK)), (f = v.intl.string(v.t["s5/5fm"])));
                    break;
                case h.rbe.DM:
                    ((C = i ? v.intl.format(v.t.byjuJm, { name: m }) : v.intl.string(v.t.LO3kaK)),
                        (f = i ? v.intl.format(v.t["eC+9rj"], { name: m }) : v.intl.string(v.t["s5/5fm"])));
                    break;
                default:
                    ((C = v.intl.string(v.t.tbeRRJ)), (f = v.intl.string(v.t.OYefme)));
            }
            return p
                ? (0, n.jsx)(a.Dr, { id: "unmute-channel", label: f, subtext: O, action: () => A(!1) })
                : (0, n.jsx)(a.Dr, {
                      id: "mute-channel",
                      label: C,
                      action: () => {
                          A(!0);
                      },
                      children: _().map((i) => {
                          let { value: l, label: s } = i;
                          return (0, n.jsx)(
                              a.Dr,
                              {
                                  id: `${l}`,
                                  label: s,
                                  action: () => {
                                      let i;
                                      return (
                                          t.type === h.rbe.GUILD_CATEGORY && (0, r.Gv)(t.id),
                                          (i = b.p(l)),
                                          void d.A.updateChannelOverrideSettings({
                                              guildId: t.guild_id,
                                              channelId: t.id,
                                              settings: i,
                                              label: g.fd.Muted,
                                              location: e,
                                          })
                                      );
                                  },
                              },
                              l,
                          );
                      }),
                  });
        },
        g: _,
    },
);
