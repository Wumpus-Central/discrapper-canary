var i = n(582128),
    l = n(964486),
    r = n(149468),
    a = n(734057),
    s = n(309010),
    o = n(129230),
    u = n(189551),
    d = n(307731),
    c = n(652215);
n.d(
    t,
    {},
    {
        i: (e) => {
            let { emojiId: t, currentGuildId: n, popoutData: m, nonce: f, demoMode: h } = e,
                { current: p } = i.useRef({
                    guild_id: n,
                    emoji_id: t,
                    ...(0, r.dI)(a.A.getChannel(s.Ay.getChannelId(n))),
                });
            return (
                (0, l.Ay)(() => {
                    ((0, u.K)(d.Vl.TrackOpenPopoutUsed),
                        h ||
                            o.default.track(c.HAw.OPEN_POPOUT, {
                                type: m?.analyticsType ?? "Standard Emoji Popout",
                                nonce: f,
                                ...p,
                            }));
                }),
                p
            );
        },
    },
);
