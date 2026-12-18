r.d(t, { J: () => S, Q: () => y });
var s = r(522847),
    n = r(952604),
    a = r(665043),
    l = r(710834),
    i = r(468164),
    u = r(269082),
    d = r(790031);
r(964725);
var o = r(731420),
    c = r(36300),
    p = r(989388),
    h = r(609959),
    f = r(896168),
    g = r(487093),
    m = r(941128),
    v = r(34006),
    b = r(605910),
    k = r(617608),
    I = r(947918),
    A = r(686037);
function S(e) {
    return {
        version: 3,
        users: Object.fromEntries(
            Object.entries(e?.users ?? {}).map((t) => {
                let [r, S] = t;
                return [
                    r,
                    (function (e, t) {
                        let r = (0, v.RL)(e.config).config;
                        if (null != e.config && null == r)
                            throw Error("Could not read the saved Cap configuration. The original copy was kept.");
                        let S = (function (e, t) {
                                let r = Object.fromEntries(
                                    Object.entries(e.threadDetails ?? {}).map((r) => {
                                        let [p, h] = r;
                                        if (
                                            22 === h.version &&
                                            0 === h.links.length &&
                                            0 === h.artifactGroups.length &&
                                            0 === Object.keys(h.messageRecords ?? {}).length &&
                                            0 === Object.keys(h.deletedMessageIds ?? {}).length &&
                                            0 === Object.keys(e.threadSummaries?.[p]?.deletedMessageIds ?? {}).length &&
                                            (h.scheduledRunMessages?.length ?? 0) === 0 &&
                                            (h.buildOverrideMessages?.length ?? 0) === 0
                                        )
                                            return [p, h];
                                        let f = (function (e) {
                                                var t, r, p, h, f, g, m;
                                                let v,
                                                    b,
                                                    k =
                                                        arguments.length > 1 && void 0 !== arguments[1]
                                                            ? arguments[1]
                                                            : (0, n.l3)(),
                                                    I = arguments.length > 2 ? arguments[2] : void 0,
                                                    A = { sourceConfig: k };
                                                e.version < 22 &&
                                                    ((t = A),
                                                    (b = [
                                                        ...e.links.map((t) => {
                                                            let r = e.linkMetadata[(0, u.So)(t)],
                                                                s = (0, d.ku)(t, r, !1);
                                                            return {
                                                                link: s,
                                                                summary: e.messageRecords?.[s.messageId]?.summary,
                                                                updatedAt: r?.sourceUpdatedAt ?? s.createdAt,
                                                            };
                                                        }),
                                                        ...Object.values(e.messageRecords ?? {}).flatMap((e) =>
                                                            (e.details?.links ?? []).map((t) => ({
                                                                link: t.link,
                                                                summary: e.summary,
                                                                updatedAt: t.sourceUpdatedAt,
                                                            })),
                                                        ),
                                                    ].flatMap((t) => {
                                                        let { link: r, summary: s, updatedAt: n } = t;
                                                        if (e.deletedMessageIds?.[r.messageId] != null) return [];
                                                        let a = (0, l.xP)(r, s, k);
                                                        return a === r ? [] : [{ link: a, sourceUpdatedAt: n }];
                                                    })),
                                                    (A = { ...t, links: [...b, ...(t.links ?? [])] }));
                                                let S = (0, o.x)(e, A, I),
                                                    y =
                                                        ((r = e).version < 22 &&
                                                            (r = (function (e, t) {
                                                                let { allowedSource: r } = t;
                                                                return {
                                                                    ...e,
                                                                    links: e.links.filter(r).map(s.Xy),
                                                                    controlPanelLinks: e.controlPanelLinks?.map(s.Xy),
                                                                    linkMetadata: Object.fromEntries(
                                                                        Object.entries(e.linkMetadata).map((e) => {
                                                                            let [t, r] = e;
                                                                            return [
                                                                                t,
                                                                                {
                                                                                    ...r,
                                                                                    card: (function (e) {
                                                                                        let t;
                                                                                        if (null != e)
                                                                                            return (
                                                                                                null != e.context &&
                                                                                                    (t = (0, s.Xy)({
                                                                                                        kind: "other",
                                                                                                        url: "",
                                                                                                        messageId:
                                                                                                            e.messageId,
                                                                                                        createdAt:
                                                                                                            e.createdAt ??
                                                                                                            0,
                                                                                                        context:
                                                                                                            e.context,
                                                                                                    }).context),
                                                                                                { ...e, context: t }
                                                                                            );
                                                                                    })(r.card),
                                                                                },
                                                                            ];
                                                                        }),
                                                                    ),
                                                                };
                                                            })(r, S)),
                                                        r.version < 21 &&
                                                            (r = (function (e) {
                                                                function t(e) {
                                                                    return (
                                                                        null != e &&
                                                                        (null == e.type || null == e.revision)
                                                                    );
                                                                }
                                                                return {
                                                                    ...e,
                                                                    links: e.links.map((e) =>
                                                                        t(e.page)
                                                                            ? {
                                                                                  ...e,
                                                                                  page: {
                                                                                      ...e.page,
                                                                                      cardMessageId: void 0,
                                                                                      typeVersion: void 0,
                                                                                  },
                                                                              }
                                                                            : e,
                                                                    ),
                                                                    linkMetadata: Object.fromEntries(
                                                                        Object.entries(e.linkMetadata).map((e) => {
                                                                            let [r, s] = e;
                                                                            return [
                                                                                r,
                                                                                t(s.card?.page)
                                                                                    ? {
                                                                                          ...s,
                                                                                          card: void 0,
                                                                                          fields: Object.fromEntries(
                                                                                              Object.entries(
                                                                                                  s.fields,
                                                                                              ).filter((e) => {
                                                                                                  let [t] = e;
                                                                                                  return !t.startsWith(
                                                                                                      "page.",
                                                                                                  );
                                                                                              }),
                                                                                          ),
                                                                                      }
                                                                                    : s,
                                                                            ];
                                                                        }),
                                                                    ),
                                                                };
                                                            })(r)),
                                                        (p = r).version < 17 &&
                                                            (p = (function (e, t) {
                                                                let {
                                                                    allowedSource: r,
                                                                    messageAuthors: s,
                                                                    botId: n,
                                                                } = t;
                                                                return {
                                                                    ...e,
                                                                    links: e.links.filter(
                                                                        (t) =>
                                                                            !!r(t) &&
                                                                            (null == n ||
                                                                                (s[t.messageId] ??
                                                                                    t.sourceAuthorId ??
                                                                                    t.context?.authorId) === n ||
                                                                                ("pull_request" === t.kind
                                                                                    ? t.pullRequest?.cardBacked ===
                                                                                          !0 ||
                                                                                      (null != t.pullRequest &&
                                                                                          e.trackedPullRequests?.[
                                                                                              (0, i.Q_)(t.pullRequest)
                                                                                          ] === !0)
                                                                                    : ![
                                                                                          "other",
                                                                                          "repository",
                                                                                          "page",
                                                                                      ].includes(t.kind))),
                                                                    ),
                                                                };
                                                            })(p, S)),
                                                        p.version < 15 &&
                                                            ((v = new Set(
                                                                (h = p).links
                                                                    .filter((e) => e.task?.cardStatus === "running")
                                                                    .map(u.So),
                                                            )),
                                                            (p = {
                                                                ...h,
                                                                links: h.links.map((e) =>
                                                                    e.task?.cardStatus !== "running"
                                                                        ? e
                                                                        : {
                                                                              ...e,
                                                                              task: {
                                                                                  ...e.task,
                                                                                  cardStatus: void 0,
                                                                                  status: "idle",
                                                                              },
                                                                          },
                                                                ),
                                                                linkMetadata: Object.fromEntries(
                                                                    Object.entries(h.linkMetadata).map((e) => {
                                                                        let [t, r] = e;
                                                                        if (!v.has(t)) return [t, r];
                                                                        let s = { ...r.fields };
                                                                        return (
                                                                            delete s["task.status"],
                                                                            delete s["task.cardStatus"],
                                                                            delete s["task.cardUpdatedAt"],
                                                                            [
                                                                                t,
                                                                                {
                                                                                    ...r,
                                                                                    fields: s,
                                                                                    taskCardState: void 0,
                                                                                },
                                                                            ]
                                                                        );
                                                                    }),
                                                                ),
                                                            })),
                                                        p.version < 8 &&
                                                            (p = {
                                                                ...(f = p),
                                                                links: f.links.map((e) =>
                                                                    null == e.pullRequest
                                                                        ? { ...e }
                                                                        : (0, l.Zn)(e.pullRequest.titleSource) > 0
                                                                          ? {
                                                                                ...e,
                                                                                title: e.pullRequest.title,
                                                                                pullRequest: e.pullRequest,
                                                                            }
                                                                          : {
                                                                                ...e,
                                                                                title: void 0,
                                                                                pullRequest: {
                                                                                    ...e.pullRequest,
                                                                                    title: void 0,
                                                                                    titleSource: void 0,
                                                                                },
                                                                            },
                                                                ),
                                                                linkMetadata: Object.fromEntries(
                                                                    Object.entries(f.linkMetadata).map((e) => {
                                                                        let [t, r] = e;
                                                                        return [
                                                                            t,
                                                                            t.startsWith("pr:")
                                                                                ? { ...r, previousTitles: [] }
                                                                                : r,
                                                                        ];
                                                                    }),
                                                                ),
                                                            }),
                                                        p.version < 10 &&
                                                            (p = (function (e, t) {
                                                                let { threadId: r } = t;
                                                                return {
                                                                    ...e,
                                                                    links: e.links.map((t) => ({
                                                                        ...(0, a.J0)(t),
                                                                        channelId: t.channelId ?? r,
                                                                        messageId:
                                                                            t.messageId ??
                                                                            e?.linkMetadata[(0, u.So)(t)]
                                                                                ?.lastSeenMessageId,
                                                                    })),
                                                                };
                                                            })(p, S)),
                                                        p.version < 11 &&
                                                            (p = {
                                                                ...(g = p),
                                                                links: g.links.map((e) =>
                                                                    null == e.pullRequest ||
                                                                    null != e.pullRequest.statusSource
                                                                        ? e
                                                                        : {
                                                                              ...e,
                                                                              pullRequest: {
                                                                                  ...e.pullRequest,
                                                                                  status: void 0,
                                                                              },
                                                                          },
                                                                ),
                                                            }),
                                                        p.version < 12 &&
                                                            (p = {
                                                                ...(m = p),
                                                                links: m.links.map((e) =>
                                                                    null == e.pullRequest ||
                                                                    (null != e.pullRequest.statusSource &&
                                                                        "thread" !== e.pullRequest.statusSource)
                                                                        ? e
                                                                        : {
                                                                              ...e,
                                                                              pullRequest: {
                                                                                  ...e.pullRequest,
                                                                                  status: void 0,
                                                                                  statusSource: void 0,
                                                                              },
                                                                          },
                                                                ),
                                                            }),
                                                        p);
                                                return (0, c.$j)(y, A, e.lastAccessedAt, I);
                                            })(h, t, p),
                                            g = {
                                                ...f.deletedMessageIds,
                                                ...e.threadSummaries?.[p]?.deletedMessageIds,
                                            };
                                        return [
                                            p,
                                            (0, I.y)({
                                                record: f,
                                                messages: Object.values((0, I.Z)(f)),
                                                deleted: Object.keys(g),
                                                threadId: p,
                                                now: h.lastAccessedAt,
                                                sourceConfig: t,
                                            }).record,
                                        ];
                                    }),
                                );
                                for (let [t, s] of Object.entries(e.threadPullRequests ?? {}))
                                    r[t] = (0, c.$j)(r[t], (0, c.or)(s), e.updatedAt ?? 0);
                                return r;
                            })(e, r),
                            y = (function (e, t) {
                                let r = (0, f.X6)(
                                    Object.fromEntries(
                                        Object.entries(e.githubTitleCache ?? {}).map((e) => {
                                            let [t, r] = e;
                                            return [
                                                t,
                                                {
                                                    ...r,
                                                    title: r.title.slice(0, 300),
                                                    ...(null == r.pullRequest
                                                        ? {}
                                                        : {
                                                              pullRequest: {
                                                                  ...r.pullRequest,
                                                                  link: (0, s.Xy)(r.pullRequest.link),
                                                              },
                                                          }),
                                                },
                                            ];
                                        }),
                                    ),
                                    Object.values(t),
                                    e.updatedAt ?? 0,
                                    Object.entries(t).flatMap((e) => {
                                        let [t, r] = e;
                                        return (0, g.zD)(t, r);
                                    }),
                                );
                                for (let e of Object.keys(t)) t[e] = (0, f.vL)(t[e], r);
                                return r;
                            })(e, S),
                            w = Object.fromEntries(
                                [
                                    ...new Set([
                                        ...Object.keys(e.threadSummaries ?? {}),
                                        ...Object.keys(e.statusObservations ?? {}),
                                    ]),
                                ].map((t) => [
                                    t,
                                    (0, A.z_)(
                                        e.threadSummaries?.[t],
                                        [],
                                        Object.keys(S[t]?.deletedMessageIds ?? {}),
                                        e.statusObservations?.[t],
                                    ),
                                ]),
                            ),
                            { archiveBackfillAt: M, archivedBackfillAt: R, ...C } = e;
                        return {
                            ...b.Jo,
                            ...C,
                            stackNames: (0, m.Ip)(e.stackNames),
                            projectContextDeliveries: Object.fromEntries(
                                Object.entries(e.projectContextDeliveries ?? {}).map((e) => {
                                    let [t, r] = e;
                                    return [
                                        t,
                                        {
                                            ...r,
                                            forwardedMessageContext:
                                                (0, k.w)(r.forwardedMessageContext ?? null) ?? void 0,
                                        },
                                    ];
                                }),
                            ),
                            homeDraft:
                                null == C.homeDraft
                                    ? void 0
                                    : { ...C.homeDraft, messageContext: (0, k.w)(C.homeDraft.messageContext) },
                            explicitThreadProjects:
                                e.explicitThreadProjects ??
                                Object.fromEntries(Object.keys(e.threadProjects ?? {}).map((e) => [e, !0])),
                            listDensity:
                                1 === e.listDensityVersion && "default" === e.listDensity ? "default" : "compact",
                            listDensityVersion: 1,
                            codeReferenceSort: ["grouped", "newest", "oldest"].includes(e.codeReferenceSort ?? "")
                                ? e.codeReferenceSort
                                : "grouped",
                            projectStyle:
                                0 === e.projectStyle || 1 === e.projectStyle || 2 === e.projectStyle
                                    ? e.projectStyle
                                    : void 0,
                            historySettings: (0, h.tV)(e.historySettings),
                            defaultSendMode:
                                "private" === e.defaultSendMode || "thread" === e.defaultSendMode
                                    ? e.defaultSendMode
                                    : "first",
                            channelSendModesVersion: 1,
                            channelSendModes: Object.fromEntries(
                                Object.entries(e.channelSendModes ?? {}).filter((t) => {
                                    let [, r] = t;
                                    return (
                                        ["first", "thread", "private"].includes(r) &&
                                        (1 === e.channelSendModesVersion ||
                                            r !== ("thread" === e.defaultSendMode ? "thread" : "first"))
                                    );
                                }),
                            ),
                            config: r,
                            channels: [...new Map((e.channels ?? []).map((e) => [e.channelId, e])).values()],
                            githubTitleCache: y,
                            threadSummaries: w,
                            statusObservations: Object.fromEntries(
                                Object.entries(w).map((e) => {
                                    let [t, r] = e;
                                    return [t, r.observation];
                                }),
                            ),
                            threadDetails: (0, p.n)(S),
                            threadPullRequests: {},
                            projects: (e.projects ?? []).map((e, t) => ({
                                ...b.yM,
                                createdAt: 0,
                                updatedAt: 0,
                                orderKey: (0, b.on)(t),
                                includeAutoContext: !0,
                                mutedUntil: null,
                                archivedAt: null,
                                ...e,
                            })),
                            threadOrderKeys:
                                3 === t && null != e.threadOrderKeys
                                    ? e.threadOrderKeys
                                    : Object.fromEntries((e.threadOrder ?? []).map((e, t) => [e, (0, b.on)(t)])),
                        };
                    })(S, e?.version),
                ];
            }),
        ),
    };
}
function y(e, t) {
    if (e === t) return e;
    let r = (0, h.tV)(e.historySettings),
        s = t?.historySettings?.maxEvents !== r.maxEvents || t?.historySettings?.days !== r.days;
    if (!s && e.threadDetails === t?.threadDetails) return e;
    let n = Date.now();
    return {
        ...e,
        historySettings: r,
        threadDetails: Object.fromEntries(
            Object.entries(e.threadDetails).map((e) => {
                let [a, l] = e;
                return [a, s || l !== t?.threadDetails[a] ? { ...l, ...(0, h.dV)(l, n, r) } : l];
            }),
        ),
    };
}
