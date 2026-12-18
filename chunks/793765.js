r.d(t, { A: () => S });
var n = r(855986),
    a = r(73153),
    i = r(626584),
    o = r(152007),
    l = r(773669),
    s = r(46653),
    c = r(734057),
    d = r(217366),
    u = r(994500),
    p = r(287809),
    _ = r(605910),
    h = r(610708),
    m = r(385703),
    g = r(649724),
    f = r(485389),
    v = r(655130),
    x = r(435558),
    y = r(47167),
    b = r(661191),
    k = r(857529);
class C {
    sources = new Map();
    threads = new Map();
    records = new Map();
    channels;
    locale;
    projects;
    captureThread(e, t) {
        var r;
        let n = this.sources.get(e),
            a = c.A.getChannel(e),
            i = m.A.getRememberedThread(e),
            l = a?.isObfuscated() === !0,
            s = a?.isArchivedThread() === !0,
            _ = n?.name;
        null == a
            ? (_ = i?.name)
            : (n?.channel !== a || n.obfuscated !== l || t.locale) && (_ = (0, y.m1)(a, p.default, u.A));
        let h = n?.input.thread,
            g = n?.activityAt;
        if (null == n || a !== n.channel || i !== n.remembered || _ !== n.name || s !== n.archived) {
            let t = (function (e) {
                let { threadId: t, channel: r, remembered: n, name: a, archived: i } = e;
                if (null == r) return { thread: n, activityAt: n?.lastActivityAt ?? n?.lastSeenAt };
                let o = b.default.extractTimestamp(t),
                    l =
                        n?.lastActivityAt == null && null != r.lastMessageId
                            ? b.default.extractTimestamp(r.lastMessageId)
                            : void 0;
                return {
                    thread: {
                        ...n,
                        id: t,
                        name: a ?? "",
                        guildId: r.guild_id,
                        parentId: r.parent_id,
                        createdAt: n?.createdAt ?? o,
                        lastSeenAt: n?.lastSeenAt ?? 0,
                        lastActivityAt: n?.lastActivityAt ?? l ?? o,
                        archivedAt: i ? (n?.archivedAt ?? Date.now()) : void 0,
                    },
                    activityAt: n?.lastActivityAt ?? l ?? n?.lastSeenAt,
                };
            })({ threadId: e, channel: a, remembered: i, name: _, archived: s });
            ((h = (0, x.isEqual)(h, t.thread) ? h : t.thread), (g = t.activityAt));
        }
        let f = n?.input.cap ?? !1;
        (null == n || n.channel !== a || t.channels) && (f = null != a && (0, k.r)(a));
        let C = n?.input.projectId ?? null;
        (null == n || t.projects) && (C = m.A.getThreadProject(e));
        let A = v.A.getThreadSignals(e),
            I = {
                thread: h,
                parentMessageId: i?.spawnMessageId,
                parentChannelId: i?.spawnChannelId ?? i?.parentId,
                activityAt: g,
                present: null != a,
                tracked: null != i || (f && o.A.hasJoined(e)),
                cap: f,
                projectId: C,
                mentions: d.Ay.getMentionCount(e),
                unread: A.unread,
                needsYou: A.needsYou,
                attentionMuted: A.attentionMuted ?? !1,
                status: A.status,
            },
            w =
                null != n &&
                ((r = n.input),
                r.thread === I.thread &&
                    r.parentMessageId === I.parentMessageId &&
                    r.parentChannelId === I.parentChannelId &&
                    r.activityAt === I.activityAt &&
                    r.present === I.present &&
                    r.tracked === I.tracked &&
                    r.cap === I.cap &&
                    r.projectId === I.projectId &&
                    r.mentions === I.mentions &&
                    r.unread === I.unread &&
                    r.needsYou === I.needsYou &&
                    r.attentionMuted === I.attentionMuted &&
                    r.status === I.status)
                    ? n.input
                    : I;
        return (
            (null == n ||
                n.channel !== a ||
                n.remembered !== i ||
                n.name !== _ ||
                n.archived !== s ||
                n.obfuscated !== l ||
                n.input !== w) &&
                this.sources.set(e, {
                    threadId: e,
                    channel: a,
                    remembered: i,
                    name: _,
                    archived: s,
                    obfuscated: l,
                    activityAt: g,
                    input: w,
                }),
            w
        );
    }
    capture(e, t) {
        if (0 === e.threadIds.length && 0 === this.threads.size && 0 === this.records.size)
            return { threads: this.threads, records: this.records };
        let r = m.A.getChannels(),
            n = {
                channels: r !== this.channels,
                locale: l.default.locale !== this.locale,
                projects:
                    this.projects?.assignments !== t.threadProjects ||
                    this.projects?.explicit !== t.explicitThreadProjects ||
                    this.projects?.relations !== e,
            };
        ((this.channels = r),
            (this.locale = l.default.locale),
            n.projects &&
                (this.projects = { assignments: t.threadProjects, explicit: t.explicitThreadProjects, relations: e }));
        let a = new Map(),
            i = e.threadIds.length !== this.threads.size;
        for (let t of e.threadIds) {
            let e = this.captureThread(t, n);
            (a.set(t, e), this.threads.get(t) !== e && (i = !0));
        }
        for (let e of this.sources.keys()) a.has(e) || this.sources.delete(e);
        i && (this.threads = a);
        let o = new Map(),
            s = e.groups.size !== this.records.size;
        for (let t of e.groups.keys()) {
            let e = m.A.getThreadDetails(t),
                r = this.records.get(t),
                n =
                    this.records.has(t) &&
                    (0, x.isEqual)(r?.dismissedUrls, e?.dismissedUrls) &&
                    (0, x.isEqual)(r?.earlierChoices, e?.earlierChoices);
            (o.set(t, n ? r : e), n || (s = !0));
        }
        return (s && (this.records = o), { threads: this.threads, records: this.records });
    }
}
var A = r(681650);
let I = new i.A("CapSubconversationPresentationStore"),
    w = new A.g$();
class j extends n.Ay.Store {
    static displayName = "CapSubconversationPresentationStore";
    initialize() {
        ((this.inputs = new C()),
            (this.model = new A.g$()),
            (this.accountId = void 0),
            (this.access = void 0),
            (this.failed = void 0),
            this.waitFor(s.default, p.default, m.A, c.A, o.A, v.A, d.Ay, u.A, l.default),
            this.syncWith(
                [m.A, c.A, o.A, v.A, d.Ay, u.A, l.default],
                (0, h.N_)("CapSubconversationPresentationStore", () => this.prepare()),
            ),
            this.syncWith(
                [s.default, p.default],
                (0, h.N_)("CapSubconversationPresentationStore", () => this.prepare("account")),
            ),
            this.prepare());
    }
    prepare() {
        let e,
            t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "inputs",
            r = _.Jo;
        try {
            ((e = s.default.getId()), (r = null == e ? _.Jo : (g.A.load().users[e] ?? _.Jo)));
            let n = (0, f.L)() && p.default.getCurrentUser()?.id === e;
            if (("account" === t || !n) && e === this.accountId && n === this.access) return !1;
            let a = !1;
            if (
                (e !== this.accountId || !n) &&
                ((a = void 0 !== this.accountId || !0 === this.access),
                (this.accountId = e),
                (this.access = n),
                (this.inputs = new C()),
                (this.model = new A.g$()),
                (this.failed = void 0),
                !n)
            )
                return a;
            if (((this.access = n), null != this.failed && this.failed.accountId === e && this.failed.account === r))
                return !1;
            let i = m.A.getSubconversationRelations(),
                o = this.inputs.capture(i, r),
                l = this.model.update(e, i, o.threads, o.records);
            return ((this.failed = void 0), l || a);
        } catch (t) {
            return (
                (this.failed = { accountId: e, account: r }),
                (this.inputs = new C()),
                (this.model = new A.g$()),
                I.error("Unable to prepare follow-up conversations", t),
                !0
            );
        }
    }
    getModel() {
        return null != this.model &&
            this.accountId === s.default.getId() &&
            this.accountId === p.default.getCurrentUser()?.id &&
            (0, f.L)()
            ? this.model
            : w;
    }
    getActiveRowCounts() {
        return this.getModel().getActiveRowCounts();
    }
    getThread(e) {
        return this.getModel().getThread(e);
    }
    getParentTitle(e) {
        return this.getModel().getParentTitle(e);
    }
    getLinks(e) {
        return this.getModel().getLinks(e);
    }
    getActivityAt(e) {
        return this.getModel().getActivityAt(e);
    }
    getParent(e) {
        return this.getModel().getParent(e);
    }
    getChildren(e) {
        return this.getModel().getChildren(e);
    }
    getActiveChildren(e) {
        return this.getModel().getActiveChildren(e);
    }
    getActivePresentation(e) {
        return this.getModel().getActivePresentation(e);
    }
    getRollup(e) {
        return this.getModel().getRollup(e);
    }
    getSidebarParent(e) {
        return this.getModel().getSidebarParent(e);
    }
    getVersion(e) {
        return this.getModel().getVersion(e);
    }
}
let S = new j(a.h);
