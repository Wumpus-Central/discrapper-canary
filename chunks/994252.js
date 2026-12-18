r.d(t, { pS: () => d, f_: () => f, y6: () => h });
var s = r(952604),
    n = r(637065),
    a = r(710834);
r(321073);
var l = r(358781);
function i(e) {
    let t = [...new Set(e)];
    return 1 === t.length ? t[0] : void 0;
}
function u(e) {
    return "build" === e.kind;
}
function d(e, t, r, u) {
    return (function (e, t, r, u) {
        let d,
            o,
            c = { messageId: e.id, updatedAt: r, pushes: [], overrides: [] },
            p = (0, l.L)(e).join("\n");
        if (
            (!(function (e, t, r) {
                let a = i(r.flatMap((e) => (null == e.pullRequest ? [] : [e.pullRequest.url]))),
                    l = (0, s.l3)()?.cardMarkers,
                    u = t
                        .split("\n")
                        .filter(
                            (e) =>
                                (l?.prBuild != null && e.includes(l.prBuild)) ||
                                (l?.buildProviderLabel != null &&
                                    e.toLowerCase().includes(l.buildProviderLabel.toLowerCase())) ||
                                /\bCI\s+(?:summary|status|passed|failed|running|pending)\b/i.test(e),
                        ),
                    d = u.join("\n").replace(/\b0\s+(?:passed|failed|running|pending)\b/gi, ""),
                    o = [...t.matchAll(/https?:\/\/[^\s<>`)'\]]+/gi)].some((e) => {
                        let [t] = e;
                        return (0, s.l3)()?.links?.ciBuilds?.some((e) => {
                            let r = (0, n.mZ)(t, e);
                            return null != r && /(?:^|\/)builds\/\d+/.test(r);
                        });
                    });
                if (
                    (u.length > 0 &&
                        /\b(?:[1-9]\d*\s+(?:passed|failed|running|pending)|running|pending|queued|passed|failed)\b/i.test(
                            d,
                        )) ||
                    o
                ) {
                    let t = /\bfailed\b/i.test(d),
                        s = null == a ? void 0 : r.find((e) => e.pullRequest?.statusSource === "pr_card")?.pullRequest;
                    e.ci = [
                        ...(e.ci ?? []),
                        {
                            kind: "build",
                            status: t ? "failed" : "available",
                            pullRequestUrl: a,
                            branch: s?.branch,
                            headSha: s?.headSha,
                        },
                    ];
                }
            })(c, p, t),
            e.author?.id !== s.CH)
        )
            return c;
        let h =
            ((o = i(
                (d = [
                    ...t.flatMap((e) => [e.branch, e.pullRequest?.branch, e.task?.branch].filter((e) => null != e)),
                    ...[
                        ...p.matchAll(/^\s*(?:\*\*)?(?:branch|head branch)\b\s*:?(?:\*\*)?\s*:?\s*(.+?)\s*$/gim),
                    ].flatMap((e) => (0, a.K8)(e[1]) ?? []),
                    ...[...p.matchAll(/\b(?:to|branch)\s+`([^`\s]+\/[^`\s]+)`/gi)].flatMap(
                        (e) => (0, a.K8)(e[1]) ?? [],
                    ),
                ]),
            )),
            {
                branches: d,
                branch: o,
                pullRequestUrl: i(t.flatMap((e) => (null == e.pullRequest ? [] : [e.pullRequest.url]))),
            });
        return (
            !(function (e, t, r, s) {
                let { branches: n, branch: a, pullRequestUrl: l } = s,
                    { updatedAt: u } = e;
                for (let { pullRequest: t } of r)
                    t?.headSha != null &&
                        "pr_card" === t.titleSource &&
                        e.pushes.push({
                            sha: t.headSha,
                            branch: t.branch,
                            pullRequestUrl: t.url,
                            reportedAt: u,
                            source: "pr_card",
                        });
                for (let r of t.split("\n")) {
                    if (!/\b(?:pushed|push(?:es)?|branch head|head sha|commit(?:ted)?|branch sha)\b/i.test(r)) continue;
                    let t = i(n.filter((e) => r.includes(e)));
                    if (
                        (null != t || null != a || null != l) &&
                        !/\b(?:will|would|plan to|going to)\s+(?:push|commit)\b/i.test(r)
                    )
                        for (let s of r.matchAll(/\b[a-f0-9]{7,40}\b/gi)) {
                            if (!/[a-f]/i.test(s[0])) continue;
                            let n = /<t:(\d+):[a-z]>/i.exec(r)?.[1];
                            e.pushes.push({
                                sha: s[0].toLowerCase(),
                                branch: t ?? a,
                                pullRequestUrl: l,
                                reportedAt: null == n ? u : 1e3 * Number(n),
                            });
                        }
                }
            })(c, p, t, h),
            !(function (e, t, r, s, n) {
                let { updatedAt: l } = e;
                for (let t of r)
                    "build_override" === t.kind &&
                        null != t.branch &&
                        (0, a.vC)(t.branch) &&
                        e.overrides.push({
                            tracking: "branch",
                            branch: t.branch,
                            url: t.url,
                            messageId: e.messageId,
                            updatedAt: l,
                            behind: 0,
                        });
                for (let r of t.matchAll(
                    /https:\/\/(?:(?:canary|ptb)\.)?discord(?:app)?\.com\/__development\/link\/?\?[^\s<>`)'\]]+/gi,
                )) {
                    let t = r[0].replace(/[.,;!]+$/, ""),
                        i = n?.(t)?.targetBuildOverride.discord_web,
                        u = i?.type === "branch" ? i.id : s;
                    if (null == i || null == u || !(0, a.vC)(u)) continue;
                    let d = "id" === i.type && /^[a-f0-9]{40}$/i.test(i.id) ? i.id.toLowerCase() : void 0;
                    e.overrides.push({
                        tracking: "branch" === i.type ? "branch" : "pinned",
                        buildId: "id" === i.type ? i.id : void 0,
                        branch: u,
                        url: t,
                        messageId: e.messageId,
                        updatedAt: l,
                        commit: null == d ? void 0 : { sha: d, source: "exact" },
                        behind: 0,
                    });
                }
            })(c, p, t, h.branch, u),
            c
        );
    })(e, t, r, u);
}
function o(e, t) {
    return e.startsWith(t) || t.startsWith(e);
}
function c(e) {
    let t = null != (0, n.bV)(e.url, (0, s.l3)()?.links?.buildOverride),
        r = e.commit?.source === "exact" && null == e.commit.evidence ? e.commit : void 0,
        a = e.tracking ?? "branch";
    return (
        t ? (a = "branch") : null == e.tracking && null != r && (a = "pinned"),
        {
            ...e,
            tracking: a,
            buildId: "pinned" === a ? (e.buildId ?? r?.sha) : void 0,
            commit: "pinned" === a ? r : void 0,
            behind: "pinned" === a && null != r ? e.behind : 0,
        }
    );
}
function p(e, t) {
    let r = e.reportedAt - t.reportedAt;
    if (0 !== r) return r;
    let s = e.messageId.length - t.messageId.length;
    return 0 !== s ? s : e.messageId.localeCompare(t.messageId);
}
function h(e, t) {
    let r = t.flatMap((e) => ("pull_request" === e.kind && null != e.pullRequest ? [e.pullRequest] : [])),
        l = new Map();
    for (let t of r) {
        let i = (function (e, t, r) {
            let l, i;
            if (
                ((l = (0, s.l3)()?.links?.buildOverrideTitlePrefixes ?? ["[app]", "[discord_app]"]),
                !(
                    "pr_card" === e.statusSource &&
                    "pr_card" === e.titleSource &&
                    null != e.branch &&
                    (0, a.vC)(e.branch) &&
                    (0, n.hs)(e) &&
                    l.some((t) => e.title?.trimStart().toLowerCase().startsWith(t.toLowerCase())) &&
                    ["open", "draft", "ci_failed", "merge_ready", "merge_queue"].includes(e.status ?? "")
                ) || 0)
            )
                return;
            let d =
                ((i = Math.max(
                    0,
                    ...t.flatMap((t) =>
                        t.pushes
                            .filter(
                                (t) =>
                                    "pr_card" === t.source &&
                                    t.pullRequestUrl === e.url &&
                                    null != e.headSha &&
                                    o(t.sha, e.headSha),
                            )
                            .map((e) => e.reportedAt),
                    ),
                )),
                t
                    .flatMap((t) =>
                        (t.ci ?? [])
                            .filter(u)
                            .flatMap((s) =>
                                (null != s.pullRequestUrl && s.pullRequestUrl !== e.url) ||
                                (null != s.branch && s.branch !== e.branch) ||
                                (null == s.pullRequestUrl && null == s.branch && 1 !== r) ||
                                (null != s.headSha && null != e.headSha && !o(s.headSha, e.headSha)) ||
                                (null == s.headSha && t.updatedAt < i)
                                    ? []
                                    : [{ ...s, messageId: t.messageId, updatedAt: t.updatedAt }],
                            ),
                    )
                    .sort((e, t) => t.updatedAt - e.updatedAt));
            if ("draft" === e.status && 0 === d.length) return;
            let c = d[0],
                p = (0, n.yA)(e.branch);
            if (null != p)
                return {
                    derived: !0,
                    ciStatus: c?.status ?? "waiting",
                    tracking: "branch",
                    branch: e.branch,
                    url: p,
                    messageId: c?.messageId ?? "",
                    updatedAt: c?.updatedAt ?? 0,
                    behind: 0,
                };
        })(t, e, r.length);
        null != i && l.set(i.branch, i);
    }
    for (let t of e
        .flatMap((e) => e.overrides)
        .map(c)
        .sort((e, t) => e.updatedAt - t.updatedAt))
        l.set(t.branch, t);
    return [...l.values()]
        .map((t) =>
            (function (e, t, r) {
                if ("branch" === e.tracking || null == e.commit) return e;
                let s = t
                        .flatMap((e) => e.pushes.map((t) => ({ ...t, messageId: e.messageId })))
                        .filter((t) =>
                            null != t.branch
                                ? t.branch === e.branch
                                : r.some((r) => r.branch === e.branch && r.url === t.pullRequestUrl),
                        )
                        .sort(p),
                    n = { reportedAt: e.updatedAt, messageId: e.messageId },
                    a = e.commit,
                    l = s.find((e) => o(e.sha, a.sha)) ?? n,
                    i = s.filter((e) => p(e, l) > 0 && !o(e.sha, a.sha)),
                    u = i.filter((e, t) => i.findIndex((t) => o(e.sha, t.sha)) === t);
                return { ...e, behind: u.length };
            })(t, e, r),
        )
        .sort((e, t) => t.updatedAt - e.updatedAt);
}
function f() {
    let e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [],
        t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [],
        r = new Map(e.map((e) => [e.messageId, e]));
    for (let e of t) {
        let t = r.get(e.messageId);
        if (null != t && t.updatedAt > e.updatedAt) continue;
        let s = [...(t?.pushes ?? []), ...e.pushes].filter(
            (e, t, r) =>
                r.findIndex(
                    (t) =>
                        o(e.sha, t.sha) &&
                        e.branch === t.branch &&
                        e.pullRequestUrl === t.pullRequestUrl &&
                        e.source === t.source,
                ) === t,
        );
        r.set(e.messageId, { ...e, pushes: s, overrides: e.overrides.map(c) });
    }
    return [...r.values()]
        .map((e) => ({ ...e, ci: e.ci?.filter(u), overrides: e.overrides.map(c) }))
        .filter((e) => e.pushes.length > 0 || e.overrides.length > 0 || (e.ci?.length ?? 0) > 0)
        .sort((e, t) => t.updatedAt - e.updatedAt)
        .slice(0, 200);
}
