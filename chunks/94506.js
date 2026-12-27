n.d(t, { default: () => eE });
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
    k = n(533835),
    _ = n(231483),
    T = n(532076);
function E(e) {
    let { permissions: t, "aria-labelledby": n } = e;
    return (0, l.jsx)("ul", {
        className: T.p,
        "aria-labelledby": n,
        children: t.map((e) =>
            (0, l.jsxs)(
                "li",
                {
                    className: T.n,
                    children: [
                        (0, l.jsx)(_.ShieldIcon, { size: "xs", color: "currentColor", "aria-hidden": !0 }),
                        (0, l.jsx)(s.E, { variant: "body-sm/medium", color: "text-strong", children: e }),
                    ],
                },
                e,
            ),
        ),
    });
}
var L = n(736393),
    N = n(782545),
    G = n(661106),
    M = n(215380),
    U = n(146587);
let O = /[\uD800-\uDBFF]$/;
function W(e) {
    return U.intl.formatToPlainString(M.default.F6fHag, { projectName: e });
}
n(932967);
var z = n(596556),
    D = n(624048),
    R = n(141227);
function Z(e, t) {
    let n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "",
        l = (e ?? "").trim(),
        i = U.intl.formatToPlainString("added" === t ? M.default.nN91Bk : M.default.S7cmxq, {
            projectName: "" !== l ? l : "this app",
        }),
        r = n.trim();
    return "" === r
        ? i
        : `${i}

${r}`;
}
function F(e, t, n) {
    let l = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "";
    return n && "" === l.trim() && !(0, G.Zz)(e, t);
}
function H(e, t, n) {
    let l = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "",
        i = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : (0, k.o)(e);
    return !!F(e, t, n, l) && (null == t || i);
}
n(321073);
var q = n(945810),
    V = n(71393),
    B = n(576705),
    X = n(711014),
    J = n(246338);
let Q = "library";
var Y = n(51906),
    $ = n(775602),
    K = n(382483),
    ee = n(46653),
    et = n(487159),
    en = n(894443),
    el = n(383134),
    ei = n(73153),
    er = n(426035),
    ea = n(238490),
    eu = n(664619),
    es = n(814662),
    eo = n(962998),
    ed = n(868193),
    ec = n(738604),
    eg = n(485845),
    ef = n(587895);
function em(e) {
    let t = w.Ay.getProject(e);
    return null == t || (0, C.O8)(t) || null == t.guild_id ? null : t.application_id;
}
function ep(e) {
    let t = em(e);
    if (null == t) return w.Ay.getIntegrationStatus(e)?.approvable_bot_permissions ?? null;
    let n = ef.A.isHydrated(t) ? ef.A.getApplication(t) : null;
    if (null == n) return null;
    let l = n.integrationTypesConfig?.[eg.b.GUILD_INSTALL]?.oauth2InstallParams ?? n.installParams,
        i = l?.permissions;
    return null != i && /^\d+$/.test(i) ? i : "0";
}
var eh = n(652215);
function ey(e) {
    let t = w.Ay.getIntegrationStatus(e);
    return (0, ea.Qg)({
        installScope: w.Ay.getProject(e)?.install_scope ?? null,
        previewReady: t?.preview_ready === !0,
        integrationInstalled: t?.integration_installed ?? null,
        botPermissionsChanged: t?.bot_permissions_changed === !0,
    });
}
async function ev(e, t) {
    try {
        await (0, b.U1)(e);
        let n = (0, es.Zu)(w.Ay.getIntegrationStatus(e)),
            l = ep(t),
            i = null == n || null == l ? null : (0, es.JV)(n, l);
        return (null != i && (await (0, b.rj)(e, i)), !0);
    } catch {
        return !1;
    }
}
function eA(e, t) {
    let n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
        l = w.Ay.getProject(e),
        i = null != t ? V.A.getGuild(t) : null;
    return (function (e) {
        let { project: t, guildId: n, appChannelId: l, canManageGuild: i = !1, canOpenOverlay: r = !1 } = e;
        if (null != n && null != l) return { type: "app_channel", guildId: n, channelId: l };
        let a = t?.supported_surfaces ?? [];
        return null != t && a.includes(C.q7.PROFILE_WIDGET)
            ? { type: "profile_widget", ...(null != n ? { guildId: n } : {}), applicationId: t.application_id }
            : null != t && a.includes(C.q7.BOT)
              ? { type: "bot_dm", botUserId: (0, er.Du)(t) }
              : null != n && a.includes(C.q7.AUTOMOD) && i
                ? { type: "automod", guildId: n }
                : r && null != t && a.includes(C.q7.OVERLAY)
                  ? { type: "overlay" }
                  : null;
    })({
        project: l,
        guildId: t,
        appChannelId: n,
        canManageGuild: null != i && B.A.can(eh.xBc.MANAGE_GUILD, i),
        canOpenOverlay: (0, S.de)(),
    });
}
function ej(e, t, n) {
    return "convert" === e
        ? null == t
            ? U.intl.string(M.default["2TH5KD"])
            : null != n
              ? U.intl.formatToPlainString(M.default["ic4+9u"], { server: n })
              : U.intl.string(M.default["5hZZcU"])
        : "customize" === e
          ? U.intl.string(M.default.nPHAZU)
          : null != n
            ? U.intl.formatToPlainString(M.default["4PdfX/"], { server: n })
            : U.intl.string(M.default.JdEug0);
}
function ex(e, t, n) {
    let l;
    return (
        (l =
            "convert" === e
                ? U.intl.string(M.default.OiqZcK)
                : "customize" === e
                  ? U.intl.string(M.default.f18FQe)
                  : null != t
                    ? U.intl.formatToPlainString(M.default.kixDyu, { server: t })
                    : U.intl.string(n ? M.default.FUZyEf : M.default["9oa9Om"])),
        [U.intl.string(M.default.hnnqud), U.intl.string(M.default.b4zSWD), l]
    );
}
var eb = n(627363),
    ew = n(625180),
    eS = n(457827),
    eP = n(373677),
    eC = n(754027),
    eI = n(165610);
function ek(e) {
    let t = e.preview_application_id;
    if (null == t) return () => void 0;
    let n = (0, eP.PH)(null, (0, eP.hR)(e.preview_supported_surfaces)),
        l = (0, eP.hH)(null, n, e.remix_preview?.preview_app_channels ?? []),
        i = (0, eC.Op)((0, eC.jS)(e), n, l);
    return (
        ew.A.launchFrame({
            applicationId: t,
            surface: i,
            launch: null == l ? void 0 : { customId: l },
            showErrorModal: !1,
        }).catch(() => void 0),
        () => (0, eS.r)((0, eI.VA)(t, i))
    );
}
var e_ = n(561580);
function eT(e, t) {
    (0, A.pX)(null != t ? (0, P.Oj)(t, e) : (0, P.hU)(e), { state: { conjureEntryPoint: "remix" } });
}
function eE(e) {
    let { project: t, currentGuildId: n, shareTicket: A, transitionState: P, onClose: C } = e,
        _ = "guild" === t.install_scope,
        {
            guilds: T,
            destination: er,
            destinationGuild: ea,
            changesType: eg,
            setDestination: eh,
        } = (function (e, t, n) {
            let [l, r] = i.useState(null),
                a = (0, x.yK)(
                    [X.Ay, V.A, B.A, q.Bt],
                    () => {
                        let e = [];
                        for (let t of X.Ay.getFlattenedGuildIds()) {
                            let l = V.A.getGuild(t);
                            null != l && (0, J.sM)(l, n) && e.push(l);
                        }
                        return e;
                    },
                    [n],
                ),
                u = null != l ? a.find((e) => e.id === l) : void 0,
                s = "guild" === e.install_scope ? (a.find((e) => e.id === t) ?? a[0] ?? null) : null,
                o = l === Q ? null : (u ?? s),
                d = o?.id ?? null;
            return {
                guilds: a,
                destination: d ?? Q,
                destinationGuild: o,
                changesType: (0, G.Zz)(e, d),
                setDestination: r,
            };
        })(t, n, "ConjureRemixModal"),
        ew = ea?.id ?? null,
        [eS, eP] = i.useState(""),
        [eC, eI] = i.useState(!0),
        [eE, eL] = i.useState(() => {
            var e;
            let n;
            return (
                (e = t.name),
                (n = Math.max(0, 128 - W("").length)),
                e.length <= n ? W(e) : W(e.slice(0, n).replace(O, "").trimEnd())
            );
        }),
        [eN, eG] = i.useState(!1),
        { permissions: eM, loading: eU } = (function (e) {
            let t = (0, x.bG)([w.Ay], () => em(e), [e]),
                [n, l] = i.useState(null);
            i.useEffect(() => {
                if (null == t) return;
                let e = !0;
                return (
                    !(async function (t) {
                        try {
                            await eb.Ay.fetchApplications([t], !1);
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
                    [ef.A],
                    () => null != t && t !== n && !ef.A.isHydrated(t) && !ef.A.didFetchingApplicationFail(t),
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
            let o = (0, x.bG)([w.Ay, ef.A], () => ep(e), [e]);
            return {
                permissions: i.useMemo(() => (null == o ? [] : (0, es.PR)(o)), [o]),
                loading: r || (a && u !== e),
            };
        })(t.id),
        [eO, eW] = i.useState("details"),
        [ez, eD] = i.useState(null),
        eR = i.useRef(null),
        eZ = i.useMemo(() => (0, G.yG)(t, ek, A), [t, A]);
    i.useEffect(() => () => eZ.dismiss(), [eZ]);
    let eF = (function (e) {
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
                            let g = ee.default.getId();
                            function f() {
                                return ee.default.getId() === g;
                            }
                            try {
                                let e = r.trim(),
                                    s = F(n, i, c, d),
                                    y = H(n, i, c, d),
                                    v = (0, G.Zz)(n, i),
                                    A = y ? "copy" : v ? "convert" : "customize",
                                    j = "copy" === A && null == i && (0, el.k)(n),
                                    x = null != i ? (V.A.getGuild(i)?.name ?? null) : null,
                                    S = U.intl.formatToPlainString(M.default.lDV3VN, { projectName: e });
                                function m(e) {
                                    u.current && a(e);
                                }
                                function p(e, t, n, l) {
                                    m({
                                        kind: "running",
                                        title: S,
                                        subtitle: ej(A, t, n),
                                        steps: (0, et.h)(ex(A, n, j), e, l),
                                    });
                                }
                                async function h(t, n, i, r) {
                                    if ((p(3, n, i), !u.current || !f())) return;
                                    let a = l ?? 260 * !$.Ay.useReducedMotion;
                                    (await (a <= 0
                                        ? Promise.resolve()
                                        : new Promise((e) => {
                                              setTimeout(e, a);
                                          })),
                                        u.current &&
                                            f() &&
                                            o.current({ projectId: t, name: e, guildId: n, destination: r }));
                                }
                                p(0, i, x);
                                let P = await t.confirm(i, s ? { name: e, copy: !0 } : { name: e });
                                if (!f()) return P;
                                if (null == P) return (m({ kind: "form" }), null);
                                if (!P.ok) return (m({ kind: "form" }), P);
                                let { projectId: C, guildId: I } = P,
                                    k = null != I ? (V.A.getGuild(I)?.name ?? null) : null,
                                    _ = (function (e, t, n) {
                                        let l = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "",
                                            i = l.trim();
                                        return (0, G.Zz)(e, n)
                                            ? ((0, D.u6)(t),
                                              (0, R.cb)(t, i, Z(e.name, null != n ? "added" : "removed", i)))
                                            : ("" !== i && (0, z.dv)(t, i), Promise.resolve(!0));
                                    })(n, C, i, d);
                                (y || null == I || ev(C, n.id), p(1, I, k));
                                let T = await (function (e, t) {
                                    function n() {
                                        let t = en.A.getFailure(e);
                                        return null != t
                                            ? { ok: !1, reason: t }
                                            : en.A.isSetupCompleted(e) ||
                                                (!(en.A.isStarting(e) || null != en.A.getSetupStartedAt(e)) &&
                                                    w.Ay.getIntegrationStatus(e)?.preview_ready === !0)
                                              ? { ok: !0 }
                                              : null;
                                    }
                                    let l = n();
                                    if (null != l) return Promise.resolve(l);
                                    let i = en.A.getSetupStage(e);
                                    return (
                                        null != i && t(i),
                                        new Promise((l) => {
                                            let r = i,
                                                a = null != en.A.getSetupStartedAt(e),
                                                u = (e) => {
                                                    (clearTimeout(s),
                                                        en.A.removeChangeListener(o),
                                                        w.Ay.removeChangeListener(o),
                                                        l(e));
                                                },
                                                s = setTimeout(() => u({ ok: !0 }), a ? 45e3 : 3e4),
                                                o = () => {
                                                    a ||
                                                        null == en.A.getSetupStartedAt(e) ||
                                                        ((a = !0),
                                                        clearTimeout(s),
                                                        (s = setTimeout(() => u({ ok: !0 }), 45e3)));
                                                    let l = en.A.getSetupStage(e);
                                                    null != l && l !== r && ((r = l), t(l));
                                                    let i = n();
                                                    null != i && u(i);
                                                };
                                            (en.A.addChangeListener(o), w.Ay.addChangeListener(o));
                                        })
                                    );
                                })(C, (e) => {
                                    "preparing" === e && p(1, I, k, U.intl.string(M.default.rwUuys));
                                });
                                if (!f()) return P;
                                if (!T.ok)
                                    return (
                                        v && (0, D.MX)(C),
                                        m({
                                            kind: "failed",
                                            projectId: C,
                                            guildId: I,
                                            title: S,
                                            subtitle: ej(A, I, k),
                                            steps: (0, et.h)(ex(A, k, j), 1, void 0, 1),
                                            error: U.intl.formatToPlainString(M.default.Up6Ssw, { reason: T.reason }),
                                        }),
                                        P
                                    );
                                v && (0, D.E8)(C, _);
                                let E = null != I && !1 === en.A.getSourceLive(C);
                                if ("copy" !== A || E) return (E && y && ev(C, n.id), await h(C, I, k, null), P);
                                if ((p(2, I, k), null != I)) {
                                    let e = await (async function (e, t, n, l) {
                                        let i,
                                            r = ee.default.getId();
                                        function a() {
                                            return ee.default.getId() === r;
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
                                            !(await ev(e, n)) ||
                                            !a() ||
                                            null != (0, es.Zu)(w.Ay.getIntegrationStatus(e))
                                        )
                                            return null;
                                        if (!(0, es.Qq)(w.Ay.getIntegrationStatus(e)) && ey(e)) {
                                            l?.onConsentWaiting?.(!0);
                                            try {
                                                if ((await (0, ec.vL)(e, t)) !== "approved") return null;
                                            } catch {
                                                return null;
                                            } finally {
                                                l?.onConsentWaiting?.(!1);
                                            }
                                            if (!a() || ey(e)) return null;
                                        }
                                        try {
                                            let t = await (0, eo.TV)(e);
                                            i = !0 === t.ok ? null : (0, ed.A)(t);
                                        } catch (e) {
                                            i = e instanceof Error ? e.message : U.intl.string(M.default.gMWZeG);
                                        }
                                        if (!a()) return null;
                                        if (null != i)
                                            return (
                                                ei.h.dispatch({
                                                    type: "CONJURE_PROJECT_PUBLISH_FAILED",
                                                    projectId: e,
                                                    message: i,
                                                }),
                                                null
                                            );
                                        try {
                                            await (0, eu.tZ)(e, { isPreview: !1 });
                                        } catch {}
                                        return { appChannelId: await (0, ec.T3)(e, t) };
                                    })(C, I, n.id, {
                                        onPreviewWaiting: (e) =>
                                            p(e ? 1 : 2, I, k, e ? U.intl.string(M.default.rwUuys) : void 0),
                                        onConsentWaiting: (e) =>
                                            p(2, I, k, e ? U.intl.string(M.default.JZWWkt) : void 0),
                                    });
                                    if (!f()) return P;
                                    let t = null != e ? eA(C, I, e.appChannelId) : null;
                                    return (await h(C, I, k, t), P);
                                }
                                if (
                                    (await (async function (e, t, n) {
                                        function l() {
                                            return ee.default.getId() === n;
                                        }
                                        try {
                                            await (0, b.U1)(e);
                                        } catch {}
                                        if (!l()) return;
                                        let i = (0, el.k)(t);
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
                                                                  en.A.removeChangeListener(i),
                                                                  t(e));
                                                          },
                                                          i = () => {
                                                              if (null != en.A.getFailure(e)) return void l(null);
                                                              let t = n();
                                                              null != t && l(t);
                                                          },
                                                          r = setTimeout(() => l(w.Ay.getProject(e) ?? null), 15e3);
                                                      (w.Ay.addChangeListener(i), en.A.addChangeListener(i));
                                                  });
                                        })(e, !0);
                                        l() &&
                                            i &&
                                            null != r &&
                                            (0, el.k)(r) &&
                                            (await (0, Y.yO)((0, K.un)(r.application_id, { force: !0 })),
                                            l() && (0, el.D)(r.application_id, !0));
                                    })(C, n, g),
                                    !f())
                                )
                                    return P;
                                let L = eA(C, null);
                                return (await h(C, null, null, L), P);
                            } finally {
                                s.current = !1;
                            }
                        },
                        [t, l],
                    ),
                }
            );
        })({
            remix: eZ,
            onComplete: i.useCallback(
                (e) => {
                    let n = (0, j.Vd)(eR.current),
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
                                    : eT(e.projectId, e.guildId);
                            },
                        }));
                },
                [C, t],
            ),
        }),
        { phase: eH } = eF,
        eq = i.useMemo(
            () => (0, N.A)({ value: Q, label: U.intl.string(M.default["0Vceid"]), leading: u.AppsIcon }, T),
            [T],
        ),
        eV = eg
            ? U.intl.format(_ ? M.default["e4/NHU"] : M.default.Olyu9M, {
                  projectName: t.name,
                  warningHook: (e, t) =>
                      (0, l.jsx)(
                          s.E,
                          { tag: "span", variant: "body-xs/normal", color: "text-feedback-warning", children: e },
                          t,
                      ),
              })
            : void 0,
        eB = (0, k.A)(t),
        eX = "" !== eS.trim(),
        eJ = eX || eg,
        eQ = F(t, ew, eC, eS),
        eY = H(t, ew, eC, eS, eB),
        e$ = "running" === eH.kind,
        eK =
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
            !e$ &&
            !eN,
        e0 = (0, G.$c)(eE) && !eK,
        e1 = i.useMemo(
            () =>
                (function () {
                    let e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "";
                    return 64e3 - Math.max(Z(e, "added").length, Z(e, "removed").length) - 2;
                })(t.name),
            [t.name],
        ),
        e3 = i.useCallback(async () => {
            if (!e0) return;
            let e = await eF.start({ source: t, serverId: ew, name: eE, changes: eS, autoUpdates: eC });
            e?.ok === !1 && (eG(e.kept), (0, o.P0)({ text: e.message, variant: "critical" }));
        }, [e0, eF, t, ew, eE, eS, eC]);
    if ("running" === eH.kind)
        return (0, l.jsx)(r.d, {
            transitionState: P,
            onClose: C,
            size: "sm",
            paddingSize: "sm",
            "aria-label": eH.title,
            children: (0, l.jsx)(L.A, {
                project: t,
                title: eH.title,
                subtitle: eH.subtitle,
                steps: eH.steps,
                cardRef: eR,
            }),
        });
    if ("failed" === eH.kind)
        return (0, l.jsx)(r.d, {
            transitionState: P,
            onClose: C,
            size: "sm",
            paddingSize: "sm",
            "aria-label": eH.title,
            children: (0, l.jsx)(L.A, {
                project: t,
                title: eH.title,
                subtitle: eH.subtitle,
                steps: eH.steps,
                error: eH.error,
                actions: [
                    {
                        text: U.intl.string(U.t.cpT0Cq),
                        variant: "secondary",
                        onClick: () => {
                            C();
                        },
                    },
                    {
                        text: U.intl.string(M.default["3PvN9Y"]),
                        variant: "primary",
                        onClick: () => {
                            (C(), eT(eH.projectId, eH.guildId));
                        },
                    },
                ],
            }),
        });
    let e4 = null != ew && eM.length > 0,
        e5 = e4 && "permissions" === eO,
        e8 = (e) => {
            (eD("permissions" === e ? "forward" : "back"), eW(e));
        },
        e6 = (function (e) {
            let { autoPublishes: t, keepsUpdates: n, serverId: l, changesType: i, hasChanges: r = !1 } = e;
            return t
                ? U.intl.string(null != l ? M.default.eayJhs : M.default.HC4Z7C)
                : n
                  ? U.intl.string(M.default.XWgAfc)
                  : U.intl.string(i && !r ? M.default["9GD0lR"] : M.default["xMU5+Y"]);
        })({ autoPublishes: eY, keepsUpdates: eQ, serverId: ew, changesType: eg, hasChanges: eX }),
        e2 = U.intl.string(M.default.LhVLqL),
        e7 = U.intl.string(M.default["6qjRAz"]);
    return (0, l.jsx)(a.a, {
        transitionState: P,
        onClose: C,
        title: U.intl.string(M.default.XWgAfc),
        size: "md",
        notice: eK ? { message: U.intl.string(M.default["lh+h/p"]), type: "warning", role: "status" } : void 0,
        actions: [
            e5
                ? { text: U.intl.string(U.t["13/7kX"]), variant: "secondary", onClick: () => e8("details") }
                : { text: U.intl.string(U.t["ETE/oC"]), variant: "secondary", onClick: C },
            e4 && !e5
                ? {
                      text: U.intl.string(U.t.PDTjLN),
                      variant: "primary",
                      onClick: () => e8("permissions"),
                      disabled: !e0 || eU,
                  }
                : { text: e6, variant: "primary", onClick: e3, disabled: !e0 || eU },
        ],
        children: (0, l.jsx)(
            "div",
            {
                className: null == ez ? void 0 : "forward" === ez ? e_.sY : e_.aX,
                children:
                    e5 && null != ea
                        ? (0, l.jsxs)(d.B, {
                              gap: 16,
                              children: [
                                  (0, l.jsx)(s.E, {
                                      variant: "body-md/normal",
                                      color: "text-subtle",
                                      children: U.intl.formatToPlainString(M.default["j6ScA+"], {
                                          projectName: eE.trim(),
                                          server: ea.name,
                                      }),
                                  }),
                                  (0, l.jsx)(c.D, {
                                      label: U.intl.string(M.default.BQlj3j),
                                      children: (e) => (0, l.jsx)(E, { permissions: eM, "aria-labelledby": e.labelId }),
                                  }),
                              ],
                          })
                        : (0, l.jsxs)(d.B, {
                              gap: 24,
                              children: [
                                  (0, l.jsx)(s.E, {
                                      variant: "body-md/normal",
                                      color: "text-subtle",
                                      children: U.intl.format(M.default["aR/jb7"], {
                                          projectName: t.name,
                                          projectHook: (e, n) =>
                                              (0, l.jsxs)(
                                                  "span",
                                                  {
                                                      className: e_.sP,
                                                      children: [
                                                          (0, l.jsx)(I.A, {
                                                              project: t,
                                                              size: "header",
                                                              className: e_.pI,
                                                          }),
                                                          (0, l.jsx)(s.E, {
                                                              tag: "span",
                                                              variant: "body-md/medium",
                                                              color: "text-strong",
                                                              className: e_.VZ,
                                                              children: e,
                                                          }),
                                                      ],
                                                  },
                                                  n,
                                              ),
                                      }),
                                  }),
                                  (0, l.jsx)(g.f, {
                                      label: U.intl.string(M.default["deAv/Y"]),
                                      placeholder: U.intl.string(M.default["vhUp/8"]),
                                      value: eS,
                                      onChange: eP,
                                      maxLength: e1,
                                      rows: 3,
                                  }),
                                  (0, l.jsxs)("div", {
                                      className: e_.wP,
                                      children: [
                                          (0, l.jsxs)("div", {
                                              className: e_.QI,
                                              children: [
                                                  (0, l.jsx)(s.E, {
                                                      variant: "body-md/medium",
                                                      color: "text-strong",
                                                      "aria-hidden": !0,
                                                      children: e2,
                                                  }),
                                                  (0, l.jsx)(f.m, {
                                                      text: e7,
                                                      asContainer: !0,
                                                      ariaHidden: !0,
                                                      children: (0, l.jsx)(m.vN, {
                                                          children: (0, l.jsx)("span", {
                                                              className: e_.pq,
                                                              role: "img",
                                                              "aria-label": e7,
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
                                              className: e_.gx,
                                              children: (0, l.jsx)(h.d, {
                                                  label: e2,
                                                  hideLabel: !0,
                                                  checked: eC && !eJ,
                                                  disabled: eJ,
                                                  onChange: eI,
                                              }),
                                          }),
                                      ],
                                  }),
                                  (0, l.jsx)(y.k, {
                                      label: U.intl.string(M.default["7gI+sw"]),
                                      value: eE,
                                      onChange: eL,
                                      maxLength: 128,
                                      fullWidth: !0,
                                  }),
                                  (0, l.jsx)(v.Z, {
                                      selectionMode: "single",
                                      label: U.intl.string(M.default["maL0+X"]),
                                      description: U.intl.formatToPlainString(
                                          _ ? M.default.y16i9W : M.default["NG/E0J"],
                                          { projectName: t.name },
                                      ),
                                      helperText: eV,
                                      options: eq,
                                      value: er,
                                      onSelectionChange: eh,
                                      fullWidth: !0,
                                  }),
                              ],
                          }),
            },
            e5 ? "permissions" : "details",
        ),
    });
}
