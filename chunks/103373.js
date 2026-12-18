r(321073);
var s = r(269082);
r.d(
    t,
    {},
    {
        Tj: function e(t, r, n, a) {
            function l(e, t) {
                let s = r.get(e).link,
                    n = r.get(t).link,
                    a = s.createdAt - n.createdAt;
                if (Number.isFinite(a) && 0 !== a) return a;
                let l = s.pullRequest.number - n.pullRequest.number;
                return 0 !== l ? l : e.localeCompare(t);
            }
            let i = [],
                u = {},
                d = [],
                o = t;
            for (; null != o;) {
                let t = r.get(o);
                (i.push(t), d.push(t));
                let c = [...(n.get(o) ?? [])].sort(l),
                    p = 1 === c.length || i.length > 1 ? c[0] : void 0,
                    h = c.filter((e) => e !== p);
                (h.sort((e, t) => {
                    let r = Number((n.get(t)?.length ?? 0) > 0) - Number((n.get(e)?.length ?? 0) > 0);
                    return 0 !== r ? r : l(e, t);
                }),
                    h.length > 0 &&
                        (u[(0, s.So)(t.link)] = h.map((t) => {
                            if ((n.get(t)?.length ?? 0) === 0) {
                                let e = r.get(t);
                                return (d.push(e), { member: e });
                            }
                            let s = e(t, r, n, a);
                            return (d.push(...s.members), { stack: s });
                        })),
                    (o = p));
            }
            let c = a.get(t);
            return {
                id: t,
                members: d,
                chain: i,
                branches: u,
                bucket: d.every((e) => {
                    let { link: t } = e;
                    return t.pullRequest?.status === "merged";
                })
                    ? "merged"
                    : "active",
                unknownParent: null != c,
                unknownBaseBranch: c,
            };
        },
        ht: function e(t) {
            return Object.values(t.branches ?? {})
                .flat()
                .reduce((t, r) => t + (null == r.stack ? 0 : 1 + e(r.stack)), 0);
        },
        iu: "child stack",
    },
);
