r.d(t, { A: () => j });
var n = r(855986),
    a = r(73153),
    i = r(626584),
    o = r(46653),
    l = r(952604),
    s = r(610708),
    c = r(385703),
    d = r(2053);
r(321073);
var u = r(269082),
    p = r(665043),
    _ = r(941128),
    h = r(896168),
    m = r(961431),
    g = r(487093),
    f = r(468164);
function v(e) {
    let { record: t, knownCards: r, targetMetadata: n, threadId: a } = e;
    return function (e) {
        let i = (0, u.So)(e),
            o = (0, m.aN)(e, n[i], a),
            l = o.pullRequest;
        if (null == l) return o;
        let s = (0, f.B6)(l) ? void 0 : r.get(i);
        if (s?.link.pullRequest == null) return o;
        let c = s.link.pullRequest,
            d = (0, f.ci)(l, t);
        return {
            ...o,
            ...(d
                ? {
                      messageId: c.cardMessageId ?? s.link.messageId,
                      channelId: c.cardChannelId ?? s.threadId ?? s.link.channelId,
                  }
                : {}),
            pullRequest: {
                ...l,
                title: l.title ?? c.title,
                titleSource: l.titleSource ?? (null == c.title ? void 0 : "cache"),
                status: l.status ?? c.status,
                cardBacked: (0, f.B6)(l),
                cardMessageId: c.cardMessageId ?? s.link.messageId,
                cardChannelId: c.cardChannelId ?? s.threadId ?? s.link.channelId,
            },
        };
    };
}
let x = {
    stackBuckets: { active: [], merged: [], earlier: [], removed: [] },
    buckets: { active: [], merged: [], earlier: [] },
    removed: [],
    activeMentioned: [],
    earlierMentioned: [],
    earlierCount: 0,
    actionLinks: [],
};
class y {
    known;
    knownCards = new Map();
    threads = new Map();
    update(e) {
        let t,
            r,
            n,
            a,
            { threadId: i, record: o, model: l, known: s, stackNames: c, presentation: d, botId: x } = e,
            y = [
                l?.detailsLinks,
                l?.signalLinks,
                o?.links,
                o?.linkMetadata,
                o?.messageRecords,
                o?.messageAuthors,
                o?.deletedMessageIds,
                o?.earlierChoices,
                o?.trackedPullRequests,
                o?.dismissedUrls,
                e.graphVersion ?? s,
                c,
                d.stacks,
                x,
            ],
            b = this.threads.get(i),
            k = null != b && y.every((e, t) => e === b.dependencies[t]);
        if (k && b.known === s) return !1;
        this.known !== s &&
            ((this.knownCards = (function (e) {
                let t = new Map();
                for (let r of e) {
                    if (null == r.link.pullRequest || !(0, f.B6)(r.link.pullRequest)) continue;
                    let e = (0, u.So)(r.link),
                        n = t.get(e);
                    t.set(e, null == n ? r : (0, h.v7)(n, r));
                }
                return t;
            })(s)),
            (this.known = s));
        let C = {
                links: l?.detailsLinks ?? [],
                mentionedLinks: l?.signalLinks ?? [],
                threadId: i,
                record: o,
                known: s,
                knownCards: this.knownCards,
                targetMetadata: k
                    ? b.targetMetadata
                    : (function (e, t) {
                          let { linkMetadata: r, messageRecords: n, messageAuthors: a, deletedMessageIds: i } = e ?? {},
                              o = { ...r };
                          return (
                              (0, m.If)(o, { messageRecords: n, messageAuthors: a, deletedMessageIds: i }, {}, t), o
                          );
                      })(o, x),
                stackNames: c,
                presentation: d,
            },
            A = k
                ? b.view
                : ((r = (function (e) {
                      var t;
                      let r,
                          { links: n, known: a, threadId: i, record: o, stackNames: l, presentation: s } = e,
                          c = (0, g.Sn)(n, a, { threadId: i, record: o });
                      ((t = c.stacks),
                          (r = []),
                          (c.stacks = [
                              ...t.map(function e(t) {
                                  let n = (0, _.sK)(t, l),
                                      a = new Set(),
                                      i = Object.fromEntries(
                                          Object.entries(t.branches ?? {}).map((t) => {
                                              let [i, o] = t;
                                              return [
                                                  i,
                                                  o.flatMap((t) => {
                                                      if (null == t.stack) return [t];
                                                      let i = e(t.stack),
                                                          o = new Set(
                                                              i.members.map((e) => {
                                                                  let { link: t } = e;
                                                                  return (0, u.So)(t);
                                                              }),
                                                          );
                                                      return (t.stack.members.forEach((e) => {
                                                          let { link: t } = e;
                                                          o.has((0, u.So)(t)) || a.add((0, u.So)(t));
                                                      }),
                                                      l?.[(0, _.n2)(i, l)]?.placement != null && (0, _.sK)(i, l) !== n)
                                                          ? (r.push(i),
                                                            t.stack.members.forEach((e) => {
                                                                let { link: t } = e;
                                                                return a.add((0, u.So)(t));
                                                            }),
                                                            [])
                                                          : [{ stack: i }];
                                                  }),
                                              ];
                                          }),
                                      ),
                                      o = t.members.filter((e) => {
                                          let { link: t } = e;
                                          return !a.has((0, u.So)(t));
                                      });
                                  return {
                                      ...t,
                                      branches: i,
                                      members: o,
                                      bucket: o.every((e) => {
                                          let { link: t } = e;
                                          return t.pullRequest?.status === "merged";
                                      })
                                          ? "merged"
                                          : "active",
                                      mergeState: (0, _.Au)(t),
                                  };
                              }),
                              ...r,
                          ]));
                      let d = s.stacks.filter(
                              (e) =>
                                  "removed" === (0, _.sK)(e, l) &&
                                  e.members.some((e) => e.threadId === i || o?.links.some((t) => t.url === e.link.url)),
                          ),
                          p = (0, g._U)(
                              [...c.stacks, ...d.filter((e) => !c.stacks.some((t) => t.id === e.id))],
                              o?.links ?? n,
                          ),
                          h = {
                              active: p.filter((e) => "active" === (0, _.sK)(e, l)),
                              merged: p.filter((e) => "merged" === (0, _.sK)(e, l)),
                              earlier: p.filter((e) => "earlier" === (0, _.sK)(e, l)),
                              removed: p.filter((e) => "removed" === (0, _.sK)(e, l)),
                          };
                      return { grouped: c, stacks: p, stackBuckets: h };
                  })((t = { ...C, present: v(C) }))),
                  (n = (function (e, t) {
                      let { known: r, record: n, threadId: a, links: i, mentionedLinks: o, present: l } = e,
                          { stacks: s, grouped: c } = t,
                          d = [
                              ...r,
                              ...(n?.links ?? [])
                                  .filter((e) => null != e.channelId && e.channelId !== a)
                                  .map((e) => ({ link: e, threadId: e.channelId })),
                          ].filter(
                              (e) =>
                                  e.threadId !== a &&
                                  null != e.link.pullRequest &&
                                  (0, f.ci)(e.link.pullRequest, n) &&
                                  !(n?.links ?? []).some(
                                      (t) =>
                                          (0, u.So)(t) === (0, u.So)(e.link) &&
                                          null != t.pullRequest &&
                                          !(0, f.ci)(t.pullRequest, n),
                                  ) &&
                                  n?.earlierChoices?.[(0, u.So)(e.link)]?.earlier === !0 &&
                                  n?.dismissedUrls?.[(0, p.Jr)(e.link.url)] == null,
                          ),
                          _ = new Set(s.flatMap((e) => e.members.map((e) => (0, u.So)(e.link)))),
                          h = [
                              ...new Map(
                                  [...c.flatLinks, ...d.map((e) => e.link)]
                                      .filter((e) => !_.has((0, u.So)(e)))
                                      .map((e) => [(0, u.So)(e), l(e)]),
                              ).values(),
                          ],
                          m = [
                              ...new Map(
                                  [
                                      ...r
                                          .filter((e) => n?.dismissedUrls?.[(0, p.Jr)(e.link.url)] != null)
                                          .map((e) => e.link),
                                      ...(n?.links ?? []),
                                      ...i,
                                      ...o,
                                  ]
                                      .filter(
                                          (e) =>
                                              "pull_request" === e.kind &&
                                              null != e.pullRequest &&
                                              !_.has((0, u.So)(e)) &&
                                              n?.dismissedUrls?.[(0, p.Jr)(e.url)] != null,
                                      )
                                      .map((e) => [(0, u.So)(e), l(e)]),
                              ).values(),
                          ],
                          g = { active: [], merged: [], earlier: [] };
                      for (let e of h.filter((e) => n?.dismissedUrls?.[(0, p.Jr)(e.url)] == null))
                          g[(0, u.pY)(e, n)].push(e);
                      return { stackKeys: _, removed: m, buckets: g };
                  })(t, r)),
                  (a = (function (e, t, r) {
                      let { record: n, mentionedLinks: a, present: i } = e,
                          { stackBuckets: o } = t,
                          { stackKeys: l, removed: s, buckets: c } = r,
                          d = new Set([...l, ...Object.values(c).flat().map(u.So), ...s.map(u.So)]),
                          p = [
                              ...new Map(
                                  [...a, ...(n?.links ?? [])]
                                      .filter((e) => "pull_request" === e.kind && !d.has((0, u.So)(e)))
                                      .map((e) => [(0, u.So)(e), i(e)]),
                              ).values(),
                          ],
                          _ = (0, f.Zw)(p, n),
                          h = _.filter((e) => (0, u.JA)(e, n)),
                          m = _.filter((e) => !h.includes(e)),
                          g = c.earlier.length + o.earlier.length + h.length;
                      return { activeMentioned: m, earlierMentioned: h, earlierCount: g, visibleMentioned: _ };
                  })(t, r, n)),
                  { stackGroups: r, flatGroups: n, mentionedGroups: a });
        k || e.onPrepared?.([...C.links, ...C.mentionedLinks, ...(o?.links ?? [])], A.stackGroups.stacks);
        let I = (function (e, t) {
            let { stackGroups: r, flatGroups: n, mentionedGroups: a } = t;
            return {
                stackBuckets: r.stackBuckets,
                buckets: n.buckets,
                removed: n.removed,
                activeMentioned: a.activeMentioned,
                earlierMentioned: a.earlierMentioned,
                earlierCount: a.earlierCount,
                actionLinks: (function (e, t) {
                    let { known: r, record: n, present: a } = e,
                        { stacks: i } = t.stackGroups,
                        { removed: o, buckets: l } = t.flatGroups,
                        { visibleMentioned: s } = t.mentionedGroups;
                    return [
                        ...new Map(
                            [
                                ...r.map((e) => a(e.link)),
                                ...(n?.links ?? []).map(a),
                                ...s,
                                ...o,
                                ...Object.values(l).flat(),
                                ...i.flatMap((e) => e.members.map((e) => e.link)),
                            ].map((e) => [(0, u.So)(e), e]),
                        ).values(),
                    ];
                })({ ...e, present: v(e) }, t),
            };
        })(C, A);
        return (
            this.threads.set(i, {
                dependencies: y,
                groups: I,
                known: s,
                view: A,
                visible: k
                    ? b.visible
                    : {
                          stackBuckets: I.stackBuckets,
                          buckets: I.buckets,
                          removed: I.removed,
                          activeMentioned: I.activeMentioned,
                          earlierMentioned: I.earlierMentioned,
                          earlierCount: I.earlierCount,
                      },
                targetMetadata: C.targetMetadata,
                version: (b?.version ?? 0) + 1,
            }),
            !0
        );
    }
    get(e) {
        return this.threads.get(e)?.groups ?? x;
    }
    getView(e) {
        return this.threads.get(e)?.visible ?? x;
    }
    getVersion(e) {
        return this.threads.get(e)?.version ?? 0;
    }
    delete(e) {
        (this.threads.delete(e), 0 === this.threads.size && ((this.known = void 0), this.knownCards.clear()));
    }
    clear() {
        (this.threads.clear(), (this.known = void 0), this.knownCards.clear());
    }
}
var b = r(527408),
    k = r(103373);
let C = {
    nameKey: "",
    name: null,
    naming: !1,
    placement: "active",
    memberKeys: [],
    mergeState: "",
    links: "",
    branches: "",
    childStacks: 0,
};
class A {
    index = new b.$();
    stacks = new WeakMap();
    prepare(e, t, r) {
        let n = this.stacks.get(e),
            a = t?.[n?.value.nameKey ?? ""]?.requestId,
            i = null != a && r[a]?.status === "pending";
        if (null != n && n.names === t && n.value.naming === i) return !1;
        this.index.update(t);
        let o = this.index.resolve(e),
            l = t?.[o],
            s = n?.value.mergeState ?? (0, _.Au)(e),
            c = e.bucket;
        l?.placement?.[0] === "removed"
            ? (c = "removed")
            : l?.placement?.[0] === "earlier" && l.placement[1] === s && (c = "earlier");
        let d = l?.requestId,
            u = {
                ...(n?.value ?? { ...(0, _.pm)(e), childStacks: (0, k.ht)(e), memberKeys: (0, _.RU)(e) }),
                nameKey: o,
                name: l?.name ?? null,
                naming: null != d && r[d]?.status === "pending",
                placement: c,
                mergeState: s,
            };
        return (this.stacks.set(e, { names: t, value: u }), !0);
    }
    get(e) {
        return this.stacks.get(e)?.value ?? C;
    }
}
let I = new i.A("CapPullRequestPresentationStore");
class w extends n.Ay.Store {
    static displayName = "CapPullRequestPresentationStore";
    initialize() {
        ((this.stacks = new A()),
            (this.requestedStacks = new Map()),
            (this.accountId = void 0),
            (this.requestedThreads = new Map()),
            (this.closedThreads = new Set()),
            (this.groups = new y()),
            (this.details = new d.c()),
            (this.requestedPullRequests = new Map()),
            this.waitFor(o.default, c.A),
            this.syncWith(
                [o.default, c.A],
                (0, s.N_)("CapPullRequestPresentationStore", () => this.prepare()),
            ),
            this.prepare());
    }
    prepareThread(e) {
        try {
            return this.groups.update({
                threadId: e,
                record: c.A.getThreadDetails(e),
                model: c.A.getPreparedThreadPullRequests(e),
                known: c.A.getPreparedKnownPullRequests(),
                stackNames: c.A.getStackNames(),
                presentation: c.A.getStackPresentations(),
                botId: (0, l.l3)()?.botUserId,
                graphVersion: c.A.getPullRequestGraphInputVersion(e),
                onPrepared: (t, r) => c.A.registerPullRequestPresentation(e, t, r),
            });
        } catch (r) {
            I.error("Unable to prepare pull request presentation", r);
            let t = 0 !== this.groups.getVersion(e);
            return (this.groups.delete(e), c.A.releasePullRequestPresentation(e), t);
        }
    }
    prepare() {
        let e = o.default.getId(),
            t = !1;
        if (e !== this.accountId) {
            for (let t of ((this.accountId = e), [...this.requestedThreads.keys(), ...this.closedThreads]))
                c.A.releasePullRequestPresentation(t);
            (this.groups.clear(),
                this.requestedThreads.clear(),
                this.closedThreads.clear(),
                (this.stacks = new A()),
                this.requestedStacks.clear(),
                (this.details = new d.c()),
                this.requestedPullRequests.clear(),
                (t = !0));
        }
        for (let e of this.requestedStacks.keys()) t = this.prepareStack(e) || t;
        for (let e of this.requestedThreads.keys()) t = this.prepareThread(e) || t;
        for (let [e, r] of this.requestedPullRequests) for (let n of r.keys()) t = this.preparePullRequest(e, n) || t;
        return t;
    }
    preparePullRequest(e, t) {
        try {
            return (
                this.details.updateSources(c.A.getPreparedPullRequestObservations(), c.A.getGitHubTitleCache()),
                this.details.prepare(e, t)
            );
        } catch (e) {
            return (I.error("Unable to prepare pull request details", e), !1);
        }
    }
    prepareStack(e) {
        try {
            return this.stacks.prepare(e, c.A.getStackNames(), c.A.getCapRequests());
        } catch (e) {
            return (I.error("Unable to prepare stack presentation", e), !1);
        }
    }
    requestStack(e) {
        (this.prepare(),
            this.requestedStacks.set(e, (this.requestedStacks.get(e) ?? 0) + 1),
            this.prepareStack(e) && this.emitChange());
        let t = this.accountId,
            r = !1;
        return () => {
            if (r || t !== this.accountId) return;
            r = !0;
            let n = this.requestedStacks.get(e) ?? 0;
            n > 1 ? this.requestedStacks.set(e, n - 1) : this.requestedStacks.delete(e);
        };
    }
    getStack(e) {
        return this.stacks.get(e);
    }
    requestPullRequest(e, t) {
        this.prepare();
        let r = this.requestedPullRequests.get(e);
        (null == r && ((r = new Map()), this.requestedPullRequests.set(e, r)),
            r.set(t, (r.get(t) ?? 0) + 1),
            this.preparePullRequest(e, t) && this.emitChange());
        let n = this.accountId,
            a = !1;
        return () => {
            if (a || n !== this.accountId) return;
            a = !0;
            let i = r.get(t) ?? 0;
            i > 1 ? r.set(t, i - 1) : (r.delete(t), 0 === r.size && this.requestedPullRequests.delete(e));
        };
    }
    requestThread(e) {
        (this.prepare(),
            this.closedThreads.delete(e),
            this.requestedThreads.set(e, (this.requestedThreads.get(e) ?? 0) + 1),
            this.prepareThread(e) && this.emitChange());
        let t = this.accountId,
            r = !1;
        return () => {
            if (r || t !== this.accountId) return;
            r = !0;
            let n = this.requestedThreads.get(e) ?? 0;
            if (n > 1) this.requestedThreads.set(e, n - 1);
            else
                for (this.requestedThreads.delete(e), this.closedThreads.add(e); this.closedThreads.size > 8;) {
                    let e = this.closedThreads.values().next().value;
                    (this.closedThreads.delete(e), this.groups.delete(e), c.A.releasePullRequestPresentation(e));
                }
        };
    }
    getGroups(e) {
        return this.groups.get(e);
    }
    getView(e) {
        return this.groups.getView(e);
    }
    getAccountId() {
        return this.accountId;
    }
    getPullRequestDetails(e, t) {
        return this.details.get(e, t) ?? e;
    }
    getVersion(e) {
        return this.groups.getVersion(e);
    }
}
let j = new w(a.h);
