r.d(t, { or: () => w, Qb: () => M, lN: () => C, UL: () => R, $j: () => y });
var s = r(435558),
    n = r(665043),
    a = r(710834),
    l = r(896168),
    i = r(468164),
    u = r(979090),
    d = r(790031),
    o = r(269082);
r(321073);
var c = r(151754),
    p = r.n(c),
    h = r(952604),
    f = r(372819),
    g = r(332766),
    m = r(566168),
    v = r(961431),
    b = r(689061);
function k(e) {
    return null == e ? void 0 : (0, a.rL)(e);
}
var I = r(731420),
    A = r(994252);
r(964725);
var S = r(609959);
function y(e, t, r, a) {
    var c, y, w, M;
    let R = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {},
        C = e,
        _ = (0, I.G)(e, t, a);
    ((e = _.previous), (t = _.observation));
    let { messageAuthors: E, allowedSource: O, botId: T } = _,
        P = (function (e, t, r, s) {
            let n = [
                    ...(e?.firstResponseLinks ?? []),
                    ...(e?.controlPanelLinks ?? []),
                    ...Object.values(e?.threadLinks ?? {}).filter((e) => null != e),
                ],
                a = (0, b.vl)(e?.scheduledRunMessages, t.scheduledRunMessages),
                l = (0, b.E_)(
                    a,
                    e?.links.flatMap((e) => (null == e.scheduledRun ? [] : [e.scheduledRun])),
                ),
                i = new Set(
                    a
                        .filter((e) => e.notices.length > 0)
                        .map((e) => {
                            let { messageId: t } = e;
                            return t;
                        }),
                ),
                u = (0, h.l3)()?.botUserId,
                d = [
                    ...n,
                    ...(e?.links ?? []),
                    ...(t.links ?? []).map((e) => {
                        let { link: t } = e;
                        return t;
                    }),
                ],
                o = new Set([
                    ...(e?.controlPanelMessageIds ?? []),
                    ...Object.values(e?.threadLinks ?? {})
                        .filter((e) => null != e)
                        .map((e) => {
                            let { messageId: t } = e;
                            return t;
                        }),
                    ...(t.controlPanelMessageIds ?? []),
                ]);
            if (null != u) for (let e of d) e.context?.authorId === u && null != (0, f.Tc)(e.url) && o.add(e.messageId);
            let c = new Set([
                ...(null == u ? [] : [...o]),
                ...(t.excludedMessageIds ?? []),
                ...Object.entries(r)
                    .filter((e) => {
                        let [, t] = e;
                        return null != s && t !== s;
                    })
                    .map((e) => {
                        let [t] = e;
                        return t;
                    }),
            ]);
            return {
                recoveredLinks: n,
                scheduledRunMessages: a,
                scheduledRuns: l,
                scheduleNoticeIds: i,
                candidates: d,
                panelIds: o,
                suppressed: c,
            };
        })(e, t, E, T),
        j = (function (e, t, r, s, a) {
            let { recoveredLinks: l, scheduledRuns: i, suppressed: u } = r,
                { allowedSource: c, botId: p } = s,
                h = { ...e?.linkMetadata },
                f = (0, g.$_)(h, e, t, p),
                I = (0, v.If)(h, e, t, p),
                A =
                    e?.links.filter(
                        (t) =>
                            (e.version < 4 && ((0, n.HW)(t) || (0, n.vh)(t.url, a) || (0, n.Jr)(t.url) !== t.url)) ||
                            ("page" !== t.kind && null != (0, m.te)(t.url)),
                    ) ?? [],
                S = new Map(
                    e?.links
                        .filter((e) => "scheduled_run" !== e.kind && !A.includes(e) && c(e))
                        .flatMap((e) => {
                            let t = (0, d.ey)(e);
                            return null == t ? [] : [[(0, o.So)(t), t]];
                        }),
                ),
                y = [
                    ...A.map((t) => ({
                        link: t,
                        sourceUpdatedAt:
                            (e.linkMetadata[(0, o.So)(t)] ?? e.linkMetadata[`${t.kind}:${t.url}`])?.sourceUpdatedAt ??
                            t.createdAt,
                        legacyMetadata: e.linkMetadata[(0, o.So)(t)] ?? e.linkMetadata[`${t.kind}:${t.url}`],
                    })),
                    ...l.map((e) => ({ link: e, sourceUpdatedAt: e.context?.updatedAt ?? e.createdAt })),
                    ...(t.links ?? []),
                    ...i.map((e) => ({ link: (0, b.BV)(e, a), sourceUpdatedAt: e.lastUpdatedAt })),
                ];
            return (
                !(function (e, t) {
                    let {
                        links: r,
                        linkMetadata: s,
                        threadId: a,
                        scheduledRuns: l,
                        observation: i,
                        suppressed: u,
                        allowedSource: c,
                    } = e;
                    for (let p of t) {
                        if (u.has(p.link.messageId) || !c(p.link)) continue;
                        let t = (function (e, t) {
                            let r = (0, d.ey)(e.link);
                            if (null == r) return;
                            let s = (0, n.Kv)((0, m.Rj)(r), t);
                            if (null == s) return;
                            if (
                                (null != s.context && (s.context = { ...s.context, updatedAt: e.sourceUpdatedAt }),
                                "pull_request" !== s.kind)
                            )
                                return s;
                            let a =
                                null == s.pullRequest ? void 0 : { ...s.pullRequest, title: k(s.pullRequest.title) };
                            return {
                                ...s,
                                title: s.pullRequest?.titleSource == null ? void 0 : k(s.pullRequest.title),
                                pullRequest: a,
                            };
                        })(p, a);
                        if (null == t) continue;
                        let h = (0, o.So)(t),
                            f = { messageId: t.messageId, updatedAt: p.sourceUpdatedAt },
                            { meta: g, fieldSources: v } = (function (e, t, r, s, n) {
                                let { previous: a, linkMetadata: l, pageMentions: i, prMentions: u } = e,
                                    o = (0, d.OO)(l[s], n, r.createdAt);
                                (null != r.page && (o.pageMentions = i.get(s)),
                                    null != r.pullRequest && u.has(s) && (o.pullRequestMentions = u.get(s)));
                                let c = a?.entityHistory?.[s];
                                if (null != c) {
                                    o.firstSeenAt = Math.min(o.firstSeenAt, c.firstSeenAt);
                                    let e = [...(c.previousBaseBranches ?? []), ...(o.previousBaseBranches ?? [])];
                                    (null == c.originalBaseBranch ||
                                        r.pullRequest?.baseBranch === c.originalBaseBranch ||
                                        o.card?.pullRequest != null ||
                                        e.some((e) => e.branch === c.originalBaseBranch) ||
                                        e.push({ branch: c.originalBaseBranch, changedAt: c.firstSeenAt }),
                                        e.length > 0 &&
                                            (o.previousBaseBranches = [
                                                ...new Map(e.map((e) => [e.branch, e])).values(),
                                            ]));
                                }
                                let p = t.fieldSources,
                                    { legacyMetadata: h } = t;
                                return (
                                    null != h &&
                                        ((o = (0, d.OO)(
                                            o,
                                            { messageId: h.firstSeenMessageId, updatedAt: h.sourceUpdatedAt },
                                            h.firstSeenAt,
                                        )),
                                        (o = (0, d.OO)(
                                            o,
                                            { messageId: h.lastSeenMessageId, updatedAt: h.sourceUpdatedAt },
                                            h.lastSeenAt,
                                        )),
                                        (p = {
                                            ...h.fields,
                                            "page.title": h.fields["page.title"] ?? h.fields.title ?? n,
                                            "page.slug": h.fields["page.slug"] ?? h.fields.url ?? n,
                                        })),
                                    { meta: o, fieldSources: p }
                                );
                            })(e, p, t, h, f);
                        !(function (e, t, r, s) {
                            let n = (0, d.KV)(t, s);
                            if (
                                null != n &&
                                (null == e.card ||
                                    (n.messageId === e.card.messageId
                                        ? n.updatedAt >= e.card.updatedAt
                                        : (0, d.yF)([n.messageId, e.card.messageId]) === n.messageId))
                            ) {
                                let t = e.card?.pullRequest?.title ?? r?.pullRequest?.title;
                                null != t &&
                                    n.pullRequest?.title != null &&
                                    t !== n.pullRequest.title &&
                                    (e.previousTitles = [
                                        ...(e.previousTitles ?? []),
                                        { title: t, changedAt: n.updatedAt },
                                    ].slice(-20));
                                let s = e.card?.pullRequest?.baseBranch;
                                (null != s &&
                                    n.pullRequest?.baseBranch != null &&
                                    s !== n.pullRequest.baseBranch &&
                                    (e.previousBaseBranches = [
                                        ...(e.previousBaseBranches ?? []),
                                        { branch: s, changedAt: n.updatedAt },
                                    ].slice(-20)),
                                    (e.card = n));
                            }
                            if (null != e.card) {
                                let r = "pull_request" === t.kind ? "pullRequest" : t.kind;
                                for (let t of Object.keys(e.fields)) t.startsWith(`${r}.`) && delete e.fields[t];
                                for (let t of Object.keys(e.card.pullRequest ?? e.card.task ?? e.card.page ?? {}))
                                    e.fields[`${r}.${t}`] = {
                                        messageId: e.card.messageId,
                                        updatedAt: e.card.updatedAt,
                                    };
                            }
                        })(g, t, r.get(h), p.sourceUpdatedAt);
                        let I = null == g.card ? (0, d.QV)(r.get(h), t, g, f, v) : (0, d.iJ)(t, g.card);
                        if (
                            ((function (e, t, r) {
                                if (null != e.page && null == t.card) {
                                    let r = ["page.title", "page.type", "page.revision", "page.reviewState"].flatMap(
                                        (e) => (null == t.fields[e] ? [] : [t.fields[e].updatedAt]),
                                    );
                                    r.length > 0 && (e.page = { ...e.page, updatedAt: Math.max(...r) });
                                }
                                if (null != e.task && null == t.card) {
                                    let r = [
                                        "task.title",
                                        "task.status",
                                        "task.summary",
                                        "task.branch",
                                        "task.pullRequest.title",
                                        "task.pullRequest.branch",
                                        "task.pullRequest.status",
                                    ].flatMap((e) => (null == t.fields[e] ? [] : [t.fields[e].updatedAt]));
                                    r.length > 0 && (e.task = { ...e.task, updatedAt: Math.max(...r) });
                                }
                                if (e.task?.cardStatus != null) {
                                    let s = t.taskCardState;
                                    t.taskCardState =
                                        s?.status === e.task.cardStatus
                                            ? s
                                            : {
                                                  status: e.task.cardStatus,
                                                  changedAt:
                                                      e.task.cardUpdatedAt ??
                                                      t.fields["task.cardStatus"]?.updatedAt ??
                                                      r.updatedAt,
                                              };
                                }
                            })(I, g, f),
                            "scheduled_run" === t.kind && null != t.scheduledRun)
                        ) {
                            let e = l.find((e) => e.key === t.scheduledRun.key);
                            null != e && (I = { ...I, ...(0, b.BV)(e, a) });
                        }
                        r.set(h, I);
                        let A = i.previousPullRequestTitles?.[h];
                        (null != A &&
                            (g.previousTitles = [...(g.previousTitles ?? []), ...A]
                                .filter(
                                    (e, t, r) =>
                                        r.findIndex((t) => {
                                            let { title: r } = t;
                                            return r === e.title;
                                        }) === t,
                                )
                                .slice(-20)),
                            (s[h] = g));
                    }
                })(
                    {
                        previous: e,
                        observation: t,
                        threadId: a,
                        scheduledRuns: i,
                        links: S,
                        linkMetadata: h,
                        pageMentions: f,
                        prMentions: I,
                        suppressed: u,
                        allowedSource: c,
                    },
                    y,
                ),
                { links: S, linkMetadata: h }
            );
        })(e, t, P, _, a),
        { linkMetadata: x } = j,
        q = (function (e, t) {
            let r = { ...e?.groupMetadata },
                s = new Map(e?.artifactGroups.map((e) => [e.messageId, { ...e, artifacts: (0, u.tk)(e.artifacts) }]));
            for (let { group: e, sourceUpdatedAt: n } of t.artifactGroups ?? []) {
                let t = { messageId: e.messageId, updatedAt: n },
                    a = (0, d.OO)(r[e.messageId], t, e.createdAt),
                    l = s.get(e.messageId),
                    i = new Map(l?.artifacts.map((e) => [e.id, e]));
                for (let r of e.artifacts)
                    i.set(r.id, (0, d.Le)(i.get(r.id), r, a, t, { prefix: `artifacts.${r.id}.` }));
                let o = (0, d.Le)(l, { ...e, artifacts: [] }, a, t),
                    c = new Map();
                for (let [e, t] of Object.entries(a.fields)) {
                    let r = /^artifacts\.([^.]+)\./.exec(e)?.[1];
                    null != r && c.set(r, Math.max(c.get(r) ?? 0, t.updatedAt));
                }
                (s.set(e.messageId, {
                    ...o,
                    artifacts: (0, u.tk)([...i.values()]).sort((e, t) => {
                        let r = (c.get(t.id) ?? 0) - (c.get(e.id) ?? 0);
                        return 0 === r ? t.createdAt - e.createdAt : r;
                    }),
                }),
                    (r[e.messageId] = a));
            }
            return { groups: s, groupMetadata: r };
        })(e, t),
        $ = (function (e, t, r) {
            let { candidates: s, suppressed: a } = t,
                l = new Map();
            for (let e of s) {
                if (!a.has(e.messageId) || !r(e)) continue;
                let t = (0, n.Jr)(e.url),
                    s = l.get(t);
                (null == s || (e.context?.updatedAt ?? e.createdAt) >= (s.context?.updatedAt ?? s.createdAt)) &&
                    l.set(t, e);
            }
            let i = [...l.values()].slice(-32),
                u = (0, f.Ad)(e?.threadLinks, i);
            return { controlPanelLinks: i, threadLinks: u };
        })(e, P, O),
        L = (function (e, t, r, s, n) {
            let { suppressed: a, scheduleNoticeIds: l } = r,
                { links: i, linkMetadata: u } = t;
            for (let [t, r] of i) {
                let s = u[t],
                    n = s?.card;
                null != n ? i.set(t, (0, d.iJ)(r, n)) : i.set(t, (0, d.ku)(r, s, e?.trackedPullRequests?.[t] === !0));
            }
            for (let [e, t] of i) i.set(e, (0, v.aN)((0, g.dR)(t, u[e]), u[e], n));
            let c = [...i.values()]
                .filter(
                    (e) =>
                        !a.has(e.messageId) &&
                        s(e) &&
                        !("scheduled_run" !== e.kind && l.has(e.messageId) && (0, b.F2)(e.url)),
                )
                .sort((e, t) => {
                    let r = u[(0, o.So)(t)].sourceUpdatedAt - u[(0, o.So)(e)].sourceUpdatedAt;
                    return 0 !== r
                        ? r
                        : t.messageId.length === e.messageId.length
                          ? t.messageId.localeCompare(e.messageId)
                          : t.messageId.length - e.messageId.length;
                })
                .slice(0, 200);
            for (let t of c) {
                var p;
                let r = (0, o.So)(t),
                    s = (0, o.Pe)(t),
                    n = e?.linkMetadata[r]?.state,
                    a =
                        "task" === (p = t).kind
                            ? "task.status"
                            : "pull_request" === p.kind
                              ? "pullRequest.status"
                              : void 0,
                    l = (null == a ? void 0 : u[r].fields[a]?.updatedAt) ?? (0, o.wf)(t, { linkMetadata: u });
                u[r] = { ...u[r], state: n?.value === s ? n : { value: s, changedAt: l } };
            }
            return c;
        })(e, j, P, O, a),
        D = (function (e, t) {
            let { groups: r, groupMetadata: s } = e,
                n = 200,
                a = [...r.values()]
                    .filter((e) => !t.has(e.messageId))
                    .sort((e, t) => s[t.messageId].sourceUpdatedAt - s[e.messageId].sourceUpdatedAt)
                    .flatMap((e) => {
                        let t = e.artifacts.slice(0, n);
                        return ((n -= t.length), 0 === t.length ? [] : [{ ...e, artifacts: t }]);
                    });
            for (let e of a) {
                let t = e.artifacts.map((e) => {
                        let { id: t } = e;
                        return `artifacts.${t}.`;
                    }),
                    r = s[e.messageId];
                s[e.messageId] = {
                    ...r,
                    fields: Object.fromEntries(
                        Object.entries(r.fields).filter((e) => {
                            let [r] = e;
                            return !r.startsWith("artifacts.") || t.some((e) => r.startsWith(e));
                        }),
                    ),
                };
            }
            return { artifactGroups: a, groupMetadata: s };
        })(q, P.suppressed),
        N =
            ((c = e),
            (y = t),
            (w = P.suppressed),
            (0, A.f_)(c?.buildOverrideMessages, [
                ...(null == (M = c) || M.version >= 7 || null != M.buildOverrideMessages
                    ? []
                    : M.links.flatMap((e) => {
                          if ("build_override" !== e.kind || null == e.branch) return [];
                          let t = M.linkMetadata[(0, o.So)(e)]?.sourceUpdatedAt ?? e.createdAt;
                          return [
                              {
                                  messageId: e.messageId,
                                  updatedAt: t,
                                  pushes: [],
                                  overrides: [
                                      {
                                          tracking: "branch",
                                          branch: e.branch,
                                          url: e.url,
                                          messageId: e.messageId,
                                          updatedAt: t,
                                          behind: 0,
                                      },
                                  ],
                              },
                          ];
                      })),
                ...(y.buildOverrideMessages ?? []),
            ]).filter((e) => !w.has(e.messageId))),
        U = (function (e) {
            let {
                    previous: t,
                    observation: r,
                    now: s,
                    threadId: a,
                    messageAuthors: l,
                    retainedLinks: u,
                    linkMetadata: c,
                    buildOverrideMessages: p,
                } = e,
                { panelIds: h, scheduledRunMessages: f, scheduledRuns: g } = e.sources,
                { controlPanelLinks: m, threadLinks: v } = e.threadLinks,
                { artifactGroups: b, groupMetadata: k } = e.artifacts;
            return {
                ...(function (e, t, r) {
                    let s = [];
                    if (null != e && e.version < 20)
                        for (let t of e.links) {
                            let r = e.linkMetadata[(0, o.So)(t)]?.card;
                            null != r && s.push({ link: (0, d.iJ)(t, r), sourceUpdatedAt: r.updatedAt });
                        }
                    return (0, S.fO)(e, { ...t, links: [...s, ...(t.links ?? [])] }, r);
                })(t, r, s),
                version: 22,
                ...(t?.deletedMessageIds == null ? {} : { deletedMessageIds: t.deletedMessageIds }),
                ...(t?.messageRecords == null ? {} : { messageRecords: t.messageRecords }),
                entityHistory: {
                    ...t?.entityHistory,
                    ...Object.fromEntries(
                        u.map((e) => {
                            let r = (0, o.So)(e),
                                s = c[r],
                                n = t?.entityHistory?.[r],
                                a = [
                                    ...new Map(
                                        [...(n?.previousBaseBranches ?? []), ...(s.previousBaseBranches ?? [])].map(
                                            (e) => [e.branch, e],
                                        ),
                                    ).values(),
                                ],
                                l =
                                    n?.originalBaseBranch ??
                                    [...(s.previousBaseBranches ?? [])].sort((e, t) => e.changedAt - t.changedAt)[0]
                                        ?.branch ??
                                    e.pullRequest?.baseBranch;
                            return [
                                r,
                                {
                                    firstSeenAt: Math.min(s.firstSeenAt, n?.firstSeenAt ?? 1 / 0),
                                    ...(0 === a.length ? {} : { previousBaseBranches: a }),
                                    ...(null == l ? {} : { originalBaseBranch: l }),
                                },
                            ];
                        }),
                    ),
                },
                ...((a ?? t?.threadId) == null ? {} : { threadId: a ?? t?.threadId }),
                messageAuthors: Object.fromEntries(Object.entries(l).slice(-2e3)),
                controlPanelMessageIds: [...h]
                    .sort((e, t) => (e.length === t.length ? e.localeCompare(t) : e.length - t.length))
                    .slice(-256),
                threadLinks: v,
                controlPanelLinks: m,
                earlierChoices: Object.fromEntries([
                    ...Object.entries(t?.earlierChoices ?? {}).filter((e) => {
                        let [t] = e;
                        return !u.some((e) => (0, o.So)(e) === t);
                    }),
                    ...u.flatMap((e) => {
                        let r = (0, o.So)(e),
                            s = t?.earlierChoices?.[r];
                        return ("pull_request" === e.kind && (0, o.JA)(e, t)) || s?.state === (0, o.Pe)(e)
                            ? [[r, s]]
                            : [];
                    }),
                ]),
                trackedPullRequests: { ...t?.trackedPullRequests },
                scheduledRunMessages: f,
                hasActiveSchedule: g.some((e) => "active" === e.state),
                expandedEarlier: { ...t?.expandedEarlier },
                expandedSections: { ...t?.expandedSections },
                links: u,
                artifactGroups: b,
                buildOverrideMessages: p,
                buildOverrides: (0, A.y6)(
                    p,
                    u.filter(
                        (e) => "pull_request" !== e.kind || (null != e.pullRequest && (0, i.ci)(e.pullRequest, t)),
                    ),
                ),
                linkMetadata: Object.fromEntries(
                    u.map((e) => {
                        let t = (0, o.So)(e),
                            r = c[t];
                        return [
                            t,
                            {
                                ...r,
                                fields: Object.fromEntries(
                                    Object.entries(r.fields).filter((e) => {
                                        let [t] = e;
                                        return "commit" !== t && !t.startsWith("commit.");
                                    }),
                                ),
                            },
                        ];
                    }),
                ),
                groupMetadata: Object.fromEntries(b.map((e) => [e.messageId, k[e.messageId]])),
                lastAccessedAt: t?.lastAccessedAt ?? s,
                dismissedUrls: Object.fromEntries(
                    Object.entries(t?.dismissedUrls ?? {}).map((e) => {
                        let [t, r] = e;
                        return [(0, n.Jr)(t), r];
                    }),
                ),
            };
        })({
            previous: e,
            observation: t,
            now: r,
            threadId: a,
            messageAuthors: E,
            sources: P,
            threadLinks: $,
            artifacts: D,
            retainedLinks: L,
            linkMetadata: x,
            buildOverrideMessages: N,
        }),
        B = (0, l.vL)(U, R);
    return (function (e, t) {
        if (null == e || !Array.isArray(e.links)) return t;
        if (p()(e, t)) return e;
        let r = new Map();
        for (let t of e.links) {
            if ("string" != typeof t?.url) continue;
            let e = r.get(t.url);
            (null == e && ((e = []), r.set(t.url, e)), e.push(t));
        }
        let s = t.links.map((e) => r.get(e.url)?.find((t) => p()(t, e)) ?? e),
            n = e.linkMetadata ?? {},
            a = Object.fromEntries(
                Object.entries(t.linkMetadata).map((e) => {
                    let [t, r] = e,
                        s = n[t];
                    return [t, null != s && p()(s, r) ? s : r];
                }),
            ),
            l = s.length === e.links.length && s.every((t, r) => t === e.links[r]),
            i =
                Object.keys(a).length === Object.keys(n).length &&
                Object.entries(a).every((e) => {
                    let [t, r] = e;
                    return r === n[t];
                });
        return { ...t, links: l ? e.links : s, linkMetadata: i ? n : a };
    })(C, null != e && (0, s.isEqual)(e, B) ? e : { ...B, lastAccessedAt: r });
}
function w(e) {
    return {
        previousPullRequestTitles: Object.fromEntries(
            e.map((e) => [
                `pr:${e.owner.toLowerCase()}/${e.repo.toLowerCase()}#${e.number}`,
                (0, a.Zn)(e.titleSource) > 0 ? e.previousTitles : [],
            ]),
        ),
        links: e.map((e) => ({
            link: {
                kind: "pull_request",
                url: e.url,
                messageId: e.messageId,
                createdAt: e.firstSeenAt,
                title: e.title,
                branch: e.branch,
                pullRequest: {
                    owner: e.owner,
                    repo: e.repo,
                    number: e.number,
                    url: e.url,
                    title: e.title,
                    titleSource: e.titleSource,
                    cardBacked: e.cardBacked,
                    cardMessageId: e.cardMessageId,
                    cardChannelId: e.cardChannelId,
                    latestMentionMessageId: e.latestMentionMessageId,
                    latestMentionChannelId: e.latestMentionChannelId,
                    latestMentionAt: e.latestMentionAt,
                    branchSource: e.branchSource,
                    branch: e.branch,
                    baseBranch: e.baseBranch,
                    headSha: e.headSha,
                    cardText: e.cardText,
                    diffstat: e.diffstat,
                    status: e.status ?? ("unknown" === e.state ? void 0 : e.mergeReady ? "merge_ready" : e.state),
                    statusSource: e.statusSource,
                },
            },
            sourceUpdatedAt: e.sourceUpdatedAt ?? e.updatedAt,
            fieldSources:
                e.fieldUpdatedAt?.status == null
                    ? void 0
                    : { "pullRequest.status": { messageId: e.messageId, updatedAt: e.fieldUpdatedAt.status } },
        })),
    };
}
function M(e, t) {
    return (t?.links ?? []).flatMap((r) => {
        if ("pull_request" !== r.kind || null == r.pullRequest || !(0, a.dx)(r, e)) return [];
        let s = r.pullRequest,
            n = t.linkMetadata[(0, o.So)(r)],
            l =
                "open" === s.status || "draft" === s.status || "merged" === s.status || "closed" === s.status
                    ? s.status
                    : "merge_ready" === s.status || "merge_queue" === s.status || "ci_failed" === s.status
                      ? "open"
                      : "unknown";
        return [
            {
                ...s,
                id: s.url.toLowerCase(),
                state: l,
                mergeReady: "merge_ready" === s.status,
                threadId: e,
                messageId: r.messageId,
                sourceUpdatedAt: n.fields["pullRequest.status"]?.updatedAt ?? n.sourceUpdatedAt,
                fieldUpdatedAt: {
                    title: n.fields["pullRequest.title"]?.updatedAt,
                    branch: n.fields["pullRequest.branch"]?.updatedAt,
                    status: n.fields["pullRequest.status"]?.updatedAt,
                },
                firstSeenAt: n.firstSeenAt,
                updatedAt: n.sourceUpdatedAt,
                previousTitles: n.previousTitles ?? [],
            },
        ];
    });
}
function R(e, t) {
    let r = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        s = arguments.length > 3 ? arguments[3] : void 0,
        a = new Set(
            e
                .map((e) => ({
                    kind: "pull_request",
                    url: e.url,
                    pullRequest: {
                        ...t?.links.find((t) => t.url.toLowerCase() === e.url.toLowerCase())?.pullRequest,
                        ...e,
                    },
                    messageId: t?.links.find((t) => t.url.toLowerCase() === e.url.toLowerCase())?.messageId ?? "",
                    createdAt: 0,
                }))
                .filter(
                    (e) =>
                        null != e.pullRequest &&
                        (0, i.ci)(e.pullRequest, t) &&
                        t?.dismissedUrls?.[(0, n.Jr)(e.url)] == null &&
                        s?.get((0, o.So)(e)) !== "removed",
                )
                .filter((e) => r || ("active" === (0, o.pY)(e, t) && s?.get((0, o.So)(e)) !== "earlier"))
                .map((e) => e.url.toLowerCase()),
        );
    function l(e) {
        return +("pr_card" === e.titleSource || "pr_card" === e.statusSource);
    }
    function u(e) {
        let r =
            t?.linkMetadata[
                (0, o.So)({ kind: "pull_request", url: e.url, pullRequest: e, messageId: "", createdAt: 0 })
            ];
        return Math.max(
            r?.fields["pullRequest.title"]?.updatedAt ?? 0,
            r?.fields["pullRequest.status"]?.updatedAt ?? 0,
        );
    }
    return e
        .filter((e) => a.has(e.url.toLowerCase()))
        .sort((e, t) => {
            function r(e) {
                return "draft" === e.status ? 1 : "merged" === e.status ? 2 : 3 * ("closed" === e.status);
            }
            let s = r(e) - r(t),
                n = 0 !== s ? s : l(t) - l(e);
            return 0 !== n ? n : u(t) - u(e);
        });
}
function C(e, t, r) {
    return R(e, t, !0, r).find((e) => {
        let s = (0, o.pY)({ kind: "pull_request", url: e.url, pullRequest: e, messageId: "", createdAt: 0 }, t);
        return r?.get((0, i.Q_)(e)) !== "earlier" && ("active" === s || "merged" === s);
    });
}
