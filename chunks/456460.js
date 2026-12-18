(r(134528), r(947204), r(321073));
var s = r(276921);
let n = [
        { id: "prs", label: "PRs" },
        { id: "pages", label: "Pages" },
        { id: "schedules", label: "Schedules" },
        { id: "tasks", label: "Tasks" },
    ],
    a = ["prs", "pages", "schedules"];
function l(e) {
    return [...e].sort((e, t) => (t.at !== e.at ? t.at - e.at : e.id.localeCompare(t.id)));
}
function i(e) {
    let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : (0, s.m)(e);
    switch (e.kind) {
        case "pr_opened":
            return !0 === t.openedAsDraft ? "draft" : "open";
        case "pr_ready":
        case "pr_reopened":
            return "open";
        case "pr_draft":
            return "draft";
        case "pr_merged":
            return "merged";
        case "pr_closed":
            return "closed";
        default:
            return;
    }
}
r.d(
    t,
    {},
    {
        A4: function (e) {
            return {
                view: e?.view === "timeline" ? "timeline" : "summary",
                categories: Array.isArray(e?.categories)
                    ? n
                          .filter((t) => {
                              let { id: r } = t;
                              return e.categories.includes(r);
                          })
                          .map((e) => {
                              let { id: t } = e;
                              return t;
                          })
                    : a,
            };
        },
        Kf: function (e) {
            let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : (0, s.m)(e);
            switch (e.kind) {
                case "pr_opened":
                    return {
                        label: !0 === t.openedAsDraft ? "Opened (draft)" : "Opened",
                        tone: !0 === t.openedAsDraft ? "muted" : "positive",
                    };
                case "pr_ready":
                    return { label: "Ready for review", tone: "positive" };
                case "pr_draft":
                    return { label: "Converted to draft", tone: "muted" };
                case "pr_reopened":
                    return { label: "Reopened", tone: "positive" };
                case "pr_merged":
                    return { label: "Merged", tone: "merged" };
                case "pr_closed":
                    return { label: "Closed", tone: "critical" };
                case "pr_retargeted":
                    return { label: "Retargeted", tone: "muted" };
                case "page_created":
                case "schedule_created":
                    return { label: "Created", tone: "muted" };
                case "page_revision":
                    return { label: `${t.publishedRevision ?? "Revision"} published`, tone: "muted" };
                case "page_review_requested":
                    return { label: "Needs review", tone: "brand" };
                case "pr_reviewed":
                    return { label: !0 === t.commented ? "Commented" : "Review", tone: "muted" };
                case "page_reviewed":
                    return { label: "Reviewed", tone: "muted" };
                case "pr_changes_requested":
                case "page_changes_requested":
                    return { label: "Changes requested", tone: "muted" };
                case "pr_approved":
                case "page_approved":
                    return { label: "Approved", tone: "positive" };
                case "task_started":
                    return { label: "Started", tone: "brand" };
                case "task_finished":
                    return { label: "Finished", tone: "positive" };
                case "task_failed":
                    return { label: "Failed", tone: "critical" };
                case "schedule_ran":
                    return { label: "Ran", tone: "muted" };
                case "schedule_paused":
                    return { label: "Paused", tone: "muted" };
                case "schedule_deleted":
                    return { label: "Deleted", tone: "muted" };
                case "build_posted":
                    return { label: "Build override posted", tone: "muted" };
            }
        },
        PB: function (e) {
            let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : i,
                r = new Map(),
                s = new Map();
            for (let t of l(e).reverse())
                "tasks" === t.category &&
                    (("task_started" !== t.kind && r.has(t.artifact)) || r.set(t.artifact, t.id),
                    s.set(t.id, r.get(t.artifact)),
                    "task_started" !== t.kind && r.delete(t.artifact));
            let n = new Map();
            for (let t of e) {
                let e = s.get(t.id);
                null != e && n.set(e, Math.max(n.get(e) ?? 0, t.at));
            }
            let a = new Map();
            for (let t of l(e)) {
                let e = s.get(t.id),
                    r = new Date(null == e ? t.at : n.get(e));
                r.setMinutes(0, 0, 0);
                let l = r.getTime(),
                    i = a.get(l) ?? new Map(),
                    u = "tasks" === t.category ? `${t.artifact}:${s.get(t.id)}` : t.artifact,
                    d = i.get(u);
                (null == d ? i.set(u, { id: `${l}:${u}`, latest: t, result: t, events: [t] }) : d.events.push(t),
                    a.set(l, i));
            }
            return [...a].map((e) => {
                let [r, s] = e;
                return {
                    at: r,
                    rows: [...s.values()].map((e) => ({
                        ...e,
                        result:
                            "prs" !== e.latest.category
                                ? e.latest
                                : (e.events.find((e) => null != t(e)) ??
                                  e.events.find((e) =>
                                      ["pr_reviewed", "pr_approved", "pr_changes_requested"].includes(e.kind),
                                  ) ??
                                  e.latest),
                    })),
                };
            });
        },
        RZ: l,
        VF: function (e) {
            let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                r = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : i,
                s = l(e)
                    .reverse()
                    .sort((e, t) => (e.at !== t.at ? e.at - t.at : Number(null != r(t)) - Number(null != r(e)))),
                n = new Set(s.filter((e) => null != r(e)).map((e) => e.artifact)),
                a = new Map(),
                u = new Map();
            for (let e of s) {
                if ("prs" !== e.category) continue;
                let s = t[e.artifact],
                    l =
                        n.has(e.artifact) || ("open" !== s && "draft" !== s && "merged" !== s && "closed" !== s)
                            ? "unknown"
                            : s,
                    i = r(e) ?? a.get(e.artifact) ?? l;
                (a.set(e.artifact, i), u.set(e.id, i));
            }
            return u;
        },
        kD: n,
        o0: i,
    },
);
