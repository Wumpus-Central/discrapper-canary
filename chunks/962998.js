var i = n(73153),
    r = n(587895),
    l = n(975189),
    a = n(276983),
    s = n(908276),
    o = n(260498),
    p = n(612210),
    u = n(677690),
    d = n(664619),
    c = n(722701),
    _ = n(811587),
    h = n(28883);
let g = new Map();
function f(e, t) {
    (clearTimeout(g.get(e)),
        g.delete(e),
        t?.status === "pending" &&
            g.set(
                e,
                setTimeout(() => y(e), 18e4),
            ),
        i.h.dispatch({ type: "CONJURE_PROJECT_SAFETY_RECHECK", projectId: e, recheck: t }));
}
function y(e) {
    c.A.getSafetyRecheck(e)?.status === "pending" && f(e, { status: "unavailable" });
}
let b = new Map();
function E(e, t) {
    (i.h.dispatch({ type: "CONJURE_PROJECT_PUBLISH_APPROVAL", projectId: e, approvalUrl: null }), w(e, t));
    let n = b.get(e);
    null != n && (b.delete(e), clearTimeout(n.timeout), n.reject(Error(t)));
}
let m = new Map();
function A(e, t) {
    let n = m.get(e);
    null != n && (m.delete(e), clearTimeout(n.timeout), n.reject(Error(t)));
}
let P = new Set(_.n),
    v = new Set(["activity", "automod", "widget", "bot"]);
function R(e) {
    return null != e && v.has(e) ? e : null;
}
let C = new Map();
function w(e, t) {
    let n = C.get(e);
    null != n && (C.delete(e), clearTimeout(n.timeout), n.reject(Error(t)));
}
n.d(
    t,
    {},
    {
        $C: function (e) {
            return new Promise((t, n) => {
                let i = (0, l.KY)(e);
                if (null == i) return void n(Error("Not connected"));
                A(e, "Superseded by a newer draft request");
                let r = `${Date.now()}-${Math.random().toString(36).slice(2)}`,
                    a = setTimeout(() => {
                        A(e, "Draft timed out");
                    }, 45e3);
                m.set(e, { resolve: t, reject: n, timeout: a, nonce: r });
                try {
                    i.sendDraftPatchNotes(r);
                } catch (t) {
                    (m.delete(e), clearTimeout(a), n(t instanceof Error ? t : Error("draft send failed")));
                }
            });
        },
        $N: function (e) {
            c.A.getSafetyRecheck(e)?.status === "cleared" && f(e, null);
        },
        BC: A,
        BG: function (e, t, n) {
            i.h.dispatch({ type: "CONJURE_PROJECT_PATCH_NOTES_SENT", projectId: e, sent: t });
            try {
                let i = (0, l.KY)(e);
                if (null == i) throw Error("Not connected");
                i.sendPatchNotesSent(t, n);
            } catch (t) {
                console.warn("[conjure] could not record sent patch notes", e, t);
            }
        },
        JP: function (e) {
            return b.has(e);
        },
        Mz: E,
        Nc: y,
        TV: function (e, t) {
            let n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
                { adds: r } = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {},
                a = !1;
            return new Promise((s, o) => {
                let p = (0, l.KY)(e);
                if (null == p) return void o(Error("Not connected"));
                if (b.has(e)) return void o(Error("Your app is already being added or updated"));
                let u = setTimeout(() => {
                    E(e, "Adding or updating your app timed out");
                }, 9e5);
                (b.set(e, { resolve: s, reject: o, timeout: u }),
                    (a = !0),
                    i.h.dispatch({ type: "CONJURE_PROJECT_PUBLISH_START", projectId: e, adds: r }));
                try {
                    p.sendPublish(t, n);
                } catch (t) {
                    (b.delete(e), clearTimeout(u), o(t instanceof Error ? t : Error("publish send failed")));
                }
            })
                .catch((t) => {
                    throw ((0, d.Is)(e, t instanceof Error ? t.message : "publish failed", !1), t);
                })
                .finally(() => {
                    a && i.h.dispatch({ type: "CONJURE_PROJECT_PUBLISH_SETTLE", projectId: e });
                });
        },
        dx: function (e) {
            (0, l.KY)(e)?.sendPreparePublish();
        },
        qy: {
            publish_notice(e, t) {
                let { projectId: n } = t;
                i.h.dispatch({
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
                    i = (function (e) {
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
                null != i && f(n, i);
            },
            publish_options(e, t) {
                let { projectId: n } = t,
                    i = C.get(n);
                if (null == i || i.nonce !== e.nonce) return;
                (C.delete(n), clearTimeout(i.timeout));
                let r = e.options;
                !0 !== e.ok ||
                null == r ||
                !Array.isArray(r.destinations) ||
                0 === r.destinations.length ||
                r.destinations.length > 7 ||
                r.destinations.some(
                    (e) =>
                        "string" != typeof e?.id ||
                        0 === e.id.length ||
                        e.id.length > 100 ||
                        "string" != typeof e.label ||
                        0 === e.label.length ||
                        e.label.length > 100,
                ) ||
                new Set(
                    r.destinations.map((e) => {
                        let { id: t } = e;
                        return t;
                    }),
                ).size !== r.destinations.length ||
                !r.destinations.some((e) => {
                    let { id: t } = e;
                    return t === r.selected_destination_id;
                })
                    ? i.reject(Error(e.error ?? "Could not load where to add your app. Try again."))
                    : i.resolve(r);
            },
            async publish_approval_required(e, t) {
                let { projectId: r } = t;
                if ((0, h.dd)(e.approval_url, e.approval_kind)) {
                    if (c.A.getPublishApprovalUrl(r) === e.approval_url) return;
                    let t = "string" == typeof e.approval_title ? e.approval_title : void 0,
                        l = "string" == typeof e.approval_body ? e.approval_body : void 0,
                        a = null == t && null == l ? void 0 : { title: t, body: l };
                    i.h.dispatch({
                        type: "CONJURE_PROJECT_PUBLISH_APPROVAL",
                        projectId: r,
                        approvalUrl: e.approval_url,
                        approvalCopy: a,
                    });
                    let { promptPublishApproval: s } = await Promise.all([n.e(241989), n.e(574246)]).then(
                        n.bind(n, 200389),
                    );
                    s(e.approval_url, a);
                }
            },
            publish_progress(e, t) {
                let { projectId: n } = t;
                if (!P.has(e.stage)) return;
                let r = Number.isFinite(e.stage_elapsed_ms) ? Math.max(0, e.stage_elapsed_ms) : 0;
                ("approval" !== e.stage &&
                    i.h.dispatch({ type: "CONJURE_PROJECT_PUBLISH_APPROVAL", projectId: n, approvalUrl: null }),
                    i.h.dispatch({
                        type: "CONJURE_PROJECT_PUBLISH_PROGRESS",
                        projectId: n,
                        progress: { stage: e.stage, stageStartedAt: Date.now() - r },
                    }));
            },
            publish_cta(e, t) {
                let { projectId: n } = t;
                null != e.publish_cta &&
                    i.h.dispatch({
                        type: "CONJURE_CHAT_TURN_PATCH",
                        projectId: n,
                        turnId: e.turn_id,
                        patch: {
                            publishCta: {
                                surface: R(e.publish_cta.surface),
                                reason: "new_ui" === e.publish_cta.reason ? "new_ui" : "first_publish",
                            },
                        },
                    });
            },
            publish_status(e, t) {
                let { projectId: n } = t;
                i.h.dispatch({
                    type: "CONJURE_PROJECT_PUBLISH_STATUS_UPDATE",
                    projectId: n,
                    publishState: e.publish_state,
                    surface: R(e.surface),
                    previewAppChannels: Array.isArray(e.preview_app_channels)
                        ? e.preview_app_channels.filter((e) => "string" == typeof e)
                        : [],
                    newAppChannels: Array.isArray(e.new_app_channels)
                        ? e.new_app_channels.filter((e) => "string" == typeof e)
                        : [],
                    previewDevicePermissions: Array.isArray(e.preview_device_permissions)
                        ? e.preview_device_permissions.filter(a.de)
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
                    views: (0, p.s)(e),
                    pendingChangesSummary: Array.isArray(e.pending_changes_summary)
                        ? e.pending_changes_summary.filter((e) => "string" == typeof e)
                        : [],
                    pendingChangesSummaryLoading: !0 === e.pending_changes_summary_loading,
                });
            },
            publish_result(e, t) {
                let { projectId: n } = t;
                i.h.dispatch({ type: "CONJURE_PROJECT_PUBLISH_APPROVAL", projectId: n, approvalUrl: null });
                let l = b.get(n);
                (b.delete(n),
                    null != l && (clearTimeout(l.timeout), l.resolve(e)),
                    !0 !== e.ok
                        ? (0, d.Is)(n, e.error ?? "publish_result not ok", !1)
                        : (function (e) {
                              let t = o.Ay.getProject(e),
                                  n = c.A.getPublishStatus(e)?.previewDevicePermissions;
                              if (t?.install_scope !== "user" || "" === t.application_id || null == n) return;
                              let i = t.application_id;
                              (0, s.Ay)({
                                  applicationId: i,
                                  appName: r.A.getApplication(i)?.name ?? t.name,
                                  iframeId: null,
                                  permissions: n,
                              });
                          })(n));
            },
            patch_notes_draft(e, t) {
                let { projectId: n } = t,
                    i = m.get(n);
                null != i && i.nonce === e.nonce && (m.delete(n), clearTimeout(i.timeout), i.resolve(e));
            },
        },
        xQ: function (e) {
            return new Promise((t, n) => {
                let i = (0, l.KY)(e);
                if (null == i) return n(Error("Not connected"));
                if (!i.supportsPublishOptions)
                    return void t({
                        destinations: [{ id: "conjuring", label: "Conjuring" }],
                        selected_destination_id: "conjuring",
                    });
                w(e, "Replaced by a newer request");
                let r = `${Date.now()}-${Math.random().toString(36).slice(2)}`,
                    a = setTimeout(() => w(e, "Could not load where to add your app. Try again."), 15e3);
                C.set(e, { resolve: t, reject: n, timeout: a, nonce: r });
                try {
                    i.sendPublishOptions(r);
                } catch {
                    w(e, "Could not load where to add your app. Try again.");
                }
            });
        },
        zu: function (e) {
            if (c.A.getSafetyRecheck(e)?.status === "pending") return;
            let t = (0, l.b4)(e, "safety recheck", (e) => e.sendSafetyRecheck());
            f(e, t ? { status: "pending" } : { status: "unavailable" });
        },
    },
);
