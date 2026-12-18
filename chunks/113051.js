var i = n(209932),
    r = n(596344),
    a = n(486020),
    s = n(864145),
    l = n(470020),
    o = n(937862),
    d = n(69945),
    u = n(652215);
n.d(
    t,
    {},
    {
        Ay: function (e, t) {
            let n = e[1],
                c = e[2],
                { guildId: _, channelId: E, messageId: f } = t,
                A = (function (e, t, n, a, o) {
                    if (!(0, s.K)({ location: "getSoundmojiASTFromString" })) return;
                    let c = i.A.getSoundById(a),
                        _ = (0, d.A)(c, e, t);
                    if (null != n && null != t) {
                        let e = (0, l.A)(t, n, a, o);
                        if (_ && null == e) {
                            let e = r.A.getMessage(t, n);
                            if (e?.state !== u.cmJ.SENT) return c;
                        }
                        return e;
                    }
                    if (_ && null != c) return c;
                })(_, E, f, c, t.soundboardSounds);
            if (null == A) return { type: "text", content: (0, o.A)(n, c) };
            let h = A?.name ?? c;
            return {
                type: "soundboard",
                soundId: c,
                guildId: n,
                messageId: t.messageId,
                channelId: t.channelId,
                content: h,
                emojiId: A?.emojiId,
                emojiName: A?.emojiName,
                emojiSrc: A?.emojiId != null ? (0, a._O)({ id: A?.emojiId, animated: !1, size: 16 }) : void 0,
            };
        },
        ds: /^<sound:(\d+):(\d+)>/,
    },
);
