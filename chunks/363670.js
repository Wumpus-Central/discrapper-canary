var n = t(477900),
    l = t(582128),
    r = t(647092),
    s = t(855986),
    a = t(287809),
    c = t(325158),
    d = t(574520),
    o = t(263577),
    u = t(506326),
    x = t(868065),
    m = t(804779);
let j = [u.R_];
function _(e) {
    let i = (0, s.bG)([d.A], () => d.A.getMatchingActivity(e)),
        t = (0, s.bG)([a.default], () => a.default.getUser(e.author_id)),
        n = e.extra.entries[0];
    if (null == i || null == t || null == n) return {};
    let { media: l } = n,
        c = l.media_type === r.M.PODCAST,
        o = c ? l.parent_title : (i.state ?? l.artists?.[0]?.name ?? l.title),
        u = c ? l.title : (i.details ?? l.title);
    return { activity: i, artist: o, currentEntry: n, isPodcast: c, title: u, user: t };
}
let p =
    221552 == t.j
        ? l.memo(function (e) {
              let { entry: i, channel: t, selected: l, hovered: r } = e,
                  { activity: s, artist: a } = _(i),
                  { largeImage: d } = (0, c.nO)({
                      entry: i,
                      trackingSource: "memberlist_listened_session_content_row",
                  });
              return null == s
                  ? (0, n.jsx)(x.eG, {})
                  : (0, n.jsxs)(x.Zp, {
                        selected: l,
                        children: [
                            (0, n.jsxs)(x.UA, {
                                children: [
                                    (0, n.jsx)(x.Hp, { entry: i, channelId: t.id, guildId: t.guild_id }),
                                    (0, n.jsx)(x.ZB, { children: a.replace(/; /g, ", ") }),
                                    (0, n.jsx)(u.mG, {
                                        location: u.N5.CARD,
                                        children: j.map((e, t) => (0, n.jsx)(e, { entry: i, hovered: r }, t)),
                                    }),
                                ],
                            }),
                            (0, n.jsx)(o.V, { src: d?.src, size: 48, className: m.xn }),
                        ],
                    });
          })
        : null;
t.d(i, {}, { Ay: p, hh: j, u7: _ });
