var i = n(582128),
    r = n(964486),
    a = n(149468),
    s = n(734057),
    l = n(309010),
    o = n(129230),
    d = n(189551),
    c = n(307731),
    u = n(652215);
n.d(
    t,
    {},
    {
        i: (e) => {
            let { emojiId: t, currentGuildId: n, popoutData: _, nonce: E, demoMode: A } = e,
                { current: f } = i.useRef({
                    guild_id: n,
                    emoji_id: t,
                    ...(0, a.dI)(s.A.getChannel(l.Ay.getChannelId(n))),
                });
            return (
                (0, r.Ay)(() => {
                    ((0, d.K)(c.Vl.TrackOpenPopoutUsed),
                        A ||
                            o.default.track(u.HAw.OPEN_POPOUT, {
                                type: _?.analyticsType ?? "Standard Emoji Popout",
                                nonce: E,
                                ...f,
                            }));
                }),
                f
            );
        },
    },
);
