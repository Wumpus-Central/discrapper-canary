(n(323874),
    n(14289),
    n(35956),
    n.d(
        t,
        {},
        {
            u: class {
                socket = null;
                supportsPublishOptions = !1;
                open(e) {
                    let {
                        url: t,
                        ticket: n,
                        templateId: r,
                        builder: s = !1,
                        onEvent: i,
                        onPong: o,
                        onClose: l,
                        onError: a,
                    } = e;
                    this.close();
                    let c = t.replace(/^https:/i, "wss:").replace(/^http:/i, "ws:"),
                        d = new URLSearchParams({
                            ticket: n,
                            debug: "on_demand",
                            preview_add_bot_prompt: "1",
                            ...(null != r ? { template: r } : {}),
                            builder: s ? "1" : "0",
                        }),
                        u = new WebSocket(`${c}/agent/ws?${d}`);
                    ((this.socket = u),
                        u.addEventListener("message", (e) => {
                            let t;
                            if (this.socket === u) {
                                if ("pong" === e.data) return void o?.();
                                try {
                                    t = JSON.parse(e.data);
                                } catch (e) {
                                    console.error("[conjure] ws frame parse failed", e);
                                    return;
                                }
                                ("hello" === t.type && (this.supportsPublishOptions = !0 === t.publish_options), i(t));
                            }
                        }),
                        u.addEventListener("error", (e) => {
                            this.socket === u && a?.(e);
                        }),
                        u.addEventListener("close", () => {
                            this.socket === u && l?.();
                        }));
                }
                sendPublishScheduleMessage(e) {
                    if (null == this.socket || this.socket.readyState !== WebSocket.OPEN)
                        throw Error("WebSocket not open");
                    this.socket.send(JSON.stringify(e));
                }
                sendPublishEval(e) {
                    if (null == this.socket || this.socket.readyState !== WebSocket.OPEN)
                        throw Error("WebSocket not open");
                    this.socket.send(JSON.stringify(e));
                }
                sendUserMessage(e, t, n) {
                    let {
                        templateId: r,
                        remix: s,
                        copy: i,
                        clarificationAnswers: o,
                        linkEmbeds: l,
                    } = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
                    if (null == this.socket || this.socket.readyState !== WebSocket.OPEN)
                        throw Error("WebSocket not open");
                    this.socket.send(
                        JSON.stringify({
                            type: "user_message",
                            content: e,
                            nonce: t,
                            attachment_ids: n,
                            template_id: r,
                            remix: s,
                            copy: i,
                            clarification_answers: o,
                            link_embeds: l,
                        }),
                    );
                }
                sendUpstreamTicketAck(e, t, n) {
                    if (null == this.socket || this.socket.readyState !== WebSocket.OPEN)
                        throw Error("WebSocket not open");
                    this.socket.send(JSON.stringify({ type: "upstream_ticket_ack", id: e, ticket: t, error: n }));
                }
                sendRetryRemix() {
                    if (null == this.socket || this.socket.readyState !== WebSocket.OPEN)
                        throw Error("WebSocket not open");
                    this.socket.send(JSON.stringify({ type: "retry_remix" }));
                }
                sendInterrupt() {
                    if (null == this.socket || this.socket.readyState !== WebSocket.OPEN)
                        throw Error("WebSocket not open");
                    this.socket.send(JSON.stringify({ type: "interrupt" }));
                }
                sendQueuedMessageAction(e, t) {
                    if (null == this.socket || this.socket.readyState !== WebSocket.OPEN)
                        throw Error("WebSocket not open");
                    this.socket.send(JSON.stringify({ type: `${e}_queued_message`, id: t }));
                }
                sendSafetyRecheck() {
                    if (null == this.socket || this.socket.readyState !== WebSocket.OPEN) throw Error("Not connected");
                    this.socket.send(JSON.stringify({ type: "request_safety_recheck" }));
                }
                sendPublishOptions(e) {
                    if (null == this.socket || this.socket.readyState !== WebSocket.OPEN) throw Error("Not connected");
                    this.socket.send(JSON.stringify({ type: "publish_options", nonce: e }));
                }
                sendPublish(e) {
                    let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
                    if (null == this.socket || this.socket.readyState !== WebSocket.OPEN)
                        throw Error("WebSocket not open");
                    this.socket.send(
                        JSON.stringify({
                            type: "publish",
                            destination_id: e,
                            ...(!0 === t.appChannelsPrivate ? { app_channels_private: !0 } : {}),
                            ...(null != t.viewMounts ? { view_mounts: t.viewMounts } : {}),
                        }),
                    );
                }
                sendPreparePublish() {
                    null != this.socket &&
                        this.socket.readyState === WebSocket.OPEN &&
                        this.socket.send(JSON.stringify({ type: "prepare_publish" }));
                }
                sendDraftPatchNotes(e) {
                    if (null == this.socket || this.socket.readyState !== WebSocket.OPEN)
                        throw Error("WebSocket not open");
                    this.socket.send(JSON.stringify({ type: "draft_patch_notes", nonce: e }));
                }
                sendVoiceChannelPinOutcome(e) {
                    if (null == this.socket || this.socket.readyState !== WebSocket.OPEN)
                        throw Error("WebSocket not open");
                    this.socket.send(
                        JSON.stringify({
                            type: "voice_channel_pin_outcome",
                            status: e.status,
                            ...("pinned" === e.status ? { channel_id: e.channelId } : {}),
                        }),
                    );
                }
                sendPatchNotesSent(e, t) {
                    if (null == this.socket || this.socket.readyState !== WebSocket.OPEN)
                        throw Error("WebSocket not open");
                    this.socket.send(
                        JSON.stringify({
                            type: "patch_notes_sent",
                            published_revision: e.publishedRevision,
                            guild_id: e.guildId,
                            channel_id: e.channelId,
                            message_id: e.messageId,
                            ...(null != t ? { source_sha: t } : {}),
                        }),
                    );
                }
                sendLiveReload(e) {
                    if (null == this.socket || this.socket.readyState !== WebSocket.OPEN)
                        throw Error("WebSocket not open");
                    this.socket.send(JSON.stringify({ type: "set_live_reload", enabled: e }));
                }
                sendOverlayBackgroundBlur(e) {
                    if (null == this.socket || this.socket.readyState !== WebSocket.OPEN)
                        throw Error("WebSocket not open");
                    this.socket.send(JSON.stringify({ type: "set_overlay_background_blur", enabled: e }));
                }
                sendPrepareTemplate(e) {
                    if (null == this.socket || this.socket.readyState !== WebSocket.OPEN)
                        throw Error("WebSocket not open");
                    this.socket.send(JSON.stringify({ type: "prepare_template", template_id: e }));
                }
                sendModelSettings(e) {
                    if (null == this.socket || this.socket.readyState !== WebSocket.OPEN)
                        throw Error("WebSocket not open");
                    this.socket.send(JSON.stringify({ type: "set_model_settings", settings: e }));
                }
                sendPing() {
                    if (null != this.socket && this.socket.readyState === WebSocket.OPEN)
                        try {
                            this.socket.send("ping");
                        } catch {}
                }
                sendLoadHistory(e) {
                    null != this.socket &&
                        this.socket.readyState === WebSocket.OPEN &&
                        this.socket.send(JSON.stringify({ type: "load_history", cursor: e }));
                }
                sendDebugSubscribe() {
                    null != this.socket &&
                        this.socket.readyState === WebSocket.OPEN &&
                        this.socket.send(JSON.stringify({ type: "debug_subscribe" }));
                }
                sendRefreshBrowserSessions() {
                    null != this.socket &&
                        this.socket.readyState === WebSocket.OPEN &&
                        this.socket.send(JSON.stringify({ type: "refresh_browser_sessions" }));
                }
                sendDebugStatusRequest() {
                    if (null == this.socket || this.socket.readyState !== WebSocket.OPEN)
                        throw Error("WebSocket not open");
                    this.socket.send(JSON.stringify({ type: "debug_status_request" }));
                }
                sendForceCompaction() {
                    let e = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
                    if (null == this.socket || this.socket.readyState !== WebSocket.OPEN)
                        throw Error("WebSocket not open");
                    this.socket.send(
                        JSON.stringify({ type: "force_compaction", ...(e ? { settle_pending: !0 } : {}) }),
                    );
                }
                sendUndoContextSwitch(e) {
                    if (null == this.socket || this.socket.readyState !== WebSocket.OPEN)
                        throw Error("WebSocket not open");
                    this.socket.send(JSON.stringify({ type: "undo_context_switch", id: e }));
                }
                sendSmartContext(e) {
                    if (null == this.socket || this.socket.readyState !== WebSocket.OPEN)
                        throw Error("WebSocket not open");
                    this.socket.send(JSON.stringify({ type: "set_smart_context", enabled: e }));
                }
                sendDownstreamUpdates(e) {
                    if (null == this.socket || this.socket.readyState !== WebSocket.OPEN)
                        throw Error("WebSocket not open");
                    this.socket.send(JSON.stringify({ type: "set_downstream_updates", enabled: e }));
                }
                sendHostAccess(e) {
                    if (null == this.socket || this.socket.readyState !== WebSocket.OPEN)
                        throw Error("WebSocket not open");
                    this.socket.send(JSON.stringify(e));
                }
                sendBuilderOpened() {
                    if (null == this.socket || this.socket.readyState !== WebSocket.OPEN)
                        throw Error("WebSocket not open");
                    this.socket.send(JSON.stringify({ type: "builder_opened" }));
                }
                sendPreviewBotAnswer(e, t) {
                    let n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
                    if (null == this.socket || this.socket.readyState !== WebSocket.OPEN)
                        throw Error("WebSocket not open");
                    this.socket.send(
                        JSON.stringify({
                            type: "preview_bot_answer",
                            id: e,
                            answer: t,
                            ...(n.length > 0 ? { allowed: n } : {}),
                        }),
                    );
                }
                sendRestartSandbox() {
                    if (null == this.socket || this.socket.readyState !== WebSocket.OPEN)
                        throw Error("WebSocket not open");
                    this.socket.send(JSON.stringify({ type: "restart_sandbox" }));
                }
                sendDebugGitInfoRequest() {
                    let e = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
                    if (null == this.socket || this.socket.readyState !== WebSocket.OPEN)
                        throw Error("WebSocket not open");
                    this.socket.send(JSON.stringify({ type: "debug_git_info_request", ...(e ? { lite: !0 } : {}) }));
                }
                sendRestartAgent(e) {
                    if (null == this.socket || this.socket.readyState !== WebSocket.OPEN)
                        throw Error("WebSocket not open");
                    this.socket.send(JSON.stringify({ type: "restart_agent", clear_alarm: e }));
                }
                sendCaptureAck(e, t, n, r) {
                    if (null != this.socket && this.socket.readyState === WebSocket.OPEN)
                        try {
                            this.socket.send(
                                JSON.stringify({ type: "capture_ack", id: e, status: t, code: n, message: r }),
                            );
                        } catch {}
                }
                sendControlAck(e, t, n, r) {
                    if (null != this.socket && this.socket.readyState === WebSocket.OPEN)
                        try {
                            this.socket.send(
                                JSON.stringify({ type: "control_ack", id: e, status: t, response: n, message: r }),
                            );
                        } catch {}
                }
                close() {
                    ((this.supportsPublishOptions = !1), this.socket?.close(), (this.socket = null));
                }
            },
        },
    ));
