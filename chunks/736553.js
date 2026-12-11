(s(323874),
    s(14289),
    s(35956),
    s.d(
        t,
        {},
        {
            u: class {
                socket = null;
                supportsPublishOptions = !1;
                open(e) {
                    let {
                        url: t,
                        ticket: s,
                        templateId: o,
                        builder: i = !1,
                        onEvent: n,
                        onPong: r,
                        onClose: c,
                        onError: h,
                    } = e;
                    this.close();
                    let k = t.replace(/^https:/i, "wss:").replace(/^http:/i, "ws:"),
                        d = new URLSearchParams({
                            ticket: s,
                            debug: "on_demand",
                            ...(null != o ? { template: o } : {}),
                            builder: i ? "1" : "0",
                        }),
                        a = new WebSocket(`${k}/agent/ws?${d}`);
                    ((this.socket = a),
                        a.addEventListener("message", (e) => {
                            let t;
                            if (this.socket === a) {
                                if ("pong" === e.data) return void r?.();
                                try {
                                    t = JSON.parse(e.data);
                                } catch (e) {
                                    console.error("[conjure] ws frame parse failed", e);
                                    return;
                                }
                                ("hello" === t.type && (this.supportsPublishOptions = !0 === t.publish_options), n(t));
                            }
                        }),
                        a.addEventListener("error", (e) => {
                            this.socket === a && h?.(e);
                        }),
                        a.addEventListener("close", () => {
                            this.socket === a && c?.();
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
                sendUserMessage(e, t, s) {
                    let {
                        templateId: o,
                        remix: i,
                        copy: n,
                        clarificationAnswers: r,
                        linkEmbeds: c,
                    } = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
                    if (null == this.socket || this.socket.readyState !== WebSocket.OPEN)
                        throw Error("WebSocket not open");
                    this.socket.send(
                        JSON.stringify({
                            type: "user_message",
                            content: e,
                            nonce: t,
                            attachment_ids: s,
                            template_id: o,
                            remix: i,
                            copy: n,
                            clarification_answers: r,
                            link_embeds: c,
                        }),
                    );
                }
                sendUpstreamTicketAck(e, t, s) {
                    if (null == this.socket || this.socket.readyState !== WebSocket.OPEN)
                        throw Error("WebSocket not open");
                    this.socket.send(JSON.stringify({ type: "upstream_ticket_ack", id: e, ticket: t, error: s }));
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
                sendCaptureCover(e) {
                    if (null == this.socket || this.socket.readyState !== WebSocket.OPEN) throw Error("Not connected");
                    this.socket.send(JSON.stringify({ type: "capture_cover", nonce: e }));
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
                            ...(null != t.removedAppChannelIds && t.removedAppChannelIds.length > 0
                                ? { removed_app_channel_ids: t.removedAppChannelIds }
                                : {}),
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
                sendBuilderClosed() {
                    if (null == this.socket || this.socket.readyState !== WebSocket.OPEN)
                        throw Error("WebSocket not open");
                    this.socket.send(JSON.stringify({ type: "builder_closed" }));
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
                sendCaptureAck(e, t, s, o) {
                    if (null != this.socket && this.socket.readyState === WebSocket.OPEN)
                        try {
                            this.socket.send(
                                JSON.stringify({ type: "capture_ack", id: e, status: t, code: s, message: o }),
                            );
                        } catch {}
                }
                sendControlAck(e, t, s, o) {
                    if (null != this.socket && this.socket.readyState === WebSocket.OPEN)
                        try {
                            this.socket.send(
                                JSON.stringify({ type: "control_ack", id: e, status: t, response: s, message: o }),
                            );
                        } catch {}
                }
                close() {
                    ((this.supportsPublishOptions = !1), this.socket?.close(), (this.socket = null));
                }
            },
        },
    ));
