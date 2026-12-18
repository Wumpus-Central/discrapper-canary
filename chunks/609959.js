(r.d(t, { tV: () => d, fO: () => p, dV: () => c }), r(134528), r(947204), r(321073));
var s = r(151754),
    n = r.n(s),
    a = r(661191);
let l = new Map([
        ["running", { kind: "task_started", label: "Task started" }],
        ["completed", { kind: "task_finished", label: "Task finished" }],
        ["failed", { kind: "task_failed", label: "Task failed" }],
    ]),
    i = new Map([
        ["approved", { kind: "pr_approved", label: "Approved" }],
        ["changes_requested", { kind: "pr_changes_requested", label: "Changes requested" }],
        ["commented", { kind: "pr_reviewed", label: "Commented" }],
    ]),
    u = new Map([
        ["created", "schedule_created"],
        ["started", "schedule_ran"],
        ["paused", "schedule_paused"],
        ["deleted", "schedule_deleted"],
        ["removed", "schedule_deleted"],
    ]);
function d(e) {
    return {
        maxEvents: Number.isFinite(e?.maxEvents) ? Math.max(1, Math.min(500, Math.floor(e.maxEvents))) : 100,
        days: e?.days === null ? null : e?.days === 90 ? 90 : 30,
    };
}
function o(e, t) {
    let r = e?.historyEvents,
        s = t.historyEvents ?? {};
    return {
        historyEvents:
            null != r &&
            Object.keys(r).length === Object.keys(s).length &&
            Object.entries(s).every((e) => {
                let [t, s] = e;
                return r[t] === s;
            })
                ? r
                : t.historyEvents,
        historyCursors: n()(e?.historyCursors, t.historyCursors) ? e?.historyCursors : t.historyCursors,
    };
}
function c(e, t, r) {
    let s = d(r),
        n = new Map();
    for (let t of Object.values(e.historyEvents ?? {})) {
        if ("pr_opened" !== t.kind && "page_created" !== t.kind) continue;
        let e = n.get(t.artifact);
        (null == e || t.at < e.at || (t.at === e.at && t.id < e.id)) && n.set(t.artifact, t);
    }
    let a = {
        historyEvents: Object.fromEntries(
            Object.values(e.historyEvents ?? {})
                .filter((e) => ("pr_opened" !== e.kind && "page_created" !== e.kind) || n.get(e.artifact) === e)
                .filter((e) => null == s.days || e.at >= t - 864e5 * s.days)
                .sort((e, t) => (t.at === e.at ? e.id.localeCompare(t.id) : t.at - e.at))
                .slice(0, s.maxEvents)
                .map((e) => [e.id, e]),
        ),
        historyCursors: Object.fromEntries(
            Object.entries(e.historyCursors ?? {})
                .sort((e, t) => {
                    let [, r] = e,
                        [, s] = t;
                    return s.at - r.at;
                })
                .slice(0, 500)
                .map((e) => {
                    let [t, r] = e;
                    return [
                        t,
                        {
                            messageId: r.messageId,
                            at: r.at,
                            ...(null == r.status ? {} : { status: r.status }),
                            ...(null == r.base ? {} : { base: r.base }),
                            ...(null == r.revision ? {} : { revision: r.revision }),
                            ...(null == r.review ? {} : { review: r.review }),
                            ...(null == r.requestAt ? {} : { requestAt: r.requestAt }),
                        },
                    ];
                }),
        ),
    };
    return o(e, a);
}
function p(e, t, r) {
    let s = { ...e?.historyEvents },
        n = { ...e?.historyCursors },
        { emit: d, created: p } = (function (e) {
            function t(t) {
                let r = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "",
                    s = JSON.stringify([t.artifact, t.kind, t.messageId, "" !== r ? r : String(t.at)]),
                    n = e[s];
                null == n
                    ? (e[s] = { id: s, ...t })
                    : "pr_reviewed" === t.kind &&
                      "Commented" === t.label &&
                      "Commented" !== n.label &&
                      (e[s] = { ...n, label: t.label, actor: t.actor ?? n.actor });
            }
            return {
                emit: t,
                created: function (r) {
                    let s = a.default.extractTimestamp(r.messageId),
                        n = Object.values(e).find((e) => e.artifact === r.artifact && e.kind === r.kind);
                    (null != n && n.at <= s) || (null != n && delete e[n.id], t({ ...r, at: s }));
                },
            };
        })(s);
    for (let { link: e, sourceUpdatedAt: r } of [...(t.links ?? [])].sort(
        (e, t) => e.sourceUpdatedAt - t.sourceUpdatedAt,
    )) {
        let t = e.pullRequest,
            s = e.page,
            a = e.task,
            u = t?.cardMessageId ?? s?.cardMessageId ?? a?.cardMessageId;
        if (null == u) continue;
        let o = (function (e) {
            let { pullRequest: t, page: r, task: s } = e;
            return null != t
                ? `pr:${t.owner.toLowerCase()}/${t.repo.toLowerCase()}#${t.number}`
                : null != r
                  ? `page:${r.slug}`
                  : null != s
                    ? `task:${s.id}`
                    : "";
        })(e);
        if ("" === o) continue;
        let c = n[o],
            h = t?.title ?? s?.title ?? a?.title ?? e.title ?? o;
        if (
            (null != t &&
                p({
                    artifact: o,
                    category: "prs",
                    kind: "pr_opened",
                    label: "draft" === t.status ? `PR #${t.number} opened as draft` : `PR #${t.number} opened`,
                    title: h,
                    messageId: u,
                }),
            null != s &&
                p({
                    artifact: o,
                    category: "pages",
                    kind: "page_created",
                    label: "Page created",
                    title: h,
                    messageId: u,
                }),
            null != c && (BigInt(u) < BigInt(c.messageId) || (u === c.messageId && r < c.at)))
        )
            continue;
        let f = { artifact: o, old: c, title: h, messageId: u, sourceUpdatedAt: r, emit: d };
        null != t
            ? (n[o] = (function (e, t) {
                  let { artifact: r, old: s, title: n, messageId: a, sourceUpdatedAt: l, emit: u } = t,
                      d =
                          "ci_failed" === e.status || "merge_queue" === e.status || "merge_ready" === e.status
                              ? "open"
                              : e.status;
                  return (
                      (function (e, t, r) {
                          let { artifact: s, old: n, title: a, messageId: l, sourceUpdatedAt: i, emit: u } = r;
                          (n?.status === "draft" &&
                              "open" === t &&
                              u({
                                  artifact: s,
                                  category: "prs",
                                  kind: "pr_ready",
                                  label: `PR #${e.number} ready for review`,
                                  title: a,
                                  messageId: l,
                                  at: i,
                              }),
                              ((n?.status === "open" && "draft" === t) ||
                                  ((n?.status === "closed" || n?.status === "merged") &&
                                      ("open" === t || "draft" === t))) &&
                                  u({
                                      artifact: s,
                                      category: "prs",
                                      kind: "draft" === t ? "pr_draft" : "pr_reopened",
                                      label: "draft" === t ? "Converted to draft" : "Reopened",
                                      title: a,
                                      messageId: l,
                                      at: i,
                                  }),
                              ("merged" === t || "closed" === t) &&
                                  t !== n?.status &&
                                  u({
                                      artifact: s,
                                      category: "prs",
                                      kind: "merged" === t ? "pr_merged" : "pr_closed",
                                      label: `PR #${e.number} ${t}`,
                                      title: a,
                                      messageId: l,
                                      at: i,
                                  }));
                      })(e, d, t),
                      s?.base != null &&
                          null != e.baseBranch &&
                          s.base !== e.baseBranch &&
                          u(
                              {
                                  artifact: r,
                                  category: "prs",
                                  kind: "pr_retargeted",
                                  label: `PR #${e.number} retargeted to ${e.baseBranch}`,
                                  title: n,
                                  messageId: a,
                                  at: l,
                              },
                              e.baseBranch,
                          ),
                      (function (e, t) {
                          let { artifact: r, title: s, messageId: n, emit: a } = t;
                          for (let t of e.reviewActivities ?? [])
                              a({
                                  artifact: r,
                                  category: "prs",
                                  ...(i.get(t.state) ?? { kind: "pr_reviewed", label: "Review" }),
                                  title: s,
                                  messageId: n,
                                  at: t.at,
                                  actor: t.actor,
                              });
                      })(e, t),
                      { messageId: a, at: l, status: d, base: e.baseBranch ?? s?.base }
                  );
              })(t, f))
            : null != s
              ? (n[o] = (function (e, t) {
                    let { artifact: r, old: s, title: n, messageId: a, sourceUpdatedAt: l, emit: i } = t;
                    !(function (e, t) {
                        let { artifact: r, old: s, title: n, messageId: a, sourceUpdatedAt: l, emit: i } = t;
                        null != e.revision &&
                            e.revision !== s?.revision &&
                            (null != s || Number(e.revision.replace(/^v/, "")) > 1) &&
                            i(
                                {
                                    artifact: r,
                                    category: "pages",
                                    kind: "page_revision",
                                    label: `Page published ${e.revision}`,
                                    title: n,
                                    messageId: a,
                                    at: e.reviewEvidence?.publishedAt ?? l,
                                    actor: e.reviewEvidence?.publishedActor,
                                    detail: e.reviewEvidence?.publishedViaCap ? "via Cap" : void 0,
                                },
                                e.revision,
                            );
                    })(e, t);
                    let u = e.reviewEvidence?.requestedAt;
                    return (
                        "in_review" === e.reviewState &&
                            (s?.review !== "in_review" || (null != u && s.requestAt !== u)) &&
                            i(
                                {
                                    artifact: r,
                                    category: "pages",
                                    kind: "page_review_requested",
                                    label: "Page needs review",
                                    title: n,
                                    messageId: a,
                                    at: u ?? l,
                                },
                                String(u ?? e.revision ?? ""),
                            ),
                        "approved" === e.reviewState &&
                            s?.review !== "approved" &&
                            i(
                                {
                                    artifact: r,
                                    category: "pages",
                                    kind: "page_approved",
                                    label: "Page approved",
                                    ...(e.reviewEvidence?.verdictActor == null
                                        ? {}
                                        : { actor: e.reviewEvidence.verdictActor }),
                                    title: n,
                                    messageId: a,
                                    at: l,
                                },
                                e.revision,
                            ),
                        (function (e, t) {
                            let { artifact: r, old: s, title: n, messageId: a, sourceUpdatedAt: l, emit: i } = t,
                                u = [...(e.reviewEvidence?.reviews ?? [])],
                                d = e.reviewEvidence?.feedback;
                            0 === u.length &&
                                d?.state === "received" &&
                                null != d.at &&
                                null != d.actor &&
                                u.push({ at: d.at, actor: d.actor, commentCount: d.commentCount });
                            let o = u.sort((e, t) => t.at - e.at)[0],
                                c = o?.at ?? 0;
                            ("in_review" === e.reviewState &&
                                c > 0 &&
                                c >= (e.reviewEvidence?.publishedAt ?? 0) &&
                                i({
                                    artifact: r,
                                    category: "pages",
                                    kind: "page_reviewed",
                                    label: "Reviewed",
                                    title: n,
                                    messageId: a,
                                    at: c,
                                    ...(o?.actor == null ? {} : { actor: o.actor }),
                                    ...(o?.commentCount == null ? {} : { commentCount: o.commentCount }),
                                }),
                                "changes_requested" === e.reviewState &&
                                    s?.review !== "changes_requested" &&
                                    i(
                                        {
                                            artifact: r,
                                            category: "pages",
                                            kind: "page_changes_requested",
                                            label: "Changes requested",
                                            ...(e.reviewEvidence?.verdictActor == null
                                                ? {}
                                                : { actor: e.reviewEvidence.verdictActor }),
                                            title: n,
                                            messageId: a,
                                            at: e.reviewEvidence?.verdictAt ?? l,
                                        },
                                        e.revision,
                                    ));
                        })(e, t),
                        { messageId: a, at: l, revision: e.revision, review: e.reviewState, requestAt: u }
                    );
                })(s, f))
              : null != a &&
                (n[o] = (function (e, t) {
                    let { artifact: r, old: s, title: n, messageId: a, sourceUpdatedAt: i, emit: u } = t,
                        d = e.cardStatus;
                    if (d !== s?.status) {
                        let t = null == d ? void 0 : l.get(d);
                        null != t &&
                            u({
                                artifact: r,
                                category: "tasks",
                                kind: t.kind,
                                label: t.label,
                                title: n,
                                messageId: a,
                                at: e.cardUpdatedAt ?? i,
                            });
                    }
                    return { messageId: a, at: i, status: d };
                })(a, f));
    }
    for (let e of t.scheduledRunMessages ?? [])
        for (let t of e.notices) {
            let r = u.get(t.verb);
            null != r &&
                d(
                    {
                        artifact: `schedule:${t.name}`,
                        category: "schedules",
                        kind: r,
                        label: "schedule_ran" === r ? "Scheduled run started" : `Schedule ${t.verb}`,
                        title: t.name,
                        messageId: e.messageId,
                        at: t.lastStartedAt ?? e.createdAt,
                    },
                    String(t.lastStartedAt ?? ""),
                );
        }
    for (let e of t.buildOverrideMessages ?? [])
        for (let t of e.overrides)
            t.derived ||
                d({
                    artifact: `build:${t.url}`,
                    category: "builds",
                    kind: "build_posted",
                    label: "Build override posted",
                    title: t.branch,
                    messageId: e.messageId,
                    at: a.default.extractTimestamp(e.messageId),
                });
    return o(e, c({ historyEvents: s, historyCursors: n }, r, { maxEvents: 500, days: null }));
}
