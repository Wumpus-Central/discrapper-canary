var i = n(350835),
    r = n(121681),
    a = n(95701),
    s = n(690521),
    l = n(488926),
    o = n(652215);
n.d(
    t,
    {},
    {
        A: function (e) {
            let { activity: t, user: n, channel: d } = e;
            if (null == n || t?.type !== i.$.CUSTOM_STATUS || null == t.emoji) return !1;
            let u = t.emoji;
            if (null == u.id || null == d || !(0, a.ke)(d.type)) return !0;
            let c = r.Ay.getUsableCustomEmojiById(u.id),
                _ = s.Ay.isInternalEmojiForGuildId(c, d.getGuildId()),
                E = l.$3({ permission: o.xBc.USE_EXTERNAL_EMOJIS, user: n, context: d });
            return !_ || E;
        },
    },
);
