n.d(t, { A: () => ee });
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
function f(e, t) {
    try {
        t();
    } catch (t) {
        console.error(`[conjure] preview native surfaces: ${e} failed`, t);
    }
}
var A = n(754027),
    h = n(27184),
    I = n(251363),
    p = n(192888),
    m = n(621466);
let g = !1;
(document.addEventListener("compositionstart", () => (g = !0), !0),
    document.addEventListener("compositionend", () => (g = !1), !0));
let T = null;
function S(e) {
    if ((0, m.vq)(e, HTMLInputElement) || (0, m.vq)(e, HTMLTextAreaElement)) {
        let { selectionStart: t, selectionEnd: n, selectionDirection: i } = e;
        return null == t || null == n ? null : () => e.setSelectionRange(t, n, i ?? void 0);
    }
    let t = document.getSelection(),
        n = null != t && t.rangeCount > 0 ? t.getRangeAt(0).cloneRange() : null;
    return null != n && e.contains(n.commonAncestorContainer)
        ? () => {
              (t?.removeAllRanges(), t?.addRange(n));
          }
        : null;
}
function N(e) {
    (e.stop(),
        T === e && (T = null),
        e.personActed ||
            (function e(t) {
                let n = document.activeElement;
                if (t.element.isConnected && n !== t.element && (n === t.iframe || n === document.body)) {
                    if (g)
                        return void document.addEventListener("compositionend", () => e(t), { capture: !0, once: !0 });
                    (t.element.focus({ preventScroll: !0 }), t.restoreSelection?.());
                }
            })(e));
}
function C() {
    null != T && ((T.released = !0), 0 === T.active && N(T));
}
var O = n(853555);
(n(323874), n(14289), n(35956));
var R = n(539197),
    y = n(873715),
    L = n(580342);
let b = null,
    D = null,
    v = Promise.resolve(),
    P = new Map(),
    M = null,
    U = 0;
function w() {
    return window.DiscordNative?.frameDebugger ?? null;
}
async function G(e, t) {
    let n = w(),
        i = (function (e) {
            try {
                return new URL(e.src, window.location.href).origin;
            } catch {
                return null;
            }
        })(t);
    if (null == n || null == i || t.ownerDocument !== document) return null;
    if (b?.projectId === e && b.origin === i) return b;
    if (null != D) {
        let t = D,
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
            if ((await v, s())) return "cancelled";
            ((r.sent = n.attach(i)), (a = await r.sent));
        } catch {
            return null;
        }
        if (
            (M !== n &&
                ((M = n),
                n.onDetached((e) => {
                    b?.id === e && ((0, R.nI)(b.projectId), (b = null));
                }),
                n.onInput?.((e, t) => {
                    b?.id === e && (0, R.NL)(b.projectId, t);
                })),
            s())
        )
            return "cancelled";
        let l = { id: a, projectId: e, origin: i, earlierEvents: [] };
        return (
            (b = l),
            (l.earlierEvents = await (async function (e) {
                let t = await Promise.race([
                    (0, y.J)(e, `native-cdp-${Date.now()}-${++U}`, {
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
    ((r.result = Promise.race([l, a])), (D = r));
    try {
        return await r.result;
    } finally {
        D === r && (D = null);
    }
}
function x(e, t) {
    return { status: "completed", response: { ok: e.ok, results: [e], ...("" === t ? {} : { build: t }) } };
}
function k(e) {
    let t,
        n = w(),
        i = P.get(e);
    (null != i && ((i.cancelled = !0), P.delete(e)),
        D?.projectId === e && (({ sent: t } = D), D.cancel(), (D = null)),
        (0, R.nI)(e));
    let r = b?.projectId === e;
    (r && (b = null),
        null != t
            ? (v = (async function (e) {
                  let t,
                      n = new Promise((e) => {
                          t = setTimeout(e, 1e3);
                      });
                  (await Promise.race([Promise.allSettled([e]), n]),
                      clearTimeout(t),
                      w()
                          ?.detach()
                          .catch(() => {}));
              })(t))
            : r && n?.detach().catch(() => {}));
}
var F = n(965528),
    B = n(485845),
    V = n(179771),
    H = n(136722),
    j = n(803306);
let W = [V.F.BOT, V.F.APPLICATIONS_COMMANDS];
var Y = n(429582);
let K = new WeakMap();
function $(e) {
    return new Promise((t) => setTimeout(t, e));
}
function z(e, t) {
    return e.width === t.width && e.height === t.height;
}
function X(e, t, n) {
    let i = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 2,
        r = t.width - e.width,
        a = t.height - e.height;
    return r >= -i && a >= -i && r <= n && a <= n;
}
async function q(e, t, n) {
    let i = t,
        r = K.get(i),
        a = null;
    for (let t = Date.now() + 1500; Date.now() < t; await $(50)) {
        var s, l;
        if (n?.aborted === !0) break;
        let t =
            (s = i = (0, O.UJ)(e) ?? i).isConnected && s.getClientRects().length > 0 && s.clientWidth > 0
                ? { width: s.clientWidth, height: s.clientHeight }
                : null;
        if (null == t) continue;
        let o = await ((l = i),
        (0, p.W)(l, "viewport", {}, { timeoutMs: 300 }).then(
            (e) => {
                let { width: t, height: n } = e;
                return { width: t, height: n };
            },
            () => null,
        ));
        if (null == o) {
            await $(150);
            break;
        }
        let d = o.width > 0 && o.height > 0,
            u = null != r && z(r.viewport, o),
            c = u && null != r && z(r.box, t),
            _ = (function (e) {
                if (!(0, Y.t8)(e) || e.offsetWidth <= 0) return 2;
                let t = e.getBoundingClientRect().width / e.offsetWidth;
                return t > 0 && t < 1
                    ? Math.max(2, Math.ceil(2 / ((window.devicePixelRatio > 0 ? window.devicePixelRatio : 1) * t)) + 1)
                    : 2;
            })(i),
            E = !u && null != a && z(a, o) && X(o, t, 32, _);
        if (c || (d && (X(o, t, 2, _) || E))) {
            K.set(i, { box: t, viewport: o });
            break;
        }
        a = o;
    }
    return i;
}
var Q = n(652215),
    J = n(165610);
let Z = (function (e) {
    let t = new Map();
    function n(e) {
        let n = t.get(e);
        (null != n && (t.delete(e), f("closing the operation session", () => n.end())), (0, _.YN)(e));
    }
    return {
        begin: function (i) {
            (0, _.oJ)(i);
            let r = e(i);
            if (null == r) return;
            let a = t.get(i);
            if (null != a) {
                if (null != a.iframeId && a.iframeId === r.identity) return;
                (t.delete(i), f("replacing a stale operation session", () => a.end()));
            }
            (f("dismissing what was left standing", () => r.dismiss()),
                f("opening the operation session", () => {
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
    let t = (0, O.UJ)(e);
    return null == t
        ? null
        : { identity: (0, F.B0)(t), dismiss: () => (0, F.op)(t), open: () => (0, F._q)(t, { beneathBatches: !0 }) };
});
(0, _.h2)((e) => {
    (k(e), C());
    let t = (0, O.UJ)(e);
    null != t &&
        (0, p.W)(
            t,
            "control-end",
            {},
            { timeoutMs: 2e3, retryMs: 400, sourceMatch: "origin", label: "control end" },
        ).catch(() => {});
});
let ee = {
    openConjureAppInstallModal: async function (e) {
        let { onClose: t, ...i } = e,
            { openOAuth2Modal: r } = await Promise.resolve().then(n.bind(n, 610056)),
            a = (function (e) {
                let { applicationId: t, application: n, guildId: i } = e,
                    r = n?.integrationTypesConfig?.[B.b.GUILD_INSTALL]?.oauth2InstallParams ?? n?.installParams;
                return {
                    clientId: t,
                    guildId: i,
                    disableGuildSelect: !0,
                    integrationType: B.b.GUILD_INSTALL,
                    scopes: r?.scopes ?? W,
                    permissions: r?.permissions != null ? H.iu(r.permissions) : void 0,
                    callback: () => ((0, j.eO)(t, { withMutualGuilds: !0 }), !0),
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
        return o.A.getDesktopType() === Q.nRU.NEVER;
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
        if (!0 === r) return { status: (0, O.rQ)(e) ? "accepted" : "unavailable" };
        if (a?.mode === "widget") {
            let { captureConjureProfileWidget: i } = await Promise.all([
                n.e(275363),
                n.e(560570),
                n.e(253781),
                n.e(58971),
                n.e(728925),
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
                n.e(53374),
                n.e(121435),
                n.e(936320),
                n.e(693832),
                n.e(996218),
                n.e(826240),
                n.e(455924),
                n.e(454625),
                n.e(159127),
                n.e(509856),
                n.e(250478),
                n.e(679211),
                n.e(28561),
                n.e(324622),
                n.e(559669),
                n.e(795093),
                n.e(194667),
                n.e(963584),
                n.e(446800),
                n.e(356821),
                n.e(617823),
                n.e(825486),
                n.e(752516),
                n.e(993103),
                n.e(468783),
                n.e(90085),
                n.e(387530),
                n.e(984105),
                n.e(229292),
                n.e(141049),
                n.e(83835),
                n.e(867541),
                n.e(908081),
                n.e(829260),
                n.e(407327),
                n.e(555732),
                n.e(469709),
                n.e(321243),
                n.e(664430),
                n.e(228590),
                n.e(375234),
                n.e(916519),
                n.e(192847),
                n.e(815341),
            ]).then(n.bind(n, 621884));
            return await i(e, { captureId: t, build: s, onAccepted: l, resolveUploadUrl: o });
        }
        let d = (0, _.Wg)(e);
        try {
            let n = await (0, O.o$)(e, 6e3);
            if (null == n) return { status: "unavailable" };
            let i = null == l ? { uploadToken: void 0 } : await l();
            if (null == i) return { status: "unavailable" };
            let r = await q(e, n),
                d = new AbortController(),
                c = { uploadStarted: !1 },
                _ = (0, h.WI)(r, {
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
            let f = await (0, I.iU)(r, t, a, i.uploadToken);
            if ("accepted" === f.status || !c.uploadStarted) return f;
            return (await u(3e3)) ?? f;
        } finally {
            d();
        }
    },
    relayPreviewControl: async function (e, t, n, i, r) {
        if (!(0, O.rQ)(e)) return { status: "unavailable" };
        let a = (0, _.Wg)(e),
            { signal: s, isStopped: l, finish: o } = (0, E.Yl)(t);
        try {
            let a = await (0, O.o$)(e, 6e3, s);
            if (l()) return E.ev;
            if (null == a) return { status: "unavailable" };
            let o = await i?.();
            if (!1 === o) return { status: "unavailable" };
            let d = await q(e, a, s);
            if (l()) return E.ev;
            let u = (0, F._q)(d);
            try {
                let i = !1,
                    a = await (async function (e, t) {
                        let n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => null;
                        null != T && T.iframe !== e && C();
                        let i =
                            T?.iframe === e
                                ? T
                                : (function (e) {
                                      let t = document.activeElement;
                                      if (!(0, m.vq)(t, HTMLElement) || t === e || t === document.body) return null;
                                      let n = {
                                          iframe: e,
                                          element: t,
                                          restoreSelection: S(t),
                                          active: 0,
                                          personActed: !1,
                                          released: !1,
                                          holdRequested: !1,
                                          stop: () => {
                                              (document.removeEventListener("blur", i, !0),
                                                  document.removeEventListener("pointerdown", r, !0));
                                          },
                                      };
                                      function i(e) {
                                          (0, m.vq)(e.target, Node) &&
                                              n.element.contains(e.target) &&
                                              (n.restoreSelection = S(n.element) ?? n.restoreSelection);
                                      }
                                      function r() {
                                          ((n.personActed = !0), 0 === n.active && N(n));
                                      }
                                      return (
                                          document.addEventListener("blur", i, !0),
                                          document.addEventListener("pointerdown", r, !0),
                                          n
                                      );
                                  })(e);
                        if (null == i) return await t();
                        ((T = i), (i.active += 1));
                        try {
                            return await t();
                        } finally {
                            ((i.active -= 1), (i.holdRequested = n() ?? i.holdRequested));
                            let t = !i.personActed && !i.released && i.holdRequested && document.activeElement === e;
                            0 !== i.active || t || N(i);
                        }
                    })(
                        d,
                        async () => {
                            let a = await (async function (e, t, n, i) {
                                let r,
                                    a = w(),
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
                                let l = await G(e, t);
                                if ("cancelled" === l || i?.aborted === !0) return E.ev;
                                if (null == l) return null;
                                let o = Date.now(),
                                    d = null != a.onInput;
                                d && (0, R.W8)(e, t);
                                let u = s.some(
                                        (e) =>
                                            null != e &&
                                            "object" == typeof e &&
                                            "string" == typeof e.method &&
                                            e.method.startsWith("Accessibility."),
                                    )
                                        ? (0, L.t)(t)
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
                                            b === l && k(e),
                                            x(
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
                                        return x(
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
                                    return x({ action: "cdp", ok: !0, value: r, ms: n }, t.build);
                                } catch (t) {
                                    return (
                                        b === l && k(e),
                                        {
                                            status: "failed",
                                            message: t instanceof Error ? t.message : "the preview debugger failed",
                                        }
                                    );
                                } finally {
                                    (clearTimeout(r), u?.(), d && b === l && (0, R.bq)(e));
                                }
                            })(e, d, n, s);
                            return null != a
                                ? a
                                : ((i = !0),
                                  s.addEventListener(
                                      "abort",
                                      function () {
                                          (0, p.W)(d, "control-abort", {}, { timeoutMs: 2e3 }).catch(() => {});
                                      },
                                      { once: !0 },
                                  ),
                                  await (0, y.J)(d, t, n, s, r));
                        },
                        () =>
                            i
                                ? !n.steps.some((e) => /"Input\.(dispatchKeyEvent|insertText)"/.test(JSON.stringify(e)))
                                : null,
                    );
                if ("completed" !== a.status) return a;
                let l = [...Z.drain(e), ...u.drain()];
                if (0 === l.length) return a;
                return { ...a, response: { ...a.response, native: l } };
            } finally {
                u.end();
            }
        } finally {
            (o(), a());
        }
    },
    abortPreviewControl: function (e, t) {
        (0, E.lS)(t) && (k(e), C());
    },
    beginPreviewOperation: function (e) {
        (Z.begin(e),
            (function (e) {
                if (null == w() || P.has(e)) return;
                let t = { cancelled: !1 };
                (P.set(e, t),
                    (0, O.o$)(e, 6e3)
                        .then((n) => (null == n || t.cancelled ? null : G(e, n)))
                        .catch(() => {})
                        .finally(() => {
                            P.get(e) === t && P.delete(e);
                        }));
            })(e));
    },
    endPreviewOperation: function (e) {
        (Z.end(e), k(e), C());
    },
    releasePreviewControl: function (e) {
        (0, _.GU)(e);
    },
    reloadAppFrames: function (e, t) {
        if (null == e) return;
        let n = t?.excludeLiveOverlay === !0,
            r = t?.refresh !== void 0 ? { refresh: t.refresh } : void 0;
        for (let t of l.A.getAllFrames())
            !(0, J.x1)(t) ||
                t.applicationId !== e ||
                t.data.proxyTicketRefreshing ||
                (n && t.surface.type === i.U.OVERLAY && !(0, A.UT)(t)) ||
                s.A.refreshProxyTicket(t.id, r);
    },
};
