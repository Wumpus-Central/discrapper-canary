n.d(t, { default: () => e_ });
var l = n(477900),
    i = n(582128),
    r = n(234103),
    a = n(404938),
    u = n(323384),
    s = n(834730),
    o = n(858899),
    d = n(331322),
    c = n(452027),
    f = n(103557),
    g = n(866665),
    m = n(559106),
    p = n(885574),
    h = n(143129),
    y = n(95477),
    v = n(890497),
    A = n(976860),
    j = n(812081),
    x = n(855986),
    b = n(233470),
    w = n(260498),
    S = n(899434),
    P = n(751841),
    C = n(951178),
    I = n(845079),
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
var E = n(736393),
    L = n(782545),
    N = n(661106),
    G = n(215380),
    M = n(146587);
let U = /[\uD800-\uDBFF]$/;
function O(e) {
    return M.intl.formatToPlainString(G.default.F6fHag, { projectName: e });
}
n(932967);
var z = n(596556),
    D = n(624048),
    R = n(141227);
function W(e, t) {
    let n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "",
        l = (e ?? "").trim(),
        i = M.intl.formatToPlainString("added" === t ? G.default.nN91Bk : G.default.S7cmxq, {
            projectName: "" !== l ? l : "this app",
        }),
        r = n.trim();
    return "" === r
        ? i
        : `${i}

${r}`;
}
function Z(e, t, n) {
    let l = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "";
    return n && "" === l.trim() && !(0, N.Zz)(e, t);
}
n(321073);
var F = n(945810),
    H = n(71393),
    q = n(576705),
    V = n(711014),
    B = n(246338);
let J = "library";
var X = n(51906),
    Q = n(775602),
    Y = n(382483),
    $ = n(46653),
    K = n(487159),
    ee = n(894443),
    et = n(383134),
    en = n(73153),
    el = n(426035),
    ei = n(238490),
    er = n(664619),
    ea = n(814662),
    eu = n(962998),
    es = n(868193),
    eo = n(738604),
    ed = n(485845),
    ec = n(587895);
function ef(e) {
    let t = w.Ay.getProject(e);
    return null == t || (0, C.O8)(t) || null == t.guild_id ? null : t.application_id;
}
function eg(e) {
    let t = ef(e);
    if (null == t) return w.Ay.getIntegrationStatus(e)?.approvable_bot_permissions ?? null;
    let n = ec.A.isHydrated(t) ? ec.A.getApplication(t) : null;
    if (null == n) return null;
    let l = n.integrationTypesConfig?.[ed.b.GUILD_INSTALL]?.oauth2InstallParams ?? n.installParams,
        i = l?.permissions;
    return null != i && /^\d+$/.test(i) ? i : "0";
}
var em = n(652215);
function ep(e) {
    let t = w.Ay.getIntegrationStatus(e);
    return (0, ei.Qg)({
        installScope: w.Ay.getProject(e)?.install_scope ?? null,
        previewReady: t?.preview_ready === !0,
        integrationInstalled: t?.integration_installed ?? null,
        botPermissionsChanged: t?.bot_permissions_changed === !0,
    });
}
async function eh(e, t) {
    try {
        await (0, b.U1)(e);
        let n = (0, ea.Zu)(w.Ay.getIntegrationStatus(e)),
            l = eg(t),
            i = null == n || null == l ? null : (0, ea.JV)(n, l);
        return (null != i && (await (0, b.rj)(e, i)), !0);
    } catch {
        return !1;
    }
}
function ey(e, t) {
    let n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
        l = w.Ay.getProject(e),
        i = null != t ? H.A.getGuild(t) : null;
    return (function (e) {
        let { project: t, guildId: n, appChannelId: l, canManageGuild: i = !1, canOpenOverlay: r = !1 } = e;
        if (null != n && null != l) return { type: "app_channel", guildId: n, channelId: l };
        let a = t?.supported_surfaces ?? [];
        return null != t && a.includes(C.q7.PROFILE_WIDGET)
            ? { type: "profile_widget", ...(null != n ? { guildId: n } : {}), applicationId: t.application_id }
            : null != t && a.includes(C.q7.BOT)
              ? { type: "bot_dm", botUserId: (0, el.Du)(t) }
              : null != n && a.includes(C.q7.AUTOMOD) && i
                ? { type: "automod", guildId: n }
                : r && null != t && a.includes(C.q7.OVERLAY)
                  ? { type: "overlay" }
                  : null;
    })({
        project: l,
        guildId: t,
        appChannelId: n,
        canManageGuild: null != i && q.A.can(em.xBc.MANAGE_GUILD, i),
        canOpenOverlay: (0, S.de)(),
    });
}
function ev(e, t, n) {
    return "convert" === e
        ? null == t
            ? M.intl.string(G.default["2TH5KD"])
            : null != n
              ? M.intl.formatToPlainString(G.default["ic4+9u"], { server: n })
              : M.intl.string(G.default["5hZZcU"])
        : "customize" === e
          ? M.intl.string(G.default.nPHAZU)
          : null != n
            ? M.intl.formatToPlainString(G.default["4PdfX/"], { server: n })
            : M.intl.string(G.default.JdEug0);
}
function eA(e, t, n) {
    let l;
    return (
        (l =
            "convert" === e
                ? M.intl.string(G.default.OiqZcK)
                : "customize" === e
                  ? M.intl.string(G.default.f18FQe)
                  : null != t
                    ? M.intl.formatToPlainString(G.default.kixDyu, { server: t })
                    : M.intl.string(n ? G.default.FUZyEf : G.default["9oa9Om"])),
        [M.intl.string(G.default.hnnqud), M.intl.string(G.default.b4zSWD), l]
    );
}
var ej = n(627363),
    ex = n(625180),
    eb = n(457827),
    ew = n(373677),
    eS = n(754027),
    eP = n(165610);
function eC(e) {
    let t = e.preview_application_id;
    if (null == t) return () => void 0;
    let n = (0, ew.PH)(null, (0, ew.hR)(e.preview_supported_surfaces)),
        l = (0, ew.hH)(null, n, e.remix_preview?.preview_app_channels ?? []),
        i = (0, eS.Op)((0, eS.jS)(e), n, l);
    return (
        ex.A.launchFrame({
            applicationId: t,
            surface: i,
            launch: null == l ? void 0 : { customId: l },
            showErrorModal: !1,
        }).catch(() => void 0),
        () => (0, eb.r)((0, eP.VA)(t, i))
    );
}
var eI = n(561580);
function ek(e, t) {
    (0, A.pX)(null != t ? (0, P.Oj)(t, e) : (0, P.hU)(e), { state: { conjureEntryPoint: "remix" } });
}
function e_(e) {
    let { project: t, currentGuildId: n, shareTicket: A, transitionState: P, onClose: C } = e,
        k = "guild" === t.install_scope,
        {
            guilds: _,
            destination: el,
            destinationGuild: ei,
            changesType: ed,
            setDestination: em,
        } = (function (e, t, n) {
            let [l, r] = i.useState(null),
                a = (0, x.yK)(
                    [V.Ay, H.A, q.A, F.Bt],
                    () => {
                        let e = [];
                        for (let t of V.Ay.getFlattenedGuildIds()) {
                            let l = H.A.getGuild(t);
                            null != l && (0, B.sM)(l, n) && e.push(l);
                        }
                        return e;
                    },
                    [n],
                ),
                u = null != l ? a.find((e) => e.id === l) : void 0,
                s = "guild" === e.install_scope ? (a.find((e) => e.id === t) ?? a[0] ?? null) : null,
                o = l === J ? null : (u ?? s),
                d = o?.id ?? null;
            return {
                guilds: a,
                destination: d ?? J,
                destinationGuild: o,
                changesType: (0, N.Zz)(e, d),
                setDestination: r,
            };
        })(t, n, "ConjureRemixModal"),
        ex = ei?.id ?? null,
        [eb, ew] = i.useState(""),
        [eS, eP] = i.useState(!0),
        [e_, eT] = i.useState(() => {
            var e;
            let n;
            return (
                (e = t.name),
                (n = Math.max(0, 128 - O("").length)),
                e.length <= n ? O(e) : O(e.slice(0, n).replace(U, "").trimEnd())
            );
        }),
        [eE, eL] = i.useState(!1),
        { permissions: eN, loading: eG } = (function (e) {
            let t = (0, x.bG)([w.Ay], () => ef(e), [e]),
                [n, l] = i.useState(null);
            i.useEffect(() => {
                if (null == t) return;
                let e = !0;
                return (
                    !(async function (t) {
                        try {
                            await ej.Ay.fetchApplications([t], !1);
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
                    [ec.A],
                    () => null != t && t !== n && !ec.A.isHydrated(t) && !ec.A.didFetchingApplicationFail(t),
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
            let o = (0, x.bG)([w.Ay, ec.A], () => eg(e), [e]);
            return {
                permissions: i.useMemo(() => (null == o ? [] : (0, ea.PR)(o)), [o]),
                loading: r || (a && u !== e),
            };
        })(t.id),
        [eM, eU] = i.useState("details"),
        [eO, ez] = i.useState(null),
        eD = i.useRef(null),
        eR = i.useMemo(() => (0, N.yG)(t, eC, A), [t, A]);
    i.useEffect(() => () => eR.dismiss(), [eR]);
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
                            let f = $.default.getId();
                            function g() {
                                return $.default.getId() === f;
                            }
                            try {
                                let e = r.trim(),
                                    s = Z(n, i, c, d),
                                    y = (0, N.Zz)(n, i),
                                    v = s ? "copy" : y ? "convert" : "customize",
                                    A = "copy" === v && null == i && (0, et.k)(n),
                                    j = null != i ? (H.A.getGuild(i)?.name ?? null) : null,
                                    x = M.intl.formatToPlainString(G.default.lDV3VN, { projectName: e });
                                function m(e) {
                                    u.current && a(e);
                                }
                                function p(e, t, n, l) {
                                    m({
                                        kind: "running",
                                        title: x,
                                        subtitle: ev(v, t, n),
                                        steps: (0, K.h)(eA(v, n, A), e, l),
                                    });
                                }
                                async function h(t, n, i, r) {
                                    if ((p(3, n, i), !u.current || !g())) return;
                                    let a = l ?? 260 * !Q.Ay.useReducedMotion;
                                    (await (a <= 0
                                        ? Promise.resolve()
                                        : new Promise((e) => {
                                              setTimeout(e, a);
                                          })),
                                        u.current &&
                                            g() &&
                                            o.current({ projectId: t, name: e, guildId: n, destination: r }));
                                }
                                p(0, i, j);
                                let S = await t.confirm(i, s ? { name: e, copy: !0 } : { name: e });
                                if (!g()) return S;
                                if (null == S) return (m({ kind: "form" }), null);
                                if (!S.ok) return (m({ kind: "form" }), S);
                                let { projectId: P, guildId: C } = S,
                                    I = null != C ? (H.A.getGuild(C)?.name ?? null) : null,
                                    k = (function (e, t, n) {
                                        let l = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "",
                                            i = l.trim();
                                        return (0, N.Zz)(e, n)
                                            ? ((0, D.u6)(t),
                                              (0, R.cb)(t, i, W(e.name, null != n ? "added" : "removed", i)))
                                            : ("" !== i && (0, z.dv)(t, i), Promise.resolve(!0));
                                    })(n, P, i, d);
                                (s || null == C || eh(P, n.id), p(1, C, I));
                                let _ = await (function (e, t) {
                                    function n() {
                                        let t = ee.A.getFailure(e);
                                        return null != t
                                            ? { ok: !1, reason: t }
                                            : ee.A.isSetupCompleted(e) ||
                                                (!(ee.A.isStarting(e) || null != ee.A.getSetupStartedAt(e)) &&
                                                    w.Ay.getIntegrationStatus(e)?.preview_ready === !0)
                                              ? { ok: !0 }
                                              : null;
                                    }
                                    let l = n();
                                    if (null != l) return Promise.resolve(l);
                                    let i = ee.A.getSetupStage(e);
                                    return (
                                        null != i && t(i),
                                        new Promise((l) => {
                                            let r = i,
                                                a = null != ee.A.getSetupStartedAt(e),
                                                u = (e) => {
                                                    (clearTimeout(s),
                                                        ee.A.removeChangeListener(o),
                                                        w.Ay.removeChangeListener(o),
                                                        l(e));
                                                },
                                                s = setTimeout(() => u({ ok: !0 }), a ? 45e3 : 3e4),
                                                o = () => {
                                                    a ||
                                                        null == ee.A.getSetupStartedAt(e) ||
                                                        ((a = !0),
                                                        clearTimeout(s),
                                                        (s = setTimeout(() => u({ ok: !0 }), 45e3)));
                                                    let l = ee.A.getSetupStage(e);
                                                    null != l && l !== r && ((r = l), t(l));
                                                    let i = n();
                                                    null != i && u(i);
                                                };
                                            (ee.A.addChangeListener(o), w.Ay.addChangeListener(o));
                                        })
                                    );
                                })(P, (e) => {
                                    "preparing" === e && p(1, C, I, M.intl.string(G.default.rwUuys));
                                });
                                if (!g()) return S;
                                if (!_.ok)
                                    return (
                                        y && (0, D.MX)(P),
                                        m({
                                            kind: "failed",
                                            projectId: P,
                                            guildId: C,
                                            title: x,
                                            subtitle: ev(v, C, I),
                                            steps: (0, K.h)(eA(v, I, A), 1, void 0, 1),
                                            error: M.intl.formatToPlainString(G.default.Up6Ssw, { reason: _.reason }),
                                        }),
                                        S
                                    );
                                if ((y && (0, D.E8)(P, k), "copy" !== v)) return (await h(P, C, I, null), S);
                                if ((p(2, C, I), null != C)) {
                                    let e = await (async function (e, t, n, l) {
                                        let i,
                                            r = $.default.getId();
                                        function a() {
                                            return $.default.getId() === r;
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
                                            !(await eh(e, n)) ||
                                            !a() ||
                                            null != (0, ea.Zu)(w.Ay.getIntegrationStatus(e))
                                        )
                                            return null;
                                        if (!(0, ea.Qq)(w.Ay.getIntegrationStatus(e)) && ep(e)) {
                                            l?.onConsentWaiting?.(!0);
                                            try {
                                                if ((await (0, eo.vL)(e, t)) !== "approved") return null;
                                            } catch {
                                                return null;
                                            } finally {
                                                l?.onConsentWaiting?.(!1);
                                            }
                                            if (!a() || ep(e)) return null;
                                        }
                                        try {
                                            let t = await (0, eu.TV)(e);
                                            i = !0 === t.ok ? null : (0, es.A)(t);
                                        } catch (e) {
                                            i = e instanceof Error ? e.message : M.intl.string(G.default.gMWZeG);
                                        }
                                        if (!a()) return null;
                                        if (null != i)
                                            return (
                                                en.h.dispatch({
                                                    type: "CONJURE_PROJECT_PUBLISH_FAILED",
                                                    projectId: e,
                                                    message: i,
                                                }),
                                                null
                                            );
                                        try {
                                            await (0, er.tZ)(e, { isPreview: !1 });
                                        } catch {}
                                        return { appChannelId: await (0, eo.T3)(e, t) };
                                    })(P, C, n.id, {
                                        onPreviewWaiting: (e) =>
                                            p(e ? 1 : 2, C, I, e ? M.intl.string(G.default.rwUuys) : void 0),
                                        onConsentWaiting: (e) =>
                                            p(2, C, I, e ? M.intl.string(G.default.JZWWkt) : void 0),
                                    });
                                    if (!g()) return S;
                                    let t = null != e ? ey(P, C, e.appChannelId) : null;
                                    return (await h(P, C, I, t), S);
                                }
                                if (
                                    (await (async function (e, t, n) {
                                        function l() {
                                            return $.default.getId() === n;
                                        }
                                        try {
                                            await (0, b.U1)(e);
                                        } catch {}
                                        if (!l()) return;
                                        let i = (0, et.k)(t);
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
                                                                  ee.A.removeChangeListener(i),
                                                                  t(e));
                                                          },
                                                          i = () => {
                                                              if (null != ee.A.getFailure(e)) return void l(null);
                                                              let t = n();
                                                              null != t && l(t);
                                                          },
                                                          r = setTimeout(() => l(w.Ay.getProject(e) ?? null), 15e3);
                                                      (w.Ay.addChangeListener(i), ee.A.addChangeListener(i));
                                                  });
                                        })(e, !0);
                                        l() &&
                                            i &&
                                            null != r &&
                                            (0, et.k)(r) &&
                                            (await (0, X.yO)((0, Y.un)(r.application_id, { force: !0 })),
                                            l() && (0, et.D)(r.application_id, !0));
                                    })(P, n, f),
                                    !g())
                                )
                                    return S;
                                let T = ey(P, null);
                                return (await h(P, null, null, T), S);
                            } finally {
                                s.current = !1;
                            }
                        },
                        [t, l],
                    ),
                }
            );
        })({
            remix: eR,
            onComplete: i.useCallback(
                (e) => {
                    let n = (0, j.Vd)(eD.current),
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
                                    : ek(e.projectId, e.guildId);
                            },
                        }));
                },
                [C, t],
            ),
        }),
        { phase: eZ } = eW,
        eF = i.useMemo(
            () => (0, L.A)({ value: J, label: M.intl.string(G.default["0Vceid"]), leading: u.AppsIcon }, _),
            [_],
        ),
        eH = ed
            ? M.intl.format(k ? G.default["e4/NHU"] : G.default.Olyu9M, {
                  projectName: t.name,
                  warningHook: (e, t) =>
                      (0, l.jsx)(
                          s.E,
                          { tag: "span", variant: "body-xs/normal", color: "text-feedback-warning", children: e },
                          t,
                      ),
              })
            : void 0,
        eq = "" !== eb.trim(),
        eV = eq || ed,
        eB = Z(t, ex, eS, eb),
        eJ = "running" === eZ.kind,
        eX =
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
            !eJ &&
            !eE,
        eQ = (0, N.$c)(e_) && !eX,
        eY = i.useMemo(
            () =>
                (function () {
                    let e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "";
                    return 64e3 - Math.max(W(e, "added").length, W(e, "removed").length) - 2;
                })(t.name),
            [t.name],
        ),
        e$ = i.useCallback(async () => {
            if (!eQ) return;
            let e = await eW.start({ source: t, serverId: ex, name: e_, changes: eb, autoUpdates: eS });
            e?.ok === !1 && (eL(e.kept), (0, o.P0)({ text: e.message, variant: "critical" }));
        }, [eQ, eW, t, ex, e_, eb, eS]);
    if ("running" === eZ.kind)
        return (0, l.jsx)(r.d, {
            transitionState: P,
            onClose: C,
            size: "sm",
            paddingSize: "sm",
            "aria-label": eZ.title,
            children: (0, l.jsx)(E.A, {
                project: t,
                title: eZ.title,
                subtitle: eZ.subtitle,
                steps: eZ.steps,
                cardRef: eD,
            }),
        });
    if ("failed" === eZ.kind)
        return (0, l.jsx)(r.d, {
            transitionState: P,
            onClose: C,
            size: "sm",
            paddingSize: "sm",
            "aria-label": eZ.title,
            children: (0, l.jsx)(E.A, {
                project: t,
                title: eZ.title,
                subtitle: eZ.subtitle,
                steps: eZ.steps,
                error: eZ.error,
                actions: [
                    {
                        text: M.intl.string(M.t.cpT0Cq),
                        variant: "secondary",
                        onClick: () => {
                            C();
                        },
                    },
                    {
                        text: M.intl.string(G.default["3PvN9Y"]),
                        variant: "primary",
                        onClick: () => {
                            (C(), ek(eZ.projectId, eZ.guildId));
                        },
                    },
                ],
            }),
        });
    let eK = null != ex && eN.length > 0,
        e0 = eK && "permissions" === eM,
        e1 = (e) => {
            (ez("permissions" === e ? "forward" : "back"), eU(e));
        },
        e3 = M.intl.string(
            eB
                ? null != ex
                    ? G.default.eayJhs
                    : G.default.HC4Z7C
                : ed && !eq
                  ? G.default["9GD0lR"]
                  : G.default["xMU5+Y"],
        ),
        e4 = M.intl.string(G.default.LhVLqL),
        e5 = M.intl.string(G.default["6qjRAz"]);
    return (0, l.jsx)(a.a, {
        transitionState: P,
        onClose: C,
        title: M.intl.string(G.default.XWgAfc),
        size: "md",
        notice: eX ? { message: M.intl.string(G.default["lh+h/p"]), type: "warning", role: "status" } : void 0,
        actions: [
            e0
                ? { text: M.intl.string(M.t["13/7kX"]), variant: "secondary", onClick: () => e1("details") }
                : { text: M.intl.string(M.t["ETE/oC"]), variant: "secondary", onClick: C },
            eK && !e0
                ? {
                      text: M.intl.string(M.t.PDTjLN),
                      variant: "primary",
                      onClick: () => e1("permissions"),
                      disabled: !eQ || eG,
                  }
                : { text: e3, variant: "primary", onClick: e$, disabled: !eQ || eG },
        ],
        children: (0, l.jsx)(
            "div",
            {
                className: null == eO ? void 0 : "forward" === eO ? eI.sY : eI.aX,
                children:
                    e0 && null != ei
                        ? (0, l.jsxs)(d.B, {
                              gap: 16,
                              children: [
                                  (0, l.jsx)(s.E, {
                                      variant: "body-md/normal",
                                      color: "text-subtle",
                                      children: M.intl.formatToPlainString(G.default["j6ScA+"], {
                                          projectName: e_.trim(),
                                          server: ei.name,
                                      }),
                                  }),
                                  (0, l.jsx)(c.D, {
                                      label: M.intl.string(G.default.BQlj3j),
                                      children: (e) => (0, l.jsx)(T, { permissions: eN, "aria-labelledby": e.labelId }),
                                  }),
                              ],
                          })
                        : (0, l.jsxs)(d.B, {
                              gap: 24,
                              children: [
                                  (0, l.jsx)(s.E, {
                                      variant: "body-md/normal",
                                      color: "text-subtle",
                                      children: M.intl.format(G.default["aR/jb7"], {
                                          projectName: t.name,
                                          projectHook: (e, n) =>
                                              (0, l.jsxs)(
                                                  "span",
                                                  {
                                                      className: eI.sP,
                                                      children: [
                                                          (0, l.jsx)(I.A, {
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
                                  (0, l.jsx)(f.f, {
                                      label: M.intl.string(G.default["deAv/Y"]),
                                      placeholder: M.intl.string(G.default["vhUp/8"]),
                                      value: eb,
                                      onChange: ew,
                                      maxLength: eY,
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
                                                      children: e4,
                                                  }),
                                                  (0, l.jsx)(g.m, {
                                                      text: e5,
                                                      asContainer: !0,
                                                      ariaHidden: !0,
                                                      children: (0, l.jsx)(m.vN, {
                                                          children: (0, l.jsx)("span", {
                                                              className: eI.pq,
                                                              role: "img",
                                                              "aria-label": e5,
                                                              tabIndex: 0,
                                                              children: (0, l.jsx)(p.CircleInformationIcon, {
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
                                              children: (0, l.jsx)(h.d, {
                                                  label: e4,
                                                  hideLabel: !0,
                                                  checked: eS && !eV,
                                                  disabled: eV,
                                                  onChange: eP,
                                              }),
                                          }),
                                      ],
                                  }),
                                  (0, l.jsx)(y.k, {
                                      label: M.intl.string(G.default["7gI+sw"]),
                                      value: e_,
                                      onChange: eT,
                                      maxLength: 128,
                                      fullWidth: !0,
                                  }),
                                  (0, l.jsx)(v.Z, {
                                      selectionMode: "single",
                                      label: M.intl.string(G.default["maL0+X"]),
                                      description: M.intl.formatToPlainString(
                                          k ? G.default.y16i9W : G.default["NG/E0J"],
                                          { projectName: t.name },
                                      ),
                                      helperText: eH,
                                      options: eF,
                                      value: el,
                                      onSelectionChange: em,
                                      fullWidth: !0,
                                  }),
                              ],
                          }),
            },
            e0 ? "permissions" : "details",
        ),
    });
}
