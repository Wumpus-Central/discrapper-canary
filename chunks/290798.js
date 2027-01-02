n.d(t, { A: () => e_ });
var i = n(991690),
    r = n(858899),
    a = n(264686),
    s = n(625180),
    l = n(91242),
    o = n(803224),
    d = n(531685),
    u = n(119622),
    c = n(901173),
    _ = n(381991);
n(884868);
var E = n(573083),
    f = n(416071);
let A = "Relay.setFocus",
    h = { method: "Runtime.evaluate", params: { expression: "document.hasFocus()", returnByValue: !0 } };
function I(e) {
    let { calls: t } = e;
    return "cdp" === e.action && Array.isArray(t) ? t : [];
}
function p(e, t) {
    try {
        t();
    } catch (t) {
        console.error(`[conjure] preview native surfaces: ${e} failed`, t);
    }
}
var m = n(754027),
    g = n(27184),
    T = n(251363),
    S = n(192888),
    N = n(621466);
let C = !1;
(document.addEventListener("compositionstart", () => (C = !0), !0),
    document.addEventListener("compositionend", () => (C = !1), !0));
let O = null;
function R(e) {
    if ((0, N.vq)(e, HTMLInputElement) || (0, N.vq)(e, HTMLTextAreaElement)) {
        let { selectionStart: t, selectionEnd: n, selectionDirection: i } = e;
        return null == t || null == n ? null : () => e.setSelectionRange(t, n, i ?? void 0);
    }
    let t = e.ownerDocument.getSelection(),
        n = null != t && t.rangeCount > 0 ? t.getRangeAt(0).cloneRange() : null;
    return null != n && e.contains(n.commonAncestorContainer)
        ? () => {
              (t?.removeAllRanges(), t?.addRange(n));
          }
        : null;
}
function y(e, t) {
    let n = t.activeElement;
    return (0, N.vq)(n, HTMLElement) && n !== e && n !== t.body ? { element: n, restoreSelection: R(n) } : null;
}
function L(e) {
    return e.ownerDocument.activeElement === e;
}
function b(e) {
    L(e.iframe) || (e.place = y(e.iframe, e.iframe.ownerDocument));
}
function D(e) {
    if (e.place?.element.isConnected !== !0) return;
    let { activeElement: t, body: n } = e.place.element.ownerDocument;
    if (t === e.iframe || t === n) {
        if (C) return void document.addEventListener("compositionend", () => D(e), { capture: !0, once: !0 });
        (e.place.element.focus({ preventScroll: !0 }), e.place.restoreSelection?.());
    }
}
function v(e) {
    L(e.iframe) && (e.iframe.blur(), D(e));
}
function P(e) {
    (e.stop(), O === e && (O = null), null != e.focusedFor ? v(e) : e.personActed || D(e));
}
function M(e) {
    ((e.released = !0), 0 === e.active && P(e));
}
function U(e, t) {
    let n = new Set(),
        i = {
            iframe: e,
            place: t,
            active: 0,
            personActed: !1,
            released: !1,
            holdRequested: !1,
            focusedFor: null,
            listen: (e) => {
                (n.add(e),
                    e.addEventListener("blur", r, !0),
                    e.addEventListener("focus", a, !0),
                    e.addEventListener("pointerdown", s, !0),
                    e.addEventListener("mousedown", l, !0));
            },
            stop: () => {
                for (let e of n)
                    (e.removeEventListener("blur", r, !0),
                        e.removeEventListener("focus", a, !0),
                        e.removeEventListener("pointerdown", s, !0),
                        e.removeEventListener("mousedown", l, !0));
            },
        };
    function r(e) {
        null != i.place &&
            (0, N.vq)(e.target, Node) &&
            i.place.element.contains(e.target) &&
            (i.place.restoreSelection = R(i.place.element) ?? i.place.restoreSelection);
    }
    function a() {
        i.personActed && b(i);
    }
    function s() {
        (null != i.focusedFor && v(i), (i.personActed = !0), 0 === i.active && P(i));
    }
    function l() {
        setTimeout(() => b(i));
    }
    return (i.listen(document), i);
}
function w() {
    null != O && null == O.focusedFor && M(O);
}
function G(e) {
    O?.focusedFor === e && M(O);
}
var x = n(853555);
(n(323874), n(14289), n(35956));
var k = n(539197),
    F = n(873715),
    B = n(580342);
let V = null,
    H = null,
    j = Promise.resolve(),
    W = new Map(),
    Y = null,
    K = 0;
function $() {
    return window.DiscordNative?.frameDebugger ?? null;
}
async function z(e, t) {
    let n = $(),
        i = (function (e) {
            try {
                return new URL(e.src, window.location.href).origin;
            } catch {
                return null;
            }
        })(t);
    if (null == n || null == i || t.ownerDocument !== document) return null;
    if (V?.projectId === e && V.origin === i) return V;
    if (null != H) {
        let t = H,
            n = await t.result;
        return t.projectId === e && t.origin === i ? n : null;
    }
    let r = { projectId: e, origin: i, cancelled: !1, cancel: () => {}, result: Promise.resolve(null) },
        a = new Promise((e) => {
            r.cancel = () => {
                ((r.cancelled = !0), e("cancelled"));
            };
        });
    function s() {
        return r.cancelled;
    }
    let l = (async () => {
        let a;
        try {
            if ((await j, s())) return "cancelled";
            ((r.sent = n.attach(i)), (a = await r.sent));
        } catch {
            return null;
        }
        if (
            (Y !== n &&
                ((Y = n),
                n.onDetached((e) => {
                    V?.id === e && ((0, k.nI)(V.projectId), (V = null));
                }),
                n.onInput?.((e, t) => {
                    V?.id === e && (0, k.NL)(V.projectId, t);
                })),
            s())
        )
            return "cancelled";
        let l = { id: a, projectId: e, origin: i, earlierEvents: [] };
        return (
            (V = l),
            (l.earlierEvents = await (async function (e) {
                let t = await Promise.race([
                    (0, F.J)(e, `native-cdp-${Date.now()}-${++K}`, {
                        steps: [{ action: "cdp", calls: [{ method: "Runtime.releaseObjectGroup", params: {} }] }],
                        passive: !0,
                    }),
                    new Promise((e) => setTimeout(() => e(null), 1500)),
                ]);
                if (t?.status !== "completed") return [];
                let n = t.response.results[0]?.value?.events;
                return Array.isArray(n) ? n.slice(-200) : [];
            })(t).catch(() => [])),
            s() ? "cancelled" : l
        );
    })();
    ((r.result = Promise.race([l, a])), (H = r));
    try {
        return await r.result;
    } finally {
        H === r && (H = null);
    }
}
function X(e, t) {
    return { status: "completed", response: { ok: e.ok, results: [e], ...("" === t ? {} : { build: t }) } };
}
function q(e) {
    let t,
        n = $(),
        i = W.get(e);
    (null != i && ((i.cancelled = !0), W.delete(e)),
        H?.projectId === e && (({ sent: t } = H), H.cancel(), (H = null)),
        (0, k.nI)(e));
    let r = V?.projectId === e;
    (r && (V = null),
        null != t
            ? (j = (async function (e) {
                  let t,
                      n = new Promise((e) => {
                          t = setTimeout(e, 1e3);
                      });
                  (await Promise.race([Promise.allSettled([e]), n]),
                      clearTimeout(t),
                      $()
                          ?.detach()
                          .catch(() => {}));
              })(t))
            : r && n?.detach().catch(() => {}));
}
var Q = n(965528),
    J = n(485845),
    Z = n(179771),
    ee = n(136722),
    et = n(803306);
let en = [Z.F.BOT, Z.F.APPLICATIONS_COMMANDS];
var ei = n(429582);
let er = new WeakMap();
function ea(e) {
    return new Promise((t) => setTimeout(t, e));
}
function es(e, t) {
    return e.width === t.width && e.height === t.height;
}
function el(e, t, n) {
    let i = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 2,
        r = t.width - e.width,
        a = t.height - e.height;
    return r >= -i && a >= -i && r <= n && a <= n;
}
async function eo(e, t, n) {
    let i = t,
        r = er.get(i),
        a = null;
    for (let t = Date.now() + 1500; Date.now() < t; await ea(50)) {
        var s, l;
        if (n?.aborted === !0) break;
        let t =
            (s = i = (0, x.UJ)(e) ?? i).isConnected && s.getClientRects().length > 0 && s.clientWidth > 0
                ? { width: s.clientWidth, height: s.clientHeight }
                : null;
        if (null == t) continue;
        let o = await ((l = i),
        (0, S.W)(l, "viewport", {}, { timeoutMs: 300 }).then(
            (e) => {
                let { width: t, height: n } = e;
                return { width: t, height: n };
            },
            () => null,
        ));
        if (null == o) {
            await ea(150);
            break;
        }
        let d = o.width > 0 && o.height > 0,
            u = null != r && es(r.viewport, o),
            c = u && null != r && es(r.box, t),
            _ = (function (e) {
                if (!(0, ei.t8)(e) || e.offsetWidth <= 0) return 2;
                let t = e.getBoundingClientRect().width / e.offsetWidth;
                return t > 0 && t < 1
                    ? Math.max(2, Math.ceil(2 / ((window.devicePixelRatio > 0 ? window.devicePixelRatio : 1) * t)) + 1)
                    : 2;
            })(i),
            E = !u && null != a && es(a, o) && el(o, t, 32, _);
        if (c || (d && (el(o, t, 2, _) || E))) {
            er.set(i, { box: t, viewport: o });
            break;
        }
        a = o;
    }
    return i;
}
var ed = n(652215),
    eu = n(165610);
let ec = (function (e) {
    let t = new Map();
    function n(e) {
        let n = t.get(e);
        (null != n && (t.delete(e), p("closing the operation session", () => n.end())), (0, E.YN)(e));
    }
    return {
        begin: function (i) {
            (0, E.oJ)(i);
            let r = e(i);
            if (null == r) return;
            let a = t.get(i);
            if (null != a) {
                if (null != a.iframeId && a.iframeId === r.identity) return;
                (t.delete(i), p("replacing a stale operation session", () => a.end()));
            }
            (p("dismissing what was left standing", () => r.dismiss()),
                p("opening the operation session", () => {
                    let e = r.open(),
                        a = (0, E.W3)(() => {
                            (0, E.wK)(i) || n(i);
                        });
                    t.set(i, {
                        iframeId: e.iframeId,
                        drain: () => e.drain(),
                        end: () => {
                            (a(), e.end());
                        },
                    });
                }));
        },
        end: n,
        drain: (e) => t.get(e)?.drain() ?? [],
    };
})((e) => {
    let t = (0, x.UJ)(e);
    return null == t
        ? null
        : { identity: (0, Q.B0)(t), dismiss: () => (0, Q.op)(t), open: () => (0, Q._q)(t, { beneathBatches: !0 }) };
});
(0, E.h2)((e) => {
    (q(e), w());
    let t = (0, x.UJ)(e);
    null != t &&
        (0, S.W)(
            t,
            "control-end",
            {},
            { timeoutMs: 2e3, retryMs: 400, sourceMatch: "origin", label: "control end" },
        ).catch(() => {});
});
let e_ = {
    openConjureAppInstallModal: async function (e) {
        let { onClose: t, ...i } = e,
            { openOAuth2Modal: r } = await Promise.resolve().then(n.bind(n, 610056)),
            a = (function (e) {
                let { applicationId: t, application: n, guildId: i } = e,
                    r = n?.integrationTypesConfig?.[J.b.GUILD_INSTALL]?.oauth2InstallParams ?? n?.installParams;
                return {
                    clientId: t,
                    guildId: i,
                    disableGuildSelect: !0,
                    integrationType: J.b.GUILD_INSTALL,
                    scopes: r?.scopes ?? en,
                    permissions: r?.permissions != null ? ee.iu(r.permissions) : void 0,
                    callback: () => ((0, et.eO)(t, { withMutualGuilds: !0 }), !0),
                };
            })(i),
            s = !1;
        r({ ...a, callback: (e) => ((s = !0 !== e.canceled), a.callback?.(e)) }, () => t?.(s));
    },
    showToast: function (e) {
        (0, r.P0)(e);
    },
    isWindowFocused: function () {
        return d.A.isFocused();
    },
    areTurnNotificationsDisabled: function () {
        return o.A.getDesktopType() === ed.nRU.NEVER;
    },
    presentTurnNotification: function (e) {
        let { projectId: t, title: i, body: r, route: s, sound: l, volume: o } = e;
        a.default.showNotification(
            n(608598),
            i,
            (0, c.Lj)(r),
            { notif_type: "CONJURE_ASSISTANT_FINISHED" },
            {
                sound: l,
                volume: o,
                fallbackDeepLink: null == s ? void 0 : (0, u.Id)(s),
                onClick: () => (0, _.A)(t, "deep_link"),
                isUserAvatar: !1,
            },
        );
    },
    relayPreviewCapture: async function (e, t, i) {
        let { probe: r, spec: a, build: s, onAccepted: l, resolveUploadUrl: o } = i;
        if (!0 === r) return { status: (0, x.rQ)(e) ? "accepted" : "unavailable" };
        if (a?.mode === "widget") {
            let { captureConjureProfileWidget: i } = await Promise.all([
                n.e(275363),
                n.e(560570),
                n.e(253781),
                n.e(58971),
                n.e(728925),
                n.e(255439),
                n.e(65206),
                n.e(228939),
                n.e(258759),
                n.e(912597),
                n.e(424199),
                n.e(596104),
                n.e(968201),
                n.e(615643),
                n.e(777489),
                n.e(399082),
                n.e(869316),
                n.e(893928),
                n.e(356675),
                n.e(121435),
                n.e(53374),
                n.e(936320),
                n.e(996218),
                n.e(693832),
                n.e(826240),
                n.e(509856),
                n.e(455924),
                n.e(454625),
                n.e(194667),
                n.e(159127),
                n.e(250478),
                n.e(679211),
                n.e(28561),
                n.e(324622),
                n.e(559669),
                n.e(795093),
                n.e(963584),
                n.e(446800),
                n.e(356821),
                n.e(752516),
                n.e(617823),
                n.e(825486),
                n.e(895855),
                n.e(993103),
                n.e(984105),
                n.e(468783),
                n.e(509468),
                n.e(276389),
                n.e(90085),
                n.e(141049),
                n.e(800916),
                n.e(867541),
                n.e(311137),
                n.e(908081),
                n.e(829260),
                n.e(555732),
                n.e(321243),
                n.e(664430),
                n.e(228590),
                n.e(375234),
                n.e(407327),
                n.e(916519),
                n.e(192847),
                n.e(815341),
            ]).then(n.bind(n, 621884));
            return await i(e, { captureId: t, build: s, onAccepted: l, resolveUploadUrl: o });
        }
        let d = (0, E.Wg)(e);
        try {
            let n = await (0, x.o$)(e, 6e3);
            if (null == n) return { status: "unavailable" };
            let i = null == l ? { uploadToken: void 0 } : await l();
            if (null == i) return { status: "unavailable" };
            let r = await eo(e, n),
                d = new AbortController(),
                c = { uploadStarted: !1 },
                _ = (0, g.WI)(r, {
                    captureId: t,
                    spec: a,
                    build: s,
                    uploadToken: i.uploadToken,
                    resolveUploadUrl: o,
                    signal: d.signal,
                    onUploadStart: () => {
                        c.uploadStarted = !0;
                    },
                });
            async function u(e) {
                let t;
                try {
                    return await Promise.race([
                        _,
                        new Promise((n) => {
                            t = setTimeout(() => n(null), e);
                        }),
                    ]);
                } finally {
                    void 0 !== t && clearTimeout(t);
                }
            }
            let E = await u(3e3);
            if (null != E) return E;
            c.uploadStarted || d.abort();
            let f = await (0, T.iU)(r, t, a, i.uploadToken);
            if ("accepted" === f.status || !c.uploadStarted) return f;
            return (await u(3e3)) ?? f;
        } finally {
            d();
        }
    },
    relayPreviewControl: async function (e, t, n, i, r) {
        if (!(0, x.rQ)(e)) return { status: "unavailable" };
        let a = (0, E.Wg)(e),
            { signal: s, isStopped: l, finish: o } = (0, f.Yl)(t);
        try {
            let a = await (0, x.o$)(e, 6e3, s);
            if (l()) return f.ev;
            if (null == a) return { status: "unavailable" };
            let o = await i?.();
            if (!1 === o) return { status: "unavailable" };
            let d = await eo(e, a, s);
            if (l()) return f.ev;
            let u = (0, Q._q)(d);
            try {
                let i,
                    { focused: a, request: l } = (function (e) {
                        let t = e.steps.flatMap(I).find((e) => e?.method === A);
                        if (null == t) return { focused: null, request: e };
                        let n = e.steps.map((e) =>
                            "cdp" === e.action ? { ...e, calls: I(e).map((e) => (e?.method === A ? h : e)) } : e,
                        );
                        return { focused: t.params?.focused === !0, request: { ...e, steps: n } };
                    })(n);
                (!0 === a &&
                    (null != O && O.iframe !== d && M(O),
                    (i = O?.iframe === d ? O : U(d, null)),
                    b(i),
                    i.listen(d.ownerDocument),
                    (O = i),
                    (i.focusedFor = e),
                    (i.personActed = !1),
                    (i.released = !1),
                    d.focus({ preventScroll: !0 })),
                    !1 === a && G(e));
                let o = !1,
                    c = await (async function (e, t) {
                        let n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => null;
                        null != O && O.iframe !== e && M(O);
                        let i = y(e, document);
                        if (O?.iframe !== e && null == i) return await t();
                        let r = O?.iframe === e ? O : U(e, i);
                        ((O = r), (r.active += 1));
                        try {
                            return await t();
                        } finally {
                            ((r.active -= 1), (r.holdRequested = n() ?? r.holdRequested));
                            let t = null != r.focusedFor ? L(e) : r.holdRequested && document.activeElement === e,
                                i = !r.personActed && !r.released && t;
                            0 !== r.active || i || P(r);
                        }
                    })(
                        d,
                        async () => {
                            let n = await (async function (e, t, n, i) {
                                let r,
                                    a = $(),
                                    s = (function (e) {
                                        if (!0 === e.passive || !0 === e.snapshot || 1 !== e.steps.length) return null;
                                        let t = e.steps[0],
                                            n = t.calls;
                                        return "cdp" !== t.action ||
                                            !Array.isArray(n) ||
                                            0 === n.length ||
                                            n.length > 200
                                            ? null
                                            : n;
                                    })(n);
                                if (null == a || null == s) return null;
                                let l = await z(e, t);
                                if ("cancelled" === l || i?.aborted === !0) return f.ev;
                                if (null == l) return null;
                                let o = Date.now(),
                                    d = null != a.onInput;
                                d && (0, k.W8)(e, t);
                                let u = s.some(
                                        (e) =>
                                            null != e &&
                                            "object" == typeof e &&
                                            "string" == typeof e.method &&
                                            e.method.startsWith("Accessibility."),
                                    )
                                        ? (0, B.t)(t)
                                        : null,
                                    c = new Promise((e) => {
                                        r = setTimeout(() => e("timeout"), 1e4);
                                    }),
                                    _ = new Promise((e) => {
                                        i?.addEventListener("abort", () => e("stopped"), { once: !0 });
                                    });
                                try {
                                    let t = await Promise.race([a.runBatch(s), c, _]);
                                    if ("stopped" === t) return f.ev;
                                    let n = Date.now() - o;
                                    if ("timeout" === t)
                                        return (
                                            V === l && q(e),
                                            X(
                                                {
                                                    action: "cdp",
                                                    ok: !1,
                                                    code: "timeout",
                                                    message: "the batch ran out of time",
                                                    ms: n,
                                                },
                                                "",
                                            )
                                        );
                                    if (t.stopped)
                                        return X(
                                            {
                                                action: "cdp",
                                                ok: !1,
                                                code: "blocked",
                                                message: "stopped by the user",
                                                ms: n,
                                            },
                                            t.build,
                                        );
                                    let i = [...l.earlierEvents.splice(0), ...t.events],
                                        r = {
                                            replies: t.replies,
                                            url: t.url,
                                            title: t.title,
                                            doc: t.doc,
                                            ...(i.length > 0 ? { events: i } : {}),
                                        };
                                    return X({ action: "cdp", ok: !0, value: r, ms: n }, t.build);
                                } catch (t) {
                                    return (
                                        V === l && q(e),
                                        {
                                            status: "failed",
                                            message: t instanceof Error ? t.message : "the preview debugger failed",
                                        }
                                    );
                                } finally {
                                    (clearTimeout(r), u?.(), d && V === l && (0, k.bq)(e));
                                }
                            })(e, d, l, s);
                            return null != n
                                ? n
                                : ((o = !0),
                                  s.addEventListener(
                                      "abort",
                                      function () {
                                          (0, S.W)(d, "control-abort", {}, { timeoutMs: 2e3 }).catch(() => {});
                                      },
                                      { once: !0 },
                                  ),
                                  await (0, F.J)(d, t, l, s, r));
                        },
                        () =>
                            o
                                ? !l.steps.some((e) => /"Input\.(dispatchKeyEvent|insertText)"/.test(JSON.stringify(e)))
                                : null,
                    );
                if ("completed" !== c.status) return c;
                let _ = [...ec.drain(e), ...u.drain()];
                if (0 === _.length) return c;
                return { ...c, response: { ...c.response, native: _ } };
            } finally {
                u.end();
            }
        } finally {
            (o(), a());
        }
    },
    abortPreviewControl: function (e, t) {
        (0, f.lS)(t) && (q(e), G(e), w());
    },
    beginPreviewOperation: function (e) {
        (ec.begin(e),
            (function (e) {
                if (null == $() || W.has(e)) return;
                let t = { cancelled: !1 };
                (W.set(e, t),
                    (0, x.o$)(e, 6e3)
                        .then((n) => (null == n || t.cancelled ? null : z(e, n)))
                        .catch(() => {})
                        .finally(() => {
                            W.get(e) === t && W.delete(e);
                        }));
            })(e));
    },
    endPreviewOperation: function (e) {
        (ec.end(e), q(e), w());
    },
    endPreviewFocus: function (e) {
        G(e);
    },
    releasePreviewControl: function (e) {
        ((0, E.GU)(e), G(e));
    },
    reloadAppFrames: function (e, t) {
        if (null == e) return;
        let n = t?.excludeLiveOverlay === !0,
            r = t?.refresh !== void 0 ? { refresh: t.refresh } : void 0;
        for (let t of l.A.getAllFrames())
            !(0, eu.x1)(t) ||
                t.applicationId !== e ||
                t.data.proxyTicketRefreshing ||
                (n && t.surface.type === i.U.OVERLAY && !(0, m.UT)(t)) ||
                s.A.refreshProxyTicket(t.id, r);
    },
};
