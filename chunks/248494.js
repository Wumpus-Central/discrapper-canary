(a.r(t), a.d(t, { default: () => a2 }));
var s = a(477900),
    n = a(582128),
    r = a(682552),
    i = a(331322),
    l = a(534514),
    o = a(834730),
    d = a(17154),
    u = a(582242),
    c = a(855986),
    h = a(28863),
    p = a(95362),
    m = a(683438),
    g = a(678708),
    f = a(47167),
    x = a(976860),
    v = a(396055),
    b = a(385703),
    j = a(110349),
    y = a(46653),
    I = a(287809),
    A = a(73153),
    C = a(449275),
    w = a(626584),
    _ = a(863005),
    T = a(773669),
    N = a(734057),
    E = a(217366),
    L = a(610708),
    R = a(881770),
    M = a(485389),
    S = a(725501),
    k = a(655130),
    P = a(755173);
a(321073);
var D = a(52133),
    U = a(661191),
    O = a(916630);
let G = [
    { id: "needs_me", label: "Your turn", status: O.x.NEEDS_REVIEW, manualStatus: O.x.NEEDS_REVIEW },
    { id: "working", label: "Working", status: O.x.WORKING, manualStatus: O.x.WORKING },
    { id: "testing", label: "Testing", status: O.x.TESTING, manualStatus: O.x.TESTING },
    { id: "starting_up", label: "Starting up", status: O.x.STARTING_UP },
    { id: "typing", label: "Cap is typing\u2026", status: O.x.TYPING },
    { id: "waiting_on_cap", label: "Waiting on Cap", status: O.x.WAITING_ON_CAP },
    { id: "waiting_on_ci", label: "Waiting on CI", status: O.x.WAITING_ON_CI, manualStatus: O.x.WAITING_ON_CI },
    { id: "in_review", label: "Draft", status: O.x.DRAFT_PR, manualStatus: O.x.DRAFT_PR },
    { id: "merge_ready", label: "Merge ready", status: O.x.MERGE_READY, manualStatus: O.x.MERGE_READY },
    { id: "paused", label: "Paused", status: O.x.PAUSED, manualStatus: O.x.PAUSED },
    { id: "alerts", label: "Alerts", status: O.x.FIRING },
    { id: "done", label: "Resolved", status: O.x.RESOLVED, manualStatus: O.x.RESOLVED },
    { id: "merged", label: "Merged", status: O.x.MERGED, manualStatus: O.x.MERGED },
    { id: "error", label: "Error", status: O.x.ERROR, manualStatus: O.x.ERROR },
    { id: "unknown", label: "No status", status: O.x.UNKNOWN, manualStatus: O.x.UNKNOWN },
];
var V = a(542674);
function W(e, t) {
    return e.length === t.length && e.every((e, a) => e === t[a]);
}
class B {
    parseTitle;
    threads = new Map();
    periods = new Map();
    boardRows = [];
    homeRows = [];
    homeVersion = 0;
    preparedHomeVersion = -1;
    preparedHome = [];
    historyRows = [];
    channelOptions = [];
    boardVersion = 0;
    historyVersion = 0;
    groupVersion = 0;
    constructor(e = V.lJ) {
        this.parseTitle = e;
    }
    prepareTitle(e, t) {
        return e.signals.titleName === e.name && null != e.signals.title
            ? e.signals.title
            : t?.input.name === e.name
              ? t.title
              : this.parseTitle(e.name);
    }
    prepareThread(e, t, a) {
        let s,
            n,
            r = this.prepareTitle(e, t),
            { channel: i, signals: l, projectId: o, projectName: d, preview: u, pullRequests: c } = e;
        (i?.isThread() &&
            (s = {
                channel: i,
                signals: l,
                status: l.status,
                projectId: o,
                projectName: d,
                preview: u,
                name: r.displayName,
                links: l.links,
                pullRequests: c,
            }),
            a &&
                i?.isThread() &&
                (n = {
                    channel: i,
                    project: e.projectLabel,
                    mentions: e.mentions ?? 0,
                    unread: e.unread,
                    pullRequests: c,
                    lastMessageId: e.lastMessageId ?? i.id,
                }),
            (n = (0, D.A)(t?.home, n) ? t?.home : n));
        let h = (function (e, t) {
            let a,
                { channel: s, saved: n, signals: r, projectId: i, projectName: l, preview: o, pullRequests: d } = e,
                u = n?.guildId ?? s?.guild_id,
                c = n?.parentId ?? s?.parent_id;
            if (null != u && null != c) {
                let h =
                    null == e.lastMessageId
                        ? (n?.lastActivityAt ?? n?.lastSeenAt ?? U.default.extractTimestamp(s?.lastMessageId ?? e.id))
                        : U.default.extractTimestamp(e.lastMessageId);
                a = {
                    id: e.id,
                    guildId: u,
                    parentId: c,
                    channel: s,
                    name: t.displayName,
                    statusEmoji: t.statusEmoji,
                    statusEmojiId: t.statusEmojiId,
                    snippet: o,
                    projectId: i,
                    projectName: l,
                    parentName: e.parentName,
                    status: r.status,
                    needsYou: r.needsYou,
                    unread: e.unread,
                    archived: null == s ? !e.activeJoined : s.isArchivedThread(),
                    lastActivityAt: h,
                    links: r.links,
                    pullRequests: d,
                };
            }
            return a;
        })(e, r);
        ((s = (0, D.A)(t?.board, s) ? t?.board : s), (h = (0, D.A)(t?.history, h) ? t?.history : h));
        let p =
                null != t &&
                t.title.displayName === r.displayName &&
                t.input.preview === e.preview &&
                t.input.projectName === e.projectName &&
                t.input.signals.links === l.links &&
                t.input.pullRequests === c,
            m = t?.boardSearch ?? [];
        if (!p) {
            let e = l.links.flatMap((e) => {
                    let { url: t, title: a } = e;
                    return [t, a ?? ""];
                }),
                t = c.map((e) => {
                    let { number: t } = e;
                    return `#${t}`;
                });
            m = [r.displayName, u, d, ...e, ...t].map((e) => e.toLocaleLowerCase());
        }
        let g = p && t.input.parentName === e.parentName ? t.historySearch : [...m, e.parentName.toLocaleLowerCase()],
            f = null != t && t.board === s && t.history === h && t.home === n ? t.version : (t?.version ?? 0) + 1;
        return {
            input: { ...e },
            title: r,
            board: s,
            home: n,
            history: h,
            boardSearch: m,
            historySearch: g,
            version: f,
        };
    }
    update(e, t, a) {
        let s = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
            n = new Set(
                e.map((e) => {
                    let { id: t } = e;
                    return t;
                }),
            );
        for (let e of this.threads.keys()) n.has(e) || (this.threads.delete(e), this.periods.delete(e));
        for (let t of e) {
            var r;
            let e = this.threads.get(t.id);
            (null == e ||
                ((r = e.input),
                r.saved !== t.saved ||
                    r.channel !== t.channel ||
                    r.name !== t.name ||
                    r.parentName !== t.parentName ||
                    r.signals !== t.signals ||
                    r.projectId !== t.projectId ||
                    r.projectName !== t.projectName ||
                    r.projectLabel !== t.projectLabel ||
                    r.mentions !== t.mentions ||
                    r.preview !== t.preview ||
                    r.pullRequests !== t.pullRequests ||
                    r.unread !== t.unread ||
                    r.lastMessageId !== t.lastMessageId ||
                    r.activeJoined !== t.activeJoined) ||
                (s && null == e.home && t.channel?.isThread())) &&
                this.threads.set(t.id, this.prepareThread(t, e, s));
        }
        let i = s ? t.flatMap((e) => this.threads.get(e)?.home ?? []) : [];
        !W(this.homeRows, i) && ((this.homeRows = i), this.homeVersion++);
        let l = t.flatMap((e) => this.threads.get(e)?.board ?? []),
            o = a.flatMap((e) => this.threads.get(e)?.history ?? []);
        if ((!W(this.boardRows, l) && ((this.boardRows = l), this.boardVersion++), !W(this.historyRows, o))) {
            this.historyRows = o;
            let e = [
                ...new Map(
                    o.map((e) => {
                        let { parentId: t, parentName: a } = e;
                        return [t, { value: t, label: `#${a}` }];
                    }),
                ).values(),
            ];
            ((e.length !== this.channelOptions.length ||
                e.some(
                    (e, t) => e.value !== this.channelOptions[t].value || e.label !== this.channelOptions[t].label,
                )) &&
                (this.channelOptions = e),
                this.historyVersion++);
        }
    }
    prepareHome() {
        return (
            this.preparedHomeVersion !== this.homeVersion &&
                ((this.preparedHome = [...this.homeRows].sort((e, t) =>
                    U.default.compare(t.lastMessageId, e.lastMessageId),
                )),
                (this.preparedHomeVersion = this.homeVersion)),
            this.preparedHome
        );
    }
    preparePeriods() {
        let e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Date.now(),
            t = new Date(e).setHours(0, 0, 0, 0);
        for (let a of this.historyRows) {
            let s = this.periods.get(a.id);
            (s?.timestamp !== a.lastActivityAt || s.day !== t) &&
                (this.periods.set(a.id, { timestamp: a.lastActivityAt, day: t, label: (0, S.Ii)(a.lastActivityAt, e) }),
                this.groupVersion++);
        }
    }
    prepareBoard(e, t, a, s) {
        let n = e.trim().toLocaleLowerCase(),
            r = (function (e, t, a) {
                let s = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [],
                    n = t.trim().toLocaleLowerCase();
                return e.filter(
                    (e) =>
                        (!(a.length > 0) || !!a.includes(e.projectId ?? "uncategorized")) &&
                        (!(s.length > 0) || !!s.includes(e.status)) &&
                        ("" === n ||
                            [
                                e.name,
                                e.preview,
                                e.projectName,
                                ...e.pullRequests.map((e) => {
                                    let { number: t } = e;
                                    return `#${t}`;
                                }),
                                ...e.links.flatMap((e) => {
                                    let { url: t, title: a } = e;
                                    return [t, a ?? ""];
                                }),
                            ].some((e) => e.toLocaleLowerCase().includes(n))),
                );
            })(this.boardRows, "", t, a).filter((e) => {
                let { channel: t } = e;
                return "" === n || this.threads.get(t.id)?.boardSearch.some((e) => e.includes(n));
            });
        if (null != s && W(s.rows, r)) return s;
        let i = new Map(
            G.map((e) => {
                let { id: t } = e;
                return [t, []];
            }),
        );
        for (let e of r)
            i.get(
                (function (e) {
                    let { status: t, needsYou: a } = e;
                    if (t === O.x.PAUSED) return "paused";
                    if (t === O.x.STARTING_UP) return "starting_up";
                    if (t === O.x.TYPING) return "typing";
                    if (t === O.x.WAITING_ON_CAP) return "waiting_on_cap";
                    if (t === O.x.ERROR) return "error";
                    if (a || t === O.x.NEEDS_REVIEW) return "needs_me";
                    switch (t) {
                        case O.x.WORKING:
                            return "working";
                        case O.x.TESTING:
                            return "testing";
                        case O.x.WAITING_ON_CI:
                            return "waiting_on_ci";
                        case O.x.DRAFT_PR:
                            return "in_review";
                        case O.x.MERGE_READY:
                            return "merge_ready";
                        case O.x.MERGED:
                            return "merged";
                        case O.x.FIRING:
                        case O.x.WARNING:
                        case O.x.UNCLEAR:
                            return "alerts";
                        case O.x.RESOLVED:
                        case O.x.DUPLICATE:
                            return "done";
                        default:
                            return "unknown";
                    }
                })(e.signals),
            )?.push(e);
        for (let [e, t] of i) {
            let a = s?.lanes.get(e);
            null != a && W(a, t) && i.set(e, a);
        }
        return { rows: r, lanes: i };
    }
    prepareHistory(e, t) {
        let a = e.query.trim().toLocaleLowerCase(),
            s = (0, S.nG)(this.historyRows, { ...e, query: "" }).filter((e) => {
                let { id: t } = e;
                return "" === a || this.threads.get(t)?.historySearch.some((e) => e.includes(a));
            }),
            n = new Map();
        for (let e of s) {
            let t = this.periods.get(e.id)?.label ?? "Older",
                a = n.get(t);
            (null == a && ((a = []), n.set(t, a)), a.push(e));
        }
        let r = S.T9.flatMap((e) => {
            let t = n.get(e);
            return null == t ? [] : [{ label: e, threads: t }];
        });
        return null != t &&
            t.channelOptions === this.channelOptions &&
            t.groups.length === r.length &&
            r.every((e, a) => e.label === t.groups[a].label && W(e.threads, t.groups[a].threads))
            ? t
            : { groups: r, channelOptions: this.channelOptions };
    }
    getBoardVersion() {
        return this.boardVersion;
    }
    getHistoryVersion() {
        return this.historyVersion + this.groupVersion;
    }
    getThreadVersion(e) {
        return this.threads.get(e)?.version ?? 0;
    }
    clear() {
        (this.threads.clear(),
            this.periods.clear(),
            (this.channelOptions = []),
            this.homeRows.length > 0 && ((this.homeRows = []), this.homeVersion++),
            (this.preparedHome = []),
            (this.preparedHomeVersion = this.homeVersion),
            this.boardRows.length > 0 && ((this.boardRows = []), this.boardVersion++),
            this.historyRows.length > 0 && ((this.historyRows = []), this.historyVersion++));
    }
}
var H = a(994500),
    $ = a(857529),
    q = a(652215);
let F = [];
class K {
    names = new WeakMap();
    synthetic = new WeakMap();
    locale;
    projects;
    projectNames = new Map();
    resetNames() {
        ((this.names = new WeakMap()), (this.synthetic = new WeakMap()));
    }
    name(e) {
        let t = this.names.get(e);
        return (null == t && ((t = (0, f.m1)(e, I.default, H.A)), this.names.set(e, t)), t);
    }
    rememberedActive(e, t) {
        let a = this.synthetic.get(e);
        return (
            null == a &&
                ((a = {
                    id: e.id,
                    name: this.name(e),
                    private: e.type === q.rbe.PRIVATE_THREAD,
                    guildId: e.guild_id,
                    parentId: t,
                    createdAt: U.default.extractTimestamp(e.id),
                    lastSeenAt: U.default.extractTimestamp(e.lastMessageId ?? e.id),
                    lastActivityAt: U.default.extractTimestamp(e.lastMessageId ?? e.id),
                }),
                this.synthetic.set(e, a)),
            a
        );
    }
    capture(e) {
        let t = T.default.locale;
        t !== this.locale && ((this.locale = t), (this.names = new WeakMap()), (this.synthetic = new WeakMap()));
        let a = b.A.getProjects();
        a !== this.projects &&
            ((this.projects = a),
            (this.projectNames = new Map(
                a.map((e) => {
                    let { id: t, name: a } = e;
                    return [t, a];
                }),
            )));
        let s = [];
        (e.has("board") || e.has("home")) &&
            (s = Object.values(P.A.getReferences())
                .map((e) => {
                    let { id: t } = e;
                    return t;
                })
                .filter((e) => N.A.getChannel(e)?.isThread() === !0));
        let n = new Map();
        if (e.has("history"))
            for (let e of b.A.getRememberedThreads()) (0, $.c)(e.guildId, e.parentId) && n.set(e.id, e);
        let r = new Set();
        if (e.has("history"))
            for (let { guildId: e, channelId: t } of b.A.getChannels())
                for (let { channel: a } of Object.values(_.A.getActiveJoinedThreadsForParent(e, t)))
                    (r.add(a.id),
                        a.isThread() &&
                            null != a.parent_id &&
                            !n.has(a.id) &&
                            n.set(a.id, this.rememberedActive(a, a.parent_id)));
        let i = [...n.keys()];
        return {
            inputs: [...new Set([...i, ...s])].map((e) => this.captureThread(e, n.get(e), r.has(e))),
            boardIds: s,
            historyIds: i,
        };
    }
    captureThread(e, t, a) {
        let s = N.A.getChannel(e),
            n = b.A.getThreadProject(e),
            r = k.A.getThreadSignals(e),
            i = t?.parentId ?? s?.parent_id,
            l = null == i ? void 0 : N.A.getChannel(i);
        return {
            id: e,
            saved: t,
            channel: s,
            signals: r,
            projectId: n,
            name: null == s ? (t?.name ?? "") : this.name(s),
            parentName: null == l ? "channel" : this.name(l),
            projectName: null == n ? "No project" : (this.projectNames.get(n) ?? "No project"),
            projectLabel: null == n ? void 0 : this.projectNames.get(n),
            mentions: E.Ay.getMentionCount(e),
            preview: b.A.getThreadSummary(e)?.previewSnippet ?? r.lastMessageSnippet,
            pullRequests: b.A.getPreparedThreadPullRequests(e)?.active ?? F,
            unread: E.Ay.hasUnread(e),
            lastMessageId: null == s ? null : (E.Ay.lastMessageId(e) ?? s.lastMessageId),
            activeJoined: a,
        };
    }
}
let z = new w.A("CapThreadDirectoryStore"),
    Y = [],
    X = { rows: [], lanes: new Map() },
    J = { groups: [], channelOptions: [], sections: [], rowCounts: [] };
function Q() {
    return y.default.getId() ?? I.default.getCurrentUser()?.id;
}
class Z extends c.Ay.Store {
    static displayName = "CapThreadDirectoryStore";
    initialize() {
        (this.releaseLocale?.(),
            this.releaseToggles?.(),
            (this.model = new B()),
            (this.inputSource = new K()),
            (this.views = new Map()),
            (this.accountId = void 0),
            (this.access = void 0),
            (this.releaseLocale = void 0),
            (this.releaseToggles = void 0),
            this.waitFor(y.default, I.default, N.A, _.A, E.Ay, T.default, b.A, k.A, P.A),
            this.syncWith(
                [y.default, I.default],
                (0, L.N_)("CapThreadDirectoryStore", () => this.prepare("account")),
            ),
            this.syncWith(
                [N.A, _.A, E.Ay, T.default, b.A, k.A, P.A],
                (0, L.N_)("CapThreadDirectoryStore", () => this.prepare()),
            ),
            this.prepare());
    }
    resetSources() {
        (this.model.clear(), (this.inputSource = new K()));
    }
    updateSubscriptions(e) {
        (e.length > 0 && null == this.releaseLocale
            ? (this.releaseLocale = (0, C.I)(() => {
                  (this.inputSource.resetNames(), this.prepare() && this.emitChange());
              }))
            : 0 === e.length && (this.releaseLocale?.(), (this.releaseLocale = void 0)),
            e.some((e) => {
                let { kind: t } = e;
                return "history" === t;
            }) && null == this.releaseToggles
                ? (this.releaseToggles = (0, R.oQ)(() => {
                      this.prepare() && this.emitChange();
                  }, "history:"))
                : e.some((e) => {
                      let { kind: t } = e;
                      return "history" === t;
                  }) || (this.releaseToggles?.(), (this.releaseToggles = void 0)));
    }
    prepareBoard(e) {
        let t = this.model.getBoardVersion(),
            a = b.A.getBoardProjectFilter();
        if (e.sourceVersion === t && e.projectIds === a) return !1;
        let s = this.model.prepareBoard(e.query, a, e.statuses, e.snapshot);
        ((e.sourceVersion = t), (e.projectIds = a));
        let n = s !== e.snapshot;
        return ((e.snapshot = s), n);
    }
    prepareHistory(e) {
        let t = this.model.getHistoryVersion(),
            a = b.A.getHistoryFilters();
        (e.sourceVersion !== t || e.filters !== a) &&
            ((e.base = this.model.prepareHistory(a, e.base)), (e.sourceVersion = t), (e.filters = a));
        let s = e.base ?? J,
            n = s.groups.map((e) => {
                let { label: t } = e;
                return b.A.isHistorySectionCollapsed(t);
            }),
            r = s.groups.map((e, t) => {
                let { label: s } = e;
                return "" === a.query.trim() && (0, R.qv)(`history:${s}`, n[t]);
            });
        if (
            e.snapshot.groups === s.groups &&
            e.snapshot.channelOptions === s.channelOptions &&
            e.collapsed?.length === r.length &&
            r.every((t, a) => e.collapsed?.[a] === t) &&
            e.savedCollapsed?.length === n.length &&
            n.every((t, a) => e.savedCollapsed?.[a] === t)
        )
            return !1;
        let i = new Map(
                s.groups.map((e, t) => {
                    let { label: a } = e;
                    return [a, n[t]];
                }),
            ),
            l = (0, S.lP)(s.groups, (e) => i.get(e) ?? !1, a.query).map((e, t) => ({ ...e, collapsed: r[t] }));
        return (
            (e.collapsed = r),
            (e.savedCollapsed = n),
            (e.snapshot = {
                ...s,
                sections: l,
                rowCounts: l.map((e) => {
                    let { rowCount: t } = e;
                    return t;
                }),
            }),
            !0
        );
    }
    prepareView(e) {
        if ("home" === e.kind) {
            let t = this.model.prepareHome(),
                a = e.snapshot !== t;
            return ((e.snapshot = t), a);
        }
        return "board" === e.kind ? this.prepareBoard(e) : this.prepareHistory(e);
    }
    prepareViews() {
        let e = !1;
        for (let t of this.views.values())
            t.ownerId === this.accountId && this.access && this.prepareView(t) && (e = !0);
        return e;
    }
    resetView(e) {
        if (((e.sourceVersion = void 0), "home" === e.kind)) {
            let t = e.snapshot !== Y;
            return ((e.snapshot = Y), t);
        }
        if ("board" === e.kind) {
            let t = e.snapshot !== X;
            return ((e.snapshot = X), (e.projectIds = void 0), t);
        }
        let t = e.snapshot !== J;
        return (
            (e.snapshot = J),
            (e.filters = void 0),
            (e.base = void 0),
            (e.collapsed = void 0),
            (e.savedCollapsed = void 0),
            t
        );
    }
    prepare() {
        let e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "sources";
        try {
            let t = Q(),
                a = (0, M.L)();
            if ("account" === e && t === this.accountId && a === this.access) return !1;
            let s = !1;
            if (t !== this.accountId || !a)
                for (let e of (this.resetSources(), this.views.values())) this.resetView(e) && (s = !0);
            ((this.accountId = t), (this.access = a));
            let n = [...this.views.values()].filter((e) => a && e.ownerId === t);
            if ((this.updateSubscriptions(n), 0 === n.length)) return (this.model.clear(), s);
            let {
                inputs: r,
                boardIds: i,
                historyIds: l,
            } = this.inputSource.capture(
                new Set(
                    n.map((e) => {
                        let { kind: t } = e;
                        return t;
                    }),
                ),
            );
            return (
                this.model.update(
                    r,
                    i,
                    l,
                    n.some((e) => {
                        let { kind: t } = e;
                        return "home" === t;
                    }),
                ),
                l.length > 0 && this.model.preparePeriods(),
                this.prepareViews() || s
            );
        } catch (e) {
            for (let t of (z.error("Unable to prepare conversation directory", e),
            this.resetSources(),
            this.views.values()))
                this.resetView(t);
            return !0;
        }
    }
    requestBoard(e, t, a) {
        let s = this.views.get(e),
            n = Q();
        if (s?.kind === "board" && s.ownerId === n && s.query === t && s.statuses === a) return;
        let r = X;
        (s?.kind === "board" && s.ownerId === n && (r = s.snapshot),
            this.views.set(e, { kind: "board", ownerId: n, query: t, statuses: a, snapshot: r }),
            this.prepare() && this.emitChange());
    }
    requestHome(e) {
        let t = this.views.get(e),
            a = Q();
        (t?.kind !== "home" || t.ownerId !== a) &&
            (this.views.set(e, { kind: "home", ownerId: a, snapshot: Y }), this.prepare() && this.emitChange());
    }
    getHome(e) {
        let t = this.views.get(e);
        return (0, M.L)() && t?.kind === "home" && t.ownerId === Q() ? t.snapshot : Y;
    }
    requestHistory(e) {
        let t = this.views.get(e),
            a = Q();
        (t?.kind !== "history" || t.ownerId !== a) &&
            (this.views.set(e, { kind: "history", ownerId: a, snapshot: J }), this.prepare() && this.emitChange());
    }
    release(e, t) {
        let a = this.views.get(e);
        null != a && a.ownerId === t && (this.views.delete(e), this.prepare() && this.emitChange());
    }
    getThreadVersion(e) {
        return (0, M.L)() && this.accountId === Q() ? this.model.getThreadVersion(e) : 0;
    }
    getBoard(e) {
        let t = this.views.get(e);
        return (0, M.L)() && t?.kind === "board" && t.ownerId === Q() ? t.snapshot : X;
    }
    getHistory(e) {
        let t = this.views.get(e);
        return (0, M.L)() && t?.kind === "history" && t.ownerId === Q() ? t.snapshot : J;
    }
}
let ee = new Z(A.h);
function et() {
    let [e] = n.useState(() => Symbol("directoryView")),
        t = (0, c.bG)([y.default, I.default], () => y.default.getId() ?? I.default.getCurrentUser()?.id);
    return (n.useLayoutEffect(() => () => ee.release(e, t), [e, t]), { viewId: e, ownerId: t });
}
var ea = a(318081),
    es = a(151754),
    en = a.n(es),
    er = a(539233),
    ei = a(793765),
    el = a(427034);
let eo = [ei.A];
function ed(e) {
    let { threadId: t } = e,
        { parent: a, name: n } = (0, c.bG)(
            eo,
            () => ({ parent: (0, el.cq)(t), name: ei.A.getParentTitle(t) }),
            [t],
            en(),
        ),
        r = a?.id,
        i = (0, c.bG)([N.A], () => (null == r ? void 0 : N.A.getChannel(r)), [r]);
    return null == a
        ? null
        : (0, s.jsxs)(o.E, {
              variant: "body-xs/normal",
              color: "text-muted",
              lineClamp: 1,
              "data-cap-parent-conversation": !0,
              children: ["from ", (0, s.jsx)(er.Ay, { channel: i, children: n })],
          });
}
var eu = a(370172),
    ec = a(265872),
    eh = a(165862),
    ep = a(477782),
    em = a(43990),
    eg = a(71470);
function ef(e) {
    let { label: t, filterId: a, tourTarget: r, allLabel: i, value: l, options: o, onChange: d } = e,
        u = n.useRef(null);
    return (0, s.jsx)(ec.Y, {
        targetElementRef: u,
        position: "bottom",
        align: "left",
        renderPopout: (e) => {
            let { closePopout: n } = e;
            return (0, s.jsxs)(eh.W, {
                navId: `cap-filter-${a}`,
                "aria-label": `${t} filter`,
                onClose: n,
                onSelect: void 0,
                children: [
                    (0, s.jsx)(ep.sL, { id: "all", label: i, checked: 0 === l.length, action: () => d([]) }),
                    (0, s.jsx)(ep.bX, {}),
                    o.map((e) =>
                        (0, s.jsx)(
                            ep.sL,
                            {
                                id: e.value,
                                label: e.label,
                                leftIcon: e.icon,
                                leadingAccessory: null == e.icon ? void 0 : { type: "icon", icon: e.icon },
                                checked: l.includes(e.value),
                                action: () => {
                                    var t;
                                    return d(((t = e.value), l.includes(t) ? l.filter((e) => e !== t) : [...l, t]));
                                },
                            },
                            e.value,
                        ),
                    ),
                ],
            });
        },
        children: (e, a) => {
            let { onClick: n } = e,
                { isShown: d } = a;
            return (0, s.jsx)("div", {
                className: eg.p,
                ref: u,
                "data-cap-tour-target": r,
                children: (0, s.jsx)(em.$, {
                    text: `${t}: ${(function (e, t, a) {
                        if (0 === e.length) return a;
                        let s = t.find((t) => {
                            let { value: a } = t;
                            return e.includes(a);
                        });
                        return null == s
                            ? `${e.length.toLocaleString("en-US")} selected`
                            : 1 === e.length
                              ? s.label
                              : `${s.label} +${(e.length - 1).toLocaleString("en-US")}`;
                    })(l, o, i)}`,
                    variant: "secondary",
                    size: "sm",
                    "aria-haspopup": "menu",
                    "aria-expanded": d,
                    onClick: n,
                }),
            });
        },
    });
}
var ex = a(640527),
    ev = a(227909),
    eb = a(656435),
    ej = a(126600),
    ey = a(840508),
    eI = a(567975);
let eA = "CAP_BOARD_STATUS_THREAD";
var eC = a(988322);
let ew = n.memo(function (e) {
        let { channel: t, signals: a, project: r, preview: i } = e,
            { ref: l, isDragging: d } = (function (e) {
                let [{ isDragging: t }, a] = (0, ej.i)(
                    () => ({
                        type: eA,
                        item: { threadId: e },
                        canDrag: () => (0, M.L)(),
                        collect: (e) => ({ isDragging: e.isDragging() }),
                    }),
                    [e],
                );
                return {
                    ref: n.useCallback(
                        (e) => {
                            a(e);
                        },
                        [a],
                    ),
                    isDragging: t,
                };
            })(t.id),
            u = (0, f.Ay)(t),
            c = (0, eu.zH)(t.id),
            { displayName: p, statusEmoji: m, statusEmojiId: g } = (0, ex.A)(t.id, u ?? ""),
            v = q.BVt.CHANNEL(t.guild_id, t.id);
        return (0, s.jsxs)("li", {
            ref: l,
            "data-cap-board-dragging": d || void 0,
            className: eC.Nr,
            onContextMenu: (e) => (0, ea.openCapThreadContextMenu)(e, t.id),
            children: [
                (0, s.jsx)(h.Anchor, {
                    className: eC.p$,
                    href: v,
                    useDefaultUnderlineStyles: !1,
                    onClick: (e) => {
                        0 !== e.button ||
                            e.metaKey ||
                            e.ctrlKey ||
                            e.shiftKey ||
                            e.altKey ||
                            (e.preventDefault(), (0, x.pX)(v));
                    },
                    children: (0, s.jsx)(o.E, {
                        variant: "body-sm/semibold",
                        color: "text-strong",
                        lineClamp: 2,
                        children: (0, s.jsx)(er.Ay, { channel: t, children: p }),
                    }),
                }),
                (0, s.jsx)(ed, { threadId: t.id }),
                (0, s.jsxs)("div", {
                    className: eC.yu,
                    children: [
                        (0, s.jsx)(eb.A, {
                            threadId: t.id,
                            status: a.status,
                            statusEmoji: m,
                            statusEmojiId: g,
                            archived: t.isArchivedThread(),
                            merged:
                                a.hasMergedPullRequest ??
                                c.some((e) => {
                                    let { status: t } = e;
                                    return "merged" === t;
                                }),
                        }),
                        null != c[0] && (0, s.jsx)(eu.JH, { channelId: t.id, pullRequests: c }),
                    ],
                }),
                a.needsYou &&
                    a.status !== O.x.NEEDS_REVIEW &&
                    (0, s.jsx)(o.E, { variant: "body-xs/medium", color: "text-brand", children: "Your turn" }),
                "" !== i && (0, s.jsx)(j.A, { content: i, channelId: t.id }),
                (0, s.jsx)(o.E, { variant: "body-xs/medium", color: "text-muted", lineClamp: 1, children: r }),
            ],
        });
    }),
    e_ = Object.values(O.x).map((e) => ({
        value: e,
        label: ev.rW[e].label,
        icon: () => (0, s.jsx)(ev.am, { status: e }),
    })),
    eT = [];
function eN(e) {
    let { column: t, cards: a } = e,
        { ref: r, isOver: i } = (function (e) {
            let [{ isOver: t }, a] = (0, ey.H)(
                () => ({
                    accept: eA,
                    canDrop: () => (0, M.L)() && null != e,
                    drop: (t) => {
                        let { threadId: a } = t;
                        (0, M.L)() && null != e && (0, eI.l)(a, e);
                    },
                    collect: (e) => ({ isOver: e.isOver({ shallow: !0 }) && e.canDrop() }),
                }),
                [e],
            );
            return {
                ref: n.useCallback(
                    (e) => {
                        a(e);
                    },
                    [a],
                ),
                isOver: t,
            };
        })(t.manualStatus),
        d = `cap-board-${t.id}`;
    return (0, s.jsxs)("section", {
        ref: r,
        className: eC.fi,
        "aria-labelledby": d,
        "data-cap-board-drop": i || void 0,
        children: [
            (0, s.jsxs)(l.D, {
                id: d,
                variant: "heading-xs/semibold",
                className: eC.Xi,
                children: [(0, s.jsx)(ev.am, { status: t.status }), t.label, " ", "\xb7", " ", a.length],
            }),
            i &&
                (0, s.jsxs)(o.E, {
                    variant: "body-xs/medium",
                    color: "text-brand",
                    role: "status",
                    children: ["Drop to set ", t.label],
                }),
            (0, s.jsxs)(p.Ip, {
                className: eC.su,
                role: "region",
                "aria-label": `${t.label} conversations`,
                children: [
                    (0, s.jsx)("ul", {
                        className: eC.kR,
                        children: a.map((e) => {
                            let { channel: t, signals: a, projectName: n, preview: r } = e;
                            return (0, s.jsx)(ew, { channel: t, signals: a, project: n, preview: r }, t.id);
                        }),
                    }),
                    0 === a.length &&
                        (0, s.jsx)(o.E, {
                            variant: "body-sm/normal",
                            color: "text-muted",
                            children: "No conversations",
                        }),
                ],
            }),
        ],
    });
}
function eE() {
    let e = (0, c.bG)([b.A], () => b.A.getBoardProjectFilter()),
        [t, a] = n.useState(""),
        [r, i] = n.useState([]),
        o = (0, c.bG)([b.A], () => b.A.getProjects()),
        d = (function (e, t) {
            let { viewId: a, ownerId: s } = et(),
                r = (0, c.bG)([ee], () => ee.getBoard(a), [a]);
            return (
                n.useLayoutEffect(() => {
                    ee.requestBoard(a, e, t);
                }, [a, s, e, t]),
                r
            );
        })(t, r);
    return (0, s.jsxs)("section", {
        className: eC.no,
        "aria-label": "Cap conversation board",
        "data-cap-tour-target": "board",
        children: [
            (0, s.jsxs)("div", {
                className: eC.KE,
                children: [
                    (0, s.jsx)(l.D, { variant: "heading-lg/semibold", children: "Your work" }),
                    (0, s.jsx)("div", {
                        className: eC.$P,
                        children: (0, s.jsx)(m.I, {
                            query: t,
                            onChange: a,
                            onClear: () => a(""),
                            placeholder: "Search board",
                            "aria-label": "Search Cap board",
                        }),
                    }),
                    (0, s.jsx)("div", {
                        className: eC.Eh,
                        children: (0, s.jsx)(ef, {
                            label: "Status",
                            filterId: "status",
                            allLabel: "All statuses",
                            value: r,
                            onChange: i,
                            options: e_,
                        }),
                    }),
                    (0, s.jsx)("div", {
                        className: eC.Eh,
                        children: (0, s.jsx)(ef, {
                            label: "Project",
                            filterId: "project",
                            allLabel: "All projects",
                            value: e,
                            onChange: v.Ug,
                            options: [
                                { value: "uncategorized", label: "No project", icon: g.FolderIcon },
                                ...o.map((e) => {
                                    let { id: t, name: a } = e;
                                    return { value: t, label: a, icon: g.FolderIcon };
                                }),
                            ],
                        }),
                    }),
                ],
            }),
            (0, s.jsx)(p.Ip, {
                className: eC.Kr,
                orientation: "horizontal",
                children: (0, s.jsx)("div", {
                    className: eC.YB,
                    children: G.map((e) => (0, s.jsx)(eN, { column: e, cards: d.lanes.get(e.id) ?? eT }, e.id)),
                }),
            }),
        ],
    });
}
var eL = a(475825),
    eR = a(172682);
let eM = [...Object.values(O.x), "closed"].map((e) => ({
    value: e,
    label: ev.rW[e].label,
    icon: () => (0, s.jsx)(ev.am, { status: e }),
}));
function eS(e) {
    let { filters: t, projects: a, channelOptions: n, updateFilter: r } = e;
    return (0, s.jsxs)(s.Fragment, {
        children: [
            (0, s.jsx)("div", {
                children: (0, s.jsx)(m.I, {
                    "aria-label": "Search Cap history",
                    placeholder: "Search conversations, projects, and links",
                    query: t.query,
                    onChange: (e) => r("query", e),
                    onClear: () => r("query", ""),
                }),
            }),
            (0, s.jsxs)("div", {
                className: eR.uW,
                "data-cap-tour-target": "history-filters",
                children: [
                    (0, s.jsx)(ef, {
                        label: "Project",
                        filterId: "project",
                        allLabel: "All projects",
                        value: t.projectIds,
                        onChange: (e) => r("projectIds", e),
                        options: [
                            { value: "uncategorized", label: "No project", icon: g.FolderIcon },
                            ...a.map((e) => {
                                let { id: t, name: a } = e;
                                return { value: t, label: a, icon: g.FolderIcon };
                            }),
                        ],
                    }),
                    (0, s.jsx)(ef, {
                        label: "Status",
                        filterId: "status",
                        allLabel: "All statuses",
                        value: t.statuses,
                        onChange: (e) => r("statuses", e),
                        options: eM,
                    }),
                    (0, s.jsx)(ef, {
                        label: "Channel",
                        filterId: "channel",
                        allLabel: "All channels",
                        value: t.channelIds,
                        onChange: (e) => r("channelIds", e),
                        options: n,
                    }),
                    (0, s.jsx)(ef, {
                        label: "Archived",
                        filterId: "archived",
                        allLabel: "All conversations",
                        value: t.archiveStates,
                        onChange: (e) => r("archiveStates", e),
                        options: [
                            { value: "archived", label: "Archived only" },
                            { value: "active", label: "Active only" },
                        ],
                    }),
                ],
            }),
        ],
    });
}
var ek = a(866665),
    eP = a(237528),
    eD = a(537869),
    eU = a(486075),
    eO = a(174380),
    eG = a(225623);
function eV(e) {
    let { thread: t, name: a, archived: n } = e;
    return (0, s.jsxs)("div", {
        className: eR.Wl,
        children: [
            (0, s.jsxs)("div", {
                className: eR.z,
                children: [
                    (0, s.jsx)(eD.A, {
                        text: a,
                        overflowOnly: !0,
                        ariaHidden: !0,
                        children: (0, s.jsx)(o.E, {
                            className: eR.DD,
                            variant: "body-sm/medium",
                            color: n ? "text-muted" : "text-strong",
                            lineClamp: 1,
                            children: (0, s.jsx)(er.Ay, { channel: t.channel, children: a }),
                        }),
                    }),
                    "" !== t.snippet.trim() &&
                        (0, s.jsxs)("div", {
                            className: eR.VH,
                            children: [
                                (0, s.jsx)(o.E, {
                                    tag: "span",
                                    variant: "body-xs/normal",
                                    color: "text-muted",
                                    "aria-hidden": !0,
                                    children: "\u203A",
                                }),
                                (0, s.jsx)(j.A, { content: t.snippet, channelId: t.id, lines: 1, className: eR.UA }),
                            ],
                        }),
                ],
            }),
            (0, s.jsx)(ed, { threadId: t.id }),
        ],
    });
}
let eW = n.memo(function (e) {
    let { thread: t, onError: a } = e,
        r = (0, eG.A)({ timestamp: t.lastActivityAt, abbreviated: !1 }),
        i = (0, f.Ay)(t.channel),
        { displayName: l, statusEmoji: d, statusEmojiId: u } = (0, ex.A)(t.id, i ?? t.name),
        c = t.channel?.isArchivedThread() ?? t.archived,
        { opening: p, open: m } = (function (e, t) {
            let [a, s] = n.useState(!1);
            return {
                opening: a,
                open: async function () {
                    if (a) return;
                    s(!0);
                    let n = await (0, eU.openCapThread)(e);
                    (s(!1), n || t("This conversation could not be opened. You may no longer have access."));
                },
            };
        })(t, a);
    return (0, s.jsxs)("div", {
        role: "listitem",
        className: eR.nM,
        children: [
            (0, s.jsxs)(h.Anchor, {
                href: q.BVt.CHANNEL(t.guildId, t.id),
                className: eR.jo,
                "aria-busy": p,
                useDefaultUnderlineStyles: !1,
                onContextMenu: (e) => (0, ea.openCapThreadContextMenu)(e, t.id),
                onClick: (e) => {
                    0 !== e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || (e.preventDefault(), m());
                },
                children: [
                    (0, s.jsx)("div", {
                        className: eR.q3,
                        children:
                            t.unread &&
                            (0, s.jsx)(ek.m, {
                                text: "Unread",
                                children: (0, s.jsx)(o.E, {
                                    tag: "span",
                                    role: "img",
                                    "aria-label": "Unread",
                                    variant: "body-xs/normal",
                                    color: "text-strong",
                                    children: "\u2022",
                                }),
                            }),
                    }),
                    (0, s.jsx)("div", {
                        className: eR.h5,
                        children: (0, s.jsx)(eb.A, {
                            threadId: t.id,
                            status: t.status,
                            statusEmoji: d ?? t.statusEmoji,
                            statusEmojiId: u ?? t.statusEmojiId,
                            archived: c,
                            merged: (0, S.BG)(t),
                            compact: !0,
                        }),
                    }),
                    (0, s.jsx)(eV, { thread: t, name: l, archived: c }),
                    (0, s.jsxs)("div", {
                        className: eR.Bv,
                        children: [
                            c && (0, s.jsx)(eP.v, { text: "Archived", variant: "grayLight" }),
                            (0, S.BG)(t) &&
                                (0, s.jsx)(eP.v, {
                                    text: (0, eO.a)("merged").label,
                                    variant: (0, eO.a)("merged").chipVariant,
                                }),
                        ],
                    }),
                    (0, s.jsx)(o.E, {
                        variant: "body-xs/normal",
                        color: "text-muted",
                        className: eR.Cv,
                        lineClamp: 1,
                        children: null == t.projectId ? "No project" : t.projectName,
                    }),
                    (0, s.jsxs)(o.E, {
                        variant: "body-xs/normal",
                        color: "text-muted",
                        className: eR.$t,
                        lineClamp: 1,
                        children: ["#", t.parentName],
                    }),
                    (0, s.jsx)(o.E, {
                        variant: "body-xs/normal",
                        color: "text-muted",
                        className: eR.KA,
                        "aria-hidden": !0,
                        children: null == t.pullRequests[0] ? "\u2014" : "",
                    }),
                    (0, s.jsx)(o.E, { variant: "body-xs/normal", color: "text-muted", className: eR.kB, children: r }),
                ],
            }),
            null != t.pullRequests[0] &&
                (0, s.jsx)("div", {
                    className: eR.VV,
                    children: (0, s.jsx)(eu.JH, { channelId: t.id, pullRequests: t.pullRequests }),
                }),
        ],
    });
});
var eB = a(123292),
    eH = a(611496);
function e$(e) {
    let { group: t, searching: a } = e,
        { collapsed: n } = t;
    return (0, s.jsxs)(
        "div",
        {
            className: eR.bz,
            children: [
                (0, s.jsx)(l.D, {
                    variant: "heading-sm/semibold",
                    children: (0, s.jsx)(eB.Q, {
                        text: `${t.label} \u00B7 ${t.threads.length}`,
                        textVariant: "heading-sm/semibold",
                        variant: "secondary",
                        "aria-expanded": !n,
                        disabled: a,
                        onClick: () => (0, R.O3)(`history:${t.label}`, !n, (e) => (0, v.VT)(t.label, e)),
                    }),
                }),
                (0, s.jsx)(eH.A, { expanded: !n, placement: "trailing" }),
            ],
        },
        t.label,
    );
}
function eq() {
    let e = (0, c.bG)([b.A], () => b.A.getHistoryFilters()),
        [t, a] = n.useState(null),
        r = (0, c.bG)([b.A], () => b.A.getProjects()),
        {
            groups: i,
            sections: d,
            rowCounts: u,
            channelOptions: h,
        } = (function () {
            let { viewId: e, ownerId: t } = et(),
                a = (0, c.bG)([ee], () => ee.getHistory(e), [e]);
            return (
                n.useLayoutEffect(() => {
                    ee.requestHistory(e);
                }, [e, t]),
                a
            );
        })();
    return (0, s.jsxs)("main", {
        className: eR.b6,
        children: [
            (0, s.jsx)(l.D, { variant: "heading-xl/semibold", children: "History" }),
            (0, s.jsx)(eS, {
                filters: e,
                projects: r,
                channelOptions: h,
                updateFilter: function (t, a) {
                    (0, v.Sh)({ ...e, [t]: a });
                },
            }),
            null != t &&
                (0, s.jsx)(o.E, {
                    variant: "body-sm/normal",
                    color: "text-feedback-critical",
                    role: "alert",
                    children: t,
                }),
            0 === i.length
                ? (0, s.jsx)(o.E, {
                      variant: "body-sm/normal",
                      color: "text-muted",
                      children: "No conversations match your filters.",
                  })
                : (0, s.jsx)(eL.OZ, {
                      className: eR.p_,
                      innerRole: "list",
                      innerAriaLabel: "Cap conversation history",
                      sections: u,
                      sectionHeight: 48,
                      rowHeight: (e) => 40 * !d[e].collapsed,
                      renderSection: (t) => {
                          let { section: a } = t;
                          return (0, s.jsx)(e$, { group: d[a], searching: "" !== e.query.trim() }, d[a].label);
                      },
                      renderRow: (e) => {
                          let { section: t, row: n } = e;
                          return d[t].collapsed
                              ? null
                              : (0, s.jsx)(eW, { thread: d[t].threads[n], onError: a }, d[t].threads[n].id);
                      },
                  }),
        ],
    });
}
var eF = a(329418),
    eK = a(40950);
function ez(e) {
    let { channel: t, project: a, mentions: n, unread: r, pullRequests: i, lastMessageId: l } = e,
        { displayName: d, statusEmoji: u } = (0, ex.A)(t.id, (0, f.Ay)(t) ?? ""),
        p = (0, c.bG)([k.A], () => k.A.getThreadSignals(t.id), [t.id]),
        m = q.BVt.CHANNEL(t.guild_id, t.id),
        g = (0, eG.A)({ timestamp: U.default.extractTimestamp(l) }),
        v = (0, eF.l5)(
            p.status,
            t.isArchivedThread(),
            p.hasMergedPullRequest ??
                i.some((e) => {
                    let { status: t } = e;
                    return "merged" === t;
                }),
        ),
        b = [!t.isArchivedThread() && null != p.statusDetail ? p.statusDetail : (0, ev.DK)(v, u), a, `${g} ago`]
            .filter(Boolean)
            .join(" \xb7 ");
    return (0, s.jsxs)("li", {
        className: eK.jM,
        children: [
            (0, s.jsxs)(h.Anchor, {
                className: eK.tA,
                href: m,
                "aria-label": d ?? "",
                useDefaultUnderlineStyles: !1,
                onClick: (e) => {
                    0 !== e.button ||
                        e.metaKey ||
                        e.ctrlKey ||
                        e.shiftKey ||
                        e.altKey ||
                        (e.preventDefault(), (0, x.pX)(m));
                },
                children: [
                    (0, s.jsx)("div", {
                        className: eK.gy,
                        children:
                            (r || n > 0) &&
                            (0, s.jsx)(ek.m, {
                                text: "Unread",
                                children: (0, s.jsx)(o.E, {
                                    tag: "span",
                                    role: "img",
                                    "aria-label": "Unread",
                                    variant: "body-xs/normal",
                                    color: "text-strong",
                                    children: "\u2022",
                                }),
                            }),
                    }),
                    (0, s.jsx)("div", {
                        className: eK.h5,
                        children: (0, s.jsx)(eb.A, { threadId: t.id, status: v, statusEmoji: u, compact: !0 }),
                    }),
                    (0, s.jsxs)("div", {
                        className: eK.Wl,
                        children: [
                            (0, s.jsx)(o.E, {
                                variant: r || n > 0 ? "body-sm/semibold" : "body-sm/medium",
                                color: r || n > 0 ? "text-strong" : "text-default",
                                lineClamp: 1,
                                children: (0, s.jsx)(er.Ay, { channel: t, children: d }),
                            }),
                            (0, s.jsx)(o.E, {
                                variant: "body-xs/normal",
                                color: "text-muted",
                                lineClamp: 1,
                                children: b,
                            }),
                        ],
                    }),
                ],
            }),
            (0, s.jsx)("div", { className: eK.sD, children: (0, s.jsx)(eu.JH, { channelId: t.id, pullRequests: i }) }),
        ],
    });
}
var eY = a(586335),
    eX = a(298178),
    eJ = a(435558);
let eQ = (0, a(115560).A)();
class eZ extends c.il {
    static displayName = "CapProjectContextStore";
    initialize() {
        (this.waitFor(b.A), this.syncWith([b.A], () => !0));
    }
    getDelivery(e) {
        let t = b.A.getProjectContextDeliveries()?.[e];
        return null == t ? void 0 : t.sessionId === eQ ? t : { ...t, status: "failed" };
    }
    getPending(e) {
        return Object.keys(b.A.getProjectContextDeliveries() ?? {}).flatMap((t) => {
            let a = this.getDelivery(t);
            return a?.userId === e ? [a] : [];
        });
    }
}
let e0 = new eZ(A.h, {});
var e1 = a(858899),
    e2 = a(966608),
    e5 = a(355622),
    e3 = a(843626),
    e6 = a(451909),
    e7 = a(195880),
    e8 = a(135621),
    e4 = a(596344),
    e9 = a(710272),
    te = a(973681),
    tt = a(381941);
let ta = new Set();
function ts(e, t) {
    return null != e && e.isThread() && e.id === t.threadId && e.parent_id === t.parentId && e.guild_id === t.guildId;
}
function tn(e) {
    return new Promise((t) => {
        function a(e) {
            (clearTimeout(n), N.A.removeChangeListener(s), t(e));
        }
        let s = (0, L.N_)("Cap project delivery", function () {
                let t = N.A.getChannel(e.threadId);
                ts(t, e) && a(t);
            }),
            n = setTimeout(() => a(), 3e4);
        (N.A.addChangeListener(s), s());
    });
}
function tr(e) {
    A.h.dispatch({ type: "CAP_PROJECT_CONTEXT_UPDATE", delivery: { ...e, sessionId: eQ } });
}
async function ti(e, t) {
    let a = e0.getDelivery(e);
    if (!(null == a || ta.has(e)) && (0, M.L)() && I.default.getCurrentUser()?.id === a.userId) {
        ta.add(e);
        try {
            ((a = { ...a, status: "waiting" }), tr(a));
            let s = ts(t, a) ? t : await tn(a);
            if (null == s) throw Error("The conversation thread is not available.");
            for (; a.nextMessage < a.messages.length;) {
                if (!(0, M.L)() || I.default.getCurrentUser()?.id !== a.userId) throw Error("The account changed.");
                let e = a.messages[a.nextMessage],
                    t = 0 === a.nextMessage ? a.messageReference : void 0;
                if (null != t) {
                    let e = e4.A.getMessage(t.channel_id, t.message_id);
                    if (
                        null == e &&
                        a.forwardedMessageContext?.quoteTruncated &&
                        ((e = await e2.A.fetchMessage({ channelId: t.channel_id, messageId: t.message_id })), null == e)
                    )
                        throw Error("Could not load the referenced message. Context is still saved for retry.");
                    if (!(0, e3.p)(e)) {
                        ((a = (function (e, t) {
                            if (null == e.forwardedMessageContext)
                                throw Error("The source message cannot be forwarded.");
                            let a =
                                e.forwardedMessageContext.quoteTruncated && null != t
                                    ? { ...e.forwardedMessageContext, quote: t.content, quoteTruncated: !1 }
                                    : e.forwardedMessageContext;
                            if (a.quoteTruncated)
                                throw Error(
                                    "Could not load the full referenced message. Context is still saved for retry.",
                                );
                            let s = (0, te.dL)(a, (0, e8.a)());
                            return {
                                ...e,
                                messages: [
                                    ...s,
                                    ...e.messages.slice(
                                        e.messages[1] === (0, te.o6)(e.forwardedMessageContext) ? 2 : 1,
                                    ),
                                ],
                                nonces: [
                                    ...s.map(() => (0, e7.m)()),
                                    ...e.nonces.slice(e.messages[1] === (0, te.o6)(e.forwardedMessageContext) ? 2 : 1),
                                ],
                                messageReference: void 0,
                                forwardedMessageContext: void 0,
                            };
                        })(a, e)),
                            tr(a));
                        continue;
                    }
                }
                let { valid: n } = await (function (e, t, a) {
                    if (t.length > (0, e8.a)()) throw Error("The project context exceeds the message limit.");
                    return (0, e9.i)({
                        type:
                            null == a
                                ? e5.oU.NORMAL
                                : { ...e5.oU.NORMAL, submit: { ...e5.oU.NORMAL.submit, allowEmptyMessage: !0 } },
                        content: t,
                        channel: e,
                        hasAttachments: !1,
                        hasStickers: !1,
                    });
                })(s, e, t);
                if (!n || !(0, M.L)() || I.default.getCurrentUser()?.id !== a.userId)
                    throw Error("Could not send project context.");
                ((a = { ...a, status: "sending" }), tr(a));
                let r = await (function (e, t, a, s) {
                    let n = e6.Ay.parse(e, t);
                    return (
                        (n.content = t),
                        e2.A.sendMessage(e.id, n, !1, {
                            location: null == a ? tt.Hx.CHAT_INPUT : tt.Hx.FORWARDING,
                            messageReference: a,
                            eagerDispatch: null == a && void 0,
                            nonce: s,
                            allowedMentions: { parse: [], users: [], roles: [], replied_user: !1 },
                        })
                    );
                })(s, e, t, a.nonces[a.nextMessage]);
                if (r?.ok !== !0 || r.body?.id == null) throw Error("Could not send project context.");
                ((a = { ...a, nextMessage: a.nextMessage + 1 }), tr(a));
            }
            A.h.dispatch({ type: "CAP_PROJECT_CONTEXT_CLEAR", threadId: e });
        } catch {
            (tr((a = { ...a, status: "failed" })),
                (0, M.L)() &&
                    I.default.getCurrentUser()?.id === a.userId &&
                    (0, e1.P0)({
                        text: "Conversation context is waiting. Retry from Cap Home.",
                        variant: "critical",
                        __dangerouslyRenderContent: () =>
                            (0, s.jsx)(eB.Q, { text: "Send context", onClick: () => ti(e) }),
                    }));
        } finally {
            ta.delete(e);
        }
    }
}
function tl(e, t) {
    if (0 !== e.messages.length)
        return (
            tr({ ...e, status: "waiting", nextMessage: 0, nonces: e.messages.map(() => (0, e7.m)()) }),
            ti(e.threadId, t)
        );
}
function to(e) {
    let { userId: t } = e,
        a = (0, c.bG)([e0], () => e0.getPending(t), [t], eJ.isEqual);
    return (0, s.jsx)(s.Fragment, {
        children: a.map((e) => {
            let { threadId: t, projectName: a, status: n } = e;
            return (0, s.jsxs)(
                "div",
                {
                    role: "status",
                    children: [
                        (0, s.jsxs)(o.E, {
                            variant: "body-sm/normal",
                            color: "text-muted",
                            children: [
                                a,
                                ": ",
                                "failed" === n
                                    ? "Context has not been sent."
                                    : "Sending context after your prompt\u2026",
                            ],
                        }),
                        "failed" === n && (0, s.jsx)(eB.Q, { text: "Send context", onClick: () => ti(t) }),
                    ],
                },
                t,
            );
        }),
    });
}
var td = a(844929);
function tu(e) {
    let { value: t, onChange: a, onClose: n } = e,
        r = (0, td.A)({ value: t, onChange: a, onClose: n });
    return (0, s.jsx)(eh.W, {
        navId: "cap-project-picker",
        "aria-label": "Choose a project",
        onClose: n,
        onSelect: void 0,
        children: r,
    });
}
function tc(e) {
    let { value: t, onChange: a, disabled: r } = e,
        i = (0, c.bG)([b.A], () => b.A.getProjects()),
        l = n.useRef(null),
        o = i.find((e) => {
            let { id: a } = e;
            return a === t;
        });
    return (0, s.jsx)(ec.Y, {
        targetElementRef: l,
        position: "bottom",
        align: "left",
        renderPopout: (e) => {
            let { closePopout: n } = e;
            return (0, s.jsx)(tu, { value: t, onChange: a, onClose: n });
        },
        children: (e, t) => {
            let { onClick: a } = e,
                { isShown: n } = t;
            return (0, s.jsx)("div", {
                ref: l,
                children: (0, s.jsx)(ek.m, {
                    text: "Choose conversation project",
                    children: (0, s.jsx)(em.$, {
                        text: `Project: ${o?.name ?? "No project"}`,
                        variant: "secondary",
                        size: "sm",
                        icon: g.FolderIcon,
                        disabled: r,
                        "aria-haspopup": "menu",
                        "aria-expanded": n,
                        onClick: a,
                    }),
                }),
            });
        },
    });
}
var th = a(913834),
    tp = a(513609),
    tm = a(926262),
    tg = a(234320),
    tf = a(255006),
    tx = a(408278),
    tv = a(110384),
    tb = a(789645),
    tj = a(147036),
    ty = a(128732);
function tI(e) {
    let { context: t, onRemove: a, disabled: n = !1 } = e,
        r = null == t.timestamp ? null : new Date(t.timestamp),
        i = null == r || Number.isNaN(r.getTime()) ? null : r.toLocaleString();
    return (0, s.jsxs)("section", {
        className: ty._O,
        "aria-label": "Asking about a message",
        "data-cap-tour-target": null == a ? void 0 : "message-context",
        children: [
            (0, s.jsxs)("div", {
                className: ty.R_,
                children: [
                    (0, s.jsx)(o.E, {
                        variant: "body-xs/semibold",
                        className: ty.Pf,
                        color: "text-muted",
                        children: "Asking about a message",
                    }),
                    (0, s.jsxs)("div", {
                        className: ty.o1,
                        children: [
                            (0, s.jsx)(ek.m, {
                                text: "Jump to message",
                                children: (0, s.jsx)(tx.K, {
                                    icon: tv.ArrowAngleLeftUpIcon,
                                    size: "sm",
                                    variant: "icon-only",
                                    "aria-label": "Jump to message",
                                    disabled: null == t.messageId,
                                    onClick: () => {
                                        null != t.messageId &&
                                            window.open(
                                                (0, tj.n)(t.guildId, t.channelId, t.messageId),
                                                "_blank",
                                                "noopener,noreferrer",
                                            );
                                    },
                                }),
                            }),
                            null != a &&
                                (0, s.jsx)(ek.m, {
                                    text: "Remove message context",
                                    children: (0, s.jsx)(tx.K, {
                                        icon: tb.XSmallIcon,
                                        size: "sm",
                                        variant: "icon-only",
                                        "aria-label": "Remove message context",
                                        disabled: n,
                                        onClick: a,
                                    }),
                                }),
                        ],
                    }),
                ],
            }),
            (0, s.jsxs)("div", {
                className: ty.yu,
                children: [
                    null != t.avatarURL && (0, s.jsx)("img", { className: ty.my, src: t.avatarURL, alt: "" }),
                    (0, s.jsx)(o.E, {
                        tag: "strong",
                        variant: "body-xs/semibold",
                        color: "text-strong",
                        lineClamp: 1,
                        children: t.authorName,
                    }),
                    (0, s.jsxs)(o.E, {
                        variant: "body-xs/normal",
                        color: "text-muted",
                        lineClamp: 1,
                        children: ["in #", t.channelName, null == i ? "" : ` \u00B7 ${i}`],
                    }),
                ],
            }),
            (0, s.jsx)(j.A, {
                content: t.quote,
                channelId: t.channelId,
                lines: 2,
                variant: "body-xs/normal",
                interactive: !0,
            }),
            null != t.attachmentSummary &&
                (0, s.jsx)(o.E, { variant: "body-xs/normal", color: "text-muted", children: t.attachmentSummary }),
        ],
    });
}
var tA = a(143129),
    tC = a(22231),
    tw = a(165815),
    t_ = a(152667);
function tT(e) {
    let { projectId: t, include: a, disabled: n } = e;
    return (0, s.jsxs)("div", {
        className: t_.ne,
        children: [
            (0, s.jsx)(ek.m, {
                text: "Send project instructions, pull requests, and recent threads after your prompt.",
                children: (0, s.jsx)("div", {
                    className: t_.Vz,
                    children: (0, s.jsx)(tA.d, {
                        label: "Include context",
                        checked: a,
                        disabled: n,
                        onChange: (e) => (0, v.AJ)(t, { ...b.A.getProjectDefaults(t), includeAutoContext: e }),
                    }),
                }),
            }),
            (0, s.jsx)(ek.m, {
                text: "Edit project",
                children: (0, s.jsx)(tx.K, {
                    icon: tC.PencilIcon,
                    size: "sm",
                    variant: "icon-only",
                    "aria-label": "Edit project",
                    disabled: n,
                    onClick: () => (0, tw.A)({ projectId: t }),
                }),
            }),
        ],
    });
}
function tN(e) {
    let { controls: t, projectId: a, empty: n, include: r, messages: i, disabled: l } = e;
    return (0, s.jsx)("div", {
        id: t,
        className: t_.VH,
        role: "region",
        "aria-label": "Project context preview",
        tabIndex: 0,
        children: n
            ? (0, s.jsxs)(s.Fragment, {
                  children: [
                      (0, s.jsx)(o.E, {
                          variant: "body-sm/normal",
                          color: "text-muted",
                          children:
                              "Threads and PRs from this project will be added automatically. Add instructions to give Cap standing context.",
                      }),
                      (0, s.jsx)(eB.Q, {
                          text: "Add instructions",
                          textVariant: "body-sm/medium",
                          disabled: l,
                          onClick: () => (0, tw.A)({ projectId: a, focusContext: !0 }),
                      }),
                  ],
              })
            : (0, s.jsxs)(s.Fragment, {
                  children: [
                      (0, s.jsx)(o.E, {
                          variant: "body-xs/semibold",
                          color: "text-muted",
                          children: "Sent as a follow-up message after your prompt",
                      }),
                      r
                          ? i.map((e, t) =>
                                (0, s.jsx)(
                                    o.E,
                                    { variant: "body-sm/normal", color: "text-default", className: t_.om, children: e },
                                    t,
                                ),
                            )
                          : (0, s.jsx)(o.E, {
                                variant: "body-sm/normal",
                                color: "text-muted",
                                children: "Context is off. No project context will be sent.",
                            }),
                  ],
              }),
    });
}
function tE(e) {
    let { projectId: t, presentation: a, disabled: r } = e,
        [i, l] = n.useState(!1),
        d = n.useId(),
        { project: u, include: c, empty: h, summary: p, contextMessages: m } = a;
    return null == t || null == u
        ? null
        : (0, s.jsxs)("section", {
              className: t_._O,
              "aria-label": "Project context",
              "data-cap-tour-target": "project-context",
              children: [
                  (0, s.jsxs)("div", {
                      className: t_.M0,
                      children: [
                          (0, s.jsx)("span", {
                              className: t_.sY,
                              "data-expanded": i,
                              children: (0, s.jsx)(ek.m, {
                                  text: i ? "Hide project context" : "Preview project context",
                                  children: (0, s.jsx)(tx.K, {
                                      icon: () => (0, s.jsx)(eH.A, { expanded: i }),
                                      size: "sm",
                                      variant: "icon-only",
                                      "aria-label": `Preview ${u.name} context`,
                                      "aria-expanded": i,
                                      "aria-controls": d,
                                      disabled: r,
                                      onClick: () => l(!i),
                                  }),
                              }),
                          }),
                          (0, s.jsx)(g.FolderIcon, { size: "sm", color: "currentColor", "aria-hidden": !0 }),
                          (0, s.jsx)(o.E, {
                              variant: "body-sm/semibold",
                              color: "text-strong",
                              lineClamp: 1,
                              className: t_.UU,
                              children: u.name,
                          }),
                          (0, s.jsx)(o.E, {
                              variant: "body-xs/normal",
                              color: "text-muted",
                              lineClamp: 1,
                              className: t_.z,
                              children: p,
                          }),
                          (0, s.jsx)(tT, { projectId: u.id, include: c, disabled: r }),
                      ],
                  }),
                  i && (0, s.jsx)(tN, { controls: d, projectId: u.id, empty: h, include: c, messages: m, disabled: r }),
              ],
          });
}
var tL = a(165063);
let tR = { ...e5.oU.NORMAL, drafts: { ...e5.oU.NORMAL.drafts, autoSave: !1 } };
function tM(e) {
    let { messageContext: t, onRemoveContext: a, projectContext: n, toolbar: r, sendButton: i, children: l } = e;
    return (0, s.jsxs)(s.Fragment, {
        children: [
            null != t && (0, s.jsx)(tI, { context: t, disabled: n.disabled, onRemove: a }),
            l,
            (0, s.jsx)(tE, { ...n }, n.projectId),
            (0, s.jsxs)("div", {
                className: tL.KE,
                children: [r, (0, s.jsx)("div", { className: tL.tN, children: i })],
            }),
        ],
    });
}
var tS = a(65593),
    tk = a(31717),
    tP = a(576705),
    tD = a(518960),
    tU = a(698638);
let tO = (e, t, a, s) => (0, tD.R)(e, t, a, { ...s, requireConfirm: !0 });
function tG(e) {
    let { channel: t } = e;
    return (0, c.bG)([tP.A], () => tP.A.can(q.xBc.ATTACH_FILES, t), [t])
        ? (0, s.jsx)(tS.A, {
              title: "Add files to your Cap message",
              description: "Files are sent with your message to Cap.",
              icons: tU.ir,
              onDrop: (e) => tO(e, t, tk.C.ChannelMessage, { origin: "drag_drop" }),
          })
        : null;
}
var tV = a(180039),
    tW = a(152678),
    tB = a(663341),
    tH = a(307955),
    t$ = a(203982);
function tq(e) {
    let { channel: t, disabled: a } = e,
        r = n.useRef(null),
        i = (0, c.bG)([tP.A], () => tP.A.can(q.xBc.ATTACH_FILES, t), [t]);
    return (
        n.useEffect(() => {
            function e(e) {
                let { channelId: s } = e;
                s === t.id && i && !a && r.current?.activateUploadDialogue();
            }
            return (
                t$._.subscribe(q.jej.UPLOAD_FILE, e),
                () => {
                    t$._.unsubscribe(q.jej.UPLOAD_FILE, e);
                }
            );
        }, [t.id, i, a]),
        (0, s.jsxs)("div", {
            className: tL.K0,
            children: [
                (0, s.jsx)("div", {
                    className: tL.Fg,
                    children: (0, s.jsx)(tH.A, {
                        ref: r,
                        onChange: function (e) {
                            let a = e.currentTarget;
                            (a.err?.code === "ETOOLARGE"
                                ? (0, tD.V)(t, [])
                                : null != a.files && tO(a.files, t, tk.C.ChannelMessage, { origin: "file_picker" }),
                                (a.value = ""),
                                t$._.dispatchToLastSubscribed(q.jej.TEXTAREA_FOCUS));
                        },
                        multiple: t.rateLimitPerUser <= 0,
                        disabled: a || !i,
                        tabIndex: -1,
                        "aria-hidden": !0,
                    }),
                }),
                (0, s.jsx)(ek.m, {
                    text: "Attach files",
                    ariaHidden: !0,
                    children: (0, s.jsx)(tx.K, {
                        icon: tB.PlusLargeIcon,
                        "aria-label": "Attach files",
                        size: "sm",
                        variant: "icon-only",
                        disabled: a || !i,
                        onClick: () => r.current?.activateUploadDialogue(),
                    }),
                }),
            ],
        })
    );
}
function tF(e) {
    let { channel: t, state: a } = e,
        { value: n, input: r, messageContext: i, onChange: l, busy: o } = a,
        { error: d, onSubmit: u } = a.submission;
    return (0, s.jsx)(tW.Ay, {
        textValue: n.textValue,
        richValue: n.richValue,
        className: tL.hF,
        editorClassName: tL.EN,
        channel: t,
        type: tR,
        focused: r.focused,
        error: d,
        accessibilityLabel: "Message Cap",
        placeholder:
            null != i
                ? "Ask Cap about this message\u2026"
                : "Describe what you want to build, investigate, or change\u2026",
        maxCharacterCount: r.maxLength,
        showRemainingCharsAfterCount: 200,
        onChange: l,
        onSubmit: u,
        onFocus: () => r.setFocused(!0),
        onBlur: () => r.setFocused(!1),
        setEditorRef: r.setEditorRef,
        promptToUpload: tO,
        disableThemedBackground: !0,
        renderAttachButton: () => (0, s.jsx)(tq, { channel: t, disabled: o }),
        renderButtons: () =>
            (0, s.jsx)("div", {
                className: tL.Wq,
                children: (0, s.jsx)(tV.A, { channelId: t.id, type: e5.oU.NORMAL, disabled: o }),
            }),
    });
}
var tK = a(847374),
    tz = a(840222);
function tY(e) {
    let { mode: t, label: a, disabled: r, busy: l, command: o, onSubmit: d, onChange: u } = e,
        c = n.useRef(null);
    return (0, s.jsxs)(i.B, {
        direction: "horizontal",
        gap: 4,
        children: [
            (0, s.jsx)(em.$, { size: "sm", text: a, disabled: r, onClick: d }),
            (0, s.jsx)("span", {
                className: tz.M,
                ref: c,
                children: (0, s.jsx)(ec.Y, {
                    targetElementRef: c,
                    position: "top",
                    renderPopout: (e) => {
                        let { closePopout: a } = e;
                        return (0, s.jsx)(eh.W, {
                            navId: "cap-conversation-start",
                            "aria-label": "How to start this conversation",
                            onClose: a,
                            onSelect: a,
                            children: (0, tf.s4)(o).map((e) =>
                                (0, s.jsx)(
                                    ep.iD,
                                    {
                                        id: e.value,
                                        group: "cap-conversation-start",
                                        label: e.name,
                                        subtext: e.desc,
                                        checked: t === e.value,
                                        disabled: e.disabled,
                                        action: () => {
                                            (u(e.value), a());
                                        },
                                    },
                                    e.value,
                                ),
                            ),
                        });
                    },
                    children: (e) =>
                        (0, s.jsx)(tx.K, {
                            icon: tK.ChevronSmallDownIcon,
                            size: "sm",
                            "aria-label": `How to start this conversation, ${tf.U8[t]}`,
                            "aria-haspopup": "menu",
                            disabled: l,
                            ...e,
                        }),
                }),
            }),
        ],
    });
}
var tX = a(683071);
function tJ(e) {
    let { waiting: t, retry: a, privateRetry: n, busy: r, onRetry: l, onFallback: o } = e;
    return (0, s.jsxs)(s.Fragment, {
        children: [
            t && (0, s.jsx)(tX.w, { type: "info", role: "status", message: "Waiting for Cap to open a thread\u2026" }),
            a &&
                (0, s.jsxs)(i.B, {
                    gap: 8,
                    children: [
                        (0, s.jsx)(tX.w, {
                            type: "critical",
                            role: "alert",
                            message: n
                                ? "Your draft is saved. Retry sending in the private thread."
                                : "Your draft is saved. Retry sending in the thread, or send it in the channel instead.",
                        }),
                        (0, s.jsxs)(i.B, {
                            direction: "horizontal",
                            gap: 8,
                            children: [
                                (0, s.jsx)(em.$, { text: "Retry", size: "sm", disabled: r, onClick: l }),
                                !n &&
                                    (0, s.jsx)(em.$, {
                                        text: "Send in channel instead",
                                        size: "sm",
                                        variant: "secondary",
                                        disabled: r,
                                        onClick: o,
                                    }),
                            ],
                        }),
                    ],
                }),
        ],
    });
}
var tQ = a(560307),
    tZ = a(522602),
    t0 = a(975565);
function t1(e) {
    let { channelId: t } = e,
        a = (0, c.bG)([b.A], () => b.A.getHomeDraft() ?? tQ.PX),
        r = (0, c.bG)(
            [tZ.A],
            () =>
                tZ.A.getUploads(t, tk.C.ChannelMessage).map((e) => {
                    let { id: t, filename: a } = e;
                    return { id: t, name: a ?? "Attachment" };
                }),
            [t],
            en(),
        ),
        i = (0, t0.qI)(a);
    return (
        n.useEffect(() => {
            (i.length > 0 && 0 === r.length) || (0, tQ.KH)({ attachments: r, attachmentSessionId: t0.sA });
        }, [r, i.length]),
        (0, s.jsx)(t2, { draft: a })
    );
}
function t2(e) {
    let { draft: t } = e,
        a = (0, t0.qI)(t);
    return 0 === a.length
        ? null
        : (0, s.jsx)(tX.w, {
              type: "info",
              role: "status",
              message: `Reattach files from your saved draft: ${a
                  .map((e) => {
                      let { name: t } = e;
                      return t;
                  })
                  .join(", ")}. Attachments cannot be restored after a reload.`,
          });
}
var t5 = a(805086),
    t3 = a(408018),
    t6 = a(931664),
    t7 = a(971389),
    t8 = a(55294),
    t4 = a(762230),
    t9 = a(392054),
    ae = a(545152),
    at = a(972995),
    aa = a(71393),
    as = a(952604);
function an(e) {
    let t = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
    return "" !== e ? e : t ? "(see message context)" : "";
}
function ar(e) {
    let t = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
    return [`<@${as.CH}>`, an(e.trim(), t)].filter((e) => "" !== e).join("\n\n");
}
function ai(e, t) {
    let a,
        { messageContext: s, contextMessages: n = [] } = e,
        r = (e.hasMessageContext ?? !1) || null != s;
    if (null == s) return { hasMessageContext: r, messageContext: s, contextMessages: n, messageReference: a };
    if (s.quoteTruncated) {
        if (null == t) throw Error("Could not load the referenced message. Your draft is still saved.");
        s = { ...s, quote: t.content, quoteTruncated: !1 };
    }
    return (
        null != t && (0, e3.p)(t)
            ? ((a = { type: t4.S.FORWARD, guild_id: s.guildId ?? void 0, channel_id: s.channelId, message_id: t.id }),
              (n = ["", ...n]))
            : (n = [...(0, te.dL)(s, (0, e8.a)()), ...n]),
        { hasMessageContext: r, messageContext: s, contextMessages: n, messageReference: a }
    );
}
var al = a(155536);
let ao = new WeakMap();
function ad(e) {
    let { name: t, instructions: a, pullRequests: s, threads: n, limit: r = 2e3, threadNames: i, links: l = [] } = e,
        o = (function (e, t, a, s, n) {
            let r = [];
            for (let [i, l] of ("" !== e.trim() &&
                r.push([
                    "**Instructions**",
                    ...e
                        .trim()
                        .split("\n")
                        .map((e) => `> ${e}`),
                ]),
            t.length > 0 &&
                r.push([
                    "**Pull requests**",
                    ...t.map((e) => {
                        let { owner: t, repo: a, number: s, title: n, state: r, branch: i } = e;
                        return [`- ${t}/${a} #${s}`, n, r, null != i && "" !== i ? `\`${i}\`` : null]
                            .filter((e) => null != e && "" !== e)
                            .join(" \xb7 ");
                    }),
                ]),
            a.length > 0 &&
                r.push([
                    "**Recent threads**",
                    ...a.map((e) => {
                        let { id: t, name: a } = e;
                        return `- ${s?.get(t) ?? (0, V.lJ)(a).displayName}`;
                    }),
                ]),
            [
                ["page", "Pages"],
                ["other", "Other links"],
            ])) {
                let e = n.filter((e) => ("other" === i ? "page" !== e.kind && "task" !== e.kind : e.kind === i));
                e.length > 0 &&
                    r.push([
                        `**${l}**`,
                        ...e.map((e) => {
                            let t = e.page?.title ?? e.task?.title ?? e.title;
                            return null == t ? `- ${e.url}` : `- ${t.replace(/\s+/g, " ")} \xb7 ${e.url}`;
                        }),
                    ]);
            }
            return r;
        })(
            a,
            s.filter((e) => ["open", "draft", "merged"].includes(e.state)),
            n,
            i,
            l,
        );
    if (0 === o.length) return [];
    let d = Math.max(100, Math.floor(r));
    return (function (e, t, a) {
        let s = [],
            n = t,
            r = e.flatMap((e) => ["", ...e]);
        for (let e = 0; e < r.length; e++) {
            let t = r[e];
            if (
                (n.length + 1 + t.length > a && s.length < 2 && (s.push(n), (n = "")),
                2 === s.length && n.length + t.length + 32 > a)
            ) {
                let t = r.slice(e).filter((e) => "" !== e && !e.startsWith("**")).length;
                n += `${"" === n ? "" : "\n"}\u{2026}and ${Math.max(1, t)} more`;
                break;
            }
            for (; t.length > a - n.length - ("" !== n);) {
                let i = a - n.length - ("" !== n);
                if (
                    (i > 0 && /[\uD800-\uDBFF]/.test(t[i - 1]) && i--,
                    (n += `${"" === n ? "" : "\n"}${t.slice(0, i)}`),
                    (t = t.slice(i)),
                    s.push(n),
                    (n = ""),
                    2 === s.length && t.length > a - 32)
                ) {
                    ((n = `\u{2026}and ${Math.max(1, r.slice(e).filter((e) => "" !== e && !e.startsWith("**")).length)} more`),
                        (t = ""));
                    break;
                }
            }
            if (("" !== t && (n += `${"" === n ? "" : "\n"}${t}`), 2 === s.length && n.startsWith("\u2026and "))) break;
        }
        return ("" !== n && s.push(n), s);
    })(
        o,
        `**Project context: ${t.replace(/\s+/g, " ").slice(0, 100)}**
-# Attached automatically from the Cap sidebar`,
        d,
    );
}
let au = { summary: "No context yet", empty: !0 },
    ac = [],
    ah = {
        privateThreads: [],
        publicContextMessages: [],
        ready: !1,
        project: void 0,
        include: !0,
        pullRequests: [],
        contextMessages: [],
        ...au,
    };
function ap(e, t) {
    return e.length === t.length && e.every((e, a) => e === t[a]);
}
class am {
    parts;
    snapshot = ah;
    summaryParts;
    summary = au;
    names = new Map();
    update(e) {
        let {
            project: t,
            instructions: a,
            include: s,
            pullRequests: n,
            threads: r,
            limit: i,
            links: l = ac,
            threadNames: o,
            privateContext: d,
        } = e;
        ap(this.snapshot.pullRequests, n) && (n = this.snapshot.pullRequests);
        let u = [...r].sort((e, t) => (t.lastActivityAt ?? t.lastSeenAt) - (e.lastActivityAt ?? e.lastSeenAt)),
            c = [
                t?.id,
                t?.name,
                a,
                s,
                i,
                n,
                l,
                d,
                ...u.flatMap((e) => {
                    let { id: t, name: a } = e;
                    return [t, a];
                }),
            ];
        if (null != this.parts && ap(this.parts, c)) return this.snapshot;
        (this.prepareSummary(null != t, "" !== a.trim(), n, u.length, l.length),
            (this.parts = c),
            (this.snapshot = ah));
        let h = [];
        if (s && null != t) {
            let e = o ?? this.prepareThreadNames(u);
            h = ad({ name: t.name, instructions: a, pullRequests: n, threads: u, limit: i, threadNames: e, links: l });
        }
        let p = h;
        return (
            s &&
                null != t &&
                null != d &&
                d.privateThreads.length > 0 &&
                (p = ad({
                    name: t.name,
                    instructions: a,
                    pullRequests: d.publicSelection.pullRequests,
                    threads: d.publicSelection.threads,
                    links: d.publicSelection.links,
                    threadNames: d.publicSelection.threadNames,
                    limit: i,
                })),
            (this.snapshot = {
                ready: !0,
                project: t,
                include: s,
                pullRequests: n,
                contextMessages: h,
                publicContextMessages: p,
                privateThreads: s ? (d?.privateThreads ?? []) : [],
                ...this.summary,
            }),
            this.snapshot
        );
    }
    prepareSummary(e, t, a, s, n) {
        let r = [e, t, a, s, n];
        (null != this.summaryParts && ap(this.summaryParts, r)) ||
            ((this.summary = e
                ? (function (e, t, a) {
                      let s = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
                          n = !e && 0 === t.length && 0 === a && 0 === s;
                      if (n) return au;
                      let r = 0,
                          i = 0;
                      for (let e of t) "open" === e.state || "draft" === e.state ? r++ : "merged" === e.state && i++;
                      let l = [];
                      return (
                          r > 0 && l.push(`${r} open ${1 === r ? "PR" : "PRs"}`),
                          i > 0 && l.push(`${i} merged`),
                          a > 0 && l.push(`${a} ${1 === a ? "thread" : "threads"}`),
                          e && l.push("Instructions"),
                          s > 0 && l.push(`${s} ${1 === s ? "link" : "links"}`),
                          {
                              summary: l.length > 0 ? l.join(" \xb7 ") : `${t.length} ${1 === t.length ? "PR" : "PRs"}`,
                              empty: n,
                          }
                      );
                  })(t, a, s, n)
                : au),
            (this.summaryParts = r));
    }
    prepareThreadNames(e) {
        let t = new Map();
        for (let a of e) {
            let e = this.names.get(a.id);
            (e?.source !== a.name &&
                ((e = { source: a.name, display: (0, V.lJ)(a.name).displayName }), this.names.set(a.id, e)),
                t.set(a.id, e.display));
        }
        for (let e of this.names.keys()) t.has(e) || this.names.delete(e);
        return t;
    }
}
let ag = { ...ah, forumName: "Cap conversation" };
function af() {
    let e = I.default.getCurrentUser()?.id;
    return e === y.default.getId() ? e : void 0;
}
let ax = new (class {
    views = new Map();
    listeners = new Map();
    projects = new Map();
    accountId;
    allowed = !1;
    limit = 2e3;
    subscribe(e, t) {
        let a = this.listeners.get(e);
        return (
            null == a && ((a = new Set()), this.listeners.set(e, a)),
            a.add(t),
            () => {
                (a.delete(t), 0 === a.size && this.listeners.delete(e));
            }
        );
    }
    get(e) {
        if (null == this.accountId || af() !== this.accountId || !(0, M.L)()) return ag;
        let t = this.views.get(e);
        return null == t || t.accountId !== this.accountId ? ag : t.snapshot;
    }
    open(e) {
        let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : af();
        (this.views.set(e, { accountId: t, forumName: ag.forumName, input: void 0, context: ah, snapshot: ag }),
            1 === this.views.size &&
                (b.A.addChangeListener(this.onLocalChange),
                I.default.addChangeListener(this.onAccountChange),
                y.default.addChangeListener(this.onAccountChange)),
            this.prepare(() => this.refreshAccount()));
        let a = !1;
        return () => {
            a ||
                ((a = !0),
                this.views.delete(e),
                0 === this.views.size &&
                    (b.A.removeChangeListener(this.onLocalChange),
                    I.default.removeChangeListener(this.onAccountChange),
                    y.default.removeChangeListener(this.onAccountChange)),
                this.trimProjects());
        };
    }
    setInput(e, t, a, s) {
        let n = this.views.get(e);
        null != n &&
            (null == s || s === n.accountId) &&
            this.prepare(() => {
                let s,
                    r = this.refreshAccount();
                if (n.accountId !== this.accountId) return;
                let i =
                        n.input?.text === a
                            ? n.forumName
                            : "" === (s = a.trim())
                              ? "Cap conversation"
                              : s.replace(/\s+/g, " ").slice(0, 100),
                    l = n.input?.projectId === t && !r;
                ((n.forumName = i), (n.input = { projectId: t, text: a }));
                let o = l ? n.context : this.prepareProject(t);
                (this.updateView(e, n, o), this.trimProjects());
            });
    }
    emit(e) {
        for (let t of this.listeners.get(e) ?? []) (0, L.N_)("Cap composer listener", t)();
    }
    prepare(e) {
        (0, L.N_)("Cap composer", e, () => {
            for (let [e, t] of this.views) ((t.context = ah), (t.snapshot = ag), this.emit(e));
        })();
    }
    refreshAccount() {
        let e = af(),
            t = null != e && (0, M.L)(),
            a = (0, e8.a)(),
            s = e !== this.accountId || t !== this.allowed || a !== this.limit;
        if (e !== this.accountId || t !== this.allowed)
            for (let [e, t] of (this.projects.clear(), this.views)) ((t.context = ah), (t.snapshot = ag), this.emit(e));
        return ((this.accountId = e), (this.allowed = t), (this.limit = a), s);
    }
    onAccountChange = () => {
        this.prepare(() => {
            this.refreshAccount() && this.refreshViews();
        });
    };
    onLocalChange = () => {
        this.prepare(() => {
            (this.refreshAccount(), this.refreshViews());
        });
    };
    refreshViews() {
        let e = new Map();
        for (let [t, a] of this.views) {
            if (null == a.input || a.accountId !== this.accountId) continue;
            let s = a.input.projectId,
                n = e.get(s);
            (null == n && ((n = this.allowed ? this.prepareProject(s) : ah), e.set(s, n)), this.updateView(t, a, n));
        }
    }
    updateView(e, t, a) {
        (t.snapshot.forumName !== t.forumName || t.context !== a) &&
            ((t.context = a), (t.snapshot = { ...a, forumName: t.forumName }), this.emit(e));
    }
    prepareProject(e) {
        if (!this.allowed) return ah;
        let t = this.projects.get(e);
        (null == t && (t = new am()), this.projects.delete(e), this.projects.set(e, t));
        let a = b.A.getProjectDefaults(e),
            s = null == e ? void 0 : b.A.getProject(e),
            n = b.A.getProjectContextSelection(e),
            r = (0, L.N_)("Cap composer project", () => {
                let e;
                return t.update({
                    project: s,
                    instructions: a.context,
                    include: !1 !== a.includeAutoContext,
                    pullRequests: n.pullRequests,
                    threads: n.threads,
                    links: n.links,
                    threadNames: n.threadNames,
                    privateContext:
                        (null == (e = ao.get(n)) &&
                            ((e = (function (e) {
                                let t = e.groups
                                    .filter((e) => !1 !== e.thread.private && e.included > 0)
                                    .map((e) => ({
                                        thread: { ...e.thread, name: e.title },
                                        count: e.included,
                                        unverified: null == e.thread.private,
                                    }));
                                if (0 === t.length) return { privateThreads: t, publicSelection: e };
                                let a = e.source.groups.filter((e) => !1 === e.thread.private);
                                return {
                                    privateThreads: t,
                                    publicSelection: (0, al.bm)(
                                        {
                                            ...e.source,
                                            groups: a,
                                            items: new Map(a.flatMap((e) => e.items.map((e) => [e.key, e]))),
                                        },
                                        e.choices,
                                    ),
                                };
                            })(n)),
                            ao.set(n, e)),
                        e),
                    limit: this.limit,
                });
            })();
        return !1 === r ? ah : r;
    }
    trimProjects() {
        let e = new Set([...this.views.values()].map((e) => e.input?.projectId)),
            t = [...this.projects.keys()].filter((t) => !e.has(t)).length;
        for (let a of this.projects.keys()) {
            if (t <= 8) break;
            !e.has(a) && (this.projects.delete(a), t--);
        }
    }
})();
var av = a(732276),
    ab = a(631576),
    aj = a(243194);
function ay(e, t) {
    return (
        e.text === t.text &&
        e.channelId === t.channelId &&
        e.projectId === t.projectId &&
        (0, eJ.isEqual)(e.messageContext, t.messageContext)
    );
}
var aI = a(404938),
    aA = a(194261),
    aC = a(150934),
    aw = a(192308),
    a_ = a(299569);
function aT(e) {
    let { sources: t, onDecision: a, ...r } = e,
        [l, d] = n.useState(!1),
        u = t.some((e) => e.unverified),
        c = 1 === t.length ? "conversation" : "conversations";
    function h(e) {
        (a(e), r.onClose());
    }
    return (0, s.jsx)(aI.a, {
        ...r,
        title: "Send private context to a public conversation?",
        actions: [
            { text: "Keep editing", variant: "secondary", onClick: r.onClose },
            {
                text: "Send all publicly",
                variant: "critical-primary",
                disabled: !l,
                onClick: () => {
                    l && h("share");
                },
            },
        ],
        children: (0, s.jsxs)(i.B, {
            gap: 16,
            children: [
                (0, s.jsxs)(o.E, {
                    variant: "body-md/normal",
                    children: [
                        "Your request includes titles or links from ",
                        t.length,
                        " ",
                        u ? "private or unverified" : "private",
                        " ",
                        c,
                        ". Sending them here makes that context visible to people who can access the public thread.",
                    ],
                }),
                (0, s.jsx)("div", {
                    className: a_.T,
                    children: (0, s.jsx)(i.B, {
                        gap: 12,
                        children: t.map((e) => {
                            let { thread: t, count: a, unverified: n } = e;
                            return (0, s.jsxs)(
                                i.B,
                                {
                                    direction: "horizontal",
                                    gap: 8,
                                    children: [
                                        (0, s.jsx)(aA.LockIcon, {
                                            size: "sm",
                                            color: "var(--icon-muted)",
                                            "aria-hidden": !0,
                                        }),
                                        (0, s.jsxs)(i.B, {
                                            gap: 4,
                                            children: [
                                                (0, s.jsx)(o.E, { variant: "body-sm/semibold", children: t.name }),
                                                (0, s.jsxs)(o.E, {
                                                    variant: "body-xs/normal",
                                                    color: "text-muted",
                                                    children: [
                                                        n ? "Visibility not verified \xb7 " : "",
                                                        "Selected titles and links \xb7 ",
                                                        a,
                                                        " items",
                                                    ],
                                                }),
                                            ],
                                        }),
                                    ],
                                },
                                t.id,
                            );
                        }),
                    }),
                }),
                (0, s.jsx)(em.$, {
                    text: "Start privately instead",
                    icon: aA.LockIcon,
                    fullWidth: !0,
                    onClick: () => h("private"),
                }),
                (0, s.jsx)(em.$, {
                    text: "Send without private-source context",
                    variant: "secondary",
                    fullWidth: !0,
                    onClick: () => h("public-only"),
                }),
                (0, s.jsx)(aC.S, {
                    label: "I want to share this selected private-source context in the public conversation.",
                    checked: l,
                    onChange: d,
                }),
            ],
        }),
    });
}
function aN(e) {
    return (0, M.L)() && null != (0, as.l3)() && I.default.getCurrentUser()?.id === e;
}
async function aE(e, t, a) {
    let s = {
        userId: e.userId,
        threadId: t,
        parentId: e.channel.id,
        guildId: e.channel.guild_id,
        projectName: e.projectName,
        messages: e.contextMessages,
        messageReference: e.messageReference,
        forwardedMessageContext: null != e.messageReference ? (e.messageContext ?? void 0) : void 0,
    };
    if ((null == a ? await tl(s) : await tl(s, a), null != e0.getDelivery(t)))
        throw Error("Your prompt was sent. Conversation context is waiting; retry to finish sending it.");
}
var aL = a(458914),
    aR = a(382287),
    aM = a(48325);
let aS = new Set();
class ak extends Error {
    constructor() {
        super("Cap hasn't opened a thread yet. Your draft is saved.");
    }
}
async function aP(e, t, a) {
    let { userId: s, onWaitingForThread: n, openWarningPopout: r, prompt: i } = e,
        { uploads: l, stickers: o } = e.submission,
        d = `${s}:${t.nonce}`;
    if (aS.has(d)) throw Error("This prompt is already sending. Your draft is saved.");
    aS.add(d);
    try {
        let d;
        n?.(!0);
        try {
            d = a ?? (await tn(t));
        } finally {
            n?.(!1);
        }
        if (null == d) throw new ak();
        if (!aN(s)) return !1;
        let { valid: u } = await (0, e9.i)({
            openWarningPopout: r,
            type: e5.oU.NORMAL,
            content: i,
            channel: d,
            hasAttachments: (l?.length ?? 0) > 0,
            hasStickers: (o?.length ?? 0) > 0,
        });
        if (!u || !aN(s)) return !1;
        return await (async function (e, t, a) {
            let { prompt: s, tts: n } = e,
                { uploads: r, stickers: i, isGif: l, gifMetadata: o } = e.submission,
                d = r?.map((e) => {
                    let t = new aM.bK(e.item, a.id, e.reactNativeFileIndex, e.allowOptimization);
                    return (
                        (t.filename = e.filename),
                        (t.spoiler = e.spoiler),
                        (t.description = e.description),
                        (t.clip = e.clip),
                        t
                    );
                }),
                u = e6.Ay.parse(a, s);
            u.tts = u.tts || n;
            let c = await e2.A.sendMessage(a.id, u, !1, {
                ...e2.A.getSendMessageOptions({ content: s, channelId: a.id, uploads: d, stickers: i, isGif: l }),
                location: tt.Hx.CHAT_INPUT,
                gifMetadata: o,
                nonce: t.nonce,
                eagerDispatch: !((d?.length ?? 0) > 0) && void 0,
                attachmentsToUpload: d,
                onAttachmentUploadError: (e, t, s) =>
                    (0, aL.k)({ file: e, code: t, reason: s, guildId: a.guild_id, analyticsLocations: [] }),
            });
            if (c?.ok !== !0 || c.body?.id == null) throw Error("Could not send your prompt. Your draft is saved.");
            return (await aE(e, a.id, a), U.default.castChannelIdAsMessageId(a.id));
        })(e, t, d);
    } finally {
        aS.delete(d);
    }
}
var aD = a(155718),
    aU = a(264322),
    aO = a(210978),
    aG = a(931480),
    aV = a(152007);
a(938796);
var aW = a(794215);
class aB extends Error {
    constructor() {
        super("The private conversation is not ready yet. Your draft is saved. Retry to keep waiting.");
    }
}
class aH {
    state;
    promise;
    resolve;
    reject;
    timeout;
    finished = !1;
    botUserId;
    pending;
    constructor(e, t, a) {
        ((this.state = e),
            (this.pending = t),
            (this.botUserId = a),
            (this.promise = new Promise((e, t) => {
                ((this.resolve = e), (this.reject = t));
            })),
            (this.timeout = setTimeout(() => this.fail(new aB()), 3e4)),
            A.h.subscribe("MESSAGE_CREATE", this.messageCreated),
            A.h.subscribe("MESSAGE_UPDATE", this.messageUpdated),
            N.A.addChangeListener(this.checkThread),
            aV.A.addChangeListener(this.checkThread),
            I.default.addChangeListener(this.checkThread),
            this.checkCachedReplies(),
            this.checkThread());
    }
    isFinished() {
        return this.finished;
    }
    created = (e) => {
        A.h.wait(() => {
            this.finished || (this.remember({ ...this.pending, interactionId: e }), this.checkCachedReplies());
        });
    };
    fail = (() => {
        var e = this;
        return function (t) {
            let a = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            e.finished || (e.dispose(), a && e.state.onPrivateThreadPrompt?.(void 0), e.reject(t));
        };
    })();
    remember(e) {
        ((this.pending = e), this.state.onPrivateThreadPrompt?.(e));
    }
    dispose() {
        ((this.finished = !0),
            clearTimeout(this.timeout),
            A.h.unsubscribe("MESSAGE_CREATE", this.messageCreated),
            A.h.unsubscribe("MESSAGE_UPDATE", this.messageUpdated),
            N.A.removeChangeListener(this.checkThread),
            aV.A.removeChangeListener(this.checkThread),
            I.default.removeChangeListener(this.checkThread));
    }
    checkCachedReplies() {
        for (let e of [
            ...e4.A.getMessages(this.pending.parentId).toArray(),
            ...aG.A.getMessages(this.pending.parentId),
        ]) {
            if (this.finished || null != this.pending.threadId) break;
            this.observeReply(e);
        }
    }
    observeReply(e) {
        if (this.finished || !this.hasAccess()) return;
        let t = (function (e, t, a, s) {
            if (e.channel_id !== t.parentId || e.author?.id !== a) return;
            let n = e.interactionMetadata ?? e.interaction_metadata ?? e.interaction;
            if (
                (e.nonce !== t.nonce && (null == t.interactionId || n?.id !== t.interactionId)) ||
                (n?.user != null && n.user.id !== s)
            )
                return;
            let r = e.content?.trim();
            if (null == r || "" === r || ((e.flags ?? 0) & q.pr7.LOADING) != 0) return;
            let i = r.match(/https?:\/\/[^\s<>]+/g) ?? [],
                l = new Set();
            for (let e of i) {
                let a = (0, aW.c)(e);
                a?.guildId === t.guildId && null == a.messageId && l.add(a.channelId);
            }
            return 1 !== l.size ? { error: `${r.slice(0, 400)} Your draft is saved.` } : { threadId: [...l][0] };
        })(e, this.pending, this.botUserId, this.state.userId);
        t?.error != null
            ? this.fail(Error(t.error), !0)
            : t?.threadId != null && (this.remember({ ...this.pending, threadId: t.threadId }), this.checkThread());
    }
    messageCreated = (e) => {
        let { message: t, optimistic: a } = e;
        a || t.channel_id !== this.pending.parentId || A.h.wait(() => this.observeReply(t));
    };
    messageUpdated = (e) => {
        let { message: t } = e;
        if (t.channel_id !== this.pending.parentId || null == t.id) return;
        let a = t.id;
        A.h.wait(() => {
            let e =
                e4.A.getMessage(this.pending.parentId, a) ??
                aG.A.getMessages(this.pending.parentId).find((e) => e.id === a);
            null != e && this.observeReply(e);
        });
    };
    hasAccess() {
        return (
            (!!aN(this.state.userId) && (0, as.l3)()?.botUserId === this.botUserId) ||
            (this.fail(Error("The Cap account or configuration changed. Your draft is saved.")), !1)
        );
    }
    checkThread = () => {
        if (this.finished || !this.hasAccess() || null == this.pending.threadId) return;
        let e = N.A.getChannel(this.pending.threadId);
        null == e ||
            (e.type !== q.rbe.PRIVATE_THREAD ||
            e.guild_id !== this.pending.guildId ||
            e.parent_id !== this.pending.parentId ||
            e.ownerId !== this.botUserId
                ? this.fail(
                      Error("Cap did not return a private conversation in the selected channel. Your draft is saved."),
                  )
                : aV.A.hasJoined(e.id) && (this.dispose(), this.resolve(e)));
    };
}
let a$ = new Set();
function aq(e, t, a) {
    let { commands: s } = aU.Ay.query(
        { type: "channel", channel: e },
        { commandTypes: [aD.kc.CHAT], text: t, builtIns: aO.n.DENY },
        { allowFetch: !1, scoreMethod: aO.M.COMMAND_ONLY },
    );
    return s.find(
        (e) =>
            e.untranslatedName === t &&
            e.type === aD.kc.CHAT &&
            e.inputType === t9.y$.BOT &&
            (e.section.botId === a || e.section.application?.bot?.id === a),
    );
}
function aF(e) {
    let { state: t, children: a } = e,
        { warning: n, setWarning: r } = t.submission,
        { warningRef: i } = t.input;
    return (0, s.jsx)(ec.Y, {
        targetElementRef: i,
        position: "top",
        shouldShow: null != n,
        onRequestClose: () => {
            (n?.onCancel(), r(null));
        },
        renderPopout: (e) => {
            let { closePopout: t } = e;
            return null == n
                ? null
                : (0, s.jsx)(tm.A, {
                      ...n,
                      onClose: () => {
                          (r(null), t());
                      },
                  });
        },
        children: () => (0, s.jsx)("div", { ref: i, inert: t.busy, "aria-busy": t.busy, children: a }),
    });
}
function aK(e) {
    let { state: t, pending: a } = e,
        { busy: n, hasContent: r, sendMode: i, onSendModeChange: l, privateCommand: o } = t,
        { waitingForThread: d, sending: u } = t.submission;
    return (0, s.jsxs)(s.Fragment, {
        children: [
            (0, s.jsx)(t5.A, { mode: i, onChange: l, command: o, disabled: n }),
            (0, s.jsx)(tY, {
                mode: i,
                command: o,
                label: d ? "Waiting for Cap\u2026" : u ? "Sending\u2026" : a ? "Waiting for Cap\u2026" : tf.vD[i],
                busy: n,
                disabled: n || !r,
                onChange: l,
                onSubmit: () => t.input.editorRef.current?.submit(),
            }),
        ],
    });
}
function az(e) {
    let t = (function (e) {
            let { channel: t, userId: a, projectId: r, pending: i, onSent: l, onSendingChange: o } = e,
                d = (0, th.A)((e) => (e.messageContextUserId === a ? e.messageContext : (0, tQ.LJ)().messageContext)),
                [u, h] = n.useState(() => {
                    let e = (0, tQ.LJ)();
                    return null == e.richValue ? (0, t3.ur)(e.text) : { textValue: e.text, richValue: e.richValue };
                }),
                { presentation: p, onTextInput: m } = (function (e, t, a) {
                    let [s] = n.useState(() => Symbol("Cap composer")),
                        r = n.useCallback((e) => ax.subscribe(s, e), [s]),
                        i = n.useCallback(() => ax.get(s), [s]),
                        l = n.useSyncExternalStore(r, i);
                    return (
                        n.useLayoutEffect(() => ax.open(s, e), [s, e]),
                        n.useLayoutEffect(() => {
                            ax.setInput(s, t, a, e);
                        }, [s, e, t, a]),
                        {
                            presentation: l,
                            onTextInput: n.useCallback(
                                (a) => {
                                    ax.setInput(s, t, a, e);
                                },
                                [s, e, t],
                            ),
                        }
                    );
                })(a, r, u.textValue),
                g = (0, t7.w0)({
                    parentChannel: t,
                    name: p.forumName,
                    appliedTags: n.useMemo(() => new Set(), []),
                    upload: t8.Se,
                }),
                f = (0, c.bG)(
                    [b.A],
                    () => (null == r ? b.A.getSendMode(t.id) : (b.A.getProject(r)?.sendMode ?? b.A.getSendMode())),
                    [t.id, r],
                ),
                [x, j] = n.useState(null),
                y = x?.channelId === t.id && x.projectId === r ? x.mode : f;
            function C(e) {
                return j({ channelId: t.id, projectId: r, mode: e });
            }
            let w = (0, c.bG)([b.A], () => b.A.getConfig()?.commands?.privateThread),
                _ = (function (e, t) {
                    let [a, s] = n.useState(!0),
                        r = n.useRef(null),
                        i = n.useRef(null),
                        l = n.useCallback((e) => {
                            let t = null != e && r.current !== e;
                            ((r.current = e), t && e.focus());
                        }, []),
                        o = (0, e8.A)(),
                        d = "first" !== t ? o : o - ar("").length - 2;
                    return {
                        focused: a,
                        setFocused: s,
                        editorRef: r,
                        warningRef: i,
                        setEditorRef: l,
                        maxLength: d,
                        uploadCount: (0, c.bG)([tZ.A], () => tZ.A.getUploadCount(e.id, tk.C.ChannelMessage), [e.id]),
                        stickerCount: (0, c.bG)(
                            [t6.A],
                            () => t6.A.getStickerPreview(e.id, tk.C.ChannelMessage)?.length ?? 0,
                            [e.id],
                        ),
                    };
                })(t, y),
                T = p.contextMessages,
                N = "" !== u.textValue.trim() || _.uploadCount > 0 || _.stickerCount > 0 || null != d,
                E = (function (e) {
                    let {
                            channel: t,
                            userId: a,
                            projectId: r,
                            projectName: i,
                            contextMessages: l,
                            contextReady: o,
                            messageContext: d,
                            pending: u,
                            sendMode: c,
                            privateContext: h,
                            onModeChange: p,
                            createForumPost: m,
                            onClear: g,
                            onSent: f,
                            onSendingChange: x,
                        } = e,
                        [b, j] = n.useState(!1),
                        [y, C] = n.useState(!1),
                        [w, _] = n.useState(
                            () =>
                                (0, tQ.LJ)().threadPrompt?.parentId === t.id ||
                                (0, tQ.LJ)().privateThreadPrompt?.parentId === t.id,
                        ),
                        [T, N] = n.useState(null),
                        [E, L] = n.useState(null),
                        R = n.useRef(void 0),
                        S = n.useRef(!0),
                        k = n.useRef(!1);
                    return (
                        n.useEffect(
                            () => (
                                (S.current = !0),
                                () => {
                                    ((S.current = !1), (0, tQ.NR)());
                                }
                            ),
                            [],
                        ),
                        {
                            sending: b,
                            waitingForThread: y,
                            followupError: w,
                            setFollowupError: _,
                            error: T,
                            setError: N,
                            warning: E,
                            setWarning: L,
                            setSendModeOverride: function (e) {
                                R.current = e;
                            },
                            onSubmit: async (e) => {
                                var n;
                                if (k.current || u) return { shouldClear: !1, shouldRefocus: !1 };
                                ((k.current = !0), j(!0), x(!0), N(null), _(!1));
                                let b = (0, tQ.LJ)();
                                try {
                                    if (!o) throw Error("Could not prepare conversation context. Your draft is saved.");
                                    let u = R.current ?? c,
                                        x = l;
                                    if ("private" !== u && h.privateThreads.length > 0) {
                                        let e = await ((n = h.privateThreads),
                                        new Promise((e) => {
                                            (0, aw.qf)((t) => (0, s.jsx)(aT, { ...t, sources: n, onDecision: e }), {
                                                onCloseCallback: () => e(null),
                                            });
                                        }));
                                        if (null == e) return { shouldClear: !1, shouldRefocus: !0 };
                                        "private" === e
                                            ? ((u = "private"), p("private"))
                                            : "public-only" === e && (x = h.publicContextMessages);
                                    }
                                    let j = await (async function (e) {
                                        let { channel: t, userId: a, threadPrompt: s, sendMode: n = "first" } = e;
                                        if (!aN(a)) return !1;
                                        if ("private" !== n && (null != e.privateThreadPrompt || s?.private === !0))
                                            throw Error(
                                                "A private conversation is pending. Retry privately or clear this draft before changing how it starts.",
                                            );
                                        if (
                                            s?.parentId === t.id &&
                                            s.guildId === t.guild_id &&
                                            null != e0.getDelivery(s.threadId)
                                        ) {
                                            if ((await ti(s.threadId), null != e0.getDelivery(s.threadId)))
                                                throw Error(
                                                    "Your prompt was sent. Conversation context is waiting; retry to finish sending it.",
                                                );
                                            return U.default.castChannelIdAsMessageId(s.threadId);
                                        }
                                        let r = (function (e) {
                                                let { messageContext: t, userId: a } = e,
                                                    s =
                                                        t?.messageId == null
                                                            ? void 0
                                                            : e4.A.getMessage(t.channelId, t.messageId);
                                                return t?.quoteTruncated && null == s && null != t.messageId
                                                    ? e2.A.fetchMessage({
                                                          channelId: t.channelId,
                                                          messageId: t.messageId,
                                                      }).then((t) => {
                                                          if (null == t)
                                                              throw Error(
                                                                  "Could not load the referenced message. Your draft is still saved.",
                                                              );
                                                          return I.default.getCurrentUser()?.id === a && ai(e, t);
                                                      })
                                                    : ai(e, s);
                                            })(e),
                                            i = r instanceof Promise ? await r : r;
                                        if (!1 === i) return !1;
                                        let l = (function (e, t) {
                                                let { submission: a, sendMode: s = "first" } = e,
                                                    { uploads: n, stickers: r, command: i } = a,
                                                    l = a.value.trim();
                                                if (!t && "" === l && (n?.length ?? 0) === 0 && (r?.length ?? 0) === 0)
                                                    return !1;
                                                if (null == i) return { value: l, tts: !1 };
                                                if (i.inputType !== t9.y$.BUILT_IN_TEXT && "first" !== s)
                                                    throw Error(
                                                        "Use a text prompt when opening a thread. Send application commands in channel mode.",
                                                    );
                                                return (
                                                    i.inputType !== t9.y$.BUILT_IN_INTEGRATION &&
                                                    (async function (e, t) {
                                                        let { channel: a, submission: s } = e,
                                                            { commandOptionValues: n } = s,
                                                            r = s.value.trim(),
                                                            { isAuthorized: i } = await (0, at.q)({
                                                                applicationId: t.applicationId,
                                                                channel: a,
                                                                commandIntegrationTypes: t.integration_types,
                                                            });
                                                        if (!i) return !1;
                                                        let l = await (0, ae.A)({
                                                            command: t,
                                                            optionValues: n ?? {},
                                                            context: { guild: aa.A.getGuild(a.guild_id), channel: a },
                                                        });
                                                        return t.inputType !== t9.y$.BUILT_IN_TEXT
                                                            ? null
                                                            : {
                                                                  value: (r =
                                                                      l?.content != null && "" !== l.content
                                                                          ? l.content
                                                                          : r),
                                                                  tts: l?.tts === !0,
                                                              };
                                                    })(e, i)
                                                );
                                            })(e, i.hasMessageContext),
                                            o = l instanceof Promise ? await l : l;
                                        if (!1 === o || null == o) return o;
                                        let d = "first" !== n,
                                            u = {
                                                ...e,
                                                projectName: e.projectName ?? "",
                                                ...i,
                                                ...o,
                                                inThread: d,
                                                prompt: an(o.value, i.hasMessageContext),
                                                content: ar(d ? "" : o.value, !d && i.hasMessageContext),
                                            },
                                            { valid: c } = await (0, e9.i)({
                                                openWarningPopout: u.openWarningPopout,
                                                type: e5.oU.NORMAL,
                                                content: d ? u.prompt : u.content,
                                                channel: t,
                                                hasAttachments: (u.submission.uploads?.length ?? 0) > 0,
                                                hasStickers: (u.submission.stickers?.length ?? 0) > 0,
                                            });
                                        if (
                                            !c ||
                                            !aN(a) ||
                                            !(function (e) {
                                                let { channel: t } = e,
                                                    { uploads: a } = e.submission;
                                                if (null != a && a.length > 0) {
                                                    let e = (0, aR.LJ)(a);
                                                    if ((0, aR.fJ)({ files: e, guildId: t.guild_id }))
                                                        return ((0, tD.V)(t, e), !1);
                                                }
                                                return !0;
                                            })(u)
                                        )
                                            return !1;
                                        if ("private" === n)
                                            return (async function (e) {
                                                let t = `${e.userId}:${e.channel.id}`;
                                                if (a$.has(t))
                                                    throw Error(
                                                        "A private conversation is already opening. Your draft is saved.",
                                                    );
                                                a$.add(t);
                                                try {
                                                    return await (async function (e) {
                                                        let { channel: t, userId: a } = e,
                                                            s = (0, as.l3)(),
                                                            n = s?.commands?.privateThread;
                                                        if (null == n || null == s)
                                                            throw Error(
                                                                "Private conversations require an updated Cap configuration. Your draft is saved.",
                                                            );
                                                        if (t.type !== q.rbe.GUILD_TEXT || null == t.guild_id)
                                                            throw Error(
                                                                "Choose a Cap-enabled server text channel for a private conversation. Your draft is saved.",
                                                            );
                                                        let r = e.privateThreadPrompt,
                                                            i =
                                                                r?.parentId === t.id && r.guildId === t.guild_id
                                                                    ? r
                                                                    : {
                                                                          parentId: t.id,
                                                                          guildId: t.guild_id,
                                                                          nonce: (0, e7.m)(),
                                                                      },
                                                            l =
                                                                r === i
                                                                    ? void 0
                                                                    : await (async function (e, t, a) {
                                                                          let s = aq(e, t, a);
                                                                          if (
                                                                              (null == s &&
                                                                                  (await Promise.all([
                                                                                      (0, aU.Zn)({
                                                                                          type: "guild",
                                                                                          guildId: e.guild_id,
                                                                                      }),
                                                                                      (0, aU.Zn)({ type: "user" }),
                                                                                  ]),
                                                                                  (s = aq(e, t, a))),
                                                                              null == s)
                                                                          )
                                                                              throw Error(
                                                                                  `Cap's /${t} command is not available in this channel. Your draft is saved.`,
                                                                              );
                                                                          return s;
                                                                      })(t, n, s.botUserId);
                                                        if (!aN(a)) return !1;
                                                        e.onPrivateThreadPrompt?.(i);
                                                        let o = new aH(e, i, s.botUserId);
                                                        (e.onWaitingForThread?.(!0),
                                                            null == l ||
                                                                o.isFinished() ||
                                                                (async function (e, t, a, s) {
                                                                    let n = { started: !1 };
                                                                    try {
                                                                        (await (0, ae.A)({
                                                                            command: e,
                                                                            optionValues: {},
                                                                            context: {
                                                                                channel: t,
                                                                                guild: aa.A.getGuild(t.guild_id),
                                                                            },
                                                                            commandOrigin: t9.iw.CONTEXT_MENU,
                                                                            interactionLifecycleOptionsFactory: () => (
                                                                                (n.started = !0),
                                                                                {
                                                                                    nonce: a.nonce,
                                                                                    onCreate: s.created,
                                                                                    onFailure: (e, t) => {
                                                                                        A.h.wait(() =>
                                                                                            s.fail(
                                                                                                Error(
                                                                                                    `${t ?? "Could not open the private conversation."} Your draft is saved.`,
                                                                                                ),
                                                                                                !0,
                                                                                            ),
                                                                                        );
                                                                                    },
                                                                                }
                                                                            ),
                                                                        }),
                                                                            n.started ||
                                                                                s.fail(
                                                                                    Error(
                                                                                        "The private command did not start. Your draft is saved.",
                                                                                    ),
                                                                                    !0,
                                                                                ));
                                                                    } catch {
                                                                        s.fail(
                                                                            Error(
                                                                                "Could not run the private command. Your draft is saved. Retry to check its result.",
                                                                            ),
                                                                        );
                                                                    }
                                                                })(l, t, i, o));
                                                        try {
                                                            let s = await o.promise;
                                                            if (!aN(a)) return !1;
                                                            let n = {
                                                                threadId: s.id,
                                                                parentId: t.id,
                                                                guildId: t.guild_id,
                                                                nonce: i.nonce,
                                                                private: !0,
                                                            };
                                                            return (e.onThreadPrompt?.(n), await aP(e, n, s));
                                                        } finally {
                                                            e.onWaitingForThread?.(!1);
                                                        }
                                                    })(e);
                                                } finally {
                                                    a$.delete(t);
                                                }
                                            })(u);
                                        if (d && s?.parentId === t.id && s.guildId === t.guild_id) return aP(u, s);
                                        let h = e6.Ay.parse(t, u.content);
                                        return ((h.tts = !d && (h.tts || u.tts)), t.isForumChannel())
                                            ? (async function (e, t) {
                                                  let {
                                                          channel: a,
                                                          createForumPost: s,
                                                          inThread: n,
                                                          onThreadPrompt: r,
                                                          contextMessages: i,
                                                      } = e,
                                                      { uploads: l, stickers: o } = e.submission;
                                                  if (null == s) throw Error("Forum post creation is unavailable.");
                                                  let d = await s(t.content, n ? void 0 : o, n ? void 0 : l);
                                                  if (n) {
                                                      let t = {
                                                          threadId: d.id,
                                                          parentId: a.id,
                                                          guildId: a.guild_id,
                                                          nonce: (0, e7.m)(),
                                                      };
                                                      return (r?.(t), aP(e, t, d));
                                                  }
                                                  return (
                                                      i.length > 0 &&
                                                          r?.({
                                                              threadId: d.id,
                                                              parentId: a.id,
                                                              guildId: a.guild_id,
                                                              nonce: (0, e7.m)(),
                                                          }),
                                                      await aE(e, d.id, d),
                                                      U.default.castChannelIdAsMessageId(d.id)
                                                  );
                                              })(u, h)
                                            : (async function (e, t) {
                                                  let {
                                                          channel: a,
                                                          content: s,
                                                          inThread: n,
                                                          onThreadPrompt: r,
                                                          contextMessages: i,
                                                      } = e,
                                                      {
                                                          uploads: l,
                                                          stickers: o,
                                                          command: d,
                                                          isGif: u,
                                                          gifMetadata: c,
                                                      } = e.submission,
                                                      h = await e2.A.sendMessage(a.id, t, !1, {
                                                          ...e2.A.getSendMessageOptions({
                                                              content: s,
                                                              channelId: a.id,
                                                              uploads: n ? void 0 : l,
                                                              stickers: n ? void 0 : o,
                                                              command: d,
                                                              isGif: u,
                                                          }),
                                                          location: tt.Hx.CHAT_INPUT,
                                                          gifMetadata: c,
                                                          eagerDispatch:
                                                              (!!n || null == l || !(l.length > 0)) && void 0,
                                                          attachmentsToUpload: n ? void 0 : l,
                                                          onAttachmentUploadError: (e, t, s) => {
                                                              (0, aL.k)({
                                                                  file: e,
                                                                  code: t,
                                                                  reason: s,
                                                                  guildId: a.guild_id,
                                                                  analyticsLocations: [],
                                                              });
                                                          },
                                                      });
                                                  if (h?.ok !== !0 || h.body?.id == null)
                                                      throw Error("Could not send your message. Please try again.");
                                                  if (n) {
                                                      let t = {
                                                          threadId: U.default.castMessageIdAsChannelId(h.body.id),
                                                          parentId: a.id,
                                                          guildId: a.guild_id,
                                                          nonce: (0, e7.m)(),
                                                      };
                                                      return (r?.(t), aP(e, t));
                                                  }
                                                  return (
                                                      i.length > 0 &&
                                                          r?.({
                                                              threadId: U.default.castMessageIdAsChannelId(h.body.id),
                                                              parentId: a.id,
                                                              guildId: a.guild_id,
                                                              nonce: (0, e7.m)(),
                                                          }),
                                                      await aE(e, U.default.castMessageIdAsChannelId(h.body.id)),
                                                      h.body.id
                                                  );
                                              })(u, h);
                                    })({
                                        channel: t,
                                        userId: a,
                                        projectName: i,
                                        contextMessages: x,
                                        messageContext: d,
                                        submission: e,
                                        openWarningPopout: L,
                                        createForumPost: m,
                                        sendMode: u,
                                        privateThreadPrompt: (0, tQ.LJ)().privateThreadPrompt,
                                        onPrivateThreadPrompt: (e) => {
                                            I.default.getCurrentUser()?.id === a &&
                                                ay((0, tQ.LJ)(), b) &&
                                                ((0, tQ.KH)({ privateThreadPrompt: e }), (0, tQ.NR)());
                                        },
                                        threadPrompt: (0, tQ.LJ)().threadPrompt,
                                        onThreadPrompt: (e) => {
                                            I.default.getCurrentUser()?.id === a &&
                                                ay((0, tQ.LJ)(), b) &&
                                                ((0, tQ.KH)({ threadPrompt: e }), (0, tQ.NR)());
                                        },
                                        onWaitingForThread: (e) => {
                                            S.current && C(e);
                                        },
                                    });
                                    if (!(0, M.L)() || I.default.getCurrentUser()?.id !== a || !1 === j)
                                        return { shouldClear: !1, shouldRefocus: !1 };
                                    return {
                                        shouldClear: (function (e) {
                                            let {
                                                messageId: t,
                                                channelId: a,
                                                projectId: s,
                                                submitted: n,
                                                submission: r,
                                                isMounted: i,
                                                onClear: l,
                                                onSent: o,
                                            } = e;
                                            null != t &&
                                                ((0, v.c4)(U.default.castMessageIdAsChannelId(t), s), (0, v.Hm)(a));
                                            let d = (0, tQ.LJ)();
                                            return ay(d, n) &&
                                                (0, eJ.isEqual)(d.richValue, n.richValue) &&
                                                (0, eJ.isEqual)(
                                                    tZ.A.getUploads(a, tk.C.ChannelMessage).map((e) => {
                                                        let { id: t } = e;
                                                        return t;
                                                    }),
                                                    (r.uploads ?? []).map((e) => {
                                                        let { id: t } = e;
                                                        return t;
                                                    }),
                                                )
                                                ? ((0, aj.CN)(),
                                                  av.A.clearAll(a, tk.C.ChannelMessage),
                                                  (0, ab.x5)(a, tk.C.ChannelMessage),
                                                  (0, tQ.KH)({ ...tQ.PX, channelId: a }),
                                                  (0, tQ.NR)(),
                                                  th.A.setState({ messageContext: null, projectId: null }),
                                                  i()
                                                      ? l()
                                                      : th.A.setState((e) => {
                                                            let { requestId: t } = e;
                                                            return { requestId: t + 1 };
                                                        }),
                                                  i() && null != t && o(t),
                                                  !0)
                                                : (null != t &&
                                                      d.threadPrompt?.threadId ===
                                                          U.default.castMessageIdAsChannelId(t) &&
                                                      ((0, tQ.KH)({
                                                          threadPrompt: void 0,
                                                          privateThreadPrompt: void 0,
                                                      }),
                                                      (0, tQ.NR)(),
                                                      i() ||
                                                          th.A.setState((e) => {
                                                              let { requestId: t } = e;
                                                              return { requestId: t + 1 };
                                                          })),
                                                  !1);
                                        })({
                                            messageId: j,
                                            channelId: t.id,
                                            projectId: r,
                                            submitted: b,
                                            submission: e,
                                            isMounted: () => S.current,
                                            onClear: g,
                                            onSent: f,
                                        }),
                                        shouldRefocus: !1,
                                    };
                                } catch (e) {
                                    if (S.current) {
                                        let a =
                                            (0, tQ.LJ)().threadPrompt?.parentId === t.id ||
                                            (0, tQ.LJ)().privateThreadPrompt?.parentId === t.id;
                                        (_(a),
                                            N(
                                                a
                                                    ? null
                                                    : e instanceof Error
                                                      ? e.message
                                                      : "Could not send your message. Please try again.",
                                            ));
                                    }
                                    return { shouldClear: !1, shouldRefocus: !0 };
                                } finally {
                                    ((k.current = !1), (R.current = void 0), S.current && (j(!1), x(!1)));
                                }
                            },
                        }
                    );
                })({
                    channel: t,
                    userId: a,
                    projectId: r,
                    pending: i,
                    sendMode: y,
                    privateContext: p,
                    onModeChange: C,
                    createForumPost: g,
                    projectName: p.project?.name ?? (null != d ? "Message context" : void 0),
                    contextMessages: T,
                    contextReady: p.ready,
                    messageContext: d,
                    onClear: () => {
                        (m(""), h((0, t3.N3)()), j(null));
                    },
                    onSent: l,
                    onSendingChange: o,
                }),
                L = E.sending || i;
            return {
                privateRetry: "private" === y || (0, tQ.LJ)().privateThreadPrompt?.parentId === t.id,
                messageContext: d,
                value: u,
                projectContext: p,
                projectMessages: T,
                input: _,
                submission: E,
                busy: L,
                hasContent: N,
                onChange: function (e, t, a) {
                    ("" === t.trim() && null == d && 0 === _.uploadCount && 0 === _.stickerCount
                        ? ((0, tQ.KH)({ text: t, richValue: a, threadPrompt: void 0, privateThreadPrompt: void 0 }),
                          E.setFollowupError(!1))
                        : (0, tQ.KH)({ text: t, richValue: a }),
                        m(t),
                        h({ textValue: t, richValue: a }),
                        E.setError(null));
                },
                sendMode: y,
                onSendModeChange: C,
                privateCommand: w,
            };
        })(e),
        { channel: a, projectId: r, toolbar: i, pending: l } = e,
        { busy: d, messageContext: u, projectContext: h } = t;
    return (0, s.jsx)(tp.di, {
        children: (0, s.jsxs)(tg.Ah, {
            children: [
                (0, s.jsx)(tJ, {
                    waiting: t.submission.waitingForThread,
                    retry: t.submission.followupError,
                    privateRetry: t.privateRetry,
                    busy: d,
                    onRetry: () => {
                        (t.submission.setSendModeOverride(t.privateRetry ? "private" : "thread"),
                            t.input.editorRef.current?.submit());
                    },
                    onFallback: () => {
                        (t.submission.setSendModeOverride("first"), t.input.editorRef.current?.submit());
                    },
                }),
                !d && (0, s.jsx)(tG, { channel: a }),
                (0, s.jsxs)(aF, {
                    state: t,
                    children: [
                        (0, s.jsx)(t1, { channelId: a.id }),
                        (0, s.jsx)(tM, {
                            messageContext: u,
                            onRemoveContext: () => {
                                ((0, tQ.KH)({ messageContext: null }), th.A.setState({ messageContext: null }));
                            },
                            projectContext: { projectId: r, presentation: h, disabled: d },
                            toolbar: i,
                            sendButton: (0, s.jsx)(aK, { state: t, pending: l }),
                            children: (0, s.jsx)(tF, { channel: a, state: t }),
                        }),
                    ],
                }),
                (0, s.jsx)(o.E, {
                    variant: "body-xs/normal",
                    color: "text-muted",
                    children: (0, tf.s4)(t.privateCommand).find((e) => {
                        let { value: a } = e;
                        return a === t.sendMode;
                    })?.desc,
                }),
                (0, s.jsx)(tp.lr, {}),
            ],
        }),
    });
}
var aY = a(431527),
    aX = a(791422);
function aJ() {
    let e = n.useRef(null),
        t = (0, th.A)((e) => e.pendingPrefill),
        a = (0, c.bG)([I.default], () => I.default.getCurrentUser()?.id),
        r = t?.draft.projectId,
        l = (0, c.bG)([b.A], () => (null == r ? null : b.A.getProject(r)), [r]),
        d = (0, tQ.LJ)().channelId,
        u = (0, c.bG)(
            [b.A, tZ.A],
            () =>
                (b.A.getHomeDraft()?.attachments?.length ?? 0) > 0 ||
                (null != d && tZ.A.getUploads(d, tk.C.ChannelMessage).length > 0),
            [d],
        );
    return (n.useEffect(() => {
        t?.userId === a && e.current?.scrollIntoView({ block: "start" });
    }, [t, a]),
    null == t || t.userId !== a)
        ? null
        : (0, s.jsx)("section", {
              ref: e,
              className: aX.l,
              "aria-label": "Incoming conversation context",
              onKeyDown: (e) => {
                  "Escape" === e.key && (e.stopPropagation(), e.preventDefault(), (0, aj.CN)());
              },
              children: (0, s.jsxs)(i.B, {
                  gap: 8,
                  children: [
                      (0, s.jsx)(tX.w, {
                          type: "info",
                          role: "status",
                          message: "You have a draft. Replace it with this?",
                      }),
                      null != t.draft.messageContext && (0, s.jsx)(tI, { context: t.draft.messageContext }),
                      null == l
                          ? (0, s.jsx)(o.E, {
                                variant: "body-sm/normal",
                                color: "text-muted",
                                children: "New chat without a project",
                            })
                          : (0, s.jsx)(aY.C, {
                                label: "Incoming project",
                                size: "sm",
                                items: [{ id: l.id, label: l.name }],
                            }),
                      u &&
                          (0, s.jsx)(o.E, {
                              variant: "body-xs/normal",
                              color: "text-muted",
                              children: "Replace removes your draft\u2019s attachments.",
                          }),
                      (0, s.jsxs)(i.B, {
                          direction: "horizontal",
                          gap: 8,
                          children: [
                              (0, s.jsx)(em.$, { text: "Replace", size: "sm", onClick: aj.ES }),
                              (0, s.jsx)(em.$, { text: "Keep mine", size: "sm", variant: "secondary", onClick: aj.CN }),
                          ],
                      }),
                  ],
              }),
          });
}
function aQ(e) {
    let { userId: t } = e,
        {
            projectId: a,
            channel: r,
            pending: i,
            setPending: l,
            setSending: d,
            busy: u,
            defaults: h,
            channels: p,
            changeProject: m,
            changeChannel: g,
        } = (function (e) {
            let t,
                a,
                [s, r] = n.useState(() => (0, tQ.LJ)().projectId),
                [i, l] = n.useState(
                    () =>
                        (0, tQ.LJ)().channelId ??
                        b.A.getProjectDefaults(s).channelId ??
                        b.A.getLastUsedChannelId() ??
                        b.A.getChannels()[0]?.channelId ??
                        "",
                ),
                [o, d] = n.useState(null),
                [u, h] = n.useState(!1),
                p = u || null != o,
                m = (0, c.bG)([b.A], () => b.A.getProjectDefaults(s), [s]),
                g = (0, c.bG)([b.A], () => b.A.getLastUsedChannelId()),
                f = (0, eX.sK)(),
                j = (0, eX.gs)(f, i, g);
            return (
                n.useEffect(() => {
                    (0, tQ.KH)({ projectId: s, channelId: j?.id ?? i });
                }, [s, j?.id, i]),
                (t = o?.threadId),
                (a = (0, c.bG)([N.A], () => N.A.getChannel(t), [t])),
                n.useEffect(() => {
                    if (null == o || !(0, M.L)() || I.default.getCurrentUser()?.id !== e) return;
                    if (null != a && (0, $.r)(a)) return void (0, x.pX)(q.BVt.CHANNEL("@cap", a.id));
                    let t = setTimeout(
                        () => {
                            (d(null),
                                (0, M.L)() &&
                                    I.default.getCurrentUser()?.id === e &&
                                    (0, x.pX)(
                                        q.BVt.CHANNEL(
                                            o.guildId,
                                            o.parentId,
                                            U.default.castChannelIdAsMessageId(o.threadId),
                                        ),
                                    ));
                        },
                        Math.max(0, o.deadline - Date.now()),
                    );
                    return () => clearTimeout(t);
                }, [o, a, e, d]),
                {
                    projectId: s,
                    channel: j,
                    pending: o,
                    setPending: d,
                    setSending: h,
                    busy: p,
                    defaults: m,
                    channels: f,
                    changeProject: function (e) {
                        (r(e),
                            th.A.setState({ projectId: e }),
                            (0, tQ.KH)({ projectId: e, channelId: b.A.getProjectDefaults(e).channelId }),
                            l(
                                b.A.getProjectDefaults(e).channelId ??
                                    b.A.getLastUsedChannelId() ??
                                    b.A.getChannels()[0]?.channelId ??
                                    "",
                            ));
                    },
                    changeChannel: function (e) {
                        (l(e),
                            (0, tQ.KH)({ channelId: e }),
                            (0, v.Hm)(e),
                            null != s && (0, v.AJ)(s, { ...m, channelId: e }));
                    },
                }
            );
        })(t);
    return null == r
        ? (0, s.jsxs)("div", {
              className: tL.DA,
              "data-cap-tour-target": "composer-empty",
              children: [
                  (0, s.jsx)(o.E, {
                      variant: "body-sm/normal",
                      color: "text-muted",
                      children: "Add a Cap channel to start a conversation.",
                  }),
                  (0, s.jsx)(em.$, { text: "Add channel\u2026", variant: "secondary", onClick: () => (0, eY.A)(g) }),
              ],
          })
        : (0, s.jsxs)("div", {
              "data-cap-tour-target": "composer-empty",
              children: [
                  (0, s.jsx)(aJ, {}),
                  (0, s.jsxs)("div", {
                      className: tL.DA,
                      children: [
                          (0, s.jsx)(
                              az,
                              {
                                  channel: r,
                                  userId: t,
                                  context: h.context,
                                  projectId: a,
                                  pending: null != i,
                                  onSendingChange: d,
                                  onSent: (e) => {
                                      l({
                                          threadId: U.default.castMessageIdAsChannelId(e),
                                          parentId: r.id,
                                          guildId: r.guild_id,
                                          deadline: Date.now() + 3e4,
                                      });
                                  },
                                  toolbar: (0, s.jsxs)("div", {
                                      className: tL.N2,
                                      children: [
                                          (0, s.jsx)("div", {
                                              className: tL.KC,
                                              children: (0, s.jsx)(tc, { value: a, onChange: m, disabled: u }),
                                          }),
                                          (0, s.jsx)("div", {
                                              className: tL.Qy,
                                              children: (0, s.jsx)(eX.Ay, {
                                                  channels: p,
                                                  channel: r,
                                                  onChange: g,
                                                  disabled: u,
                                              }),
                                          }),
                                      ],
                                  }),
                              },
                              r.id,
                          ),
                          (0, s.jsx)(to, { userId: t }),
                          null != i &&
                              (0, s.jsx)(o.E, {
                                  className: tL.h5,
                                  role: "status",
                                  variant: "body-sm/normal",
                                  color: "text-muted",
                                  children:
                                      "Waiting for Cap to start the conversation\u2026 We\u2019ll open the channel if it takes more than 30 seconds.",
                              }),
                      ],
                  }),
              ],
          });
}
function aZ(e) {
    let t = (0, u.A)(),
        a = (0, th.A)((e) => e.requestId),
        n = (0, c.bG)([I.default], () => I.default.getCurrentUser()?.id);
    return t && null != n ? (0, s.jsx)(aQ, { userId: n }, `${n}:${a}`) : null;
}
function a0() {
    let e = (0, d.Ay)();
    return (0, u.A)()
        ? "board" === e
            ? (0, s.jsx)(eE, {})
            : "history" === e
              ? (0, s.jsx)(eq, {})
              : (0, s.jsx)(a1, {})
        : null;
}
function a1() {
    let e = (function () {
        let { viewId: e, ownerId: t } = et(),
            a = (0, c.bG)([ee], () => ee.getHome(e), [e]);
        return (
            n.useLayoutEffect(() => {
                ee.requestHome(e);
            }, [e, t]),
            a
        );
    })();
    return (0, s.jsx)("main", {
        className: eK.p$,
        "data-cap-tour-target": "home",
        children: (0, s.jsx)("div", {
            className: eK.Qs,
            children: (0, s.jsxs)(i.B, {
                fullWidth: !1,
                gap: 32,
                children: [
                    (0, s.jsxs)(i.B, {
                        fullWidth: !1,
                        gap: 12,
                        children: [
                            (0, s.jsx)(l.D, {
                                variant: "heading-xxl/semibold",
                                children: "What can Cap help you build?",
                            }),
                            (0, s.jsx)(o.E, {
                                variant: "body-md/normal",
                                color: "text-muted",
                                children: "Start a conversation, follow up on a task, or pick up where you left off.",
                            }),
                        ],
                    }),
                    (0, s.jsx)(aZ, { expanded: !0 }),
                    (0, s.jsxs)(i.B, {
                        fullWidth: !1,
                        gap: 12,
                        children: [
                            (0, s.jsx)(l.D, { variant: "heading-lg/semibold", children: "Recent conversations" }),
                            0 === e.length
                                ? (0, s.jsx)(o.E, {
                                      variant: "body-md/normal",
                                      color: "text-muted",
                                      children:
                                          "Your Cap conversations appear here. Find remembered conversations in the sidebar\u2019s Archived section.",
                                  })
                                : (0, s.jsx)("ul", {
                                      className: eK.Dx,
                                      "aria-label": "Recent Cap conversations",
                                      children: e.map((e) => (0, s.jsx)(ez, { ...e }, e.channel.id)),
                                  }),
                        ],
                    }),
                    (0, s.jsx)(o.E, {
                        variant: "body-sm/normal",
                        color: "text-muted",
                        children:
                            "Tip: give Cap a goal and any relevant links. Use projects to organize conversations, and right-click a thread to move it.",
                    }),
                ],
            }),
        }),
    });
}
function a2() {
    return (0, s.jsx)(r.default, { children: (0, s.jsx)(a0, {}) });
}
a(886707);
