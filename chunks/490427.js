var l = s(350835),
    n = s(121681),
    i = s(95701),
    a = s(690521),
    c = s(488926),
    r = s(652215);
s.d(
    t,
    {},
    {
        A: function (e) {
            let { activity: t, user: s, channel: d } = e;
            if (null == s || t?.type !== l.$.CUSTOM_STATUS || null == t.emoji) return !1;
            let o = t.emoji;
            if (null == o.id || null == d || !(0, i.ke)(d.type)) return !0;
            let u = n.Ay.getUsableCustomEmojiById(o.id),
                h = a.Ay.isInternalEmojiForGuildId(u, d.getGuildId()),
                m = c.$3({ permission: r.xBc.USE_EXTERNAL_EMOJIS, user: s, context: d });
            return !h || m;
        },
    },
);
