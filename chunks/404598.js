let i, r, a, s, l, o, d, u, c;
(n.r(t),
    n.d(t, {
        AnalyticsActionHandlers: () => X,
        ImpressionGroups: () => et.q,
        ImpressionNames: () => en.IJ,
        ImpressionTypes: () => et.z,
        NetworkActionNames: () => en.D3,
        SpanComponentNames: () => en.yk,
        SpanTtiNames: () => en.wJ,
        analyticsTrackingStoreMaker: () => ee,
        encodeProperties: () => p,
        extendSuperProperties: () => eN,
        getBrowser: () => ep,
        getCampaignParams: () => eT,
        getDevice: () => em,
        getOS: () => eh,
        getSuperProperties: () => eC,
        getSuperPropertiesBase64: () => eO,
        isThrottled: () => eL,
        trackMaker: () => eb,
    }));
var _,
    E = n(812729),
    f = n.n(E),
    A = n(284009),
    h = n.n(A),
    I = n(264572).hp;
function p(e) {
    try {
        return I.from(JSON.stringify(e)).toString("base64");
    } catch (e) {
        return null;
    }
}
(n(142703), n(667532), n(321073));
var m = n(115560);
n(423034);
var g = n(80703),
    T = n(855986),
    S = n(620632),
    N = n(187207),
    C = n(611599);
function O(e, t, n) {
    let i = JSON.stringify({ token: t, events: [] }),
        r = i.slice(0, -2),
        a = R(i),
        s = [],
        l = [],
        o = [],
        d = a;
    function u() {
        s.push({ events: l, body: `${r}${o.join(",")}]}`, bytes: d });
    }
    for (let t of e) {
        let e = JSON.stringify(t),
            i = R(e);
        if (a + i > 1572864) {
            n(t);
            continue;
        }
        let r = +(0 !== l.length);
        (d + r + i > 1572864 && (u(), (l = []), (o = []), (d = a)), (d += +(0 !== l.length) + i), l.push(t), o.push(e));
    }
    return (l.length > 0 && u(), s);
}
function R(e) {
    if (!/[^\x20-\x7e]/.test(e)) return e.length;
    let t = 0;
    for (let n = 0; n < e.length; n++) {
        let i = e.charCodeAt(n);
        i < 128
            ? t++
            : i < 2048
              ? (t += 2)
              : i >= 55296 &&
                  i <= 56319 &&
                  n + 1 < e.length &&
                  e.charCodeAt(n + 1) >= 56320 &&
                  57343 >= e.charCodeAt(n + 1)
                ? ((t += 4), n++)
                : (t += 3);
    }
    return t;
}
var y = n(818348);
let L = "x-science-test",
    b = new C.Vy("AnalyticsTrackingStore"),
    D = [0, 100, 1e3],
    v = 1500,
    P = 0,
    M = 0,
    U = 0,
    w = 0,
    G = 0,
    x = null,
    k = 0,
    F = Number.MAX_SAFE_INTEGER,
    B = 0,
    V = 0,
    H = null,
    j = !1,
    W = null,
    Y = null;
function K(e) {
    let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
    return e + t;
}
let $ = window.requestIdleCallback ?? ((e) => setImmediate(() => e())),
    z = new N.n(),
    X = {
        handleConnectionOpen: () => {},
        handleConnectionClosed: () => {},
        handleFingerprint: () => {},
        handleTrack: () => {},
        handleSetAnalyticsToken: () => {},
    },
    q = [],
    Q = null,
    J = !1;
function Z() {
    return Promise.resolve({ sessionId: void 0 });
}
let ee = (e) => {
    let {
        dispatcher: t,
        actionHandler: n,
        getFingerprint: a,
        getSessionId: s = Z,
        TRACKING_URL: l,
        drainTimeoutOverride: o,
        waitFor: d,
        scheduleWhenIdle: u = $,
        getLaunchSignature: c = () => null,
        submitEvents: _,
        sendUnloadRequest: E,
    } = e;
    function f() {
        return 0 !== q.length && (null != r ? null != i : null != a());
    }
    function A(e) {
        let { shouldFlushOnNextTick: t = !1 } = e;
        null == Q && f() && (Q = t ? setTimeout(h, 0) : u(h, { timeout: v }));
    }
    function h() {
        if (((Q = null), !f())) return Promise.resolve();
        let e = q.slice();
        ((q = []), (k = K(k)));
        let t = e.length;
        ((F = Math.min(F, t)), (B = Math.max(B, t)), (V = K(V, t)));
        let n = I(e);
        return (
            n.then(
                () => {
                    U = K(U);
                },
                (t) => {
                    (q.unshift(...(t.retryEvents ?? e)), (w = K(w)));
                    let { message: n } = t.body || t;
                    console.warn("[AnalyticsTrackingStore] Track:", n);
                },
            ),
            n
        );
    }
    async function I(e, t) {
        let { requireSingleRequest: n = !1 } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
            r = i,
            a = Date.now(),
            s = e.map((e) => ({ ...e, properties: { ...e.properties, client_send_timestamp: a } })),
            o = !1,
            d = O(s, r, (e) => {
                ((o = !0), e.resolve?.(), b.warn("Dropping analytics event that exceeds the request byte budget"));
            });
        if (n && (o || d.length > 1)) return void b.warn("Dropping analytics group that cannot fit in one request");
        for (let e = 0; e < d.length; e++)
            try {
                (await (function (e) {
                    let { events: n, body: i } = e;
                    if (null != _) return _(n, r, i);
                    let a = { "Content-Type": "application/json" };
                    return (
                        j || ((Y = (0, m.A)()), (a[L] = Y), (j = !0)),
                        S.Bo.post({ url: t ?? l, headers: a, body: i, retries: 3, rejectWithError: !1 }).then(
                            (e) => (a[L] && (W = e?.headers?.[L] ?? null), e),
                        )
                    );
                })(d[e]),
                    d[e].events.forEach((e) => e.resolve?.()));
            } catch (t) {
                if (413 === t.status) {
                    (b.warn("Dropping analytics batch rejected as too large"),
                        d[e].events.forEach((e) => e.resolve?.()));
                    continue;
                }
                throw Object.assign(t, { retryEvents: d.slice(e).flatMap((e) => e.events) });
            }
    }
    function p() {
        if (null != _ || null == E || 0 === q.length || !f()) return !1;
        let e = q.slice(),
            t = Date.now(),
            n = e.map((e) => ({ ...e, properties: { ...e.properties, client_send_timestamp: t } })),
            r = new Map(n.map((t, n) => [t, e[n]])),
            a = new Set();
        function s(e) {
            let t = r.get(e);
            null != t && (a.add(t), t.resolve?.());
        }
        for (let e of O(n, i, (e) => {
            (b.warn("Dropping analytics event that exceeds the request byte budget"), s(e));
        })) {
            if (!E(l, e.body)) return ((q = q.filter((e) => !a.has(e))), !1);
            e.events.forEach(s);
        }
        return ((q = q.filter((e) => !a.has(e))), (Q = null), !0);
    }
    function N() {
        let e = {
            type: y.bZ.CLIENT_TELEMETRY,
            properties: {
                client_track_timestamp: Date.now(),
                rpc_success_count: U,
                rpc_failure_count: w,
                first_seen_event_sequence_number: G,
                last_seen_event_sequence_number: P,
                telemetry_period_start_timestamp: x,
                telemetry_period_end_timestamp: Date.now(),
                event_queue_rejection_count: M,
                event_queue_batch_count: k,
                event_queue_batch_min_size: F === Number.MAX_SAFE_INTEGER ? 0 : F,
                event_queue_batch_max_size: B,
                event_queue_batch_avg_size: k > 0 ? V / k : 0,
                science_request_id: Y,
                science_response: W,
                launch_signature: c(),
            },
        };
        return (
            (M = 0),
            (U = 0),
            (w = 0),
            (k = 0),
            (F = Number.MAX_SAFE_INTEGER),
            (B = 0),
            (V = 0),
            (x = Date.now()),
            (G = P),
            I([e], y.mX.CLIENT_TELEMETRY).catch((e) => {
                b.trace(`client telemetry flush failed (status ${e?.status ?? "unknown"})`);
            })
        );
    }
    ((v = o ?? 1500),
        !J &&
            "u" > typeof document &&
            ((J = !0),
            document.addEventListener("visibilitychange", () => {
                "hidden" === document.visibilityState && p();
            }),
            window.addEventListener("pagehide", p)),
        (X.handleConnectionOpen = function (e) {
            let { analyticsToken: t, user: n } = e;
            return (
                null != t && (i = t),
                null != n.id && (r = n.id),
                !(function () {
                    if (null != H) return;
                    let e = () => {
                        H = {
                            type: "timeout",
                            id: setTimeout(
                                () => {
                                    (N(), e());
                                },
                                Math.max(36e5 + (Math.floor(36e4 * Math.random() * 2) - 36e4), 6e4),
                            ),
                        };
                    };
                    H = {
                        type: "timeout",
                        id: setTimeout(
                            () => {
                                (N(), e());
                            },
                            Math.floor(354e4 * Math.random() + 6e4),
                        ),
                    };
                })(),
                A({ shouldFlushOnNextTick: !1 }),
                !1
            );
        }),
        (X.handleConnectionClosed = function () {
            return (
                h(),
                (function () {
                    if (null == H) return;
                    switch (H.type) {
                        case "timeout":
                            clearTimeout(H.id);
                            break;
                        case "interval":
                            clearInterval(H.id);
                            break;
                        default:
                            H.type;
                    }
                    H = null;
                })(),
                (i = null),
                (r = null),
                !1
            );
        }),
        (X.handleFingerprint = function () {
            return (h(), !1);
        }),
        (X.handleTrack = function (e) {
            let { event: t, properties: n, flush: i, fingerprint: l, resolve: o } = e;
            return (
                s().then((e) => {
                    let { sessionId: s } = e,
                        d = {
                            type: t,
                            fingerprint: l,
                            properties: {
                                client_track_timestamp: Date.now(),
                                client_heartbeat_session_id: s,
                                event_sequence_number: ++P,
                                ...n,
                            },
                            resolve: o,
                        },
                        u = (function (e) {
                            if (null != r) return r;
                            let t = e.fingerprint ?? a();
                            return null != t ? (0, g.d)(t) : null;
                        })(d);
                    if ((null != u && (d.properties.client_uuid = z.generate(u)), q.push(d), q.length > 1e4)) {
                        let e = q.length - 1e4;
                        ((M = K(M, e)), (q = q.slice(-1e4)));
                    }
                    i ? A({ shouldFlushOnNextTick: !0 }) : A({ shouldFlushOnNextTick: !1 });
                }),
                !1
            );
        }),
        (X.handleSetAnalyticsToken = function (e) {
            let { analyticsToken: t, userId: n } = e;
            return (null == i && null != t && ((i = t), (r = n), A({ shouldFlushOnNextTick: !1 })), !1);
        }));
    class C extends T.Ay.Store {
        static displayName = "AnalyticsTrackingStore";
        initialize() {
            null != d && this.waitFor(...d);
        }
        submitEventsImmediately = I;
        requestDrain = () => {
            for (let e of (h(), D))
                setTimeout(() => {
                    h();
                }, e);
        };
    }
    return new C(t, n);
};
var et = n(412728),
    en = n(239947),
    ei = n(214958),
    er = n.n(ei);
n(689953);
var ea = n(70298),
    es = n(574381),
    el = n(175259),
    eo = n(506774),
    ed = n(362474),
    eu = n(71931);
let ec = "deviceProperties",
    e_ = "devicePropertiesVersion",
    eE = "referralProperties";
function ef() {}
let eA = window.DiscordNative;
if (null != eA) {
    let e,
        t = eA.app.getVersion(),
        n = eA.process.platform,
        i = eA.os.release,
        r = eA.os.arch,
        s = eA.os.appArch,
        l = eA.app.getReleaseChannel(),
        o = (0, el.c)();
    switch (n) {
        case "win32":
            e = "Windows";
            break;
        case "darwin":
            e = "Mac OS X";
            break;
        case "linux":
            e = "Linux";
            break;
        default:
            e = n;
    }
    if (
        ((a = {
            os: e,
            browser: "Discord Client",
            release_channel: l || "unknown",
            client_version: t,
            ...{
                os_version: (_ = eA.os.systemVersion) ?? ("darwin" === n ? "" : i),
                os_version_is_release: "darwin" !== n || null != _,
                ...("darwin" === n ? { os_sdk_version: i.split(".")[0] } : {}),
                ...("win32" === n ? { os_sdk_version: i.split(".")[2] } : {}),
            },
            os_arch: r,
            app_arch: s,
            system_locale: o,
            has_client_mods: (0, ea.b)(),
            client_launch_id: eu.C,
        }),
        er().name?.toLocaleLowerCase() === "electron" &&
            ((a.browser_user_agent = er().ua || ""), (a.browser_version = er().version || "")),
        "linux" === n)
    ) {
        let e = eA.crashReporter.getMetadata();
        ((a.window_manager = e.wm),
            (a.distro = e.distro),
            (a.runtime_environment = e.runtime_environment),
            (a.display_server = e.display_server));
    } else if ("win32" === n) {
        let e = eA.os.buildRevision;
        null != e && (a.os_build_revision = e.toString());
    }
}
function eh() {
    let { userAgent: e } = window.navigator;
    if (/Windows/i.test(e)) return /Phone/.test(e) ? "Windows Mobile" : "Windows";
    if (/(iPhone|iPad|iPod)/.test(e)) return "iOS";
    if (/Android/.test(e)) return "Android";
    if (/(BlackBerry|PlayBook|BB10)/i.test(e)) return "BlackBerry";
    if (/Mac/i.test(e))
        return null != window.navigator.maxTouchPoints && window.navigator.maxTouchPoints > 2 ? "iOS" : "Mac OS X";
    else if (/Linux/i.test(e)) return "Linux";
    else return "";
}
function eI(e, t) {
    if (null == e) return "";
    t = t.replace(/[[]/, "\\[").replace(/[\]]/, "\\]");
    let n = RegExp(`[\\?&]${t}=([^&#]*)`).exec(e);
    return null === n || ("string" != typeof n[1] && n[1].length) ? "" : decodeURIComponent(n[1]).replace(/\+/g, " ");
}
function ep() {
    let { userAgent: e, vendor: t = "" } = window.navigator,
        { opera: n } = window,
        i = (function (e) {
            let { userAgentData: t } = window.navigator;
            for (let { brand: n } of t?.brands ?? []) {
                if ("Microsoft Edge" === n) return "Edge";
                if ("Opera" === n) return /Mini/.test(e) ? "Opera Mini" : "Opera";
            }
            return null;
        })(e);
    if (n) return /Mini/.test(e) ? "Opera Mini" : "Opera";
    if (/(BlackBerry|PlayBook|BB10)/i.test(e)) return "BlackBerry";
    if (/FBIOS/.test(e)) return "Facebook Mobile";
    if (/CriOS/.test(e)) return "Chrome iOS";
    if (/FxiOS/.test(e)) return "Firefox iOS";
    else if (/EdgiOS/.test(e)) return "Edge iOS";
    else if (/EdgA/.test(e)) return "Android Edge";
    else if (/Apple/.test(t))
        return /Mobile/.test(e) || (null != window.navigator.maxTouchPoints && window.navigator.maxTouchPoints > 2)
            ? "Mobile Safari"
            : "Safari";
    else if (null !== i) return i;
    else if (/Android/.test(e))
        return /Firefox/.test(e) ? "Android Firefox" : /Chrome/.test(e) ? "Android Chrome" : "Android Mobile";
    else if (/Edge/.test(e)) return "Edge";
    else if (/Chrome/.test(e)) return "Chrome";
    else if (/Konqueror/.test(e)) return "Konqueror";
    else if (/Firefox/.test(e)) return "Firefox";
    else if (/MSIE|Trident\//.test(e)) return "Internet Explorer";
    else if (/Gecko/.test(e)) return "Mozilla";
    else return "";
}
function em() {
    let e = ef(),
        { userAgent: t } = window.navigator;
    if (null != e) return e.device;
    if (/(BlackBerry|PlayBook|BB10)/i.test(t)) return "BlackBerry";
    if (/Windows Phone/i.test(t)) return "Windows Phone";
    if (/Android/.test(t)) return "Android";
    if (/iPhone/.test(t)) return "iPhone";
    else if (/iPad/.test(t)) return "iPad";
    else return "";
}
let eg = "utm_source utm_medium utm_campaign utm_content utm_term".split(" ");
function eT(e) {
    let t = {};
    return (
        eg.forEach((n) => {
            let i = eI(e, n);
            i.length > 0 && (t[n] = i);
        }),
        t
    );
}
function eS() {
    let e,
        t = {};
    return (
        (t.referrer = document.referrer),
        (t.referring_domain = (e = document.referrer.split("/")).length >= 3 ? e[2] : ""),
        (t = {
            ...t,
            ...eT(window.location.href),
            ...(function () {
                let e,
                    t = {},
                    n = document.referrer,
                    i =
                        0 === (e = document.referrer).search("https?://(.*)google.([^/?]*)")
                            ? "google"
                            : 0 === e.search("https?://(.*)bing.com")
                              ? "bing"
                              : 0 === e.search("https?://(.*)yahoo.com")
                                ? "yahoo"
                                : 0 === e.search("https?://(.*)duckduckgo.com")
                                  ? "duckduckgo"
                                  : null;
                if (null != i) {
                    t.search_engine = i;
                    let e = eI(n, "yahoo" !== i ? "q" : "p");
                    e.length > 0 && (t.mp_keyword = e);
                }
                return t;
            })(),
        })
    );
}
if (null == a)
    try {
        a = (function () {
            let e = eo.w.get(ec);
            if (null == e || 1 !== eo.w.get(e_)) {
                let t;
                (((t = {}).os = eh()),
                    (t.browser = ep()),
                    (t.device = em()),
                    (t.device_model_name = ""),
                    (t.system_locale = (0, el.c)()),
                    (t.has_client_mods = (0, ea.b)()),
                    (e = t),
                    eo.w.set(ec, e),
                    eo.w.set(e_, 1));
            }
            let t = eo.w.get(eE);
            null == t && ((t = eS()), eo.w.set(eE, t));
            let n = ed.u.get(eE);
            if (null == n) {
                var i;
                let e;
                ((i = eS()), (e = {}), Object.keys(i).map((t) => (e[`${t}_current`] = i[t])), (n = e), ed.u.set(eE, n));
            }
            return {
                ...e,
                ...(function () {
                    let e = {
                            browser_user_agent: window.navigator.userAgent || "",
                            browser_version: er().version || "",
                        },
                        t = ef();
                    if (null != t) {
                        var n;
                        return {
                            ...e,
                            ...{
                                os_version: (n = (0, es.un)()) ? t.systemVersion : (t.osVersion ?? ""),
                                os_version_is_release: n || null != t.osVersion,
                                os_sdk_version: n ? t.osSdkVersion || void 0 : t.systemVersion,
                            },
                        };
                    }
                    return { ...e, os_version: er()?.os?.version ?? "" };
                })(),
                ...t,
                ...n,
            };
        })();
    } catch (e) {
        a = {};
    }
function eN(e) {
    s = p((a = { ...a, ...e }));
}
function eC() {
    return a;
}
function eO() {
    return s;
}
eN(
    ((l = {}),
    (o = window.GLOBAL_ENV.RELEASE_CHANNEL) &&
        (null == l.release_channel || "" === l.release_channel) &&
        (l.release_channel = o.split("-")[0]),
    isNaN((d = parseInt("701077", 10))) || (l.client_build_number = d),
    null == (u = eA?.app.getBuildNumber()) || isNaN(u) || (l.native_build_number = u),
    (l.client_event_source = (function () {
        try {
            if (__OVERLAY__) return "OVERLAY";
        } catch (e) {}
        return null;
    })()),
    (l.has_client_mods = (0, ea.b)()),
    (l.client_launch_id = eu.C),
    null != (c = ef()?.installSource) && (l.install_source = c),
    l),
);
let eR = {},
    ey = {};
function eL(e) {
    return null != eR[e] && eR[e] > Date.now();
}
let eb = (e) => {
    let { addBreadcrumb: t, analyticEventConfigs: i, dispatcher: r, TRACK_ACTION_NAME: a } = e,
        s = function (e, t, n) {
            return new Promise((i) => {
                r.dispatch({
                    type: a,
                    event: e,
                    properties: t,
                    flush: n?.flush ?? !1,
                    fingerprint: n?.fingerprint,
                    resolve: i,
                });
            });
        };
    return function (e, r) {
        let a = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        if (null != n.g.isServerRendering && !0 === n.g.isServerRendering) return Promise.resolve();
        let l = r ?? {},
            o = i[e];
        if (("function" == typeof o && (o = o(l) ?? null), null != o))
            if ("throttlePeriod" in o) {
                let t = [e, ...o.throttleKeys(l)].join("_");
                if (eL(t) || ("number" == typeof o.throttlePercent && Math.random() > o.throttlePercent))
                    return Promise.resolve();
                if (o.deduplicate) {
                    let e = ey[t];
                    if (f()(e, l)) return Promise.resolve();
                    ey[t] = l;
                }
                eR[t] = Date.now() + o.throttlePeriod;
            } else if ("throttlePercent" in o) {
                if (Math.random() > o.throttlePercent) return Promise.resolve();
            } else h()(!1, `Unsupported analytics event config: ${o}`);
        return (t?.(e), s(e, r, a));
    };
};
