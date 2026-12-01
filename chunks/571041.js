r.d(t, { default: () => G });
var n = r(477900),
    l = r(582128),
    i = r(503698),
    o = r.n(i),
    a = r(333007),
    c = r(231723),
    u = r(315710),
    s = r(289873),
    d = r(772707),
    f = r(129230),
    p = r(188567),
    h = r(964486),
    k = r(295562),
    E = r(652215);
r(321073);
var m = r(457204),
    y = r(955205),
    C = r(115560);
function v(e) {
    try {
        e();
    } catch (e) {
        setTimeout(() => {
            throw e;
        }, 0);
    }
}
let b = {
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
    A = "turnstile-script",
    w = "turnstileOnLoad",
    g = new WeakMap();
function _() {
    let e = () => {},
        t = () => {};
    return {
        state: "unloaded",
        promise: new Promise((r, n) => {
            ((e = r), (t = n));
        }),
        resolve: e,
        reject: t,
    };
}
function T(e) {
    let t = g.get(e);
    return (null == t && ((t = _()), g.set(e, t)), t);
}
function L(e) {
    Reflect.deleteProperty(e, w);
}
function x(e) {
    let t = T(e);
    "ready" !== t.state && null != e.turnstile && ((t.state = "ready"), L(e), t.resolve());
}
let R = {
    normal: { width: 300, height: 65 },
    compact: { width: 150, height: 140 },
    invisible: { width: 0, height: 0, overflow: "hidden" },
};
function S(e) {
    let {
            sitekey: t,
            theme: r,
            size: i,
            onLoad: o,
            onVerify: a,
            onError: c,
            onExpire: u,
            onUnknownVendorErrorCode: s,
            onLifecycleEvent: d,
        } = e,
        f = l.useRef(null),
        p = l.useRef(null),
        h = l.useRef({
            onLoad: o,
            onVerify: a,
            onError: c,
            onExpire: u,
            onUnknownVendorErrorCode: s,
            onLifecycleEvent: d,
        });
    ((h.current = {
        onLoad: o,
        onVerify: a,
        onError: c,
        onExpire: u,
        onUnknownVendorErrorCode: s,
        onLifecycleEvent: d,
    }),
        l.useEffect(() => {
            let e = !1,
                n = 0,
                l = f.current?.ownerDocument.defaultView ?? window,
                o = null,
                a = null;
            function c() {
                (a?.stop(),
                    (a = (function (e) {
                        let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2e4,
                            r = !1,
                            n = setTimeout(() => {
                                ((n = null), e(r));
                            }, t);
                        return {
                            markInteractive() {
                                r = !0;
                            },
                            stop() {
                                null != n && (clearTimeout(n), (n = null));
                            },
                        };
                    })((e) => {
                        v(() => h.current.onLifecycleEvent?.(e ? "interactive-stall" : "stall"));
                    })));
            }
            return (
                (function (e) {
                    if (null != e.turnstile) return (x(e), T(e).promise);
                    let t = T(e);
                    "unloaded" === t.state &&
                        ((t.state = "loading"),
                        Object.assign(e, {
                            [w]() {
                                x(e);
                            },
                        }));
                    let r = e.document;
                    if (null == r.getElementById(A)) {
                        let t = r.createElement("script");
                        ((t.src = `https://challenges.cloudflare.com/turnstile/v0/api.js?onload=${w}&render=explicit`),
                            (t.id = A),
                            (t.async = !0),
                            (t.defer = !0),
                            (t.onerror = () => {
                                var t;
                                let r;
                                ((t = Error("Turnstile script failed to load")),
                                    "ready" !== (r = T(e)).state &&
                                        (L(e),
                                        e.document.getElementById(A)?.remove(),
                                        g.set(e, _()),
                                        r.reject(t ?? Error("Turnstile script failed to load"))));
                            }),
                            r.body.appendChild(t));
                    }
                    return t.promise;
                })(l)
                    .then(() => {
                        if (e || null == f.current || null == l.turnstile) return;
                        let u = "invisible" === i ? "normal" : (i ?? "normal");
                        (c(),
                            (p.current = l.turnstile.render(f.current, {
                                sitekey: t,
                                theme: r ?? "auto",
                                size: u,
                                retry: "never",
                                callback: (e) => {
                                    (a?.stop(), v(() => h.current.onVerify(e)));
                                },
                                "error-callback": (t) => {
                                    a?.stop();
                                    let r = (function (e) {
                                        if (null == e) return "unknown";
                                        let t = e.trim();
                                        return "" === t
                                            ? "unknown"
                                            : null != b[t]
                                              ? b[t]
                                              : t.startsWith("300") || t.startsWith("600")
                                                ? "generic-challenge-error"
                                                : "unknown";
                                    })(t);
                                    return (
                                        "unknown" === r && v(() => h.current.onUnknownVendorErrorCode?.(t)),
                                        v(() => h.current.onError?.(r)),
                                        null != o ||
                                            n >= 3 ||
                                            (n++,
                                            (o = setTimeout(() => {
                                                if (((o = null), !e && null != p.current && null != l.turnstile)) {
                                                    c();
                                                    try {
                                                        l.turnstile.reset(p.current);
                                                    } catch (e) {
                                                        throw (a?.stop(), e);
                                                    }
                                                }
                                            }, 3e3)),
                                            !0)
                                    );
                                },
                                "expired-callback": () => {
                                    v(() => h.current.onExpire?.());
                                },
                                "before-interactive-callback": () => {
                                    (a?.markInteractive(), v(() => h.current.onLifecycleEvent?.("interactive")));
                                },
                                "after-interactive-callback": () => {
                                    v(() => h.current.onLifecycleEvent?.("interactive-end"));
                                },
                                "unsupported-callback": () => {
                                    (a?.stop(), v(() => h.current.onLifecycleEvent?.("unsupported")));
                                },
                                "timeout-callback": () => {
                                    v(() => h.current.onLifecycleEvent?.("timeout"));
                                },
                            })),
                            v(() => h.current.onLoad?.()));
                    })
                    .catch(() => {
                        (a?.stop(), e || v(() => h.current.onError?.("script-error")));
                    }),
                () => {
                    ((e = !0),
                        a?.stop(),
                        null != o && clearTimeout(o),
                        null != p.current &&
                            null != l.turnstile &&
                            (l.turnstile.remove(p.current), (p.current = null)));
                }
            );
        }, [t, r, i]));
    let k = R[i ?? "normal"];
    return (0, n.jsx)("div", { ref: f, style: k });
}
var j = r(731738),
    P = r(319400),
    M = r(267102),
    N = r(913379),
    H = r(856383),
    I = r(241003);
let V = new Set([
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
    O = (e) => {
        let {
                captchaService: t = P.MS.RECAPTCHA,
                sitekey: r,
                rqdata: i,
                onRender: o,
                onVerify: a,
                onError: c,
                onOpen: u,
                onClose: s,
                onChalExpired: d,
                size: p,
                userflow: h,
                ...b
            } = e,
            A = l.useRef(null),
            w = (0, C.A)(),
            g = (0, M._o)().document.head,
            [_, T] = l.useState(!1),
            L = l.useCallback(
                (e) => {
                    v(() =>
                        f.default.track(E.HAw.CAPTCHA_EVENT, {
                            captcha_event_name: e,
                            captcha_service: t,
                            sitekey: r,
                            captcha_flow_key: w,
                        }),
                    );
                },
                [w, t, r],
            ),
            x = l.useCallback(
                (e, r) => {
                    let n = [`event_name:${e}`, `captcha_service:${t}`];
                    (null != r && n.push(`error_code:${r}`),
                        v(() => N.A.increment({ name: j.K.CAPTCHA_EVENT, tags: n })));
                },
                [t],
            ),
            R = l.useCallback(() => {
                t === P.MS.HCAPTCHA &&
                    (null != i && "" !== i && null != A.current && A.current?.setData({ rqdata: i }),
                    "invisible" === p && null != A.current && A.current?.execute());
            }, [i, A, p, t]),
            O = l.useCallback(() => {
                (_ || (L("initial-load"), x("initial-load"), T(!0)), R());
            }, [x, _, L, R]);
        (l.useEffect(() => {
            R();
        }, [R]),
            l.useEffect(() => {
                O();
            }, [O]));
        let D = l.useCallback(
                (e) => {
                    (L("error"), x("error", null != e && V.has(e) ? e : "unknown"), R(), c?.());
                },
                [L, x, R, c],
            ),
            z = l.useCallback(
                (e) => {
                    (L("verify"), x("verify"), a(e));
                },
                [x, a, L],
            ),
            U = l.useCallback(() => {
                (L("render"), (0, k.emitCaptchaDistributionMetric)(h), o?.());
            }, [o, L, h]),
            $ = l.useCallback(() => {
                (L("open"), x("open"), (0, k.emitCaptchaDistributionMetric)(h), u?.());
            }, [x, u, L, h]),
            G = l.useCallback(() => {
                (L("close"), x("cancel"), s?.(), R());
            }, [s, L, x, R]),
            W = l.useCallback(() => {
                (L("chal-expire"), x("chal-expire"), d?.());
            }, [d, L, x]),
            B = l.useCallback((e) => {
                H.A.captureMessage(`Unknown Turnstile error code: ${e}`, {
                    tags: { captcha_service: P.MS.TURNSTILE, vendor_error_code: e ?? "undefined" },
                });
            }, []),
            K = l.useCallback(
                (e) => {
                    (L(e), x(e));
                },
                [L, x],
            );
        switch (((null == r || "" === r) && (r = E._Ak), t)) {
            case P.MS.RECAPTCHA:
                return (0, n.jsx)(y.A, { ...b, onLoad: O, onRender: U, onVerify: z, onError: D, sitekey: r });
            case P.MS.RECAPTCHA_ENTERPRISE:
                return (0, n.jsx)(I.d, {
                    ...b,
                    onLoad: O,
                    onRender: U,
                    onVerify: z,
                    onError: D,
                    sitekey: r,
                    action: h,
                });
            case P.MS.HCAPTCHA:
                return (0, n.jsx)(m.A, {
                    ref: A,
                    ...b,
                    sitekey: r,
                    scriptLocation: g,
                    onLoad: O,
                    onError: D,
                    onVerify: z,
                    onChalExpired: W,
                    onOpen: $,
                    onClose: G,
                    size: p,
                    reCaptchaCompat: !1,
                });
            case P.MS.TURNSTILE:
                return (0, n.jsx)(S, {
                    sitekey: r,
                    theme: b.theme,
                    size: p,
                    onLoad: O,
                    onVerify: z,
                    onError: D,
                    onExpire: W,
                    onUnknownVendorErrorCode: B,
                    onLifecycleEvent: K,
                });
            default:
                return (0, n.jsx)(y.A, { ...b, sitekey: r, onLoad: O, onRender: U, onVerify: z, onError: D });
        }
    };
var D = r(792996),
    z = r(423075);
let U = new Set([c.ip.ENTERING, c.ip.ENTERED]);
function $() {
    let e = l.useRef(null);
    return ((0, u.tj)(e, { disable: !0 }), null);
}
function G(e) {
    let {
            onClose: t,
            onCaptchaVerify: r,
            onReject: i,
            transitionState: c,
            headerText: u,
            bodyText: m,
            rqtoken: y,
            serveInvisible: C,
            ...v
        } = e,
        b = (function (e) {
            let { onReject: t, analyticsType: r = "Guild Join Captcha" } = e,
                n = l.useRef(!0);
            return (
                (0, h.Ay)(() => () => {
                    n.current && t?.(k.CaptchaError.CANCEL);
                }),
                l.useEffect(
                    () => (
                        f.default.track(E.HAw.OPEN_MODAL, { type: r }),
                        () => {
                            n.current && f.default.track(E.HAw.MODAL_DISMISSED, { type: r });
                        }
                    ),
                    [r],
                ),
                function () {
                    n.current = !1;
                }
            );
        })({ onReject: i }),
        [A, w] = l.useState(!1);
    if (
        (l.useEffect(() => {
            p._.subscribe(E.jej.LAYER_POP_ESCAPE_KEY, t);
        }, [t]),
        l.useEffect(() => {
            f.default.track(E.HAw.OPEN_MODAL, { type: "Captcha Modal" });
        }, []),
        null == c || !U.has(c))
    )
        return null;
    let g = (0, n.jsxs)("div", {
        className: o()(z.GC, z.P),
        children: [
            C && (0, n.jsx)(s.y, { type: s.y.Type.SPINNING_CIRCLE }),
            A && (0, n.jsx)($, {}),
            (0, n.jsx)(O, {
                size: C ? "invisible" : void 0,
                onVerify: function (e) {
                    (b(), r(e, y), t());
                },
                onOpen: function () {
                    (0, a.flushSync)(() => w(!0));
                },
                onClose: function () {
                    (w(!1), C && t());
                },
                ...v,
            }),
        ],
    });
    return (0, n.jsx)(d.k, {
        transitionState: c,
        onClose: t,
        size: "sm",
        gradientColor: "blue",
        graphic: { type: "image", src: "/assets/a1c385fb82c39bab.svg" },
        title: u ?? D.intl.string(D.t.FpoiHe),
        subtitle: m ?? D.intl.string(D.t["/CidxO"]),
        children: g,
    });
}
