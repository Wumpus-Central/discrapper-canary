var i = n(582128),
    r = n(164636),
    l = n(71393),
    o = n(121681),
    a = n(770335),
    s = n(624793),
    u = n(652215);
n.d(
    e,
    {},
    {
        y: function (t) {
            let { emojiId: e, refreshPositionKey: n, skipKnownGuildEmojiFetch: d = !1 } = t,
                { joinedEmojiSourceGuildRecord: c, emoji: p } = (0, r.cf)([o.Ay, l.A], () => {
                    var t, n;
                    let i;
                    return (
                        (t = o.Ay),
                        (n = l.A),
                        (i = null != e ? t.getCustomEmojiById(e) : null),
                        i?.type === a.i.GUILD
                            ? { emoji: i, joinedEmojiSourceGuildRecord: n.getGuild(i?.guildId) }
                            : { emoji: null, joinedEmojiSourceGuildRecord: null }
                    );
                }),
                E = null != c,
                A = null != c && c.features.has(u.GuildFeatures.DISCOVERABLE),
                m = null != e && !(d && null != p) && (!E || A),
                [f, I] = i.useState(m),
                [_, P] = i.useState(null),
                U = null != c ? s.GO.createFromGuildRecord(c) : null,
                [T, g] = i.useState(U),
                [j, L] = i.useState(null),
                [S, y] = i.useState(null),
                O = i.useRef(n);
            return (
                i.useEffect(() => {
                    O.current = n;
                }),
                i.useEffect(() => {
                    (O.current?.(), m)
                        ? (async function () {
                              let t = null != e ? await (0, s.g_)(e) : null;
                              if (null != t)
                                  switch ((P(t.type), t.type)) {
                                      case s.rV.APPLICATION:
                                          L(t.application);
                                          break;
                                      case s.rV.GUILD:
                                          g(t.guild);
                                          break;
                                      case s.rV.PACK:
                                          y(t.pack);
                                  }
                              (I(!1), O.current?.());
                          })()
                        : O.current?.();
                }, [e, m]),
                {
                    expressionSourceGuild: T,
                    expressionSourceApplication: j,
                    expressionSourcePack: S,
                    sourceType: _,
                    joinedEmojiSourceGuildRecord: c,
                    hasJoinedEmojiSourceGuild: E,
                    emoji: p,
                    isFetching: f,
                }
            );
        },
    },
);
