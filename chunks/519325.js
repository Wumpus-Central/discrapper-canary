n.d(t, { A: () => z });
var i = n(264686),
    r = n(625180),
    a = n(91242),
    s = n(803224),
    l = n(531685),
    o = n(119622),
    d = n(381991);
n(884868);
var c = n(573083);
function u(e, t) {
    try {
        t();
    } catch (t) {
        console.error(`[conjure] preview native surfaces: ${e} failed`, t);
    }
}
var _ = n(27184),
    E = n(251363),
    f = n(192888),
    A = n(621466);
let h = !1;
(document.addEventListener("compositionstart", () => (h = !0), !0),
    document.addEventListener("compositionend", () => (h = !1), !0));
let I = null;
function p(e) {
    if ((0, A.vq)(e, HTMLInputElement) || (0, A.vq)(e, HTMLTextAreaElement)) {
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
function m(e) {
    (e.stop(),
        I === e && (I = null),
        e.personActed ||
            (function e(t) {
                let n = document.activeElement;
                if (t.element.isConnected && n !== t.element && (n === t.iframe || n === document.body)) {
                    if (h)
                        return void document.addEventListener("compositionend", () => e(t), { capture: !0, once: !0 });
                    (t.element.focus({ preventScroll: !0 }), t.restoreSelection?.());
                }
            })(e));
}
function g() {
    null != I && ((I.released = !0), 0 === I.active && m(I));
}
var T = n(853555);
(n(323874), n(14289), n(35956));
var S = n(539197),
    N = n(873715),
    C = n(580342);
let O = null,
    R = null,
    y = new Map(),
    L = null,
    b = 0;
function D() {
    return window.DiscordNative?.frameDebugger ?? null;
}
async function v(e, t) {
    let n = D(),
        i = (function (e) {
            try {
                return new URL(e.src, window.location.href).origin;
            } catch {
                return null;
            }
        })(t);
    if (null == n || null == i || t.ownerDocument !== document) return null;
    if (O?.projectId === e && O.origin === i) return O;
    if (null != R) {
        let t = R,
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
            (L !== n &&
                ((L = n),
                n.onDetached((e) => {
                    O?.id === e && ((0, S.nI)(O.projectId), (O = null));
                }),
                n.onInput?.((e, t) => {
                    O?.id === e && (0, S.NL)(O.projectId, t);
                })),
            a())
        )
            return (n.detach().catch(() => {}), "cancelled");
        let s = { id: r, projectId: e, origin: i, earlierEvents: [] };
        return (
            (O = s),
            (s.earlierEvents = await (async function (e) {
                let t = await Promise.race([
                    (0, N.J)(e, `native-cdp-${Date.now()}-${++b}`, {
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
        (R = r));
    try {
        return await r.result;
    } finally {
        R === r && (R = null);
    }
}
function P(e, t) {
    return { status: "completed", response: { ok: e.ok, results: [e], ...("" === t ? {} : { build: t }) } };
}
function M(e) {
    let t = D(),
        n = y.get(e);
    (null != n && ((n.cancelled = !0), y.delete(e)),
        R?.projectId === e && (R.cancelled = !0),
        (0, S.nI)(e),
        null != t && O?.projectId === e && ((O = null), t.detach().catch(() => {})));
}
var U = n(965528),
    w = n(485845),
    G = n(179771),
    x = n(136722),
    k = n(803306);
let F = [G.F.BOT, G.F.APPLICATIONS_COMMANDS],
    B = new WeakMap();
function V(e) {
    return new Promise((t) => setTimeout(t, e));
}
function H(e, t) {
    return e.width === t.width && e.height === t.height;
}
function j(e, t, n) {
    let i = t.width - e.width,
        r = t.height - e.height;
    return i >= -2 && r >= -2 && i <= n && r <= n;
}
async function W(e, t) {
    let n = t,
        i = B.get(n),
        r = null;
    for (let t = Date.now() + 1500; Date.now() < t; await V(50)) {
        var a, s;
        let t =
            (a = n = (0, T.UJ)(e) ?? n).isConnected && a.getClientRects().length > 0 && a.clientWidth > 0
                ? { width: a.clientWidth, height: a.clientHeight }
                : null;
        if (null == t) continue;
        let l = await ((s = n),
        (0, f.W)(s, "viewport", {}, { timeoutMs: 300 }).then(
            (e) => {
                let { width: t, height: n } = e;
                return { width: t, height: n };
            },
            () => null,
        ));
        if (null == l) {
            await V(150);
            break;
        }
        let o = l.width > 0 && l.height > 0,
            d = null != i && H(i.viewport, l),
            c = d && null != i && H(i.box, t),
            u = !d && null != r && H(r, l) && j(l, t, 32);
        if (c || (o && (j(l, t, 2) || u))) {
            B.set(n, { box: t, viewport: l });
            break;
        }
        r = l;
    }
    return n;
}
var Y = n(652215),
    K = n(165610);
let $ = (function (e) {
    let t = new Map();
    function n(e) {
        let n = t.get(e);
        (null != n && (t.delete(e), u("closing the operation session", () => n.end())), (0, c.YN)(e));
    }
    return {
        begin: function (i) {
            (0, c.oJ)(i);
            let r = e(i);
            if (null == r) return;
            let a = t.get(i);
            if (null != a) {
                if (null != a.iframeId && a.iframeId === r.identity) return;
                (t.delete(i), u("replacing a stale operation session", () => a.end()));
            }
            (u("dismissing what was left standing", () => r.dismiss()),
                u("opening the operation session", () => {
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
    let t = (0, T.UJ)(e);
    return null == t
        ? null
        : { identity: (0, U.B0)(t), dismiss: () => (0, U.op)(t), open: () => (0, U._q)(t, { beneathBatches: !0 }) };
});
(0, c.h2)((e) => {
    (M(e), g());
    let t = (0, T.UJ)(e);
    null != t &&
        (0, f.W)(
            t,
            "control-end",
            {},
            { timeoutMs: 2e3, retryMs: 400, sourceMatch: "origin", label: "control end" },
        ).catch(() => {});
});
let z = {
    openConjureAppInstallModal: async function (e) {
        let { onClose: t, ...i } = e,
            { openOAuth2Modal: r } = await Promise.resolve().then(n.bind(n, 610056)),
            a = (function (e) {
                let { applicationId: t, application: n, guildId: i } = e,
                    r = n?.integrationTypesConfig?.[w.b.GUILD_INSTALL]?.oauth2InstallParams ?? n?.installParams;
                return {
                    clientId: t,
                    guildId: i,
                    disableGuildSelect: !0,
                    integrationType: w.b.GUILD_INSTALL,
                    scopes: r?.scopes ?? F,
                    permissions: r?.permissions != null ? x.iu(r.permissions) : void 0,
                    callback: () => ((0, k.eO)(t, { withMutualGuilds: !0 }), !0),
                };
            })(i),
            s = !1;
        r({ ...a, callback: (e) => ((s = !0 !== e.canceled), a.callback?.(e)) }, () => t?.(s));
    },
    isWindowFocused: function () {
        return l.A.isFocused();
    },
    areTurnNotificationsDisabled: function () {
        return s.A.getDesktopType() === Y.nRU.NEVER;
    },
    presentTurnNotification: function (e) {
        let { projectId: t, title: r, body: a, route: s, sound: l, volume: c } = e;
        i.default.showNotification(
            n(608598),
            r,
            a,
            { notif_type: "CONJURE_ASSISTANT_FINISHED" },
            {
                sound: l,
                volume: c,
                fallbackDeepLink: null == s ? void 0 : (0, o.Id)(s),
                onClick: () => (0, d.A)(t, "deep_link"),
                isUserAvatar: !1,
            },
        );
    },
    relayPreviewCapture: async function (e, t, i) {
        let { probe: r, spec: a, build: s, onAccepted: l, resolveUploadUrl: o } = i;
        if (!0 === r) return { status: (0, T.rQ)(e) ? "accepted" : "unavailable" };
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
                n.e(929792),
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
                n.e(851359),
                n.e(993103),
                n.e(984105),
                n.e(468783),
                n.e(908081),
                n.e(829260),
                n.e(555732),
                n.e(996077),
                n.e(469709),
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
            let n = await (0, T.o$)(e, 6e3);
            if (null == n) return { status: "unavailable" };
            let i = null == l ? { uploadToken: void 0 } : await l();
            if (null == i) return { status: "unavailable" };
            let r = await W(e, n),
                d = new AbortController(),
                c = { uploadStarted: !1 },
                f = (0, _.WI)(r, {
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
                        f,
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
            let h = await (0, E.iU)(r, t, a, i.uploadToken);
            if ("accepted" === h.status || !c.uploadStarted) return h;
            return (await u(3e3)) ?? h;
        } finally {
            d();
        }
    },
    relayPreviewControl: async function (e, t, n, i) {
        if (!(0, T.rQ)(e)) return { status: "unavailable" };
        let r = (0, c.Wg)(e);
        try {
            let r = await (0, T.o$)(e, 6e3);
            if (null == r) return { status: "unavailable" };
            let a = await i?.();
            if (!1 === a) return { status: "unavailable" };
            let s = await W(e, r),
                l = (0, U._q)(s);
            try {
                let i = !1,
                    r = await (async function (e, t) {
                        let n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => null;
                        null != I && I.iframe !== e && g();
                        let i =
                            I?.iframe === e
                                ? I
                                : (function (e) {
                                      let t = document.activeElement;
                                      if (!(0, A.vq)(t, HTMLElement) || t === e || t === document.body) return null;
                                      let n = {
                                          iframe: e,
                                          element: t,
                                          restoreSelection: p(t),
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
                                          (0, A.vq)(e.target, Node) &&
                                              n.element.contains(e.target) &&
                                              (n.restoreSelection = p(n.element) ?? n.restoreSelection);
                                      }
                                      function r() {
                                          ((n.personActed = !0), 0 === n.active && m(n));
                                      }
                                      return (
                                          document.addEventListener("blur", i, !0),
                                          document.addEventListener("pointerdown", r, !0),
                                          n
                                      );
                                  })(e);
                        if (null == i) return await t();
                        ((I = i), (i.active += 1));
                        try {
                            return await t();
                        } finally {
                            ((i.active -= 1), (i.holdRequested = n() ?? i.holdRequested));
                            let t = !i.personActed && !i.released && i.holdRequested && document.activeElement === e;
                            0 !== i.active || t || m(i);
                        }
                    })(
                        s,
                        async () => {
                            let r = await (async function (e, t, n) {
                                let i,
                                    r = D(),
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
                                let s = await v(e, t);
                                if (null == s) return null;
                                if ("cancelled" === s)
                                    return P(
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
                                o && (0, S.W8)(e, t);
                                let d = a.some(
                                        (e) =>
                                            null != e &&
                                            "object" == typeof e &&
                                            "string" == typeof e.method &&
                                            e.method.startsWith("Accessibility."),
                                    )
                                        ? (0, C.t)(t)
                                        : null,
                                    c = new Promise((e) => {
                                        i = setTimeout(() => e("timeout"), 1e4);
                                    });
                                try {
                                    let t = await Promise.race([r.runBatch(a), c]),
                                        n = Date.now() - l;
                                    if ("timeout" === t)
                                        return (
                                            M(e),
                                            P(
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
                                        return P(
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
                                    return P({ action: "cdp", ok: !0, value: o, ms: n }, t.build);
                                } catch (t) {
                                    return (
                                        M(e),
                                        {
                                            status: "failed",
                                            message: t instanceof Error ? t.message : "the preview debugger failed",
                                        }
                                    );
                                } finally {
                                    (clearTimeout(i), d?.(), o && (0, S.bq)(e));
                                }
                            })(e, s, n);
                            return null != r ? r : ((i = !0), await (0, N.J)(s, t, n));
                        },
                        () =>
                            i
                                ? !n.steps.some((e) => /"Input\.(dispatchKeyEvent|insertText)"/.test(JSON.stringify(e)))
                                : null,
                    );
                if ("completed" !== r.status) return r;
                let a = [...$.drain(e), ...l.drain()];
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
        (M(e), g());
        let t = (0, T.UJ)(e);
        null != t &&
            (0, f.W)(
                t,
                "control-abort",
                {},
                { timeoutMs: 2e3, retryMs: 400, sourceMatch: "origin", label: "control abort" },
            ).catch(() => {});
    },
    beginPreviewOperation: function (e) {
        ($.begin(e),
            (function (e) {
                if (null == D() || y.has(e)) return;
                let t = { cancelled: !1 };
                (y.set(e, t),
                    (0, T.o$)(e, 6e3)
                        .then((n) => (null == n || t.cancelled ? null : v(e, n)))
                        .catch(() => {})
                        .finally(() => {
                            y.get(e) === t && y.delete(e);
                        }));
            })(e));
    },
    endPreviewOperation: function (e) {
        ($.end(e), M(e), g());
    },
    releasePreviewControl: function (e) {
        (0, c.GU)(e);
    },
    reloadAppFrames: function (e, t) {
        if (null != e)
            for (let n of a.A.getAllFrames())
                (0, K.x1)(n) &&
                    n.applicationId === e &&
                    !n.data.proxyTicketRefreshing &&
                    r.A.refreshProxyTicket(n.id, t);
    },
};
