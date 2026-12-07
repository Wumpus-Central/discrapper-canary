var i = n(582128),
    r = n(964486),
    l = n(149468),
    o = n(734057),
    a = n(309010),
    s = n(129230),
    u = n(189551),
    d = n(307731),
    c = n(652215);
n.d(
    e,
    {},
    {
        i: (t) => {
            let { emojiId: e, currentGuildId: n, popoutData: p, nonce: E, demoMode: A } = t,
                { current: m } = i.useRef({
                    guild_id: n,
                    emoji_id: e,
                    ...(0, l.dI)(o.A.getChannel(a.Ay.getChannelId(n))),
                });
            return (
                (0, r.Ay)(() => {
                    ((0, u.K)(d.Vl.TrackOpenPopoutUsed),
                        A ||
                            s.default.track(c.HAw.OPEN_POPOUT, {
                                type: p?.analyticsType ?? "Standard Emoji Popout",
                                nonce: E,
                                ...m,
                            }));
                }),
                m
            );
        },
    },
);
