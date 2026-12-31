(n.d(t, {
    Bn: () => eO,
    Ay: () => eU,
    ensureConnection: () => eu,
    fu: () => eh,
    P6: () => eg,
    y5: () => eS,
    dv: () => ec,
    Wx: () => ep,
    r2: () => ef,
    Rw: () => ea,
    re: () => e_,
}),
    n(321073));
var r = n(158390),
    l = n(855986),
    s = n(73153),
    i = n(195880),
    a = n(287809),
    o = n(308081),
    d = n(179509),
    u = n(940874),
    c = n(120234),
    p = n(990779),
    _ = n(207438),
    h = n(772461),
    f = n(788493),
    E = n(821759),
    g = n(223347),
    T = n(560094),
    C = n(378749),
    S = n(392739),
    R = n(463660),
    m = n(260498),
    A = n(51906),
    O = n(233470),
    y = n(962998),
    N = n(991238),
    U = n(416473),
    w = n(525530),
    v = n(743082),
    b = n(385081),
    I = n(290798);
class D {
    sendPing;
    onDead;
    interval = null;
    expeditedTimeout = null;
    acked = !0;
    pongSeen = !1;
    constructor(e, t) {
        ((this.sendPing = e), (this.onDead = t));
    }
    start() {
        (this.stop(),
            (this.acked = !0),
            (this.pongSeen = !1),
            (this.interval = setInterval(() => this.beat(), 3e4)),
            this.beat());
    }
    stop() {
        (null != this.interval && clearInterval(this.interval), (this.interval = null), this.clearExpedited());
    }
    received() {
        ((this.acked = !0), this.clearExpedited());
    }
    pong() {
        ((this.pongSeen = !0), this.received());
    }
    expedite() {
        null != this.interval &&
            this.pongSeen &&
            ((this.acked = !1),
            this.sendPing(),
            this.clearExpedited(),
            (this.expeditedTimeout = setTimeout(() => {
                ((this.expeditedTimeout = null), this.acked || this.dead());
            }, 5e3)));
    }
    beat() {
        this.acked || !this.pongSeen
            ? ((this.acked = !1), this.sendPing())
            : null == this.expeditedTimeout && this.dead();
    }
    dead() {
        (this.stop(), this.onDead());
    }
    clearExpedited() {
        (null != this.expeditedTimeout && clearTimeout(this.expeditedTimeout), (this.expeditedTimeout = null));
    }
}
var P = n(736553),
    k = n(382541);
n(205816);
let J = {
    app_build_request: !0,
    app_profile_updated: !0,
    assistant_delta: !0,
    attachment: !0,
    awaiting_user: !0,
    build_error: !0,
    clarification: !0,
    collect_secrets: !0,
    collect_settings: !0,
    compaction: !0,
    cover_capture: !0,
    debug_compaction_declined: !0,
    debug_compaction_report: !0,
    discord_access_request: !0,
    deploying: !0,
    error: !0,
    force_compaction_result: !0,
    healthcheck_deferred: !0,
    healthcheck_failed: !0,
    ideas: !0,
    intake: !0,
    node: !0,
    patch_notes_draft: !0,
    plan_proposed: !0,
    preview_app_published: !0,
    preview_ready: !0,
    project_named: !0,
    publish_approval_required: !0,
    publish_cta: !0,
    publish_options: !0,
    publish_progress: !0,
    publish_result: !0,
    publish_schedule_proposal: !0,
    publish_status: !0,
    reply: !0,
    restart_sandbox_result: !0,
    reaction: !0,
    retry: !0,
    restore_proposal: !0,
    safety_recheck: !0,
    saving: !0,
    segment_settled: !0,
    server_change: !0,
    spend_limit: !0,
    terminal_error: !0,
    thinking: !0,
    thinking_lifecycle: !0,
    todos: !0,
    turn_result: !0,
    usage: !0,
};
var M = n(649121),
    H = n(975189),
    L = n(77729),
    G = n(209489),
    x = n(723702);
let j = !1;
(n(643210),
    n(315780),
    n(209695),
    n(944142),
    n(782068),
    n(557744),
    n(714917),
    n(111256),
    n(401549),
    n(722701),
    n(894443),
    n(442331),
    n(427123),
    n(677683));
let B = new Map(),
    q = new Map(),
    Y = new Set(),
    F = new Set();
function K(e, t) {
    (("closed" === t || "failed" === t) && I.A.endPreviewFocus(e),
        s.h.dispatch({ type: "CONJURE_CHAT_CONN_STATE", projectId: e, connState: t }));
}
function $(e) {
    return `optimistic:${e}`;
}
let W = new Map();
function V(e, t) {
    let { content: n, nonce: r, inReplyTo: l, attachments: i, startedAt: o } = t;
    (W.set(r, a.default.getCurrentUser()?.id),
        s.h.dispatch({
            type: "CONJURE_CHAT_MESSAGE_APPEND",
            projectId: e,
            content: n,
            id: $(r),
            userId: a.default.getCurrentUser()?.id,
            timestamp: new Date(o ?? Date.now()).toISOString(),
            inReplyTo: l,
            attachments: i,
        }));
}
function z(e, t, n) {
    let r = t.pendingSends;
    for (let l of ((t.pendingSends = []), r)) (l.appended || V(e, l), (0, u.Gu)(e, n));
}
let Q = {
        ...{
            active_users(e, t) {
                let { projectId: n } = t;
                s.h.dispatch({ type: "CONJURE_ACTIVE_USERS_SET", projectId: n, userIds: e.user_ids });
            },
        },
        ...o.m,
        ...u.NW,
        ..._.eI,
        ...h.x9,
        ...f.U,
        ...E.jn,
        ...g.p,
        ...R.VY,
        ...T.G,
        ...y.qy,
        ...N.Wh,
        ...U.Rd,
        ...w.ow,
        ...v.WO,
    },
    X = {
        ...{
            app_build_request(e, t) {
                let { projectId: n } = t;
                null != e.app_build_request &&
                    s.h.dispatch({
                        type: "CONJURE_CHAT_TURN_PATCH",
                        projectId: n,
                        turnId: e.turn_id,
                        patch: { appBuildRequest: e.app_build_request },
                    });
            },
        },
        ...u.Un,
        ..._.d5,
        ...R.uk,
        ...{
            project_named(e, t) {
                let { projectId: n } = t,
                    r = m.Ay.getProject(n);
                (null != r &&
                    null != e.name &&
                    s.h.dispatch({ type: "CONJURE_PROJECT_UPDATE_SUCCESS", project: { ...r, name: e.name } }),
                    (0, A.yO)((0, O._b)(n)));
            },
            app_profile_updated(e, t) {
                let { projectId: n } = t;
                ((0, A.yO)((0, O._b)(n)), (0, A.yO)((0, O.U1)(n, void 0, (0, O.gg)())));
            },
        },
        ...y.rS,
        ...{
            spend_limit(e, t) {
                let { projectId: n } = t;
                s.h.dispatch({
                    type: "CONJURE_SPEND_LIMIT_SET",
                    projectId: n,
                    spendLimit:
                        "ok" === e.state ? null : { state: e.state, spentUsd: e.spent_usd, limitUsd: e.limit_usd },
                });
            },
        },
    },
    Z = new Set([
        "hello",
        "preview_bot_ready",
        "history",
        "capture_preview",
        "control_preview",
        "control_claim",
        "control_abort",
        "capture_claim",
        "preview_operation",
        "request_upstream_ticket",
        "host_approvals",
        "active_users",
        "preview_activities",
    ]),
    ee = new Set(["smart_context", "context_switch", "preview_add_bot_prompt"]);
function et(e, t, n) {
    (n !== t.runningTurnId && I.A.endPreviewFocus(e),
        (t.runningTurnId = n),
        s.h.dispatch({ type: "CONJURE_CHAT_RUNNING_TURN_SET", projectId: e, turnId: n }));
}
function en(e, t) {
    (t.heartbeat.stop(),
    (0, y.Mz)(e, "Connection closed before your app finished adding or updating"),
    (0, U.Fc)(e),
    (0, N.yv)(e),
    (0, y.BC)(e, "Connection closed before the draft arrived"),
    (0, y.Nc)(e),
    (0, S.RP)(e),
    t.disposed)
        ? K(e, "closed")
        : t.helloSeen
          ? ((t.reconnectPending = !0), K(e, "connecting"), t.backoff.fail(() => er(e)))
          : (z(e, t, "Connection closed before the message was sent"), K(e, "closed"), (t.pendingModelSettings = null));
}
function er(e) {
    let t = B.get(e);
    if (null == t) {
        var n;
        let l = new P.u();
        ((eT ??= setInterval(eA, 6e4)),
            (t = {
                lastUsedAt: Date.now(),
                ws: l,
                backoff: new r.A(1e3, 3e4),
                heartbeat: new D(
                    () => l.sendPing(),
                    () => {
                        let t = B.get(e);
                        null != t && (t.ws.close(), en(e, t));
                    },
                ),
                helloSeen: !1,
                disposed: !1,
                reconnectPending: !1,
                pendingSends: [],
                pendingEvents: [],
                pendingModelSettings: null,
                debugOnDemand: !1,
                endedTurnIds: new Set(),
                accessRefusedUserId: null,
                builderAnnounced: !1,
                builderClosedSupported: !1,
                turnReleaseSupported: !1,
                builderClosedSent: !1,
            }),
            B.set(e, t),
            (0, H.Sm)(e, t.ws),
            (n = el),
            !j &&
                ((j = !0),
                (0, x.xl)() && L.A.powerMonitor.on("resume", n),
                G.A.addOnlineCallback(n),
                "u" > typeof document &&
                    document.addEventListener("visibilitychange", () => {
                        "visible" === document.visibilityState && n();
                    })));
    }
    let l = t;
    ((l.pendingEvents = []),
        (l.helloSeen = !1),
        (l.builderAnnounced = eC.has(e)),
        F.delete(e),
        (l.debugOnDemand = !1),
        (l.builderClosedSupported = !1),
        (l.turnReleaseSupported = !1),
        (l.builderClosedSent = !1),
        l.endedTurnIds.clear(),
        (l.disposed = !1),
        (l.reconnectPending = !1),
        l.heartbeat.stop(),
        (0, R.q2)(e),
        K(e, "connecting"),
        (async function (e, t) {
            (t.ws.close(), t.helloSeen && (0, k.$Y)(e));
            let n = a.default.getCurrentUser()?.id ?? null;
            try {
                let { ticket: n, baseUrl: r } = await (0, k.dv)(e);
                if (t.disposed) return;
                t.ws.open({
                    url: r,
                    ticket: n,
                    builder: t.builderAnnounced,
                    onEvent: (n) => {
                        (t.heartbeat.received(),
                            (function e(t, n, r) {
                                if ((console.debug("[conjure] ws event", r.type), ee.has(r.type))) return;
                                if (!Z.has(r.type) && "open" !== q.get(t)) return void n.pendingEvents.push(r);
                                let l = { projectId: t, ws: n.ws };
                                switch (r.type) {
                                    case "history_page":
                                        if (r.requested !== eE.get(t) || (eE.delete(t), !0 === r.failed)) return;
                                        s.h.dispatch({
                                            type: "CONJURE_CHAT_HISTORY_PREPEND",
                                            projectId: t,
                                            entries: (r.messages ?? []).slice(),
                                            cursor: !0 === r.has_more ? (r.cursor ?? null) : null,
                                        });
                                        return;
                                    case "hello":
                                        ((n.helloSeen = !0),
                                            (n.debugOnDemand = !0 === r.debug_on_demand),
                                            (n.builderClosedSupported = !0 === r.builder_closed),
                                            (n.turnReleaseSupported = !0 === r.turn_released),
                                            n.backoff.succeed(),
                                            !0 === r.heartbeat && n.heartbeat.start(),
                                            eC.has(t) ? eR(n) : em(n));
                                        return;
                                    case "preview_bot_ready":
                                        if (n.builderClosedSent && !eC.has(t)) return;
                                        (s.h.dispatch({ type: "CONJURE_PREVIEW_BOT_READY", projectId: t }),
                                            r.checked && (0, C.g)(t));
                                        return;
                                    case "history": {
                                        let l = (r.messages ?? []).slice(),
                                            i = n.pendingSends.filter((e) => e.appended).map((e) => $(e.nonce));
                                        (s.h.dispatch({
                                            type: "CONJURE_CHAT_HISTORY_SET",
                                            projectId: t,
                                            entries: l,
                                            cursor: !0 === r.has_more ? (r.cursor ?? null) : null,
                                            degraded: !0 === r.degraded,
                                            ...(i.length > 0 ? { preserveOptimisticIds: i } : {}),
                                        }),
                                            void 0 !== r.active_turn_id && et(t, n, r.active_turn_id),
                                            n.turnReleaseSupported &&
                                                null != r.active_turn_id &&
                                                !0 !== r.active_turn_stopped &&
                                                s.h.dispatch({
                                                    type: "CONJURE_CHAT_TURN_FINISHING",
                                                    projectId: t,
                                                    turnId: r.active_turn_id,
                                                    replayed: !0,
                                                }),
                                            eE.delete(t));
                                        let a = n.pendingEvents;
                                        for (let r of ((n.pendingEvents = []), K(t, "open"), a)) e(t, n, r);
                                        (es.get(t) ?? 0) > 0 && ei(t, n);
                                        let o = n.pendingModelSettings;
                                        if (((n.pendingModelSettings = null), null != o))
                                            try {
                                                n.ws.sendModelSettings(o);
                                            } catch (e) {
                                                console.error("[conjure] staged model settings send failed", e);
                                            }
                                        let d = n.pendingSends;
                                        for (let e of ((n.pendingSends = []), d)) {
                                            e.appended || V(t, e);
                                            try {
                                                n.ws.sendUserMessage(
                                                    e.content,
                                                    e.nonce,
                                                    e.attachments?.map((e) => e.id),
                                                    {
                                                        remix: e.remix,
                                                        copy: e.copy,
                                                        queueBehindTurn: e.queueBehindTurn,
                                                        clarificationAnswers: e.clarificationAnswers,
                                                        linkEmbeds: e.linkEmbeds,
                                                        inReplyTo: e.inReplyTo,
                                                    },
                                                );
                                            } catch (n) {
                                                console.error("[conjure] queued send failed", n);
                                                let e = n instanceof Error ? n.message : "send failed";
                                                (0, u.Gu)(t, e);
                                            }
                                        }
                                        return;
                                    }
                                    case "user_message":
                                        let i, a, o;
                                        ((a =
                                            (i = null != r.nonce && W.has(r.nonce)) && null != r.nonce
                                                ? W.get(r.nonce)
                                                : void 0),
                                            (o = i && (null == a || null == r.user_id || a === r.user_id)) &&
                                                null != r.nonce &&
                                                W.delete(r.nonce),
                                            s.h.dispatch({
                                                type: "CONJURE_CHAT_MESSAGE_APPEND",
                                                projectId: t,
                                                content: r.content,
                                                id: r.id,
                                                ...(o && null != r.nonce ? { optimisticId: $(r.nonce) } : {}),
                                                userId: r.user_id,
                                                timestamp: r.ts,
                                                inReplyTo: r.in_reply_to,
                                                attachments: r.attachments,
                                            }));
                                        return;
                                    case "step": {
                                        !(function (e, t, n) {
                                            let { projectId: r } = t;
                                            if (("error" === e.kind && (0, y.Nc)(r), "turn_result" === e.kind)) {
                                                ((0, b.hV)(r, e),
                                                    "deployed" === e.result &&
                                                        s.h.dispatch({
                                                            type: "CONJURE_CHAT_TURN_PATCH",
                                                            projectId: r,
                                                            turnId: e.turn_id,
                                                            patch: { kind: "plan_implemented" },
                                                        }),
                                                    s.h.dispatch({
                                                        type: "CONJURE_CHAT_TURN_FINISHED",
                                                        projectId: r,
                                                        turnId: e.turn_id,
                                                        summary: e.summary,
                                                        discardSetupRequest:
                                                            "cancelled" === e.result || "error" === e.result,
                                                        awaitsRelease: n && "cancelled" !== e.result,
                                                    }),
                                                    Y.delete(r) &&
                                                        "cancelled" === e.result &&
                                                        s.h.dispatch({
                                                            type: "CONJURE_CHAT_INTERRUPTED",
                                                            projectId: r,
                                                        }));
                                                return;
                                            }
                                            let l = X[e.kind];
                                            null != l ? l(e, t) : Object.hasOwn(J, e.kind) && (0, u.OA)(r, e);
                                        })(r, l, n.turnReleaseSupported);
                                        let e = r.turn_id;
                                        if (
                                            ("turn_result" === r.kind &&
                                                "cancelled" !== r.result &&
                                                null != e &&
                                                n.turnReleaseSupported &&
                                                s.h.dispatch({
                                                    type: "CONJURE_CHAT_TURN_FINISHING",
                                                    projectId: t,
                                                    turnId: e,
                                                }),
                                            void 0 === n.runningTurnId || null == e || "retry" === r.kind)
                                        )
                                            return;
                                        "turn_result" === r.kind
                                            ? (n.endedTurnIds.add(e), e === n.runningTurnId && et(t, n, null))
                                            : e === n.runningTurnId || n.endedTurnIds.has(e) || et(t, n, e);
                                        return;
                                    }
                                    default:
                                        ("turn_released" === r.type && r.turn_id === n.runningTurnId && et(t, n, null),
                                            (Q[r.type] ?? Q.log)?.(r, l));
                                }
                            })(e, t, n));
                    },
                    onPong: () => t.heartbeat.pong(),
                    onClose: () => en(e, t),
                    onError: (e) => {
                        console.error("[conjure] ws error", e);
                    },
                });
            } catch (l) {
                if ((console.error("[conjure] ws open failed", l), t.disposed)) return;
                let r = l?.status === 403;
                ((t.accessRefusedUserId = r ? n : null),
                    z(e, t, l instanceof Error ? l.message : "ws open failed"),
                    K(e, "failed"),
                    r && s.h.dispatch({ type: "CONJURE_PROJECT_ACCESS_REFUSED", projectId: e }),
                    (t.pendingModelSettings = null),
                    (0, y.Mz)(e, "Connection failed before your app finished adding or updating"),
                    (0, U.Fc)(e),
                    (0, N.yv)(e),
                    (0, N.OB)(e, l),
                    (0, y.BC)(e, "Connection failed before the draft arrived"),
                    (0, y.Nc)(e),
                    (0, b.Hy)(e, {
                        location: "connection",
                        code: b.xf.WS_OPEN_FAILED,
                        message: l instanceof Error ? l.message : "ws open failed",
                    }));
            }
        })(e, l));
}
function el() {
    for (let [e, t] of Array.from(B.entries()))
        t.reconnectPending ? (t.backoff.succeed(), er(e)) : t.heartbeat.expedite();
}
let es = new Map();
function ei(e, t) {
    t.debugOnDemand && t.ws.sendDebugSubscribe();
}
function ea(e) {
    let t = es.get(e) ?? 0;
    es.set(e, t + 1);
    let n = B.get(e);
    return (
        0 === t && null != n && "open" === q.get(e) && ei(e, n),
        () => {
            let t = (es.get(e) ?? 1) - 1;
            t > 0 ? es.set(e, t) : es.delete(e);
        }
    );
}
function eo(e) {
    var t;
    let n = B.get(e);
    return (
        null != n &&
        ((n.disposed = !0),
        n.backoff.cancel(),
        n.heartbeat.stop(),
        (0, y.Mz)(e, "Connection closed before your app finished adding or updating"),
        (0, U.Fc)(e),
        (0, N.yv)(e),
        (0, y.BC)(e, "Connection closed before the draft arrived"),
        (0, y.Nc)(e),
        n.ws.close(),
        B.delete(e),
        (0, H.ng)(e),
        (0, R.q2)(e),
        (t = e),
        eE.delete(t),
        I.A.releasePreviewControl(e),
        (0, S.RP)(e),
        F.delete(e),
        K(e, "closed"),
        !0)
    );
}
function ed(e, t) {
    return e?.accessRefusedUserId != null && e.accessRefusedUserId === t;
}
function eu(e) {
    let t = B.get(e);
    if (null == t) return void er(e);
    t.lastUsedAt = Date.now();
    let n = q.get(e);
    ("closed" !== n && "failed" !== n) || t.reconnectPending || ed(t, a.default.getCurrentUser()?.id) || er(e);
}
function ec(e, t, n) {
    let {
            remix: r,
            copy: l,
            queueBehindTurn: s,
            clarificationAnswers: a,
            inReplyTo: o,
            nonce: d,
            optimisticNonce: p,
            startedAt: _,
        } = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {},
        h = t.trim(),
        f = null != n && n.length > 0 ? n : void 0;
    if ("" === h && null == f && !0 !== l) return !1;
    let E = (0, c.aN)(h),
        g = {
            content: h,
            nonce: d ?? p ?? (0, i.m)(),
            attachments: f,
            remix: r,
            copy: l,
            queueBehindTurn: s,
            ...(null != a ? { clarificationAnswers: a } : {}),
            ...(null != E ? { linkEmbeds: E } : {}),
            ...(null != o ? { inReplyTo: o } : {}),
            ...(null != _ ? { startedAt: _ } : {}),
        },
        T = B.get(e);
    if (null != T && ("connecting" === q.get(e) || T.reconnectPending))
        return (null == d && V(e, g), (g.appended = !0), T.pendingSends.push(g), !0);
    V(e, g);
    try {
        if (null == T) throw Error("Not connected");
        return (
            T.ws.sendUserMessage(
                g.content,
                g.nonce,
                g.attachments?.map((e) => e.id),
                {
                    remix: g.remix,
                    copy: g.copy,
                    queueBehindTurn: g.queueBehindTurn,
                    clarificationAnswers: g.clarificationAnswers,
                    linkEmbeds: g.linkEmbeds,
                    inReplyTo: g.inReplyTo,
                },
            ),
            !0
        );
    } catch (n) {
        console.error("[conjure] send failed", n);
        let t = n instanceof Error ? n.message : "send failed";
        return (null == d && (0, u.Gu)(e, t), !1);
    }
}
function ep(e, t, n, r) {
    let l = (0, i.m)();
    return (
        V(e, { content: t.trim(), nonce: l, inReplyTo: r, attachments: null != n && n.length > 0 ? n : void 0 }),
        { nonce: l, messageKey: $(l) }
    );
}
function e_(e, t) {
    (W.delete(t), s.h.dispatch({ type: "CONJURE_CHAT_MESSAGE_CANCELLED", projectId: e, id: $(t), withdrawn: !0 }));
}
function eh(e) {
    let t = B.get(e);
    try {
        if (null == t) throw Error("Not connected");
        (t.ws.sendInterrupt(),
            d.A.isThinking(e) && (Y.add(e), s.h.dispatch({ type: "CONJURE_CHAT_STOP_REQUESTED", projectId: e })));
    } catch (e) {
        console.error("[conjure] interrupt send failed", e);
    }
}
function ef(e, t) {
    let n = B.get(e);
    null == n
        ? console.error("[conjure] stageModelSettings with no connection \u2014 call ensureConnection first")
        : (n.pendingModelSettings = t);
}
let eE = new Map();
function eg(e) {
    let t = (0, d.b)(e);
    if (null == t) return !1;
    if (eE.get(e) === t) return !0;
    let n = B.get(e);
    return null != n && "open" === q.get(e) && (eE.set(e, t), n.ws.sendLoadHistory(t), !0);
}
let eT = null,
    eC = new Map();
function eS(e) {
    (eC.set(e, (eC.get(e) ?? 0) + 1), eu(e));
    let t = B.get(e);
    return (
        t?.helloSeen === !0 && eR(t),
        () => {
            let t = B.get(e),
                n = (eC.get(e) ?? 1) - 1;
            (n > 0
                ? eC.set(e, n)
                : (eC.delete(e), (null == t || t.builderClosedSupported) && F.delete(e) && eN.emitChange()),
                null != t && ((t.lastUsedAt = Date.now()), n <= 0 && em(t)));
        }
    );
}
function eR(e) {
    if (!e.builderAnnounced) {
        ((e.builderAnnounced = !0), (e.builderClosedSent = !1));
        try {
            e.ws.sendBuilderOpened();
        } catch (e) {
            console.error("[conjure] builder opened send failed", e);
        }
    }
}
function em(e) {
    if (e.builderAnnounced && e.builderClosedSupported) {
        ((e.builderAnnounced = !1), (e.builderClosedSent = !0));
        try {
            e.ws.sendBuilderClosed();
        } catch (e) {
            console.error("[conjure] builder closed send failed", e);
        }
    }
}
function eA() {
    let e = Date.now();
    for (let [t, n] of Array.from(B))
        eC.has(t) ||
        (null != n.runningTurnId && "open" === q.get(t)) ||
        n.pendingSends.length > 0 ||
        (0, y.JP)(t) ||
        d.A.isThinking(t)
            ? (n.lastUsedAt = e)
            : e - n.lastUsedAt >= 6e5 && eo(t);
    0 === B.size && null != eT && (clearInterval(eT), (eT = null));
}
function eO(e) {
    eo(e);
}
class ey extends l.Ay.Store {
    initialize() {
        this.waitFor(d.A, p.A, m.Ay, a.default);
    }
    getConnState(e) {
        return q.get(e) ?? "connecting";
    }
    isPreviewBotReady(e) {
        return F.has(e);
    }
    isAccessRefused(e, t) {
        return ed(B.get(e), t);
    }
}
let eN = new ey(s.h, {
        APP_STATE_UPDATE: function (e) {
            let { state: t } = e;
            return ("active" === t && el(), !1);
        },
        CONJURE_CHAT_CONN_STATE: function (e) {
            let { projectId: t, connState: n } = e;
            if (q.get(t) === n) return !1;
            (q.set(t, n), ("closed" === n || "failed" === n) && Y.delete(t));
        },
        CONJURE_PREVIEW_BOT_READY: function (e) {
            let { projectId: t } = e;
            if (F.has(t)) return !1;
            F.add(t);
        },
        CONJURE_PROJECT_DELETE_SUCCESS: function (e) {
            let { projectId: t } = e;
            if (!eo(t)) return !1;
        },
        CONJURE_PROJECTS_FETCH_SUCCESS: function (e) {
            let { projects: t } = e,
                n = a.default.getCurrentUser()?.id,
                r = new Set(t.map((e) => e.id)),
                l = !1;
            for (let [e, t] of Array.from(B.entries())) {
                let s = m.Ay.getProject(e);
                (ed(t, n) ? null != s && s.owner_user_id !== n && r.has(e) : null == s) && eo(e) && (l = !0);
            }
            if (!l) return !1;
        },
        LOGOUT: function () {
            if (((0, M.j_)(), (0, R.d9)(), 0 === B.size)) return !1;
            for (let e of Array.from(B.keys())) eo(e);
            (W.clear(), (0, M.j_)());
        },
    }),
    eU = eN;
