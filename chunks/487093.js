r(321073);
var s = r(269082),
    n = r(665043),
    a = r(103373),
    l = r(710834),
    i = r(896168),
    u = r(877254),
    d = r(468164);
function o(e, t) {
    return t.links.flatMap((r) => {
        if ("pull_request" !== r.kind || null == r.pullRequest || !(0, l.dx)(r, e)) return [];
        let a = t.linkMetadata[(0, s.So)(r)];
        return [
            {
                link: { ...r, channelId: r.channelId ?? e },
                threadId: e,
                updatedAt: a?.card?.updatedAt ?? a?.sourceUpdatedAt ?? r.createdAt,
                previousBaseBranches: a?.previousBaseBranches,
                hidden: t.dismissedUrls?.[(0, n.Jr)(r.url)] != null || "earlier" === (0, s.pY)(r, t),
                working: (0, d.ci)(r.pullRequest, t),
            },
        ];
    });
}
function c(e, t) {
    let r = new Map(t.map((e) => [(0, s.So)(e), e.createdAt])),
        n = new Map(
            e.map((e) => [
                e,
                (function (e) {
                    let t = e.members.find((t) => {
                            let { link: r } = t;
                            return (0, s.So)(r) === e.id;
                        }),
                        n = e.members.flatMap((e) => {
                            let { link: t } = e,
                                n = r.get((0, s.So)(t));
                            return null != n && Number.isFinite(n) && n > 0 ? [n] : [];
                        }),
                        a = r.get(e.id) ?? (0 === n.length ? t?.link.createdAt : void 0);
                    if (null != a && Number.isFinite(a) && a > 0) return a;
                    let l =
                        n.length > 0
                            ? n
                            : e.members
                                  .map((e) => {
                                      let { link: t } = e;
                                      return t.createdAt;
                                  })
                                  .filter((e) => Number.isFinite(e) && e > 0);
                    return 0 === l.length ? 0 : Math.min(...l);
                })(e),
            ]),
        );
    return [...e].sort((e, t) => {
        let r = n.get(t) - n.get(e);
        return 0 !== r ? r : e.id.localeCompare(t.id);
    });
}
r.d(
    t,
    {},
    {
        PS: function (e, t) {
            return [
                ...e.flatMap((e) => {
                    let { channelId: t, record: r } = e;
                    return o(t, r);
                }),
                ...Object.values(t).flatMap((e) => (null == e.pullRequest ? [] : [e.pullRequest])),
            ];
        },
        Sn: function (e, t) {
            let r = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
            if (0 === e.length) return { stacks: [], flatLinks: [] };
            let { entries: l, localKeys: p } = (function (e, t, r) {
                    let a = new Map(r.knownEntries);
                    if (null == r.knownEntries)
                        for (let e of t) {
                            let t = (0, s.So)(e.link),
                                r = a.get(t);
                            a.set(t, null == r ? e : (0, i.v7)(r, e));
                        }
                    let l = new Set(e.map(s.So)),
                        u = r.localEntries ?? (null == r.record ? [] : o(r.threadId, r.record));
                    for (let t of e) {
                        if (null == t.pullRequest) continue;
                        let e = (0, s.So)(t),
                            l = u.find((t) => (0, s.So)(t.link) === e),
                            o = a.get(e),
                            c =
                                null == l
                                    ? {
                                          link: t,
                                          threadId: r.threadId,
                                          updatedAt: t.createdAt,
                                          working: (0, d.ci)(t.pullRequest),
                                      }
                                    : {
                                          ...l,
                                          link: t,
                                          updatedAt: Math.max(l.updatedAt, t.context?.updatedAt ?? t.createdAt),
                                      },
                            p = null == o ? c : (0, i.v7)(o, c);
                        a.set(e, {
                            ...p,
                            hidden:
                                null == r.record
                                    ? p.hidden
                                    : "earlier" === (0, s.pY)(p.link, r.record) ||
                                      r.record.dismissedUrls?.[(0, n.Jr)(p.link.url)] != null,
                        });
                    }
                    return { entries: a, localKeys: l };
                })(e, t, r),
                { parents: h, unknownBases: f } = (function (e, t) {
                    let r = t.normalizeNode ?? u.cR,
                        a = new Map(
                            [...e].map((e) => {
                                let [t, s] = e;
                                return [t, r(s)];
                            }),
                        ),
                        l = (function (e, t) {
                            let r = new Map();
                            for (let [s, n] of e) {
                                let e = t.get(s);
                                if (null == e || !0 !== n.working) continue;
                                let a = `${e.repository}:${e.head}`;
                                r.set(a, [...(r.get(a) ?? []), s]);
                            }
                            return r;
                        })(e, a),
                        i = new Map(),
                        d = new Map();
                    function o(e) {
                        return (
                            !0 === e.working &&
                            !0 !== e.hidden &&
                            null != a.get((0, s.So)(e.link)) &&
                            t.record?.dismissedUrls?.[(0, n.Jr)(e.link.url)] == null &&
                            (null == t.record || "earlier" !== (0, s.pY)(e.link, t.record)) &&
                            t.record?.trackedPullRequests?.[(0, s.So)(e.link)] !== !1
                        );
                    }
                    for (let [t, r] of e) {
                        let s = a.get(t);
                        if (!o(r) || null == s) continue;
                        let n = s.base;
                        if (null == n) continue;
                        let u = (function (e, t, r) {
                                let s = e.repository,
                                    n = e.base,
                                    a = t.get(`${s}:${n}`) ?? [];
                                if (0 === a.length && ("main" === n || "master" === n))
                                    for (let n of [...e.previousBases].reverse()) {
                                        let e = t.get(`${s}:${n}`) ?? [];
                                        if (1 === e.length && r.get(e[0])?.link.pullRequest?.status === "merged") {
                                            a = e;
                                            break;
                                        }
                                    }
                                return a;
                            })(s, l, e),
                            c = e.get(u[0]);
                        1 === u.length && u[0] !== t && null != c && o(c)
                            ? i.set(t, u[0])
                            : 0 === u.length && "main" !== n && "master" !== n && d.set(t, n);
                    }
                    return { parents: i, unknownBases: d };
                })(l, r),
                { stacks: g, grouped: m } = (function (e, t, r, s) {
                    let n = new Set(),
                        l = [];
                    for (let i of (function (e) {
                        let t = new Map();
                        for (let [r, s] of e)
                            for (let [e, n] of [
                                [r, s],
                                [s, r],
                            ]) {
                                let r = t.get(e);
                                (null == r && ((r = new Set()), t.set(e, r)), r.add(n));
                            }
                        let r = new Set(),
                            s = [];
                        for (let e of t.keys()) {
                            if (r.has(e)) continue;
                            let n = [],
                                a = [e];
                            for (; a.length > 0;) {
                                let e = a.pop();
                                if (null == e) break;
                                r.has(e) || (r.add(e), n.push(e), a.push(...(t.get(e) ?? [])));
                            }
                            s.push(n);
                        }
                        return s;
                    })(t)) {
                        let u = i.filter((e) => !t.has(e));
                        if (1 !== u.length || !i.some((e) => s.has(e))) continue;
                        let d = new Map();
                        for (let e of i) {
                            let r = t.get(e);
                            null != r && d.set(r, [...(d.get(r) ?? []), e]);
                        }
                        (l.push((0, a.Tj)(u[0], e, d, r)), i.forEach((e) => n.add(e)));
                    }
                    return { stacks: l, grouped: n };
                })(l, h, f, p),
                v = e.filter((e) => !m.has((0, s.So)(e))).map((e) => l.get((0, s.So)(e))?.link ?? e);
            return { stacks: c(g, e), flatLinks: v };
        },
        _U: c,
        zD: o,
    },
);
