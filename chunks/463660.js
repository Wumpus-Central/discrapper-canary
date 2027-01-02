(n(323874), n(14289), n(35956));
var r = n(52133),
    l = n(73153),
    s = n(201718),
    i = n(287809),
    a = n(940874),
    o = n(649121),
    d = n(975189),
    u = n(688954),
    c = n(233470),
    p = n(260498),
    _ = n(664619),
    h = n(290798),
    f = n(513845),
    g = n(392739),
    E = n(573083),
    S = n(855859),
    T = n(869018);
let C = new Map(),
    m = new Set();
function R(e, t) {
    let n =
        m.has(e) &&
        (function (e, t) {
            let n = (0, d.KY)(e);
            if (null == n) return !1;
            try {
                return (n.sendPreviewSurfaceOrder(t), !0);
            } catch {
                return !1;
            }
        })(e, t)
            ? (C.get(e)?.inFlight ?? 0) + 1
            : 0;
    (C.set(e, { order: t, inFlight: n }),
        l.h.dispatch({ type: "CONJURE_PREVIEW_SURFACE_ORDER_SET", projectId: e, order: t }));
}
let A = new Map();
function O(e, t) {
    let n = A.get(e);
    null != n && (A.delete(e), clearTimeout(n.timeout), n.resolve(t));
}
n.d(
    t,
    {},
    {
        M$: async function (e, t) {
            let n = await (0, u.h)(e, "/agent/overlay-background", { method: "PUT", body: t });
            if (!n.ok) throw Error(`overlay background upload failed (${n.status})`);
        },
        Mg: async function (e, t) {
            let { ticket: n, baseUrl: r } = await (0, o.BK)(e);
            return `${r}/agent/overlay-background?${new URLSearchParams({ ticket: n, v: t })}`;
        },
        No: R,
        Og: async function (e) {
            let t = await (0, u.h)(e, "/agent/overlay-background", { method: "DELETE" });
            if (!t.ok) throw Error(`overlay background reset failed (${t.status})`);
        },
        VY: {
            capture_preview(e, t) {
                let { projectId: n, ws: r } = t;
                (!0 !== e.probe && e.spec?.mode !== "widget" && (0, f.T5)(n),
                    (async function (e, t, n) {
                        let r,
                            l = Date.now();
                        (console.debug("[conjure] capture request received", {
                            id: n.id,
                            build: n.build,
                            probe: n.probe,
                        }),
                            !0 !== n.probe && n.spec?.mode === "widget" && (0, S.b)(e, "widget"));
                        try {
                            r = await h.A.relayPreviewCapture(e, n.id, {
                                probe: n.probe,
                                spec: n.spec,
                                build: n.build,
                                onAccepted: async () => (t.sendCaptureAck(n.id, "accepted"), await (0, g.bm)(e, n.id)),
                                resolveUploadUrl: () =>
                                    (async function (e) {
                                        let { ticket: t, baseUrl: n } = await (0, o.BK)(e);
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
                ((0, f.T5)(n),
                    (async function (e, t, n) {
                        let r = Date.now();
                        console.debug("[conjure] control request received", {
                            id: n.id,
                            build: n.build,
                            steps: n.request?.steps?.length,
                        });
                        try {
                            let l = await h.A.relayPreviewControl(
                                e,
                                n.id,
                                n.request,
                                async () => (t.sendControlAck(n.id, "accepted"), (await (0, g.bm)(e, n.id)) != null),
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
                h.A.abortPreviewControl(n, e.id);
            },
            control_claim(e, t) {
                let { projectId: n } = t;
                (0, g.n1)(n, e.id);
            },
            capture_claim(e, t) {
                let { projectId: n } = t;
                (0, g.n1)(n, e.id, e.upload_token);
            },
            preview_operation(e, t) {
                let { projectId: n } = t;
                "begin" === e.phase
                    ? ((0, f.T5)(n), (0, E.pF)(n, "tuning" === e.mode), h.A.beginPreviewOperation(n))
                    : ((0, E.pF)(n, !1), h.A.endPreviewOperation(n));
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
                l.h.dispatch({
                    type: "CONJURE_OVERLAY_BACKGROUND_SET",
                    projectId: n,
                    blur: e.blur,
                    imageEtag: e.image_etag,
                });
            },
            preview_surface_order(e, t) {
                let { projectId: n } = t;
                m.add(n);
                let s = C.get(n);
                if (null != s) {
                    if (0 === s.inFlight && !(0, r.v)(s.order, e.order)) return void R(n, s.order);
                    if (s.inFlight > 1) {
                        s.inFlight -= 1;
                        return;
                    }
                    C.delete(n);
                }
                l.h.dispatch({ type: "CONJURE_PREVIEW_SURFACE_ORDER_SET", projectId: n, order: e.order });
            },
            game_captures(e, t) {
                let { projectId: n } = t;
                l.h.dispatch({
                    type: "CONJURE_GAME_CAPTURES_SET",
                    projectId: n,
                    captures: e.captures,
                    selectedId: e.selected_id,
                });
            },
        },
        Y1: function (e, t) {
            let n = (0, d.KY)(e);
            if (null == n) return !1;
            try {
                return (n.sendOverlayBackgroundBlur(t), !0);
            } catch {
                return !1;
            }
        },
        aF: async function (e, t) {
            let { ticket: n, baseUrl: r } = await (0, o.BK)(e),
                l = new URLSearchParams({ ticket: n });
            return `${r}/agent/screenshots/${encodeURIComponent(t)}?${l}`;
        },
        d9: function () {
            (C.clear(), m.clear());
        },
        jb: function (e) {
            let t = (0, d.KY)(e);
            return null == t
                ? Promise.resolve(null)
                : (O(e, null),
                  new Promise((n) => {
                      let r = `${Date.now()}-${Math.random().toString(36).slice(2)}`,
                          l = setTimeout(() => O(e, null), 45e3);
                      A.set(e, { nonce: r, resolve: n, timeout: l });
                      try {
                          t.sendCaptureCover(r);
                      } catch {
                          O(e, null);
                      }
                  }));
        },
        q2: function (e) {
            m.delete(e);
            let t = C.get(e);
            null != t && (t.inFlight = 0);
        },
        uk: {
            cover_capture(e, t) {
                let { projectId: n } = t;
                A.get(n)?.nonce === e.nonce && O(n, e.ok ? (e.screenshot_id ?? null) : null);
            },
            preview_app_published(e, t) {
                let { projectId: n } = t,
                    r = p.Ay.getProject(n)?.preview_application_id;
                null != r && ((0, _._b)(r).catch(() => void 0), !0 === e.has_activity && (0, T.V)(n, { known: !0 }));
            },
            preview_ready(e, t) {
                let { projectId: n } = t;
                ((0, a.OA)(n, e),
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
                    (0, _.tZ)(n, { isPreview: !0 }).catch((e) => {
                        console.error("[conjure] post-preview-publish refresh failed", n, e);
                    }));
            },
        },
    },
);
