var i = n(582128),
    l = n(164636),
    r = n(71393),
    a = n(121681),
    s = n(770335),
    o = n(624793),
    u = n(652215);
n.d(
    t,
    {},
    {
        y: function (e) {
            let { emojiId: t, refreshPositionKey: n, skipKnownGuildEmojiFetch: d = !1 } = e,
                { joinedEmojiSourceGuildRecord: c, emoji: m } = (0, l.cf)([a.Ay, r.A], () => {
                    var e, n;
                    let i;
                    return (
                        (e = a.Ay),
                        (n = r.A),
                        (i = null != t ? e.getCustomEmojiById(t) : null),
                        i?.type === s.i.GUILD
                            ? { emoji: i, joinedEmojiSourceGuildRecord: n.getGuild(i?.guildId) }
                            : { emoji: null, joinedEmojiSourceGuildRecord: null }
                    );
                }),
                f = null != c,
                h = null != c && c.features.has(u.GuildFeatures.DISCOVERABLE),
                p = null != t && !(d && null != m) && (!f || h),
                [A, g] = i.useState(p),
                [E, v] = i.useState(null),
                j = null != c ? o.GO.createFromGuildRecord(c) : null,
                [x, _] = i.useState(j),
                [I, b] = i.useState(null),
                [y, T] = i.useState(null),
                S = i.useRef(n);
            return (
                i.useEffect(() => {
                    S.current = n;
                }),
                i.useEffect(() => {
                    (S.current?.(), p)
                        ? (async function () {
                              let e = null != t ? await (0, o.g_)(t) : null;
                              if (null != e)
                                  switch ((v(e.type), e.type)) {
                                      case o.rV.APPLICATION:
                                          b(e.application);
                                          break;
                                      case o.rV.GUILD:
                                          _(e.guild);
                                          break;
                                      case o.rV.PACK:
                                          T(e.pack);
                                  }
                              (g(!1), S.current?.());
                          })()
                        : S.current?.();
                }, [t, p]),
                {
                    expressionSourceGuild: x,
                    expressionSourceApplication: I,
                    expressionSourcePack: y,
                    sourceType: E,
                    joinedEmojiSourceGuildRecord: c,
                    hasJoinedEmojiSourceGuild: f,
                    emoji: m,
                    isFetching: A,
                }
            );
        },
    },
);
