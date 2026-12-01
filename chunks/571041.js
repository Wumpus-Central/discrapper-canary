let r, l;
n.d(t, { default: () => K });
var i = n(477900),
    o = n(582128),
    c = n(503698),
    a = n.n(c),
    u = n(333007),
    s = n(231723),
    d = n(315710),
    f = n(289873),
    p = n(772707),
    h = n(129230),
    k = n(188567),
    E = n(964486),
    m = n(295562),
    y = n(652215);
n(321073);
var C = n(457204),
    w = n(955205),
    v = n(115560);
function b(e) {
    try {
        e();
    } catch (e) {
        setTimeout(() => {
            throw e;
        }, 0);
    }
}
let A = {
        110100: "invalid-sitekey",
        110110: "sitekey-not-found",
        110200: "domain-not-authorized",
        110600: "challenge-timeout",
        110620: "interaction-timeout",
        200100: "clock-or-cache-problem",
        200500: "iframe-load-error",
        400020: "invalid-sitekey",
        400070: "sitekey-disabled",
    },
    g = "turnstile-script",
    _ = "turnstileOnLoad",
    T = "unloaded",
    L = x();
function x() {
    return new Promise((e, t) => {
        ((r = e), (l = t));
    });
}
function R() {
    Reflect.deleteProperty(window, _);
}
function S() {
    "ready" !== T && null != window.turnstile && ((T = "ready"), R(), r?.());
}
let P = {
    normal: { width: 300, height: 65 },
    compact: { width: 150, height: 140 },
    invisible: { width: 0, height: 0, overflow: "hidden" },
};
function j(e) {
    let {
            sitekey: t,
            theme: n,
            size: r,
            onLoad: c,
            onVerify: a,
            onError: u,
            onExpire: s,
            onUnknownVendorErrorCode: d,
            onLifecycleEvent: f,
        } = e,
        p = o.useRef(null),
        h = o.useRef(null),
        k = o.useRef({
            onLoad: c,
            onVerify: a,
            onError: u,
            onExpire: s,
            onUnknownVendorErrorCode: d,
            onLifecycleEvent: f,
        });
    ((k.current = {
        onLoad: c,
        onVerify: a,
        onError: u,
        onExpire: s,
        onUnknownVendorErrorCode: d,
        onLifecycleEvent: f,
    }),
        o.useEffect(() => {
            let e = !1,
                i = 0,
                o = null,
                c = null;
            function a() {
                (c?.stop(),
                    (c = (function (e) {
                        let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2e4,
                            n = !1,
                            r = setTimeout(() => {
                                ((r = null), e(n));
                            }, t);
                        return {
                            markInteractive() {
                                n = !0;
                            },
                            stop() {
                                null != r && (clearTimeout(r), (r = null));
                            },
                        };
                    })((e) => {
                        b(() => k.current.onLifecycleEvent?.(e ? "interactive-stall" : "stall"));
                    })));
            }
            return (
                (function () {
                    if (null != window.turnstile) return (S(), L);
                    if (
                        ("unloaded" === T &&
                            ((T = "loading"),
                            Object.assign(window, {
                                [_]() {
                                    S();
                                },
                            })),
                        null == document.getElementById(g))
                    ) {
                        let e = document.createElement("script");
                        ((e.src = `https://challenges.cloudflare.com/turnstile/v0/api.js?onload=${_}&render=explicit`),
                            (e.id = g),
                            (e.async = !0),
                            (e.defer = !0),
                            (e.onerror = () => {
                                !(function (e) {
                                    if ("ready" === T) return;
                                    ((T = "unloaded"), R(), document.getElementById(g)?.remove());
                                    let t = l;
                                    ((L = x()), t?.(e ?? Error("Turnstile script failed to load")));
                                })(Error("Turnstile script failed to load"));
                            }),
                            document.body.appendChild(e));
                    }
                    return L;
                })()
                    .then(() => {
                        if (e || null == p.current || null == window.turnstile) return;
                        let l = "invisible" === r ? "normal" : (r ?? "normal");
                        (a(),
                            (h.current = window.turnstile.render(p.current, {
                                sitekey: t,
                                theme: n ?? "auto",
                                size: l,
                                retry: "never",
                                callback: (e) => {
                                    (c?.stop(), b(() => k.current.onVerify(e)));
                                },
                                "error-callback": (t) => {
                                    c?.stop();
                                    let n = (function (e) {
                                        if (null == e) return "unknown";
                                        let t = e.trim();
                                        return "" === t
                                            ? "unknown"
                                            : null != A[t]
                                              ? A[t]
                                              : t.startsWith("300") || t.startsWith("600")
                                                ? "generic-challenge-error"
                                                : "unknown";
                                    })(t);
                                    return (
                                        "unknown" === n && b(() => k.current.onUnknownVendorErrorCode?.(t)),
                                        b(() => k.current.onError?.(n)),
                                        null != o ||
                                            i >= 3 ||
                                            (i++,
                                            (o = setTimeout(() => {
                                                if (((o = null), !e && null != h.current && null != window.turnstile)) {
                                                    a();
                                                    try {
                                                        window.turnstile.reset(h.current);
                                                    } catch (e) {
                                                        throw (c?.stop(), e);
                                                    }
                                                }
                                            }, 3e3)),
                                            !0)
                                    );
                                },
                                "expired-callback": () => {
                                    b(() => k.current.onExpire?.());
                                },
                                "before-interactive-callback": () => {
                                    (c?.markInteractive(), b(() => k.current.onLifecycleEvent?.("interactive")));
                                },
                                "after-interactive-callback": () => {
                                    b(() => k.current.onLifecycleEvent?.("interactive-end"));
                                },
                                "unsupported-callback": () => {
                                    (c?.stop(), b(() => k.current.onLifecycleEvent?.("unsupported")));
                                },
                                "timeout-callback": () => {
                                    b(() => k.current.onLifecycleEvent?.("timeout"));
                                },
                            })),
                            b(() => k.current.onLoad?.()));
                    })
                    .catch(() => {
                        (c?.stop(), e || b(() => k.current.onError?.("script-error")));
                    }),
                () => {
                    ((e = !0),
                        c?.stop(),
                        null != o && clearTimeout(o),
                        null != h.current &&
                            null != window.turnstile &&
                            (window.turnstile.remove(h.current), (h.current = null)));
                }
            );
        }, [t, n, r]));
    let E = P[r ?? "normal"];
    return (0, i.jsx)("div", { ref: p, style: E });
}
var M = n(731738),
    N = n(319400),
    H = n(267102),
    I = n(913379),
    O = n(856383),
    V = n(241003);
let D = new Set([
        "rate-limited",
        "network-error",
        "invalid-data",
        "challenge-error",
        "challenge-closed",
        "challenge-expired",
        "missing-captcha",
        "invalid-captcha-id",
        "internal-error",
        "script-error",
        "invalid-sitekey",
        "sitekey-not-found",
        "sitekey-disabled",
        "domain-not-authorized",
        "challenge-timeout",
        "interaction-timeout",
        "clock-or-cache-problem",
        "iframe-load-error",
        "generic-challenge-error",
    ]),
    z = (e) => {
        let {
                captchaService: t = N.MS.RECAPTCHA,
                sitekey: n,
                rqdata: r,
                onRender: l,
                onVerify: c,
                onError: a,
                onOpen: u,
                onClose: s,
                onChalExpired: d,
                size: f,
                userflow: p,
                ...k
            } = e,
            E = o.useRef(null),
            A = (0, v.A)(),
            g = (0, H._o)().document.head,
            [_, T] = o.useState(!1),
            L = o.useCallback(
                (e) => {
                    b(() =>
                        h.default.track(y.HAw.CAPTCHA_EVENT, {
                            captcha_event_name: e,
                            captcha_service: t,
                            sitekey: n,
                            captcha_flow_key: A,
                        }),
                    );
                },
                [A, t, n],
            ),
            x = o.useCallback(
                (e, n) => {
                    let r = [`event_name:${e}`, `captcha_service:${t}`];
                    (null != n && r.push(`error_code:${n}`),
                        b(() => I.A.increment({ name: M.K.CAPTCHA_EVENT, tags: r })));
                },
                [t],
            ),
            R = o.useCallback(() => {
                t === N.MS.HCAPTCHA &&
                    (null != r && "" !== r && null != E.current && E.current?.setData({ rqdata: r }),
                    "invisible" === f && null != E.current && E.current?.execute());
            }, [r, E, f, t]),
            S = o.useCallback(() => {
                (_ || (L("initial-load"), x("initial-load"), T(!0)), R());
            }, [x, _, L, R]);
        (o.useEffect(() => {
            R();
        }, [R]),
            o.useEffect(() => {
                S();
            }, [S]));
        let P = o.useCallback(
                (e) => {
                    (L("error"), x("error", null != e && D.has(e) ? e : "unknown"), R(), a?.());
                },
                [L, x, R, a],
            ),
            z = o.useCallback(
                (e) => {
                    (L("verify"), x("verify"), c(e));
                },
                [x, c, L],
            ),
            U = o.useCallback(() => {
                (L("render"), (0, m.emitCaptchaDistributionMetric)(p), l?.());
            }, [l, L, p]),
            $ = o.useCallback(() => {
                (L("open"), x("open"), (0, m.emitCaptchaDistributionMetric)(p), u?.());
            }, [x, u, L, p]),
            G = o.useCallback(() => {
                (L("close"), x("cancel"), s?.(), R());
            }, [s, L, x, R]),
            B = o.useCallback(() => {
                (L("chal-expire"), x("chal-expire"), d?.());
            }, [d, L, x]),
            K = o.useCallback((e) => {
                O.A.captureMessage(`Unknown Turnstile error code: ${e}`, {
                    tags: { captcha_service: N.MS.TURNSTILE, vendor_error_code: e ?? "undefined" },
                });
            }, []),
            W = o.useCallback(
                (e) => {
                    (L(e), x(e));
                },
                [L, x],
            );
        switch (((null == n || "" === n) && (n = y._Ak), t)) {
            case N.MS.RECAPTCHA:
                return (0, i.jsx)(w.A, { ...k, onLoad: S, onRender: U, onVerify: z, onError: P, sitekey: n });
            case N.MS.RECAPTCHA_ENTERPRISE:
                return (0, i.jsx)(V.d, {
                    ...k,
                    onLoad: S,
                    onRender: U,
                    onVerify: z,
                    onError: P,
                    sitekey: n,
                    action: p,
                });
            case N.MS.HCAPTCHA:
                return (0, i.jsx)(C.A, {
                    ref: E,
                    ...k,
                    sitekey: n,
                    scriptLocation: g,
                    onLoad: S,
                    onError: P,
                    onVerify: z,
                    onChalExpired: B,
                    onOpen: $,
                    onClose: G,
                    size: f,
                    reCaptchaCompat: !1,
                });
            case N.MS.TURNSTILE:
                return (0, i.jsx)(j, {
                    sitekey: n,
                    theme: k.theme,
                    size: f,
                    onLoad: S,
                    onVerify: z,
                    onError: P,
                    onExpire: B,
                    onUnknownVendorErrorCode: K,
                    onLifecycleEvent: W,
                });
            default:
                return (0, i.jsx)(w.A, { ...k, sitekey: n, onLoad: S, onRender: U, onVerify: z, onError: P });
        }
    };
var U = n(792996),
    $ = n(423075);
let G = new Set([s.ip.ENTERING, s.ip.ENTERED]);
function B() {
    let e = o.useRef(null);
    return ((0, d.tj)(e, { disable: !0 }), null);
}
function K(e) {
    let {
            onClose: t,
            onCaptchaVerify: n,
            onReject: r,
            transitionState: l,
            headerText: c,
            bodyText: s,
            rqtoken: d,
            serveInvisible: C,
            ...w
        } = e,
        v = (function (e) {
            let { onReject: t, analyticsType: n = "Guild Join Captcha" } = e,
                r = o.useRef(!0);
            return (
                (0, E.Ay)(() => () => {
                    r.current && t?.(m.CaptchaError.CANCEL);
                }),
                o.useEffect(
                    () => (
                        h.default.track(y.HAw.OPEN_MODAL, { type: n }),
                        () => {
                            r.current && h.default.track(y.HAw.MODAL_DISMISSED, { type: n });
                        }
                    ),
                    [n],
                ),
                function () {
                    r.current = !1;
                }
            );
        })({ onReject: r }),
        [b, A] = o.useState(!1);
    if (
        (o.useEffect(() => {
            k._.subscribe(y.jej.LAYER_POP_ESCAPE_KEY, t);
        }, [t]),
        o.useEffect(() => {
            h.default.track(y.HAw.OPEN_MODAL, { type: "Captcha Modal" });
        }, []),
        null == l || !G.has(l))
    )
        return null;
    let g = (0, i.jsxs)("div", {
        className: a()($.GC, $.P),
        children: [
            C && (0, i.jsx)(f.y, { type: f.y.Type.SPINNING_CIRCLE }),
            b && (0, i.jsx)(B, {}),
            (0, i.jsx)(z, {
                size: C ? "invisible" : void 0,
                onVerify: function (e) {
                    (v(), n(e, d), t());
                },
                onOpen: function () {
                    (0, u.flushSync)(() => A(!0));
                },
                onClose: function () {
                    (A(!1), C && t());
                },
                ...w,
            }),
        ],
    });
    return (0, i.jsx)(p.k, {
        transitionState: l,
        onClose: t,
        size: "sm",
        gradientColor: "blue",
        graphic: { type: "image", src: "/assets/a1c385fb82c39bab.svg" },
        title: c ?? U.intl.string(U.t.FpoiHe),
        subtitle: s ?? U.intl.string(U.t["/CidxO"]),
        children: g,
    });
}
