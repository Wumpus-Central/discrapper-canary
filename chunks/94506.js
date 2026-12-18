n.d(t, { default: () => eP });
var l = n(477900),
    i = n(582128),
    r = n(234103),
    a = n(404938),
    u = n(323384),
    s = n(834730),
    o = n(858899),
    d = n(331322),
    c = n(452027),
    g = n(103557),
    f = n(866665),
    p = n(559106),
    m = n(885574),
    y = n(143129),
    h = n(95477),
    v = n(890497),
    A = n(976860),
    j = n(812081),
    x = n(855986),
    b = n(233470),
    w = n(260498),
    S = n(899434),
    I = n(751841),
    C = n(951178),
    P = n(845079),
    k = n(231483),
    _ = n(532076);
function T(e) {
    let { permissions: t, "aria-labelledby": n } = e;
    return (0, l.jsx)("ul", {
        className: _.p,
        "aria-labelledby": n,
        children: t.map((e) =>
            (0, l.jsxs)(
                "li",
                {
                    className: _.n,
                    children: [
                        (0, l.jsx)(k.ShieldIcon, { size: "xs", color: "currentColor", "aria-hidden": !0 }),
                        (0, l.jsx)(s.E, { variant: "body-sm/medium", color: "text-strong", children: e }),
                    ],
                },
                e,
            ),
        ),
    });
}
var E = n(947275),
    L = n(736393),
    N = n(782545),
    G = n(661106),
    U = n(817784),
    M = n(146587);
let z = /[\uD800-\uDBFF]$/;
function O(e) {
    return M.intl.formatToPlainString(U.default.F6fHag, { projectName: e });
}
var W = n(596556);
function R(e, t, n) {
    let l = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "";
    return n && "" === l.trim() && !(0, G.Zz)(e, t);
}
n(321073);
var D = n(945810),
    F = n(71393),
    H = n(576705),
    Z = n(711014),
    q = n(246338);
let V = "library";
var B = n(51906),
    J = n(775602),
    X = n(382483),
    Q = n(46653),
    Y = n(487159),
    $ = n(894443),
    K = n(383134),
    ee = n(73153),
    et = n(426035),
    en = n(238490),
    el = n(664619),
    ei = n(814662),
    er = n(962998),
    ea = n(868193),
    eu = n(738604),
    es = n(485845),
    eo = n(587895);
function ed(e) {
    let t = w.Ay.getProject(e);
    return null == t || (0, C.O8)(t) || null == t.guild_id ? null : t.application_id;
}
function ec(e) {
    let t = ed(e);
    if (null == t) return w.Ay.getIntegrationStatus(e)?.approvable_bot_permissions ?? null;
    let n = eo.A.isHydrated(t) ? eo.A.getApplication(t) : null;
    if (null == n) return null;
    let l = n.integrationTypesConfig?.[es.b.GUILD_INSTALL]?.oauth2InstallParams ?? n.installParams,
        i = l?.permissions;
    return null != i && /^\d+$/.test(i) ? i : "0";
}
var eg = n(652215);
function ef(e) {
    let t = w.Ay.getIntegrationStatus(e);
    return (0, en.Qg)({
        installScope: w.Ay.getProject(e)?.install_scope ?? null,
        previewReady: t?.preview_ready === !0,
        integrationInstalled: t?.integration_installed ?? null,
        botPermissionsChanged: t?.bot_permissions_changed === !0,
    });
}
async function ep(e, t) {
    try {
        await (0, b.U1)(e);
        let n = (0, ei.Zu)(w.Ay.getIntegrationStatus(e)),
            l = ec(t),
            i = null == n || null == l ? null : (0, ei.JV)(n, l);
        return (null != i && (await (0, b.rj)(e, i)), !0);
    } catch {
        return !1;
    }
}
function em(e, t) {
    let n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
        l = w.Ay.getProject(e),
        i = null != t ? F.A.getGuild(t) : null;
    return (function (e) {
        let { project: t, guildId: n, appChannelId: l, canManageGuild: i = !1, canOpenOverlay: r = !1 } = e;
        if (null != n && null != l) return { type: "app_channel", guildId: n, channelId: l };
        let a = t?.supported_surfaces ?? [];
        return null != t && a.includes(C.q7.PROFILE_WIDGET)
            ? { type: "profile_widget", ...(null != n ? { guildId: n } : {}), applicationId: t.application_id }
            : null != t && a.includes(C.q7.BOT)
              ? { type: "bot_dm", botUserId: (0, et.Du)(t) }
              : null != n && a.includes(C.q7.AUTOMOD) && i
                ? { type: "automod", guildId: n }
                : r && null != t && a.includes(C.q7.OVERLAY)
                  ? { type: "overlay" }
                  : null;
    })({
        project: l,
        guildId: t,
        appChannelId: n,
        canManageGuild: null != i && H.A.can(eg.xBc.MANAGE_GUILD, i),
        canOpenOverlay: (0, S.de)(),
    });
}
function ey(e, t) {
    return "customize" === e
        ? M.intl.string(U.default.nPHAZU)
        : null != t
          ? M.intl.formatToPlainString(U.default["4PdfX/"], { server: t })
          : M.intl.string(U.default.JdEug0);
}
function eh(e, t, n) {
    let l;
    return (
        (l =
            "customize" === e
                ? M.intl.string(U.default.f18FQe)
                : null != t
                  ? M.intl.formatToPlainString(U.default.kixDyu, { server: t })
                  : M.intl.string(n ? U.default.FUZyEf : U.default["9oa9Om"])),
        [M.intl.string(U.default.hnnqud), M.intl.string(U.default.b4zSWD), l]
    );
}
var ev = n(627363),
    eA = n(625180),
    ej = n(457827),
    ex = n(373677),
    eb = n(754027),
    ew = n(165610);
function eS(e) {
    let t = e.preview_application_id;
    if (null == t) return () => void 0;
    let n = (0, ex.PH)(null, (0, ex.hR)(e.preview_supported_surfaces)),
        l = (0, ex.hH)(null, n, e.remix_preview?.preview_app_channels ?? []),
        i = (0, eb.Op)((0, eb.jS)(e), n, l);
    return (
        eA.A.launchFrame({
            applicationId: t,
            surface: i,
            launch: null == l ? void 0 : { customId: l },
            showErrorModal: !1,
        }).catch(() => void 0),
        () => (0, ej.r)((0, ew.VA)(t, i))
    );
}
var eI = n(561580);
function eC(e, t) {
    (0, A.pX)(null != t ? (0, I.Oj)(t, e) : (0, I.hU)(e), { state: { conjureEntryPoint: "remix" } });
}
function eP(e) {
    let { project: t, currentGuildId: n, shareTicket: A, transitionState: I, onClose: C } = e,
        k = "guild" === t.install_scope,
        {
            guilds: _,
            destination: et,
            destinationGuild: en,
            changesType: es,
            setDestination: eg,
        } = (function (e, t, n) {
            let [l, r] = i.useState(null),
                a = (0, x.yK)(
                    [Z.Ay, F.A, H.A, D.Bt],
                    () => {
                        let e = [];
                        for (let t of Z.Ay.getFlattenedGuildIds()) {
                            let l = F.A.getGuild(t);
                            null != l && (0, q.sM)(l, n) && e.push(l);
                        }
                        return e;
                    },
                    [n],
                ),
                u = null != l ? a.find((e) => e.id === l) : void 0,
                s = "guild" === e.install_scope ? (a.find((e) => e.id === t) ?? a[0] ?? null) : null,
                o = l === V ? null : (u ?? s),
                d = o?.id ?? null;
            return {
                guilds: a,
                destination: d ?? V,
                destinationGuild: o,
                changesType: (0, G.Zz)(e, d),
                setDestination: r,
            };
        })(t, n, "ConjureRemixModal"),
        eA = en?.id ?? null,
        [ej, ex] = i.useState(""),
        [eb, ew] = i.useState(!0),
        [eP, ek] = i.useState(() => {
            var e;
            let n;
            return (
                (e = t.name),
                (n = Math.max(0, 128 - O("").length)),
                e.length <= n ? O(e) : O(e.slice(0, n).replace(z, "").trimEnd())
            );
        }),
        [e_, eT] = i.useState(!1),
        { permissions: eE, loading: eL } = (function (e) {
            let t = (0, x.bG)([w.Ay], () => ed(e), [e]),
                [n, l] = i.useState(null);
            i.useEffect(() => {
                if (null == t) return;
                let e = !0;
                return (
                    !(async function (t) {
                        try {
                            await ev.Ay.fetchApplications([t], !1);
                        } catch {
                            e && l(t);
                        }
                    })(t),
                    () => {
                        e = !1;
                    }
                );
            }, [t]);
            let r = (0, x.bG)(
                    [eo.A],
                    () => null != t && t !== n && !eo.A.isHydrated(t) && !eo.A.didFetchingApplicationFail(t),
                    [t, n],
                ),
                a = (0, x.bG)(
                    [w.Ay],
                    () => null == t && null != w.Ay.getProject(e) && null == w.Ay.getIntegrationStatus(e),
                    [e, t],
                ),
                [u, s] = i.useState(null);
            i.useEffect(() => {
                if (!a) return;
                let t = !0;
                return (
                    !(async function () {
                        try {
                            await (0, b.U1)(e);
                        } catch {
                            t && s(e);
                        }
                    })(),
                    () => {
                        t = !1;
                    }
                );
            }, [e, a]);
            let o = (0, x.bG)([w.Ay, eo.A], () => ec(e), [e]);
            return {
                permissions: i.useMemo(() => (null == o ? [] : (0, ei.PR)(o)), [o]),
                loading: r || (a && u !== e),
            };
        })(t.id),
        [eN, eG] = i.useState("details"),
        [eU, eM] = i.useState(null),
        ez = i.useRef(null),
        eO = i.useMemo(() => (0, G.yG)(t, eS, A), [t, A]);
    i.useEffect(() => () => eO.dismiss(), [eO]);
    let eW = (function (e) {
            let { remix: t, onComplete: n, handoffDelayMs: l } = e,
                [r, a] = i.useState({ kind: "form" }),
                u = i.useRef(!0),
                s = i.useRef(!1),
                o = i.useRef(n);
            return (
                i.useEffect(() => {
                    o.current = n;
                }, [n]),
                i.useEffect(
                    () => (
                        (u.current = !0),
                        () => {
                            u.current = !1;
                        }
                    ),
                    [],
                ),
                {
                    phase: r,
                    start: i.useCallback(
                        async (e) => {
                            let { source: n, serverId: i, name: r, changes: d, autoUpdates: c } = e;
                            if (s.current) return null;
                            s.current = !0;
                            let g = Q.default.getId();
                            function f() {
                                return Q.default.getId() === g;
                            }
                            try {
                                let e = r.trim(),
                                    s = R(n, i, c, d),
                                    h = s ? "copy" : "customize",
                                    v = "copy" === h && null == i && (0, K.k)(n),
                                    A = null != i ? (F.A.getGuild(i)?.name ?? null) : null,
                                    j = M.intl.formatToPlainString(U.default.lDV3VN, { projectName: e });
                                function p(e) {
                                    u.current && a(e);
                                }
                                function m(e, t, n) {
                                    p({
                                        kind: "running",
                                        title: j,
                                        subtitle: ey(h, t),
                                        steps: (0, Y.h)(eh(h, t, v), e, n),
                                    });
                                }
                                async function y(t, n, i, r) {
                                    if ((m(3, i), !u.current || !f())) return;
                                    let a = l ?? 260 * !J.Ay.useReducedMotion;
                                    (await (a <= 0
                                        ? Promise.resolve()
                                        : new Promise((e) => {
                                              setTimeout(e, a);
                                          })),
                                        u.current &&
                                            f() &&
                                            o.current({ projectId: t, name: e, guildId: n, destination: r }));
                                }
                                m(0, A);
                                let x = await t.confirm(i, s ? { name: e, copy: !0 } : { name: e });
                                if (!f()) return x;
                                if (null == x) return (p({ kind: "form" }), null);
                                if (!x.ok) return (p({ kind: "form" }), x);
                                let { projectId: S, guildId: I } = x,
                                    C = null != I ? (F.A.getGuild(I)?.name ?? null) : null;
                                (!(function (e, t, n) {
                                    let l = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "",
                                        i = l.trim();
                                    (0, G.Zz)(e, n)
                                        ? (0, E.KA)(t, (0, E.Is)(null != n ? "added" : "removed", i))
                                        : "" !== i && (0, W.dv)(t, i);
                                })(n, S, i, d),
                                    s || null == I || ep(S, n.id),
                                    m(1, C));
                                let P = await (function (e, t) {
                                    function n() {
                                        let t = $.A.getFailure(e);
                                        return null != t
                                            ? { ok: !1, reason: t }
                                            : $.A.isSetupCompleted(e) ||
                                                (!($.A.isStarting(e) || null != $.A.getSetupStartedAt(e)) &&
                                                    w.Ay.getIntegrationStatus(e)?.preview_ready === !0)
                                              ? { ok: !0 }
                                              : null;
                                    }
                                    let l = n();
                                    if (null != l) return Promise.resolve(l);
                                    let i = $.A.getSetupStage(e);
                                    return (
                                        null != i && t(i),
                                        new Promise((l) => {
                                            let r = i,
                                                a = null != $.A.getSetupStartedAt(e),
                                                u = (e) => {
                                                    (clearTimeout(s),
                                                        $.A.removeChangeListener(o),
                                                        w.Ay.removeChangeListener(o),
                                                        l(e));
                                                },
                                                s = setTimeout(() => u({ ok: !0 }), a ? 45e3 : 3e4),
                                                o = () => {
                                                    a ||
                                                        null == $.A.getSetupStartedAt(e) ||
                                                        ((a = !0),
                                                        clearTimeout(s),
                                                        (s = setTimeout(() => u({ ok: !0 }), 45e3)));
                                                    let l = $.A.getSetupStage(e);
                                                    null != l && l !== r && ((r = l), t(l));
                                                    let i = n();
                                                    null != i && u(i);
                                                };
                                            ($.A.addChangeListener(o), w.Ay.addChangeListener(o));
                                        })
                                    );
                                })(S, (e) => {
                                    "preparing" === e && m(1, C, M.intl.string(U.default.rwUuys));
                                });
                                if (!f()) return x;
                                if (!P.ok)
                                    return (
                                        p({
                                            kind: "failed",
                                            projectId: S,
                                            guildId: I,
                                            title: j,
                                            subtitle: ey(h, C),
                                            steps: (0, Y.h)(eh(h, C, v), 1, void 0, 1),
                                            error: M.intl.formatToPlainString(U.default.Up6Ssw, { reason: P.reason }),
                                        }),
                                        x
                                    );
                                if ("customize" === h) return (await y(S, I, C, null), x);
                                if ((m(2, C), null != I)) {
                                    let e = await (async function (e, t, n, l) {
                                        let i,
                                            r = Q.default.getId();
                                        function a() {
                                            return Q.default.getId() === r;
                                        }
                                        if (w.Ay.getIntegrationStatus(e)?.preview_ready !== !0) {
                                            var u;
                                            l?.onPreviewWaiting?.(!0);
                                            let t = await ((u = l?.signal),
                                            w.Ay.getIntegrationStatus(e)?.preview_ready === !0
                                                ? Promise.resolve(!0)
                                                : u?.aborted === !0
                                                  ? Promise.resolve(!1)
                                                  : new Promise((t) => {
                                                        let n = (e) => {
                                                                (clearTimeout(r),
                                                                    w.Ay.removeChangeListener(l),
                                                                    u?.removeEventListener("abort", i),
                                                                    t(e));
                                                            },
                                                            l = () => {
                                                                w.Ay.getIntegrationStatus(e)?.preview_ready === !0 &&
                                                                    n(!0);
                                                            },
                                                            i = () => n(!1),
                                                            r = setTimeout(
                                                                () =>
                                                                    n(
                                                                        w.Ay.getIntegrationStatus(e)?.preview_ready ===
                                                                            !0,
                                                                    ),
                                                                45e3,
                                                            );
                                                        (w.Ay.addChangeListener(l),
                                                            u?.addEventListener("abort", i, { once: !0 }),
                                                            (async () => {
                                                                try {
                                                                    await (0, b.U1)(e);
                                                                } catch {}
                                                                l();
                                                            })());
                                                    }));
                                            if ((l?.onPreviewWaiting?.(!1), !t || !a())) return null;
                                        }
                                        if (
                                            !(await ep(e, n)) ||
                                            !a() ||
                                            null != (0, ei.Zu)(w.Ay.getIntegrationStatus(e))
                                        )
                                            return null;
                                        if (!(0, ei.Qq)(w.Ay.getIntegrationStatus(e)) && ef(e)) {
                                            l?.onConsentWaiting?.(!0);
                                            try {
                                                if ((await (0, eu.vL)(e, t)) !== "approved") return null;
                                            } catch {
                                                return null;
                                            } finally {
                                                l?.onConsentWaiting?.(!1);
                                            }
                                            if (!a() || ef(e)) return null;
                                        }
                                        try {
                                            let t = await (0, er.TV)(e);
                                            i = !0 === t.ok ? null : (0, ea.A)(t);
                                        } catch (e) {
                                            i = e instanceof Error ? e.message : M.intl.string(U.default.gMWZeG);
                                        }
                                        if (!a()) return null;
                                        if (null != i)
                                            return (
                                                ee.h.dispatch({
                                                    type: "CONJURE_PROJECT_PUBLISH_FAILED",
                                                    projectId: e,
                                                    message: i,
                                                }),
                                                null
                                            );
                                        try {
                                            await (0, el.tZ)(e, { isPreview: !1 });
                                        } catch {}
                                        return { appChannelId: await (0, eu.T3)(e, t) };
                                    })(S, I, n.id, {
                                        onPreviewWaiting: (e) =>
                                            m(e ? 1 : 2, C, e ? M.intl.string(U.default.rwUuys) : void 0),
                                        onConsentWaiting: (e) => m(2, C, e ? M.intl.string(U.default.JZWWkt) : void 0),
                                    });
                                    if (!f()) return x;
                                    let t = null != e ? em(S, I, e.appChannelId) : null;
                                    return (await y(S, I, C, t), x);
                                }
                                if (
                                    (await (async function (e, t, n) {
                                        function l() {
                                            return Q.default.getId() === n;
                                        }
                                        try {
                                            await (0, b.U1)(e);
                                        } catch {}
                                        if (!l()) return;
                                        let i = (0, K.k)(t);
                                        if (!(i || (t.supported_surfaces?.length ?? 0) > 0)) return;
                                        let r = await (function (e, t) {
                                            function n() {
                                                let n = w.Ay.getProject(e);
                                                return null == n
                                                    ? null
                                                    : !t || (n.supported_surfaces?.length ?? 0) > 0
                                                      ? n
                                                      : null;
                                            }
                                            let l = n();
                                            return null != l
                                                ? Promise.resolve(l)
                                                : new Promise((t) => {
                                                      let l = (e) => {
                                                              (clearTimeout(r),
                                                                  w.Ay.removeChangeListener(i),
                                                                  $.A.removeChangeListener(i),
                                                                  t(e));
                                                          },
                                                          i = () => {
                                                              if (null != $.A.getFailure(e)) return void l(null);
                                                              let t = n();
                                                              null != t && l(t);
                                                          },
                                                          r = setTimeout(() => l(w.Ay.getProject(e) ?? null), 15e3);
                                                      (w.Ay.addChangeListener(i), $.A.addChangeListener(i));
                                                  });
                                        })(e, !0);
                                        l() &&
                                            i &&
                                            null != r &&
                                            (0, K.k)(r) &&
                                            (await (0, B.yO)((0, X.un)(r.application_id, { force: !0 })),
                                            l() && (0, K.D)(r.application_id, !0));
                                    })(S, n, g),
                                    !f())
                                )
                                    return x;
                                let k = em(S, null);
                                return (await y(S, null, null, k), x);
                            } finally {
                                s.current = !1;
                            }
                        },
                        [t, l],
                    ),
                }
            );
        })({
            remix: eO,
            onComplete: i.useCallback(
                (e) => {
                    let n = (0, j.Vd)(ez.current),
                        l = w.Ay.getProject(e.projectId) ?? t;
                    (C(),
                        (0, j.HW)({
                            project: l,
                            label: e.name,
                            target: (0, j.TW)(e.guildId),
                            sourceRect: n,
                            onLanded: () => {
                                null != e.destination
                                    ? (0, S.D5)(e.destination, { transitionToGuildFirst: !0 })
                                    : eC(e.projectId, e.guildId);
                            },
                        }));
                },
                [C, t],
            ),
        }),
        { phase: eR } = eW,
        eD = i.useMemo(
            () => (0, N.A)({ value: V, label: M.intl.string(U.default["0Vceid"]), leading: u.AppsIcon }, _),
            [_],
        ),
        eF = es
            ? M.intl.format(k ? U.default["e4/NHU"] : U.default.Olyu9M, {
                  projectName: t.name,
                  warningHook: (e, t) =>
                      (0, l.jsx)(
                          s.E,
                          { tag: "span", variant: "body-xs/normal", color: "text-feedback-warning", children: e },
                          t,
                      ),
              })
            : void 0,
        eH = "" !== ej.trim() || es,
        eZ = R(t, eA, eb, ej),
        eq = "running" === eR.kind,
        eV =
            0 ===
                (i.useEffect(() => {
                    (0, b.b8)();
                }, []),
                (0, x.bG)([w.Ay], () => {
                    let e = w.Ay.getMaxProjects();
                    return null != e && w.Ay.hasFetchedOwnedProjects()
                        ? Math.max(0, e - w.Ay.getOwnedProjects().length)
                        : null;
                })) &&
            !eq &&
            !e_,
        eB = (0, G.$c)(eP) && !eV,
        eJ = i.useMemo(() => (0, E.IS)(), []),
        eX = i.useCallback(async () => {
            if (!eB) return;
            let e = await eW.start({ source: t, serverId: eA, name: eP, changes: ej, autoUpdates: eb });
            e?.ok === !1 && (eT(e.kept), (0, o.P0)({ text: e.message, variant: "critical" }));
        }, [eB, eW, t, eA, eP, ej, eb]);
    if ("running" === eR.kind)
        return (0, l.jsx)(r.d, {
            transitionState: I,
            onClose: C,
            dismissable: !1,
            size: "sm",
            paddingSize: "sm",
            "aria-label": eR.title,
            children: (0, l.jsx)(L.A, {
                project: t,
                title: eR.title,
                subtitle: eR.subtitle,
                steps: eR.steps,
                cardRef: ez,
            }),
        });
    if ("failed" === eR.kind)
        return (0, l.jsx)(r.d, {
            transitionState: I,
            onClose: C,
            size: "sm",
            paddingSize: "sm",
            "aria-label": eR.title,
            children: (0, l.jsx)(L.A, {
                project: t,
                title: eR.title,
                subtitle: eR.subtitle,
                steps: eR.steps,
                error: eR.error,
                actions: [
                    {
                        text: M.intl.string(M.t.cpT0Cq),
                        variant: "secondary",
                        onClick: () => {
                            C();
                        },
                    },
                    {
                        text: M.intl.string(U.default["3PvN9Y"]),
                        variant: "primary",
                        onClick: () => {
                            (C(), eC(eR.projectId, eR.guildId));
                        },
                    },
                ],
            }),
        });
    let eQ = null != eA && eE.length > 0,
        eY = eQ && "permissions" === eN,
        e$ = (e) => {
            (eM("permissions" === e ? "forward" : "back"), eG(e));
        },
        eK = M.intl.string(eZ ? (null != eA ? U.default.eayJhs : U.default.HC4Z7C) : U.default["xMU5+Y"]),
        e0 = M.intl.string(U.default.LhVLqL),
        e1 = M.intl.string(U.default["6qjRAz"]);
    return (0, l.jsx)(a.a, {
        transitionState: I,
        onClose: C,
        title: M.intl.string(U.default.XWgAfc),
        size: "md",
        notice: eV ? { message: M.intl.string(U.default["lh+h/p"]), type: "warning", role: "status" } : void 0,
        actions: [
            eY
                ? { text: M.intl.string(M.t["13/7kX"]), variant: "secondary", onClick: () => e$("details") }
                : { text: M.intl.string(M.t["ETE/oC"]), variant: "secondary", onClick: C },
            eQ && !eY
                ? {
                      text: M.intl.string(M.t.PDTjLN),
                      variant: "primary",
                      onClick: () => e$("permissions"),
                      disabled: !eB || eL,
                  }
                : { text: eK, variant: "primary", onClick: eX, disabled: !eB || eL },
        ],
        children: (0, l.jsx)(
            "div",
            {
                className: null == eU ? void 0 : "forward" === eU ? eI.sY : eI.aX,
                children:
                    eY && null != en
                        ? (0, l.jsxs)(d.B, {
                              gap: 16,
                              children: [
                                  (0, l.jsx)(s.E, {
                                      variant: "body-md/normal",
                                      color: "text-subtle",
                                      children: M.intl.formatToPlainString(U.default["j6ScA+"], {
                                          projectName: eP.trim(),
                                          server: en.name,
                                      }),
                                  }),
                                  (0, l.jsx)(c.D, {
                                      label: M.intl.string(U.default.BQlj3j),
                                      children: (e) => (0, l.jsx)(T, { permissions: eE, "aria-labelledby": e.labelId }),
                                  }),
                              ],
                          })
                        : (0, l.jsxs)(d.B, {
                              gap: 24,
                              children: [
                                  (0, l.jsx)(s.E, {
                                      variant: "body-md/normal",
                                      color: "text-subtle",
                                      children: M.intl.format(U.default["aR/jb7"], {
                                          projectName: t.name,
                                          projectHook: (e, n) =>
                                              (0, l.jsxs)(
                                                  "span",
                                                  {
                                                      className: eI.sP,
                                                      children: [
                                                          (0, l.jsx)(P.A, {
                                                              project: t,
                                                              size: "header",
                                                              className: eI.pI,
                                                          }),
                                                          (0, l.jsx)(s.E, {
                                                              tag: "span",
                                                              variant: "body-md/medium",
                                                              color: "text-strong",
                                                              className: eI.VZ,
                                                              children: e,
                                                          }),
                                                      ],
                                                  },
                                                  n,
                                              ),
                                      }),
                                  }),
                                  (0, l.jsx)(g.f, {
                                      label: M.intl.string(U.default["deAv/Y"]),
                                      placeholder: M.intl.string(U.default["vhUp/8"]),
                                      value: ej,
                                      onChange: ex,
                                      maxLength: eJ,
                                      rows: 3,
                                  }),
                                  (0, l.jsxs)("div", {
                                      className: eI.wP,
                                      children: [
                                          (0, l.jsxs)("div", {
                                              className: eI.QI,
                                              children: [
                                                  (0, l.jsx)(s.E, {
                                                      variant: "body-md/medium",
                                                      color: "text-strong",
                                                      "aria-hidden": !0,
                                                      children: e0,
                                                  }),
                                                  (0, l.jsx)(f.m, {
                                                      text: e1,
                                                      asContainer: !0,
                                                      ariaHidden: !0,
                                                      children: (0, l.jsx)(p.vN, {
                                                          children: (0, l.jsx)("span", {
                                                              className: eI.pq,
                                                              role: "img",
                                                              "aria-label": e1,
                                                              tabIndex: 0,
                                                              children: (0, l.jsx)(m.CircleInformationIcon, {
                                                                  size: "xxs",
                                                                  color: "currentColor",
                                                              }),
                                                          }),
                                                      }),
                                                  }),
                                              ],
                                          }),
                                          (0, l.jsx)("div", {
                                              className: eI.gx,
                                              children: (0, l.jsx)(y.d, {
                                                  label: e0,
                                                  hideLabel: !0,
                                                  checked: eb && !eH,
                                                  disabled: eH,
                                                  onChange: ew,
                                              }),
                                          }),
                                      ],
                                  }),
                                  (0, l.jsx)(h.k, {
                                      label: M.intl.string(U.default["7gI+sw"]),
                                      value: eP,
                                      onChange: ek,
                                      maxLength: 128,
                                      fullWidth: !0,
                                  }),
                                  (0, l.jsx)(v.Z, {
                                      selectionMode: "single",
                                      label: M.intl.string(U.default["maL0+X"]),
                                      description: M.intl.formatToPlainString(
                                          k ? U.default.y16i9W : U.default["NG/E0J"],
                                          { projectName: t.name },
                                      ),
                                      helperText: eF,
                                      options: eD,
                                      value: et,
                                      onSelectionChange: eg,
                                      fullWidth: !0,
                                  }),
                              ],
                          }),
            },
            eY ? "permissions" : "details",
        ),
    });
}
