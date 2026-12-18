var s = r(952604),
    n = r(532497),
    a = r(60667);
function l(e) {
    return n.hN(e);
}
function i(e) {
    switch (e) {
        case "pr_card":
            return 4;
        case "cache":
            return 3;
        case "embed":
            return 2;
        case "link_text":
            return 1;
        default:
            return 0;
    }
}
function u(e) {
    switch (e) {
        case "pr_card":
            return 3;
        case "message":
            return 2;
        case "thread":
            return 1;
        default:
            return 0;
    }
}
function d(e) {
    return n.rL(e);
}
function o(e, t) {
    return (
        e.repository?.owner.toLowerCase() === t.owner.toLowerCase() &&
        e.repository.repo.toLowerCase() === t.repo.toLowerCase()
    );
}
function c(e, t) {
    let r = e.indexOf(t);
    for (; -1 !== r;) {
        let s = e[r + t.length];
        if (null == s || /[\s<>\[\]()"'`/?#.,;:!?]/.test(s)) return !0;
        r = e.indexOf(t, r + t.length);
    }
    return !1;
}
r.d(
    t,
    {},
    {
        K8: function (e) {
            return n.K8(e);
        },
        QE: function (e, t) {
            if ("https:" !== e.protocol || "github.com" !== e.hostname.toLowerCase() || l(e.href)) return;
            let r = /^\/([a-z0-9-]+)\/([a-z0-9_.-]+)(?:\/(.*))?$/i.exec(e.pathname);
            if (null == r) return;
            let [, s, a, i = ""] = r,
                u = { owner: s, repo: a },
                d = /^pull\/([1-9]\d*)(?:$|\/)/.exec(i);
            if (null != d) {
                let e = Number(d[1]);
                if (!Number.isSafeInteger(e)) return { ...t, kind: "repository", repository: u };
                let r = `https://github.com/${s}/${a}/pull/${e}`;
                return { ...t, kind: "pull_request", url: r, pullRequest: { owner: s, repo: a, number: e, url: r } };
            }
            if (i.startsWith("tree/")) {
                let e = n._Q(i.slice(5));
                if (null != e) return { ...t, kind: "branch", repository: u, branch: e };
            }
            if (i.startsWith("compare/")) {
                let e = /^(.*?)\.{3}(.+)$/.exec(i.slice(8));
                if (null != e) {
                    let r = n._Q(e[1]),
                        s = n._Q(e[2]);
                    if (null != r && null != s)
                        return { ...t, kind: "compare", repository: u, comparison: { base: r, head: s } };
                }
            }
            return { ...t, kind: "repository", repository: u };
        },
        Zn: i,
        dx: function (e, t) {
            return null == t || null == e.channelId || e.channelId === t || String(e.messageId) === t;
        },
        hN: l,
        nZ: u,
        rL: d,
        rQ: function (e, t) {
            let r = e.pullRequest,
                s = t.pullRequest;
            return "pull_request" !== e.kind ||
                "pull_request" !== t.kind ||
                null == r ||
                s?.diffstat == null ||
                !1 === r.cardBacked ||
                !1 === s.cardBacked ||
                r.number !== s.number ||
                r.owner.toLowerCase() !== s.owner.toLowerCase() ||
                r.repo.toLowerCase() !== s.repo.toLowerCase() ||
                null == r.cardMessageId ||
                r.cardMessageId !== s.cardMessageId ||
                null == r.headSha ||
                null == s.headSha ||
                7 > Math.min(r.headSha.length, s.headSha.length) ||
                !(
                    r.headSha.toLowerCase().startsWith(s.headSha.toLowerCase()) ||
                    s.headSha.toLowerCase().startsWith(r.headSha.toLowerCase())
                ) ||
                null == r.baseBranch ||
                r.baseBranch !== s.baseBranch
                ? e
                : null == r.diffstat
                  ? { ...e, pullRequest: { ...r, diffstat: s.diffstat } }
                  : null == r.diffstat.changedFiles &&
                      null != s.diffstat.changedFiles &&
                      r.diffstat.additions === s.diffstat.additions &&
                      r.diffstat.deletions === s.diffstat.deletions
                    ? {
                          ...e,
                          pullRequest: { ...r, diffstat: { ...r.diffstat, changedFiles: s.diffstat.changedFiles } },
                      }
                    : e;
        },
        s6: function (e) {
            let t = e.flatMap((e) => ("pull_request" === e.kind && null != e.pullRequest ? [e.pullRequest] : []));
            return e.map((e) => {
                if (null != e.pullRequest && "pull_request" !== e.kind) {
                    let r = t.find((t) => t.url.toLowerCase() === e.pullRequest?.url.toLowerCase());
                    if (null != r) return { ...e, pullRequest: r };
                }
                let r = "compare" === e.kind ? e.comparison?.head : e.branch;
                if (("branch" === e.kind || "compare" === e.kind) && null != r) {
                    let s = t.filter((t) => t.branch === r && o(e, t));
                    if (1 === s.length) return { ...e, pullRequest: s[0] };
                }
                return e;
            });
        },
        u6: function (e, t) {
            return e.map((r) => {
                if ("pull_request" !== r.kind || null == r.pullRequest) return r;
                let s = r.pullRequest;
                for (let { text: l, card: p, embed: h } of t.filter((e) => {
                    let { text: t } = e;
                    return c(t, r.url);
                })) {
                    let t = e.filter((e) => "pull_request" === e.kind && c(l, e.url)),
                        f = (0, a.g)(l, s, 1 === t.length, p),
                        g = n
                            .IE(l)
                            .flatMap((e) =>
                                /^\s*(?:>|#{1,6}\s)/.test(e)
                                    ? []
                                    : [
                                          ...e.matchAll(
                                              /\[((?:\\.|[^\]\\\n])+)\]\((https:\/\/github\.com\/[^\s)]+)\)/g,
                                          ),
                                      ].flatMap((e) => (e[2] === r.url ? (d(e[1]) ?? []) : [])),
                            )[0],
                        m =
                            null != h &&
                            "object" == typeof h &&
                            "url" in h &&
                            h.url === r.url &&
                            "title" in h &&
                            "string" == typeof h.title
                                ? d(h.title)
                                : void 0,
                        {
                            title: v,
                            titleSource: b,
                            status: k,
                            statusSource: I,
                            ...A
                        } = null != f
                            ? f
                            : null != m
                              ? { title: m, titleSource: "embed" }
                              : null == g
                                ? {}
                                : { title: g, titleSource: "link_text" };
                    if (
                        ((s = {
                            ...s,
                            ...A,
                            ...(null != k && u(I) >= u(s.statusSource) ? { status: k, statusSource: I } : {}),
                            ...(null != v && i(b) >= i(s.titleSource) ? { title: v, titleSource: b } : {}),
                        }),
                        1 !== t.length)
                    )
                        continue;
                    let S = n.Z7(l),
                        y = e.filter((e) => "branch" === e.kind && c(l, e.url) && o(e, s)),
                        w = S;
                    (null == w && 1 === y.length && (w = y[0].branch),
                        null != w && (s = { ...s, branch: w, branchSource: p ? "pr_card" : "message" }));
                    let M = (function (e) {
                        for (let t of e.split("\n")) {
                            let e = n.X5(t),
                                r = /^(?:PR\s+)?(?:status|state)\s*:?\s+(.+)$/i.exec(e);
                            if (null != r) {
                                let e = n.BS(r[1]);
                                if (null != e) return e;
                            }
                            if (/^(?:CI|checks?|merge queue)\s*:/i.test(e)) {
                                let t = n.BS(e.replace(/^merge queue\s*:\s*/i, "merge queue "));
                                if (null != t) return t;
                            }
                        }
                    })(l);
                    null != M && 2 >= u(s.statusSource) && (s = { ...s, status: M, statusSource: "message" });
                }
                return { ...r, title: s.title, pullRequest: s };
            });
        },
        vC: function (e) {
            return n.vC(e);
        },
        xP: function (e, t) {
            let r = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : (0, s.l3)(),
                l = e.pullRequest;
            if ("pull_request" !== e.kind || null == l) return e;
            let i = (l.cardText ?? e.context?.sourceText)?.slice(0, 2e3),
                u = null == i ? void 0 : (0, a.g)(i, l, !0, !0);
            if (
                null == u &&
                !0 !== l.cardBacked &&
                "pr_card" !== l.titleSource &&
                "pr_card" !== l.statusSource &&
                t?.authorKind === "cap" &&
                t.authorId === r?.botUserId
            ) {
                let s = `${l.owner}/${l.repo} #${l.number} \xb7 `,
                    a = t.snippet.lastIndexOf(s),
                    i = a < 0 ? void 0 : n.BS(t.snippet.slice(a + s.length)),
                    o = (function (e, t) {
                        switch (e) {
                            case "draft":
                                return t?.cardMarkers?.prDraft;
                            case "open":
                                return t?.cardMarkers?.prOpen;
                            case "merged":
                                return t?.cardMarkers?.prMerged;
                            default:
                                return t?.cardMarkers?.prClosed;
                        }
                    })(i, r),
                    c = o?.replace(/^<a?:([^:>]+):\d+>$/, "$1").replace(/[_*`~]/g, "");
                if (null != c && t.snippet.startsWith(`${c} `) && a > c.length) {
                    let r = d(e.context?.markdownText ?? t.snippet.slice(c.length + 1, a).trim());
                    u = {
                        title: r?.replace(RegExp(` \\(#${l.number}\\)$`), ""),
                        titleSource: "pr_card",
                        status: i,
                        statusSource: "pr_card",
                        diffstat: n.EJ(t.snippet),
                    };
                }
            }
            return u?.titleSource !== "pr_card" || "pr_card" !== u.statusSource
                ? e
                : {
                      ...e,
                      title: u.title,
                      pullRequest: {
                          ...l,
                          ...u,
                          branch: u.branch,
                          branchSource: u.branchSource,
                          baseBranch: u.baseBranch,
                          headSha: u.headSha,
                          status: "ci_failed" === l.status && "open" === u.status ? l.status : u.status,
                          cardBacked: !0,
                          cardMessageId: l.cardMessageId ?? e.messageId,
                      },
                  };
        },
    },
);
