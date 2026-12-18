var s = r(435558),
    n = r(522847),
    a = r(269082),
    l = r(36300),
    i = r(615338),
    u = r(686037);
function d(e) {
    let t = Object.fromEntries(
        Object.entries(e.messageRecords ?? {}).map((e) => {
            let [t, r] = e;
            return [
                t,
                {
                    ...r,
                    details:
                        null == r.details
                            ? void 0
                            : { ...r.details, links: r.details.links?.map((e) => ({ ...e, link: (0, n.Xy)(e.link) })) },
                },
            ];
        }),
    );
    for (let r of [...e.links, ...(e.controlPanelLinks ?? [])].filter(
        (e) => "scheduled_run" !== e.kind && "build_override" !== e.kind,
    )) {
        if (null != t[r.messageId]) continue;
        let s = [...e.links, ...(e.controlPanelLinks ?? [])].filter((e) => e.messageId === r.messageId);
        t[r.messageId] = {
            summary: {
                id: r.messageId,
                authorId: e.messageAuthors?.[r.messageId] ?? r.sourceAuthorId ?? r.context?.authorId,
                authorKind: "cap",
                snippet: "",
                createdAt: r.createdAt,
                updatedAt: e.linkMetadata[(0, a.So)(r)]?.sourceUpdatedAt ?? r.createdAt,
                mentionsYou: !1,
                yourReply: !1,
                starter: !1,
            },
            details: {
                links: s.map((t) => ({
                    link: (0, n.Xy)(t),
                    sourceUpdatedAt: e.linkMetadata[(0, a.So)(t)]?.sourceUpdatedAt ?? t.createdAt,
                })),
            },
        };
    }
    function r(r, s, n) {
        return (t[r] ??= {
            summary: {
                id: r,
                authorId: e.messageAuthors?.[r],
                authorKind: "cap",
                snippet: "",
                createdAt: s,
                updatedAt: n,
                mentionsYou: !1,
                yourReply: !1,
                starter: !1,
            },
            details: {},
        });
    }
    for (let t of e.scheduledRunMessages ?? []) {
        let e = r(t.messageId, t.createdAt, t.updatedAt);
        e.details = { ...e.details, scheduledRunMessages: [t] };
    }
    for (let t of e.buildOverrideMessages ?? []) {
        let e = r(t.messageId, t.updatedAt, t.updatedAt);
        e.details = { ...e.details, buildOverrideMessages: [t] };
    }
    for (let t of e.artifactGroups) {
        let s = e.groupMetadata[t.messageId]?.sourceUpdatedAt ?? t.createdAt,
            n = r(t.messageId, t.createdAt, s);
        n.details = { ...n.details, artifactGroups: [{ group: t, sourceUpdatedAt: s }] };
    }
    return t;
}
r.d(
    t,
    {},
    {
        Z: d,
        y: function (e) {
            let t,
                r,
                o,
                c,
                p,
                {
                    record: h,
                    summary: f,
                    messages: g = [],
                    deleted: m = [],
                    threadId: v,
                    now: b,
                    titleCache: k,
                    sourceConfig: I,
                } = e,
                A = (0, i.Y)({ ...h?.deletedMessageIds, ...f?.deletedMessageIds }, m, b),
                S = g.filter((e) => null == A[e.summary.id]),
                y = new Set(m),
                w = null == h ? void 0 : { ...h, messageRecords: d(h) },
                M = { ...w?.messageRecords };
            for (let e of y) delete M[e];
            for (let e of S) {
                var R;
                !y.has(e.summary.id) &&
                    null != e.details &&
                    ((R = e.details),
                    (R.links?.length ?? 0) > 0 ||
                        (R.artifactGroups?.length ?? 0) > 0 ||
                        R.scheduledRunMessages?.some(
                            (e) => e.notices.length > 0 || null != e.nextRunAt || null != e.schedule,
                        ) === !0 ||
                        R.buildOverrideMessages?.some(
                            (e) => e.pushes.length > 0 || e.overrides.length > 0 || (e.ci?.length ?? 0) > 0,
                        ) === !0 ||
                        null != M[e.summary.id]) &&
                    (M[e.summary.id] = (function (e, t) {
                        if (null != e && e.summary.updatedAt > t.summary.updatedAt) return e;
                        if ("cap" !== t.summary.authorKind) return t;
                        let r = t.details,
                            s = e?.details;
                        if (null == r) return { ...t, details: s };
                        let l = new Map(
                            s?.links
                                ?.filter((e) => {
                                    let { link: s } = e;
                                    return (
                                        !r.pageMentionReplacements?.includes(t.summary.id) ||
                                        null == s.page ||
                                        s.page.cardMessageId === t.summary.id
                                    );
                                })
                                ?.filter((e) => {
                                    let { link: s } = e;
                                    return (
                                        !r.pullRequestMentionReplacements?.includes(t.summary.id) ||
                                        null == s.pullRequest ||
                                        s.pullRequest.cardMessageId === t.summary.id
                                    );
                                })
                                .map((e) => [(0, a.So)(e.link), e]),
                        );
                        for (let e of r.links ?? []) {
                            let t = (0, a.So)(e.link);
                            l.set(t, {
                                ...e,
                                link: (function (e, t) {
                                    if (null == e) return (0, n.Xy)(t);
                                    let r = Object.fromEntries(
                                        Object.entries(t).filter((e) => {
                                            let [, t] = e;
                                            return void 0 !== t;
                                        }),
                                    );
                                    return (0, n.Xy)({
                                        ...e,
                                        ...r,
                                        task: null == t.task ? e.task : { ...e.task, ...t.task },
                                        page: null == t.page ? e.page : { ...e.page, ...t.page },
                                        pullRequest:
                                            null == t.pullRequest
                                                ? e.pullRequest
                                                : { ...e.pullRequest, ...t.pullRequest },
                                        context: null == t.context ? e.context : { ...e.context, ...t.context },
                                    });
                                })(l.get(t)?.link, e.link),
                            });
                        }
                        return {
                            ...t,
                            details: {
                                ...s,
                                ...r,
                                links: [...l.values()],
                                messageAuthors: { ...s?.messageAuthors, ...r.messageAuthors },
                                artifactGroups:
                                    (r.artifactGroups?.length ?? 0) > 0 ? r.artifactGroups : s?.artifactGroups,
                                controlPanelMessageIds: [
                                    ...new Set([
                                        ...(s?.controlPanelMessageIds ?? []),
                                        ...(r.controlPanelMessageIds ?? []),
                                    ]),
                                ],
                                scheduledRunMessages:
                                    (r.scheduledRunMessages?.length ?? 0) > 0
                                        ? r.scheduledRunMessages
                                        : s?.scheduledRunMessages,
                                buildOverrideMessages:
                                    (r.buildOverrideMessages?.length ?? 0) > 0
                                        ? r.buildOverrideMessages
                                        : s?.buildOverrideMessages,
                            },
                        };
                    })(M[e.summary.id], e));
            }
            let C = Object.values(M)
                    .sort((e, t) => t.summary.updatedAt - e.summary.updatedAt)
                    .slice(0, 512),
                _ =
                    null == w || 0 === y.size
                        ? w
                        : ((r = new Set(
                              Object.values(
                                  (t = Object.fromEntries(
                                      Object.entries(w.messageRecords ?? {}).filter((e) => {
                                          let [t] = e;
                                          return !y.has(t);
                                      }),
                                  )),
                              ).flatMap((e) => e.details?.links?.map((e) => (0, a.So)(e.link)) ?? []),
                          )),
                          (c = new Set(
                              (o = w.links
                                  .filter((e) => {
                                      if ("scheduled_run" === e.kind || "build_override" === e.kind) return !1;
                                      let t = w.linkMetadata[(0, a.So)(e)],
                                          s = t?.sourceMessageIds ?? [e.messageId];
                                      return (
                                          !(s.some((e) => y.has(e)) && r.has((0, a.So)(e))) && s.some((e) => !y.has(e))
                                      );
                                  })
                                  .map((e) =>
                                      (function (e, t, r) {
                                          if (!r.has(e.messageId)) return e;
                                          let s = t.linkMetadata[(0, a.So)(e)],
                                              n = s?.sourceMessageIds?.find((e) => !r.has(e));
                                          if (null == n) return e;
                                          let l = { ...e, messageId: n };
                                          return (
                                              s?.card != null &&
                                                  r.has(s.card.messageId) &&
                                                  ((l.title = void 0),
                                                  (l.context = void 0),
                                                  null != e.pullRequest &&
                                                      (l.pullRequest = {
                                                          owner: e.pullRequest.owner,
                                                          repo: e.pullRequest.repo,
                                                          number: e.pullRequest.number,
                                                          url: e.pullRequest.url,
                                                          cardBacked: !1,
                                                      }),
                                                  null != e.page &&
                                                      (l.page = { slug: e.page.slug, updatedAt: e.createdAt }),
                                                  null != e.task &&
                                                      (l.task = { id: e.task.id, updatedAt: e.createdAt })),
                                              l
                                          );
                                      })(e, w, y),
                                  )).map(a.So),
                          )),
                          {
                              ...w,
                              messageRecords: t,
                              links: o,
                              artifactGroups: w.artifactGroups.filter((e) => !y.has(e.messageId)),
                              controlPanelMessageIds: w.controlPanelMessageIds?.filter((e) => !y.has(e)),
                              controlPanelLinks: w.controlPanelLinks?.filter((e) => !y.has(e.messageId)),
                              threadLinks: Object.fromEntries(
                                  Object.entries(w.threadLinks ?? {}).filter((e) => {
                                      let [, t] = e;
                                      return null == t || !y.has(t.messageId);
                                  }),
                              ),
                              scheduledRunMessages: w.scheduledRunMessages?.filter((e) => !y.has(e.messageId)),
                              buildOverrideMessages: w.buildOverrideMessages?.filter((e) => !y.has(e.messageId)),
                              buildOverrides: [],
                              messageAuthors: Object.fromEntries(
                                  Object.entries(w.messageAuthors ?? {}).filter((e) => {
                                      let [t] = e;
                                      return !y.has(t);
                                  }),
                              ),
                              linkMetadata: Object.fromEntries(
                                  Object.entries(w.linkMetadata)
                                      .filter((e) => {
                                          let [t] = e;
                                          return c.has(t);
                                      })
                                      .map((e) => {
                                          let [t, r] = e;
                                          return [
                                              t,
                                              {
                                                  ...r,
                                                  card: null != r.card && y.has(r.card.messageId) ? void 0 : r.card,
                                                  sourceMessageIds: r.sourceMessageIds?.filter((e) => !y.has(e)),
                                                  pullRequestMentions: Object.fromEntries(
                                                      Object.entries(r.pullRequestMentions ?? {}).filter((e) => {
                                                          let [t] = e;
                                                          return !y.has(t);
                                                      }),
                                                  ),
                                                  pageMentions: Object.fromEntries(
                                                      Object.entries(r.pageMentions ?? {}).filter((e) => {
                                                          let [t] = e;
                                                          return !y.has(t);
                                                      }),
                                                  ),
                                                  firstSeenMessageId: y.has(r.firstSeenMessageId)
                                                      ? o.find((e) => (0, a.So)(e) === t).messageId
                                                      : r.firstSeenMessageId,
                                                  lastSeenMessageId: y.has(r.lastSeenMessageId)
                                                      ? o.find((e) => (0, a.So)(e) === t).messageId
                                                      : r.lastSeenMessageId,
                                                  fields: Object.fromEntries(
                                                      Object.entries(r.fields).filter((e) => {
                                                          let [, t] = e;
                                                          return !y.has(t.messageId);
                                                      }),
                                                  ),
                                              },
                                          ];
                                      }),
                              ),
                          }),
                E = {
                    links: (p = (0 === y.size ? S.map((e) => M[e.summary.id] ?? e) : C).flatMap((e) =>
                        null == e.details ? [] : [e.details],
                    )).flatMap((e) => e.links ?? []),
                    pageMentionReplacements: p.flatMap((e) => e.pageMentionReplacements ?? []),
                    pullRequestMentionReplacements: p.flatMap((e) => e.pullRequestMentionReplacements ?? []),
                    artifactGroups: p.flatMap((e) => e.artifactGroups ?? []),
                    scheduledRunMessages: p.flatMap((e) => e.scheduledRunMessages ?? []),
                    buildOverrideMessages: p.flatMap((e) => e.buildOverrideMessages ?? []),
                    excludedMessageIds: p.flatMap((e) => e.excludedMessageIds ?? []),
                    controlPanelMessageIds: p.flatMap((e) => e.controlPanelMessageIds ?? []),
                    messageAuthors: Object.assign({}, ...p.map((e) => e.messageAuthors ?? {})),
                },
                O = (0, l.$j)(_, { ...E, sourceConfig: I }, b, v, k),
                T = new Set(O.links.map(a.So));
            return (
                (O = {
                    ...O,
                    earlierChoices: {
                        ...Object.fromEntries(
                            Object.entries(w?.earlierChoices ?? {}).filter((e) => {
                                let [t] = e;
                                return !T.has(t);
                            }),
                        ),
                        ...O.earlierChoices,
                    },
                    ...(0 === Object.keys(A).length ? {} : { deletedMessageIds: A }),
                    messageRecords: Object.fromEntries(C.map((e) => [e.summary.id, e])),
                }),
                {
                    record: null != h && (0, s.isEqual)(h, O) ? h : O,
                    summary: (0, u.z_)(
                        f,
                        S.map((e) => e.summary),
                        m,
                        {},
                        b,
                    ),
                }
            );
        },
    },
);
