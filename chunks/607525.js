a.d(t, { f: () => h });
var n = a(661191),
    l = a(269082),
    s = a(355112),
    r = a(710834),
    i = a(358781),
    d = a(542674),
    u = a(113290),
    o = a(235400),
    c = a(225517),
    p = a(952604),
    m = a(686037);
function h(e, t) {
    let a,
        h,
        g,
        f,
        {
            threadId: v,
            currentUserId: b,
            capUserId: I,
            previous: A,
            authorId: y,
            starter: C = !1,
            componentsNormalized: T = !1,
        } = t,
        S = { ...e, author: e.author ?? (null == y ? void 0 : { id: y }) },
        k = (function (e, t) {
            try {
                let a = JSON.stringify([
                    1,
                    t,
                    (0, p.l3)(),
                    {
                        id: e.id,
                        channelId: e.channel_id,
                        type: e.type,
                        author: e.author,
                        content: e.content,
                        components: e.components,
                        embeds: e.embeds,
                        attachments: e.attachments,
                        mentions: e.mentions,
                        messageSnapshots: e.messageSnapshots,
                        message_snapshots: e.message_snapshots,
                        timestamp: e.timestamp,
                        editedTimestamp: e.edited_timestamp ?? e.editedTimestamp,
                    },
                ]);
                return (0, c.My)((0, o.sc)((0, c.AI)(a)));
            } catch {
                return;
            }
        })(S, {
            threadId: v,
            currentUserId: b,
            capUserId: I,
            starter: A?.summary.starter ?? C,
            componentsNormalized: T,
        });
    if (
        null != A &&
        null != A &&
        null != k &&
        A.summary.sourceRevision === k &&
        (A.summary.sourceCompletePullRequestStats?.every((e) =>
            A.details?.links?.some((t) => {
                let { link: a } = t;
                return (0, l.So)(a) === e && a.pullRequest?.diffstat?.changedFiles != null;
            }),
        ) ??
            !0)
    )
        return A;
    let P = n.default.extractTimestamp(S.id),
        M = Math.max((0, s.O)(S), S.observedUpdateAt ?? 0, P);
    if (null != A && A.summary.updatedAt > M) {
        let e = A.details;
        if (
            (S.author?.id ?? A.summary.authorId) !== I ||
            e?.links == null ||
            !e.links.some((e) => {
                let { link: t } = e;
                return null != t.pullRequest && t.pullRequest.diffstat?.changedFiles == null;
            })
        )
            return A;
        let t = new Map(
                (0, s.th)(S, { threadId: v }).map((e) => {
                    let { link: t } = e;
                    return [(0, l.So)(t), t];
                }),
            ),
            a = e.links.map((e) => {
                let a = t.get((0, l.So)(e.link)),
                    n = null == a ? e.link : (0, r.rQ)(e.link, a);
                return n === e.link ? e : { ...e, link: n };
            });
        return a.every((t, a) => t === e.links[a]) ? A : { ...A, details: { ...e, links: a } };
    }
    let x = S.author?.id ?? A?.summary.authorId,
        w = x === I ? "cap" : S.author?.bot === !0 ? "bot" : null == x ? "unknown" : "human",
        E = (0, i.L)(S),
        R = E.some((e) => "" !== e.trim()),
        _ = null != S.content || null != S.components || null != S.embeds || null != S.attachments,
        D = "cap" === w && _ ? (0, s.Ip)({ ...S, channel_id: v }, { threadId: v }, T) : void 0;
    return (
        (a = S.content),
        (h = A?.details?.artifactGroups),
        null != D &&
            null != a &&
            null == S.attachments &&
            null == S.components &&
            null == S.embeds &&
            null != h &&
            h.length > 0 &&
            (D.artifactGroups = h.map((e) => ({
                ...e,
                sourceUpdatedAt: M,
                group: { ...e.group, caption: a.trim().slice(0, 500), captionSource: "content" },
            }))),
        {
            summary: {
                id: S.id,
                sourceRevision: _ ? k : A?.summary.sourceRevision,
                sourceCompletePullRequestStats: _
                    ? D?.links
                          ?.filter((e) => {
                              let { link: t } = e;
                              return t.pullRequest?.diffstat?.changedFiles != null;
                          })
                          .map((e) => {
                              let { link: t } = e;
                              return (0, l.So)(t);
                          })
                    : A?.summary.sourceCompletePullRequestStats,
                authorId: x,
                authorKind: w,
                hasBody: _ || A?.summary.hasBody === !0,
                snippet: _ ? (0, m.GB)(E.join(" ")) : (A?.summary.snippet ?? ""),
                createdAt: P,
                updatedAt: M,
                ...((f = !1),
                "cap" === w &&
                    ((g = R ? (0, u.m)(S) : A?.summary.statusKind),
                    (f = R ? (0, d.Ag)(S, b) : (A?.summary.mentionsYou ?? !1))),
                { statusKind: g, mentionsYou: f }),
                yourReply: x === b,
                starter: A?.summary.starter ?? C,
            },
            details: (function (e) {
                let { sourceId: t, authorId: a, kind: n, hasBody: l, previous: s, details: r, updatedAt: i } = e;
                if ("cap" !== n) {
                    if (null == a) return;
                    return { messageAuthors: { [t]: a }, excludedMessageIds: [t] };
                }
                return l || s?.details == null
                    ? r
                    : {
                          ...s.details,
                          links: s.details.links?.map((e) => ({
                              ...e,
                              sourceUpdatedAt: i,
                              link: {
                                  ...e.link,
                                  task:
                                      null == e.link.task ? void 0 : { ...e.link.task, updatedAt: i, cardUpdatedAt: i },
                                  page: null == e.link.page ? void 0 : { ...e.link.page, updatedAt: i },
                              },
                          })),
                      };
            })({ sourceId: S.id, authorId: x, kind: w, hasBody: _, previous: A, details: D, updatedAt: M }),
        }
    );
}
