(n(323874), n(14289), n(35956));
var r = n(73153),
    s = n(201718),
    i = n(287809),
    o = n(940874),
    l = n(649121),
    a = n(975189),
    c = n(688954),
    d = n(233470),
    u = n(260498),
    p = n(664619),
    h = n(519325),
    _ = n(513845),
    f = n(392739),
    g = n(573083),
    E = n(855859),
    S = n(869018);
let y = new Map();
function m(e, t) {
    let n = y.get(e);
    null != n && (y.delete(e), clearTimeout(n.timeout), n.resolve(t));
}
n.d(
    t,
    {},
    {
        M$: async function (e, t) {
            let n = await (0, c.h)(e, "/agent/overlay-background", { method: "PUT", body: t });
            if (!n.ok) throw Error(`overlay background upload failed (${n.status})`);
        },
        Mg: async function (e, t) {
            let { ticket: n, baseUrl: r } = await (0, l.BK)(e);
            return `${r}/agent/overlay-background?${new URLSearchParams({ ticket: n, v: t })}`;
        },
        Og: async function (e) {
            let t = await (0, c.h)(e, "/agent/overlay-background", { method: "DELETE" });
            if (!t.ok) throw Error(`overlay background reset failed (${t.status})`);
        },
        VY: {
            capture_preview(e, t) {
                let { projectId: n, ws: r } = t;
                (!0 !== e.probe && e.spec?.mode !== "widget" && (0, _.T5)(n),
                    (async function (e, t, n) {
                        let r,
                            s = Date.now();
                        (console.debug("[conjure] capture request received", {
                            id: n.id,
                            build: n.build,
                            probe: n.probe,
                        }),
                            !0 !== n.probe && n.spec?.mode === "widget" && (0, E.b)(e, "widget"));
                        try {
                            r = await h.A.relayPreviewCapture(e, n.id, {
                                probe: n.probe,
                                spec: n.spec,
                                build: n.build,
                                onAccepted: async () => (t.sendCaptureAck(n.id, "accepted"), await (0, f.bm)(e, n.id)),
                                resolveUploadUrl: () =>
                                    (async function (e) {
                                        let { ticket: t, baseUrl: n } = await (0, l.BK)(e);
                                        return `${n}/agent/screenshots?${new URLSearchParams({ ticket: t })}`;
                                    })(e),
                            });
                        } catch (e) {
                            (console.error("[conjure] preview capture relay failed", e), (r = { status: "failed" }));
                        }
                        (console.debug("[conjure] capture relay answered", {
                            id: n.id,
                            status: r.status,
                            code: r.code,
                            ms: Date.now() - s,
                        }),
                            t.sendCaptureAck(n.id, r.status, r.code, r.message));
                    })(n, r, e).catch(() => {}));
            },
            control_preview(e, t) {
                let { projectId: n, ws: r } = t;
                ((0, _.T5)(n),
                    (async function (e, t, n) {
                        let r = Date.now();
                        console.debug("[conjure] control request received", {
                            id: n.id,
                            build: n.build,
                            steps: n.request?.steps?.length,
                        });
                        try {
                            let s = await h.A.relayPreviewControl(
                                e,
                                n.id,
                                n.request,
                                async () => (t.sendControlAck(n.id, "accepted"), (await (0, f.bm)(e, n.id)) != null),
                            );
                            (console.debug("[conjure] control relay answered", {
                                id: n.id,
                                status: s.status,
                                ms: Date.now() - r,
                            }),
                                "completed" === s.status
                                    ? t.sendControlAck(n.id, "completed", s.response)
                                    : "failed" === s.status
                                      ? t.sendControlAck(n.id, "failed", void 0, s.message)
                                      : t.sendControlAck(n.id, "unavailable"));
                        } catch (e) {
                            (console.error("[conjure] preview control relay failed", e),
                                t.sendControlAck(
                                    n.id,
                                    "failed",
                                    void 0,
                                    "the client could not drive the preview frame",
                                ));
                        }
                    })(n, r, e).catch(() => {}));
            },
            control_abort(e, t) {
                let { projectId: n } = t;
                h.A.abortPreviewControl(n);
            },
            control_claim(e, t) {
                let { projectId: n } = t;
                (0, f.n1)(n, e.id);
            },
            capture_claim(e, t) {
                let { projectId: n } = t;
                (0, f.n1)(n, e.id, e.upload_token);
            },
            preview_operation(e, t) {
                let { projectId: n } = t;
                "begin" === e.phase
                    ? ((0, _.T5)(n), (0, g.pF)(n, "tuning" === e.mode), h.A.beginPreviewOperation(n))
                    : ((0, g.pF)(n, !1), h.A.endPreviewOperation(n));
            },
            widget_refreshed() {
                !(async function () {
                    let e = i.default.getCurrentUser()?.id;
                    if (null != e)
                        try {
                            await s.A.fetchUserApplicationIdentitiesWithProfiles(e);
                        } catch {}
                })();
            },
            overlay_background(e, t) {
                let { projectId: n } = t;
                r.h.dispatch({
                    type: "CONJURE_OVERLAY_BACKGROUND_SET",
                    projectId: n,
                    blur: e.blur,
                    imageEtag: e.image_etag,
                });
            },
            game_captures(e, t) {
                let { projectId: n } = t;
                r.h.dispatch({
                    type: "CONJURE_GAME_CAPTURES_SET",
                    projectId: n,
                    captures: e.captures,
                    selectedId: e.selected_id,
                });
            },
        },
        Y1: function (e, t) {
            let n = (0, a.KY)(e);
            if (null == n) return !1;
            try {
                return (n.sendOverlayBackgroundBlur(t), !0);
            } catch {
                return !1;
            }
        },
        aF: async function (e, t) {
            let { ticket: n, baseUrl: r } = await (0, l.BK)(e),
                s = new URLSearchParams({ ticket: n });
            return `${r}/agent/screenshots/${encodeURIComponent(t)}?${s}`;
        },
        jb: function (e) {
            let t = (0, a.KY)(e);
            return null == t
                ? Promise.resolve(null)
                : (m(e, null),
                  new Promise((n) => {
                      let r = `${Date.now()}-${Math.random().toString(36).slice(2)}`,
                          s = setTimeout(() => m(e, null), 45e3);
                      y.set(e, { nonce: r, resolve: n, timeout: s });
                      try {
                          t.sendCaptureCover(r);
                      } catch {
                          m(e, null);
                      }
                  }));
        },
        uk: {
            cover_capture(e, t) {
                let { projectId: n } = t;
                y.get(n)?.nonce === e.nonce && m(n, e.ok ? (e.screenshot_id ?? null) : null);
            },
            preview_app_published(e, t) {
                let { projectId: n } = t,
                    r = u.Ay.getProject(n)?.preview_application_id;
                null != r && ((0, p._b)(r).catch(() => void 0), !0 === e.has_activity && (0, S.V)(n, { known: !0 }));
            },
            preview_ready(e, t) {
                let { projectId: n } = t;
                (0, o.OA)(n, e);
                let r =
                    null != e.integration_installed && null != e.bot_permissions_changed
                        ? {
                              integrationInstalled: e.integration_installed,
                              botPermissionsChanged: e.bot_permissions_changed,
                          }
                        : void 0;
                (null != r &&
                    null != e.project &&
                    null != e.has_activity &&
                    (0, d.Ni)(n, { ...r, project: e.project, hasActivity: e.has_activity }),
                    (0, p.tZ)(n, { isPreview: !0, install: r }).catch((e) => {
                        console.error("[conjure] post-preview-publish refresh failed", n, e);
                    }));
            },
        },
    },
);
