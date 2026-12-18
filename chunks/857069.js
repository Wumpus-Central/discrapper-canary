var n = a(5377),
    i = a(927813),
    s = a(661191),
    l = a(143413),
    o = a(652215);
let d = 7 * i.A.Millis.MINUTE;
function p(e) {
    return null == e || "" === e ? null : e;
}
function r(e, t, a) {
    return (
        !!(a.hasFlag(o.pr7.HAS_THREAD) || a.isCommandType()) ||
        t.blocked !== a.blocked ||
        t.ignored !== a.ignored ||
        (a.type > o.lAJ.DEFAULT
            ? !(0, l.A)(t) || a.type === o.lAJ.REPLY
            : !!(
                  (0, l.A)(t) ||
                  t.author.id !== a.author.id ||
                  t.hasFlag(o.pr7.EPHEMERAL) !== a.hasFlag(o.pr7.EPHEMERAL) ||
                  (null != a.webhookId && t.author.username !== a.author.username) ||
                  (e?.isForumPost() && t.id === s.default.castChannelIdAsMessageId(e.id)) ||
                  !(0, n.ro)(t.timestamp, a.timestamp) ||
                  !(0, n.v0)(t.timestamp, a.timestamp, d) ||
                  (a.hasFlag(o.pr7.SUPPRESS_NOTIFICATIONS) && !t.hasFlag(o.pr7.SUPPRESS_NOTIFICATIONS)) ||
                  (t.hasFlag(o.pr7.SUPPRESS_NOTIFICATIONS) &&
                      !a.hasFlag(o.pr7.SUPPRESS_NOTIFICATIONS) &&
                      (a.mentions.length > 0 || a.mentionRoles.length > 0 || a.mentionEveryone))
              ) ||
              ((e?.linkedLobby == null || a.state !== o.cmJ.SENDING) &&
                  (a.applicationId !== t.applicationId || p(a.additionalName) !== p(t.additionalName))))
    );
}
a.d(
    t,
    {},
    {
        A: r,
        l: function (e, t, a) {
            return (
                null == t ||
                (t.type === o.TZK.MESSAGE && t.content.id === t.content.channel_id) ||
                (t.type !== o.TZK.MESSAGE && t.type !== o.TZK.THREAD_STARTER_MESSAGE) ||
                r(e, t.content, a)
            );
        },
    },
);
