(r(323874), r(14289), r(35956), r(321073));
var s = r(710834);
function n(e, t) {
    let r = (function (e, t) {
            function r(e) {
                let t = e.link.pullRequest;
                return null != t && (t.cardBacked ?? ("pr_card" === t.titleSource || "pr_card" === t.statusSource));
            }
            if (r(e) !== r(t)) return r(e);
            if (r(e)) {
                let r = e.link.pullRequest?.cardMessageId,
                    s = t.link.pullRequest?.cardMessageId;
                if (null != r && null != s && r !== s)
                    return r.length === s.length ? r.localeCompare(s) > 0 : r.length > s.length;
                if ((null != r) != (null != s)) return null != r;
            }
            return e.updatedAt >= t.updatedAt;
        })(t, e),
        n = r ? t : e,
        a = (0, s.rQ)(n.link, (r ? e : t).link),
        l = a === n.link ? n : { ...n, link: a },
        i = [...(e.previousBaseBranches ?? []), ...(t.previousBaseBranches ?? [])]
            .filter((e, t, r) => r.findIndex((t) => t.branch === e.branch && t.changedAt === e.changedAt) === t)
            .sort((e, t) => e.changedAt - t.changedAt)
            .slice(-20);
    return 0 === i.length ? l : { ...l, previousBaseBranches: i };
}
function a(e) {
    try {
        let t = new URL(e);
        if ("github.com" !== t.hostname) return;
        let r = /^\/([^/]+)\/([^/]+)\/(pull|issues|commit)\/([^/#?]+)/.exec(t.pathname);
        return null == r ? void 0 : `${r[1]}/${r[2]}/${r[3]}/${r[4]}`.toLowerCase();
    } catch {
        return;
    }
}
function l(e) {
    let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : a,
        r = [];
    for (let n of e)
        for (let e of n.links) {
            let a = t(e.url);
            if (null == a) continue;
            let l = e.pullRequest,
                i =
                    null != l &&
                    !1 !== l.cardBacked &&
                    "cache" !== l.titleSource &&
                    ("pr_card" === l.titleSource || "pr_card" === l.statusSource)
                        ? "pr_card"
                        : "embed",
                u = (0, s.rL)(
                    "pr_card" === i || l?.titleSource === "embed" ? (l?.title ?? "") : (e.context?.embedTitle ?? ""),
                ),
                d =
                    e.context?.updatedAt ??
                    n.linkMetadata[`pr:${a.replace("/pull/", "#")}`]?.sourceUpdatedAt ??
                    e.createdAt;
            r.push({ key: a, source: i, title: u, updatedAt: d });
        }
    return r;
}
function i(e) {
    let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : a,
        r = new Map();
    for (let s of e) {
        let e = t(s.link.url);
        if (null == e) continue;
        let a = r.get(e);
        r.set(e, null == a ? s : n(a, s));
    }
    return r;
}
function u(e, t, r, a, l) {
    let i = { ...e };
    for (let { key: e, source: s, title: l, updatedAt: u } of t) {
        let t = i[e];
        null != l && (null == t || ("pr_card" === s && "pr_card" !== t.source) || (s === t.source && u > t.updatedAt))
            ? (i[e] = { ...t, title: l, source: s, updatedAt: u, lastUsedAt: r })
            : null != t && (i[e] = { ...t, lastUsedAt: r });
        let d = a.get(e);
        null != d &&
            (!0 === d.working || (null != d.threadId && d.threadId === t?.pullRequest?.threadId)) &&
            (i[e] = {
                ...(i[e] ?? { title: "", source: s, updatedAt: u, lastUsedAt: r }),
                pullRequest: t?.pullRequest == null ? d : n(t.pullRequest, d),
            });
    }
    return Object.fromEntries(
        Object.entries(i)
            .filter((e) => {
                let [, t] = e;
                return (null == l ? null != (0, s.rL)(t.title) : l.has(t.title)) || null != t.pullRequest;
            })
            .sort((e, t) => {
                let [r, s] = e,
                    [n, a] = t,
                    l = a.lastUsedAt - s.lastUsedAt;
                if (0 !== l) return l;
                let i = a.updatedAt - s.updatedAt;
                return 0 !== i ? i : r.localeCompare(n);
            })
            .slice(0, 300),
    );
}
r.d(
    t,
    {},
    {
        KQ: l,
        Sh: i,
        X6: function (e, t, r) {
            let s = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [],
                n = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : a,
                d = i(s, n);
            return u(e, l(t, n), r, d);
        },
        YP: u,
        kc: function (e) {
            let t = a(e);
            if (null == t) return;
            let [, r, s, n] = t.split("/");
            return "commit" === s ? `${r} ${n.slice(0, 7)}` : `${r} #${n}`;
        },
        v7: n,
        vL: function (e, t) {
            let r = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : a,
                n = e.links.map((e) => {
                    let n = r(e.url);
                    if (null == n) return e;
                    let a = null == (0, s.rL)(t[n]?.title ?? "") ? void 0 : t[n],
                        l = e.pullRequest,
                        i = l?.titleSource ?? e.titleSource,
                        u =
                            "cache" === i &&
                            null != a &&
                            (("pr_card" === e.titleCacheSource && "embed" === a.source) ||
                                (e.titleCacheSource === a.source && (e.titleCacheUpdatedAt ?? 0) > a.updatedAt))
                                ? void 0
                                : a,
                        d = (0, s.rL)(l?.title ?? e.title ?? ""),
                        o = null == l ? (0, s.rL)(e.context?.embedTitle ?? "") : void 0,
                        c =
                            null != l &&
                            !1 !== l.cardBacked &&
                            "cache" !== l.titleSource &&
                            ("pr_card" === l.titleSource || "pr_card" === l.statusSource) &&
                            null != d,
                        p = c ? d : (u?.title ?? ("cache" === i ? d : (o ?? d))),
                        h = c ? "pr_card" : null != u ? "cache" : null == d ? void 0 : l?.titleSource,
                        f = null != u || "cache" === e.titleSource ? "cache" : null != o ? "embed" : void 0,
                        g = c ? void 0 : (u?.source ?? ("cache" === i ? e.titleCacheSource : void 0)),
                        m = c ? void 0 : (u?.updatedAt ?? ("cache" === i ? e.titleCacheUpdatedAt : void 0));
                    return e.title === p &&
                        e.titleCacheSource === g &&
                        e.titleCacheUpdatedAt === m &&
                        (null != l || e.titleSource === f) &&
                        (null == l || (l.title === p && l.titleSource === h))
                        ? e
                        : {
                              ...e,
                              title: p,
                              titleCacheSource: g,
                              titleCacheUpdatedAt: m,
                              ...(null == l ? { titleSource: f } : { pullRequest: { ...l, title: p, titleSource: h } }),
                          };
                });
            return n.every((t, r) => t === e.links[r]) ? e : { ...e, links: n };
        },
        vU: a,
    },
);
