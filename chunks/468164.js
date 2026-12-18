var s = r(952604),
    n = r(269082),
    a = r(665043);
function l(e) {
    return (0, n.So)({ kind: "pull_request", url: e.url, pullRequest: e, messageId: "", createdAt: 0 });
}
function i(e) {
    return e.cardBacked ?? ("pr_card" === e.titleSource || "pr_card" === e.statusSource);
}
function u(e, t) {
    let r = t?.trackedPullRequests?.[l(e)];
    if (null != r) return r;
    if (i(e)) return !0;
    let n = (0, s.l3)()?.links?.workingPullRequestBranchPrefix;
    return null != n && "pr_card" === e.branchSource && e.branch?.startsWith(n) === !0;
}
r.d(
    t,
    {},
    {
        B6: i,
        Q_: l,
        Zw: function (e, t) {
            return e
                .filter(
                    (e) =>
                        "pull_request" === e.kind &&
                        null != e.pullRequest &&
                        !u(e.pullRequest, t) &&
                        t?.dismissedUrls?.[(0, a.Jr)(e.url)] == null,
                )
                .sort((e, t) => t.createdAt - e.createdAt);
        },
        ci: u,
        m: function (e, t) {
            let r = e.pullRequest;
            if ("pull_request" !== e.kind || null == r) return;
            let s = u(r, t);
            return { label: s ? "Untrack" : "Track PR", tracked: s };
        },
    },
);
