let s, n, a;
r.d(t, { A: () => eE });
var l = r(855986),
    i = r(73153),
    u = r(626584),
    d = r(46653),
    o = r(287809),
    c = r(485389),
    p = r(34006),
    h = r(952604),
    f = r(605910),
    g = r(896168),
    m = r(487093),
    v = r(941128);
r(321073);
var b = r(468164);
let k = { stacks: [], visibility: new Map() };
function I() {
    for (var e = arguments.length, t = Array(e), r = 0; r < e; r++) t[r] = arguments[r];
    let a = s;
    if (null != a && t.every((e, t) => e === a[t])) return n;
    let l = (function (e, t, r, s) {
        if (
            null == s ||
            !Object.values(e ?? {}).some((e) => {
                let { placement: t } = e;
                return null != t && "active" !== t[0];
            })
        )
            return k;
        let n = (0, m.PS)(
                Object.entries(t).map((e) => {
                    let [t, r] = e;
                    return { channelId: t, record: r };
                }),
                r ?? {},
            ),
            a = (0, m.Sn)(
                n.map((e) => {
                    let { link: t } = e;
                    return t;
                }),
                n,
            ),
            l = [];
        a.stacks.forEach(function e(t) {
            for (let r of (l.push(t), Object.values(t.branches ?? {}))) for (let t of r) null != t.stack && e(t.stack);
        });
        let i = new Map();
        for (let t of l) {
            let r = (0, v.sK)(t, e);
            if ("earlier" !== r && "removed" !== r) {
                if (e?.[(0, v.n2)(t, e)]?.placement?.[0] === "active")
                    for (let { link: e } of t.members) i.delete((0, b.Q_)(e.pullRequest));
                continue;
            }
            for (let { link: e } of t.members) i.set((0, b.Q_)(e.pullRequest), r);
        }
        return { stacks: l, visibility: i };
    })(...t);
    return ((s = t), (n = l), l);
}
var A = r(435558),
    S = r(269082),
    y = r(989388),
    w = r(36300),
    M = r(609959),
    R = r(456460),
    C = r(665043),
    _ = r(690535),
    E = r(947918),
    O = r(617608),
    T = r(686037),
    P = r(353671),
    j = r(610708),
    x = r(710834);
class q {
    prepareObservations;
    accountId;
    source;
    prefix;
    threads = new Map();
    urls = new Map();
    readers = new Map();
    order = [];
    known = new Map();
    dirtyKnown = new Set();
    titleValidity = new Map();
    constructor(e = g.KQ) {
        this.prepareObservations = e;
    }
    prepare(e, t, r) {
        e !== this.accountId &&
            ((this.accountId = e),
            (this.source = void 0),
            (this.prefix = void 0),
            this.threads.clear(),
            this.urls.clear(),
            this.readers.clear(),
            this.known.clear(),
            this.dirtyKnown.clear(),
            this.titleValidity.clear());
        let s = r !== this.prefix;
        this.prefix = r;
        let n = new Set();
        if (t === this.source && !s) return n;
        for (let [e, r] of this.threads) null == t[e] && (this.removeThread(e, r), n.add(e));
        let a = Object.keys(t),
            l = a.length !== this.order.length || a.some((e, t) => e !== this.order[t]);
        for (let e of ((this.order = a), this.order)) {
            let r = t[e],
                a = this.threads.get(e);
            (s || a?.record !== r) && (this.captureThread(e, r, a, s), n.add(e));
        }
        if (l) for (let e of this.readers.keys()) this.dirtyKnown.add(e);
        return (this.prepareKnown(), (this.source = t), n);
    }
    captureThread(e, t, r, s) {
        var n;
        let a = new Set(t.links.map((e) => e.url)),
            l = new Set();
        for (let t of a) {
            let r = this.urls.get(t);
            (null == r && ((r = { key: (0, g.vU)(t), threads: new Set() }), this.urls.set(t, r)),
                r.threads.add(e),
                null != r.key && l.add(r.key));
        }
        for (let t of r?.urls ?? []) a.has(t) || this.removeUrl(e, t);
        for (let t of r?.keys ?? []) l.has(t) || this.removeReader(e, t);
        for (let t of l) {
            let r = this.readers.get(t);
            (null == r && ((r = new Set()), this.readers.set(t, r)), r.add(e));
        }
        let i =
            s ||
            null == r ||
            ((n = r.record),
            n.links !== t.links ||
                n.linkMetadata !== t.linkMetadata ||
                n.earlierChoices !== t.earlierChoices ||
                n.trackedPullRequests !== t.trackedPullRequests ||
                n.dismissedUrls !== t.dismissedUrls)
                ? (0, m.zD)(e, t)
                : r.known;
        if (i !== r?.known) for (let e of [...(r?.keys ?? []), ...l]) this.dirtyKnown.add(e);
        let u =
            null != r && r.record.links === t.links && r.record.linkMetadata === t.linkMetadata
                ? r.observations
                : this.prepareObservations([t], (e) => this.urls.get(e)?.key);
        this.threads.set(e, { record: t, urls: a, keys: l, known: i, observations: u });
    }
    removeUrl(e, t) {
        let r = this.urls.get(t);
        (r?.threads.delete(e), r?.threads.size === 0 && this.urls.delete(t));
    }
    removeReader(e, t) {
        let r = this.readers.get(t);
        (r?.delete(e), r?.size === 0 && this.readers.delete(t));
    }
    prepareKnown() {
        if (0 === this.dirtyKnown.size) return;
        let e = new Map(this.order.map((e, t) => [e, t]));
        for (let t of this.dirtyKnown) {
            let r = [...(this.readers.get(t) ?? [])]
                    .sort((t, r) => (e.get(t) ?? 0) - (e.get(r) ?? 0))
                    .flatMap((e) =>
                        (this.threads.get(e)?.known ?? []).filter((e) => this.urls.get(e.link.url)?.key === t),
                    ),
                s = (0, g.Sh)(r, (e) => this.urls.get(e)?.key).get(t);
            null == s ? this.known.delete(t) : this.known.set(t, s);
        }
        this.dirtyKnown.clear();
    }
    removeThread(e, t) {
        for (let e of t.keys) this.dirtyKnown.add(e);
        for (let r of t.urls) this.removeUrl(e, r);
        for (let r of t.keys) this.removeReader(e, r);
        this.threads.delete(e);
    }
    reconcile(e) {
        let t = this.prepare(e.accountId, e.records, e.prefix);
        t.add(e.changedThreadId);
        let r = new Map();
        for (let t of e.observedLinks ?? []) this.urls.has(t.url) || r.has(t.url) || r.set(t.url, (0, g.vU)(t.url));
        let s = (e) => this.urls.get(e)?.key ?? r.get(e),
            n = this.updateCache(e, s);
        for (let r of (function (e, t) {
            let r = new Set([...Object.keys(e ?? {}), ...Object.keys(t)]),
                s = new Set();
            for (let n of r) {
                let r = e?.[n],
                    a = t[n];
                (r?.title !== a?.title || r?.source !== a?.source || r?.updatedAt !== a?.updatedAt) && s.add(n);
            }
            return s;
        })(e.previousCache, n))
            for (let e of this.readers.get(r) ?? []) t.add(e);
        let a = e.records;
        for (let r of t) {
            let t = e.records[r];
            if (null == t) continue;
            let l = (0, g.vL)(t, n, s);
            l !== t && (a === e.records && (a = { ...a }), (a[r] = l));
        }
        return (this.prepare(e.accountId, a, e.prefix), { githubTitleCache: n, threadDetails: a });
    }
    prepareValidity(e, t) {
        let r = new Set([...Object.values(e).map((e) => e.title), ...t.flatMap((e) => e.title ?? [])]),
            s = new Map(),
            n = new Set();
        for (let e of r) {
            let t = this.titleValidity.get(e) ?? null != (0, x.rL)(e);
            (s.set(e, t), t && n.add(e));
        }
        return ((this.titleValidity = s), n);
    }
    updateCache(e, t) {
        let r, s;
        if ("none" === e.refresh) return e.cache;
        if ("all" === e.refresh)
            ((r = this.order.flatMap((e) => this.threads.get(e)?.observations ?? [])), (s = this.known));
        else {
            let n = this.threads.get(e.changedThreadId);
            if (null == n) return e.cache;
            ((r = [...n.observations, ...this.prepareObservations([{ ...n.record, links: e.observedLinks ?? [] }], t)]),
                (s = (0, g.Sh)(n.known, t)));
        }
        let n = this.prepareValidity(e.cache, r);
        return (0, g.YP)(e.cache, r, e.now, s, n);
    }
}
class $ {
    hasPending;
    prepare;
    idle;
    timeout;
    generation = 0;
    constructor(e, t) {
        ((this.hasPending = e), (this.prepare = t));
    }
    schedule() {
        if (!this.hasPending()) return void this.cancel();
        if (null != this.idle || null != this.timeout) return;
        let e = this.generation,
            t = (t) => {
                if (e !== this.generation) return;
                ((this.idle = void 0), (this.timeout = void 0));
                let r = performance.now();
                (this.prepare(() => performance.now() - r >= 6 || (t?.timeRemaining() ?? 1 / 0) <= 1), this.schedule());
            };
        "function" == typeof requestIdleCallback
            ? (this.idle = requestIdleCallback(t, { timeout: 1e3 }))
            : (this.timeout = setTimeout(() => t(), 0));
    }
    cancel() {
        (this.generation++,
            null != this.idle && (cancelIdleCallback(this.idle), (this.idle = void 0)),
            null != this.timeout && (clearTimeout(this.timeout), (this.timeout = void 0)));
    }
}
var L = r(527408);
let D = new Map();
class N {
    accountId;
    names = new L.$();
    threads = new Map();
    result = new Map();
    order = [];
    update(e, t, r) {
        e !== this.accountId &&
            ((this.accountId = e),
            (this.names = new L.$()),
            this.threads.clear(),
            (this.result = new Map()),
            (this.order = []));
        let s = this.names.update(r),
            n = [...t.keys()],
            a = n.length !== this.order.length || n.some((e, t) => e !== this.order[t]);
        for (let e of this.threads.keys()) t.has(e) || (this.threads.delete(e), (a = !0));
        for (let [e, n] of t) {
            let t = this.threads.get(e);
            if (t?.stacks === n && ![...s].some((e) => t.members.has(e))) continue;
            let l =
                    t?.stacks === n
                        ? t.members
                        : (function e(t) {
                              let r = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new Set();
                              for (let s of t) {
                                  for (let e of (0, v.RU)(s)) r.add(e);
                                  for (let t of Object.values(s.branches ?? {}))
                                      for (let s of t) null != s.stack && e([s.stack], r);
                              }
                              return r;
                          })(n.grouped.stacks),
                i = (function (e, t, r, s) {
                    let n = [],
                        a = new Set();
                    for (let l of e)
                        !(function e(t, l) {
                            let i = (t.chain ?? t.members)[0]?.link.pullRequest;
                            if (null == i || t.members.length < 2 || "merged" === t.bucket) return;
                            let u = s(t),
                                d = t.members.flatMap((e) => {
                                    let { link: t } = e;
                                    return null == t.pullRequest ? [] : [t.pullRequest];
                                }),
                                o = r?.[u]?.name,
                                c = {
                                    stackKey: u,
                                    base: {
                                        pr: i.number,
                                        title: (i.title ?? "").slice(0, 120),
                                        branch: i.branch ?? "",
                                    },
                                    members: d
                                        .filter((e) => e.number !== i.number)
                                        .slice(0, 20)
                                        .map((e) => ({
                                            pr: e.number,
                                            title: (e.title ?? "").slice(0, 120),
                                            branch: e.branch ?? "",
                                            state: e.status ?? "unknown",
                                            parent:
                                                d.find((t) => null != t.branch && t.branch === e.baseBranch)?.number ??
                                                null,
                                        })),
                                    ...(null == o ? {} : { previousName: o }),
                                },
                                p = JSON.stringify([
                                    i.number,
                                    i.branch,
                                    d
                                        .map((e) => [e.number, e.branch, e.baseBranch])
                                        .sort((e, t) => {
                                            let [r] = e,
                                                [s] = t;
                                            return Number(r) - Number(s);
                                        }),
                                ]);
                            for (let r of (a.has(u) ||
                                (a.add(u),
                                n.push({ channelId: l, payload: c, signature: p, memberKeys: (0, v.RU)(t) })),
                            Object.values(t.branches ?? {})))
                                for (let t of r) null != t.stack && e(t.stack, l);
                        })(l, t);
                    return n;
                })(n.grouped.stacks, e, r, (e) => this.names.resolve(e));
            (this.threads.set(e, { stacks: n, members: l, candidates: i }), (a = !0));
        }
        (a &&
            (this.result = new Map(
                n.flatMap((e) => {
                    let t = this.threads.get(e);
                    return null == t ? [] : [[e, t.candidates]];
                }),
            )),
            (this.order = n));
    }
    get(e) {
        return e === this.accountId ? this.result : D;
    }
}
var U = r(64732);
let B = new Set();
class J {
    source;
    inputs = new Map();
    requests = new WeakMap();
    channels = new Map();
    changeMembers(e, t, r) {
        let s = this.channels.get(e);
        for (let n of (null == s && ((s = new Map()), this.channels.set(e, s)), t)) {
            let e = (s.get(n) ?? 0) + r;
            e <= 0 ? s.delete(n) : s.set(n, e);
        }
        0 === s.size && this.channels.delete(e);
    }
    update(e) {
        if (e !== this.source) {
            for (let [t, r] of this.inputs)
                null == e[t] && (this.changeMembers(r.channelId, r.members, -1), this.inputs.delete(t));
            for (let [t, r] of Object.entries(e)) {
                let e,
                    s = this.inputs.get(t);
                ((e =
                    "status-icon" === r.kind
                        ? B
                        : null != s &&
                            (function (e, t) {
                                let r = e.memberKeys,
                                    s = t.memberKeys;
                                return null != r && null != s
                                    ? r.length === s.length && r.every((e, t) => e === s[t])
                                    : null == e.memberKeys &&
                                          null == t.memberKeys &&
                                          e.stackKey === t.stackKey &&
                                          e.signature === t.signature;
                            })(s, r)
                          ? s.members
                          : new Set(r.memberKeys ?? (0, U.o)(r.stackKey, r.signature))),
                    (null == s || s.channelId !== r.channelId || s.members !== e) &&
                        (null != s && this.changeMembers(s.channelId, s.members, -1),
                        this.changeMembers(r.channelId, e, 1)),
                    this.requests.set(r, e),
                    this.inputs.set(t, {
                        channelId: r.channelId,
                        stackKey: r.stackKey,
                        signature: r.signature,
                        memberKeys: r.memberKeys,
                        members: e,
                    }));
            }
            this.source = e;
        }
    }
    hasMember(e, t) {
        return this.channels.get(e)?.has(t) === !0;
    }
    getMembers(e) {
        return this.requests.get(e);
    }
}
class K {
    accountId;
    names = new L.$();
    requests = new J();
    links = new WeakMap();
    getRequestMembers(e, t) {
        if (e === this.accountId) return this.requests.getMembers(t);
    }
    update(e) {
        let { accountId: t, records: r, cache: s, names: n, requests: a, automatic: l } = e;
        (t !== this.accountId &&
            ((this.accountId = t), (this.names = new L.$()), (this.requests = new J()), (this.links = new WeakMap())),
            this.names.update(n),
            this.requests.update(a));
        let i = new Set();
        if (!l) return i;
        let u = r.map((e) => {
                let { channelId: t, record: r } = e,
                    s = this.links.get(r.links);
                return (
                    null == s &&
                        ((s = r.links.flatMap((e) => {
                            let { pullRequest: t } = e;
                            return null == t ? [] : [(0, b.Q_)(t)];
                        })),
                        this.links.set(r.links, s)),
                    { channelId: t, members: s }
                );
            }),
            d = new Set(
                u.flatMap((e) => {
                    let { members: t } = e;
                    return t;
                }),
            );
        for (let { pullRequest: e } of Object.values(s)) {
            let t = e?.link.pullRequest;
            null != t && d.add((0, b.Q_)(t));
        }
        let o = [...d].filter((e) => !this.names.hasHistory(e));
        if (0 === o.length) return i;
        for (let { channelId: e, members: t } of u)
            t.length > 0 && o.some((t) => !this.requests.hasMember(e, t)) && i.add(e);
        return i;
    }
}
let z = { roots: new Map(), groups: new Map(), threadIds: [] };
class W {
    accountId;
    source;
    snapshot = z;
    update(e, t) {
        if (
            (e !== this.accountId && ((this.accountId = e), (this.source = void 0), (this.snapshot = z)),
            t === this.source)
        )
            return;
        if ((0, A.isEqual)(this.source, t)) {
            this.source = t;
            return;
        }
        let r = new Map(),
            s = new Map(),
            n = new Set();
        for (let e of Object.values(t)) {
            (n.add(e.parentThreadId), n.add(e.childThreadId));
            let a = (0, P.Q6)(e.childThreadId, t);
            if (null == a) continue;
            r.set(e.childThreadId, a);
            let l = s.get(a) ?? [];
            (l.push(e), s.set(a, l));
        }
        ((this.source = t), (this.snapshot = { roots: r, groups: s, threadIds: [...n] }));
    }
    get(e) {
        return e === this.accountId ? this.snapshot : z;
    }
}
var V = r(542674),
    F = r(155536);
let H = (0, F.bm)(F.do);
class G {
    accountId;
    projects = new Map();
    names = new Map();
    links = new WeakMap();
    threadItems(e, t) {
        if (null == t) return [];
        let r = this.links.get(t);
        return (
            null == r &&
                ((r = [
                    ...new Map(
                        (r = t.links.flatMap((r) => {
                            if (t.dismissedUrls?.[(0, S.SB)(r)] != null) return [];
                            let s = (function (e, t) {
                                let r, s;
                                if ("page" === e.kind) ((r = "page"), (s = "Pages"));
                                else {
                                    if (
                                        "task" === e.kind ||
                                        !((0, C.HW)(e) || ["artifact", "preview", "build_override"].includes(e.kind))
                                    )
                                        return;
                                    ((r = "other"), (s = (0, C.J)(e.url).domain));
                                }
                                return {
                                    key: `url:${(0, C.Jr)(e.url)}`,
                                    kind: r,
                                    title: e.page?.title ?? e.task?.title ?? e.title ?? e.url,
                                    subtitle: s,
                                    threadId: t,
                                    url: e.url,
                                    link: e,
                                };
                            })(r, e.id);
                            return null == s ? [] : [s];
                        })).map((e) => [e.key, e]),
                    ).values(),
                ]),
                this.links.set(t, r)),
            r
        );
    }
    prepareGroup(e, t, r, s) {
        let n = [
            ...t
                .filter((t) => t.threadIds.includes(e.id) && ["open", "draft", "merged"].includes(t.state))
                .map((t) =>
                    (function (e, t) {
                        let { owner: r, repo: s, number: n, title: a, branch: l } = e;
                        return {
                            key: `pr:${r.toLowerCase()}/${s.toLowerCase()}#${n}`,
                            kind: "pull_request",
                            title: `${r}/${s} #${n}${null == a ? "" : ` \xb7 ${a}`}`,
                            subtitle: l ?? e.state,
                            displayTitle: `#${n} \xb7 ${a ?? "Pull request"}`,
                            tooltip: `${r}/${s} #${n}${null == a ? "" : ` \xb7 ${a}`}${null == l ? "" : ` \xb7 ${l}`}`,
                            threadId: t,
                            url: e.url,
                            pullRequest: e,
                        };
                    })(t, e.id),
                ),
            ...this.threadItems(e, r),
        ];
        if (0 === n.length) return;
        let a = this.names.get(e.id);
        a?.name !== e.name && ((a = { name: e.name, title: (0, V.lJ)(e.name).displayName }), this.names.set(e.id, a));
        let l = new Set(n.map((e) => e.key)),
            i = (s?.grouped.stacks ?? []).filter((e) => e.members.some((e) => l.has((0, S.So)(e.link)))),
            u = new Set(i.flatMap((e) => e.members.map((e) => (0, S.So)(e.link)))),
            d = n.filter((e) => !u.has(e.key)),
            o = [
                ["pull_request", "Pull requests"],
                ["page", "Pages"],
                ["other", "Links"],
            ].flatMap((e) => {
                let [t, r] = e,
                    s = d.filter((e) => e.kind === t);
                return 0 === s.length ? [] : [{ kind: t, title: r, items: s }];
            });
        return { thread: e, title: a.title, items: n, stacks: i, standaloneItems: d, sections: o };
    }
    update(e) {
        let { accountId: t, account: r, getPullRequests: s, getDetails: n, getStacks: a } = e;
        t !== this.accountId &&
            ((this.accountId = t), this.projects.clear(), this.names.clear(), (this.links = new WeakMap()));
        let l = new Set(r.projects.map((e) => e.id));
        for (let e of this.projects.keys()) l.has(e) || this.projects.delete(e);
        for (let e of r.projects) {
            let t = Object.values(r.rememberedThreads)
                    .filter((t) => r.threadProjects[t.id] === e.id)
                    .sort((e, t) => (t.lastActivityAt ?? t.lastSeenAt) - (e.lastActivityAt ?? e.lastSeenAt)),
                l = s(e.id),
                i = t.map((e) => ({ thread: e, record: n(e.id), graph: a(e.id) })),
                u = [
                    l,
                    ...i.flatMap((e) => {
                        let { thread: t, record: r, graph: s } = e;
                        return [t, r, s];
                    }),
                ],
                d = this.projects.get(e.id);
            if (null != d && u.length === d.parts.length && u.every((e, t) => e === d.parts[t])) {
                (d.choices !== e.contextChoices || d.enabled !== (!1 !== e.includeAutoContext)) &&
                    ((d.choices = e.contextChoices),
                    (d.enabled = !1 !== e.includeAutoContext),
                    (d.selection = (0, F.bm)(d.value, e.contextChoices, d.enabled)));
                continue;
            }
            let o = i.flatMap((e) => {
                    let { thread: t, record: r, graph: s } = e,
                        n = this.prepareGroup(t, l, r, s);
                    return null == n ? [] : [n];
                }),
                c = new Map(o.flatMap((e) => e.items.map((e) => [e.key, e]))),
                p = { groups: o, items: c, skippedClosed: l.filter((e) => "closed" === e.state).length };
            this.projects.set(e.id, {
                parts: u,
                value: p,
                choices: e.contextChoices,
                enabled: !1 !== e.includeAutoContext,
                selection: (0, F.bm)(p, e.contextChoices, !1 !== e.includeAutoContext),
            });
        }
    }
    get(e, t) {
        return e !== this.accountId || null == t ? F.do : (this.projects.get(t)?.value ?? F.do);
    }
    getSelection(e, t) {
        return e !== this.accountId || null == t ? H : (this.projects.get(t)?.selection ?? H);
    }
}
var Y = r(151754),
    Z = r.n(Y),
    Q = r(877254);
class X {
    facts = new WeakMap();
    previousBases = new WeakMap();
    normalize = (e) => {
        let t = e.link.pullRequest;
        if (null == t) return;
        this.facts.has(t) || this.facts.set(t, (0, Q.cR)({ ...e, previousBaseBranches: void 0 }));
        let r = this.facts.get(t);
        if (null == r || null == e.previousBaseBranches) return r;
        let s = this.previousBases.get(e.previousBaseBranches);
        if (null == s) {
            for (let t of ((s = []), e.previousBaseBranches)) {
                let e = (0, Q.HV)(t.branch);
                null != e && s.push(e);
            }
            this.previousBases.set(e.previousBaseBranches, s);
        }
        return { ...r, previousBases: s };
    };
}
function ee(e, t, r, s) {
    for (let n of t)
        if (s) {
            let t = e.get(n);
            (null == t && ((t = new Set()), e.set(n, t)), t.add(r));
        } else {
            let t = e.get(n);
            (t?.delete(r), t?.size === 0 && e.delete(n));
        }
}
class et {
    accountId;
    prefix;
    inputs = new Map();
    models = new Map();
    dependencies = new Map();
    automaticDependencies = new Map();
    presentationDependencies = new Map();
    inputVersions = new Map();
    keyReaders = new Map();
    refReaders = new Map();
    normalizer = new X();
    linkKeys = new WeakMap();
    entries = new Map();
    known = [];
    cacheEntries = [];
    recordOrder = [];
    pending = new Set();
    readyToPrepare = new Set();
    requiredThreads;
    manualPreparation = !1;
    requestedThreads = new Map();
    requestedVersion = 0;
    prepareInput(e, t, r) {
        let s = this.inputs.get(e);
        if (!r && t === s?.record) return !1;
        let n = t.links.filter((e) => null != e.pullRequest),
            a = n.flatMap((e) => {
                let r = this.linkKeys.get(e);
                return (
                    null == r && ((r = { key: (0, S.So)(e), url: (0, C.Jr)(e.url) }), this.linkKeys.set(e, r)),
                    [
                        e,
                        t.linkMetadata[r.key],
                        t.earlierChoices?.[r.key],
                        t.trackedPullRequests?.[r.key],
                        t.dismissedUrls?.[r.url],
                    ]
                );
            }),
            l = null != s && a.length === s.parts.length && a.every((e, t) => e === s.parts[t]);
        return !r && l
            ? (this.inputs.set(e, { ...s, record: t }), !1)
            : (this.inputs.set(e, { record: t, parts: a, links: n, known: (0, m.zD)(e, t) }), !0);
    }
    reset(e) {
        ((this.accountId = e),
            this.inputs.clear(),
            this.models.clear(),
            this.dependencies.clear(),
            this.automaticDependencies.clear(),
            this.presentationDependencies.clear(),
            this.inputVersions.clear(),
            this.keyReaders.clear(),
            this.refReaders.clear(),
            this.entries.clear(),
            (this.known = []),
            (this.cacheEntries = []),
            (this.recordOrder = []),
            this.pending.clear(),
            this.readyToPrepare.clear(),
            (this.manualPreparation = !1),
            this.requestedThreads.clear(),
            (this.requestedVersion = 0),
            (this.requiredThreads = void 0),
            (this.normalizer = new X()),
            (this.linkKeys = new WeakMap()));
    }
    removeDependencies(e) {
        let t = this.dependencies.get(e);
        null != t &&
            (ee(this.keyReaders, t.keys, e, !1), ee(this.refReaders, t.refs, e, !1), this.dependencies.delete(e));
    }
    refs(e) {
        let t = this.normalizer.normalize(e);
        if (null == t) return [];
        let r = [t.head, ...t.previousBases];
        return (null != t.base && r.push(t.base), r.map((e) => `${t.repository}:${e}`));
    }
    prepareThread(e, t) {
        let r = (0, m.Sn)(t.links, this.known, {
            threadId: e,
            record: t.record,
            knownEntries: this.entries,
            normalizeNode: this.normalizer.normalize,
            localEntries: t.known,
        });
        (this.registerDependencies(e, t, r.stacks, !1),
            this.models.set(e, { version: (this.models.get(e)?.version ?? 0) + 1, grouped: r }));
    }
    registerDependencies(e, t, r, s) {
        let n = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : t.links,
            a = [...t.known, ...r.flatMap((e) => e.members)],
            l = new Set(a.map((e) => (0, S.So)(e.link))),
            i = new Set(a.flatMap((e) => this.refs(e)));
        for (let e of n) {
            let t = { link: e, updatedAt: e.createdAt };
            for (let r of (l.add((0, S.So)(e)), this.refs(t))) i.add(r);
        }
        for (let e of Object.keys(t.record.earlierChoices ?? {})) l.add(e);
        for (let e of Object.keys(t.record.dismissedUrls ?? {})) l.add(`url:${e}`);
        ((s ? this.presentationDependencies : this.automaticDependencies).set(e, { keys: l, refs: i }),
            this.refreshDependencies(e));
    }
    refreshDependencies(e) {
        this.removeDependencies(e);
        let t = this.automaticDependencies.get(e),
            r = this.presentationDependencies.get(e);
        if (null == t && null == r) return;
        let s = new Set([...(t?.keys ?? []), ...(r?.keys ?? [])]),
            n = new Set([...(t?.refs ?? []), ...(r?.refs ?? [])]);
        (this.dependencies.set(e, { keys: s, refs: n }), ee(this.keyReaders, s, e, !0), ee(this.refReaders, n, e, !0));
    }
    registerPresentation(e, t, r, s) {
        let n = this.inputs.get(t);
        e === this.accountId && null != n && this.registerDependencies(t, n, s, !0, r);
    }
    releasePresentation(e, t) {
        e === this.accountId && this.presentationDependencies.delete(t) && this.refreshDependencies(t);
    }
    getInputVersion(e, t) {
        return e === this.accountId ? (this.inputVersions.get(t) ?? null) : null;
    }
    markChangedReaders(e, t) {
        if (0 === this.dependencies.size) return;
        let r = new Set();
        for (let t of [...this.entries.values(), ...e.values()]) {
            let e = this.normalizer.normalize(t);
            null != e && !0 === t.working && r.add(`${e.repository}:${e.head}`);
        }
        for (let s of new Set([...this.entries.keys(), ...e.keys()])) {
            let n = this.entries.get(s),
                a = e.get(s);
            if (Z()(n, a)) {
                null != n && e.set(s, n);
                continue;
            }
            for (let e of this.keyReaders.get(s) ?? []) t.add(e);
            for (let e of [n, a]) {
                if (null == e) continue;
                for (let r of this.keyReaders.get(`url:${(0, C.Jr)(e.link.url)}`) ?? []) t.add(r);
                let s = this.normalizer.normalize(e);
                if (null == s) continue;
                let n = `${s.repository}:${s.head}`;
                for (let s of this.refs(e))
                    if (s === n || r.has(s)) for (let e of this.refReaders.get(s) ?? []) t.add(e);
            }
        }
    }
    update(e, t, r, s) {
        let n = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
        e !== this.accountId && this.reset(e);
        let { maxSynchronousThreads: a = 1 / 0, requiredThreads: l } = n;
        this.requiredThreads = l;
        let i = s !== this.prefix;
        this.prefix = s;
        let u = new Set(),
            d = t.map((e) => {
                let { channelId: t } = e;
                return t;
            }),
            o = Object.values(r).flatMap((e) => {
                let { pullRequest: t } = e;
                return null == t ? [] : [t];
            }),
            c = new Set(d),
            p = !1;
        for (let e of this.inputs.keys())
            c.has(e) ||
                ((p = !0),
                this.inputs.delete(e),
                this.models.delete(e),
                this.pending.delete(e),
                this.readyToPrepare.delete(e),
                this.removeDependencies(e),
                this.automaticDependencies.delete(e),
                this.presentationDependencies.delete(e),
                this.inputVersions.delete(e));
        for (let { channelId: e, record: r } of t) this.prepareInput(e, r, i) && u.add(e);
        if (
            !p &&
            0 === u.size &&
            d.length === this.recordOrder.length &&
            d.every((e, t) => e === this.recordOrder[t]) &&
            o.length === this.cacheEntries.length &&
            o.every((e, t) => e === this.cacheEntries[t])
        )
            return void this.prepareSmallBatch(a);
        ((this.recordOrder = d), (this.cacheEntries = o));
        let h = [
                ...t.flatMap((e) => {
                    let { channelId: t } = e;
                    return this.inputs.get(t)?.known ?? [];
                }),
                ...o,
            ],
            f = new Map();
        for (let e of h) {
            let t = (0, S.So)(e.link),
                r = f.get(t);
            f.set(t, null == r ? e : (0, g.v7)(r, e));
        }
        for (let e of (this.markChangedReaders(f, u), (this.entries = f), Z()(this.known, h) || (this.known = h), u))
            (this.inputVersions.set(e, {}), this.pending.add(e));
        this.prepareSmallBatch(a);
    }
    isRequired(e) {
        return (
            this.manualPreparation ||
            this.requestedThreads.has(e) ||
            null == this.requiredThreads ||
            this.requiredThreads.has(e)
        );
    }
    prepareSmallBatch(e) {
        (this.refreshPendingDemand(), this.readyToPrepare.size <= e && this.preparePending(() => !1));
    }
    refreshPendingDemand() {
        for (let e of (this.readyToPrepare.clear(), this.requestedThreads.keys()))
            this.pending.has(e) && this.readyToPrepare.add(e);
        for (let e of this.pending) this.isRequired(e) && this.readyToPrepare.add(e);
    }
    requestManualPreparation() {
        ((this.manualPreparation = !0), this.refreshPendingDemand());
    }
    requestThreads(e, t) {
        if (e !== this.accountId) return () => {};
        for (let e of t) this.requestedThreads.set(e, (this.requestedThreads.get(e) ?? 0) + 1);
        this.refreshPendingDemand();
        let r = !1;
        return () => {
            if (!r && e === this.accountId) {
                for (let e of ((r = !0), t)) {
                    let t = this.requestedThreads.get(e) ?? 0;
                    t > 1 ? this.requestedThreads.set(e, t - 1) : this.requestedThreads.delete(e);
                }
                this.refreshPendingDemand();
            }
        };
    }
    getRequestedVersion() {
        return this.requestedVersion;
    }
    preparePending(e) {
        let t = !1;
        for (let r of this.readyToPrepare) {
            let s = this.inputs.get(r);
            if (
                (null != s &&
                    (this.prepareThread(r, s), this.requestedThreads.has(r) && this.requestedVersion++, (t = !0)),
                this.pending.delete(r),
                this.readyToPrepare.delete(r),
                e())
            )
                break;
        }
        return t;
    }
    hasPending() {
        return this.readyToPrepare.size > 0;
    }
    get(e, t) {
        return e !== this.accountId || this.pending.has(t) ? void 0 : this.models.get(t);
    }
    getKnown(e) {
        return e === this.accountId ? this.known : [];
    }
}
var er = r(270297),
    es = r(661191);
function en(e) {
    return (0, x.s6)(e.links.filter((e) => "scheduled_run" !== e.kind));
}
function ea(e, t) {
    return (
        null != t &&
        e.length === t.length &&
        e.every((e, r) => {
            let s = t[r];
            return (
                e.link === s.link &&
                e.metadata === s.metadata &&
                e.earlier === s.earlier &&
                e.tracked === s.tracked &&
                e.dismissed === s.dismissed
            );
        })
    );
}
let el = [],
    ei = [];
class eu {
    accountId;
    threads = new Map();
    inputs = new WeakMap();
    identities = new WeakMap();
    visibility = new Map();
    order = [];
    observations = [];
    rawObservations = {};
    projects = new Map();
    assignments = {};
    reset(e) {
        ((this.accountId = e),
            this.threads.clear(),
            (this.inputs = new WeakMap()),
            (this.identities = new WeakMap()),
            (this.visibility = new Map()),
            (this.order = []),
            (this.observations = []),
            (this.rawObservations = {}),
            this.projects.clear(),
            (this.assignments = {}));
    }
    changedVisibility(e) {
        let t = new Set();
        if (e === this.visibility) return t;
        for (let r of new Set([...this.visibility.keys(), ...e.keys()]))
            this.visibility.get(r) !== e.get(r) && t.add(r);
        return t;
    }
    prepareInputs(e) {
        let t = this.inputs.get(e);
        if (null != t) return t;
        let r = new Set();
        return (
            (t = {
                parts: e.links
                    .filter((e) => "pull_request" === e.kind || null != e.branch)
                    .map((t) => {
                        let s = this.identities.get(t);
                        return (
                            null == s &&
                                ((s = { key: (0, S.So)(t), url: (0, C.Jr)(t.pullRequest?.url ?? t.url) }),
                                this.identities.set(t, s)),
                            r.add(s.key),
                            {
                                link: t,
                                metadata: e.linkMetadata[s.key],
                                earlier: e.earlierChoices?.[s.key],
                                tracked: e.trackedPullRequests?.[s.key],
                                dismissed: e.dismissedUrls?.[s.url],
                            }
                        );
                    }),
                keys: r,
            }),
            this.inputs.set(e, t),
            t
        );
    }
    prepareThread(e, t, r, s) {
        let { visibility: n, changedVisibility: a, prefix: l } = s,
            i = this.threads.get(e),
            u = this.prepareInputs(t),
            d = this.prepareInputs(r),
            o = null != i && [...a].some((e) => i.keys.has(e)),
            c = !ea(u.parts, i?.parts) || l !== i?.prefix || o,
            p = !ea(d.parts, i?.rawParts) || l !== i?.prefix || o,
            h = t.links !== i?.record.links || l !== i?.prefix;
        if (null != i && !c && !p && !h)
            return (this.threads.set(e, { ...i, record: t, rawRecord: r }), { modelChanged: !1, rawChanged: !1 });
        let f = h || null == i ? en(t) : i.model.signalLinks,
            g = i?.model;
        (c || null == g
            ? (g = (function (e, t, r) {
                  let s = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : en(t),
                      n = s.filter((e) => "pull_request" === e.kind),
                      a = n.flatMap((e) => (null == e.pullRequest ? [] : [e.pullRequest])),
                      l = (0, w.UL)(a, t, !0, r),
                      i = (0, w.UL)(a, t, !1, r),
                      u = (0, w.Qb)(e, t),
                      d = (0, w.UL)(u, t, !0, r),
                      o = (function (e, t) {
                          let r = new Map(t.map((e) => [e.url.toLowerCase(), e]));
                          for (let t of e) {
                              let e = r.get(t.url.toLowerCase());
                              r.set(t.url.toLowerCase(), {
                                  ...e,
                                  ...t,
                                  title: t.title ?? e?.title,
                                  branch: t.branch ?? e?.branch,
                                  status: t.status ?? e?.status,
                              });
                          }
                          return [...r.values()];
                      })(l, u),
                      c = (0, w.UL)(o, t, !0, r),
                      p = (0, w.UL)(o, t, !1, r),
                      h = (0, w.lN)(c, t, r),
                      f = (function (e) {
                          let { threadId: t, record: r, all: s, signalLinks: n, activeSignals: a } = e,
                              l = n.filter((e) => "pull_request" === e.kind),
                              i = s
                                  .filter((e) => r.dismissedUrls?.[(0, C.Jr)(e.url)] == null)
                                  .map((e) => {
                                      let t = n.find((t) => "pull_request" === t.kind && t.pullRequest?.url === e.url),
                                          r = a.find((t) => t.url === e.url),
                                          s = n.find((t) => null != t.branch && t.pullRequest?.url === e.url)?.branch;
                                      return {
                                          ...e,
                                          ...t?.pullRequest,
                                          ...r,
                                          title: r?.title ?? t?.pullRequest?.title ?? e.title,
                                          branch: r?.branch ?? t?.pullRequest?.branch ?? s ?? e.branch,
                                          status: r?.status ?? t?.pullRequest?.status ?? e.status,
                                      };
                                  }),
                              u = i.map((e) => ({
                                  ...(l.find((t) => t.url === e.url) ?? {
                                      messageId: es.default.castChannelIdAsMessageId(t),
                                      createdAt: 0,
                                  }),
                                  kind: "pull_request",
                                  url: e.url,
                                  pullRequest: { ...e, status: e.status ?? ("unknown" === e.state ? void 0 : e.state) },
                              }));
                          return { detailsPullRequests: i, detailsLinks: u, mentioned: (0, b.Zw)(l, r) };
                      })({ threadId: e, record: t, all: c, signalLinks: s, activeSignals: i });
                  return {
                      hasMergedPullRequest: l.some((e) => "merged" === e.status),
                      signalLinks: s,
                      links: n,
                      working: l,
                      activeSignals: i,
                      observed: u,
                      projectPullRequests: d,
                      all: c,
                      active: p,
                      primary: h,
                      ...f,
                  };
              })(e, t, n, f))
            : f !== g.signalLinks && (g = { ...g, signalLinks: f }),
            p && (this.rawObservations[e] = r === t ? g.projectPullRequests : (0, w.UL)((0, w.Qb)(e, r), r, !0, n)));
        let m = new Set([...u.keys, ...d.keys]);
        return (
            this.threads.set(e, {
                version: (i?.version ?? 0) + +!!c,
                record: t,
                rawRecord: r,
                prefix: l,
                keys: m,
                parts: u.parts,
                rawParts: d.parts,
                model: g,
            }),
            { modelChanged: c, rawChanged: p }
        );
    }
    prepareProjects(e, t) {
        let r = new Set();
        for (let s of new Set([...Object.keys(this.assignments), ...Object.keys(t)])) {
            let n = this.assignments[s],
                a = t[s];
            (e.has(s) || n !== a) && (null != n && r.add(n), null != a && r.add(a));
        }
        for (let e of r) {
            let r = (0, er.MV)(this.rawObservations, t, e);
            0 === r.length ? this.projects.delete(e) : this.projects.set(e, r);
        }
        this.assignments = t;
    }
    update(e) {
        let { accountId: t, records: r, rawRecords: s, visibility: n, assignments: a, prefix: l } = e;
        t !== this.accountId && this.reset(t);
        let i = this.changedVisibility(n),
            u = r.map((e) => {
                let { channelId: t } = e;
                return t;
            }),
            d = new Set(u),
            o = new Set(),
            c = u.length !== this.order.length || u.some((e, t) => e !== this.order[t]);
        for (let e of this.threads.keys())
            d.has(e) || (this.threads.delete(e), delete this.rawObservations[e], o.add(e), (c = !0));
        for (let { channelId: e, record: t } of r) {
            let r = this.prepareThread(e, t, s[e] ?? t, { visibility: n, changedVisibility: i, prefix: l });
            ((c = r.modelChanged || c), r.rawChanged && o.add(e));
        }
        (c && (this.observations = u.flatMap((e) => this.threads.get(e)?.model.projectPullRequests ?? [])),
            this.prepareProjects(o, a),
            (this.visibility = n),
            (this.order = u));
    }
    get(e, t) {
        return e === this.accountId ? this.threads.get(t)?.model : void 0;
    }
    getVersion(e, t) {
        return e === this.accountId ? (this.threads.get(t)?.version ?? 0) : 0;
    }
    getObservations(e) {
        return e === this.accountId ? this.observations : ei;
    }
    getProject(e, t) {
        return e !== this.accountId || null == t ? el : (this.projects.get(t) ?? el);
    }
}
class ed {
    accountId;
    records;
    relationships;
    threads = new Map();
    messageThreads = new Map();
    linkTargets = new WeakMap();
    index(e, t, r) {
        for (let { messageId: s } of t.links)
            if (r) {
                let t = this.messageThreads.get(s);
                (null == t && ((t = new Set()), this.messageThreads.set(s, t)), t.add(e));
            } else {
                let t = this.messageThreads.get(s);
                (t?.delete(e), t?.size === 0 && this.messageThreads.delete(s));
            }
    }
    update(e, t, r) {
        if (
            (e !== this.accountId &&
                ((this.accountId = e),
                (this.records = void 0),
                (this.relationships = void 0),
                this.threads.clear(),
                this.messageThreads.clear(),
                (this.linkTargets = new WeakMap())),
            t === this.records && r === this.relationships)
        )
            return;
        let s = this.changedRelationshipThreads(r);
        for (let [e, r] of this.threads) null == t[e] && (this.index(e, r.source, !1), this.threads.delete(e));
        for (let [e, n] of Object.entries(t)) {
            let t = this.threads.get(e);
            if (n === t?.source && !s.has(e)) continue;
            let a = t?.source.links !== n.links,
                l = t?.record.links;
            if (a || s.has(e)) {
                for (let e of n.links) this.linkTargets.has(e) || this.linkTargets.set(e, (0, P.Yd)(e));
                l = (0, P.W6)(n.links, r, (e) => this.linkTargets.get(e));
            }
            a && (null != t && this.index(e, t.source, !1), this.index(e, n, !0));
            let i = null == l || l.length === n.links.length ? n : { ...n, links: l };
            this.threads.set(e, { version: (t?.version ?? 0) + 1, source: n, record: i });
        }
        ((this.records = t), (this.relationships = r));
    }
    changedRelationshipThreads(e) {
        let t = new Set();
        if (e === this.relationships) return t;
        let r = this.relationships ?? {};
        for (let s of new Set([...Object.keys(r), ...Object.keys(e)]))
            if (r[s] !== e[s]) {
                for (let n of [r[s], e[s]])
                    if (null != n)
                        for (let e of [n.spawnMessageId, es.default.castChannelIdAsMessageId(n.childThreadId)])
                            for (let r of this.messageThreads.get(e) ?? []) t.add(r);
            }
        return t;
    }
    get(e, t) {
        return e === this.accountId ? this.threads.get(t)?.record : void 0;
    }
    getVersion(e, t) {
        return e === this.accountId ? (this.threads.get(t)?.version ?? 0) : 0;
    }
}
class eo {
    accountId;
    threads = new Map();
    update(e, t, r) {
        e !== this.accountId && ((this.accountId = e), this.threads.clear());
        let s = new Map(
                t.map((e) => {
                    let { channelId: t, record: r } = e;
                    return [t, r];
                }),
            ),
            n = new Set([...s.keys(), ...Object.keys(r ?? {})]);
        for (let e of this.threads.keys()) n.has(e) || this.threads.delete(e);
        for (let e of n) {
            let t = s.get(e),
                n = r?.[e]?.messages,
                l = this.threads.get(e);
            if (l?.record === t && l?.source === n) continue;
            let i = l?.legacy ?? {};
            if (null == t) i = {};
            else {
                var a;
                ((a = l?.record),
                    (null == a ||
                        a.links !== t.links ||
                        a.controlPanelLinks !== t.controlPanelLinks ||
                        a.messageRecords !== t.messageRecords ||
                        a.messageAuthors !== t.messageAuthors ||
                        a.linkMetadata !== t.linkMetadata ||
                        a.artifactGroups !== t.artifactGroups ||
                        a.groupMetadata !== t.groupMetadata ||
                        a.scheduledRunMessages !== t.scheduledRunMessages ||
                        a.buildOverrideMessages !== t.buildOverrideMessages) &&
                        (i = !(function (e) {
                            function t(t) {
                                return e.messageRecords?.[t] == null;
                            }
                            return (
                                e.links.some(
                                    (e) => "scheduled_run" !== e.kind && "build_override" !== e.kind && t(e.messageId),
                                ) ||
                                (e.controlPanelLinks ?? []).some(
                                    (e) => "scheduled_run" !== e.kind && "build_override" !== e.kind && t(e.messageId),
                                ) ||
                                e.artifactGroups.some((e) => t(e.messageId)) ||
                                (e.scheduledRunMessages ?? []).some((e) => t(e.messageId)) ||
                                (e.buildOverrideMessages ?? []).some((e) => t(e.messageId))
                            );
                        })(t)
                            ? {}
                            : (0, E.Z)(t)));
            }
            let u = l?.summaries ?? new Map();
            if (n !== l?.source)
                for (let e of ((u = new Map()), Object.values(n ?? {}))) {
                    let t = l?.summaries.get(e.id);
                    u.set(e.id, t?.summary === e ? t : { summary: e });
                }
            this.threads.set(e, { record: t, source: n, legacy: i, summaries: u });
        }
    }
    get(e, t, r) {
        if (e !== this.accountId) return;
        let s = this.threads.get(t);
        return s?.legacy[r] ?? s?.summaries.get(r);
    }
}
let ec = new u.A("CapLocalStore"),
    ep = { stacks: [], visibility: new Map() };
var eh = r(649724);
let ef = [];
class eg {
    source;
    threadIds = [];
    update(e, t) {
        let r = this.source;
        (null == r ||
            r.accountId !== e ||
            r.remembered !== t.rememberedThreads ||
            r.summaries !== t.threadSummaries ||
            r.projects !== t.threadProjects ||
            r.details !== t.threadDetails ||
            r.order !== t.threadOrder) &&
            ((this.threadIds = [
                ...new Set([
                    ...Object.keys(t.rememberedThreads),
                    ...Object.keys(t.threadSummaries ?? {}),
                    ...Object.keys(t.threadProjects),
                    ...Object.keys(t.threadDetails),
                    ...t.threadOrder,
                ]),
            ]),
            (this.source = {
                accountId: e,
                remembered: t.rememberedThreads,
                summaries: t.threadSummaries,
                projects: t.threadProjects,
                details: t.threadDetails,
                order: t.threadOrder,
            }));
    }
    get(e) {
        return this.source?.accountId === e ? this.threadIds : ef;
    }
}
var em = r(899073);
let ev = {},
    eb = { enabled: !0, nameStacks: !0 },
    ek = { enabled: !1, nameStacks: !1 },
    eI = !1,
    eA = new u.A("CapLocalStore"),
    eS = new (class {
        schedule;
        preparedRelations = new W();
        preparedDetails = new ed();
        preparedMessageFallbacks = new eo();
        preparedStacks = new et();
        preparedNaming = new N();
        stackDemand = new K();
        preparedPullRequests = new eu();
        preparedGitHubTitles = new q();
        preparedProjectContext = new G();
        failedPreparation;
        constructor(e) {
            this.schedule = e;
        }
        prepareDetails(e, t, r, s) {
            let n = d.default.getId();
            if (this.failedPreparation?.account !== e || this.failedPreparation.userId !== n) {
                try {
                    (this.preparedGitHubTitles.prepare(
                        n,
                        e.threadDetails,
                        e.config?.links?.workingPullRequestBranchPrefix,
                    ),
                        r.update(n, e),
                        this.preparedRelations.update(n, t.getSubconversations()),
                        this.preparedDetails.update(n, e.threadDetails, t.getSubconversations()));
                    let a = t.getTrackedThreadIds().flatMap((e) => {
                        let t = this.preparedDetails.get(n, e);
                        return null == t ? [] : [{ channelId: e, record: t }];
                    });
                    this.preparedMessageFallbacks.update(n, a, e.threadSummaries);
                    let l = t.getGitHubTitleCache(),
                        i = t.getAutomations(),
                        u = this.stackDemand.update({
                            accountId: n,
                            records: a,
                            cache: l,
                            names: e.stackNames,
                            requests: t.getCapRequests(),
                            automatic: (0, c.L)() && i.enabled && i.nameStacks,
                        });
                    (this.preparedStacks.update(n, a, l, e.config?.links?.workingPullRequestBranchPrefix, {
                        maxSynchronousThreads: 8,
                        requiredThreads: u,
                    }),
                        this.prepareNaming(t));
                    let d = I(e.stackNames, e.threadDetails, e.githubTitleCache, e.config);
                    (s(d),
                        this.preparedPullRequests.update({
                            accountId: n,
                            records: a,
                            rawRecords: e.threadDetails,
                            visibility: d.visibility,
                            assignments: e.threadProjects,
                            prefix: e.config?.links?.workingPullRequestBranchPrefix,
                        }),
                        this.prepareProjectContext(e),
                        (this.failedPreparation = void 0));
                } catch (t) {
                    this.failPreparation(t, n, e, s);
                }
                this.schedule();
            }
        }
        prepareNaming(e) {
            let t = d.default.getId(),
                r = new Map(
                    e.getTrackedThreadIds().flatMap((e) => {
                        let r = this.preparedStacks.get(t, e);
                        return null == r ? [] : [[e, r]];
                    }),
                );
            this.preparedNaming.update(t, r, e.getStackNames());
        }
        prepareProjectContext(e) {
            let t = d.default.getId();
            this.preparedProjectContext.update({
                accountId: t,
                account: e,
                getPullRequests: (e) => this.preparedPullRequests.getProject(t, e),
                getDetails: (e) => this.preparedDetails.get(t, e),
                getStacks: (e) => this.preparedStacks.get(t, e),
            });
        }
        failPreparation(e, t, r, s) {
            ((this.preparedGitHubTitles = new q()),
                (this.preparedDetails = new ed()),
                (this.preparedMessageFallbacks = new eo()),
                (this.preparedStacks = new et()),
                (this.preparedNaming = new N()),
                (this.stackDemand = new K()),
                (this.preparedPullRequests = new eu()),
                (this.preparedProjectContext = new G()),
                s(ep),
                (this.failedPreparation = { userId: t, account: r }),
                ec.error("Unable to prepare Cap data", e));
        }
    })(() => a?.schedule()),
    ey = (0, j.N_)("Cap local state", (e) => {
        let t,
            r = d.default.getId();
        if (null == r || !(0, c.L)()) return !1;
        let s = eh.A.load(),
            n = s.users[r] ?? f.Jo,
            a = Date.now();
        try {
            t = (function (e, t, r, s, n) {
                var a;
                let l = (function (e, t, r, s, n) {
                    switch (t.type) {
                        case "CAP_PROJECT_CONTEXT_UPDATE":
                            return (
                                t.delivery.userId === s && {
                                    ...e,
                                    projectContextDeliveries: {
                                        ...e.projectContextDeliveries,
                                        [t.delivery.threadId]: {
                                            ...t.delivery,
                                            forwardedMessageContext:
                                                (0, O.w)(t.delivery.forwardedMessageContext ?? null) ?? void 0,
                                        },
                                    },
                                }
                            );
                        case "CAP_PROJECT_CONTEXT_CLEAR":
                            let a;
                            return (
                                (a = { ...e.projectContextDeliveries }),
                                delete a[t.threadId],
                                { ...e, projectContextDeliveries: a }
                            );
                        case "CAP_DERIVED_MESSAGES_OBSERVE":
                        case "CAP_DERIVED_MESSAGES_DELETE":
                            return (function (e, t, r, s) {
                                if (
                                    "CAP_DERIVED_MESSAGES_DELETE" === t.type &&
                                    null == e.threadDetails[t.threadId] &&
                                    e.threadSummaries?.[t.threadId] == null
                                )
                                    return !1;
                                let { record: n, summary: a } = (0, E.y)({
                                        record: e.threadDetails[t.threadId],
                                        summary: e.threadSummaries?.[t.threadId],
                                        messages: "CAP_DERIVED_MESSAGES_OBSERVE" === t.type ? t.messages : [],
                                        deleted: "CAP_DERIVED_MESSAGES_DELETE" === t.type ? t.messageIds : [],
                                        threadId: t.threadId,
                                        now: r,
                                        titleCache: e.githubTitleCache,
                                    }),
                                    l =
                                        null != e.threadDetails[t.threadId] ||
                                        n.links.length > 0 ||
                                        n.artifactGroups.length > 0 ||
                                        Object.keys(n.messageRecords ?? {}).length > 0
                                            ? n
                                            : void 0;
                                if (
                                    l === e.threadDetails[t.threadId] &&
                                    (0, A.isEqual)(a, e.threadSummaries?.[t.threadId])
                                )
                                    return !1;
                                let i = null == l ? e.threadDetails : { ...e.threadDetails, [t.threadId]: l },
                                    { githubTitleCache: u, threadDetails: d } = (function (e, t, r, s, n) {
                                        let a =
                                                "CAP_DERIVED_MESSAGES_DELETE" === r.type
                                                    ? new Set(r.messageIds)
                                                    : new Set(),
                                            l = new Set(
                                                (e.threadDetails[r.threadId]?.links ?? [])
                                                    .filter((t) =>
                                                        (
                                                            e.threadDetails[r.threadId].linkMetadata[(0, S.So)(t)]
                                                                ?.sourceMessageIds ?? [t.messageId]
                                                        ).some((e) => a.has(e)),
                                                    )
                                                    .map((e) => (0, g.vU)(e.url)),
                                            ),
                                            i = Object.fromEntries(
                                                Object.entries(e.githubTitleCache ?? {}).filter((e) => {
                                                    let [t] = e;
                                                    return !l.has(t);
                                                }),
                                            ),
                                            u =
                                                "CAP_DERIVED_MESSAGES_DELETE" === r.type ||
                                                r.messages.some((e) =>
                                                    e.details?.links?.some((e) => {
                                                        let { link: t } = e;
                                                        return null != (0, g.vU)(t.url);
                                                    }),
                                                );
                                        if (null != n)
                                            return n.titles.reconcile({
                                                accountId: n.accountId,
                                                records: t,
                                                changedThreadId: r.threadId,
                                                previousCache: e.githubTitleCache,
                                                cache: u ? i : (e.githubTitleCache ?? i),
                                                refresh: u ? "all" : "none",
                                                prefix: e.config?.links?.workingPullRequestBranchPrefix,
                                                now: s,
                                            });
                                        let d = u
                                            ? (0, g.X6)(
                                                  i,
                                                  Object.values(t),
                                                  s,
                                                  Object.entries(t).flatMap((e) => {
                                                      let [t, r] = e;
                                                      return (0, m.zD)(t, r);
                                                  }),
                                              )
                                            : (e.githubTitleCache ?? i);
                                        return {
                                            githubTitleCache: d,
                                            threadDetails: Object.fromEntries(
                                                Object.entries(t).map((e) => {
                                                    let [t, r] = e;
                                                    return [t, (0, g.vL)(r, d)];
                                                }),
                                            ),
                                        };
                                    })(e, i, t, r, s);
                                return {
                                    ...e,
                                    githubTitleCache: u,
                                    threadDetails: (0, y.n)(d),
                                    threadSummaries: { ...e.threadSummaries, [t.threadId]: a },
                                    statusObservations: { ...e.statusObservations, [t.threadId]: a.observation },
                                };
                            })(e, t, r, n);
                        case "CAP_SUBCONVERSATIONS_COLLAPSE":
                            return (
                                (e.collapsedSubconversations?.[t.threadId] ?? !1) !== t.collapsed && {
                                    ...e,
                                    collapsedSubconversations: {
                                        ...e.collapsedSubconversations,
                                        [t.threadId]: t.collapsed,
                                    },
                                }
                            );
                        case "CAP_SUBCONVERSATIONS_OBSERVE":
                            let l = { ...e.subconversations },
                                i = !1;
                            for (let e of t.relationships) {
                                if (e.childThreadId === e.parentThreadId) continue;
                                let t = l[e.childThreadId];
                                if (t?.origin === "breadcrumb" && "starter" === e.origin) {
                                    if (
                                        e.parentThreadId !== t.parentThreadId ||
                                        null == e.parentSourceMessageId ||
                                        t.parentSourceMessageId === e.parentSourceMessageId
                                    )
                                        continue;
                                    ((l[e.childThreadId] = { ...t, parentSourceMessageId: e.parentSourceMessageId }),
                                        (i = !0));
                                    continue;
                                }
                                if (
                                    t?.parentThreadId !== e.parentThreadId ||
                                    t.spawnMessageId !== e.spawnMessageId ||
                                    (null != e.parentSourceMessageId &&
                                        t.parentSourceMessageId !== e.parentSourceMessageId)
                                ) {
                                    if (
                                        ((l[e.childThreadId] = { ...t, ...e }), null == (0, P.Q6)(e.childThreadId, l))
                                    ) {
                                        null == t ? delete l[e.childThreadId] : (l[e.childThreadId] = t);
                                        continue;
                                    }
                                    i = !0;
                                }
                            }
                            if (!i) return !1;
                            let u = Object.fromEntries(
                                Object.entries(l)
                                    .sort((e, t) => t[1].observedAt - e[1].observedAt)
                                    .slice(0, 1e3),
                            );
                            return { ...e, subconversations: u, rememberedThreads: (0, P.mj)(e.rememberedThreads, u) };
                        case "CAP_PULL_REQUEST_TRACK":
                            return (function (e, t, r) {
                                let s = e.threadDetails[t.threadId] ?? (0, w.$j)(void 0, {}, r, t.threadId),
                                    n = (0, b.Q_)(t.pullRequest);
                                if (s.trackedPullRequests?.[n] === t.tracked) return !1;
                                let a = s.links.find((e) => (0, S.So)(e) === n)?.messageId,
                                    l = s.linkMetadata[n],
                                    i =
                                        t.tracked && null != a && null != l
                                            ? { ...s.linkMetadata, [n]: { ...l, trackedMessageId: a } }
                                            : s.linkMetadata;
                                return {
                                    ...e,
                                    threadDetails: (0, y.n)({
                                        ...e.threadDetails,
                                        [t.threadId]: (0, w.$j)(
                                            {
                                                ...s,
                                                linkMetadata: i,
                                                trackedPullRequests: { ...s.trackedPullRequests, [n]: t.tracked },
                                            },
                                            {},
                                            r,
                                            t.threadId,
                                        ),
                                    }),
                                };
                            })(e, t, r);
                        case "CAP_AUTOMATIONS_SET":
                            let d;
                            return (
                                (d = t.enabled),
                                {
                                    ...e,
                                    automations: { enabled: t.enabled, nameStacks: t.nameStacks },
                                    capRequests:
                                        d && t.nameStacks
                                            ? e.capRequests
                                            : Object.fromEntries(
                                                  Object.entries(e.capRequests ?? {}).map((e) => {
                                                      let [r, s] = e;
                                                      return [
                                                          r,
                                                          "pending" !== s.status ||
                                                          (t.enabled && ("name-stack" !== s.kind || t.nameStacks))
                                                              ? s
                                                              : { ...s, status: "ignored" },
                                                      ];
                                                  }),
                                              ),
                                }
                            );
                        case "CAP_STACK_MEMBERS_OBSERVE":
                            let o = { ...e.stackNames },
                                c = !1;
                            for (let { key: e, members: r } of t.stacks) {
                                let t = o[e],
                                    s = [...new Set([...(t?.memberKeys ?? []), ...r])].sort();
                                (0, A.isEqual)(t?.memberKeys, s) ||
                                    ((c = !0), (o[e] = { ...t, name: t?.name ?? null, memberKeys: s }));
                            }
                            return !!c && { ...e, stackNames: o };
                        case "CAP_CLIENT_REQUEST_SET":
                            let h, k, I, j;
                            return (
                                (h = { ...e.capRequests }),
                                null == t.request ? delete h[t.id] : (h[t.id] = t.request),
                                (k = null == t.request ? void 0 : e.stackNames?.[t.request.stackKey]),
                                (I =
                                    t.request?.manual === !0 ||
                                    (k?.source !== "user" && (k?.source != null || k?.name == null))),
                                (j = { ...e, capRequests: h }),
                                t.request?.kind === "name-stack" &&
                                    "pending" === t.request.status &&
                                    I &&
                                    (j.stackNames = {
                                        ...e.stackNames,
                                        [t.request.stackKey]: {
                                            ...k,
                                            name: k?.name ?? null,
                                            source: k?.source ?? (k?.name != null ? "user" : "cap"),
                                            requestId: t.id,
                                            signature: t.request.signature,
                                            memberKeys: [
                                                ...new Set([...(k?.memberKeys ?? []), ...(t.request.memberKeys ?? [])]),
                                            ].sort(),
                                        },
                                    }),
                                j
                            );
                        case "CAP_STACK_NAME_PROPOSE":
                            let x, q;
                            return (
                                (x = e.stackNames?.[t.stackId]),
                                (q = e.capRequests?.[t.requestId]),
                                ((x?.source !== "user" && (x?.source != null || x?.name == null)) ||
                                    q?.manual === !0) &&
                                    x?.requestId === t.requestId &&
                                    q?.status === "answered" && {
                                        ...e,
                                        stackNames: {
                                            ...e.stackNames,
                                            [t.stackId]: {
                                                ...x,
                                                name: t.name,
                                                source: "cap",
                                                requestId: t.requestId,
                                                proposedAt: t.proposedAt,
                                            },
                                        },
                                    }
                            );
                        case "CAP_STACK_NAME_SET":
                            let $;
                            return (
                                ($ = (0, v.Lm)(t.name)),
                                !(
                                    e.stackNames?.[t.stackId]?.name === $ &&
                                    "user" === e.stackNames[t.stackId].source &&
                                    null == e.stackNames[t.stackId].requestId &&
                                    (null == t.memberKeys ||
                                        (0, A.isEqual)(e.stackNames[t.stackId].memberKeys, t.memberKeys))
                                ) && {
                                    ...e,
                                    stackNames: {
                                        ...e.stackNames,
                                        [t.stackId]: {
                                            ...e.stackNames?.[t.stackId],
                                            name: $,
                                            source: "user",
                                            ...(e.stackNames?.[t.stackId]?.requestId == null
                                                ? {}
                                                : { requestId: void 0 }),
                                            ...(null == t.memberKeys ? {} : { memberKeys: t.memberKeys }),
                                        },
                                    },
                                }
                            );
                        case "CAP_STACK_PLACEMENT_SET":
                            let L;
                            return (
                                (L = e.stackNames?.[t.stackId]),
                                (L?.placement?.[0] !== t.placement || L.placement[1] !== t.mergeState) && {
                                    ...e,
                                    stackNames: {
                                        ...e.stackNames,
                                        [t.stackId]: {
                                            ...L,
                                            name: L?.name ?? null,
                                            placement: [t.placement, t.mergeState],
                                        },
                                    },
                                }
                            );
                        case "CAP_LAST_PLACE_SET":
                            return !(0, A.isEqual)(e.lastPlace, t.lastPlace) && { ...e, lastPlace: t.lastPlace };
                        case "CAP_MANUAL_STATUS_SET":
                            let D;
                            return (
                                (D = { ...e.manualStatuses }),
                                null == t.manual ? delete D[t.threadId] : (D[t.threadId] = t.manual),
                                {
                                    ...e,
                                    manualStatuses: Object.fromEntries(
                                        Object.entries(D)
                                            .sort((e, t) => t[1].setAt - e[1].setAt)
                                            .slice(0, 500),
                                    ),
                                }
                            );
                        case "CAP_STATUS_OBSERVE":
                            let N = e.statusObservations?.[t.threadId],
                                U = (0, _.T8)(N, t.observation);
                            if ((0, A.isEqual)(N, U)) return !1;
                            let B = { ...e.statusObservations, [t.threadId]: U };
                            return {
                                ...e,
                                statusObservations: Object.fromEntries(
                                    Object.entries(B)
                                        .sort(
                                            (e, t) =>
                                                Math.max(t[1].capUpdatedAt ?? 0, t[1].humanMessageAt ?? 0) -
                                                Math.max(e[1].capUpdatedAt ?? 0, e[1].humanMessageAt ?? 0),
                                        )
                                        .slice(0, 500),
                                ),
                            };
                        case "CAP_HOME_DRAFT_SET":
                            return {
                                ...e,
                                homeDraft:
                                    null == t.draft
                                        ? void 0
                                        : { ...t.draft, messageContext: (0, O.w)(t.draft.messageContext) },
                            };
                        case "CAP_TOUR_SET":
                            return { ...e, tour: t.tour };
                        case "CAP_CONFIG_SET":
                            let J = null == t.config ? null : (0, p.RL)(t.config).config;
                            if (null != t.config && null == J) return !1;
                            let K = new Map(e.channels.map((e) => [e.channelId, e]));
                            for (let e of J?.channels ?? []) K.set(e.channelId, e);
                            let z = {};
                            return (
                                J?.botUserId !== e.config?.botUserId &&
                                    (z = {
                                        threadSummaries: Object.fromEntries(
                                            Object.entries(e.threadSummaries ?? {}).map((e) => {
                                                let [t, r] = e;
                                                return [t, (0, T.CN)(r, J?.botUserId)];
                                            }),
                                        ),
                                        statusObservations: Object.fromEntries(
                                            Object.entries(e.threadSummaries ?? {}).map((e) => {
                                                let [t, r] = e;
                                                return [t, (0, T.CN)(r, J?.botUserId).observation];
                                            }),
                                        ),
                                        threadDetails: Object.fromEntries(
                                            Object.entries(e.threadDetails).map((e) => {
                                                let [t, s] = e;
                                                return [
                                                    t,
                                                    (0, w.$j)(
                                                        {
                                                            ...s,
                                                            messageRecords: Object.fromEntries(
                                                                Object.entries(s.messageRecords ?? {}).filter((e) => {
                                                                    let [, t] = e;
                                                                    return t.summary.authorId === J?.botUserId;
                                                                }),
                                                            ),
                                                        },
                                                        { sourceConfig: J },
                                                        r,
                                                        t,
                                                    ),
                                                ];
                                            }),
                                        ),
                                    }),
                                { ...e, config: J, configSavedAt: r, ...z, channels: [...K.values()] }
                            );
                        case "CAP_THREAD_RESCAN_UPDATE":
                        default:
                            return !1;
                        case "CAP_HISTORY_FILTERS_SET":
                            return { ...e, historyFilters: t.filters };
                        case "CAP_BOARD_PROJECT_FILTER_SET":
                            return { ...e, boardProjectIds: [...new Set(t.projectIds)] };
                        case "CAP_CHANNEL_ADD":
                            return (
                                !e.channels.some((e) => {
                                    let { channelId: r } = e;
                                    return r === t.channel.channelId;
                                }) && { ...e, channels: [...e.channels, t.channel] }
                            );
                        case "CAP_CHANNEL_REMOVE":
                            return (
                                !!e.channels.some((e) => {
                                    let { channelId: r } = e;
                                    return r === t.channelId;
                                }) && {
                                    ...e,
                                    channels: e.channels.filter((e) => {
                                        let { channelId: r } = e;
                                        return r !== t.channelId;
                                    }),
                                    lastUsedChannelId: e.lastUsedChannelId === t.channelId ? null : e.lastUsedChannelId,
                                }
                            );
                        case "CAP_CHANNEL_SEND_MODE_CLEAR":
                            let W;
                            return (
                                (W = { ...e.channelSendModes }), delete W[t.channelId], { ...e, channelSendModes: W }
                            );
                        case "CAP_SEND_MODE_SET":
                            return null == t.channelId
                                ? { ...e, defaultSendMode: t.mode }
                                : { ...e, channelSendModes: { ...e.channelSendModes, [t.channelId]: t.mode } };
                        case "CAP_PIN_SET":
                            return { ...e, pinned: t.pinned };
                        case "CAP_DETAILS_HISTORY_PREFERENCES":
                            return { ...e, detailsHistoryPreferences: (0, R.A4)(t.preferences) };
                        case "CAP_CODE_REFERENCE_SORT_SET":
                            return e.codeReferenceSort !== t.sort && { ...e, codeReferenceSort: t.sort };
                        case "CAP_PROJECT_STYLE_SET":
                            return e.projectStyle !== t.projectStyle && { ...e, projectStyle: t.projectStyle };
                        case "CAP_LIST_DENSITY_SET":
                            return { ...e, listDensity: t.density, listDensityVersion: 1 };
                        case "CAP_AUTO_JUMP_SET":
                            return { ...e, openCapThreadsInCapArea: t.enabled };
                        case "CAP_THREAD_IMPORT":
                            if (null != e.rememberedThreads[t.thread.id]) return !1;
                            let V = { ...e.threadProjects };
                            return (
                                delete V[t.thread.id],
                                {
                                    ...e,
                                    threadProjects: V,
                                    rememberedThreads: { ...e.rememberedThreads, [t.thread.id]: t.thread },
                                }
                            );
                        case "CAP_PROJECT_CREATE":
                            return (
                                !(
                                    0 === t.name.length ||
                                    e.projects.some((e) => {
                                        let { id: r } = e;
                                        return r === t.id;
                                    })
                                ) && {
                                    ...e,
                                    threadProjects:
                                        null == t.threadId
                                            ? e.threadProjects
                                            : { ...e.threadProjects, [t.threadId]: t.id },
                                    projects: [
                                        ...e.projects,
                                        {
                                            ...t.defaults,
                                            includeAutoContext: t.defaults.includeAutoContext ?? !0,
                                            mutedUntil: null,
                                            archivedAt: null,
                                            id: t.id,
                                            name: t.name,
                                            createdAt: r,
                                            updatedAt: r,
                                            orderKey: (0, f.on)(e.projects.length),
                                        },
                                    ],
                                }
                            );
                        case "CAP_PROJECT_UPDATE":
                            return (
                                0 !== t.name.length &&
                                !!e.projects.some((e) => {
                                    let { id: r } = e;
                                    return r === t.projectId;
                                }) && {
                                    ...e,
                                    projects: e.projects.map((e) =>
                                        e.id === t.projectId ? { ...e, ...t.defaults, name: t.name, updatedAt: r } : e,
                                    ),
                                }
                            );
                        case "CAP_PROJECT_MUTE":
                        case "CAP_PROJECT_ARCHIVE":
                            return (
                                !!e.projects.some((e) => {
                                    let { id: r } = e;
                                    return r === t.projectId;
                                }) && {
                                    ...e,
                                    projects: e.projects.map((e) =>
                                        e.id !== t.projectId
                                            ? e
                                            : "CAP_PROJECT_MUTE" === t.type
                                              ? { ...e, mutedUntil: t.mutedUntil, updatedAt: r }
                                              : { ...e, archivedAt: t.archived ? r : null, updatedAt: r },
                                    ),
                                }
                            );
                        case "CAP_PROJECT_DELETE":
                            if (
                                !e.projects.some((e) => {
                                    let { id: r } = e;
                                    return r === t.projectId;
                                })
                            )
                                return !1;
                            let F = { ...e.collapsedProjects };
                            return (
                                delete F[t.projectId],
                                {
                                    ...e,
                                    projects: e.projects.filter((e) => {
                                        let { id: r } = e;
                                        return r !== t.projectId;
                                    }),
                                    threadProjects: Object.fromEntries(
                                        Object.entries(e.threadProjects).filter((e) => {
                                            let [, r] = e;
                                            return r !== t.projectId;
                                        }),
                                    ),
                                    collapsedProjects: F,
                                }
                            );
                        case "CAP_PROJECT_DEFAULTS_SET":
                            return (
                                !!e.projects.some((e) => {
                                    let { id: r } = e;
                                    return r === t.projectId;
                                }) && {
                                    ...e,
                                    projects: e.projects.map((e) =>
                                        e.id === t.projectId ? { ...e, ...t.defaults, updatedAt: r } : e,
                                    ),
                                }
                            );
                        case "CAP_LAST_USED_CHANNEL_SET":
                            return { ...e, lastUsedChannelId: t.channelId };
                        case "CAP_THREAD_DETAILS_OBSERVE":
                        case "CAP_PULL_REQUESTS_OBSERVE":
                            return (function (e, t, r, s) {
                                let n = e.threadDetails[t.threadId],
                                    a = (0, w.$j)(
                                        n,
                                        "CAP_THREAD_DETAILS_OBSERVE" === t.type
                                            ? t.observation
                                            : (0, w.or)(t.pullRequests),
                                        r,
                                        t.threadId,
                                        e.githubTitleCache,
                                    );
                                if (a === n) return !1;
                                let l =
                                        "CAP_THREAD_DETAILS_OBSERVE" === t.type
                                            ? (t.observation.links?.map((e) => {
                                                  let { link: t } = e;
                                                  return t;
                                              }) ?? [])
                                            : ((0, w.or)(t.pullRequests).links?.map((e) => {
                                                  let { link: t } = e;
                                                  return t;
                                              }) ?? []),
                                    { githubTitleCache: i, threadDetails: u } = (function (e, t, r, s, n) {
                                        let { now: a, context: l } = n;
                                        if (null != l)
                                            return l.titles.reconcile({
                                                accountId: l.accountId,
                                                records: { ...e.threadDetails, [t]: r },
                                                changedThreadId: t,
                                                previousCache: e.githubTitleCache,
                                                cache: e.githubTitleCache ?? {},
                                                refresh: "thread",
                                                observedLinks: s,
                                                prefix: e.config?.links?.workingPullRequestBranchPrefix,
                                                now: a,
                                            });
                                        let i = (0, g.X6)(
                                                e.githubTitleCache ?? {},
                                                [r, { ...r, links: s }],
                                                a,
                                                (0, m.zD)(t, r),
                                            ),
                                            u = Object.fromEntries(
                                                Object.entries({ ...e.threadDetails, [t]: r }).map((e) => {
                                                    let [t, r] = e;
                                                    return [t, (0, g.vL)(r, i)];
                                                }),
                                            );
                                        return { githubTitleCache: i, threadDetails: u };
                                    })(e, t.threadId, a, l, { now: r, context: s });
                                return { ...e, githubTitleCache: i, threadDetails: (0, y.n)(u) };
                            })(e, t, r, n);
                        case "CAP_DETAILS_EARLIER_SET":
                            let H, G, Y, Z, Q;
                            return (
                                (H = (0, S.So)(t.link)),
                                (G = e.threadDetails[t.threadId]),
                                (Y =
                                    null != G?.links.find((e) => (0, S.So)(e) === H)
                                        ? G
                                        : (0, w.$j)(
                                              G,
                                              { links: [{ link: t.link, sourceUpdatedAt: t.link.createdAt }] },
                                              r,
                                              t.threadId,
                                          )),
                                (Z = (0, S.Pe)(t.link)),
                                (Q = { ...Y.earlierChoices, [H]: { earlier: t.earlier, state: Z } }),
                                {
                                    ...e,
                                    threadDetails: (0, y.n)({
                                        ...e.threadDetails,
                                        [t.threadId]: { ...Y, earlierChoices: Q, lastAccessedAt: r },
                                    }),
                                }
                            );
                        case "CAP_DETAILS_HISTORY_SETTINGS":
                            return { ...e, historySettings: (0, M.tV)(t.settings) };
                        case "CAP_DETAILS_SECTION_EXPAND":
                            let X;
                            return (
                                (X = e.threadDetails[t.threadId] ?? (0, w.$j)(void 0, {}, r)),
                                {
                                    ...e,
                                    threadDetails: (0, y.n)({
                                        ...e.threadDetails,
                                        [t.threadId]: {
                                            ...X,
                                            expandedSections: { ...X.expandedSections, [t.section]: t.expanded },
                                            lastAccessedAt: r,
                                        },
                                    }),
                                }
                            );
                        case "CAP_DETAILS_EARLIER_EXPAND":
                            let ee;
                            return (
                                (ee = e.threadDetails[t.threadId] ?? (0, w.$j)(void 0, {}, r)),
                                (ee.expandedEarlier?.[t.section] ?? !1) !== t.expanded && {
                                    ...e,
                                    threadDetails: (0, y.n)({
                                        ...e.threadDetails,
                                        [t.threadId]: {
                                            ...ee,
                                            expandedEarlier: { ...ee.expandedEarlier, [t.section]: t.expanded },
                                            lastAccessedAt: r,
                                        },
                                    }),
                                }
                            );
                        case "CAP_DETAILS_LINK_DISMISS":
                            let et = e.threadDetails[t.threadId];
                            if (null == et) return !1;
                            let er = (0, C.Jr)(t.url),
                                es = { ...et.dismissedUrls };
                            return (
                                (null != es[er]) !== t.dismissed &&
                                (t.dismissed ? (es[er] = r) : delete es[er],
                                {
                                    ...e,
                                    threadDetails: { ...e.threadDetails, [t.threadId]: { ...et, dismissedUrls: es } },
                                })
                            );
                        case "CAP_THREAD_DETAILS_TOUCH":
                            let en;
                            return (
                                (en = e.threadDetails[t.threadId]),
                                null != en &&
                                    en.lastAccessedAt !== r && {
                                        ...e,
                                        threadDetails: {
                                            ...e.threadDetails,
                                            [t.threadId]: { ...en, lastAccessedAt: r },
                                        },
                                    }
                            );
                        case "CAP_THREAD_REMOVE":
                            let ea, el, ei, eu, ed, eo, ec, ep, eh;
                            return (
                                (ea = { ...e.threadSummaries }),
                                delete ea[t.threadId],
                                (el = { ...e.manualStatuses }),
                                (ei = { ...e.statusObservations }),
                                delete el[t.threadId],
                                delete ei[t.threadId],
                                (eu = { ...e.threadProjects }),
                                (ed = { ...e.threadOrderKeys }),
                                (eo = { ...e.subconversations }),
                                null != eo[t.threadId] && (eo[t.threadId] = { ...eo[t.threadId], left: !0 }),
                                (ec = { ...e.rememberedThreads }),
                                (ep = { ...e.threadDetails }),
                                (eh = { ...e.threadPullRequests }),
                                delete eu[t.threadId],
                                delete ed[t.threadId],
                                delete ec[t.threadId],
                                delete ep[t.threadId],
                                delete eh[t.threadId],
                                {
                                    ...e,
                                    subconversations: eo,
                                    threadProjects: eu,
                                    threadOrderKeys: ed,
                                    lastPlace:
                                        e.lastPlace?.view === "thread" && e.lastPlace.threadId === t.threadId
                                            ? { view: "home" }
                                            : e.lastPlace,
                                    manualStatuses: el,
                                    threadSummaries: ea,
                                    statusObservations: ei,
                                    rememberedThreads: ec,
                                    threadDetails: ep,
                                    threadPullRequests: eh,
                                    threadOrder: e.threadOrder.filter((e) => e !== t.threadId),
                                }
                            );
                        case "CAP_THREAD_DETAILS_CLEAR":
                            let ef, eg;
                            return (
                                (ef = { ...e.threadDetails }),
                                (eg = { ...e.threadPullRequests }),
                                delete ef[t.threadId],
                                delete eg[t.threadId],
                                { ...e, threadDetails: ef, threadPullRequests: eg }
                            );
                        case "CAP_THREADS_REMEMBER":
                            let em = { ...e.rememberedThreads };
                            for (let e of t.threads) {
                                let t = em[e.id];
                                em[e.id] = {
                                    ...t,
                                    ...e,
                                    createdAt: t?.createdAt ?? e.createdAt,
                                    titleChangedAt:
                                        e.titleChangedAt ?? (t?.name === e.name ? t.titleChangedAt : void 0),
                                };
                            }
                            let ev = { ...e.subconversations };
                            for (let e of t.threads) ev[e.id]?.left && (ev[e.id] = { ...ev[e.id], left: !1 });
                            return { ...e, subconversations: ev, rememberedThreads: (0, P.mj)(em, ev) };
                        case "CAP_HISTORY_SECTION_COLLAPSE":
                            return {
                                ...e,
                                collapsedHistorySections: { ...e.collapsedHistorySections, [t.section]: t.collapsed },
                            };
                        case "CAP_PROJECTS_SECTION_COLLAPSE":
                            return { ...e, collapsedProjects: { ...e.collapsedProjects, projects: t.collapsed } };
                        case "CAP_PROJECT_COLLAPSE":
                            return {
                                ...e,
                                collapsedProjects: {
                                    ...e.collapsedProjects,
                                    [t.projectId ?? "uncategorized"]: t.collapsed,
                                },
                            };
                        case "CAP_PROJECT_REORDER":
                            let eb = e.projects.find((e) => {
                                let { id: r } = e;
                                return r === t.projectId;
                            });
                            if (null == eb || t.projectId === t.beforeProjectId) return !1;
                            let ek = e.projects.filter((e) => {
                                    let { id: r } = e;
                                    return r !== t.projectId;
                                }),
                                eI = ek.findIndex((e) => {
                                    let { id: r } = e;
                                    return r === t.beforeProjectId;
                                });
                            return (
                                ek.splice(eI < 0 ? ek.length : eI, 0, eb),
                                { ...e, projects: ek.map((e, t) => ({ ...e, orderKey: (0, f.on)(t), updatedAt: r })) }
                            );
                        case "CAP_THREAD_MOVE":
                        case "CAP_THREAD_PROJECT_SET":
                            if (
                                null != t.projectId &&
                                !e.projects.some((e) => {
                                    let { id: r } = e;
                                    return r === t.projectId;
                                })
                            )
                                return !1;
                            let eA = { ...e.threadProjects };
                            null == t.projectId ? delete eA[t.threadId] : (eA[t.threadId] = t.projectId);
                            let eS = e.threadOrder;
                            if ("CAP_THREAD_MOVE" === t.type) {
                                let e = (eS = [...new Set([...t.currentThreadOrder, ...eS])].filter(
                                    (e) => e !== t.threadId,
                                )).indexOf(t.beforeThreadId);
                                eS.splice(e < 0 ? eS.length : e, 0, t.threadId);
                            }
                            return {
                                ...e,
                                threadProjects: eA,
                                explicitThreadProjects: { ...e.explicitThreadProjects, [t.threadId]: !0 },
                                threadOrder: eS,
                                threadOrderKeys: Object.fromEntries(eS.map((e, t) => [e, (0, f.on)(t)])),
                            };
                    }
                })(e, t, r, s, null == n ? void 0 : { accountId: s, titles: n });
                return (
                    !1 !== l &&
                    ((a = (function (e, t, r) {
                        if (
                            "CAP_PULL_REQUEST_TRACK" === t.type ||
                            "CAP_DETAILS_EARLIER_SET" === t.type ||
                            "CAP_DETAILS_LINK_DISMISS" === t.type
                        ) {
                            let s = e.threadDetails[t.threadId];
                            null != s &&
                                (e = {
                                    ...e,
                                    githubTitleCache: (0, g.X6)(
                                        e.githubTitleCache ?? {},
                                        [s],
                                        r,
                                        (0, m.zD)(t.threadId, s),
                                    ),
                                });
                        }
                        return e;
                    })(
                        (function (e, t, r) {
                            if ("CAP_DETAILS_EARLIER_SET" === r.type || "CAP_DETAILS_LINK_DISMISS" === r.type) {
                                let s = "CAP_DETAILS_EARLIER_SET" === r.type ? r.link.url : r.url,
                                    n = I(e.stackNames, e.threadDetails, e.githubTitleCache, e.config).stacks.find(
                                        (t) =>
                                            t.members.some((e) => {
                                                let { link: t } = e;
                                                return t.url === s;
                                            }) &&
                                            ("earlier" === (0, v.sK)(t, e.stackNames) ||
                                                "removed" === (0, v.sK)(t, e.stackNames)),
                                    );
                                if (null != n) {
                                    let r = (0, v.n2)(n, e.stackNames),
                                        s = e.stackNames?.[r];
                                    s?.placement != null &&
                                        "active" !== s.placement[0] &&
                                        (t = {
                                            ...t,
                                            stackNames: {
                                                ...t.stackNames,
                                                [r]: { ...s, placement: ["active", (0, v.Au)(n)] },
                                            },
                                        });
                                }
                            }
                            return t;
                        })(e, l, t),
                        t,
                        r,
                    )),
                    "CAP_THREAD_REMOVE" === t.type &&
                        (a = {
                            ...a,
                            githubTitleCache: Object.fromEntries(
                                Object.entries(a.githubTitleCache ?? {}).map((e) => {
                                    let [r, s] = e;
                                    if (s.pullRequest?.threadId !== t.threadId) return [r, s];
                                    let { pullRequest: n, ...a } = s;
                                    return [r, a];
                                }),
                            ),
                        }),
                    a)
                );
            })(n, e, a, r, eS.preparedGitHubTitles);
        } catch (e) {
            return ((eS.preparedGitHubTitles = new q()), eA.error("Unable to update Cap state", e), !1);
        }
        if (!1 === t || !1 === eh.A.save({ ...s, users: { ...s.users, [r]: { ...t, updatedAt: a } } })) return !1;
        (0, h.R6)(t.config);
    }),
    ew = [],
    eM = {};
class eR extends l.Ay.Store {
    static displayName = "CapLocalStore";
    scheduleMuteExpiry() {
        clearTimeout(this.muteExpiryTimer);
        let e = Math.min(
            ...this.getProjects()
                .map((e) => {
                    let { mutedUntil: t } = e;
                    return t ?? 0;
                })
                .filter((e) => e > Date.now()),
        );
        Number.isFinite(e) &&
            (this.muteExpiryTimer = setTimeout(
                () => {
                    (this.emitChange(), this.scheduleMuteExpiry());
                },
                Math.min(e - Date.now(), 0x7fffffff),
            ));
    }
    prepareConfiguration(e) {
        if (this.configSummary?.source !== e)
            try {
                this.configSummary = {
                    source: e,
                    value:
                        null == e
                            ? ""
                            : JSON.stringify(
                                  Object.fromEntries(
                                      Object.entries(e).map((e) => {
                                          let [t, r] = e;
                                          return [
                                              t,
                                              (function (e) {
                                                  if (null != e && "object" == typeof e) {
                                                      let t = Array.isArray(e) ? e.length : Object.keys(e).length;
                                                      return `${t} ${1 === t ? "entry" : "entries"}`;
                                                  }
                                                  return "number" == typeof e ? e : "Configured";
                                              })(r),
                                          ];
                                      }),
                                  ),
                                  null,
                                  2,
                              ),
                };
            } catch (e) {
                ((this.configSummary = void 0), eA.error("Unable to prepare Cap configuration summary", e));
            }
    }
    prepareDetails() {
        let e = this.getCurrent();
        (this.prepareConfiguration(e.config),
            eS.prepareDetails(e, this, this.trackedThreads, (e) => {
                this.stackPresentations = e;
            }));
    }
    prepareStackNamingCandidates() {
        let e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : () => !1,
            t = !(arguments.length > 1) || void 0 === arguments[1] || arguments[1],
            r = d.default.getId(),
            s = this.getCurrent(),
            n = eS.preparedStacks.getRequestedVersion(),
            l = !1;
        try {
            (t && eS.preparedStacks.requestManualPreparation(),
                (l = eS.preparedStacks.preparePending(e)) && !eS.preparedStacks.hasPending() && eS.prepareNaming(this),
                l && eS.prepareProjectContext(s));
        } catch (e) {
            (eS.failPreparation(e, r, s, (e) => {
                this.stackPresentations = e;
            }),
                (l = !0));
        }
        (a?.schedule(),
            l &&
                (n !== eS.preparedStacks.getRequestedVersion() || !eS.preparedStacks.hasPending()) &&
                this.emitChange());
    }
    synchronizeRuntimeUser() {
        let e = d.default.getId(),
            t = (0, c.L)();
        return (
            (e !== this.runtimeUserId || t !== this.runtimeAccess) &&
            ((this.runtimeUserId = e),
            (this.runtimeAccess = t),
            (0, h.R6)(t ? this.getCurrent().config : null),
            this.prepareDetails(),
            this.scheduleMuteExpiry(),
            !0)
        );
    }
    initialize(e) {
        ((this.trackedThreads = new eg()),
            (this.runtimeUserId = void 0),
            (this.runtimeAccess = void 0),
            (this.configSummary = void 0),
            (this.stackPresentations = ep),
            null == a &&
                (a = new $(
                    () => eS.preparedStacks.hasPending(),
                    (e) => this.prepareStackNamingCandidates(e, !1),
                )),
            this.waitFor(d.default, em.A, o.default),
            void 0 !== e && eh.A.initialize(e),
            (this.runtimeUserId = d.default.getId()),
            (this.runtimeAccess = (0, c.L)()),
            (0, h.R6)(this.runtimeAccess ? this.getCurrent().config : null),
            eI ||
                ((eI = !0),
                this.syncWith(
                    [d.default, o.default],
                    (0, j.N_)("Cap account", () => this.synchronizeRuntimeUser()),
                ),
                eh.A.subscribe(
                    (0, j.N_)("Cap saved state", () => {
                        ((0, h.R6)((0, c.L)() ? this.getCurrent().config : null),
                            this.prepareDetails(),
                            this.scheduleMuteExpiry(),
                            this.emitChange());
                    }),
                )),
            this.prepareDetails(),
            this.scheduleMuteExpiry());
    }
    getCurrent() {
        let e = d.default.getId();
        return null == e ? f.Jo : (eh.A.load().users[e] ?? f.Jo);
    }
    getGitHubTitleCache() {
        return this.getCurrent().githubTitleCache ?? eM;
    }
    getLastPlace() {
        return this.getCurrent().lastPlace;
    }
    getProjectContextDeliveries() {
        return this.getCurrent().projectContextDeliveries;
    }
    getHomeDraft() {
        return this.getCurrent().homeDraft;
    }
    getStatusIconMappings() {
        return em.A.getAccount();
    }
    getCapRequests() {
        return this.getCurrent().capRequests ?? ev;
    }
    getPreparedRequestMembers(e) {
        return eS.stackDemand.getRequestMembers(d.default.getId(), e);
    }
    getAutomations() {
        return eh.A.isReadOnly() ? ek : (this.getCurrent().automations ?? eb);
    }
    getPreparedStackNamingCandidates() {
        return eS.preparedNaming.get(d.default.getId());
    }
    isStackNamingPreparationPending() {
        return eS.preparedStacks.hasPending();
    }
    getStackNames() {
        return this.getCurrent().stackNames;
    }
    getTourState() {
        return this.getCurrent().tour;
    }
    isPinned() {
        return this.getCurrent().pinned;
    }
    getConfigSavedAt() {
        return this.getCurrent().configSavedAt;
    }
    getConfigSummary() {
        return this.configSummary?.value ?? "";
    }
    getConfig() {
        return this.getCurrent().config;
    }
    getConfigState() {
        return (0, p.qS)(this.getConfig());
    }
    getDetailsHistoryPreferences() {
        return this.getCurrent().detailsHistoryPreferences;
    }
    getCodeReferenceSort() {
        return this.getCurrent().codeReferenceSort ?? "grouped";
    }
    getProjectStyle() {
        return this.getCurrent().projectStyle;
    }
    getListDensity() {
        return this.getCurrent().listDensity;
    }
    shouldOpenCapThreadsInCapArea() {
        return this.getCurrent().openCapThreadsInCapArea;
    }
    getProjects() {
        return this.getCurrent().projects;
    }
    getProject(e) {
        return this.getProjects().find((t) => {
            let { id: r } = t;
            return r === e;
        });
    }
    isProjectMuted(e) {
        let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now(),
            r = null == e ? null : this.getProject(e)?.mutedUntil;
        return null != r && (-1 === r || r > t);
    }
    getProjectDefaults(e) {
        return (
            this.getCurrent().projects.find((t) => {
                let { id: r } = t;
                return r === e;
            }) ?? f.yM
        );
    }
    getChannels() {
        return "ready" === this.getConfigState() ? this.getCurrent().channels : f.Jo.channels;
    }
    getHistoryFilters() {
        return this.getCurrent().historyFilters;
    }
    getBoardProjectFilter() {
        return this.getCurrent().boardProjectIds;
    }
    getLastUsedChannelId() {
        return this.getCurrent().lastUsedChannelId;
    }
    getSendModeOverride(e) {
        return this.getCurrent().channelSendModes[e] ?? null;
    }
    getSendMode(e) {
        let t = this.getCurrent();
        return (null == e ? void 0 : t.channelSendModes[e]) ?? t.defaultSendMode;
    }
    getDetailsHistorySettings() {
        return this.getCurrent().historySettings ?? f.Jo.historySettings;
    }
    getThreadDetails(e) {
        return eS.preparedDetails.get(d.default.getId(), e);
    }
    getThreadDerivedVersion(e) {
        return eS.preparedDetails.getVersion(d.default.getId(), e);
    }
    getStackPresentations() {
        return this.stackPresentations ?? ep;
    }
    getPreparedThreadStacks(e) {
        return eS.preparedStacks.get(d.default.getId(), e);
    }
    getPullRequestGraphInputVersion(e) {
        return eS.preparedStacks.getInputVersion(d.default.getId(), e);
    }
    registerPullRequestPresentation(e, t, r) {
        eS.preparedStacks.registerPresentation(d.default.getId(), e, t, r);
    }
    releasePullRequestPresentation(e) {
        eS.preparedStacks.releasePresentation(d.default.getId(), e);
    }
    getPreparedKnownPullRequests() {
        return eS.preparedStacks.getKnown(d.default.getId());
    }
    getPreparedThreadPullRequests(e) {
        return eS.preparedPullRequests.get(d.default.getId(), e);
    }
    getPreparedThreadPullRequestVersion(e) {
        return eS.preparedPullRequests.getVersion(d.default.getId(), e);
    }
    getPreparedPullRequestObservations() {
        return eS.preparedPullRequests.getObservations(d.default.getId());
    }
    getThreadPullRequests(e) {
        return this.getPreparedThreadPullRequests(e)?.projectPullRequests ?? ew;
    }
    getProjectPullRequests(e) {
        return eS.preparedPullRequests.getProject(d.default.getId(), e);
    }
    getProjectContextSource(e) {
        return eS.preparedProjectContext.get(d.default.getId(), e);
    }
    getProjectContextSelection(e) {
        return eS.preparedProjectContext.getSelection(d.default.getId(), e);
    }
    requestProjectContextStacks(e) {
        let t = Object.entries(this.getCurrent().threadProjects)
                .filter((t) => {
                    let [, r] = t;
                    return r === e;
                })
                .map((e) => {
                    let [t] = e;
                    return t;
                }),
            r = eS.preparedStacks.requestThreads(d.default.getId(), t);
        return (
            a?.schedule(),
            () => {
                (r(), a?.schedule());
            }
        );
    }
    getTrackedThreadIds() {
        return this.trackedThreads.get(d.default.getId());
    }
    getManualStatus(e) {
        return this.getCurrent().manualStatuses?.[e];
    }
    getStatusObservation(e) {
        return this.getCurrent().statusObservations?.[e] ?? this.getCurrent().threadSummaries?.[e]?.observation;
    }
    getThreadSummary(e) {
        return this.getCurrent().threadSummaries?.[e];
    }
    getDerivedMessage(e, t) {
        return (
            this.getThreadDetails(e)?.messageRecords?.[t] ?? eS.preparedMessageFallbacks.get(d.default.getId(), e, t)
        );
    }
    getRememberedThreadRecords() {
        return this.getCurrent().rememberedThreads;
    }
    getRememberedThreads() {
        return Object.values(this.getCurrent().rememberedThreads);
    }
    getRememberedThread(e) {
        return this.getCurrent().rememberedThreads[e];
    }
    getSubconversationRelations() {
        return eS.preparedRelations.get(d.default.getId());
    }
    getSubconversations() {
        return this.getCurrent().subconversations ?? f.Jo.subconversations;
    }
    isSubconversationsCollapsed(e) {
        return this.getCurrent().collapsedSubconversations?.[e] ?? !1;
    }
    getThreadProject(e) {
        let t = this.getCurrent();
        if (t.explicitThreadProjects?.[e] || null != t.threadProjects[e]) return t.threadProjects[e] ?? null;
        let r = this.getSubconversationRelations().roots.get(e);
        return null == r ? null : (t.threadProjects[r] ?? null);
    }
    getThreadOrder() {
        return this.getCurrent().threadOrder;
    }
    isProjectsSectionCollapsed() {
        return this.getCurrent().collapsedProjects.projects ?? !1;
    }
    isProjectCollapsed(e) {
        return this.getCurrent().collapsedProjects[e ?? "uncategorized"] ?? !1;
    }
    isHistorySectionCollapsed(e) {
        return this.getCurrent().collapsedHistorySections[e] ?? "Older" === e;
    }
    getUserAgnosticState() {
        return eh.A.load();
    }
}
function eC(e) {
    let t = e_.getLastPlace();
    return t?.view === "thread" && t.threadId === e && ey({ type: "CAP_LAST_PLACE_SET", lastPlace: { view: "home" } });
}
let e_ = new eR(
        i.h,
        (0, j.Lb)("CapLocalStore", {
            CAP_PROJECT_CONTEXT_UPDATE: ey,
            CAP_PROJECT_CONTEXT_CLEAR: ey,
            CAP_SUBCONVERSATIONS_OBSERVE: ey,
            CAP_SUBCONVERSATIONS_COLLAPSE: ey,
            CAP_PULL_REQUEST_TRACK: ey,
            CHANNEL_DELETE: (e) => {
                let { channel: t } = e;
                return eC(t.id);
            },
            THREAD_DELETE: (e) => {
                let { channel: t } = e;
                return eC(t.id);
            },
            CAP_MANUAL_STATUS_SET: ey,
            CAP_STATUS_OBSERVE: ey,
            CAP_SEND_MODE_SET: ey,
            CAP_CHANNEL_SEND_MODE_CLEAR: ey,
            CAP_HOME_DRAFT_SET: ey,
            CAP_TOUR_SET: ey,
            CAP_CONFIG_SET: ey,
            CAP_HISTORY_FILTERS_SET: ey,
            CAP_BOARD_PROJECT_FILTER_SET: ey,
            CAP_DETAILS_LINK_DISMISS: ey,
            CAP_DETAILS_EARLIER_SET: ey,
            CAP_DETAILS_HISTORY_SETTINGS: ey,
            CAP_DETAILS_HISTORY_PREFERENCES: ey,
            CAP_DETAILS_SECTION_EXPAND: ey,
            CAP_DETAILS_EARLIER_EXPAND: ey,
            CAP_THREAD_DETAILS_TOUCH: ey,
            CAP_THREAD_DETAILS_OBSERVE: ey,
            CAP_THREAD_DETAILS_CLEAR: ey,
            CAP_DERIVED_MESSAGES_OBSERVE: ey,
            CAP_DERIVED_MESSAGES_DELETE: ey,
            CAP_THREAD_REMOVE: ey,
            CAP_CLIENT_REQUEST_SET: ey,
            CAP_STACK_MEMBERS_OBSERVE: ey,
            CAP_AUTOMATIONS_SET: ey,
            CAP_STACK_NAME_PROPOSE: ey,
            CAP_STACK_NAME_SET: ey,
            CAP_STACK_PLACEMENT_SET: ey,
            CAP_LAST_PLACE_SET: ey,
            CAP_CHANNEL_ADD: ey,
            CAP_CHANNEL_REMOVE: ey,
            CAP_PIN_SET: ey,
            CAP_AUTO_JUMP_SET: ey,
            CAP_LIST_DENSITY_SET: ey,
            CAP_CODE_REFERENCE_SORT_SET: ey,
            CAP_PROJECT_STYLE_SET: ey,
            CAP_THREAD_IMPORT: ey,
            CAP_PROJECT_CREATE: ey,
            CAP_PROJECT_UPDATE: ey,
            CAP_PROJECT_MUTE: ey,
            CAP_PROJECT_ARCHIVE: ey,
            CAP_PROJECT_DELETE: ey,
            CAP_PROJECT_DEFAULTS_SET: ey,
            CAP_LAST_USED_CHANNEL_SET: ey,
            CAP_THREADS_REMEMBER: ey,
            CAP_PULL_REQUESTS_OBSERVE: ey,
            CAP_THREAD_PROJECT_SET: ey,
            CAP_PROJECT_COLLAPSE: ey,
            CAP_PROJECTS_SECTION_COLLAPSE: ey,
            CAP_HISTORY_SECTION_COLLAPSE: ey,
            CAP_THREAD_MOVE: ey,
            CAP_PROJECT_REORDER: ey,
        }),
    ),
    eE = e_;
