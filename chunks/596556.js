(n.d(t, {
    Bn: () => eR,
    Ay: () => eN,
    ensureConnection: () => ed,
    fu: () => e_,
    P6: () => eg,
    y5: () => eT,
    dv: () => eu,
    Wx: () => ec,
    r2: () => eh,
    Rw: () => es,
    re: () => ep,
}),
    n(321073));
var r = n(158390),
    l = n(855986),
    i = n(73153),
    s = n(195880),
    a = n(287809),
    o = n(308081),
    d = n(513425),
    u = n(940874),
    c = n(120234),
    p = n(990779),
    _ = n(207438),
    h = n(772461),
    f = n(788493),
    g = n(821759),
    E = n(223347),
    m = n(378749),
    T = n(392739),
    S = n(463660),
    C = n(260498),
    y = n(51906),
    R = n(233470),
    A = n(962998),
    O = n(991238),
    N = n(416473),
    U = n(525530),
    b = n(743082),
    v = n(385081),
    w = n(519325);
class P {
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
var I = n(736553),
    k = n(382541);
n(205816);
let D = {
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
var J = n(649121),
    M = n(975189),
    L = n(77729),
    H = n(209489),
    x = n(723702);
let j = !1;
(n(643210),
    n(315780),
    n(209695),
    n(944142),
    n(782068),
    n(557744),
    n(714917),
    n(722701),
    n(894443),
    n(442331),
    n(427123),
    n(677683));
let G = new Map(),
    B = new Map(),
    q = new Set(),
    $ = new Set();
function V(e, t) {
    i.h.dispatch({ type: "CONJURE_CHAT_CONN_STATE", projectId: e, connState: t });
}
function Y(e) {
    return `optimistic:${e}`;
}
let F = new Map();
function K(e, t) {
    let { content: n, nonce: r, attachments: l } = t;
    (F.set(r, a.default.getCurrentUser()?.id),
        i.h.dispatch({
            type: "CONJURE_CHAT_MESSAGE_APPEND",
            projectId: e,
            content: n,
            id: Y(r),
            userId: a.default.getCurrentUser()?.id,
            timestamp: new Date().toISOString(),
            attachments: l,
        }));
}
function z(e, t, n) {
    let r = t.pendingSends;
    for (let l of ((t.pendingSends = []), r)) (K(e, l), (0, u.Gu)(e, n));
}
let Q = {
        ...{
            active_users(e, t) {
                let { projectId: n } = t;
                i.h.dispatch({ type: "CONJURE_ACTIVE_USERS_SET", projectId: n, userIds: e.user_ids });
            },
        },
        ...o.m,
        ...u.NW,
        ..._.eI,
        ...h.x9,
        ...f.U,
        ...g.jn,
        ...E.p,
        ...S.VY,
        ...A.qy,
        ...O.Wh,
        ...N.Rd,
        ...U.ow,
        ...b.WO,
    },
    W = {
        ...{
            app_build_request(e, t) {
                let { projectId: n } = t;
                null != e.app_build_request &&
                    i.h.dispatch({
                        type: "CONJURE_CHAT_TURN_PATCH",
                        projectId: n,
                        turnId: e.turn_id,
                        patch: { appBuildRequest: e.app_build_request },
                    });
            },
        },
        ...u.Un,
        ..._.d5,
        ...S.uk,
        ...{
            project_named(e, t) {
                let { projectId: n } = t,
                    r = C.Ay.getProject(n);
                (null != r &&
                    null != e.name &&
                    i.h.dispatch({ type: "CONJURE_PROJECT_UPDATE_SUCCESS", project: { ...r, name: e.name } }),
                    (0, y.yO)((0, R._b)(n)));
            },
            app_profile_updated(e, t) {
                let { projectId: n } = t;
                ((0, y.yO)((0, R._b)(n)), (0, y.yO)((0, R.U1)(n, void 0, (0, R.gg)())));
            },
        },
        ...A.rS,
        ...{
            spend_limit(e, t) {
                let { projectId: n } = t;
                i.h.dispatch({
                    type: "CONJURE_SPEND_LIMIT_SET",
                    projectId: n,
                    spendLimit:
                        "ok" === e.state ? null : { state: e.state, spentUsd: e.spent_usd, limitUsd: e.limit_usd },
                });
            },
        },
    },
    X = new Set([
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
    ]),
    Z = new Set(["smart_context", "context_switch", "preview_add_bot_prompt"]);
function ee(e, t, n) {
    ((t.runningTurnId = n), i.h.dispatch({ type: "CONJURE_CHAT_RUNNING_TURN_SET", projectId: e, turnId: n }));
}
function et(e, t) {
    (t.heartbeat.stop(),
    (0, A.Mz)(e, "Connection closed before your app finished adding or updating"),
    (0, N.Fc)(e),
    (0, O.yv)(e),
    (0, A.BC)(e, "Connection closed before the draft arrived"),
    (0, A.Nc)(e),
    (0, T.RP)(e),
    t.disposed)
        ? V(e, "closed")
        : t.helloSeen
          ? ((t.reconnectPending = !0), V(e, "connecting"), t.backoff.fail(() => en(e)))
          : (V(e, "closed"), z(e, t, "Connection closed before the message was sent"), (t.pendingModelSettings = null));
}
function en(e) {
    let t = G.get(e);
    if (null == t) {
        var n;
        let l = new I.u();
        ((eE ??= setInterval(ey, 6e4)),
            (t = {
                lastUsedAt: Date.now(),
                ws: l,
                backoff: new r.A(1e3, 3e4),
                heartbeat: new P(
                    () => l.sendPing(),
                    () => {
                        let t = G.get(e);
                        null != t && (t.ws.close(), et(e, t));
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
            G.set(e, t),
            (0, M.Sm)(e, t.ws),
            (n = er),
            !j &&
                ((j = !0),
                (0, x.xl)() && L.A.powerMonitor.on("resume", n),
                H.A.addOnlineCallback(n),
                "u" > typeof document &&
                    document.addEventListener("visibilitychange", () => {
                        "visible" === document.visibilityState && n();
                    })));
    }
    let l = t;
    ((l.pendingEvents = []),
        (l.helloSeen = !1),
        (l.builderAnnounced = em.has(e)),
        $.delete(e),
        (l.debugOnDemand = !1),
        (l.builderClosedSupported = !1),
        (l.turnReleaseSupported = !1),
        (l.builderClosedSent = !1),
        (l.runningTurnId = void 0),
        l.endedTurnIds.clear(),
        (l.disposed = !1),
        (l.reconnectPending = !1),
        l.heartbeat.stop(),
        V(e, "connecting"),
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
                                if ((console.debug("[conjure] ws event", r.type), Z.has(r.type))) return;
                                if (!X.has(r.type) && "open" !== B.get(t)) return void n.pendingEvents.push(r);
                                let l = { projectId: t, ws: n.ws };
                                switch (r.type) {
                                    case "history_page":
                                        if (r.requested !== ef.get(t) || (ef.delete(t), !0 === r.failed)) return;
                                        i.h.dispatch({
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
                                            em.has(t) ? eS(n) : eC(n));
                                        return;
                                    case "preview_bot_ready":
                                        if (n.builderClosedSent && !em.has(t)) return;
                                        (i.h.dispatch({ type: "CONJURE_PREVIEW_BOT_READY", projectId: t }),
                                            r.checked && (0, m.g)(t));
                                        return;
                                    case "history": {
                                        let l = (r.messages ?? []).slice();
                                        (i.h.dispatch({
                                            type: "CONJURE_CHAT_HISTORY_SET",
                                            projectId: t,
                                            entries: l,
                                            cursor: !0 === r.has_more ? (r.cursor ?? null) : null,
                                            degraded: !0 === r.degraded,
                                        }),
                                            void 0 !== r.active_turn_id && ee(t, n, r.active_turn_id),
                                            n.turnReleaseSupported &&
                                                null != r.active_turn_id &&
                                                !0 !== r.active_turn_stopped &&
                                                i.h.dispatch({
                                                    type: "CONJURE_CHAT_TURN_FINISHING",
                                                    projectId: t,
                                                    turnId: r.active_turn_id,
                                                    replayed: !0,
                                                }),
                                            ef.delete(t));
                                        let s = n.pendingEvents;
                                        for (let r of ((n.pendingEvents = []), V(t, "open"), s)) e(t, n, r);
                                        (el.get(t) ?? 0) > 0 && ei(t, n);
                                        let a = n.pendingModelSettings;
                                        if (((n.pendingModelSettings = null), null != a))
                                            try {
                                                n.ws.sendModelSettings(a);
                                            } catch (e) {
                                                console.error("[conjure] staged model settings send failed", e);
                                            }
                                        let o = n.pendingSends;
                                        for (let e of ((n.pendingSends = []), o)) {
                                            K(t, e);
                                            try {
                                                n.ws.sendUserMessage(
                                                    e.content,
                                                    e.nonce,
                                                    e.attachments?.map((e) => e.id),
                                                    {
                                                        remix: e.remix,
                                                        copy: e.copy,
                                                        clarificationAnswers: e.clarificationAnswers,
                                                        linkEmbeds: e.linkEmbeds,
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
                                        let s, a, o;
                                        ((a =
                                            (s = null != r.nonce && F.has(r.nonce)) && null != r.nonce
                                                ? F.get(r.nonce)
                                                : void 0),
                                            (o = s && (null == a || null == r.user_id || a === r.user_id)) &&
                                                null != r.nonce &&
                                                F.delete(r.nonce),
                                            i.h.dispatch({
                                                type: "CONJURE_CHAT_MESSAGE_APPEND",
                                                projectId: t,
                                                content: r.content,
                                                id: r.id,
                                                ...(o && null != r.nonce ? { optimisticId: Y(r.nonce) } : {}),
                                                userId: r.user_id,
                                                timestamp: r.ts,
                                                attachments: r.attachments,
                                            }));
                                        return;
                                    case "step": {
                                        !(function (e, t, n) {
                                            let { projectId: r } = t;
                                            if (("error" === e.kind && (0, A.Nc)(r), "turn_result" === e.kind)) {
                                                ((0, v.hV)(r, e),
                                                    "deployed" === e.result &&
                                                        i.h.dispatch({
                                                            type: "CONJURE_CHAT_TURN_PATCH",
                                                            projectId: r,
                                                            turnId: e.turn_id,
                                                            patch: { kind: "plan_implemented" },
                                                        }),
                                                    i.h.dispatch({
                                                        type: "CONJURE_CHAT_TURN_FINISHED",
                                                        projectId: r,
                                                        turnId: e.turn_id,
                                                        summary: e.summary,
                                                        awaitsRelease: n && "cancelled" !== e.result,
                                                    }),
                                                    q.delete(r) &&
                                                        "cancelled" === e.result &&
                                                        i.h.dispatch({
                                                            type: "CONJURE_CHAT_INTERRUPTED",
                                                            projectId: r,
                                                        }));
                                                return;
                                            }
                                            let l = W[e.kind];
                                            null != l ? l(e, t) : Object.hasOwn(D, e.kind) && (0, u.OA)(r, e);
                                        })(r, l, n.turnReleaseSupported);
                                        let e = r.turn_id;
                                        if (
                                            ("turn_result" === r.kind &&
                                                "cancelled" !== r.result &&
                                                null != e &&
                                                n.turnReleaseSupported &&
                                                i.h.dispatch({
                                                    type: "CONJURE_CHAT_TURN_FINISHING",
                                                    projectId: t,
                                                    turnId: e,
                                                }),
                                            void 0 === n.runningTurnId || null == e)
                                        )
                                            return;
                                        "turn_result" === r.kind
                                            ? (n.endedTurnIds.add(e), e === n.runningTurnId && ee(t, n, null))
                                            : e === n.runningTurnId || n.endedTurnIds.has(e) || ee(t, n, e);
                                        return;
                                    }
                                    default:
                                        (Q[r.type] ?? Q.log)?.(r, l);
                                }
                            })(e, t, n));
                    },
                    onPong: () => t.heartbeat.pong(),
                    onClose: () => et(e, t),
                    onError: (e) => {
                        console.error("[conjure] ws error", e);
                    },
                });
            } catch (l) {
                if ((console.error("[conjure] ws open failed", l), t.disposed)) return;
                let r = l?.status === 403;
                ((t.accessRefusedUserId = r ? n : null),
                    V(e, "failed"),
                    r && i.h.dispatch({ type: "CONJURE_PROJECT_ACCESS_REFUSED", projectId: e }),
                    z(e, t, l instanceof Error ? l.message : "ws open failed"),
                    (t.pendingModelSettings = null),
                    (0, A.Mz)(e, "Connection failed before your app finished adding or updating"),
                    (0, N.Fc)(e),
                    (0, O.yv)(e),
                    (0, O.OB)(e, l),
                    (0, A.BC)(e, "Connection failed before the draft arrived"),
                    (0, A.Nc)(e),
                    (0, v.Hy)(e, {
                        location: "connection",
                        code: v.xf.WS_OPEN_FAILED,
                        message: l instanceof Error ? l.message : "ws open failed",
                    }));
            }
        })(e, l));
}
function er() {
    for (let [e, t] of Array.from(G.entries()))
        t.reconnectPending ? (t.backoff.succeed(), en(e)) : t.heartbeat.expedite();
}
let el = new Map();
function ei(e, t) {
    t.debugOnDemand && t.ws.sendDebugSubscribe();
}
function es(e) {
    let t = el.get(e) ?? 0;
    el.set(e, t + 1);
    let n = G.get(e);
    return (
        0 === t && null != n && "open" === B.get(e) && ei(e, n),
        () => {
            let t = (el.get(e) ?? 1) - 1;
            t > 0 ? el.set(e, t) : el.delete(e);
        }
    );
}
function ea(e) {
    var t;
    let n = G.get(e);
    return (
        null != n &&
        ((n.disposed = !0),
        n.backoff.cancel(),
        n.heartbeat.stop(),
        (0, A.Mz)(e, "Connection closed before your app finished adding or updating"),
        (0, N.Fc)(e),
        (0, O.yv)(e),
        (0, A.BC)(e, "Connection closed before the draft arrived"),
        (0, A.Nc)(e),
        n.ws.close(),
        G.delete(e),
        (0, M.ng)(e),
        (t = e),
        ef.delete(t),
        w.A.releasePreviewControl(e),
        (0, T.RP)(e),
        $.delete(e),
        V(e, "closed"),
        !0)
    );
}
function eo(e, t) {
    return e?.accessRefusedUserId != null && e.accessRefusedUserId === t;
}
function ed(e) {
    let t = G.get(e);
    if (null == t) return void en(e);
    t.lastUsedAt = Date.now();
    let n = B.get(e);
    ("closed" !== n && "failed" !== n) || t.reconnectPending || eo(t, a.default.getCurrentUser()?.id) || en(e);
}
function eu(e, t, n) {
    let {
            remix: r,
            copy: l,
            clarificationAnswers: i,
            nonce: a,
        } = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {},
        o = t.trim(),
        d = null != n && n.length > 0 ? n : void 0;
    if ("" === o && null == d && !0 !== l) return !1;
    let p = (0, c.aN)(o),
        _ = {
            content: o,
            nonce: a ?? (0, s.m)(),
            attachments: d,
            remix: r,
            copy: l,
            ...(null != i ? { clarificationAnswers: i } : {}),
            ...(null != p ? { linkEmbeds: p } : {}),
        },
        h = G.get(e);
    if (null != h && ("connecting" === B.get(e) || h.reconnectPending)) return (h.pendingSends.push(_), !0);
    K(e, _);
    try {
        if (null == h) throw Error("Not connected");
        return (
            h.ws.sendUserMessage(
                _.content,
                _.nonce,
                _.attachments?.map((e) => e.id),
                {
                    remix: _.remix,
                    copy: _.copy,
                    clarificationAnswers: _.clarificationAnswers,
                    linkEmbeds: _.linkEmbeds,
                },
            ),
            !0
        );
    } catch (n) {
        console.error("[conjure] send failed", n);
        let t = n instanceof Error ? n.message : "send failed";
        return (null == a && (0, u.Gu)(e, t), !1);
    }
}
function ec(e, t, n) {
    let r = (0, s.m)();
    return (
        K(e, { content: t.trim(), nonce: r, attachments: null != n && n.length > 0 ? n : void 0 }),
        { nonce: r, messageKey: Y(r) }
    );
}
function ep(e, t) {
    (F.delete(t), i.h.dispatch({ type: "CONJURE_CHAT_MESSAGE_CANCELLED", projectId: e, id: Y(t), withdrawn: !0 }));
}
function e_(e) {
    let t = G.get(e);
    try {
        if (null == t) throw Error("Not connected");
        (t.ws.sendInterrupt(),
            d.A.isThinking(e) && (q.add(e), i.h.dispatch({ type: "CONJURE_CHAT_STOP_REQUESTED", projectId: e })));
    } catch (e) {
        console.error("[conjure] interrupt send failed", e);
    }
}
function eh(e, t) {
    let n = G.get(e);
    null == n
        ? console.error("[conjure] stageModelSettings with no connection \u2014 call ensureConnection first")
        : (n.pendingModelSettings = t);
}
let ef = new Map();
function eg(e) {
    let t = (0, d.b)(e);
    if (null == t) return !1;
    if (ef.get(e) === t) return !0;
    let n = G.get(e);
    return null != n && "open" === B.get(e) && (ef.set(e, t), n.ws.sendLoadHistory(t), !0);
}
let eE = null,
    em = new Map();
function eT(e) {
    (em.set(e, (em.get(e) ?? 0) + 1), ed(e));
    let t = G.get(e);
    return (
        t?.helloSeen === !0 && eS(t),
        () => {
            let t = G.get(e),
                n = (em.get(e) ?? 1) - 1;
            (n > 0
                ? em.set(e, n)
                : (em.delete(e), (null == t || t.builderClosedSupported) && $.delete(e) && eO.emitChange()),
                null != t && ((t.lastUsedAt = Date.now()), n <= 0 && eC(t)));
        }
    );
}
function eS(e) {
    if (!e.builderAnnounced) {
        ((e.builderAnnounced = !0), (e.builderClosedSent = !1));
        try {
            e.ws.sendBuilderOpened();
        } catch (e) {
            console.error("[conjure] builder opened send failed", e);
        }
    }
}
function eC(e) {
    if (e.builderAnnounced && e.builderClosedSupported) {
        ((e.builderAnnounced = !1), (e.builderClosedSent = !0));
        try {
            e.ws.sendBuilderClosed();
        } catch (e) {
            console.error("[conjure] builder closed send failed", e);
        }
    }
}
function ey() {
    let e = Date.now();
    for (let [t, n] of Array.from(G))
        em.has(t) || null != n.runningTurnId || n.pendingSends.length > 0 || (0, A.JP)(t) || d.A.isThinking(t)
            ? (n.lastUsedAt = e)
            : e - n.lastUsedAt >= 6e5 && ea(t);
    0 === G.size && null != eE && (clearInterval(eE), (eE = null));
}
function eR(e) {
    ea(e);
}
class eA extends l.Ay.Store {
    initialize() {
        this.waitFor(d.A, p.A, C.Ay, a.default);
    }
    getConnState(e) {
        return B.get(e) ?? "connecting";
    }
    isPreviewBotReady(e) {
        return $.has(e);
    }
    isAccessRefused(e, t) {
        return eo(G.get(e), t);
    }
}
let eO = new eA(i.h, {
        APP_STATE_UPDATE: function (e) {
            let { state: t } = e;
            return ("active" === t && er(), !1);
        },
        CONJURE_CHAT_CONN_STATE: function (e) {
            let { projectId: t, connState: n } = e;
            if (B.get(t) === n) return !1;
            (B.set(t, n), ("closed" === n || "failed" === n) && q.delete(t));
        },
        CONJURE_PREVIEW_BOT_READY: function (e) {
            let { projectId: t } = e;
            if ($.has(t)) return !1;
            $.add(t);
        },
        CONJURE_PROJECT_DELETE_SUCCESS: function (e) {
            let { projectId: t } = e;
            if (!ea(t)) return !1;
        },
        CONJURE_PROJECTS_FETCH_SUCCESS: function (e) {
            let { projects: t } = e,
                n = a.default.getCurrentUser()?.id,
                r = new Set(t.map((e) => e.id)),
                l = !1;
            for (let [e, t] of Array.from(G.entries())) {
                let i = C.Ay.getProject(e);
                (eo(t, n) ? null != i && i.owner_user_id !== n && r.has(e) : null == i) && ea(e) && (l = !0);
            }
            if (!l) return !1;
        },
        LOGOUT: function () {
            if (((0, J.j_)(), 0 === G.size)) return !1;
            for (let e of Array.from(G.keys())) ea(e);
            (F.clear(), (0, J.j_)());
        },
    }),
    eN = eO;
