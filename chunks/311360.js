n.d(t, { default: () => J });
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
    p = n(331322),
    I = n(834730),
    _ = n(289873);
(n(131593), n(861431), n(323077), n(21919));
var g = n(736653),
    A = n(632738),
    E = n(295972),
    C = n(36149),
    F = n(979555),
    h = n(200432),
    v = n(844887),
    b = n(995489),
    y = n(720270),
    k = n(731738),
    T = n(913379),
    m = n(40449),
    R = n(46742),
    w = n(792996),
    L = n(77825);
let N = !1,
    D = { da: "da-DK", fi: "fi-FI", no: "nb-NO" },
    x = {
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
function S(e, t) {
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
function j() {
    try {
        (0, F.cL)();
    } catch {}
}
function V(e) {
    return e.aborted;
}
function O(e) {
    T.A.increment({ name: k.K.INCODE_VERIFICATION_FAILED, tags: [`reason:${e}`] });
}
function P(e, t) {
    let { container: n, config: i, signal: r, onFinish: a, onError: l } = t,
        s = document.createElement(e);
    s.className = L.x;
    let o = !1;
    function c(e) {
        V(r) || o || ((o = !0), e());
    }
    return ((s.onFinish = () => c(a)), (s.onError = () => c(l)), (s.config = i), n.appendChild(s), s);
}
function M(e, t) {
    return t
        ? []
        : e !== m.VF.ID_VERIFICATION
          ? !0 === x.onDeviceFaceResultsSubmissionEnabled
              ? ["selfie", "onDeviceSelfie"]
              : ["selfie"]
          : [];
}
let U = function (e) {
    let {
            apiUrl: t,
            sessionToken: n,
            consentId: i,
            interviewId: a,
            flow: l = m.VF.FACIAL_AGE_ESTIMATION,
            onDeviceIdCapture: s = !1,
            enabled: o = !0,
            webviewHost: c,
        } = e,
        u = r.useRef(null),
        d = r.useRef(null),
        f = r.useRef(!1),
        [p, I] = r.useReducer(S, "capturing"),
        [_, g] = r.useState(!1),
        [A, C] = r.useState(!1),
        [k, T] = r.useState({ sessionToken: n, interviewId: a, consentId: i });
    (r.useEffect(() => {
        let e = M(l, s);
        0 !== e.length && (0, b.ZU)((0, b.Dz)({ pipelines: e })).catch(() => {});
    }, []),
        r.useEffect(() => {
            T((e) =>
                e.sessionToken === n && e.interviewId === a && e.consentId === i
                    ? e
                    : ((f.current = !1), { sessionToken: n, interviewId: a, consentId: i }),
            );
        }, [n, a, i]),
        r.useEffect(() => {
            C(!1);
        }, [k.sessionToken, k.interviewId]));
    let L = "waiting_for_result" === p,
        U = "error" === p,
        B = "fallback_available" === p,
        q = "bootstrapping_fallback" === p,
        K = "waiting_for_result" === p || "bootstrapping_fallback" === p,
        W = r.useCallback(
            (e) => {
                if ("bootstrapping_fallback" === p) {
                    if ("error" in e) {
                        (O("fallback_bootstrap_failed"), (f.current = !1), I({ type: "CAPTURE_FAILED" }));
                        return;
                    }
                    (T((t) => ({ sessionToken: e.sessionToken, interviewId: e.interviewId, consentId: t.consentId })),
                        I({ type: "FALLBACK_READY" }));
                }
            },
            [p],
        ),
        Q = r.useCallback(async () => {
            if (!f.current) {
                if (((f.current = !0), I({ type: "FALLBACK_STARTED" }), null != c))
                    return void c.onFallbackRequest(k.interviewId);
                try {
                    let e = (await (0, E.eb)({ previousInterviewId: k.interviewId })).incode_parameters;
                    if (e?.session_token == null || null == e.interview_id || null == e.consent_id) {
                        (O("fallback_bootstrap_incomplete"), I({ type: "CAPTURE_FAILED" }));
                        return;
                    }
                    (T({ sessionToken: e.session_token, interviewId: e.interview_id, consentId: e.consent_id }),
                        I({ type: "FALLBACK_READY" }));
                } catch (e) {
                    (O("fallback_bootstrap_failed"), (f.current = !1), I({ type: "CAPTURE_FAILED" }));
                }
            }
        }, [k.interviewId, c]),
        G = r.useCallback(() => {
            ((f.current = !1),
                C(!1),
                T({ sessionToken: n, interviewId: a, consentId: i }),
                I({ type: "RETRY_CAPTURE" }));
        }, [n, a, i]);
    return (
        r.useEffect(() => {
            if (!L) return;
            let e = new AbortController(),
                { signal: t } = e;
            return (
                !(async function () {
                    let e = k.interviewId;
                    if (0 === e.length) {
                        (O("missing_interview_id"), V(t) || I({ type: "VERIFICATION_FAILED" }));
                        return;
                    }
                    if (null != c) return void c.onCaptureComplete(e);
                    let n = await (async function (e) {
                        try {
                            return (await (0, E.Zo)(e), !0);
                        } catch {
                            return !1;
                        }
                    })(e);
                    !V(t) && (n || (O("registration_failed"), I({ type: "VERIFICATION_FAILED" })));
                })(),
                () => {
                    e.abort();
                }
            );
        }, [L, k.interviewId, c]),
        r.useEffect(() => {
            if ("bootstrapping_fallback" === p) {
                let e = setTimeout(() => {
                    (O("fallback_bootstrap_failed"), (f.current = !1), I({ type: "CAPTURE_FAILED" }));
                }, 3e4);
                return () => {
                    clearTimeout(e);
                };
            }
            if ("waiting_for_result" !== p && !A) return;
            let e = setTimeout(() => {
                (C(!1), O("result_wait_timeout"), I({ type: "VERIFICATION_FAILED" }));
            }, 3e4);
            return () => {
                clearTimeout(e);
            };
        }, [p, A]),
        r.useEffect(() => {
            var e, n;
            let i, r, a;
            if (!o || "capturing" !== p || 0 === k.sessionToken.length) return;
            let c = new AbortController(),
                { signal: _ } = c,
                A =
                    ((e = f.current ? m.VF.ID_VERIFICATION : l),
                    (n = k.sessionToken),
                    (r = M(e, s)),
                    (a = e === m.VF.FACIAL_AGE_ESTIMATION),
                    s
                        ? {
                              tag: "incode-flow",
                              config: { token: n },
                              wasmPipelines: r,
                              captureFailureReason:
                                  e === m.VF.ID_VERIFICATION ? "id_capture_error" : "selfie_capture_error",
                              requiresManualFinish: !1,
                              allowsIdFallback: a,
                          }
                        : e !== m.VF.ID_VERIFICATION
                          ? {
                                tag: "incode-selfie",
                                config: x,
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
                E = !1;
            function b(e) {
                (f.current || O(e), C(!1), I({ type: "FALLBACK_AVAILABLE" }));
            }
            return (
                !(async function () {
                    try {
                        let n;
                        if (
                            (j(),
                            (function () {
                                if (N) return;
                                N = !0;
                                let e = D[w.intl.currentLocale] ?? w.intl.currentLocale,
                                    t = w.intl.string(R.default["S+mgl0"]),
                                    n = { idv2: { capture: { processing: { uploading: t, verifying: t } } } },
                                    i = (0, y.hU)({ lang: e, translations: { en: n, [e]: n } });
                                (i.changeLanguage(e), (0, y.Q5)(i));
                            })(),
                            await (0, F.mj)({
                                apiURL: (n = t.endsWith("/") ? t.slice(0, -1) : t).endsWith("/0") ? n : `${n}/0`,
                                encryption: { mgf1: "sha256" },
                                wasm: { pipelines: A.wasmPipelines },
                            }),
                            V(_) || (await (0, v.T7)({ token: k.sessionToken }), V(_)))
                        )
                            return;
                        let r = u.current;
                        if (null == r) throw Error("Incode capture failed to initialize.");
                        function e() {
                            null != r &&
                                ("incode-selfie" === A.tag &&
                                    (i = (0, h.Ns)((e) => {
                                        "screenOpened" === e.code && e.screen?.endsWith("Exhausted") && (E = !0);
                                    })),
                                (d.current = P(A.tag, {
                                    container: r,
                                    config: A.config,
                                    signal: _,
                                    onFinish: () => {
                                        A.allowsIdFallback && E && !f.current
                                            ? b("selfie_error_triggered_fallback")
                                            : A.requiresManualFinish || A.allowsIdFallback
                                              ? (C(!0),
                                                (async () => {
                                                    try {
                                                        let e = await (0, v.uR)(void 0, _);
                                                        if (V(_)) return;
                                                        let t =
                                                            e?.action === "rejected" ||
                                                            e?.scoreStatus === "FAIL" ||
                                                            e?.scoreStatus === "MANUAL_FAIL";
                                                        if (A.allowsIdFallback && !f.current && t)
                                                            return void b("result_gate_triggered_fallback");
                                                        (C(!1), I({ type: "CAPTURE_COMPLETED" }));
                                                    } catch {
                                                        if (V(_)) return;
                                                        (C(!1),
                                                            O("finish_status_error"),
                                                            I({ type: "VERIFICATION_FAILED" }));
                                                    }
                                                })())
                                              : I({ type: "CAPTURE_COMPLETED" });
                                    },
                                    onError: () => {
                                        A.allowsIdFallback && k.interviewId.length > 0
                                            ? b("selfie_error_triggered_fallback")
                                            : (O(A.captureFailureReason), I({ type: "CAPTURE_FAILED" }));
                                    },
                                })),
                                g(!0));
                        }
                        if (s) e();
                        else {
                            let t = P("incode-consent", {
                                container: r,
                                config: { consentId: k.consentId },
                                signal: _,
                                onFinish: () => {
                                    (t.parentNode?.removeChild(t), e());
                                },
                                onError: () => {
                                    (O("consent_error"), I({ type: "CAPTURE_FAILED" }));
                                },
                            });
                            ((d.current = t), g(!0));
                        }
                    } catch (e) {
                        if (V(_)) return;
                        (O("sdk_init_error"), I({ type: "CAPTURE_FAILED" }));
                    }
                })(),
                () => {
                    (c.abort(), i?.(), g(!1));
                    let e = d.current;
                    (e?.parentNode != null && e.parentNode.removeChild(e), (d.current = null), j());
                }
            );
        }, [t, k, p, l, s, o]),
        {
            containerRef: u,
            error: U,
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
var B = n(935462),
    q = n(825484),
    K = n(679017);
let W = function (e) {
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
                ? (0, i.jsx)(d.Q, { variant: "secondary", text: w.intl.string(w.t["4gTnU0"]), onClick: a })
                : null),
        f = !o,
        p = f || null != u;
    return (0, i.jsxs)(B.EO, {
        "data-migration-pending": !0,
        transitionState: n,
        className: l()(K.zr, K.rh),
        parentComponent: t,
        size: B.rI.MEDIUM,
        "aria-label": w.intl.string(R.default.eKo6mw),
        children: [
            (0, i.jsx)(B.$m, {
                "data-migration-pending": !0,
                className: l()(K.Qs, K.WM),
                scrollbarType: "none",
                children: c,
            }),
            p
                ? (0, i.jsx)(B.jl, {
                      "data-migration-pending": !0,
                      children: (0, i.jsxs)(q.e, {
                          justify: f ? "space-between" : "end",
                          fullWidthContainer: !0,
                          children: [
                              f
                                  ? (0, i.jsx)(d.Q, {
                                        variant: "secondary",
                                        text: w.intl.string(w.t.fjKFae),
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
var Q = n(610402),
    G = n(603494),
    Y = n(700129);
let J = function (e) {
    let { onClose: t, onComplete: n, onCancel: a, hideFooter: F, onDeviceIdCapture: h, transitionState: v } = e,
        b = !0 === e.pickerMode ? null : e.initialSession,
        y = !0 === e.pickerMode ? null : e.initialMethod,
        k = r.useRef(!1),
        [T, L] = r.useState(y),
        [N, D] = r.useState(b),
        [x, S] = r.useState(!1),
        j = r.useCallback(async (e) => {
            (L(e), S(!1), D(null));
            try {
                let t = await (0, E.D0)(e);
                null == t ? S(!0) : D(t);
            } catch {
                S(!0);
            }
        }, []),
        V = r.useCallback(() => {
            k.current || ((k.current = !0), n(), t());
        }, [n, t]),
        O = (0, s.M)((0, g.Ay)()),
        P = !0 === F,
        M = r.useMemo(() => (P ? { onCaptureComplete: Q.Qk, onFallbackRequest: Q.qm } : void 0), [P]),
        {
            containerRef: B,
            error: q,
            waitingForResult: K,
            awaitingFinishStatus: J,
            incodeElementMounted: $,
            retryCapture: z,
            continueWithIdFallback: X,
            applyFallbackSession: Z,
            isFallbackAvailable: H,
            isAwaitingFallbackSession: ee,
        } = U({
            apiUrl: N?.apiUrl ?? "",
            sessionToken: N?.sessionToken ?? "",
            consentId: N?.consentId ?? "",
            interviewId: N?.interviewId ?? "",
            flow: T ?? void 0,
            onDeviceIdCapture: h,
            enabled: null != T && null != N,
            webviewHost: M,
        });
    r.useEffect(() => {
        if (!P || !ee) return;
        let e = window;
        return (
            (e[Q.fl] = Z),
            () => {
                e[Q.fl] === Z && delete e[Q.fl];
            }
        );
    }, [P, ee, Z]);
    let et = q || x,
        en = r.useCallback(() => {
            x && null != T ? j(T) : z();
        }, [x, T, j, z]),
        ei = r.useCallback(() => {
            !F && (0, o.kB)(m.SW) && (0, C.Q9)() && V();
        }, [V, F]);
    (0, C.dZ)(ei);
    let er = r.useCallback(() => {
            (a?.(), t());
        }, [a, t]),
        ea = null;
    return (H ||
        ee ||
        (et
            ? (ea = (0, i.jsx)(c.$, {
                  variant: "secondary",
                  icon: u.RefreshIcon,
                  text: w.intl.string(w.t["/nicWo"]),
                  onClick: en,
              }))
            : null != a &&
              (ea = (0, i.jsx)(d.Q, { variant: "secondary", text: w.intl.string(w.t["4gTnU0"]), onClick: er }))),
    null == T)
        ? (0, i.jsx)(f.k, {
              transitionState: v,
              onClose: t,
              gradientColor: "blue",
              graphic: { type: "image", src: Y.A },
              title: w.intl.string(R.default.eZvwAe),
              subtitle: w.intl.string(R.default["5yWXmT"]),
              actionBarInput: (0, i.jsx)(d.Q, { variant: "secondary", text: w.intl.string(w.t.fjKFae), onClick: t }),
              children: (0, i.jsxs)(p.B, {
                  direction: "vertical",
                  gap: 8,
                  children: [
                      (0, i.jsx)(A.PQ, {
                          variant: "clickable",
                          title: w.intl.string(R.default.rgXXcW),
                          description: w.intl.string(R.default.fm7qBC),
                          onButtonPress: () => {
                              j(m.VF.FACIAL_AGE_ESTIMATION);
                          },
                      }),
                      (0, i.jsx)(A.PQ, {
                          variant: "clickable",
                          title: w.intl.string(R.default["NeVlw/"]),
                          description: w.intl.string(R.default.ARmJ0M),
                          onButtonPress: () => {
                              j(m.VF.ID_VERIFICATION);
                          },
                      }),
                  ],
              }),
          })
        : (0, i.jsx)(W, {
              parentComponent: "IncodeAgeVerificationModal",
              transitionState: v,
              onBackToStart: t,
              footerRightSlot: ea,
              hideFooter: F,
              children: et
                  ? (0, i.jsx)(
                        "div",
                        {
                            className: l()(G.qV, G.eg),
                            children: (0, i.jsx)(I.E, {
                                variant: "body-sm/medium",
                                color: "text-muted",
                                className: G.h5,
                                children: w.intl.string(w.t.c6kn6F),
                            }),
                        },
                        "status",
                    )
                  : H || ee
                    ? (0, i.jsx)(
                          "div",
                          {
                              className: l()(G.qV, G.eg),
                              children: (0, i.jsxs)(p.B, {
                                  direction: "vertical",
                                  gap: 24,
                                  align: "center",
                                  children: [
                                      (0, i.jsx)(I.E, {
                                          variant: "body-md/medium",
                                          color: "text-default",
                                          className: G.h5,
                                          children: w.intl.string(ee ? R.default["s+qGhK"] : R.default["Ae/g7X"]),
                                      }),
                                      (0, i.jsx)(c.$, {
                                          variant: "primary",
                                          text: w.intl.string(R.default.eVjNWp),
                                          loading: ee,
                                          onClick: () => {
                                              X();
                                          },
                                      }),
                                  ],
                              }),
                          },
                          "status",
                      )
                    : K
                      ? (0, i.jsxs)(
                            "div",
                            {
                                className: l()(G.qV, G.eg),
                                children: [
                                    (0, i.jsx)(_.y, { type: _.y.Type.SPINNING_CIRCLE }),
                                    (0, i.jsx)(I.E, {
                                        variant: "body-sm/medium",
                                        color: "text-muted",
                                        className: G.h5,
                                        children: w.intl.string(w.t.wJVyYR),
                                    }),
                                ],
                            },
                            "status",
                        )
                      : (0, i.jsxs)(
                            "div",
                            {
                                className: l()(G.yq, { [G.GS]: F }),
                                children: [
                                    (0, i.jsx)("div", {
                                        ref: B,
                                        "data-incode-theme": O ? "dark" : "light",
                                        className: l()(G.qV, { [G.GS]: F }),
                                    }),
                                    !$ || J
                                        ? (0, i.jsx)("div", {
                                              className: G.BT,
                                              children: (0, i.jsx)(_.y, { type: _.y.Type.SPINNING_CIRCLE }),
                                          })
                                        : null,
                                ],
                            },
                            "capture",
                        ),
          });
};
