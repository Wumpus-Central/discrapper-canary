var r = n(47167),
    o = n(734057),
    a = n(596344),
    i = n(994500),
    l = n(287809),
    s = n(385703),
    _ = n(485389),
    c = n(298178),
    d = n(560307),
    p = n(243194);
n.d(
    t,
    {},
    {
        default: function (e) {
            if (!(0, _.L)()) return;
            let t = (0, c.gs)((0, c.bi)(), null, s.A.getLastUsedChannelId())?.id ?? s.A.getChannels()[0]?.channelId,
                n = null == e.messageId ? void 0 : a.A.getMessage(e.channelId, e.messageId),
                u = o.A.getChannel(e.channelId),
                m = n?.attachments ?? [],
                g = m.filter((e) => e.content_type?.startsWith("image/")).length,
                h = m.length - g,
                x = [
                    g > 0 ? `${g} ${1 === g ? "image" : "images"}` : "",
                    h > 0 ? `${h} ${1 === h ? "file" : "files"}` : "",
                ]
                    .filter(Boolean)
                    .join(" and ");
            (0, p.tr)({
                ...d.PX,
                channelId: t ?? null,
                projectId: null,
                messageContext: {
                    ...e,
                    quote: e.quote ?? n?.content ?? "",
                    authorId: n?.author.id,
                    authorName: n?.author.globalName ?? n?.author.username ?? "Unknown author",
                    avatarURL: n?.author.getAvatarURL(e.guildId, 16),
                    channelName: null == u ? "channel" : (0, r.m1)(u, l.default, i.A),
                    timestamp: n?.timestamp.toISOString(),
                    attachmentSummary: "" === x ? void 0 : `has ${x}`,
                },
            });
        },
        m: function (e) {
            (0, _.L)() &&
                (0, p.tr)({
                    ...d.PX,
                    projectId: e,
                    channelId:
                        (0, c.gs)((0, c.bi)(), s.A.getProjectDefaults(e).channelId, s.A.getLastUsedChannelId())?.id ??
                        null,
                });
        },
    },
);
