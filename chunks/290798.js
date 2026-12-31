n.d(t, { A: () => ec });
var i = n(991690),
    r = n(858899),
    a = n(264686),
    s = n(625180),
    l = n(91242),
    o = n(803224),
    d = n(531685),
    u = n(119622),
    c = n(381991);
n(884868);
var _ = n(573083),
    E = n(416071);
let f = "Relay.setFocus",
    A = { method: "Runtime.evaluate", params: { expression: "document.hasFocus()", returnByValue: !0 } };
function h(e) {
    let { calls: t } = e;
    return "cdp" === e.action && Array.isArray(t) ? t : [];
}
function I(e, t) {
    try {
        t();
    } catch (t) {
        console.error(`[conjure] preview native surfaces: ${e} failed`, t);
    }
}
var p = n(754027),
    m = n(27184),
    g = n(251363),
    T = n(192888),
    S = n(621466);
let N = !1;
(document.addEventListener("compositionstart", () => (N = !0), !0),
    document.addEventListener("compositionend", () => (N = !1), !0));
let C = null;
function O(e) {
    if ((0, S.vq)(e, HTMLInputElement) || (0, S.vq)(e, HTMLTextAreaElement)) {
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
function R(e, t) {
    let n = t.activeElement;
    return (0, S.vq)(n, HTMLElement) && n !== e && n !== t.body ? { element: n, restoreSelection: O(n) } : null;
}
function y(e) {
    return e.ownerDocument.activeElement === e;
}
function L(e) {
    y(e.iframe) || (e.place = R(e.iframe, e.iframe.ownerDocument));
}
function b(e) {
    if (e.place?.element.isConnected !== !0) return;
    let { activeElement: t, body: n } = e.place.element.ownerDocument;
    if (t === e.iframe || t === n) {
        if (N) return void document.addEventListener("compositionend", () => b(e), { capture: !0, once: !0 });
        (e.place.element.focus({ preventScroll: !0 }), e.place.restoreSelection?.());
    }
}
function D(e) {
    y(e.iframe) && (e.iframe.blur(), b(e));
}
function v(e) {
    (e.stop(), C === e && (C = null), null != e.focusedFor ? D(e) : e.personActed || b(e));
}
function P(e) {
    ((e.released = !0), 0 === e.active && v(e));
}
function M(e, t) {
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
            (0, S.vq)(e.target, Node) &&
            i.place.element.contains(e.target) &&
            (i.place.restoreSelection = O(i.place.element) ?? i.place.restoreSelection);
    }
    function a() {
        i.personActed && L(i);
    }
    function s() {
        (null != i.focusedFor && D(i), (i.personActed = !0), 0 === i.active && v(i));
    }
    function l() {
        setTimeout(() => L(i));
    }
    return (i.listen(document), i);
}
function U() {
    null != C && null == C.focusedFor && P(C);
}
function w(e) {
    C?.focusedFor === e && P(C);
}
var G = n(853555);
(n(323874), n(14289), n(35956));
var x = n(539197),
    k = n(873715),
    F = n(580342);
let B = null,
    V = null,
    H = Promise.resolve(),
    j = new Map(),
    W = null,
    Y = 0;
function K() {
    return window.DiscordNative?.frameDebugger ?? null;
}
async function $(e, t) {
    let n = K(),
        i = (function (e) {
            try {
                return new URL(e.src, window.location.href).origin;
            } catch {
                return null;
            }
        })(t);
    if (null == n || null == i || t.ownerDocument !== document) return null;
    if (B?.projectId === e && B.origin === i) return B;
    if (null != V) {
        let t = V,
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
            if ((await H, s())) return "cancelled";
            ((r.sent = n.attach(i)), (a = await r.sent));
        } catch {
            return null;
        }
        if (
            (W !== n &&
                ((W = n),
                n.onDetached((e) => {
                    B?.id === e && ((0, x.nI)(B.projectId), (B = null));
                }),
                n.onInput?.((e, t) => {
                    B?.id === e && (0, x.NL)(B.projectId, t);
                })),
            s())
        )
            return "cancelled";
        let l = { id: a, projectId: e, origin: i, earlierEvents: [] };
        return (
            (B = l),
            (l.earlierEvents = await (async function (e) {
                let t = await Promise.race([
                    (0, k.J)(e, `native-cdp-${Date.now()}-${++Y}`, {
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
    ((r.result = Promise.race([l, a])), (V = r));
    try {
        return await r.result;
    } finally {
        V === r && (V = null);
    }
}
function z(e, t) {
    return { status: "completed", response: { ok: e.ok, results: [e], ...("" === t ? {} : { build: t }) } };
}
function X(e) {
    let t,
        n = K(),
        i = j.get(e);
    (null != i && ((i.cancelled = !0), j.delete(e)),
        V?.projectId === e && (({ sent: t } = V), V.cancel(), (V = null)),
        (0, x.nI)(e));
    let r = B?.projectId === e;
    (r && (B = null),
        null != t
            ? (H = (async function (e) {
                  let t,
                      n = new Promise((e) => {
                          t = setTimeout(e, 1e3);
                      });
                  (await Promise.race([Promise.allSettled([e]), n]),
                      clearTimeout(t),
                      K()
                          ?.detach()
                          .catch(() => {}));
              })(t))
            : r && n?.detach().catch(() => {}));
}
var q = n(965528),
    Q = n(485845),
    J = n(179771),
    Z = n(136722),
    ee = n(803306);
let et = [J.F.BOT, J.F.APPLICATIONS_COMMANDS];
var en = n(429582);
let ei = new WeakMap();
function er(e) {
    return new Promise((t) => setTimeout(t, e));
}
function ea(e, t) {
    return e.width === t.width && e.height === t.height;
}
function es(e, t, n) {
    let i = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 2,
        r = t.width - e.width,
        a = t.height - e.height;
    return r >= -i && a >= -i && r <= n && a <= n;
}
async function el(e, t, n) {
    let i = t,
        r = ei.get(i),
        a = null;
    for (let t = Date.now() + 1500; Date.now() < t; await er(50)) {
        var s, l;
        if (n?.aborted === !0) break;
        let t =
            (s = i = (0, G.UJ)(e) ?? i).isConnected && s.getClientRects().length > 0 && s.clientWidth > 0
                ? { width: s.clientWidth, height: s.clientHeight }
                : null;
        if (null == t) continue;
        let o = await ((l = i),
        (0, T.W)(l, "viewport", {}, { timeoutMs: 300 }).then(
            (e) => {
                let { width: t, height: n } = e;
                return { width: t, height: n };
            },
            () => null,
        ));
        if (null == o) {
            await er(150);
            break;
        }
        let d = o.width > 0 && o.height > 0,
            u = null != r && ea(r.viewport, o),
            c = u && null != r && ea(r.box, t),
            _ = (function (e) {
                if (!(0, en.t8)(e) || e.offsetWidth <= 0) return 2;
                let t = e.getBoundingClientRect().width / e.offsetWidth;
                return t > 0 && t < 1
                    ? Math.max(2, Math.ceil(2 / ((window.devicePixelRatio > 0 ? window.devicePixelRatio : 1) * t)) + 1)
                    : 2;
            })(i),
            E = !u && null != a && ea(a, o) && es(o, t, 32, _);
        if (c || (d && (es(o, t, 2, _) || E))) {
            ei.set(i, { box: t, viewport: o });
            break;
        }
        a = o;
    }
    return i;
}
var eo = n(652215),
    ed = n(165610);
let eu = (function (e) {
    let t = new Map();
    function n(e) {
        let n = t.get(e);
        (null != n && (t.delete(e), I("closing the operation session", () => n.end())), (0, _.YN)(e));
    }
    return {
        begin: function (i) {
            (0, _.oJ)(i);
            let r = e(i);
            if (null == r) return;
            let a = t.get(i);
            if (null != a) {
                if (null != a.iframeId && a.iframeId === r.identity) return;
                (t.delete(i), I("replacing a stale operation session", () => a.end()));
            }
            (I("dismissing what was left standing", () => r.dismiss()),
                I("opening the operation session", () => {
                    let e = r.open(),
                        a = (0, _.W3)(() => {
                            (0, _.wK)(i) || n(i);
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
    let t = (0, G.UJ)(e);
    return null == t
        ? null
        : { identity: (0, q.B0)(t), dismiss: () => (0, q.op)(t), open: () => (0, q._q)(t, { beneathBatches: !0 }) };
});
(0, _.h2)((e) => {
    (X(e), U());
    let t = (0, G.UJ)(e);
    null != t &&
        (0, T.W)(
            t,
            "control-end",
            {},
            { timeoutMs: 2e3, retryMs: 400, sourceMatch: "origin", label: "control end" },
        ).catch(() => {});
});
let ec = {
    openConjureAppInstallModal: async function (e) {
        let { onClose: t, ...i } = e,
            { openOAuth2Modal: r } = await Promise.resolve().then(n.bind(n, 610056)),
            a = (function (e) {
                let { applicationId: t, application: n, guildId: i } = e,
                    r = n?.integrationTypesConfig?.[Q.b.GUILD_INSTALL]?.oauth2InstallParams ?? n?.installParams;
                return {
                    clientId: t,
                    guildId: i,
                    disableGuildSelect: !0,
                    integrationType: Q.b.GUILD_INSTALL,
                    scopes: r?.scopes ?? et,
                    permissions: r?.permissions != null ? Z.iu(r.permissions) : void 0,
                    callback: () => ((0, ee.eO)(t, { withMutualGuilds: !0 }), !0),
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
        return o.A.getDesktopType() === eo.nRU.NEVER;
    },
    presentTurnNotification: function (e) {
        let { projectId: t, title: i, body: r, route: s, sound: l, volume: o } = e;
        a.default.showNotification(
            n(608598),
            i,
            r,
            { notif_type: "CONJURE_ASSISTANT_FINISHED" },
            {
                sound: l,
                volume: o,
                fallbackDeepLink: null == s ? void 0 : (0, u.Id)(s),
                onClick: () => (0, c.A)(t, "deep_link"),
                isUserAvatar: !1,
            },
        );
    },
    relayPreviewCapture: async function (e, t, i) {
        let { probe: r, spec: a, build: s, onAccepted: l, resolveUploadUrl: o } = i;
        if (!0 === r) return { status: (0, G.rQ)(e) ? "accepted" : "unavailable" };
        if (a?.mode === "widget") {
            let { captureConjureProfileWidget: i } = await Promise.all([
                n.e(275363),
                n.e(560570),
                n.e(253781),
                n.e(264580),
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
        let d = (0, _.Wg)(e);
        try {
            let n = await (0, G.o$)(e, 6e3);
            if (null == n) return { status: "unavailable" };
            let i = null == l ? { uploadToken: void 0 } : await l();
            if (null == i) return { status: "unavailable" };
            let r = await el(e, n),
                d = new AbortController(),
                c = { uploadStarted: !1 },
                _ = (0, m.WI)(r, {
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
            let f = await (0, g.iU)(r, t, a, i.uploadToken);
            if ("accepted" === f.status || !c.uploadStarted) return f;
            return (await u(3e3)) ?? f;
        } finally {
            d();
        }
    },
    relayPreviewControl: async function (e, t, n, i, r) {
        if (!(0, G.rQ)(e)) return { status: "unavailable" };
        let a = (0, _.Wg)(e),
            { signal: s, isStopped: l, finish: o } = (0, E.Yl)(t);
        try {
            let a = await (0, G.o$)(e, 6e3, s);
            if (l()) return E.ev;
            if (null == a) return { status: "unavailable" };
            let o = await i?.();
            if (!1 === o) return { status: "unavailable" };
            let d = await el(e, a, s);
            if (l()) return E.ev;
            let u = (0, q._q)(d);
            try {
                let i,
                    { focused: a, request: l } = (function (e) {
                        let t = e.steps.flatMap(h).find((e) => e?.method === f);
                        if (null == t) return { focused: null, request: e };
                        let n = e.steps.map((e) =>
                            "cdp" === e.action ? { ...e, calls: h(e).map((e) => (e?.method === f ? A : e)) } : e,
                        );
                        return { focused: t.params?.focused === !0, request: { ...e, steps: n } };
                    })(n);
                (!0 === a &&
                    (null != C && C.iframe !== d && P(C),
                    (i = C?.iframe === d ? C : M(d, null)),
                    L(i),
                    i.listen(d.ownerDocument),
                    (C = i),
                    (i.focusedFor = e),
                    (i.personActed = !1),
                    (i.released = !1),
                    d.focus({ preventScroll: !0 })),
                    !1 === a && w(e));
                let o = !1,
                    c = await (async function (e, t) {
                        let n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => null;
                        null != C && C.iframe !== e && P(C);
                        let i = R(e, document);
                        if (C?.iframe !== e && null == i) return await t();
                        let r = C?.iframe === e ? C : M(e, i);
                        ((C = r), (r.active += 1));
                        try {
                            return await t();
                        } finally {
                            ((r.active -= 1), (r.holdRequested = n() ?? r.holdRequested));
                            let t = null != r.focusedFor ? y(e) : r.holdRequested && document.activeElement === e,
                                i = !r.personActed && !r.released && t;
                            0 !== r.active || i || v(r);
                        }
                    })(
                        d,
                        async () => {
                            let n = await (async function (e, t, n, i) {
                                let r,
                                    a = K(),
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
                                let l = await $(e, t);
                                if ("cancelled" === l || i?.aborted === !0) return E.ev;
                                if (null == l) return null;
                                let o = Date.now(),
                                    d = null != a.onInput;
                                d && (0, x.W8)(e, t);
                                let u = s.some(
                                        (e) =>
                                            null != e &&
                                            "object" == typeof e &&
                                            "string" == typeof e.method &&
                                            e.method.startsWith("Accessibility."),
                                    )
                                        ? (0, F.t)(t)
                                        : null,
                                    c = new Promise((e) => {
                                        r = setTimeout(() => e("timeout"), 1e4);
                                    }),
                                    _ = new Promise((e) => {
                                        i?.addEventListener("abort", () => e("stopped"), { once: !0 });
                                    });
                                try {
                                    let t = await Promise.race([a.runBatch(s), c, _]);
                                    if ("stopped" === t) return E.ev;
                                    let n = Date.now() - o;
                                    if ("timeout" === t)
                                        return (
                                            B === l && X(e),
                                            z(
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
                                        return z(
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
                                    return z({ action: "cdp", ok: !0, value: r, ms: n }, t.build);
                                } catch (t) {
                                    return (
                                        B === l && X(e),
                                        {
                                            status: "failed",
                                            message: t instanceof Error ? t.message : "the preview debugger failed",
                                        }
                                    );
                                } finally {
                                    (clearTimeout(r), u?.(), d && B === l && (0, x.bq)(e));
                                }
                            })(e, d, l, s);
                            return null != n
                                ? n
                                : ((o = !0),
                                  s.addEventListener(
                                      "abort",
                                      function () {
                                          (0, T.W)(d, "control-abort", {}, { timeoutMs: 2e3 }).catch(() => {});
                                      },
                                      { once: !0 },
                                  ),
                                  await (0, k.J)(d, t, l, s, r));
                        },
                        () =>
                            o
                                ? !l.steps.some((e) => /"Input\.(dispatchKeyEvent|insertText)"/.test(JSON.stringify(e)))
                                : null,
                    );
                if ("completed" !== c.status) return c;
                let _ = [...eu.drain(e), ...u.drain()];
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
        (0, E.lS)(t) && (X(e), w(e), U());
    },
    beginPreviewOperation: function (e) {
        (eu.begin(e),
            (function (e) {
                if (null == K() || j.has(e)) return;
                let t = { cancelled: !1 };
                (j.set(e, t),
                    (0, G.o$)(e, 6e3)
                        .then((n) => (null == n || t.cancelled ? null : $(e, n)))
                        .catch(() => {})
                        .finally(() => {
                            j.get(e) === t && j.delete(e);
                        }));
            })(e));
    },
    endPreviewOperation: function (e) {
        (eu.end(e), X(e), U());
    },
    endPreviewFocus: function (e) {
        w(e);
    },
    releasePreviewControl: function (e) {
        ((0, _.GU)(e), w(e));
    },
    reloadAppFrames: function (e, t) {
        if (null == e) return;
        let n = t?.excludeLiveOverlay === !0,
            r = t?.refresh !== void 0 ? { refresh: t.refresh } : void 0;
        for (let t of l.A.getAllFrames())
            !(0, ed.x1)(t) ||
                t.applicationId !== e ||
                t.data.proxyTicketRefreshing ||
                (n && t.surface.type === i.U.OVERLAY && !(0, p.UT)(t)) ||
                s.A.refreshProxyTicket(t.id, r);
    },
};
