var i = n(7584),
    r = n(505527),
    a = n(253932),
    s = n(46653),
    l = n(129230),
    o = n(652215),
    d = n(406535),
    u = n(146587);
function c(e) {
    return null == e.id ? i.Ay.convertSurrogateToName(e.name) : `:${e.name}:`;
}
n.d(
    t,
    {},
    {
        IN: function (e, t, n) {
            return (n === r.v6.BURST && !0 === t) || (n === r.v6.NORMAL && !0 === e);
        },
        b3: c,
        i6: function (e, t) {
            if (null != t.id) {
                let n = null != e.id ? `${e.id}` : e.id;
                return `${t.id}` === n;
            }
            return null == e.id && t.name === e.name;
        },
        is: function (e) {
            return null != e && "" !== e && ("number" == typeof e ? 0 !== e : "0" !== String(e));
        },
        jq: function (e) {
            return {
                id: e.id ?? null,
                name: (null != e.id ? e.name : e.optionallyDiverseSequence) ?? e.name ?? "",
                animated: !!e.animated,
            };
        },
        mb: function (e, t, n, i) {
            let r;
            return (
                (r = i ? (e ? u.t.i9DXqM : u.t["Z/l+qu"]) : e ? u.t.CLuzw5 : u.t.PirBBE),
                u.intl.formatToPlainString(r, { reactions: t, emojiName: c(n)?.replace(/[:_]/g, " ")?.trim() ?? "" })
            );
        },
        n4: function (e, t) {
            (a.Zp.updateSetting(e),
                l.default.track(o.HAw.NOTIFICATION_SETTINGS_UPDATED, {
                    update_type: d.Y.ACCOUNT,
                    reaction_notifications: e,
                    reaction_notifications_old: t,
                }));
        },
        sn: function (e) {
            return e.isThread()
                ? o.JJy.THREAD_TEXT_AREA
                : e.isForumPost()
                  ? o.JJy.FORUM_CHANNEL_TEXT_AREA
                  : e.isGuildVocal()
                    ? o.JJy.TEXT_IN_VOICE
                    : o.JJy.CHANNEL_TEXT_AREA;
        },
        vp: function (e) {
            let { userId: t, optimistic: n } = e,
                i = s.default.getId() === t;
            return !n || !!i;
        },
    },
);
