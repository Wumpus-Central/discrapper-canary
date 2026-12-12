var r = n(73153),
    l = n(587895),
    i = n(975189),
    s = n(276983),
    a = n(908276),
    o = n(260498),
    d = n(612210),
    u = n(677690),
    c = n(664619),
    p = n(722701),
    _ = n(811587),
    h = n(28883);
let f = new Map();
function g(e, t) {
    (clearTimeout(f.get(e)),
        f.delete(e),
        t?.status === "pending" &&
            f.set(
                e,
                setTimeout(() => E(e), 18e4),
            ),
        r.h.dispatch({ type: "CONJURE_PROJECT_SAFETY_RECHECK", projectId: e, recheck: t }));
}
function E(e) {
    p.A.getSafetyRecheck(e)?.status === "pending" && g(e, { status: "unavailable" });
}
let m = new Map();
function T(e, t) {
    (r.h.dispatch({ type: "CONJURE_PROJECT_PUBLISH_APPROVAL", projectId: e, approvalUrl: null }), N(e, t));
    let n = m.get(e);
    null != n && (m.delete(e), clearTimeout(n.timeout), n.reject(Error(t)));
}
let S = new Map();
function C(e, t) {
    let n = S.get(e);
    null != n && (S.delete(e), clearTimeout(n.timeout), n.reject(Error(t)));
}
let y = new Set(_.n),
    R = new Set(["activity", "automod", "widget", "bot"]);
function A(e) {
    return null != e && R.has(e) ? e : null;
}
let O = new Map();
function N(e, t) {
    let n = O.get(e);
    null != n && (O.delete(e), clearTimeout(n.timeout), n.reject(Error(t)));
}
n.d(
    t,
    {},
    {
        $C: function (e) {
            return new Promise((t, n) => {
                let r = (0, i.KY)(e);
                if (null == r) return void n(Error("Not connected"));
                C(e, "Superseded by a newer draft request");
                let l = `${Date.now()}-${Math.random().toString(36).slice(2)}`,
                    s = setTimeout(() => {
                        C(e, "Draft timed out");
                    }, 45e3);
                S.set(e, { resolve: t, reject: n, timeout: s, nonce: l });
                try {
                    r.sendDraftPatchNotes(l);
                } catch (t) {
                    (S.delete(e), clearTimeout(s), n(t instanceof Error ? t : Error("draft send failed")));
                }
            });
        },
        $N: function (e) {
            p.A.getSafetyRecheck(e)?.status === "cleared" && g(e, null);
        },
        BC: C,
        BG: function (e, t, n) {
            r.h.dispatch({ type: "CONJURE_PROJECT_PATCH_NOTES_SENT", projectId: e, sent: t });
            try {
                let r = (0, i.KY)(e);
                if (null == r) throw Error("Not connected");
                r.sendPatchNotesSent(t, n);
            } catch (t) {
                console.warn("[conjure] could not record sent patch notes", e, t);
            }
        },
        JP: function (e) {
            return m.has(e);
        },
        Mz: T,
        Nc: E,
        TV: function (e, t) {
            let n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
                { adds: l } = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {},
                s = !1;
            return new Promise((a, o) => {
                let d = (0, i.KY)(e);
                if (null == d) return void o(Error("Not connected"));
                if (m.has(e)) return void o(Error("Your app is already being added or updated"));
                let u = setTimeout(() => {
                    T(e, "Adding or updating your app timed out");
                }, 9e5);
                (m.set(e, { resolve: a, reject: o, timeout: u }),
                    (s = !0),
                    r.h.dispatch({ type: "CONJURE_PROJECT_PUBLISH_START", projectId: e, adds: l }));
                try {
                    d.sendPublish(t, n);
                } catch (t) {
                    (m.delete(e), clearTimeout(u), o(t instanceof Error ? t : Error("publish send failed")));
                }
            })
                .catch((t) => {
                    throw ((0, c.Is)(e, t instanceof Error ? t.message : "publish failed", !1), t);
                })
                .finally(() => {
                    s && r.h.dispatch({ type: "CONJURE_PROJECT_PUBLISH_SETTLE", projectId: e });
                });
        },
        dx: function (e) {
            (0, i.KY)(e)?.sendPreparePublish();
        },
        qy: {
            publish_notice(e, t) {
                let { projectId: n } = t;
                r.h.dispatch({
                    type: "CONJURE_CHAT_PUBLISH_NOTICE",
                    projectId: n,
                    id: e.id,
                    content: e.content,
                    timestamp: e.ts,
                    publishNotice: e.publish_notice,
                });
            },
        },
        rS: {
            safety_recheck(e, t) {
                let { projectId: n } = t,
                    r = (function (e) {
                        switch (e.status) {
                            case "pending":
                            case "unavailable":
                                return { status: e.status };
                            case "not_held":
                                return { status: "cleared", reason: "" };
                            case "cleared":
                            case "held":
                                return "string" == typeof e.reason ? { status: e.status, reason: e.reason } : null;
                            case "limited":
                                return "cooldown" === e.limit || "daily" === e.limit
                                    ? { status: "limited", limit: e.limit }
                                    : null;
                            default:
                                return null;
                        }
                    })(e);
                null != r && g(n, r);
            },
            publish_options(e, t) {
                let { projectId: n } = t,
                    r = O.get(n);
                if (null == r || r.nonce !== e.nonce) return;
                (O.delete(n), clearTimeout(r.timeout));
                let l = e.options;
                !0 !== e.ok ||
                null == l ||
                !Array.isArray(l.destinations) ||
                0 === l.destinations.length ||
                l.destinations.length > 7 ||
                l.destinations.some(
                    (e) =>
                        "string" != typeof e?.id ||
                        0 === e.id.length ||
                        e.id.length > 100 ||
                        "string" != typeof e.label ||
                        0 === e.label.length ||
                        e.label.length > 100,
                ) ||
                new Set(
                    l.destinations.map((e) => {
                        let { id: t } = e;
                        return t;
                    }),
                ).size !== l.destinations.length ||
                !l.destinations.some((e) => {
                    let { id: t } = e;
                    return t === l.selected_destination_id;
                })
                    ? r.reject(Error(e.error ?? "Could not load where to add your app. Try again."))
                    : r.resolve(l);
            },
            async publish_approval_required(e, t) {
                let { projectId: l } = t;
                if ((0, h.dd)(e.approval_url, e.approval_kind)) {
                    if (p.A.getPublishApprovalUrl(l) === e.approval_url) return;
                    let t = "string" == typeof e.approval_title ? e.approval_title : void 0,
                        i = "string" == typeof e.approval_body ? e.approval_body : void 0,
                        s = null == t && null == i ? void 0 : { title: t, body: i };
                    r.h.dispatch({
                        type: "CONJURE_PROJECT_PUBLISH_APPROVAL",
                        projectId: l,
                        approvalUrl: e.approval_url,
                        approvalCopy: s,
                    });
                    let { promptPublishApproval: a } = await Promise.all([n.e(241989), n.e(574246)]).then(
                        n.bind(n, 200389),
                    );
                    a(e.approval_url, s);
                }
            },
            publish_progress(e, t) {
                let { projectId: n } = t;
                if (!y.has(e.stage)) return;
                let l = Number.isFinite(e.stage_elapsed_ms) ? Math.max(0, e.stage_elapsed_ms) : 0;
                ("approval" !== e.stage &&
                    r.h.dispatch({ type: "CONJURE_PROJECT_PUBLISH_APPROVAL", projectId: n, approvalUrl: null }),
                    r.h.dispatch({
                        type: "CONJURE_PROJECT_PUBLISH_PROGRESS",
                        projectId: n,
                        progress: { stage: e.stage, stageStartedAt: Date.now() - l },
                    }));
            },
            publish_cta(e, t) {
                let { projectId: n } = t;
                null != e.publish_cta &&
                    r.h.dispatch({
                        type: "CONJURE_CHAT_TURN_PATCH",
                        projectId: n,
                        turnId: e.turn_id,
                        patch: {
                            publishCta: {
                                surface: A(e.publish_cta.surface),
                                reason: "new_ui" === e.publish_cta.reason ? "new_ui" : "first_publish",
                            },
                        },
                    });
            },
            publish_status(e, t) {
                let { projectId: n } = t;
                r.h.dispatch({
                    type: "CONJURE_PROJECT_PUBLISH_STATUS_UPDATE",
                    projectId: n,
                    publishState: e.publish_state,
                    surface: A(e.surface),
                    previewAppChannels: Array.isArray(e.preview_app_channels)
                        ? e.preview_app_channels.filter((e) => "string" == typeof e)
                        : [],
                    newAppChannels: Array.isArray(e.new_app_channels)
                        ? e.new_app_channels.filter((e) => "string" == typeof e)
                        : [],
                    previewDevicePermissions: Array.isArray(e.preview_device_permissions)
                        ? e.preview_device_permissions.filter(s.de)
                        : [],
                    publishedRevision: "number" == typeof e.published_revision ? e.published_revision : null,
                    publishedAt: "string" == typeof e.published_at ? e.published_at : null,
                    publishing: !0 === e.publishing,
                    patchNotesSent: Array.isArray(e.patch_notes_sent)
                        ? e.patch_notes_sent.flatMap((e) =>
                              "number" == typeof e?.published_revision &&
                              "string" == typeof e.guild_id &&
                              "string" == typeof e.channel_id &&
                              "string" == typeof e.message_id
                                  ? [
                                        {
                                            publishedRevision: e.published_revision,
                                            guildId: e.guild_id,
                                            channelId: e.channel_id,
                                            messageId: e.message_id,
                                        },
                                    ]
                                  : [],
                          )
                        : void 0,
                    newUiUnpublished: !0 === e.new_ui_unpublished,
                    safetyHold: !0 === e.safety_hold,
                    externalApp: "string" == typeof e.external_app ? e.external_app : null,
                    externalAppDisabled: !0 === e.external_app_disabled,
                    externalAppTitle: "string" == typeof e.external_app_title ? e.external_app_title : null,
                    externalAppBody: "string" == typeof e.external_app_body ? e.external_app_body : null,
                    voiceChannelPin: (0, u.O_)(e.voice_channel_pin),
                    views: (0, d.s)(e),
                    pendingChangesSummary: Array.isArray(e.pending_changes_summary)
                        ? e.pending_changes_summary.filter((e) => "string" == typeof e)
                        : [],
                    pendingChangesSummaryLoading: !0 === e.pending_changes_summary_loading,
                });
            },
            publish_result(e, t) {
                let { projectId: n } = t;
                r.h.dispatch({ type: "CONJURE_PROJECT_PUBLISH_APPROVAL", projectId: n, approvalUrl: null });
                let i = m.get(n);
                (m.delete(n),
                    null != i && (clearTimeout(i.timeout), i.resolve(e)),
                    !0 !== e.ok
                        ? (0, c.Is)(n, e.error ?? "publish_result not ok", !1)
                        : (function (e) {
                              let t = o.Ay.getProject(e),
                                  n = p.A.getPublishStatus(e)?.previewDevicePermissions;
                              if (t?.install_scope !== "user" || "" === t.application_id || null == n) return;
                              let r = t.application_id;
                              (0, a.Ay)({
                                  applicationId: r,
                                  appName: l.A.getApplication(r)?.name ?? t.name,
                                  iframeId: null,
                                  permissions: n,
                              });
                          })(n));
            },
            patch_notes_draft(e, t) {
                let { projectId: n } = t,
                    r = S.get(n);
                null != r && r.nonce === e.nonce && (S.delete(n), clearTimeout(r.timeout), r.resolve(e));
            },
        },
        xQ: function (e) {
            return new Promise((t, n) => {
                let r = (0, i.KY)(e);
                if (null == r) return n(Error("Not connected"));
                if (!r.supportsPublishOptions)
                    return void t({
                        destinations: [{ id: "conjuring", label: "Conjuring" }],
                        selected_destination_id: "conjuring",
                    });
                N(e, "Replaced by a newer request");
                let l = `${Date.now()}-${Math.random().toString(36).slice(2)}`,
                    s = setTimeout(() => N(e, "Could not load where to add your app. Try again."), 15e3);
                O.set(e, { resolve: t, reject: n, timeout: s, nonce: l });
                try {
                    r.sendPublishOptions(l);
                } catch {
                    N(e, "Could not load where to add your app. Try again.");
                }
            });
        },
        zu: function (e) {
            if (p.A.getSafetyRecheck(e)?.status === "pending") return;
            let t = (0, i.b4)(e, "safety recheck", (e) => e.sendSafetyRecheck());
            g(e, t ? { status: "pending" } : { status: "unavailable" });
        },
    },
);
