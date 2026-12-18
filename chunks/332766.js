var s = r(269082),
    n = r(566168);
r.d(
    t,
    {},
    {
        $_: function (e, t, r, a) {
            let l = new Set([
                    ...(r.pageMentionReplacements ?? []),
                    ...(r.links ?? []).map((e) => {
                        let { link: t } = e;
                        return t.messageId;
                    }),
                ]),
                i = new Map();
            for (let [r, s] of Object.entries(e).filter((e) => {
                let [t] = e;
                return t.startsWith("page:");
            }))
                i.set(
                    r,
                    Object.fromEntries(
                        Object.entries(s.pageMentions ?? {}).filter((e) => {
                            let [r] = e;
                            return !l.has(r) && t?.deletedMessageIds?.[r] == null;
                        }),
                    ),
                );
            function u(e, t) {
                let r = (0, n.Rj)(e);
                if (null == r.page || r.page.cardMessageId === r.messageId) return;
                let a = (0, s.So)(r),
                    l = i.get(a) ?? {};
                ((l[r.messageId] = t), i.set(a, l));
            }
            for (let e of Object.values(t?.messageRecords ?? {}))
                if (!l.has(e.summary.id) && null != a && e.summary.authorId === a)
                    for (let { link: t, sourceUpdatedAt: r } of e.details?.links ?? []) u(t, r);
            for (let { link: e, sourceUpdatedAt: s } of r.links ?? []) {
                let n =
                    r.messageAuthors?.[e.messageId] ??
                    t?.messageAuthors?.[e.messageId] ??
                    e.sourceAuthorId ??
                    e.context?.authorId;
                null != a && n === a && u(e, s);
            }
            for (let [t, r] of i) {
                let s = Object.fromEntries(
                    Object.entries(r)
                        .sort((e, t) => t[1] - e[1])
                        .slice(0, 64),
                );
                i.set(t, s);
                let n = e[t];
                null != n && (e[t] = { ...n, pageMentions: s });
            }
            return i;
        },
        Yj: function (e) {
            let t = e.page;
            return t?.latestMentionMessageId != null &&
                (t.latestMentionAt ?? 0) > (t.statusCardUpdatedAt ?? t.updatedAt)
                ? t.latestMentionMessageId
                : (t?.statusCardMessageId ?? t?.cardMessageId ?? e.messageId);
        },
        dR: function (e, t) {
            if (null == e.page) return e;
            let r = t?.card?.messageId ?? e.page.cardMessageId,
                [s, n] =
                    Object.entries(t?.pageMentions ?? {})
                        .filter((e) => {
                            let [t] = e;
                            return t !== r;
                        })
                        .sort((e, t) => (e[1] === t[1] ? t[0].localeCompare(e[0]) : t[1] - e[1]))[0] ?? [];
            return {
                ...e,
                page: {
                    ...e.page,
                    statusCardMessageId: r,
                    statusCardUpdatedAt: e.page.reviewEvidence?.publishedAt ?? e.page.updatedAt,
                    latestMentionMessageId: s,
                    latestMentionAt: n,
                },
            };
        },
    },
);
