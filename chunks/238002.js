var i = n(536637),
    r = n.n(i),
    a = n(927813),
    s = n(54546),
    l = n(202512),
    o = n(562815);
n.d(
    t,
    {},
    {
        m: function (e) {
            if (null == e) return null;
            let t = (0, l.br)(e);
            if (!t.ok || t.card.type !== o.rj || "post" !== t.card.layout.type) return null;
            let { layout: n } = e,
                { title: i, body: d } = t.card.layout,
                { message_id: u, guild_icon_url: c, expires_in_seconds: _ } = n,
                E = t.card.actions.find((e) => e.type === s.Y.JOIN_GUILD);
            if (
                "string" != typeof i ||
                "string" != typeof d ||
                "string" != typeof u ||
                !/^\d+$/u.test(u) ||
                `${o.rj}:${u}` !== t.card.id ||
                (null != c && "string" != typeof c) ||
                "number" != typeof _ ||
                !Number.isFinite(_) ||
                _ <= 0 ||
                null == E
            )
                return null;
            let f =
                "string" == typeof n.timestamp && /(?:Z|[+-]00(?::?00)?)$/u.test(n.timestamp)
                    ? r()(n.timestamp, r().ISO_8601, !0)
                    : null;
            return {
                title: i,
                body: d,
                itemId: t.card.id,
                messageId: u,
                guildId: E.value.guild_id,
                iconUrl: c ?? null,
                channelName: "string" == typeof n.channel_name && "" !== n.channel_name.trim() ? n.channel_name : null,
                timestamp: null != f && f.isValid() ? f.valueOf() : null,
                guildVerified: !0 === n.guild_verified,
                guildPartnered: !0 === n.guild_partnered,
                expiresInMs: Math.min(_ * a.A.Millis.SECOND, o.sr),
            };
        },
    },
);
