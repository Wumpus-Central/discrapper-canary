(r(323874), r(14289), r(35956), r(134528), r(947204));
var s = r(952604),
    n = r(637065),
    a = r(710834),
    l = r(275586);
function i(e) {
    let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
    return (e?.cardStatus ?? e?.status) === "running" && t - (e?.cardUpdatedAt ?? e?.updatedAt ?? 0) > 72e5;
}
function u(e) {
    let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : (0, s.l3)(),
        r = t?.links?.tasks;
    try {
        let t = new URL(e);
        "http:" === t.protocol && (t.protocol = "https:");
        let s = (0, n.mZ)(t, r)?.split("/")[0];
        return null != s && /^[\w-]+$/.test(s) && s.startsWith(r?.idPrefix ?? "") ? s : void 0;
    } catch {
        return;
    }
}
function d(e) {
    let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : (0, s.l3)();
    return (0, n.Of)(e, t?.links?.tasks);
}
function o(e) {
    return e
        .replace(/\[([^\]]+)\]\([^\s)]+\)/g, "$1")
        .replace(/<a?:\w+:\d+>/g, "")
        .replace(/[*`]/g, "")
        .replace(/\s+/g, " ")
        .trim();
}
r.d(
    t,
    {},
    {
        K8: function (e) {
            let t = new WeakSet();
            return (function e(r) {
                return (
                    !(null == r || "object" != typeof r || t.has(r)) &&
                    ((t.add(r), Array.isArray(r))
                        ? r.some(e)
                        : (2 === r.type && "Stop" === r.label && !0 !== r.disabled) ||
                          e(r.components) ||
                          e(r.accessory))
                );
            })(e);
        },
        Nv: i,
        RS: u,
        T7: d,
        Wb: function (e, t, r) {
            var s;
            let n =
                (s = r.edited_timestamp ?? r.editedTimestamp) instanceof Date
                    ? s.getTime()
                    : "number" == typeof s
                      ? s
                      : Date.parse(s ?? "");
            return e.map((s) => {
                if ("task" !== s.kind) return s;
                let i = u(s.url);
                if (null == i) return s;
                let d = { id: i, updatedAt: Number.isFinite(n) ? n : s.createdAt };
                for (let { text: s, taskId: n, hasStop: c = !1 } of t) {
                    let t = new Set(
                        [...s.matchAll(/https?:\/\/[^\s)<>`]+/g)].map((e) => u(e[0])).filter((e) => null != e),
                    );
                    if (null != n ? n !== i : 1 !== t.size || !t.has(i)) continue;
                    let p = (function (e, t, r) {
                        let s = e.split("\n"),
                            n = s.find((e) => "" !== e.trim())?.trim() ?? "",
                            a = (0, l.q1)(n);
                        if (null == a && !r) return;
                        let i = o(n.slice(a?.length ?? 0));
                        if ("" === i) return;
                        let u = a?.status ?? "running",
                            d = s.flatMap((e) => {
                                let t = /^\s*-#\s+(?:<t:\d+:[a-zA-Z]>\s*)?(.+)$/.exec(e);
                                if (
                                    null == t ||
                                    /^(?:\*\*(?:Harness|Model)|Started\s+<t:|Skill\s*:|\u2026\s*\d+\s+earlier)/i.test(
                                        t[1],
                                    )
                                )
                                    return [];
                                let r = (0, l.q1)(t[1]),
                                    s = o(t[1].slice(r?.length ?? 0));
                                return "" === s ? [] : [{ text: s, status: null == r ? void 0 : r.status }];
                            }),
                            c = s.findIndex((e) => /^\*\*Result(?:\s*:|\*\*)/i.test(e)),
                            p = -1 === c ? void 0 : s.slice(c + 1).find((e) => /^>\s*\S/.test(e)),
                            h = d.at(-1),
                            f = null == p ? h?.text : o(p.replace(/^>\s*/, ""));
                        if (t || "completed" === u || "failed" === u)
                            r && "completed" !== u && "failed" !== u && (u = "running");
                        else {
                            u = h?.status ?? u;
                            let e = h?.text ?? "";
                            /^(?:task (?:stopped|cancelled|canceled|interrupted)|interrupted)\b/i.test(e)
                                ? (u = "interrupted")
                                : /^task (?:completed|finished)\b/i.test(e)
                                  ? (u = "completed")
                                  : /^task failed\b/i.test(e)
                                    ? (u = "failed")
                                    : /^(?:idle\b|task is idle\b)/i.test(e)
                                      ? (u = "idle")
                                      : /^(?:waiting\b|awaiting\b|(?:task is )?ready\b)/i.test(e) && (u = "waiting");
                        }
                        return { title: i, status: u, ...(null == f ? {} : { summary: f.slice(0, 240) }) };
                    })(s, null != n, null != n && c);
                    if (null == p || (null != d.cardStatus && null == n)) continue;
                    (Object.assign(d, p),
                        (d.cardMessageId = r.id),
                        null != n &&
                            ((d.cardStatus = p.status),
                            (d.cardUpdatedAt = Math.max(d.updatedAt, r.observedUpdateAt ?? 0))));
                    let h = e.filter((e) => s.includes(e.url)),
                        f = h.filter((e) => "pull_request" === e.kind && null != e.pullRequest);
                    1 === f.length && (d.pullRequest = f[0].pullRequest);
                    let g = /^\s*(?:\*\*)?(?:branch|head branch)\s*:?(?:\*\*)?\s*:?\s*`?([^`\n]+)`?\s*$/im
                            .exec(s)?.[1]
                            ?.trim(),
                        m = h.filter((e) => "branch" === e.kind || "build_override" === e.kind);
                    null != g && (0, a.vC)(g)
                        ? (d.branch = g)
                        : d.pullRequest?.branch != null
                          ? (d.branch = d.pullRequest.branch)
                          : 1 === m.length && (d.branch = m[0].branch);
                }
                return { ...s, task: d };
            });
        },
        bA: function (e) {
            let t = new Set(),
                r = new WeakSet();
            return (
                !(function e(s) {
                    if (!(null == s || "object" != typeof s || r.has(s)))
                        if ((r.add(s), Array.isArray(s))) s.forEach(e);
                        else {
                            if (2 === s.type && "string" == typeof s.url) {
                                let e = u(s.url);
                                null != e &&
                                    s.url.split(/[?#]/)[0].replace(/\/$/, "") === d(e)?.replace(/\/$/, "") &&
                                    t.add(e);
                            }
                            (e(s.components), e(s.accessory));
                        }
                })(e),
                1 === t.size ? [...t][0] : void 0
            );
        },
        bZ: 72e5,
        c: function (e) {
            let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
            return i(e, t) ? "idle" : (e?.cardStatus ?? e?.status);
        },
        mH: {
            running: "Running",
            waiting: "Waiting",
            completed: "Completed",
            failed: "Failed",
            interrupted: "Interrupted",
            paused: "Paused",
            idle: "Idle",
        },
        rH: function (e) {
            let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : (0, s.l3)(),
                r = new Map();
            for (let s of e) {
                if ("task" !== s.kind) continue;
                let e = s.task?.id ?? u(s.url, t);
                if (null == e) continue;
                let n = r.get(e);
                r.set(
                    e,
                    null == n
                        ? s
                        : (function (e, t) {
                              let [r, s] =
                                  (e.task?.updatedAt ?? e.createdAt) >= (t.task?.updatedAt ?? t.createdAt)
                                      ? [t, e]
                                      : [e, t];
                              if (null == r.task && null == s.task) return s;
                              let n = { ...r.task };
                              for (let [e, t] of Object.entries(s.task ?? {}))
                                  null != t && "" !== t && Object.assign(n, { [e]: t });
                              let a = r.task?.pullRequest,
                                  l = s.task?.pullRequest;
                              null != a &&
                                  l?.url === a.url &&
                                  (n.pullRequest = {
                                      ...a,
                                      ...l,
                                      title: null != l.title && "" !== l.title ? l.title : a.title,
                                      branch: null != l.branch && "" !== l.branch ? l.branch : a.branch,
                                      status: l.status ?? a.status,
                                  });
                              let i = Object.entries(s.task ?? {}).some((e) => {
                                      let [t, r] = e;
                                      return "id" !== t && "updatedAt" !== t && null != r && "" !== r;
                                  }),
                                  u = {
                                      ...n,
                                      id: s.task?.id ?? r.task.id,
                                      updatedAt: i ? s.task.updatedAt : (r.task?.updatedAt ?? s.task.updatedAt),
                                  };
                              return { ...r, ...s, task: u };
                          })(n, s),
                );
            }
            return [...r.values()].sort((e, t) => {
                let r = Number(t.task?.status === "running") - Number(e.task?.status === "running");
                return 0 !== r ? r : (t.task?.updatedAt ?? t.createdAt) - (e.task?.updatedAt ?? e.createdAt);
            });
        },
    },
);
