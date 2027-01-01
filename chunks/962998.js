n(321073);
var i = n(51906),
    l = n(73153),
    r = n(803306),
    a = n(587895),
    s = n(975189),
    o = n(276983),
    u = n(908276),
    p = n(260498),
    d = n(426035),
    c = n(612210),
    _ = n(677690),
    h = n(664619),
    f = n(722701),
    g = n(811587),
    y = n(28883),
    b = n(865430);
let E = new Map();
function m(e, t) {
    (clearTimeout(E.get(e)),
        E.delete(e),
        t?.status === "pending" &&
            E.set(
                e,
                setTimeout(() => A(e), 18e4),
            ),
        l.h.dispatch({ type: "CONJURE_PROJECT_SAFETY_RECHECK", projectId: e, recheck: t }));
}
function A(e) {
    f.A.getSafetyRecheck(e)?.status === "pending" && m(e, { status: "unavailable" });
}
let P = new Map();
function v(e, t) {
    (l.h.dispatch({ type: "CONJURE_PROJECT_PUBLISH_APPROVAL", projectId: e, approvalUrl: null }), U(e, t));
    let n = P.get(e);
    null != n && (P.delete(e), clearTimeout(n.timeout), n.reject(Error(t)));
}
let R = new Map();
function w(e, t) {
    let n = R.get(e);
    null != n && (R.delete(e), clearTimeout(n.timeout), n.reject(Error(t)));
}
let C = new Set(g.n),
    S = new Set(["activity", "automod", "widget", "bot"]);
function O(e) {
    return null != e && S.has(e) ? e : null;
}
let T = new Map();
function U(e, t) {
    let n = T.get(e);
    null != n && (T.delete(e), clearTimeout(n.timeout), n.reject(Error(t)));
}
n.d(
    t,
    {},
    {
        $C: function (e) {
            return new Promise((t, n) => {
                let i = (0, s.KY)(e);
                if (null == i) return void n(Error("Not connected"));
                w(e, "Superseded by a newer draft request");
                let l = `${Date.now()}-${Math.random().toString(36).slice(2)}`,
                    r = setTimeout(() => {
                        w(e, "Draft timed out");
                    }, 45e3);
                R.set(e, { resolve: t, reject: n, timeout: r, nonce: l });
                try {
                    i.sendDraftPatchNotes(l);
                } catch (t) {
                    (R.delete(e), clearTimeout(r), n(t instanceof Error ? t : Error("draft send failed")));
                }
            });
        },
        $N: function (e) {
            f.A.getSafetyRecheck(e)?.status === "cleared" && m(e, null);
        },
        BC: w,
        BG: function (e, t, n) {
            l.h.dispatch({ type: "CONJURE_PROJECT_PATCH_NOTES_SENT", projectId: e, sent: t });
            try {
                let i = (0, s.KY)(e);
                if (null == i) throw Error("Not connected");
                i.sendPatchNotesSent(t, n);
            } catch (t) {
                console.warn("[conjure] could not record sent patch notes", e, t);
            }
        },
        JP: function (e) {
            return P.has(e);
        },
        Mz: v,
        Nc: A,
        TV: function (e, t) {
            let n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
                { adds: i } = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {},
                r = !1;
            return new Promise((a, o) => {
                let u = (0, s.KY)(e);
                if (null == u) return void o(Error("Not connected"));
                if (P.has(e)) return void o(Error("Your app is already being added or updated"));
                let p = setTimeout(() => {
                    v(e, "Adding or updating your app timed out");
                }, 9e5);
                (P.set(e, { resolve: a, reject: o, timeout: p }),
                    (r = !0),
                    l.h.dispatch({ type: "CONJURE_PROJECT_PUBLISH_START", projectId: e, adds: i }));
                try {
                    u.sendPublish(t, n);
                } catch (t) {
                    (P.delete(e), clearTimeout(p), o(t instanceof Error ? t : Error("publish send failed")));
                }
            })
                .catch((t) => {
                    throw ((0, h.Is)(e, t instanceof Error ? t.message : "publish failed", !1), t);
                })
                .finally(() => {
                    r && l.h.dispatch({ type: "CONJURE_PROJECT_PUBLISH_SETTLE", projectId: e });
                });
        },
        dx: function (e) {
            (0, s.KY)(e)?.sendPreparePublish();
        },
        qy: {
            publish_notice(e, t) {
                let { projectId: n } = t;
                l.h.dispatch({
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
                null != i && m(n, i);
            },
            publish_options(e, t) {
                let { projectId: n } = t,
                    i = T.get(n);
                if (null == i || i.nonce !== e.nonce) return;
                (T.delete(n), clearTimeout(i.timeout));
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
                    ? i.reject(new b.M(e.error ?? "Could not load where to add your app. Try again."))
                    : i.resolve(l);
            },
            async publish_approval_required(e, t) {
                let { projectId: i } = t;
                if ((0, y.dd)(e.approval_url, e.approval_kind)) {
                    if (f.A.getPublishApprovalUrl(i) === e.approval_url) return;
                    let t = "string" == typeof e.approval_title ? e.approval_title : void 0,
                        r = "string" == typeof e.approval_body ? e.approval_body : void 0,
                        a = null == t && null == r ? void 0 : { title: t, body: r };
                    l.h.dispatch({
                        type: "CONJURE_PROJECT_PUBLISH_APPROVAL",
                        projectId: i,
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
                if (!C.has(e.stage)) return;
                let i = Number.isFinite(e.stage_elapsed_ms) ? Math.max(0, e.stage_elapsed_ms) : 0;
                ("approval" !== e.stage &&
                    l.h.dispatch({ type: "CONJURE_PROJECT_PUBLISH_APPROVAL", projectId: n, approvalUrl: null }),
                    l.h.dispatch({
                        type: "CONJURE_PROJECT_PUBLISH_PROGRESS",
                        projectId: n,
                        progress: { stage: e.stage, stageStartedAt: Date.now() - i },
                    }));
            },
            publish_cta(e, t) {
                let { projectId: n } = t;
                null != e.publish_cta &&
                    l.h.dispatch({
                        type: "CONJURE_CHAT_TURN_PATCH",
                        projectId: n,
                        turnId: e.turn_id,
                        patch: {
                            publishCta: {
                                surface: O(e.publish_cta.surface),
                                reason: "new_ui" === e.publish_cta.reason ? "new_ui" : "first_publish",
                            },
                        },
                    });
            },
            publish_status(e, t) {
                let { projectId: n } = t,
                    a = f.A.getPublishStatus(n),
                    s = "number" == typeof e.published_revision ? e.published_revision : null,
                    u = !0 === e.publishing;
                (l.h.dispatch({
                    type: "CONJURE_PROJECT_PUBLISH_STATUS_UPDATE",
                    projectId: n,
                    publishState: e.publish_state,
                    surface: O(e.surface),
                    previewAppChannels: Array.isArray(e.preview_app_channels)
                        ? e.preview_app_channels.filter((e) => "string" == typeof e)
                        : [],
                    newAppChannels: Array.isArray(e.new_app_channels)
                        ? e.new_app_channels.filter((e) => "string" == typeof e)
                        : [],
                    previewDevicePermissions: Array.isArray(e.preview_device_permissions)
                        ? e.preview_device_permissions.filter(o.de)
                        : [],
                    publishedRevision: s,
                    publishedAt: "string" == typeof e.published_at ? e.published_at : null,
                    publishing: u,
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
                    voiceChannelPin: (0, _.O_)(e.voice_channel_pin),
                    views: (0, c.s)(e),
                    pendingChangesSummary: Array.isArray(e.pending_changes_summary)
                        ? e.pending_changes_summary.filter((e) => "string" == typeof e)
                        : [],
                    pendingChangesSummaryLoading: !0 === e.pending_changes_summary_loading,
                    coverCleared: !0 === e.cover_cleared,
                    previewBot: (function (e) {
                        if (null == e || "object" != typeof e || "boolean" != typeof e.has_bot_surface) return null;
                        let t = [];
                        if (Array.isArray(e.commands))
                            for (let n of e.commands) {
                                if (null == n || "object" != typeof n) continue;
                                let e = n.type;
                                (1 === e || 2 === e || 3 === e) &&
                                    "string" == typeof n.name &&
                                    "" !== n.name &&
                                    t.push({
                                        type: e,
                                        name: n.name,
                                        ...("string" == typeof n.description && "" !== n.description
                                            ? { description: n.description }
                                            : {}),
                                        dmCapable: !0 === n.dm_capable,
                                    });
                            }
                        return { hasBotSurface: e.has_bot_surface, commands: t };
                    })(e.preview_bot),
                }),
                    (function (e, t, n, l, a) {
                        if (a || !(0, g.lE)(n)) return;
                        let s = p.Ay.getProject(e);
                        null == s ||
                            "guild" !== s.install_scope ||
                            null == s.guild_id ||
                            !1 !== (0, d.AS)(s, s.guild_id) ||
                            (null != t &&
                                !0 !== t.publishing &&
                                (0, g.lE)(t.publishState) &&
                                (null == l || l === t.publishedRevision)) ||
                            (0, i.yO)((0, r.eO)((0, d.Du)(s), { withMutualGuilds: !0 }));
                    })(n, a, e.publish_state, s, u));
            },
            publish_result(e, t) {
                let { projectId: n } = t;
                l.h.dispatch({ type: "CONJURE_PROJECT_PUBLISH_APPROVAL", projectId: n, approvalUrl: null });
                let i = P.get(n);
                (P.delete(n),
                    null != i && (clearTimeout(i.timeout), i.resolve(e)),
                    !0 !== e.ok
                        ? (0, h.Is)(n, e.error ?? "publish_result not ok", !1)
                        : (function (e) {
                              let t = p.Ay.getProject(e),
                                  n = f.A.getPublishStatus(e)?.previewDevicePermissions;
                              if (t?.install_scope !== "user" || "" === t.application_id || null == n) return;
                              let i = t.application_id;
                              (0, u.Ay)({
                                  applicationId: i,
                                  appName: a.A.getApplication(i)?.name ?? t.name,
                                  iframeId: null,
                                  permissions: n,
                              });
                          })(n));
            },
            patch_notes_draft(e, t) {
                let { projectId: n } = t,
                    i = R.get(n);
                null != i && i.nonce === e.nonce && (R.delete(n), clearTimeout(i.timeout), i.resolve(e));
            },
        },
        xQ: function (e) {
            return new Promise((t, n) => {
                let i = (0, s.KY)(e);
                if (null == i) return n(Error("Not connected"));
                if (!i.supportsPublishOptions)
                    return void t({
                        destinations: [{ id: "conjuring", label: "Conjure" }],
                        selected_destination_id: "conjuring",
                    });
                U(e, "Replaced by a newer request");
                let l = `${Date.now()}-${Math.random().toString(36).slice(2)}`,
                    r = setTimeout(() => U(e, "Could not load where to add your app. Try again."), 15e3);
                T.set(e, { resolve: t, reject: n, timeout: r, nonce: l });
                try {
                    i.sendPublishOptions(l);
                } catch {
                    U(e, "Could not load where to add your app. Try again.");
                }
            });
        },
        zu: function (e) {
            if (f.A.getSafetyRecheck(e)?.status === "pending") return;
            let t = (0, s.b4)(e, "safety recheck", (e) => e.sendSafetyRecheck());
            m(e, t ? { status: "pending" } : { status: "unavailable" });
        },
    },
);
