(n(323874), n(14289), n(35956));
var r = n(73153),
    l = n(201718),
    s = n(287809),
    i = n(940874),
    a = n(649121),
    o = n(975189),
    d = n(688954),
    c = n(233470),
    u = n(260498),
    p = n(664619),
    _ = n(290798),
    h = n(513845),
    f = n(392739),
    E = n(573083),
    g = n(855859),
    C = n(869018);
let T = new Map();
function S(e, t) {
    let n = (0, o.KY)(e);
    if (null == n) return !1;
    try {
        return (
            n.sendPreviewSurfaceOrder(t),
            T.delete(e),
            r.h.dispatch({ type: "CONJURE_PREVIEW_SURFACE_ORDER_SET", projectId: e, order: t }),
            !0
        );
    } catch {
        return !1;
    }
}
let R = new Map();
function m(e, t) {
    let n = R.get(e);
    null != n && (R.delete(e), clearTimeout(n.timeout), n.resolve(t));
}
n.d(
    t,
    {},
    {
        M$: async function (e, t) {
            let n = await (0, d.h)(e, "/agent/overlay-background", { method: "PUT", body: t });
            if (!n.ok) throw Error(`overlay background upload failed (${n.status})`);
        },
        Mg: async function (e, t) {
            let { ticket: n, baseUrl: r } = await (0, a.BK)(e);
            return `${r}/agent/overlay-background?${new URLSearchParams({ ticket: n, v: t })}`;
        },
        No: function (e, t) {
            S(e, t) ||
                (T.set(e, [...t]), r.h.dispatch({ type: "CONJURE_PREVIEW_SURFACE_ORDER_SET", projectId: e, order: t }));
        },
        Og: async function (e) {
            let t = await (0, d.h)(e, "/agent/overlay-background", { method: "DELETE" });
            if (!t.ok) throw Error(`overlay background reset failed (${t.status})`);
        },
        VY: {
            capture_preview(e, t) {
                let { projectId: n, ws: r } = t;
                (!0 !== e.probe && e.spec?.mode !== "widget" && (0, h.T5)(n),
                    (async function (e, t, n) {
                        let r,
                            l = Date.now();
                        (console.debug("[conjure] capture request received", {
                            id: n.id,
                            build: n.build,
                            probe: n.probe,
                        }),
                            !0 !== n.probe && n.spec?.mode === "widget" && (0, g.b)(e, "widget"));
                        try {
                            r = await _.A.relayPreviewCapture(e, n.id, {
                                probe: n.probe,
                                spec: n.spec,
                                build: n.build,
                                onAccepted: async () => (t.sendCaptureAck(n.id, "accepted"), await (0, f.bm)(e, n.id)),
                                resolveUploadUrl: () =>
                                    (async function (e) {
                                        let { ticket: t, baseUrl: n } = await (0, a.BK)(e);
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
                            ms: Date.now() - l,
                        }),
                            t.sendCaptureAck(n.id, r.status, r.code, r.message));
                    })(n, r, e).catch(() => {}));
            },
            control_preview(e, t) {
                let { projectId: n, ws: r } = t;
                ((0, h.T5)(n),
                    (async function (e, t, n) {
                        let r = Date.now();
                        console.debug("[conjure] control request received", {
                            id: n.id,
                            build: n.build,
                            steps: n.request?.steps?.length,
                        });
                        try {
                            let l = await _.A.relayPreviewControl(
                                e,
                                n.id,
                                n.request,
                                async () => (t.sendControlAck(n.id, "accepted"), (await (0, f.bm)(e, n.id)) != null),
                                (e) => t.sendControlAck(n.id, e),
                            );
                            (console.debug("[conjure] control relay answered", {
                                id: n.id,
                                status: l.status,
                                ms: Date.now() - r,
                            }),
                                "completed" === l.status
                                    ? t.sendControlAck(n.id, "completed", l.response)
                                    : "failed" === l.status
                                      ? t.sendControlAck(n.id, "failed", void 0, l.message)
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
                _.A.abortPreviewControl(n, e.id);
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
                    ? ((0, h.T5)(n), (0, E.pF)(n, "tuning" === e.mode), _.A.beginPreviewOperation(n))
                    : ((0, E.pF)(n, !1), _.A.endPreviewOperation(n));
            },
            widget_refreshed() {
                !(async function () {
                    let e = s.default.getCurrentUser()?.id;
                    if (null != e)
                        try {
                            await l.A.fetchUserApplicationIdentitiesWithProfiles(e);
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
            preview_surface_order(e, t) {
                let { projectId: n, ws: l } = t,
                    s = T.get(n);
                if (null != s) {
                    T.delete(n);
                    try {
                        (l.sendPreviewSurfaceOrder(s),
                            r.h.dispatch({ type: "CONJURE_PREVIEW_SURFACE_ORDER_SET", projectId: n, order: s }));
                        return;
                    } catch {}
                }
                r.h.dispatch({ type: "CONJURE_PREVIEW_SURFACE_ORDER_SET", projectId: n, order: e.order });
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
            let n = (0, o.KY)(e);
            if (null == n) return !1;
            try {
                return (n.sendOverlayBackgroundBlur(t), !0);
            } catch {
                return !1;
            }
        },
        aF: async function (e, t) {
            let { ticket: n, baseUrl: r } = await (0, a.BK)(e),
                l = new URLSearchParams({ ticket: n });
            return `${r}/agent/screenshots/${encodeURIComponent(t)}?${l}`;
        },
        gR: S,
        jb: function (e) {
            let t = (0, o.KY)(e);
            return null == t
                ? Promise.resolve(null)
                : (m(e, null),
                  new Promise((n) => {
                      let r = `${Date.now()}-${Math.random().toString(36).slice(2)}`,
                          l = setTimeout(() => m(e, null), 45e3);
                      R.set(e, { nonce: r, resolve: n, timeout: l });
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
                R.get(n)?.nonce === e.nonce && m(n, e.ok ? (e.screenshot_id ?? null) : null);
            },
            preview_app_published(e, t) {
                let { projectId: n } = t,
                    r = u.Ay.getProject(n)?.preview_application_id;
                null != r && ((0, p._b)(r).catch(() => void 0), !0 === e.has_activity && (0, C.V)(n, { known: !0 }));
            },
            preview_ready(e, t) {
                let { projectId: n } = t;
                ((0, i.OA)(n, e),
                    null != e.integration_installed &&
                        null != e.bot_permissions_changed &&
                        null != e.project &&
                        null != e.has_activity &&
                        (0, c.Ni)(n, {
                            integrationInstalled: e.integration_installed,
                            botPermissionsChanged: e.bot_permissions_changed,
                            project: e.project,
                            hasActivity: e.has_activity,
                        }),
                    (0, p.tZ)(n, { isPreview: !0 }).catch((e) => {
                        console.error("[conjure] post-preview-publish refresh failed", n, e);
                    }));
            },
        },
    },
);
