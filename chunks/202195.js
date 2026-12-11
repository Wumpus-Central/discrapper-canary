var i = n(855986),
    r = n(6161),
    a = n(890615),
    s = n(450149),
    l = n(616356),
    o = n(734057),
    d = n(576705),
    c = n(290863),
    u = n(977997),
    _ = n(583846);
n.d(
    t,
    {},
    {
        A: function (e) {
            let t = (0, _.JM)(e),
                n = (0, i.bG)(
                    [u.A, o.A, d.A],
                    () => {
                        if (!t || e.author_type !== r.ContentInventoryAuthorType.USER) return null;
                        let n = u.A.getVoiceStateForUser(e.author_id),
                            i = o.A.getChannel(n?.channelId),
                            s = "channel_id" in e ? e.channel_id : null;
                        return (null == s || s === n?.channelId) && (null == i || (0, a.A)(i, d.A)) ? i : null;
                    },
                    [e, t],
                ),
                E = (0, i.bG)([c.A], () => (null != t ? c.A.getPrimaryActivity(e.author_id, n?.guild_id) : null), [
                    n,
                    e.author_id,
                    t,
                ]),
                A = (0, i.bG)([l.A], () => (t ? l.A.getStreamForUser(e.author_id, n?.guild_id) : null), [
                    n,
                    e.author_id,
                    t,
                ]),
                { previewUrl: f } = (0, s.A)(A?.guildId, A?.channelId, A?.ownerId);
            return { channel: n, activity: E, streamPreviewUrl: f, stream: A };
        },
    },
);
