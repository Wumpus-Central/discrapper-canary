var s = r(243281),
    n = r(275586),
    a = r(532497),
    l = r(78705);
r.d(
    t,
    {},
    {
        g: function (e, t, r, i) {
            let u = a.IE(e);
            for (let [e, d] of u.entries()) {
                let o = (function (e, t, r) {
                    let s =
                            /^\s*(?:-#\s+)?(?:(<a?:[^:>]+:\d+>|\xd7)\s+)?(?:\*\*)?PR\s*:?(?:\*\*)?\s*:?\s*\[((?:\\.|[^\]\\\n])+)\]\((https:\/\/github\.com\/[^\s)]+)\)/i.exec(
                                e,
                            ),
                        n =
                            /^\s*(<a?:[^:>]+:\d+>|\xd7|\u26aa|\ud83d\udfe2|\ud83d\udfe3|\ud83d\udd34|\ud83d\udea2)\s+\*\*\[((?:\\.|[^\]\\\n])+)\]\((https:\/\/github\.com\/[^\s)]+)\)\*\*/i.exec(
                                e,
                            ),
                        a = s ?? (r ? n : null);
                    if (null != a && a[3].startsWith(t.url) && /^(?:$|[/?#])/.test(a[3].slice(t.url.length)))
                        return { match: a, heading: n };
                })(d, t, i);
                if (null == o) continue;
                let c = (function (e, t, r, s) {
                    let l = a.rL(e[2]),
                        i = {};
                    if (null != l) {
                        let e = l.replace(/^[\u26aa\ud83d\udfe2\ud83d\udea2]\uFE0F?\s*/u, ""),
                            n = ` (#${r.number})`;
                        ((i.title = null != t && e.endsWith(n) ? e.slice(0, -n.length) : e),
                            (i.titleSource = null != t && s ? "pr_card" : "link_text"));
                    }
                    let u = (function (e, t) {
                        let r = (0, n.Zb)(e);
                        if (null != r) return r;
                        let s = t ?? "";
                        return /^[\u26aa\ud83d\udfe2\ud83d\udea2]/u.test(s)
                            ? a.BS(s)
                            : /^draft PR$/i.test(s)
                              ? "draft"
                              : void 0;
                    })(e[1], l);
                    return (
                        null != u &&
                            ((i.status = u), (i.statusSource = s || null != (0, n.Zb)(e[1]) ? "pr_card" : "message")),
                        i
                    );
                })(o.match, o.heading, t, i);
                if (null == o.heading) return c;
                return (function (e, t, r, i, u) {
                    let d,
                        o,
                        c,
                        p =
                            /^\s*-#\s+([\w.-]+\/[\w.-]+)\s+#([1-9]\d*)\s+\u00B7\s+(Open|Draft|Merged|Closed)(?:\s+\u00B7.*)?\s*$/i.exec(
                                (0, l.I)(t[r + 1] ?? ""),
                            );
                    if (
                        null == p ||
                        p[1].toLowerCase() !== `${i.owner}/${i.repo}`.toLowerCase() ||
                        Number(p[2]) !== i.number
                    )
                        return (null != e.title && (e.titleSource = "link_text"), e);
                    ((e.status = a.BS(p[3])), (e.statusSource = "pr_card"));
                    let h = (0, s.aK)(t);
                    return (
                        h.length > 0 && (e.reviewActivities = h),
                        (e.diffstat = a.EJ(t[r + 1] ?? "")),
                        (o =
                            null ==
                            (d = /^\s*-#\s+(.+?)\s+\u2192\s+(\S+?)(?:\s+\u00B7\s+([a-f0-9]{7,40}))?\s*$/i.exec(
                                t[r + 2] ?? "",
                            ))
                                ? void 0
                                : a.K8((0, l.I)(d[1]))),
                        (c = null == d ? void 0 : a.K8((0, l.I)(d[2]))),
                        (e.cardText = t
                            .slice(r, r + (null == d ? 2 : 3))
                            .join("\n")
                            .slice(0, 2e3)),
                        null != o && o.length < 70 && ((e.branch = o), (e.branchSource = "pr_card")),
                        null != c && c.length < 70 && (e.baseBranch = c),
                        d?.[3] != null && (e.headSha = d[3].toLowerCase()),
                        u && "open" === e.status && t.some(n.g5) && (e.status = "ci_failed"),
                        e
                    );
                })(c, u, e, t, r);
            }
        },
    },
);
