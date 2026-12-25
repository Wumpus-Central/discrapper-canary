n.d(t, { default: () => z });
var i = n(477900),
    r = n(582128),
    a = n(503698),
    l = n.n(a),
    s = n(462887),
    o = n(192308),
    c = n(43990),
    u = n(663417),
    d = n(123292),
    f = n(617020),
    I = n(331322),
    p = n(834730),
    _ = n(289873);
(n(482740), n(695150), n(660611), n(459994));
var g = n(736653),
    A = n(143133),
    E = n(632738),
    C = n(295972),
    F = n(36149),
    h = n(979555),
    v = n(200432),
    b = n(844887),
    y = n(995489),
    k = n(162459),
    T = n(731738),
    m = n(913379),
    R = n(40449),
    w = n(110322),
    L = n(146587),
    N = n(77825);
let D = !1,
    x = { da: "da-DK", fi: "fi-FI", no: "nb-NO" },
    S = {
        showTutorial: !0,
        autoCaptureTimeout: 10,
        captureAttempts: 3,
        showPreview: !1,
        assistedOnboarding: !1,
        enableFaceRecording: !1,
        validateLenses: !0,
        validateFaceMask: !0,
        validateHeadCover: !0,
        validateClosedEyes: !0,
        validateBrightness: !0,
        deepsightLiveness: "SINGLE_FRAME",
        onDeviceFaceResultsSubmissionEnabled: !0,
    };
function j(e, t) {
    switch (t.type) {
        case "CAPTURE_COMPLETED":
            return "waiting_for_result";
        case "FALLBACK_AVAILABLE":
            return "fallback_available";
        case "FALLBACK_STARTED":
            return "bootstrapping_fallback";
        case "VERIFICATION_FAILED":
        case "CAPTURE_FAILED":
            return "error";
        case "FALLBACK_READY":
        case "RETRY_CAPTURE":
            return "capturing";
    }
}
function V() {
    try {
        (0, h.cL)();
    } catch {}
}
function O(e) {
    return e.aborted;
}
function P(e) {
    m.A.increment({ name: T.K.INCODE_VERIFICATION_FAILED, tags: [`reason:${e}`] });
}
function M(e, t) {
    let { container: n, config: i, signal: r, onFinish: a, onError: l } = t,
        s = document.createElement(e);
    s.className = N.x;
    let o = !1;
    function c(e) {
        O(r) || o || ((o = !0), e());
    }
    return ((s.onFinish = () => c(a)), (s.onError = () => c(l)), (s.config = i), n.appendChild(s), s);
}
function U(e, t) {
    return t
        ? []
        : e !== R.VF.ID_VERIFICATION
          ? !0 === S.onDeviceFaceResultsSubmissionEnabled
              ? ["selfie", "onDeviceSelfie"]
              : ["selfie"]
          : [];
}
let B = function (e) {
    let {
            apiUrl: t,
            sessionToken: n,
            consentId: i,
            interviewId: a,
            flow: l = R.VF.FACIAL_AGE_ESTIMATION,
            onDeviceIdCapture: s = !1,
            enabled: o = !0,
            webviewHost: c,
        } = e,
        u = r.useRef(null),
        d = r.useRef(null),
        f = r.useRef(!1),
        [I, p] = r.useReducer(j, "capturing"),
        [_, g] = r.useState(!1),
        [A, E] = r.useState(!1),
        [F, T] = r.useState({ sessionToken: n, interviewId: a, consentId: i });
    (r.useEffect(() => {
        let e = U(l, s);
        0 !== e.length && (0, y.ZU)((0, y.Dz)({ pipelines: e })).catch(() => {});
    }, []),
        r.useEffect(() => {
            T((e) =>
                e.sessionToken === n && e.interviewId === a && e.consentId === i
                    ? e
                    : ((f.current = !1), { sessionToken: n, interviewId: a, consentId: i }),
            );
        }, [n, a, i]),
        r.useEffect(() => {
            E(!1);
        }, [F.sessionToken, F.interviewId]));
    let m = "waiting_for_result" === I,
        N = "error" === I,
        B = "fallback_available" === I,
        q = "bootstrapping_fallback" === I,
        K = "waiting_for_result" === I || "bootstrapping_fallback" === I,
        W = r.useCallback(
            (e) => {
                if ("bootstrapping_fallback" === I) {
                    if ("error" in e) {
                        (P("fallback_bootstrap_failed"), (f.current = !1), p({ type: "CAPTURE_FAILED" }));
                        return;
                    }
                    (T((t) => ({ sessionToken: e.sessionToken, interviewId: e.interviewId, consentId: t.consentId })),
                        p({ type: "FALLBACK_READY" }));
                }
            },
            [I],
        ),
        Q = r.useCallback(async () => {
            if (!f.current) {
                if (((f.current = !0), p({ type: "FALLBACK_STARTED" }), null != c))
                    return void c.onFallbackRequest(F.interviewId);
                try {
                    let e = (await (0, C.eb)({ previousInterviewId: F.interviewId })).incode_parameters;
                    if (e?.session_token == null || null == e.interview_id || null == e.consent_id) {
                        (P("fallback_bootstrap_incomplete"), p({ type: "CAPTURE_FAILED" }));
                        return;
                    }
                    (T({ sessionToken: e.session_token, interviewId: e.interview_id, consentId: e.consent_id }),
                        p({ type: "FALLBACK_READY" }));
                } catch (e) {
                    (P("fallback_bootstrap_failed"), (f.current = !1), p({ type: "CAPTURE_FAILED" }));
                }
            }
        }, [F.interviewId, c]),
        G = r.useCallback(() => {
            ((f.current = !1),
                E(!1),
                T({ sessionToken: n, interviewId: a, consentId: i }),
                p({ type: "RETRY_CAPTURE" }));
        }, [n, a, i]);
    return (
        r.useEffect(() => {
            if (!m) return;
            let e = new AbortController(),
                { signal: t } = e;
            return (
                !(async function () {
                    let e = F.interviewId;
                    if (0 === e.length) {
                        (P("missing_interview_id"), O(t) || p({ type: "VERIFICATION_FAILED" }));
                        return;
                    }
                    if (null != c) return void c.onCaptureComplete(e);
                    let n = await (async function (e) {
                        try {
                            return (await (0, C.Zo)(e), !0);
                        } catch {
                            return !1;
                        }
                    })(e);
                    !O(t) && (n || (P("registration_failed"), p({ type: "VERIFICATION_FAILED" })));
                })(),
                () => {
                    e.abort();
                }
            );
        }, [m, F.interviewId, c]),
        r.useEffect(() => {
            if ("bootstrapping_fallback" === I) {
                let e = setTimeout(() => {
                    (P("fallback_bootstrap_failed"), (f.current = !1), p({ type: "CAPTURE_FAILED" }));
                }, 3e4);
                return () => {
                    clearTimeout(e);
                };
            }
            if ("waiting_for_result" !== I && !A) return;
            let e = setTimeout(() => {
                (E(!1), P("result_wait_timeout"), p({ type: "VERIFICATION_FAILED" }));
            }, 3e4);
            return () => {
                clearTimeout(e);
            };
        }, [I, A]),
        r.useEffect(() => {
            var e, n;
            let i, r, a;
            if (!o || "capturing" !== I || 0 === F.sessionToken.length) return;
            let c = new AbortController(),
                { signal: _ } = c,
                A =
                    ((e = f.current ? R.VF.ID_VERIFICATION : l),
                    (n = F.sessionToken),
                    (r = U(e, s)),
                    (a = e === R.VF.FACIAL_AGE_ESTIMATION),
                    s
                        ? {
                              tag: "incode-flow",
                              config: { token: n },
                              wasmPipelines: r,
                              captureFailureReason:
                                  e === R.VF.ID_VERIFICATION ? "id_capture_error" : "selfie_capture_error",
                              requiresManualFinish: !1,
                              allowsIdFallback: a,
                          }
                        : e !== R.VF.ID_VERIFICATION
                          ? {
                                tag: "incode-selfie",
                                config: S,
                                wasmPipelines: r,
                                captureFailureReason: "selfie_capture_error",
                                requiresManualFinish: !0,
                                allowsIdFallback: a,
                            }
                          : {
                                tag: "incode-flow",
                                config: { token: n },
                                wasmPipelines: r,
                                captureFailureReason: "id_capture_error",
                                requiresManualFinish: !1,
                                allowsIdFallback: a,
                            }),
                C = !1;
            function y(e) {
                (f.current || P(e), E(!1), p({ type: "FALLBACK_AVAILABLE" }));
            }
            return (
                !(async function () {
                    try {
                        let n;
                        if (
                            (V(),
                            (function () {
                                if (D) return;
                                D = !0;
                                let e = x[L.intl.currentLocale] ?? L.intl.currentLocale,
                                    t = L.intl.string(w.default["S+mgl0"]),
                                    n = { idv2: { capture: { processing: { uploading: t, verifying: t } } } },
                                    i = (0, k.hU)({ lang: e, translations: { en: n, [e]: n } });
                                (i.changeLanguage(e), (0, k.Q5)(i));
                            })(),
                            await (0, h.mj)({
                                apiURL: (n = t.endsWith("/") ? t.slice(0, -1) : t).endsWith("/0") ? n : `${n}/0`,
                                encryption: { mgf1: "sha256" },
                                wasm: { pipelines: A.wasmPipelines },
                            }),
                            O(_) || (await (0, b.T7)({ token: F.sessionToken }), O(_)))
                        )
                            return;
                        let r = u.current;
                        if (null == r) throw Error("Incode capture failed to initialize.");
                        function e() {
                            null != r &&
                                ("incode-selfie" === A.tag &&
                                    (i = (0, v.Ns)((e) => {
                                        "screenOpened" === e.code && e.screen?.endsWith("Exhausted") && (C = !0);
                                    })),
                                (d.current = M(A.tag, {
                                    container: r,
                                    config: A.config,
                                    signal: _,
                                    onFinish: () => {
                                        A.allowsIdFallback && C && !f.current
                                            ? y("selfie_error_triggered_fallback")
                                            : A.requiresManualFinish || A.allowsIdFallback
                                              ? (E(!0),
                                                (async () => {
                                                    try {
                                                        let e = await (0, b.uR)(void 0, _);
                                                        if (O(_)) return;
                                                        let t =
                                                            e?.action === "rejected" ||
                                                            e?.scoreStatus === "FAIL" ||
                                                            e?.scoreStatus === "MANUAL_FAIL";
                                                        if (A.allowsIdFallback && !f.current && t)
                                                            return void y("result_gate_triggered_fallback");
                                                        (E(!1), p({ type: "CAPTURE_COMPLETED" }));
                                                    } catch {
                                                        if (O(_)) return;
                                                        (E(!1),
                                                            P("finish_status_error"),
                                                            p({ type: "VERIFICATION_FAILED" }));
                                                    }
                                                })())
                                              : p({ type: "CAPTURE_COMPLETED" });
                                    },
                                    onError: () => {
                                        A.allowsIdFallback && F.interviewId.length > 0
                                            ? y("selfie_error_triggered_fallback")
                                            : (P(A.captureFailureReason), p({ type: "CAPTURE_FAILED" }));
                                    },
                                })),
                                g(!0));
                        }
                        if (s) e();
                        else {
                            let t = M("incode-consent", {
                                container: r,
                                config: { consentId: F.consentId },
                                signal: _,
                                onFinish: () => {
                                    (t.parentNode?.removeChild(t), e());
                                },
                                onError: () => {
                                    (P("consent_error"), p({ type: "CAPTURE_FAILED" }));
                                },
                            });
                            ((d.current = t), g(!0));
                        }
                    } catch (e) {
                        if (O(_)) return;
                        (P("sdk_init_error"), p({ type: "CAPTURE_FAILED" }));
                    }
                })(),
                () => {
                    (c.abort(), i?.(), g(!1));
                    let e = d.current;
                    (e?.parentNode != null && e.parentNode.removeChild(e), (d.current = null), V());
                }
            );
        }, [t, F, I, l, s, o]),
        {
            containerRef: u,
            error: N,
            waitingForResult: K,
            awaitingFinishStatus: A,
            incodeElementMounted: _,
            retryCapture: G,
            continueWithIdFallback: Q,
            applyFallbackSession: W,
            isFallbackAvailable: B,
            isAwaitingFallbackSession: q,
        }
    );
};
var q = n(935462),
    K = n(825484),
    W = n(679017);
let Q = function (e) {
    let {
            parentComponent: t,
            transitionState: n,
            onBackToStart: r,
            onCancel: a,
            footerRightSlot: s,
            hideFooter: o = !1,
            children: c,
        } = e,
        u =
            s ??
            (null != a
                ? (0, i.jsx)(d.Q, { variant: "secondary", text: L.intl.string(L.t["4gTnU0"]), onClick: a })
                : null),
        f = !o,
        I = f || null != u;
    return (0, i.jsxs)(q.EO, {
        "data-migration-pending": !0,
        transitionState: n,
        className: l()(W.zr, W.rh),
        parentComponent: t,
        size: q.rI.MEDIUM,
        "aria-label": L.intl.string(w.default.eKo6mw),
        children: [
            (0, i.jsx)(q.$m, {
                "data-migration-pending": !0,
                className: l()(W.Qs, W.WM),
                scrollbarType: "none",
                children: c,
            }),
            I
                ? (0, i.jsx)(q.jl, {
                      "data-migration-pending": !0,
                      children: (0, i.jsxs)(K.e, {
                          justify: f ? "space-between" : "end",
                          fullWidthContainer: !0,
                          children: [
                              f
                                  ? (0, i.jsx)(d.Q, {
                                        variant: "secondary",
                                        text: L.intl.string(L.t.fjKFae),
                                        onClick: r,
                                    })
                                  : null,
                              u,
                          ],
                      }),
                  })
                : null,
        ],
    });
};
var G = n(610402),
    Y = n(664490),
    J = n(603494),
    $ = n(700129);
let z = function (e) {
    let { onClose: t, onComplete: n, onCancel: a, hideFooter: h, onDeviceIdCapture: v, transitionState: b } = e,
        y = !0 === e.pickerMode ? null : e.initialSession,
        k = !0 === e.pickerMode ? null : e.initialMethod,
        T = r.useRef(!1),
        [m, N] = r.useState(k),
        [D, x] = r.useState(y),
        [S, j] = r.useState(!1),
        V = r.useCallback(async (e) => {
            (N(e), j(!1), x(null));
            try {
                let t = await (0, C.D0)(e);
                null == t ? j(!0) : x(t);
            } catch {
                j(!0);
            }
        }, []),
        O = r.useCallback(() => {
            T.current || ((T.current = !0), n(), t());
        }, [n, t]),
        P = (0, s.M)((0, g.Ay)()),
        M = !0 === h,
        U = r.useMemo(() => (M ? { onCaptureComplete: G.Qk, onFallbackRequest: G.qm } : void 0), [M]),
        {
            containerRef: q,
            error: K,
            waitingForResult: W,
            awaitingFinishStatus: z,
            incodeElementMounted: X,
            retryCapture: Z,
            continueWithIdFallback: H,
            applyFallbackSession: ee,
            isFallbackAvailable: et,
            isAwaitingFallbackSession: en,
        } = B({
            apiUrl: D?.apiUrl ?? "",
            sessionToken: D?.sessionToken ?? "",
            consentId: D?.consentId ?? "",
            interviewId: D?.interviewId ?? "",
            flow: m ?? void 0,
            onDeviceIdCapture: v,
            enabled: null != m && null != D,
            webviewHost: U,
        });
    r.useEffect(() => {
        if (!M || !en) return;
        let e = window;
        return (
            (e[G.fl] = ee),
            () => {
                e[G.fl] === ee && delete e[G.fl];
            }
        );
    }, [M, en, ee]);
    let ei = K || S,
        er = r.useCallback(() => {
            S && null != m ? V(m) : Z();
        }, [S, m, V, Z]),
        ea = r.useCallback(() => {
            !h && (0, o.kB)(R.SW) && (0, F.Q9)() && O();
        }, [O, h]);
    (0, F.dZ)(ea);
    let el = r.useCallback(() => {
            (a?.(), t());
        }, [a, t]),
        es = null;
    return (et ||
        en ||
        (ei
            ? (es = (0, i.jsx)(c.$, {
                  variant: "secondary",
                  icon: u.RefreshIcon,
                  text: L.intl.string(L.t["/nicWo"]),
                  onClick: er,
              }))
            : null != a &&
              (es = (0, i.jsx)(d.Q, { variant: "secondary", text: L.intl.string(L.t["4gTnU0"]), onClick: el }))),
    null == m)
        ? (0, i.jsx)(f.k, {
              transitionState: b,
              onClose: t,
              gradientColor: "blue",
              graphic: { type: "image", src: $.A },
              title: L.intl.string(w.default.eZvwAe),
              subtitle: L.intl.string(w.default["5yWXmT"]),
              actionBarInput: (0, i.jsx)(d.Q, { variant: "secondary", text: L.intl.string(L.t.fjKFae), onClick: t }),
              children: (0, i.jsxs)(I.B, {
                  direction: "vertical",
                  gap: 8,
                  children: [
                      (0, i.jsx)(E.PQ, {
                          variant: "clickable",
                          title: L.intl.string(w.default.rgXXcW),
                          description: L.intl.string(w.default.fm7qBC),
                          onButtonPress: () => {
                              V(R.VF.FACIAL_AGE_ESTIMATION);
                          },
                      }),
                      (0, i.jsx)(E.PQ, {
                          variant: "clickable",
                          title: L.intl.string(w.default["NeVlw/"]),
                          description: L.intl.string(w.default.ARmJ0M),
                          onButtonPress: () => {
                              V(R.VF.ID_VERIFICATION);
                          },
                      }),
                  ],
              }),
          })
        : (0, i.jsx)(Q, {
              parentComponent: "IncodeAgeVerificationModal",
              transitionState: b,
              onBackToStart: t,
              footerRightSlot: es,
              hideFooter: h,
              children: ei
                  ? (0, i.jsx)(
                        "div",
                        {
                            className: l()(J.qV, J.eg),
                            children: (0, i.jsx)(p.E, {
                                variant: "body-sm/medium",
                                color: "text-muted",
                                className: J.h5,
                                children: L.intl.string((0, A.dU)(L.t.c6kn6F, Y.default.IK9rxE)),
                            }),
                        },
                        "status",
                    )
                  : et || en
                    ? (0, i.jsx)(
                          "div",
                          {
                              className: l()(J.qV, J.eg),
                              children: (0, i.jsxs)(I.B, {
                                  direction: "vertical",
                                  gap: 24,
                                  align: "center",
                                  children: [
                                      (0, i.jsx)(p.E, {
                                          variant: "body-md/medium",
                                          color: "text-default",
                                          className: J.h5,
                                          children: L.intl.string(en ? w.default["s+qGhK"] : w.default["Ae/g7X"]),
                                      }),
                                      (0, i.jsx)(c.$, {
                                          variant: "primary",
                                          text: L.intl.string(w.default.eVjNWp),
                                          loading: en,
                                          onClick: () => {
                                              H();
                                          },
                                      }),
                                  ],
                              }),
                          },
                          "status",
                      )
                    : W
                      ? (0, i.jsxs)(
                            "div",
                            {
                                className: l()(J.qV, J.eg),
                                children: [
                                    (0, i.jsx)(_.y, { type: _.y.Type.SPINNING_CIRCLE }),
                                    (0, i.jsx)(p.E, {
                                        variant: "body-sm/medium",
                                        color: "text-muted",
                                        className: J.h5,
                                        children: L.intl.string(L.t.wJVyYR),
                                    }),
                                ],
                            },
                            "status",
                        )
                      : (0, i.jsxs)(
                            "div",
                            {
                                className: l()(J.yq, { [J.GS]: h }),
                                children: [
                                    (0, i.jsx)("div", {
                                        ref: q,
                                        "data-incode-theme": P ? "dark" : "light",
                                        className: l()(J.qV, { [J.GS]: h }),
                                    }),
                                    !X || z
                                        ? (0, i.jsx)("div", {
                                              className: J.BT,
                                              children: (0, i.jsx)(_.y, { type: _.y.Type.SPINNING_CIRCLE }),
                                          })
                                        : null,
                                ],
                            },
                            "capture",
                        ),
          });
};
