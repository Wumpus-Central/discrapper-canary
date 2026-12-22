(n(323874), n(14289), n(35956));
var i = n(448741),
    r = n(235393),
    a = n(362280),
    s = n(696451),
    l = n(71393),
    o = n(449054),
    d = n(661191),
    u = n(652215),
    c = n(575279);
n.d(
    t,
    {},
    {
        o: async function (e, t, n, _) {
            if (null == t) return;
            if (
                (r.A.trackDiscordLinkClicked({ guildId: e, channelId: t, messageId: n }),
                null != e && !s.Ay.isCurrentUserGuest(e))
            ) {
                let r = l.A.getGuild(e);
                if (r?.joinedAt == null)
                    try {
                        await o.Z2(e, {}, { channelId: t, messageId: n });
                        return;
                    } catch (e) {
                        if (e instanceof i.w) return;
                    }
            }
            let E = new URLSearchParams();
            (null != _ && d.default.isProbablyAValidSnowflake(_) && E.append(c.Nl, _),
                (0, a.Q)(u.BVt.CHANNEL(e, t, n), { search: E.toString() }));
        },
    },
);
