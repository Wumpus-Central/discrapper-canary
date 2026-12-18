var i = n(47167),
    r = n(734057),
    a = n(994500),
    s = n(287809),
    l = n(926140),
    o = n(652215);
n.d(
    t,
    {},
    {
        A: function (e) {
            let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : r.A,
                n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : s.default,
                d = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : a.A,
                u = t.getChannel(e);
            if (null == u) return null;
            let c = (0, i.m1)(u, n, d);
            switch (u.type) {
                case o.rbe.DM: {
                    let e = n.getUser(u.getRecipientId());
                    if (null == e) return null;
                    return { type: l.rD.USER, record: e, score: 0, comparator: c };
                }
                case o.rbe.GROUP_DM:
                    return { type: l.rD.GROUP_DM, record: u, score: 0, comparator: c };
                case o.rbe.GUILD_VOICE:
                case o.rbe.GUILD_STAGE_VOICE:
                    return { type: l.rD.VOICE_CHANNEL, record: u, score: 0, comparator: c };
                default:
                    return { type: l.rD.TEXT_CHANNEL, record: u, score: 0, comparator: c };
            }
        },
    },
);
