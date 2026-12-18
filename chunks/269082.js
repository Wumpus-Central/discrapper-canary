var s = r(665043),
    n = r(535047);
function a(e) {
    if ("scheduled_run" === e.kind && null != e.scheduledRun) return `scheduled:${e.scheduledRun.key}`;
    if ("pull_request" === e.kind && null != e.pullRequest) {
        let { owner: t, repo: r, number: s } = e.pullRequest;
        return `pr:${t.toLowerCase()}/${r.toLowerCase()}#${s}`;
    }
    return "task" === e.kind && null != e.task
        ? `task:${e.task.id}`
        : "page" === e.kind && null != e.page
          ? `page:${e.page.slug}`
          : `${(0, s.HW)(e) ? "other" : e.kind}:${(0, s.Jr)(e.url)}`;
}
function l(e, t) {
    let r = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : a;
    return (
        e.scheduledRun?.lastUpdatedAt ??
        e.task?.updatedAt ??
        e.page?.updatedAt ??
        e.context?.updatedAt ??
        t?.linkMetadata[r(e)]?.sourceUpdatedAt ??
        e.createdAt
    );
}
function i(e) {
    return "subconversation" === e.kind
        ? `subconversation:${e.subconversation?.archived}:${e.subconversation?.left}`
        : "scheduled_run" === e.kind
          ? `scheduled:${e.scheduledRun?.state ?? "active"}`
          : "task" === e.kind
            ? `task:${e.task?.status ?? "unknown"}`
            : "pull_request" === e.kind
              ? `pr:${e.pullRequest?.status ?? "unknown"}`
              : "page" === e.kind
                ? `page:${e.page?.reviewState ?? "unknown"}:${e.page?.revision ?? ""}`
                : `${e.kind}:${e.context?.updatedAt ?? e.createdAt}:${e.expiresAt ?? ""}`;
}
function u(e, t) {
    let r = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : a,
        s = t?.earlierChoices?.[r(e)];
    if (s?.earlier !== !0) return !1;
    let n = i(e);
    return s.state === n || ("pr:merged" !== s.state && "pr:merged" !== n);
}
function d(e, t) {
    let r = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : a,
        s = e.pullRequest?.status;
    return u(e, t, r)
        ? "earlier"
        : "merged" === s
          ? "merged"
          : null != s && ["open", "draft", "merge_ready", "merge_queue", "ci_failed"].includes(s)
            ? "active"
            : "earlier";
}
r.d(
    t,
    {},
    {
        H1: function (e, t, r, u) {
            let o = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : a;
            if ("subconversation" === e.kind && (e.subconversation?.archived || e.subconversation?.left)) return !0;
            if ("pull_request" === e.kind) {
                let t = r?.earlierChoices?.[o(e)];
                return e.pullRequest?.status == null &&
                    e.pullRequest?.cardBacked !== !0 &&
                    e.pullRequest?.titleSource !== "pr_card" &&
                    r?.trackedPullRequests?.[o(e)] !== !0
                    ? t?.earlier === !0
                    : "earlier" === d(e, r, o);
            }
            let c = o(e),
                p = r?.earlierChoices?.[c];
            if (p?.state === i(e)) return p.earlier;
            function h(e) {
                return r?.linkMetadata[o(e)]?.firstSeenAt ?? e.createdAt;
            }
            if ("scheduled_run" === e.kind) return e.scheduledRun?.state === "deleted";
            if ("task" === e.kind) {
                let s = e.task?.status;
                if ("completed" !== s && "failed" !== s && "interrupted" !== s) return !1;
                let n = r?.linkMetadata[c]?.state?.changedAt ?? l(e, r, o);
                return "failed" === s || "interrupted" === s
                    ? u - n >= 864e5
                    : t.some((e) => {
                          if ("task" !== e.kind || o(e) === c) return !1;
                          let t = ["completed", "failed", "interrupted"].includes(e.task?.status ?? "")
                              ? r?.linkMetadata[o(e)]?.state?.changedAt
                              : void 0;
                          return Math.max(h(e), t ?? 0) > n;
                      }) || u - n >= 18e5;
            }
            return "page" === e.kind
                ? e.page?.reviewState !== "changes_requested" &&
                      "Cap working" !== (0, n.s)(e.page ?? {}, void 0, u).label &&
                      u - l(e, r, o) >= 864e5 &&
                      t.some((t) => "page" === t.kind && h(t) > h(e))
                : (0, s.HW)(e) && u - l(e, r, o) >= 864e5;
        },
        JA: u,
        Pe: i,
        SB: function (e) {
            return "scheduled_run" === e.kind ? a(e) : (0, s.Jr)(e.url);
        },
        So: a,
        pY: d,
        wf: l,
    },
);
