var n = t(477900),
    l = t(582128),
    r = t(56121),
    s = t(325158),
    a = t(263577),
    c = t(583846),
    d = t(506326),
    o = t(868065),
    u = t(804779);
let x = [d.Xr],
    m = [r.j.WEEK];
function j(e) {
    return null != e && m.includes(e);
}
let _ =
    221552 == t.j
        ? l.memo(function (e) {
              let { entry: i, channel: t, selected: l } = e,
                  { largeImage: r } = (0, s.nO)({
                      entry: i,
                      showCoverImage: !1,
                      trackingSource: "memberlist_top_game_content_row",
                  }),
                  m = (0, c.TQ)(i);
              return null != m && j(m)
                  ? (0, n.jsxs)(o.Zp, {
                        selected: l,
                        children: [
                            (0, n.jsxs)(o.UA, {
                                children: [
                                    (0, n.jsx)(o.Hp, { entry: i, channelId: t.id, guildId: t.guild_id }),
                                    (0, n.jsx)(o.ZB, { children: i.extra.game_name }),
                                    (0, n.jsx)(d.mG, {
                                        location: d.N5.CARD,
                                        children: x.map((e, t) => (0, n.jsx)(e, { entry: i }, t)),
                                    }),
                                ],
                            }),
                            (0, n.jsx)(a.V, { src: r?.src, size: 48, className: u.xn, alt: r?.alt }),
                        ],
                    })
                  : null;
          })
        : null;
t.d(i, {}, { Ay: _, _E: j, ac: x });
