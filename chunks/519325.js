n.d(t, { A: () => X });
var i = n(858899),
    r = n(264686),
    a = n(625180),
    s = n(91242),
    l = n(803224),
    o = n(531685),
    d = n(119622),
    u = n(381991);
n(884868);
var c = n(573083);
function _(e, t) {
    try {
        t();
    } catch (t) {
        console.error(`[conjure] preview native surfaces: ${e} failed`, t);
    }
}
var E = n(27184),
    f = n(251363),
    A = n(192888),
    h = n(621466);
let I = !1;
(document.addEventListener("compositionstart", () => (I = !0), !0),
    document.addEventListener("compositionend", () => (I = !1), !0));
let p = null;
function m(e) {
    if ((0, h.vq)(e, HTMLInputElement) || (0, h.vq)(e, HTMLTextAreaElement)) {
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
function g(e) {
    (e.stop(),
        p === e && (p = null),
        e.personActed ||
            (function e(t) {
                let n = document.activeElement;
                if (t.element.isConnected && n !== t.element && (n === t.iframe || n === document.body)) {
                    if (I)
                        return void document.addEventListener("compositionend", () => e(t), { capture: !0, once: !0 });
                    (t.element.focus({ preventScroll: !0 }), t.restoreSelection?.());
                }
            })(e));
}
function T() {
    null != p && ((p.released = !0), 0 === p.active && g(p));
}
var S = n(853555);
(n(323874), n(14289), n(35956));
var N = n(539197),
    C = n(873715),
    O = n(580342);
let R = null,
    y = null,
    L = new Map(),
    b = null,
    D = 0;
function v() {
    return window.DiscordNative?.frameDebugger ?? null;
}
async function P(e, t) {
    let n = v(),
        i = (function (e) {
            try {
                return new URL(e.src, window.location.href).origin;
            } catch {
                return null;
            }
        })(t);
    if (null == n || null == i || t.ownerDocument !== document) return null;
    if (R?.projectId === e && R.origin === i) return R;
    if (null != y) {
        let t = y,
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
            (b !== n &&
                ((b = n),
                n.onDetached((e) => {
                    R?.id === e && ((0, N.nI)(R.projectId), (R = null));
                }),
                n.onInput?.((e, t) => {
                    R?.id === e && (0, N.NL)(R.projectId, t);
                })),
            a())
        )
            return (n.detach().catch(() => {}), "cancelled");
        let s = { id: r, projectId: e, origin: i, earlierEvents: [] };
        return (
            (R = s),
            (s.earlierEvents = await (async function (e) {
                let t = await Promise.race([
                    (0, C.J)(e, `native-cdp-${Date.now()}-${++D}`, {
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
        (y = r));
    try {
        return await r.result;
    } finally {
        y === r && (y = null);
    }
}
function M(e, t) {
    return { status: "completed", response: { ok: e.ok, results: [e], ...("" === t ? {} : { build: t }) } };
}
function U(e) {
    let t = v(),
        n = L.get(e);
    (null != n && ((n.cancelled = !0), L.delete(e)),
        y?.projectId === e && (y.cancelled = !0),
        (0, N.nI)(e),
        null != t && R?.projectId === e && ((R = null), t.detach().catch(() => {})));
}
var w = n(965528),
    G = n(485845),
    x = n(179771),
    k = n(136722),
    F = n(803306);
let B = [x.F.BOT, x.F.APPLICATIONS_COMMANDS],
    V = new WeakMap();
function H(e) {
    return new Promise((t) => setTimeout(t, e));
}
function j(e, t) {
    return e.width === t.width && e.height === t.height;
}
function W(e, t, n) {
    let i = t.width - e.width,
        r = t.height - e.height;
    return i >= -2 && r >= -2 && i <= n && r <= n;
}
async function Y(e, t) {
    let n = t,
        i = V.get(n),
        r = null;
    for (let t = Date.now() + 1500; Date.now() < t; await H(50)) {
        var a, s;
        let t =
            (a = n = (0, S.UJ)(e) ?? n).isConnected && a.getClientRects().length > 0 && a.clientWidth > 0
                ? { width: a.clientWidth, height: a.clientHeight }
                : null;
        if (null == t) continue;
        let l = await ((s = n),
        (0, A.W)(s, "viewport", {}, { timeoutMs: 300 }).then(
            (e) => {
                let { width: t, height: n } = e;
                return { width: t, height: n };
            },
            () => null,
        ));
        if (null == l) {
            await H(150);
            break;
        }
        let o = l.width > 0 && l.height > 0,
            d = null != i && j(i.viewport, l),
            u = d && null != i && j(i.box, t),
            c = !d && null != r && j(r, l) && W(l, t, 32);
        if (u || (o && (W(l, t, 2) || c))) {
            V.set(n, { box: t, viewport: l });
            break;
        }
        r = l;
    }
    return n;
}
var K = n(652215),
    $ = n(165610);
let z = (function (e) {
    let t = new Map();
    function n(e) {
        let n = t.get(e);
        (null != n && (t.delete(e), _("closing the operation session", () => n.end())), (0, c.YN)(e));
    }
    return {
        begin: function (i) {
            (0, c.oJ)(i);
            let r = e(i);
            if (null == r) return;
            let a = t.get(i);
            if (null != a) {
                if (null != a.iframeId && a.iframeId === r.identity) return;
                (t.delete(i), _("replacing a stale operation session", () => a.end()));
            }
            (_("dismissing what was left standing", () => r.dismiss()),
                _("opening the operation session", () => {
                    let e = r.open(),
                        a = (0, c.W3)(() => {
                            (0, c.wK)(i) || n(i);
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
    let t = (0, S.UJ)(e);
    return null == t
        ? null
        : { identity: (0, w.B0)(t), dismiss: () => (0, w.op)(t), open: () => (0, w._q)(t, { beneathBatches: !0 }) };
});
(0, c.h2)((e) => {
    (U(e), T());
    let t = (0, S.UJ)(e);
    null != t &&
        (0, A.W)(
            t,
            "control-end",
            {},
            { timeoutMs: 2e3, retryMs: 400, sourceMatch: "origin", label: "control end" },
        ).catch(() => {});
});
let X = {
    openConjureAppInstallModal: async function (e) {
        let { onClose: t, ...i } = e,
            { openOAuth2Modal: r } = await Promise.resolve().then(n.bind(n, 610056)),
            a = (function (e) {
                let { applicationId: t, application: n, guildId: i } = e,
                    r = n?.integrationTypesConfig?.[G.b.GUILD_INSTALL]?.oauth2InstallParams ?? n?.installParams;
                return {
                    clientId: t,
                    guildId: i,
                    disableGuildSelect: !0,
                    integrationType: G.b.GUILD_INSTALL,
                    scopes: r?.scopes ?? B,
                    permissions: r?.permissions != null ? k.iu(r.permissions) : void 0,
                    callback: () => ((0, F.eO)(t, { withMutualGuilds: !0 }), !0),
                };
            })(i),
            s = !1;
        r({ ...a, callback: (e) => ((s = !0 !== e.canceled), a.callback?.(e)) }, () => t?.(s));
    },
    showToast: function (e) {
        (0, i.P0)(e);
    },
    isWindowFocused: function () {
        return o.A.isFocused();
    },
    areTurnNotificationsDisabled: function () {
        return l.A.getDesktopType() === K.nRU.NEVER;
    },
    presentTurnNotification: function (e) {
        let { projectId: t, title: i, body: a, route: s, sound: l, volume: o } = e;
        r.default.showNotification(
            n(608598),
            i,
            a,
            { notif_type: "CONJURE_ASSISTANT_FINISHED" },
            {
                sound: l,
                volume: o,
                fallbackDeepLink: null == s ? void 0 : (0, d.Id)(s),
                onClick: () => (0, u.A)(t, "deep_link"),
                isUserAvatar: !1,
            },
        );
    },
    relayPreviewCapture: async function (e, t, i) {
        let { probe: r, spec: a, build: s, onAccepted: l, resolveUploadUrl: o } = i;
        if (!0 === r) return { status: (0, S.rQ)(e) ? "accepted" : "unavailable" };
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
                n.e(294067),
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
                n.e(387530),
                n.e(119137),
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
        let d = (0, c.Wg)(e);
        try {
            let n = await (0, S.o$)(e, 6e3);
            if (null == n) return { status: "unavailable" };
            let i = null == l ? { uploadToken: void 0 } : await l();
            if (null == i) return { status: "unavailable" };
            let r = await Y(e, n),
                d = new AbortController(),
                c = { uploadStarted: !1 },
                _ = (0, E.WI)(r, {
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
            let A = await u(3e3);
            if (null != A) return A;
            c.uploadStarted || d.abort();
            let h = await (0, f.iU)(r, t, a, i.uploadToken);
            if ("accepted" === h.status || !c.uploadStarted) return h;
            return (await u(3e3)) ?? h;
        } finally {
            d();
        }
    },
    relayPreviewControl: async function (e, t, n, i) {
        if (!(0, S.rQ)(e)) return { status: "unavailable" };
        let r = (0, c.Wg)(e);
        try {
            let r = await (0, S.o$)(e, 6e3);
            if (null == r) return { status: "unavailable" };
            let a = await i?.();
            if (!1 === a) return { status: "unavailable" };
            let s = await Y(e, r),
                l = (0, w._q)(s);
            try {
                let i = !1,
                    r = await (async function (e, t) {
                        let n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => null;
                        null != p && p.iframe !== e && T();
                        let i =
                            p?.iframe === e
                                ? p
                                : (function (e) {
                                      let t = document.activeElement;
                                      if (!(0, h.vq)(t, HTMLElement) || t === e || t === document.body) return null;
                                      let n = {
                                          iframe: e,
                                          element: t,
                                          restoreSelection: m(t),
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
                                          (0, h.vq)(e.target, Node) &&
                                              n.element.contains(e.target) &&
                                              (n.restoreSelection = m(n.element) ?? n.restoreSelection);
                                      }
                                      function r() {
                                          ((n.personActed = !0), 0 === n.active && g(n));
                                      }
                                      return (
                                          document.addEventListener("blur", i, !0),
                                          document.addEventListener("pointerdown", r, !0),
                                          n
                                      );
                                  })(e);
                        if (null == i) return await t();
                        ((p = i), (i.active += 1));
                        try {
                            return await t();
                        } finally {
                            ((i.active -= 1), (i.holdRequested = n() ?? i.holdRequested));
                            let t = !i.personActed && !i.released && i.holdRequested && document.activeElement === e;
                            0 !== i.active || t || g(i);
                        }
                    })(
                        s,
                        async () => {
                            let r = await (async function (e, t, n) {
                                let i,
                                    r = v(),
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
                                let s = await P(e, t);
                                if (null == s) return null;
                                if ("cancelled" === s)
                                    return M(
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
                                o && (0, N.W8)(e, t);
                                let d = a.some(
                                        (e) =>
                                            null != e &&
                                            "object" == typeof e &&
                                            "string" == typeof e.method &&
                                            e.method.startsWith("Accessibility."),
                                    )
                                        ? (0, O.t)(t)
                                        : null,
                                    u = new Promise((e) => {
                                        i = setTimeout(() => e("timeout"), 1e4);
                                    });
                                try {
                                    let t = await Promise.race([r.runBatch(a), u]),
                                        n = Date.now() - l;
                                    if ("timeout" === t)
                                        return (
                                            U(e),
                                            M(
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
                                        return M(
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
                                    return M({ action: "cdp", ok: !0, value: o, ms: n }, t.build);
                                } catch (t) {
                                    return (
                                        U(e),
                                        {
                                            status: "failed",
                                            message: t instanceof Error ? t.message : "the preview debugger failed",
                                        }
                                    );
                                } finally {
                                    (clearTimeout(i), d?.(), o && (0, N.bq)(e));
                                }
                            })(e, s, n);
                            return null != r ? r : ((i = !0), await (0, C.J)(s, t, n));
                        },
                        () =>
                            i
                                ? !n.steps.some((e) => /"Input\.(dispatchKeyEvent|insertText)"/.test(JSON.stringify(e)))
                                : null,
                    );
                if ("completed" !== r.status) return r;
                let a = [...z.drain(e), ...l.drain()];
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
        (U(e), T());
        let t = (0, S.UJ)(e);
        null != t &&
            (0, A.W)(
                t,
                "control-abort",
                {},
                { timeoutMs: 2e3, retryMs: 400, sourceMatch: "origin", label: "control abort" },
            ).catch(() => {});
    },
    beginPreviewOperation: function (e) {
        (z.begin(e),
            (function (e) {
                if (null == v() || L.has(e)) return;
                let t = { cancelled: !1 };
                (L.set(e, t),
                    (0, S.o$)(e, 6e3)
                        .then((n) => (null == n || t.cancelled ? null : P(e, n)))
                        .catch(() => {})
                        .finally(() => {
                            L.get(e) === t && L.delete(e);
                        }));
            })(e));
    },
    endPreviewOperation: function (e) {
        (z.end(e), U(e), T());
    },
    releasePreviewControl: function (e) {
        (0, c.GU)(e);
    },
    reloadAppFrames: function (e, t) {
        if (null != e)
            for (let n of s.A.getAllFrames())
                (0, $.x1)(n) &&
                    n.applicationId === e &&
                    !n.data.proxyTicketRefreshing &&
                    a.A.refreshProxyTicket(n.id, t);
    },
};
