var s = r(269082),
    n = r(468164);
function a(e, t) {
    return e[1] !== t[1]
        ? t[1] - e[1]
        : e[0].length !== t[0].length
          ? t[0].length - e[0].length
          : t[0].localeCompare(e[0]);
}
r.d(
    t,
    {},
    {
        If: function (e, t, r, l) {
            let i = new Set([
                    ...(r.pullRequestMentionReplacements ?? []),
                    ...(r.links ?? []).map((e) => {
                        let { link: t } = e;
                        return t.messageId;
                    }),
                ]),
                u = new Map();
            for (let [r, s] of Object.entries(e).filter((e) => {
                let [t] = e;
                return t.startsWith("pr:");
            }))
                u.set(
                    r,
                    Object.fromEntries(
                        Object.entries(s.pullRequestMentions ?? {}).filter((e) => {
                            let [r] = e;
                            return !i.has(r) && t?.deletedMessageIds?.[r] == null;
                        }),
                    ),
                );
            function d(e) {
                if (null == e.pullRequest || (0, n.B6)(e.pullRequest) || e.pullRequest.cardMessageId === e.messageId)
                    return;
                let t = (0, s.So)(e),
                    r = u.get(t) ?? {};
                ((r[e.messageId] = e.createdAt), u.set(t, r));
            }
            for (let e of Object.values(t?.messageRecords ?? {}))
                if (
                    !i.has(e.summary.id) &&
                    null != l &&
                    e.summary.authorId === l &&
                    t?.deletedMessageIds?.[e.summary.id] == null
                )
                    for (let { link: t } of e.details?.links ?? []) d(t);
            for (let { link: e } of r.links ?? []) {
                let s =
                    r.messageAuthors?.[e.messageId] ??
                    t?.messageAuthors?.[e.messageId] ??
                    e.sourceAuthorId ??
                    e.context?.authorId;
                null == l || s !== l || r.excludedMessageIds?.includes(e.messageId) || d(e);
            }
            for (let [t, r] of u) {
                let s = Object.fromEntries(Object.entries(r).sort(a).slice(0, 64));
                (0 === Object.keys(s).length ? u.delete(t) : u.set(t, s),
                    null != e[t] &&
                        (Object.keys(s).length > 0 || null != e[t].pullRequestMentions) &&
                        ((e[t] = { ...e[t] }),
                        0 === Object.keys(s).length
                            ? delete e[t].pullRequestMentions
                            : (e[t].pullRequestMentions = s)));
            }
            return u;
        },
        _h: function (e) {
            let t = e.pullRequest;
            if (null == t) return;
            let r = t.cardMessageId ?? ((0, n.B6)(t) ? e.messageId : void 0);
            return null == r ? void 0 : { messageId: r, channelId: t.cardChannelId ?? e.channelId };
        },
        aN: function (e, t, r) {
            let s = e.pullRequest;
            if (null == s) return e;
            let [n, l] = Object.entries(t?.pullRequestMentions ?? {}).sort(a)[0] ?? [],
                i = { ...s },
                u =
                    null == s.cardMessageId
                        ? s.cardChannelId
                        : (t?.card?.channelId ?? s.cardChannelId ?? e.channelId ?? r);
            return (
                null != u && (i.cardChannelId = u),
                null == n
                    ? (delete i.latestMentionMessageId, delete i.latestMentionAt, delete i.latestMentionChannelId)
                    : ((i.latestMentionMessageId = n),
                      (i.latestMentionAt = l),
                      (i.latestMentionChannelId = r ?? e.channelId)),
                { ...e, pullRequest: i }
            );
        },
        yP: function (e, t, r) {
            let s = e.pullRequest;
            return null == s || (0, n.ci)(s, { trackedPullRequests: r }) || null == s.latestMentionMessageId
                ? e
                : {
                      ...e,
                      messageId: s.latestMentionMessageId,
                      channelId: s.latestMentionChannelId ?? t ?? e.channelId,
                  };
        },
    },
);
