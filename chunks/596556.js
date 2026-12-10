(n.d(t, {
    Bn: () => eb,
    Ay: () => eN,
    ensureConnection: () => ec,
    fu: () => eh,
    P6: () => eg,
    y5: () => ey,
    dv: () => ed,
    Wx: () => eu,
    r2: () => e_,
    Rw: () => eo,
    re: () => ep,
}),
    n(321073));
var r = n(158390),
    s = n(855986),
    i = n(73153),
    o = n(195880),
    l = n(287809),
    a = n(308081),
    c = n(513425),
    d = n(940874),
    u = n(120234),
    p = n(990779),
    h = n(207438),
    _ = n(772461),
    f = n(788493),
    g = n(821759),
    E = n(223347),
    S = n(378749),
    y = n(392739),
    m = n(463660),
    T = n(260498),
    O = n(51906),
    b = n(233470),
    C = n(962998),
    N = n(991238),
    A = n(416473),
    R = n(525530),
    k = n(743082),
    w = n(385081),
    v = n(519325);
class U {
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
    I = n(382541);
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
var D = n(649121),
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
    W = new Map(),
    B = new Set(),
    q = new Set();
function $(e, t) {
    i.h.dispatch({ type: "CONJURE_CHAT_CONN_STATE", projectId: e, connState: t });
}
function Y(e) {
    return `optimistic:${e}`;
}
let F = new Map();
function K(e, t) {
    let { content: n, nonce: r, attachments: s } = t;
    (F.set(r, l.default.getCurrentUser()?.id),
        i.h.dispatch({
            type: "CONJURE_CHAT_MESSAGE_APPEND",
            projectId: e,
            content: n,
            id: Y(r),
            userId: l.default.getCurrentUser()?.id,
            timestamp: new Date().toISOString(),
            attachments: s,
        }));
}
function V(e, t, n) {
    let r = t.pendingSends;
    for (let s of ((t.pendingSends = []), r)) (K(e, s), (0, d.Gu)(e, n));
}
let z = {
        ...{
            active_users(e, t) {
                let { projectId: n } = t;
                i.h.dispatch({ type: "CONJURE_ACTIVE_USERS_SET", projectId: n, userIds: e.user_ids });
            },
        },
        ...a.m,
        ...d.NW,
        ...h.eI,
        ..._.x9,
        ...f.U,
        ...g.jn,
        ...E.p,
        ...m.VY,
        ...C.qy,
        ...N.Wh,
        ...A.Rd,
        ...R.ow,
        ...k.WO,
    },
    Q = {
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
        ...d.Un,
        ...h.d5,
        ...m.uk,
        ...{
            project_named(e, t) {
                let { projectId: n } = t,
                    r = T.Ay.getProject(n);
                (null != r &&
                    null != e.name &&
                    i.h.dispatch({ type: "CONJURE_PROJECT_UPDATE_SUCCESS", project: { ...r, name: e.name } }),
                    (0, O.yO)((0, b._b)(n)));
            },
            app_profile_updated(e, t) {
                let { projectId: n } = t;
                ((0, O.yO)((0, b._b)(n)), (0, O.yO)((0, b.U1)(n, void 0, (0, b.gg)())));
            },
        },
        ...C.rS,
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
    (0, C.Mz)(e, "Connection closed before the publish result arrived"),
    (0, A.Fc)(e),
    (0, N.yv)(e),
    (0, C.BC)(e, "Connection closed before the draft arrived"),
    (0, C.Nc)(e),
    (0, y.RP)(e),
    t.disposed)
        ? $(e, "closed")
        : t.helloSeen
          ? ((t.reconnectPending = !0), $(e, "connecting"), t.backoff.fail(() => en(e)))
          : ($(e, "closed"),
            V(e, t, "Connection closed before the message was sent"),
            (t.pendingModelSettings = null),
            (t.pendingTemplatePrep = null));
}
function en(e) {
    let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
        n = G.get(e);
    if (null == n) {
        var s;
        let t = new P.u();
        ((eE ??= setInterval(eO, 6e4)),
            (n = {
                lastUsedAt: Date.now(),
                ws: t,
                backoff: new r.A(1e3, 3e4),
                heartbeat: new U(
                    () => t.sendPing(),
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
                pendingTemplatePrep: null,
                warmTemplateId: null,
                debugOnDemand: !1,
                endedTurnIds: new Set(),
                accessRefusedUserId: null,
                builderAnnounced: !1,
                builderClosedSupported: !1,
            }),
            G.set(e, n),
            (0, M.Sm)(e, n.ws),
            (s = er),
            !j &&
                ((j = !0),
                (0, x.xl)() && L.A.powerMonitor.on("resume", s),
                H.A.addOnlineCallback(s),
                "u" > typeof document &&
                    document.addEventListener("visibilitychange", () => {
                        "visible" === document.visibilityState && s();
                    })));
    }
    let o = n;
    ((o.warmTemplateId = t ?? o.warmTemplateId),
        (o.pendingEvents = []),
        (o.helloSeen = !1),
        (o.builderAnnounced = eS.has(e)),
        q.delete(e),
        (o.debugOnDemand = !1),
        (o.builderClosedSupported = !1),
        (o.runningTurnId = void 0),
        o.endedTurnIds.clear(),
        (o.disposed = !1),
        (o.reconnectPending = !1),
        o.heartbeat.stop(),
        $(e, "connecting"),
        (async function (e, t) {
            (t.ws.close(), t.helloSeen && (0, I.$Y)(e));
            let n = l.default.getCurrentUser()?.id ?? null;
            try {
                let { ticket: n, baseUrl: r } = await (0, I.dv)(e);
                if (t.disposed) return;
                t.ws.open({
                    url: r,
                    ticket: n,
                    templateId: t.warmTemplateId ?? void 0,
                    builder: t.builderAnnounced,
                    onEvent: (n) => {
                        (t.heartbeat.received(),
                            (function e(t, n, r) {
                                if ((console.debug("[conjure] ws event", r.type), Z.has(r.type))) return;
                                if (!X.has(r.type) && "open" !== W.get(t)) return void n.pendingEvents.push(r);
                                let s = { projectId: t, ws: n.ws };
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
                                            (n.warmTemplateId = null),
                                            (n.debugOnDemand = !0 === r.debug_on_demand),
                                            (n.builderClosedSupported = !0 === r.builder_closed),
                                            n.backoff.succeed(),
                                            !0 === r.heartbeat && n.heartbeat.start(),
                                            eS.has(t) ? em(n) : eT(n));
                                        return;
                                    case "preview_bot_ready":
                                        (i.h.dispatch({ type: "CONJURE_PREVIEW_BOT_READY", projectId: t }),
                                            r.checked && (0, S.g)(t));
                                        return;
                                    case "history": {
                                        let s = (r.messages ?? []).slice();
                                        (i.h.dispatch({
                                            type: "CONJURE_CHAT_HISTORY_SET",
                                            projectId: t,
                                            entries: s,
                                            cursor: !0 === r.has_more ? (r.cursor ?? null) : null,
                                            degraded: !0 === r.degraded,
                                        }),
                                            void 0 !== r.active_turn_id && ee(t, n, r.active_turn_id),
                                            ef.delete(t));
                                        let o = n.pendingEvents;
                                        for (let r of ((n.pendingEvents = []), $(t, "open"), o)) e(t, n, r);
                                        (es.get(t) ?? 0) > 0 && ei(t, n);
                                        let l = n.pendingModelSettings;
                                        if (((n.pendingModelSettings = null), null != l))
                                            try {
                                                n.ws.sendModelSettings(l);
                                            } catch (e) {
                                                console.error("[conjure] staged model settings send failed", e);
                                            }
                                        let a = n.pendingTemplatePrep;
                                        ((n.pendingTemplatePrep = null),
                                            null != a &&
                                                (function (e, t) {
                                                    try {
                                                        e.ws.sendPrepareTemplate(t);
                                                    } catch (e) {
                                                        console.error("[conjure] template prepare send failed", e);
                                                    }
                                                })(n, a));
                                        let c = n.pendingSends;
                                        for (let e of ((n.pendingSends = []), c)) {
                                            K(t, e);
                                            try {
                                                n.ws.sendUserMessage(
                                                    e.content,
                                                    e.nonce,
                                                    e.attachments?.map((e) => e.id),
                                                    {
                                                        templateId: e.templateId,
                                                        remix: e.remix,
                                                        copy: e.copy,
                                                        clarificationAnswers: e.clarificationAnswers,
                                                        linkEmbeds: e.linkEmbeds,
                                                    },
                                                );
                                            } catch (n) {
                                                console.error("[conjure] queued send failed", n);
                                                let e = n instanceof Error ? n.message : "send failed";
                                                (0, d.Gu)(t, e);
                                            }
                                        }
                                        return;
                                    }
                                    case "user_message":
                                        let o, l, a;
                                        ((l =
                                            (o = null != r.nonce && F.has(r.nonce)) && null != r.nonce
                                                ? F.get(r.nonce)
                                                : void 0),
                                            (a = o && (null == l || null == r.user_id || l === r.user_id)) &&
                                                null != r.nonce &&
                                                F.delete(r.nonce),
                                            i.h.dispatch({
                                                type: "CONJURE_CHAT_MESSAGE_APPEND",
                                                projectId: t,
                                                content: r.content,
                                                id: r.id,
                                                ...(a && null != r.nonce ? { optimisticId: Y(r.nonce) } : {}),
                                                userId: r.user_id,
                                                timestamp: r.ts,
                                                attachments: r.attachments,
                                            }));
                                        return;
                                    case "step": {
                                        !(function (e, t) {
                                            let { projectId: n } = t;
                                            if (("error" === e.kind && (0, C.Nc)(n), "turn_result" === e.kind)) {
                                                ((0, w.hV)(n, e),
                                                    "deployed" === e.result &&
                                                        i.h.dispatch({
                                                            type: "CONJURE_CHAT_TURN_PATCH",
                                                            projectId: n,
                                                            turnId: e.turn_id,
                                                            patch: { kind: "plan_implemented" },
                                                        }),
                                                    i.h.dispatch({
                                                        type: "CONJURE_CHAT_TURN_FINISHED",
                                                        projectId: n,
                                                        turnId: e.turn_id,
                                                        summary: e.summary,
                                                    }),
                                                    B.delete(n) &&
                                                        "cancelled" === e.result &&
                                                        i.h.dispatch({
                                                            type: "CONJURE_CHAT_INTERRUPTED",
                                                            projectId: n,
                                                        }));
                                                return;
                                            }
                                            let r = Q[e.kind];
                                            null != r ? r(e, t) : Object.hasOwn(J, e.kind) && (0, d.OA)(n, e);
                                        })(r, s);
                                        let e = r.turn_id;
                                        if (void 0 === n.runningTurnId || null == e) return;
                                        "turn_result" === r.kind
                                            ? (n.endedTurnIds.add(e), e === n.runningTurnId && ee(t, n, null))
                                            : e === n.runningTurnId || n.endedTurnIds.has(e) || ee(t, n, e);
                                        return;
                                    }
                                    default:
                                        (z[r.type] ?? z.log)?.(r, s);
                                }
                            })(e, t, n));
                    },
                    onPong: () => t.heartbeat.pong(),
                    onClose: () => et(e, t),
                    onError: (e) => {
                        console.error("[conjure] ws error", e);
                    },
                });
            } catch (s) {
                if ((console.error("[conjure] ws open failed", s), t.disposed)) return;
                let r = s?.status === 403;
                ((t.accessRefusedUserId = r ? n : null),
                    $(e, "failed"),
                    r && i.h.dispatch({ type: "CONJURE_PROJECT_ACCESS_REFUSED", projectId: e }),
                    V(e, t, s instanceof Error ? s.message : "ws open failed"),
                    (t.pendingModelSettings = null),
                    (t.pendingTemplatePrep = null),
                    (0, C.Mz)(e, "Connection failed before the publish result arrived"),
                    (0, A.Fc)(e),
                    (0, N.yv)(e),
                    (0, N.OB)(e, s),
                    (0, C.BC)(e, "Connection failed before the draft arrived"),
                    (0, C.Nc)(e),
                    (0, w.Hy)(e, {
                        location: "connection",
                        code: w.xf.WS_OPEN_FAILED,
                        message: s instanceof Error ? s.message : "ws open failed",
                    }));
            }
        })(e, o));
}
function er() {
    for (let [e, t] of Array.from(G.entries()))
        t.reconnectPending ? (t.backoff.succeed(), en(e)) : t.heartbeat.expedite();
}
let es = new Map();
function ei(e, t) {
    t.debugOnDemand && t.ws.sendDebugSubscribe();
}
function eo(e) {
    let t = es.get(e) ?? 0;
    es.set(e, t + 1);
    let n = G.get(e);
    return (
        0 === t && null != n && "open" === W.get(e) && ei(e, n),
        () => {
            let t = (es.get(e) ?? 1) - 1;
            t > 0 ? es.set(e, t) : es.delete(e);
        }
    );
}
function el(e) {
    var t;
    let n = G.get(e);
    return (
        null != n &&
        ((n.disposed = !0),
        n.backoff.cancel(),
        n.heartbeat.stop(),
        (0, C.Mz)(e, "Connection closed before the publish result arrived"),
        (0, A.Fc)(e),
        (0, N.yv)(e),
        (0, C.BC)(e, "Connection closed before the draft arrived"),
        (0, C.Nc)(e),
        n.ws.close(),
        G.delete(e),
        (0, M.ng)(e),
        (t = e),
        ef.delete(t),
        v.A.releasePreviewControl(e),
        (0, y.RP)(e),
        q.delete(e),
        $(e, "closed"),
        !0)
    );
}
function ea(e, t) {
    return e?.accessRefusedUserId != null && e.accessRefusedUserId === t;
}
function ec(e) {
    let { templateId: t } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
        n = G.get(e);
    if (null == n) return void en(e, t ?? null);
    n.lastUsedAt = Date.now();
    let r = W.get(e);
    ("closed" !== r && "failed" !== r) || n.reconnectPending || ea(n, l.default.getCurrentUser()?.id) || en(e);
}
function ed(e, t, n) {
    let {
            templateId: r,
            remix: s,
            copy: i,
            clarificationAnswers: l,
            nonce: a,
        } = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {},
        c = t.trim(),
        p = null != n && n.length > 0 ? n : void 0;
    if ("" === c && null == p && !0 !== i) return !1;
    let h = (0, u.aN)(c),
        _ = {
            content: c,
            nonce: a ?? (0, o.m)(),
            attachments: p,
            templateId: r,
            remix: s,
            copy: i,
            ...(null != l ? { clarificationAnswers: l } : {}),
            ...(null != h ? { linkEmbeds: h } : {}),
        },
        f = G.get(e);
    if (null != f && ("connecting" === W.get(e) || f.reconnectPending)) return (f.pendingSends.push(_), !0);
    K(e, _);
    try {
        if (null == f) throw Error("Not connected");
        return (
            f.ws.sendUserMessage(
                _.content,
                _.nonce,
                _.attachments?.map((e) => e.id),
                {
                    templateId: _.templateId,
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
        return (null == a && (0, d.Gu)(e, t), !1);
    }
}
function eu(e, t, n) {
    let r = (0, o.m)();
    return (
        K(e, { content: t.trim(), nonce: r, attachments: null != n && n.length > 0 ? n : void 0 }),
        { nonce: r, messageKey: Y(r) }
    );
}
function ep(e, t) {
    (F.delete(t), i.h.dispatch({ type: "CONJURE_CHAT_MESSAGE_CANCELLED", projectId: e, id: Y(t), withdrawn: !0 }));
}
function eh(e) {
    let t = G.get(e);
    try {
        if (null == t) throw Error("Not connected");
        (t.ws.sendInterrupt(),
            c.A.isThinking(e) && (B.add(e), i.h.dispatch({ type: "CONJURE_CHAT_STOP_REQUESTED", projectId: e })));
    } catch (e) {
        console.error("[conjure] interrupt send failed", e);
    }
}
function e_(e, t) {
    let n = G.get(e);
    null == n
        ? console.error("[conjure] stageModelSettings with no connection \u2014 call ensureConnection first")
        : (n.pendingModelSettings = t);
}
let ef = new Map();
function eg(e) {
    let t = (0, c.b)(e);
    if (null == t) return !1;
    if (ef.get(e) === t) return !0;
    let n = G.get(e);
    return null != n && "open" === W.get(e) && (ef.set(e, t), n.ws.sendLoadHistory(t), !0);
}
let eE = null,
    eS = new Map();
function ey(e) {
    (eS.set(e, (eS.get(e) ?? 0) + 1), ec(e));
    let t = G.get(e);
    return (
        t?.helloSeen === !0 && em(t),
        () => {
            let t = (eS.get(e) ?? 1) - 1;
            t > 0 ? eS.set(e, t) : eS.delete(e);
            let n = G.get(e);
            null != n && ((n.lastUsedAt = Date.now()), t <= 0 && eT(n));
        }
    );
}
function em(e) {
    if (!e.builderAnnounced) {
        e.builderAnnounced = !0;
        try {
            e.ws.sendBuilderOpened();
        } catch (e) {
            console.error("[conjure] builder opened send failed", e);
        }
    }
}
function eT(e) {
    if (e.builderAnnounced && e.builderClosedSupported) {
        e.builderAnnounced = !1;
        try {
            e.ws.sendBuilderClosed();
        } catch (e) {
            console.error("[conjure] builder closed send failed", e);
        }
    }
}
function eO() {
    let e = Date.now();
    for (let [t, n] of Array.from(G))
        eS.has(t) || null != n.runningTurnId || n.pendingSends.length > 0 || (0, C.JP)(t) || c.A.isThinking(t)
            ? (n.lastUsedAt = e)
            : e - n.lastUsedAt >= 6e5 && el(t);
    0 === G.size && null != eE && (clearInterval(eE), (eE = null));
}
function eb(e) {
    el(e);
}
class eC extends s.Ay.Store {
    initialize() {
        this.waitFor(c.A, p.A, T.Ay, l.default);
    }
    getConnState(e) {
        return W.get(e) ?? "connecting";
    }
    isPreviewBotReady(e) {
        return q.has(e);
    }
    isAccessRefused(e, t) {
        return ea(G.get(e), t);
    }
}
let eN = new eC(i.h, {
    APP_STATE_UPDATE: function (e) {
        let { state: t } = e;
        return ("active" === t && er(), !1);
    },
    CONJURE_CHAT_CONN_STATE: function (e) {
        let { projectId: t, connState: n } = e;
        if (W.get(t) === n) return !1;
        (W.set(t, n), ("closed" === n || "failed" === n) && B.delete(t));
    },
    CONJURE_PREVIEW_BOT_READY: function (e) {
        let { projectId: t } = e;
        if (q.has(t)) return !1;
        q.add(t);
    },
    CONJURE_PROJECT_DELETE_SUCCESS: function (e) {
        let { projectId: t } = e;
        if (!el(t)) return !1;
    },
    CONJURE_PROJECTS_FETCH_SUCCESS: function (e) {
        let { projects: t } = e,
            n = l.default.getCurrentUser()?.id,
            r = new Set(t.map((e) => e.id)),
            s = !1;
        for (let [e, t] of Array.from(G.entries())) {
            let i = T.Ay.getProject(e);
            (ea(t, n) ? null != i && i.owner_user_id !== n && r.has(e) : null == i) && el(e) && (s = !0);
        }
        if (!s) return !1;
    },
    LOGOUT: function () {
        if (((0, D.j_)(), 0 === G.size)) return !1;
        for (let e of Array.from(G.keys())) el(e);
        (F.clear(), (0, D.j_)());
    },
});
