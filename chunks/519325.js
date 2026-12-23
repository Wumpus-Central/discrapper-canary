n.d(t, { A: () => Q });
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
var _ = n(573083);
function E(e, t) {
    try {
        t();
    } catch (t) {
        console.error(`[conjure] preview native surfaces: ${e} failed`, t);
    }
}
var f = n(754027),
    A = n(27184),
    h = n(251363),
    I = n(192888),
    p = n(621466);
let m = !1;
(document.addEventListener("compositionstart", () => (m = !0), !0),
    document.addEventListener("compositionend", () => (m = !1), !0));
let g = null;
function T(e) {
    if ((0, p.vq)(e, HTMLInputElement) || (0, p.vq)(e, HTMLTextAreaElement)) {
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
function S(e) {
    (e.stop(),
        g === e && (g = null),
        e.personActed ||
            (function e(t) {
                let n = document.activeElement;
                if (t.element.isConnected && n !== t.element && (n === t.iframe || n === document.body)) {
                    if (m)
                        return void document.addEventListener("compositionend", () => e(t), { capture: !0, once: !0 });
                    (t.element.focus({ preventScroll: !0 }), t.restoreSelection?.());
                }
            })(e));
}
function N() {
    null != g && ((g.released = !0), 0 === g.active && S(g));
}
var C = n(853555);
(n(323874), n(14289), n(35956));
var O = n(539197),
    R = n(873715),
    y = n(580342);
let L = null,
    b = null,
    D = new Map(),
    v = null,
    P = 0;
function M() {
    return window.DiscordNative?.frameDebugger ?? null;
}
async function U(e, t) {
    let n = M(),
        i = (function (e) {
            try {
                return new URL(e.src, window.location.href).origin;
            } catch {
                return null;
            }
        })(t);
    if (null == n || null == i || t.ownerDocument !== document) return null;
    if (L?.projectId === e && L.origin === i) return L;
    if (null != b) {
        let t = b,
            n = await t.result;
        return t.projectId === e && t.origin === i ? n : null;
    }
    let r = { projectId: e, origin: i, cancelled: !1, result: Promise.resolve(null) };
    function a() {
        return r.cancelled;
    }
    ((r.result = (async () => {
        let r;
        try {
            r = await n.attach(i);
        } catch {
            return null;
        }
        if (
            (v !== n &&
                ((v = n),
                n.onDetached((e) => {
                    L?.id === e && ((0, O.nI)(L.projectId), (L = null));
                }),
                n.onInput?.((e, t) => {
                    L?.id === e && (0, O.NL)(L.projectId, t);
                })),
            a())
        )
            return (n.detach().catch(() => {}), "cancelled");
        let s = { id: r, projectId: e, origin: i, earlierEvents: [] };
        return (
            (L = s),
            (s.earlierEvents = await (async function (e) {
                let t = await Promise.race([
                    (0, R.J)(e, `native-cdp-${Date.now()}-${++P}`, {
                        steps: [{ action: "cdp", calls: [{ method: "Runtime.releaseObjectGroup", params: {} }] }],
                        passive: !0,
                    }),
                    new Promise((e) => setTimeout(() => e(null), 1500)),
                ]);
                if (t?.status !== "completed") return [];
                let n = t.response.results[0]?.value?.events;
                return Array.isArray(n) ? n.slice(-200) : [];
            })(t).catch(() => [])),
            a() ? "cancelled" : s
        );
    })()),
        (b = r));
    try {
        return await r.result;
    } finally {
        b === r && (b = null);
    }
}
function w(e, t) {
    return { status: "completed", response: { ok: e.ok, results: [e], ...("" === t ? {} : { build: t }) } };
}
function G(e) {
    let t = M(),
        n = D.get(e);
    (null != n && ((n.cancelled = !0), D.delete(e)),
        b?.projectId === e && (b.cancelled = !0),
        (0, O.nI)(e),
        null != t && L?.projectId === e && ((L = null), t.detach().catch(() => {})));
}
var x = n(965528),
    k = n(485845),
    F = n(179771),
    B = n(136722),
    V = n(803306);
let H = [F.F.BOT, F.F.APPLICATIONS_COMMANDS],
    j = new WeakMap();
function W(e) {
    return new Promise((t) => setTimeout(t, e));
}
function Y(e, t) {
    return e.width === t.width && e.height === t.height;
}
function K(e, t, n) {
    let i = t.width - e.width,
        r = t.height - e.height;
    return i >= -2 && r >= -2 && i <= n && r <= n;
}
async function $(e, t) {
    let n = t,
        i = j.get(n),
        r = null;
    for (let t = Date.now() + 1500; Date.now() < t; await W(50)) {
        var a, s;
        let t =
            (a = n = (0, C.UJ)(e) ?? n).isConnected && a.getClientRects().length > 0 && a.clientWidth > 0
                ? { width: a.clientWidth, height: a.clientHeight }
                : null;
        if (null == t) continue;
        let l = await ((s = n),
        (0, I.W)(s, "viewport", {}, { timeoutMs: 300 }).then(
            (e) => {
                let { width: t, height: n } = e;
                return { width: t, height: n };
            },
            () => null,
        ));
        if (null == l) {
            await W(150);
            break;
        }
        let o = l.width > 0 && l.height > 0,
            d = null != i && Y(i.viewport, l),
            u = d && null != i && Y(i.box, t),
            c = !d && null != r && Y(r, l) && K(l, t, 32);
        if (u || (o && (K(l, t, 2) || c))) {
            j.set(n, { box: t, viewport: l });
            break;
        }
        r = l;
    }
    return n;
}
var z = n(652215),
    X = n(165610);
let q = (function (e) {
    let t = new Map();
    function n(e) {
        let n = t.get(e);
        (null != n && (t.delete(e), E("closing the operation session", () => n.end())), (0, _.YN)(e));
    }
    return {
        begin: function (i) {
            (0, _.oJ)(i);
            let r = e(i);
            if (null == r) return;
            let a = t.get(i);
            if (null != a) {
                if (null != a.iframeId && a.iframeId === r.identity) return;
                (t.delete(i), E("replacing a stale operation session", () => a.end()));
            }
            (E("dismissing what was left standing", () => r.dismiss()),
                E("opening the operation session", () => {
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
    let t = (0, C.UJ)(e);
    return null == t
        ? null
        : { identity: (0, x.B0)(t), dismiss: () => (0, x.op)(t), open: () => (0, x._q)(t, { beneathBatches: !0 }) };
});
(0, _.h2)((e) => {
    (G(e), N());
    let t = (0, C.UJ)(e);
    null != t &&
        (0, I.W)(
            t,
            "control-end",
            {},
            { timeoutMs: 2e3, retryMs: 400, sourceMatch: "origin", label: "control end" },
        ).catch(() => {});
});
let Q = {
    openConjureAppInstallModal: async function (e) {
        let { onClose: t, ...i } = e,
            { openOAuth2Modal: r } = await Promise.resolve().then(n.bind(n, 610056)),
            a = (function (e) {
                let { applicationId: t, application: n, guildId: i } = e,
                    r = n?.integrationTypesConfig?.[k.b.GUILD_INSTALL]?.oauth2InstallParams ?? n?.installParams;
                return {
                    clientId: t,
                    guildId: i,
                    disableGuildSelect: !0,
                    integrationType: k.b.GUILD_INSTALL,
                    scopes: r?.scopes ?? H,
                    permissions: r?.permissions != null ? B.iu(r.permissions) : void 0,
                    callback: () => ((0, V.eO)(t, { withMutualGuilds: !0 }), !0),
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
        return o.A.getDesktopType() === z.nRU.NEVER;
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
        if (!0 === r) return { status: (0, C.rQ)(e) ? "accepted" : "unavailable" };
        if (a?.mode === "widget") {
            let { captureConjureProfileWidget: i } = await Promise.all([
                n.e(275363),
                n.e(560570),
                n.e(253781),
                n.e(471043),
                n.e(728925),
                n.e(65206),
                n.e(552267),
                n.e(306490),
                n.e(424199),
                n.e(596104),
                n.e(968201),
                n.e(615643),
                n.e(777489),
                n.e(893928),
                n.e(121435),
                n.e(53374),
                n.e(936320),
                n.e(996218),
                n.e(693832),
                n.e(826240),
                n.e(509856),
                n.e(455924),
                n.e(454625),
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
                n.e(617823),
                n.e(90085),
                n.e(387530),
                n.e(229292),
                n.e(984105),
                n.e(993103),
                n.e(468783),
                n.e(908081),
                n.e(829260),
                n.e(555732),
                n.e(469709),
                n.e(321243),
                n.e(441602),
                n.e(228590),
                n.e(867541),
                n.e(752516),
                n.e(407327),
                n.e(664430),
                n.e(375234),
                n.e(916519),
                n.e(815341),
                n.e(192847),
            ]).then(n.bind(n, 621884));
            return await i(e, { captureId: t, build: s, onAccepted: l, resolveUploadUrl: o });
        }
        let d = (0, _.Wg)(e);
        try {
            let n = await (0, C.o$)(e, 6e3);
            if (null == n) return { status: "unavailable" };
            let i = null == l ? { uploadToken: void 0 } : await l();
            if (null == i) return { status: "unavailable" };
            let r = await $(e, n),
                d = new AbortController(),
                c = { uploadStarted: !1 },
                _ = (0, A.WI)(r, {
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
            let f = await (0, h.iU)(r, t, a, i.uploadToken);
            if ("accepted" === f.status || !c.uploadStarted) return f;
            return (await u(3e3)) ?? f;
        } finally {
            d();
        }
    },
    relayPreviewControl: async function (e, t, n, i) {
        if (!(0, C.rQ)(e)) return { status: "unavailable" };
        let r = (0, _.Wg)(e);
        try {
            let r = await (0, C.o$)(e, 6e3);
            if (null == r) return { status: "unavailable" };
            let a = await i?.();
            if (!1 === a) return { status: "unavailable" };
            let s = await $(e, r),
                l = (0, x._q)(s);
            try {
                let i = !1,
                    r = await (async function (e, t) {
                        let n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => null;
                        null != g && g.iframe !== e && N();
                        let i =
                            g?.iframe === e
                                ? g
                                : (function (e) {
                                      let t = document.activeElement;
                                      if (!(0, p.vq)(t, HTMLElement) || t === e || t === document.body) return null;
                                      let n = {
                                          iframe: e,
                                          element: t,
                                          restoreSelection: T(t),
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
                                          (0, p.vq)(e.target, Node) &&
                                              n.element.contains(e.target) &&
                                              (n.restoreSelection = T(n.element) ?? n.restoreSelection);
                                      }
                                      function r() {
                                          ((n.personActed = !0), 0 === n.active && S(n));
                                      }
                                      return (
                                          document.addEventListener("blur", i, !0),
                                          document.addEventListener("pointerdown", r, !0),
                                          n
                                      );
                                  })(e);
                        if (null == i) return await t();
                        ((g = i), (i.active += 1));
                        try {
                            return await t();
                        } finally {
                            ((i.active -= 1), (i.holdRequested = n() ?? i.holdRequested));
                            let t = !i.personActed && !i.released && i.holdRequested && document.activeElement === e;
                            0 !== i.active || t || S(i);
                        }
                    })(
                        s,
                        async () => {
                            let r = await (async function (e, t, n) {
                                let i,
                                    r = M(),
                                    a = (function (e) {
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
                                if (null == r || null == a) return null;
                                let s = await U(e, t);
                                if (null == s) return null;
                                if ("cancelled" === s)
                                    return w(
                                        {
                                            action: "cdp",
                                            ok: !1,
                                            code: "blocked",
                                            message: "stopped by the user",
                                            ms: 0,
                                        },
                                        "",
                                    );
                                let l = Date.now(),
                                    o = null != r.onInput;
                                o && (0, O.W8)(e, t);
                                let d = a.some(
                                        (e) =>
                                            null != e &&
                                            "object" == typeof e &&
                                            "string" == typeof e.method &&
                                            e.method.startsWith("Accessibility."),
                                    )
                                        ? (0, y.t)(t)
                                        : null,
                                    u = new Promise((e) => {
                                        i = setTimeout(() => e("timeout"), 1e4);
                                    });
                                try {
                                    let t = await Promise.race([r.runBatch(a), u]),
                                        n = Date.now() - l;
                                    if ("timeout" === t)
                                        return (
                                            G(e),
                                            w(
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
                                        return w(
                                            {
                                                action: "cdp",
                                                ok: !1,
                                                code: "blocked",
                                                message: "stopped by the user",
                                                ms: n,
                                            },
                                            t.build,
                                        );
                                    let i = [...s.earlierEvents.splice(0), ...t.events],
                                        o = {
                                            replies: t.replies,
                                            url: t.url,
                                            title: t.title,
                                            doc: t.doc,
                                            ...(i.length > 0 ? { events: i } : {}),
                                        };
                                    return w({ action: "cdp", ok: !0, value: o, ms: n }, t.build);
                                } catch (t) {
                                    return (
                                        G(e),
                                        {
                                            status: "failed",
                                            message: t instanceof Error ? t.message : "the preview debugger failed",
                                        }
                                    );
                                } finally {
                                    (clearTimeout(i), d?.(), o && (0, O.bq)(e));
                                }
                            })(e, s, n);
                            return null != r ? r : ((i = !0), await (0, R.J)(s, t, n));
                        },
                        () =>
                            i
                                ? !n.steps.some((e) => /"Input\.(dispatchKeyEvent|insertText)"/.test(JSON.stringify(e)))
                                : null,
                    );
                if ("completed" !== r.status) return r;
                let a = [...q.drain(e), ...l.drain()];
                if (0 === a.length) return r;
                return { ...r, response: { ...r.response, native: a } };
            } finally {
                l.end();
            }
        } finally {
            r();
        }
    },
    abortPreviewControl: function (e) {
        (G(e), N());
        let t = (0, C.UJ)(e);
        null != t &&
            (0, I.W)(
                t,
                "control-abort",
                {},
                { timeoutMs: 2e3, retryMs: 400, sourceMatch: "origin", label: "control abort" },
            ).catch(() => {});
    },
    beginPreviewOperation: function (e) {
        (q.begin(e),
            (function (e) {
                if (null == M() || D.has(e)) return;
                let t = { cancelled: !1 };
                (D.set(e, t),
                    (0, C.o$)(e, 6e3)
                        .then((n) => (null == n || t.cancelled ? null : U(e, n)))
                        .catch(() => {})
                        .finally(() => {
                            D.get(e) === t && D.delete(e);
                        }));
            })(e));
    },
    endPreviewOperation: function (e) {
        (q.end(e), G(e), N());
    },
    releasePreviewControl: function (e) {
        (0, _.GU)(e);
    },
    reloadAppFrames: function (e, t) {
        if (null == e) return;
        let n = t?.excludeLiveOverlay === !0,
            r = t?.refresh !== void 0 ? { refresh: t.refresh } : void 0;
        for (let t of l.A.getAllFrames())
            !(0, X.x1)(t) ||
                t.applicationId !== e ||
                t.data.proxyTicketRefreshing ||
                (n && t.surface.type === i.U.OVERLAY && !(0, f.UT)(t)) ||
                s.A.refreshProxyTicket(t.id, r);
    },
};
