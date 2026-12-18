let n, s, i, l, r;
a.d(t, {
    EJ: () => eo,
    uD: () => Q,
    ol: () => eg,
    o: () => ep,
    pb: () => eA,
    js: () => $,
    aq: () => en,
    nL: () => eh,
    qW: () => ec,
    rZ: () => er,
    kz: () => ef,
    fr: () => eC,
    VV: () => eE,
    Lr: () => el,
    ao: () => ei,
});
var d = a(435558),
    u = a(73153),
    h = a(47167),
    c = a(152007),
    o = a(734057),
    p = a(994500),
    A = a(287809),
    g = a(661191),
    E = a(952604),
    _ = a(857529),
    T = a(610708),
    f = a(396055),
    C = a(385703),
    S = a(485389),
    R = a(92414),
    y = a(690535),
    m = a(170418),
    P = a(542674),
    v = a(282418);
let I = {};
class M {
    threads = new Map();
    update(e, t) {
        var a;
        let n,
            s = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now(),
            i = this.threads.get(e),
            l =
                i?.input.name === t.name
                    ? i.rawTitle
                    : ((a = t.name),
                      {
                          named: (n = (0, P.lJ)(a)),
                          emoji: (0, P.ts)(a),
                          iconKey: null == n.statusEmoji ? void 0 : (0, v.vy)(n.statusEmoji),
                      }),
            r = null == l.iconKey ? void 0 : t.statusIcons?.[l.iconKey],
            d = r?.state === "answered" ? r.result : void 0,
            u = (i?.iconMapping?.state === "answered" ? i.iconMapping.result : void 0) === d,
            h =
                i?.input.details?.links === t.details?.links &&
                i?.input.details?.linkMetadata === t.details?.linkMetadata,
            c = i?.input.observation === t.observation;
        if (
            null != i &&
            i.input.name === t.name &&
            u &&
            h &&
            c &&
            i.input.manual === t.manual &&
            i.input.titleChangedAt === t.titleChangedAt &&
            i.input.lastActivityAt === t.lastActivityAt &&
            i.input.capUserId === t.capUserId &&
            i.input.typing === t.typing &&
            (null == i.result.nextThreshold || i.result.nextThreshold > s)
        )
            return i;
        let o = i?.rawTitle === l && u ? i.title : l;
        o === l &&
            null != d &&
            null != d.status &&
            (o = { ...l, named: { ...l.named, status: d.status, statusEmoji: void 0, statusEmojiId: void 0 } });
        let p = null != i && i.title === o && h && c ? i.basis : (0, y.Vj)(o.emoji, t.observation ?? I, t.details),
            A = (0, y.lx)({ titleStatus: o.named.status, basis: p, ...t, observation: t.observation ?? I, now: s });
        A.titleDerived && d?.status === null && (A = { ...A, statusTooltip: d.meaning });
        let g = { input: t, title: o, rawTitle: l, iconMapping: r, basis: p, result: A };
        return (this.threads.set(e, g), g);
    }
    delete(e) {
        this.threads.delete(e);
    }
    clear() {
        this.threads.clear();
    }
}
var O = a(916630);
a(321073);
var D = a(217366),
    L = a(741961);
function N(e) {
    return "" !== E.CH && L.A.isTyping(e, E.CH);
}
class U {
    inputs = new Map();
    observe(e) {
        let t = D.Ay.hasUnread(e),
            a = D.Ay.ackMessageId(e),
            n = N(e),
            s = this.inputs.get(e);
        if (s?.unread === t && s.ackMessageId === a && s.typing === n) return s;
        let i = { unread: t, ackMessageId: a, typing: n };
        return (this.inputs.set(e, i), i);
    }
    getChangedTypingThreads() {
        let e = [];
        for (let [t, a] of this.inputs) N(t) !== a.typing && e.push(t);
        return e;
    }
    getChangedReadThreads() {
        let e = [];
        for (let [t, a] of this.inputs)
            (D.Ay.hasUnread(t) !== a.unread || D.Ay.ackMessageId(t) !== a.ackMessageId) && e.push(t);
        return e;
    }
    delete(e) {
        this.inputs.delete(e);
    }
    clear() {
        this.inputs.clear();
    }
}
var k = a(543465);
function w(e) {
    let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : D.Ay.hasUnread(e.id),
        a = c.A.isMuted(e.id),
        n = a || k.Ay.isGuildOrCategoryOrChannelMuted(e.guild_id, e.parent_id ?? e.id);
    return { muted: a, aggregateMuted: n, unread: t && !a, attentionUnread: t && !n };
}
function b(e, t, a) {
    let {
        title: { named: n },
        result: s,
    } = t;
    return {
        ...n,
        title: n,
        titleName: e,
        status: s.status,
        statusDetail: s.statusDetail,
        statusTooltip: s.statusTooltip,
        statusMuted: s.statusMuted,
        manualStatus: s.manualStatus,
        hasActiveSchedule: a?.hasActiveSchedule ?? !1,
        inferredStatus: s.inferredStatus,
        statusEmoji: s.titleDerived ? n.statusEmoji : void 0,
        statusEmojiId: s.titleDerived ? n.statusEmojiId : void 0,
    };
}
var H = a(652215);
let q = new (class {
        titleObservations = new Map();
        signals = new Map();
        statusBases = new Map();
        preparedStatuses = new M();
        signalInputs = new U();
        thresholds = new Map();
        savedSignals = new Map();
        getTitleChangedAt(e) {
            let t,
                a = (0, h.m1)(e, A.default, p.A),
                n = this.titleObservations.get(e.id),
                s = C.A.getRememberedThread(e.id);
            return (
                null == n ? s?.name === a && (t = s.titleChangedAt) : (t = n.name === a ? n.changedAt : Date.now()),
                this.titleObservations.set(e.id, { name: a, changedAt: t }),
                t
            );
        }
        resolveStatus(e) {
            let {
                    channelId: t,
                    name: a,
                    details: n,
                    observation: s,
                    titleChangedAt: i,
                    lastActivityAt: l,
                    typing: r,
                } = e,
                d = C.A.getManualStatus(t),
                h = this.preparedStatuses.update(t, {
                    name: a,
                    titleChangedAt: i,
                    observation: s,
                    details: n,
                    manual: d,
                    capUserId: E.CH,
                    statusIcons: C.A.getStatusIconMappings(),
                    typing: r,
                    lastActivityAt: l,
                }),
                { basis: c, result: o } = h;
            if (
                (this.statusBases.set(t, c),
                null == o.nextThreshold ? this.thresholds.delete(t) : this.thresholds.set(t, o.nextThreshold),
                o.manualExpired && null != d)
            ) {
                let e = A.default.getCurrentUser()?.id;
                u.h.wait(() => {
                    A.default.getCurrentUser()?.id === e &&
                        C.A.getManualStatus(t) === d &&
                        u.h.dispatch({ type: "CAP_MANUAL_STATUS_SET", threadId: t, manual: null });
                });
            }
            return h;
        }
        rebuildThread(e) {
            let t = (0, h.m1)(e, A.default, p.A),
                a = this.signalInputs.observe(e.id),
                n = C.A.getThreadDetails(e.id),
                s = C.A.getThreadSummary(e.id),
                i = C.A.getPreparedThreadPullRequests(e.id),
                l = i?.signalLinks ?? m.E.links,
                r = C.A.getStatusObservation(e.id),
                u = this.resolveStatus({
                    channelId: e.id,
                    name: t,
                    details: n,
                    observation: r,
                    titleChangedAt: this.getTitleChangedAt(e),
                    lastActivityAt: g.default.extractTimestamp(e.lastMessageId ?? e.id),
                    typing: a.typing,
                }),
                { result: c } = u,
                { unread: o, muted: E, aggregateMuted: _, attentionUnread: T } = w(e, a.unread),
                f = { status: c.status, unread: o, lastCapMessageId: r?.capMessageId, ackMessageId: a.ackMessageId },
                S = {
                    ...b(t, u, n),
                    unread: o,
                    muted: E,
                    attentionUnread: T,
                    attentionMuted: _,
                    handoffRead: !c.manualStatus && (0, P.Zs)(f),
                    needsYou:
                        !e.isArchivedThread() &&
                        !_ &&
                        (c.manualStatus
                            ? [O.x.NEEDS_REVIEW, O.x.ERROR].includes(c.status)
                            : !(c.taskOverride && c.status === O.x.WORKING) &&
                              (0, P.Cl)({
                                  ...f,
                                  lastHandoffMessageId: s?.lastHandoffMessageId,
                                  lastReplyMessageId: s?.lastReplyMessageId,
                              })),
                    lastMessageSnippet: s?.lastCapSnippet ?? "",
                    links: l,
                    workingPullRequests: i?.working ?? m.E.pullRequests,
                    hasMergedPullRequest: i?.hasMergedPullRequest ?? !1,
                    pullRequests: i?.activeSignals ?? m.E.pullRequests,
                },
                R = this.signals.get(e.id);
            return (0, d.isEqual)(R, S) ? R : (this.signals.set(e.id, S), S);
        }
        prepareRememberedSignals(e) {
            let t = C.A.getThreadDetails(e),
                a = C.A.getRememberedThread(e),
                n = a?.name ?? "";
            if (null == t && null == a)
                return (
                    this.savedSignals.delete(e),
                    this.statusBases.delete(e),
                    this.thresholds.delete(e),
                    this.preparedStatuses.delete(e),
                    this.signalInputs.delete(e),
                    m.E
                );
            let s = this.signalInputs.observe(e),
                i = C.A.getPreparedThreadPullRequests(e),
                l = i?.signalLinks ?? m.E.links,
                r = this.resolveStatus({
                    channelId: e,
                    name: n,
                    details: t,
                    observation: C.A.getStatusObservation(e),
                    titleChangedAt: a?.titleChangedAt,
                    lastActivityAt: a?.lastActivityAt ?? a?.createdAt,
                    typing: s.typing,
                }),
                { result: u } = r,
                h = w({ id: e, guild_id: a?.guildId, parent_id: a?.parentId }, s.unread),
                c = C.A.getThreadSummary(e),
                o = {
                    status: u.status,
                    unread: h.unread,
                    ackMessageId: s.ackMessageId,
                    lastCapMessageId: C.A.getStatusObservation(e)?.capMessageId,
                },
                p = {
                    ...m.E,
                    ...b(n, r, t),
                    unread: o.unread,
                    muted: h.muted,
                    attentionUnread: h.attentionUnread,
                    attentionMuted: h.aggregateMuted,
                    handoffRead: !u.manualStatus && (0, P.Zs)(o),
                    needsYou:
                        a?.archivedAt == null &&
                        !h.aggregateMuted &&
                        (!0 === u.manualStatus
                            ? [O.x.NEEDS_REVIEW, O.x.ERROR].includes(u.status)
                            : !(u.taskOverride && u.status === O.x.WORKING) &&
                              (0, P.Cl)({
                                  ...o,
                                  lastHandoffMessageId: c?.lastHandoffMessageId,
                                  lastReplyMessageId: c?.lastReplyMessageId,
                              })),
                    lastMessageSnippet: c?.lastCapSnippet ?? "",
                    links: l,
                    workingPullRequests: i?.working ?? m.E.pullRequests,
                    hasMergedPullRequest: i?.hasMergedPullRequest ?? !1,
                    pullRequests: i?.activeSignals ?? m.E.pullRequests,
                },
                A = this.savedSignals.get(e);
            return (0, d.isEqual)(A?.signals, p)
                ? A.signals
                : (this.savedSignals.set(e, { details: t, remembered: a, signals: p }), p);
        }
    })(),
    {
        titleObservations: J,
        signals: V,
        statusBases: x,
        preparedStatuses: Y,
        signalInputs: j,
        thresholds: B,
        savedSignals: W,
    } = q,
    K = (0, y.Vj)("", {}),
    F = { needsYou: 0, unread: 0, running: 0 },
    Z = 0,
    z = new Set();
function G(e) {
    return (
        !z.has(e.id) &&
        (0, _.r)(e) &&
        (c.A.hasJoined(e.id) || (e.isArchivedThread() && null != C.A.getRememberedThread(e.id)))
    );
}
function Q(e) {
    (z.add(e), x.delete(e), Y.delete(e), j.delete(e), B.delete(e), J.delete(e), V.delete(e), W.delete(e));
}
function X(e) {
    if (!(0, S.L)() || z.has(e)) return;
    let t = o.A.getChannel(e);
    if (null == t ? null == C.A.getRememberedThread(e) : !(0, _.r)(t)) return;
    Q(e);
    let a = A.default.getCurrentUser()?.id,
        n = (0, E.l3)();
    u.h.wait(() => {
        A.default.getCurrentUser()?.id === a &&
            (0, S.L)() &&
            (0, E.l3)() === n &&
            z.has(e) &&
            !c.A.hasJoined(e) &&
            (0, f.J9)(e);
    });
}
function $(e) {
    return (c.A.hasJoined(e) ? z.delete(e) : X(e), es());
}
function ee() {
    return C.A.getChannels()
        .flatMap((e) => {
            let { channelId: t } = e;
            return o.A.getAllThreadsForParent(t);
        })
        .filter(G);
}
function et(e) {
    let t = (0, P.VX)(
        e
            .filter((e) => !e.isArchivedThread() && !C.A.isProjectMuted(C.A.getThreadProject(e.id)))
            .filter((e) => !V.get(e.id)?.attentionMuted)
            .map((e) => {
                let t = V.get(e.id);
                return { ...t, unread: t.attentionUnread ?? t.unread };
            }),
    );
    return !(0, d.isEqual)(F, t) && ((F = t), !0);
}
function ea(e) {
    if (0 === e.length) return !1;
    if (!(0, S.L)()) return en();
    let t = !1;
    for (let a of e)
        if (V.has(a)) {
            let e = o.A.getChannel(a);
            if (null == e || !G(e)) return en();
            let n = V.get(a);
            (ed(e), (t = V.get(a) !== n || t));
        } else {
            let e = W.get(a)?.signals;
            (eu(a), (t = W.get(a)?.signals !== e || t));
        }
    return (t && et(ee()), n?.schedule([...B.values()]), t);
}
function en() {
    if (!(0, S.L)()) {
        let e = V.size > 0 || F.needsYou > 0 || F.unread > 0 || F.running > 0;
        return (
            z.clear(),
            J.clear(),
            V.clear(),
            x.clear(),
            Y.clear(),
            j.clear(),
            B.clear(),
            n?.clear(),
            W.clear(),
            (F = { needsYou: 0, unread: 0, running: 0 }),
            e
        );
    }
    let e = A.default.getCurrentUser()?.id;
    e !== s &&
        (z.clear(), J.clear(), V.clear(), x.clear(), Y.clear(), j.clear(), B.clear(), n?.clear(), W.clear(), (s = e));
    let t = !1,
        a = ee();
    for (let e of a) {
        let a = V.get(e.id);
        (ed(e), (t = V.get(e.id) !== a || t));
    }
    let i = new Set(
        a.map((e) => {
            let { id: t } = e;
            return t;
        }),
    );
    for (let e of V.keys()) i.has(e) || (V.delete(e), Y.delete(e), j.delete(e), B.delete(e), x.delete(e), (t = !0));
    let l = new Set();
    for (let e of C.A.getTrackedThreadIds()) {
        if (i.has(e)) continue;
        l.add(e);
        let a = W.get(e)?.signals;
        (eu(e), (t = W.get(e)?.signals !== a || t));
    }
    for (let e of W.keys())
        l.has(e) || (W.delete(e), i.has(e) || (Y.delete(e), j.delete(e), x.delete(e), B.delete(e)), (t = !0));
    return ((t = et(a) || t), n?.schedule([...B.values()]), t);
}
function es() {
    if (!(0, S.L)()) return !1;
    for (let e of C.A.getTrackedThreadIds()) {
        let t = o.A.getChannel(e);
        null == t || t.isArchivedThread() || c.A.hasJoined(t.id) || X(t.id);
    }
    let e = ee().filter((e) => {
        let t = C.A.getRememberedThread(e.id);
        return (
            null == t ||
            t.name !== (0, h.m1)(e, A.default, p.A) ||
            t.private !== (e.type === H.rbe.PRIVATE_THREAD) ||
            t.parentId !== e.parent_id ||
            t.lastActivityAt !== g.default.extractTimestamp(e.lastMessageId ?? e.id) ||
            t.archivedAt !==
                (e.isArchivedThread() && e.threadMetadata?.archiveTimestamp != null
                    ? Date.parse(e.threadMetadata.archiveTimestamp)
                    : void 0)
        );
    });
    if (e.length > 0) {
        let t = A.default.getCurrentUser()?.id,
            a = e.map((e) => {
                var t;
                return {
                    id: e.id,
                    name: (0, h.m1)(e, A.default, p.A),
                    private: e.type === H.rbe.PRIVATE_THREAD,
                    guildId: e.guild_id,
                    parentId: e.parent_id,
                    createdAt: g.default.extractTimestamp(e.id),
                    lastSeenAt: Date.now(),
                    titleChangedAt: ((t = e), q.getTitleChangedAt(t)),
                    lastActivityAt: g.default.extractTimestamp(e.lastMessageId ?? e.id),
                    archivedAt:
                        e.isArchivedThread() && e.threadMetadata?.archiveTimestamp != null
                            ? Date.parse(e.threadMetadata.archiveTimestamp)
                            : void 0,
                };
            }),
            n = Z,
            s = (0, E.l3)();
        u.h.wait(() => {
            A.default.getCurrentUser()?.id === t &&
                (0, S.L)() &&
                (0, E.l3)() === s &&
                null != s &&
                Z === n &&
                (0, f.Rt)(
                    a.filter((e) => {
                        let { id: t } = e,
                            a = o.A.getChannel(t);
                        return null != a && G(a);
                    }),
                );
        });
    }
    return en();
}
function ei() {
    return (A.default.getCurrentUser()?.id !== s || i !== (0, S.L)()) && el();
}
function el() {
    i = (0, S.L)();
    let e = (0, E.l3)(),
        t = C.A.getChannels(),
        a = A.default.getCurrentUser()?.id,
        d = !1;
    return (
        (e !== l || t !== r || a !== s) &&
            ((e !== l || a !== s) &&
                (J.clear(),
                V.clear(),
                x.clear(),
                Y.clear(),
                j.clear(),
                B.clear(),
                n?.clear(),
                W.clear(),
                (F = { needsYou: 0, unread: 0, running: 0 })),
            (a === s && (0, S.L)()) || z.clear(),
            (s = a),
            (l = e),
            (r = t),
            Z++,
            (d = !0)),
        es() || d
    );
}
function er() {
    (V.clear(),
        W.clear(),
        x.clear(),
        Y.clear(),
        B.clear(),
        n?.clear(),
        (F = { needsYou: 0, unread: 0, running: 0 }),
        j.clear(),
        Z++,
        (s = void 0),
        (l = void 0),
        (r = void 0));
}
function ed(e) {
    return q.rebuildThread(e);
}
function eu(e) {
    return q.prepareRememberedSignals(e);
}
function eh() {
    return ea(j.getChangedReadThreads());
}
function ec() {
    return ea(j.getChangedTypingThreads());
}
function eo(e) {
    return (V.delete(e), W.delete(e), en());
}
function ep(e) {
    return x.get(e) ?? K;
}
function eA(e) {
    if (!(0, S.L)() || null == (0, E.l3)()) return m.E;
    let t = V.get(e);
    return null != t ? t : (W.get(e)?.signals ?? m.E);
}
function eg() {
    return F;
}
function eE(e) {
    n?.clear();
    let t = (n = new R.b(
        (0, T.N_)(
            "Cap signal clock",
            () => {
                if (!(0, S.L)() || null == (0, E.l3)()) return;
                let t = Date.now();
                ea(
                    [...B]
                        .filter((e) => {
                            let [, a] = e;
                            return a <= t;
                        })
                        .map((e) => {
                            let [t] = e;
                            return t;
                        }),
                ) && e();
            },
            er,
        ),
    ));
    return (
        t.schedule([...B.values()]),
        () => {
            (t.clear(), n === t && (n = void 0));
        }
    );
}
function e_() {
    return V.size > 0 || x.size > 0 || W.size > 0 || 0 !== F.needsYou || 0 !== F.unread || 0 !== F.running;
}
function eT() {
    (0 !== F.needsYou || 0 !== F.unread || 0 !== F.running) && (F = { needsYou: 0, unread: 0, running: 0 });
}
function ef() {
    let e = e_();
    return (
        J.clear(),
        V.clear(),
        x.clear(),
        Y.clear(),
        j.clear(),
        B.clear(),
        n?.clear(),
        W.clear(),
        eT(),
        (s = A.default.getCurrentUser()?.id),
        es(),
        e || e_()
    );
}
function eC() {
    let e = e_();
    return (
        (s = void 0),
        z.clear(),
        J.clear(),
        V.clear(),
        x.clear(),
        Y.clear(),
        j.clear(),
        B.clear(),
        n?.clear(),
        W.clear(),
        eT(),
        e
    );
}
