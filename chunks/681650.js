var n = r(435558),
    a = r(147036),
    i = r(661191),
    o = r(269082),
    l = r(542674),
    s = r(916630);
let c = { mentions: 0, unread: !1, awaitingYou: 0, inProgress: 0 },
    d = [],
    u = { links: d, signature: "" },
    p = { parent: void 0, children: d };
function _(e, t) {
    return e.length === t.length && e.every((e, r) => e === t[r]) ? e : t;
}
class h {
    children = new Map();
    links = d;
    active = d;
    activeView = u;
    rollup = c;
    parent;
    parentTitle;
    parentName;
    version = 0;
    prepareLink(e, t) {
        let { edge: r, source: n } = t,
            i = this.children.get(r.childThreadId),
            o = n.thread;
        if (i?.edge === r && i.thread === o) return i.link;
        let s = i?.title ?? "Follow-up conversation";
        (null == i || i.name !== o?.name) && (s = null == o ? "Follow-up conversation" : (0, l.lJ)(o.name).displayName);
        let c = {
            kind: "subconversation",
            subconversation: {
                threadId: r.childThreadId,
                parentThreadId: e,
                archived: o?.archivedAt != null,
                left: !0 === r.left,
                relation: "child",
            },
            url: (0, a.n)(o?.guildId ?? r.guildId, r.childThreadId),
            title: s,
            messageId: r.spawnMessageId,
            channelId: r.spawnChannelId,
            createdAt: o?.lastActivityAt ?? r.observedAt,
        };
        return (this.children.set(r.childThreadId, { edge: r, thread: o, name: o?.name, title: s, link: c }), c);
    }
    update(e, t) {
        let r = this.links,
            a = this.active,
            c = this.rollup,
            d = this.parent,
            u = new Map(e.children.map((e) => [e.edge.childThreadId, e]));
        for (let e of this.children.keys()) u.has(e) || this.children.delete(e);
        let p = e.children
            .map((t) => ({ link: this.prepareLink(e.parentId, t), source: t.source }))
            .sort((e, t) => t.link.createdAt - e.link.createdAt);
        this.links = _(
            this.links,
            p.map((e) => {
                let { link: t } = e;
                return t;
            }),
        );
        let h = e.parent.tracked
            ? p.filter((r) => {
                  let { link: n, source: a } = r;
                  return (
                      a.present &&
                      a.cap &&
                      !n.subconversation.left &&
                      !n.subconversation.archived &&
                      a.projectId === e.parent.projectId &&
                      e.record?.dismissedUrls?.[(0, o.SB)(n)] == null &&
                      !(0, o.H1)(n, this.links, e.record, t)
                  );
              })
            : [];
        ((this.active = _(
            this.active,
            h.map((e) => {
                let { link: t } = e;
                return t;
            }),
        )),
            this.active !== a &&
                (this.activeView = {
                    links: this.active,
                    signature: h
                        .map((e) => {
                            let { link: t } = e;
                            return t.subconversation.threadId;
                        })
                        .join(":"),
                }));
        let m = { mentions: 0, unread: !1, awaitingYou: 0, inProgress: 0 };
        for (let { source: e } of h)
            ((m.mentions += e.mentions),
                e.unread && (m.unread = !0),
                e.needsYou && !e.attentionMuted && m.awaitingYou++,
                e.status === s.x.WORKING && !e.attentionMuted && m.inProgress++);
        this.rollup = (0, n.isEqual)(this.rollup, m) ? this.rollup : m;
        let g = e.fallbackEdge,
            f =
                e.parent.thread ??
                (null == g
                    ? void 0
                    : {
                          id: e.parentId,
                          name: "Parent conversation",
                          guildId: g.parentGuildId ?? g.guildId,
                          createdAt: i.default.extractTimestamp(e.parentId),
                          archivedAt: void 0,
                      });
        ((this.parent = (0, n.isEqual)(this.parent, f) ? this.parent : f),
            this.parentName !== f?.name &&
                ((this.parentName = f?.name), (this.parentTitle = null == f ? void 0 : (0, l.lJ)(f.name).displayName)),
            (this.links !== r || this.active !== a || this.rollup !== c || this.parent !== d) && this.version++);
    }
}
r.d(
    t,
    {},
    {
        F0: c,
        g$: class {
            accountId;
            relationships;
            roots = new Map();
            groups = new Map();
            projections = new Map();
            records = new Map();
            threads = new Map();
            sidebarParents = new Map();
            activeRowCounts = new Map();
            parentLinks = new Map();
            linksByThread = new Map();
            update(e, t, r, n) {
                let a = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Date.now();
                if (e === this.accountId && t === this.relationships && r === this.threads && n === this.records)
                    return !1;
                let i = !1;
                (e !== this.accountId &&
                    ((i = this.projections.size > 0 || this.threads.size > 0),
                    (this.accountId = e),
                    (this.relationships = void 0),
                    this.projections.clear(),
                    this.sidebarParents.clear(),
                    (this.activeRowCounts = new Map()),
                    this.parentLinks.clear(),
                    this.linksByThread.clear()),
                    t !== this.relationships &&
                        ((this.roots = t.roots), (this.groups = t.groups), (this.relationships = t)),
                    (this.threads = r),
                    (this.records = n));
                let o = this.updateProjections(a);
                return (
                    this.updateActiveRowCounts(o), this.updateParentLinks(o), this.updateLinkGroups(o), i || o.size > 0
                );
            }
            updateProjections(e) {
                let t = new Set(),
                    r = this.threads,
                    a = this.records;
                for (let [e] of this.projections)
                    (this.groups.has(e) && r.has(e)) || (this.projections.delete(e), t.add(e));
                for (let [i, o] of this.groups) {
                    let l = r.get(i);
                    if (null == l) continue;
                    let s = {
                            parentId: i,
                            parent: l,
                            children: o.flatMap((e) => {
                                let t = r.get(e.childThreadId);
                                return null == t ? [] : [{ edge: e, source: t }];
                            }),
                            record: a.get(i),
                            fallbackEdge: o.find((e) => e.parentThreadId === i),
                        },
                        c = this.projections.get(i);
                    if (
                        null != c &&
                        (function (e, t) {
                            return (
                                e.parentId === t.parentId &&
                                e.parent.thread === t.parent.thread &&
                                e.parent.tracked === t.parent.tracked &&
                                e.parent.projectId === t.parent.projectId &&
                                e.fallbackEdge === t.fallbackEdge &&
                                (0, n.isEqual)(e.record?.dismissedUrls, t.record?.dismissedUrls) &&
                                (0, n.isEqual)(e.record?.earlierChoices, t.record?.earlierChoices) &&
                                e.children.length === t.children.length &&
                                e.children.every((e, r) => {
                                    let { edge: n, source: a } = e;
                                    return n === t.children[r].edge && a === t.children[r].source;
                                })
                            );
                        })(c.input, s)
                    )
                        continue;
                    let d = c?.projection ?? new h();
                    (d.update(s, e), t.add(i), this.projections.set(i, { input: s, projection: d }));
                }
                return t;
            }
            updateActiveRowCounts(e) {
                let t;
                for (let r of e) {
                    let e = this.projections.get(r)?.projection.active.length ?? 0;
                    (this.activeRowCounts.get(r) ?? 0) !== e &&
                        ((t ??= new Map(this.activeRowCounts)), 0 === e ? t.delete(r) : t.set(r, e));
                }
                null != t && (this.activeRowCounts = t);
            }
            updateParentLinks(e) {
                for (let e of this.parentLinks.keys()) this.roots.has(e) || this.parentLinks.delete(e);
                for (let e of this.sidebarParents.keys()) this.roots.has(e) || this.sidebarParents.delete(e);
                for (let t of e)
                    for (let e of this.groups.get(t) ?? []) {
                        let r = e.childThreadId;
                        this.sidebarParents.delete(r);
                        let n = this.projections.get(t)?.input.parent,
                            a = this.threads.get(r);
                        (n?.tracked && n.projectId === a?.projectId && this.sidebarParents.set(r, t),
                            this.updateParentLink(r, t));
                    }
            }
            updateParentLink(e, t) {
                let r = this.projections.get(t)?.projection,
                    n = r?.parent;
                if (null == n) return void this.parentLinks.delete(e);
                let o = this.threads.get(e),
                    l = r?.parentTitle,
                    s = o?.parentMessageId ?? i.default.castChannelIdAsMessageId(e),
                    c = o?.parentChannelId ?? e,
                    d = this.parentLinks.get(e);
                if (d?.parent === n && d.messageId === s && d.channelId === c && d.title === l) return;
                let u = {
                    kind: "subconversation",
                    url: (0, a.n)(n.guildId, n.id),
                    title: l,
                    messageId: s,
                    channelId: c,
                    createdAt: n.createdAt,
                    subconversation: {
                        threadId: n.id,
                        parentThreadId: n.id,
                        archived: null != n.archivedAt,
                        left: !1,
                        relation: "parent",
                    },
                };
                this.parentLinks.set(e, { parent: n, messageId: s, channelId: c, title: l, link: u });
            }
            updateLinkGroups(e) {
                for (let e of this.linksByThread.keys())
                    this.roots.has(e) || this.groups.has(e) || this.linksByThread.delete(e);
                let t = new Set(e);
                for (let r of e) for (let e of this.groups.get(r) ?? []) t.add(e.childThreadId);
                for (let e of t) {
                    if (!this.roots.has(e) && !this.groups.has(e)) continue;
                    let t = this.parentLinks.get(e)?.link,
                        r = this.getChildren(e),
                        n = this.linksByThread.get(e);
                    (null == n || n.parent !== t || n.children !== r) &&
                        this.linksByThread.set(e, { parent: t, children: r });
                }
            }
            getThread(e) {
                return this.threads.get(e)?.thread;
            }
            getParentTitle(e) {
                let t = this.roots.get(e);
                return null == t ? void 0 : this.projections.get(t)?.projection.parentTitle;
            }
            getLinks(e) {
                return this.linksByThread.get(e) ?? p;
            }
            getActivityAt(e) {
                return this.threads.get(e)?.activityAt;
            }
            getParent(e) {
                let t = this.roots.get(e);
                return null == t ? void 0 : this.projections.get(t)?.projection.parent;
            }
            getChildren(e) {
                return this.projections.get(e)?.projection.links ?? d;
            }
            getActiveRowCounts() {
                return this.activeRowCounts;
            }
            getActiveChildren(e) {
                return this.projections.get(e)?.projection.active ?? d;
            }
            getActivePresentation(e) {
                return this.projections.get(e)?.projection.activeView ?? u;
            }
            getRollup(e) {
                return this.projections.get(e)?.projection.rollup ?? c;
            }
            getSidebarParent(e) {
                return this.sidebarParents.get(e);
            }
            getVersion(e) {
                return this.projections.get(e)?.projection.version ?? 0;
            }
        },
    },
);
