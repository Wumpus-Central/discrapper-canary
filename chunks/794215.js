var t = l(376943);
l.d(
    n,
    {},
    {
        c: function (e) {
            let n = t.En.exec(e);
            if (null != n) {
                let [, e, l, t, d] = n;
                return { guildId: e, channelId: t, messageId: d, parentChannelId: l, conversationId: void 0 };
            }
            let l = t.BM.exec(e);
            if (null == l) return null;
            let [, d, u, a, s] = l;
            return null == u || /\D/.test(u) || (null != a && /\D/.test(a))
                ? null
                : { guildId: d, channelId: u, messageId: a, parentChannelId: void 0, conversationId: (0, t.te)(s) };
        },
    },
);
