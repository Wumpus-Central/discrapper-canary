var r = n(73153),
    l = n(975189),
    s = n(233470),
    i = n(385081),
    a = n(187308),
    o = n(215380),
    d = n(146587);
let c = { location: "connection", code: i.xf.SEND_FAILED },
    u = { location: "agent", code: i.xf.AGENT_ERROR };
function p(e, t) {
    let n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : c;
    (r.h.dispatch({
        type: "CONJURE_CHAT_STEP_APPEND",
        projectId: e,
        step: { type: "step", kind: "terminal_error", message: t },
    }),
        (0, i.Hy)(e, { ...n, message: t }));
}
function _(e, t) {
    r.h.dispatch({ type: "CONJURE_CHAT_STEP_APPEND", projectId: e, turnId: t.turn_id, step: t });
}
function h(e, t) {
    let { projectId: n } = t;
    (_(n, e),
        (0, i.Hy)(n, {
            ...g[e.kind],
            message: e.message,
            details: "build_error" === e.kind ? e.stderr_tail : void 0,
            turnId: e.turn_id,
        }));
}
function f(e, t) {
    let { projectId: n } = t;
    (r.h.dispatch({ type: "CONJURE_CHAT_PROJECT_EVENT", projectId: n, event: e }),
        "app_channel_deleted" !== e.type &&
            "remixed" !== e.type &&
            "voice_channel_pin" !== e.type &&
            "upstream_update_notice" !== e.type &&
            "staff_notice" !== e.type &&
            (0, s.GO)(n));
}
let g = {
        build_error: { location: "build", code: i.xf.BUILD_FAILED },
        healthcheck_failed: { location: "healthcheck", code: i.xf.HEALTHCHECK_FAILED },
        error: { location: "agent", code: i.xf.AGENT_ERROR },
    },
    E = { received: !0, steered: !0, queued: !0, restarting: !0, answered: !0 };
n.d(
    t,
    {},
    {
        Gu: p,
        NW: {
            message_disposition(e, t) {
                var n;
                let { projectId: l } = t;
                ((n = e.disposition),
                    Object.prototype.hasOwnProperty.call(E, n) &&
                        r.h.dispatch({
                            type: "CONJURE_CHAT_MESSAGE_DISPOSITION",
                            projectId: l,
                            id: e.id,
                            activeTurnId: e.active_turn_id,
                            disposition: e.disposition,
                            ...(null != e.queue_reply ? { queueReply: e.queue_reply } : {}),
                        }));
            },
            setup_request_canceled(e, t) {
                let { projectId: n } = t;
                r.h.dispatch({ type: "CONJURE_CHAT_SETUP_REQUEST_CANCELED", projectId: n, id: e.id });
            },
            message_cancelled(e, t) {
                let { projectId: n } = t;
                r.h.dispatch({ type: "CONJURE_CHAT_MESSAGE_CANCELLED", projectId: n, id: e.id });
            },
            app_removed: f,
            bot_removed: f,
            preview_bot_removed: f,
            app_channel_deleted: f,
            remixed: f,
            voice_channel_pin: f,
            upstream_update_notice: f,
            staff_notice: f,
            side_reply(e, t) {
                let { projectId: n } = t;
                r.h.dispatch({
                    type: "CONJURE_CHAT_SIDE_REPLY",
                    projectId: n,
                    id: e.id,
                    inReplyTo: e.in_reply_to,
                    content: e.content,
                    timestamp: e.ts,
                    attachments: e.attachments,
                });
            },
            source_checkpoint(e, t) {
                let { projectId: n } = t;
                r.h.dispatch({
                    type: "CONJURE_CHAT_SOURCE_CHECKPOINT",
                    projectId: n,
                    turnId: e.turn_id,
                    sourceSha: e.source_sha,
                });
            },
            turn_notification(e, t) {
                let { projectId: n } = t;
                r.h.dispatch({ type: "CONJURE_TURN_NOTIFICATION", projectId: n, body: e.summary, nonce: e.nonce });
            },
            turn_released(e, t) {
                let { projectId: n } = t;
                r.h.dispatch({ type: "CONJURE_CHAT_TURN_RELEASED", projectId: n, turnId: e.turn_id });
            },
            provisional_todo(e, t) {
                let { projectId: n } = t;
                r.h.dispatch({ type: "CONJURE_CHAT_PROVISIONAL_TODO", projectId: n, turnId: e.turn_id, text: e.text });
            },
        },
        OA: _,
        Un: {
            reaction(e, t) {
                let { projectId: n } = t,
                    l = (0, a.xN)(e);
                null != e.message_id &&
                    null != l &&
                    r.h.dispatch({
                        type: "CONJURE_CHAT_MESSAGE_REACTION",
                        projectId: n,
                        id: e.message_id,
                        reaction: l,
                    });
            },
            reply(e, t) {
                let { projectId: n } = t,
                    l = e.message ?? "";
                "" !== l
                    ? r.h.dispatch({
                          type: "CONJURE_CHAT_TURN_PATCH",
                          projectId: n,
                          turnId: e.turn_id,
                          patch: { content: l, kind: "message" },
                      })
                    : p(n, d.intl.string(o.default["913RMa"]), u);
            },
            thinking_lifecycle(e, t) {
                let { projectId: n } = t,
                    { phase: l, session: s, seq: i, ticks: a, elapsed_ms: o, text: d } = e;
                null != l &&
                    null != i &&
                    null != s &&
                    r.h.dispatch({
                        type: "CONJURE_CHAT_THINKING_SET",
                        projectId: n,
                        activity: { phase: l, session: s, seq: i, ticks: a ?? 0, elapsedMs: o ?? 0, text: d ?? "" },
                    });
            },
            compaction(e, t) {
                let { projectId: n } = t;
                ("start" === e.phase || "end" === e.phase) &&
                    r.h.dispatch({
                        type: "CONJURE_CHAT_COMPACTING_SET",
                        projectId: n,
                        compacting: "start" === e.phase,
                    });
            },
            retry(e, t) {
                let { projectId: n } = t,
                    { turn_id: l, seq: s } = e;
                if ("start" === e.phase && null != e.attempt) {
                    let t = e.backoff_ms ?? 0;
                    r.h.dispatch({
                        type: "CONJURE_CHAT_RETRY_SET",
                        projectId: n,
                        retry: { attempt: e.attempt, backoffMs: t, retryAt: performance.now() + t, turnId: l, seq: s },
                        turnId: l,
                        seq: s,
                    });
                } else
                    "end" === e.phase &&
                        r.h.dispatch({ type: "CONJURE_CHAT_RETRY_SET", projectId: n, retry: null, turnId: l, seq: s });
            },
            saving(e, t) {
                let { projectId: n } = t;
                ("start" === e.phase || "end" === e.phase) &&
                    r.h.dispatch({ type: "CONJURE_CHAT_SAVING_SET", projectId: n, saving: "start" === e.phase });
            },
            todos(e, t) {
                let { projectId: n } = t,
                    l = e.items ?? [];
                l.length > 0 &&
                    (r.h.dispatch({
                        type: "CONJURE_CHAT_TURN_PATCH",
                        projectId: n,
                        turnId: e.turn_id,
                        patch: { todos: l },
                    }),
                    _(n, e));
            },
            plan_proposed(e, t) {
                let { projectId: n } = t;
                null != e.proposal
                    ? r.h.dispatch({
                          type: "CONJURE_CHAT_TURN_PATCH",
                          projectId: n,
                          turnId: e.turn_id,
                          patch: { proposal: e.proposal, kind: "proposal" },
                      })
                    : p(n, d.intl.string(o.default["0+RUWx"]), u);
            },
            ideas(e, t) {
                let { projectId: n } = t;
                null != e.ideas &&
                    e.ideas.length > 0 &&
                    r.h.dispatch({
                        type: "CONJURE_CHAT_TURN_PATCH",
                        projectId: n,
                        turnId: e.turn_id,
                        patch: { ideas: e.ideas },
                    });
            },
            restore_proposal(e, t) {
                let { projectId: n } = t;
                null != e.restore_proposal &&
                    r.h.dispatch({
                        type: "CONJURE_CHAT_TURN_PATCH",
                        projectId: n,
                        turnId: e.turn_id,
                        patch: { restoreProposal: e.restore_proposal },
                    });
            },
            server_change(e, t) {
                let { projectId: n } = t;
                null != e.server_change &&
                    r.h.dispatch({
                        type: "CONJURE_CHAT_TURN_PATCH",
                        projectId: n,
                        turnId: e.turn_id,
                        patch: { serverChange: e.server_change },
                    });
            },
            discord_access_request(e, t) {
                let { projectId: n } = t;
                null != e.discord_access_request &&
                    r.h.dispatch({
                        type: "CONJURE_CHAT_TURN_PATCH",
                        projectId: n,
                        turnId: e.turn_id,
                        patch: { discordAccessRequest: e.discord_access_request },
                    });
            },
            publish_schedule_proposal(e, t) {
                let { projectId: n } = t;
                null != e.publish_schedule_proposal &&
                    r.h.dispatch({
                        type: "CONJURE_CHAT_TURN_PATCH",
                        projectId: n,
                        turnId: e.turn_id,
                        patch: { publishScheduleProposal: e.publish_schedule_proposal },
                    });
            },
            clarification(e, t) {
                let { projectId: n } = t;
                null != e.clarification &&
                    (e.clarification.questions?.length ?? 0) > 0 &&
                    r.h.dispatch({
                        type: "CONJURE_CHAT_TURN_PATCH",
                        projectId: n,
                        turnId: e.turn_id,
                        patch: { clarification: e.clarification, ...(null != e.ts ? { clarificationAt: e.ts } : {}) },
                    });
            },
            attachment(e, t) {
                let { projectId: n } = t;
                null != e.attachments &&
                    e.attachments.length > 0 &&
                    r.h.dispatch({
                        type: "CONJURE_CHAT_TURN_PATCH",
                        projectId: n,
                        turnId: e.turn_id,
                        patch: { attachments: e.attachments },
                    });
            },
            collect_secrets(e, t) {
                let { projectId: n } = t,
                    l = e.fields ?? [];
                l.length > 0 &&
                    r.h.dispatch({
                        type: "CONJURE_CHAT_TURN_PATCH",
                        projectId: n,
                        turnId: e.turn_id,
                        patch: {
                            secretRequest: {
                                request_id: e.request_id,
                                fields: l,
                                note: e.note,
                                copy_values: e.copy_values,
                            },
                        },
                    });
            },
            collect_settings(e, t) {
                let { projectId: n } = t;
                r.h.dispatch({
                    type: "CONJURE_CHAT_TURN_PATCH",
                    projectId: n,
                    turnId: e.turn_id,
                    patch: { settingsRequest: { keys: e.keys, note: e.note } },
                });
            },
            awaiting_user(e, t) {
                let { projectId: n } = t;
                "secrets" === e.action &&
                    r.h.dispatch({
                        type: "CONJURE_CHAT_TURN_PATCH",
                        projectId: n,
                        turnId: e.turn_id,
                        patch: { awaitingUser: { action: e.action } },
                    });
            },
            intake(e, t) {
                let { projectId: n } = t;
                null != e.intake &&
                    (e.intake.questions?.length ?? 0) > 0 &&
                    r.h.dispatch({
                        type: "CONJURE_CHAT_TURN_PATCH",
                        projectId: n,
                        turnId: e.turn_id,
                        patch: { intake: e.intake },
                    });
            },
            usage(e, t) {
                let { projectId: n } = t;
                null != e.turn &&
                    null != e.project &&
                    r.h.dispatch({ type: "CONJURE_CHAT_USAGE_SET", projectId: n, turn: e.turn, project: e.project });
            },
            build_error: h,
            healthcheck_failed: h,
            error: h,
        },
        tp: function (e, t, n) {
            try {
                let r = (0, l.KY)(e);
                if (null == r) throw Error("Not connected");
                r.sendQueuedMessageAction(n, t);
            } catch (e) {
                console.error(`[conjure] ${n} queued message failed`, e);
            }
        },
    },
);
