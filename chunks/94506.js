n.d(t, { default: () => eM });
var l = n(477900),
    i = n(582128),
    r = n(855986),
    a = n(234103),
    u = n(765178),
    s = n(858899),
    o = n(834730),
    d = n(315629),
    c = n(20742),
    g = n(707554),
    f = n(534514),
    m = n(683071),
    p = n(825484),
    h = n(43990),
    v = n(103557),
    y = n(331322),
    A = n(452027),
    j = n(976860),
    x = n(100663),
    b = n(812081),
    w = n(631030),
    S = n(995377),
    P = n(605106);
n(245001);
var C = n(233470),
    I = n(260498),
    k = n(899434),
    _ = n(984405),
    E = n(751841),
    N = n(845079),
    T = n(231483),
    L = n(532076);
function D(e) {
    let { permissions: t, "aria-labelledby": n } = e;
    return (0, l.jsx)("ul", {
        className: L.p,
        "aria-labelledby": n,
        children: t.map((e) =>
            (0, l.jsxs)(
                "li",
                {
                    className: L.n,
                    children: [
                        (0, l.jsx)(T.ShieldIcon, { size: "xs", color: "currentColor", "aria-hidden": !0 }),
                        (0, l.jsx)(o.E, { variant: "body-sm/medium", color: "text-strong", children: e }),
                    ],
                },
                e,
            ),
        ),
    });
}
var G = n(736393),
    M = n(661106),
    O = n(951178),
    z = n(215380),
    F = n(146587);
let U = /[\uD800-\uDBFF]$/;
function $(e) {
    return F.intl.formatToPlainString(z.default.F6fHag, { projectName: e });
}
function R(e, t) {
    return e.length <= t ? e : e.slice(0, t).replace(U, "").trimEnd();
}
n(932967);
var W = n(596556),
    Z = n(533835),
    q = n(624048),
    B = n(141227);
function H(e, t) {
    let n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "",
        l = (e ?? "").trim(),
        i = F.intl.formatToPlainString("added" === t ? z.default.nN91Bk : z.default.S7cmxq, {
            projectName: "" !== l ? l : "this app",
        }),
        r = n.trim();
    return "" === r
        ? i
        : `${i}

${r}`;
}
function X(e, t, n) {
    let l = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "";
    return n && "" === l.trim() && !(0, M.Zz)(e, t);
}
n(321073);
var V = n(945810),
    J = n(71393),
    Y = n(576705),
    K = n(711014),
    Q = n(246338);
let ee = "library";
var et = n(51906),
    en = n(775602),
    el = n(382483),
    ei = n(46653),
    er = n(487159),
    ea = n(894443),
    eu = n(383134),
    es = n(73153),
    eo = n(426035),
    ed = n(238490),
    ec = n(664619),
    eg = n(814662),
    ef = n(962998),
    em = n(868193),
    ep = n(738604),
    eh = n(485845),
    ev = n(587895);
function ey(e) {
    let t = I.Ay.getProject(e);
    return null == t || (0, O.O8)(t) || null == t.guild_id ? null : t.application_id;
}
function eA(e) {
    let t = ey(e);
    if (null == t) return I.Ay.getIntegrationStatus(e)?.approvable_bot_permissions ?? null;
    let n = ev.A.isHydrated(t) ? ev.A.getApplication(t) : null;
    if (null == n) return null;
    let l = n.integrationTypesConfig?.[eh.b.GUILD_INSTALL]?.oauth2InstallParams ?? n.installParams,
        i = l?.permissions;
    return null != i && /^\d+$/.test(i) ? i : "0";
}
var ej = n(652215);
function ex(e) {
    let t = I.Ay.getIntegrationStatus(e);
    return (0, ed.Qg)({
        installScope: I.Ay.getProject(e)?.install_scope ?? null,
        previewReady: t?.preview_ready === !0,
        integrationInstalled: t?.integration_installed ?? null,
        botPermissionsChanged: t?.bot_permissions_changed === !0,
    });
}
async function eb(e, t) {
    try {
        await (0, C.U1)(e);
        let n = (0, eg.Zu)(I.Ay.getIntegrationStatus(e)),
            l = eA(t),
            i = null == n || null == l ? null : (0, eg.JV)(n, l);
        return (null != i && (await (0, C.rj)(e, i)), !0);
    } catch {
        return !1;
    }
}
function ew(e, t) {
    let n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
        l = I.Ay.getProject(e),
        i = null != t ? J.A.getGuild(t) : null;
    return (function (e) {
        let { project: t, guildId: n, appChannelId: l, canManageGuild: i = !1, canOpenOverlay: r = !1 } = e;
        if (null != n && null != l) return { type: "app_channel", guildId: n, channelId: l };
        let a = t?.supported_surfaces ?? [];
        return null != t && a.includes(O.q7.PROFILE_WIDGET)
            ? { type: "profile_widget", ...(null != n ? { guildId: n } : {}), applicationId: t.application_id }
            : null != t && a.includes(O.q7.BOT)
              ? { type: "bot_dm", botUserId: (0, eo.Du)(t) }
              : null != n && a.includes(O.q7.AUTOMOD) && i
                ? { type: "automod", guildId: n }
                : r && null != t && a.includes(O.q7.OVERLAY)
                  ? { type: "overlay" }
                  : null;
    })({
        project: l,
        guildId: t,
        appChannelId: n,
        canManageGuild: null != i && Y.A.can(ej.xBc.MANAGE_GUILD, i),
        canOpenOverlay: (0, k.de)(),
    });
}
function eS(e, t, n) {
    return "convert" === e
        ? null == t
            ? F.intl.string(z.default["2TH5KD"])
            : null != n
              ? F.intl.formatToPlainString(z.default["ic4+9u"], { server: n })
              : F.intl.string(z.default["5hZZcU"])
        : "customize" === e
          ? F.intl.string(z.default.nPHAZU)
          : null != n
            ? F.intl.formatToPlainString(z.default["4PdfX/"], { server: n })
            : F.intl.string(z.default.JdEug0);
}
function eP(e, t, n) {
    let l;
    return (
        (l =
            "convert" === e
                ? F.intl.string(z.default.OiqZcK)
                : "customize" === e
                  ? F.intl.string(z.default.f18FQe)
                  : null != t
                    ? F.intl.formatToPlainString(z.default.kixDyu, { server: t })
                    : F.intl.string(n ? z.default.FUZyEf : z.default["9oa9Om"])),
        [F.intl.string(z.default.hnnqud), F.intl.string(z.default.b4zSWD), l]
    );
}
function eC(e, t) {
    function n() {
        let t = ea.A.getFailure(e);
        return null != t
            ? { ok: !1, reason: t }
            : ea.A.isSetupCompleted(e) ||
                (!(ea.A.isStarting(e) || null != ea.A.getSetupStartedAt(e)) &&
                    I.Ay.getIntegrationStatus(e)?.preview_ready === !0)
              ? { ok: !0 }
              : null;
    }
    let l = n();
    if (null != l) return Promise.resolve(l);
    let i = ea.A.getSetupStage(e);
    return (
        null != i && t(i),
        new Promise((l) => {
            let r = i,
                a = null != ea.A.getSetupStartedAt(e),
                u = (e) => {
                    (clearTimeout(s), ea.A.removeChangeListener(o), I.Ay.removeChangeListener(o), l(e));
                },
                s = setTimeout(() => u({ ok: !0 }), a ? 45e3 : 3e4),
                o = () => {
                    a ||
                        null == ea.A.getSetupStartedAt(e) ||
                        ((a = !0), clearTimeout(s), (s = setTimeout(() => u({ ok: !0 }), 45e3)));
                    let l = ea.A.getSetupStage(e);
                    null != l && l !== r && ((r = l), t(l));
                    let i = n();
                    null != i && u(i);
                };
            (ea.A.addChangeListener(o), I.Ay.addChangeListener(o));
        })
    );
}
var eI = n(627363),
    ek = n(625180),
    e_ = n(457827),
    eE = n(373677),
    eN = n(754027),
    eT = n(165610);
function eL(e) {
    let t = e.preview_application_id;
    if (null == t) return () => void 0;
    let n = (0, eE.PH)(null, (0, eE.hR)(e.preview_supported_surfaces)),
        l = (0, eE.hH)(null, n, e.remix_preview?.preview_app_channels ?? []),
        i = (0, eN.Op)((0, eN.jS)(e), n, l);
    return (
        ek.A.launchFrame({
            applicationId: t,
            surface: i,
            launch: null == l ? void 0 : { customId: l },
            showErrorModal: !1,
        }).catch(() => void 0),
        () => (0, e_.r)((0, eT.VA)(t, i))
    );
}
var eD = n(561580);
function eG(e, t) {
    (0, j.pX)(null != t ? (0, E.Oj)(t, e) : (0, E.hU)(e), { state: { conjureEntryPoint: "remix" } });
}
function eM(e) {
    let { project: t, currentGuildId: n, shareTicket: j, transitionState: E, onClose: T } = e,
        {
            guilds: L,
            destination: O,
            destinationGuild: U,
            changesType: eo,
            setDestination: ed,
        } = (function (e, t) {
            let [n, l] = i.useState(null),
                a = (0, r.yK)(
                    [K.Ay, J.A, Y.A, V.Bt],
                    () => {
                        let e = [];
                        for (let n of K.Ay.getFlattenedGuildIds()) {
                            let l = J.A.getGuild(n);
                            null != l && (0, Q.sM)(l, t) && e.push(l);
                        }
                        return e;
                    },
                    [t],
                ),
                u = null != n && n !== ee ? (a.find((e) => e.id === n) ?? null) : null,
                s = "guild" === e.install_scope ? (0 === a.length ? ee : null) : ee,
                o = n === ee ? ee : (u?.id ?? s),
                d = null != o && o !== ee ? u : null,
                c = d?.id ?? null;
            return {
                guilds: a,
                destination: o,
                destinationGuild: d,
                changesType: null != o && (0, M.Zz)(e, c),
                setDestination: l,
            };
        })(t, "ConjureRemixModal"),
        eh = U?.id ?? null,
        ek = null != O,
        { owner: e_ } = (0, w.A)(t, !0),
        [eE, eN] = i.useState(null),
        eT = null != eE && eE.serverId === eh;
    (i.useEffect(() => {
        "unattempted" === I.Ay.getOwnedProjectsFetchState() && (0, C.listMyProjects)();
    }, []),
        i.useEffect(() => {
            null != eh && eh !== t.guild_id && "unattempted" === I.Ay.getGuildProjectsFetchState(eh) && (0, C.EY)(eh);
        }, [t.guild_id, eh]));
    let eM = (0, r.bG)(
            [I.Ay],
            () =>
                ek &&
                !eT &&
                (function (e, t, n) {
                    let l = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [],
                        i = e.name.trim().toLocaleLowerCase();
                    return (
                        "" !== i &&
                        ((null != t && e.guild_id === t) ||
                            (null != t
                                ? [...n.filter((e) => e.guild_id === t), ...l]
                                : n.filter((e) => null == e.guild_id)
                            ).some((e) => e.name.trim().toLocaleLowerCase() === i))
                    );
                })(t, eh, I.Ay.getOwnedProjects(), null != eh ? I.Ay.getSharedProjects(eh) : []),
            [ek, eT, t, eh],
        ),
        eO = i.useMemo(
            () =>
                eT
                    ? eE.name
                    : (function (e) {
                          let t = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
                              n = e.trim();
                          if (!t) return R(n, 128);
                          let l = Math.max(0, 128 - $("").length);
                          return $(R(n, l));
                      })(t.name, eM),
            [eT, eE, t.name, eM],
        ),
        ez = eo ? F.intl.string(null != U ? z.default.q0sZ1o : z.default.A7bjPh) : null;
    i.useEffect(() => {
        null != ez && u.O.announce(ez, "polite");
    }, [ez]);
    let [eF, eU] = i.useState(""),
        { permissions: e$, loading: eR } = (function (e) {
            let t = (0, r.bG)([I.Ay], () => ey(e), [e]),
                [n, l] = i.useState(null);
            i.useEffect(() => {
                if (null == t) return;
                let e = !0;
                return (
                    !(async function (t) {
                        try {
                            await eI.Ay.fetchApplications([t], !1);
                        } catch {
                            e && l(t);
                        }
                    })(t),
                    () => {
                        e = !1;
                    }
                );
            }, [t]);
            let a = (0, r.bG)(
                    [ev.A],
                    () => null != t && t !== n && !ev.A.isHydrated(t) && !ev.A.didFetchingApplicationFail(t),
                    [t, n],
                ),
                u = (0, r.bG)(
                    [I.Ay],
                    () => null == t && null != I.Ay.getProject(e) && null == I.Ay.getIntegrationStatus(e),
                    [e, t],
                ),
                [s, o] = i.useState(null);
            i.useEffect(() => {
                if (!u) return;
                let t = !0;
                return (
                    !(async function () {
                        try {
                            await (0, C.U1)(e);
                        } catch {
                            t && o(e);
                        }
                    })(),
                    () => {
                        t = !1;
                    }
                );
            }, [e, u]);
            let d = (0, r.bG)([I.Ay, ev.A], () => eA(e), [e]);
            return {
                permissions: i.useMemo(() => (null == d ? [] : (0, eg.PR)(d)), [d]),
                loading: a || (u && s !== e),
            };
        })(t.id),
        [eW, eZ] = i.useState("overview"),
        [eq, eB] = i.useState("copy"),
        [eH, eX] = i.useState(null),
        eV = i.useRef(null),
        eJ = i.useMemo(() => (0, M.yG)(t, eL, j), [t, j]);
    i.useEffect(() => () => eJ.dismiss(), [eJ]);
    let eY = (function (e) {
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
                            let g = ei.default.getId();
                            function f() {
                                return ei.default.getId() === g;
                            }
                            try {
                                let e = r.trim(),
                                    s = X(n, i, c, d),
                                    v = (function (e, t, n) {
                                        let l = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "",
                                            i =
                                                arguments.length > 4 && void 0 !== arguments[4]
                                                    ? arguments[4]
                                                    : (0, Z.o)(e);
                                        return !!X(e, t, n, l) && (null == t || i);
                                    })(n, i, c, d),
                                    y = (0, M.Zz)(n, i),
                                    A = v ? "copy" : y ? "convert" : "customize",
                                    j = "copy" === A && null == i && (0, eu.k)(n),
                                    x = null != i ? (J.A.getGuild(i)?.name ?? null) : null,
                                    b = F.intl.formatToPlainString(z.default.lDV3VN, { projectName: e });
                                function m(e) {
                                    u.current && a(e);
                                }
                                function p(e, t, n, l) {
                                    m({
                                        kind: "running",
                                        title: b,
                                        subtitle: eS(A, t, n),
                                        steps: (0, er.h)(eP(A, n, j), e, l),
                                    });
                                }
                                async function h(t, n, i, r) {
                                    if ((p(3, n, i), !u.current || !f())) return;
                                    let a = l ?? 260 * !en.Ay.useReducedMotion;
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
                                let w = await t.confirm(i, s ? { name: e, copy: !0 } : { name: e });
                                if (!f()) return w;
                                if (null == w) return (m({ kind: "form" }), null);
                                if (!w.ok) return (m({ kind: "form" }), w);
                                let { projectId: S, guildId: P } = w,
                                    k = null != P ? (J.A.getGuild(P)?.name ?? null) : null,
                                    _ = (function (e, t, n) {
                                        let l = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "",
                                            i = l.trim();
                                        return (0, M.Zz)(e, n)
                                            ? ((0, q.u6)(t),
                                              (0, B.cb)(t, i, H(e.name, null != n ? "added" : "removed", i)))
                                            : ("" !== i && (0, W.dv)(t, i), Promise.resolve(!0));
                                    })(n, S, i, d);
                                if ((v || null == P || eb(S, n.id), "copy" !== A))
                                    return (
                                        y &&
                                            (async function (e, t, n) {
                                                let l = await eC(e, () => void 0);
                                                ei.default.getId() === n && (l.ok ? (0, q.E8)(e, t) : (0, q.MX)(e));
                                            })(S, _, g),
                                        u.current &&
                                            f() &&
                                            o.current({ projectId: S, name: e, guildId: P, destination: null }),
                                        w
                                    );
                                p(1, P, k);
                                let E = await eC(S, (e) => {
                                    "preparing" === e && p(1, P, k, F.intl.string(z.default.rwUuys));
                                });
                                if (!f()) return w;
                                if (!E.ok)
                                    return (
                                        m({
                                            kind: "failed",
                                            projectId: S,
                                            guildId: P,
                                            title: b,
                                            subtitle: eS(A, P, k),
                                            steps: (0, er.h)(eP(A, k, j), 1, void 0, 1),
                                            error: F.intl.formatToPlainString(z.default.Up6Ssw, { reason: E.reason }),
                                        }),
                                        w
                                    );
                                if (null != P && !1 === ea.A.getSourceLive(S))
                                    return (eb(S, n.id), await h(S, P, k, null), w);
                                if ((p(2, P, k), null != P)) {
                                    let e = await (async function (e, t, n, l) {
                                        let i,
                                            r = ei.default.getId();
                                        function a() {
                                            return ei.default.getId() === r;
                                        }
                                        if (I.Ay.getIntegrationStatus(e)?.preview_ready !== !0) {
                                            var u;
                                            l?.onPreviewWaiting?.(!0);
                                            let t = await ((u = l?.signal),
                                            I.Ay.getIntegrationStatus(e)?.preview_ready === !0
                                                ? Promise.resolve(!0)
                                                : u?.aborted === !0
                                                  ? Promise.resolve(!1)
                                                  : new Promise((t) => {
                                                        let n = (e) => {
                                                                (clearTimeout(r),
                                                                    I.Ay.removeChangeListener(l),
                                                                    u?.removeEventListener("abort", i),
                                                                    t(e));
                                                            },
                                                            l = () => {
                                                                I.Ay.getIntegrationStatus(e)?.preview_ready === !0 &&
                                                                    n(!0);
                                                            },
                                                            i = () => n(!1),
                                                            r = setTimeout(
                                                                () =>
                                                                    n(
                                                                        I.Ay.getIntegrationStatus(e)?.preview_ready ===
                                                                            !0,
                                                                    ),
                                                                45e3,
                                                            );
                                                        (I.Ay.addChangeListener(l),
                                                            u?.addEventListener("abort", i, { once: !0 }),
                                                            (async () => {
                                                                try {
                                                                    await (0, C.U1)(e);
                                                                } catch {}
                                                                l();
                                                            })());
                                                    }));
                                            if ((l?.onPreviewWaiting?.(!1), !t || !a())) return null;
                                        }
                                        if (
                                            !(await eb(e, n)) ||
                                            !a() ||
                                            null != (0, eg.Zu)(I.Ay.getIntegrationStatus(e))
                                        )
                                            return null;
                                        if (!(0, eg.Qq)(I.Ay.getIntegrationStatus(e)) && ex(e)) {
                                            l?.onConsentWaiting?.(!0);
                                            try {
                                                if ((await (0, ep.vL)(e, t)) !== "approved") return null;
                                            } catch {
                                                return null;
                                            } finally {
                                                l?.onConsentWaiting?.(!1);
                                            }
                                            if (!a() || ex(e)) return null;
                                        }
                                        try {
                                            let t = await (0, ef.TV)(e);
                                            i = !0 === t.ok ? null : (0, em.A)(t);
                                        } catch (e) {
                                            i = e instanceof Error ? e.message : F.intl.string(z.default.gMWZeG);
                                        }
                                        if (!a()) return null;
                                        if (null != i)
                                            return (
                                                es.h.dispatch({
                                                    type: "CONJURE_PROJECT_PUBLISH_FAILED",
                                                    projectId: e,
                                                    message: i,
                                                }),
                                                null
                                            );
                                        try {
                                            await (0, ec.tZ)(e, { isPreview: !1 });
                                        } catch {}
                                        return { appChannelId: await (0, ep.T3)(e, t) };
                                    })(S, P, n.id, {
                                        onPreviewWaiting: (e) =>
                                            p(e ? 1 : 2, P, k, e ? F.intl.string(z.default.rwUuys) : void 0),
                                        onConsentWaiting: (e) =>
                                            p(2, P, k, e ? F.intl.string(z.default.JZWWkt) : void 0),
                                    });
                                    if (!f()) return w;
                                    let t = null != e ? ew(S, P, e.appChannelId) : null;
                                    return (await h(S, P, k, t), w);
                                }
                                if (
                                    (await (async function (e, t, n) {
                                        function l() {
                                            return ei.default.getId() === n;
                                        }
                                        try {
                                            await (0, C.U1)(e);
                                        } catch {}
                                        if (!l()) return;
                                        let i = (0, eu.k)(t);
                                        if (!(i || (t.supported_surfaces?.length ?? 0) > 0)) return;
                                        let r = await (function (e, t) {
                                            function n() {
                                                let n = I.Ay.getProject(e);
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
                                                                  I.Ay.removeChangeListener(i),
                                                                  ea.A.removeChangeListener(i),
                                                                  t(e));
                                                          },
                                                          i = () => {
                                                              if (null != ea.A.getFailure(e)) return void l(null);
                                                              let t = n();
                                                              null != t && l(t);
                                                          },
                                                          r = setTimeout(() => l(I.Ay.getProject(e) ?? null), 15e3);
                                                      (I.Ay.addChangeListener(i), ea.A.addChangeListener(i));
                                                  });
                                        })(e, !0);
                                        l() &&
                                            i &&
                                            null != r &&
                                            (0, eu.k)(r) &&
                                            (await (0, et.yO)((0, el.un)(r.application_id, { force: !0 })),
                                            l() && (0, eu.D)(r.application_id, !0));
                                    })(S, n, g),
                                    !f())
                                )
                                    return w;
                                let N = ew(S, null);
                                return (await h(S, null, null, N), w);
                            } finally {
                                s.current = !1;
                            }
                        },
                        [t, l],
                    ),
                }
            );
        })({
            remix: eJ,
            onComplete: i.useCallback(
                (e) => {
                    let n = (0, b.Vd)(eV.current),
                        l = I.Ay.getProject(e.projectId) ?? t;
                    (T(),
                        (0, b.HW)({
                            project: l,
                            label: e.name,
                            target: (0, b.TW)(e.guildId),
                            sourceRect: n,
                            onLanded: () => {
                                null != e.destination
                                    ? (0, k.D5)(e.destination, { transitionToGuildFirst: !0 })
                                    : eG(e.projectId, e.guildId);
                            },
                        }));
                },
                [T, t],
            ),
        }),
        { phase: eK } = eY,
        eQ = "running" === eK.kind,
        e0 =
            0 ===
                (i.useEffect(() => {
                    (0, C.b8)();
                }, []),
                (0, r.bG)([I.Ay], () => {
                    let e = I.Ay.getMaxProjects();
                    return null != e && I.Ay.hasFetchedOwnedProjects()
                        ? Math.max(0, e - I.Ay.getOwnedProjects().length)
                        : null;
                })) &&
            !eQ &&
            !eT,
        e1 = ek && (0, M.$c)(eO) && !e0,
        e3 = i.useMemo(
            () =>
                (function () {
                    let e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "";
                    return 64e3 - Math.max(H(e, "added").length, H(e, "removed").length) - 2;
                })(t.name),
            [t.name],
        ),
        e5 = i.useCallback(() => {
            null != e_ &&
                (T(), (0, x.openUserProfileModal)({ userId: e_.id, guildId: n ?? void 0, appContext: ej.BRT.APP }));
        }, [n, T, e_]),
        e4 = null == O ? null : (eh ?? "user"),
        e6 = i.useCallback((e) => ed("user" === e ? ee : e), [ed]),
        e8 = i.useCallback(
            async (e) => {
                if (!e1) return;
                let n = "copy" === e,
                    l = await eY.start({ source: t, serverId: eh, name: eO, changes: n ? "" : eF, autoUpdates: n });
                l?.ok === !1 &&
                    (eN(l.kept ? { serverId: eh, name: eO } : null),
                    (0, s.P0)({ text: l.message, variant: "critical" }));
            },
            [e1, eY, t, eh, eO, eF],
        );
    if ("running" === eK.kind)
        return (0, l.jsx)(a.d, {
            transitionState: E,
            onClose: T,
            size: "sm",
            paddingSize: "sm",
            "aria-label": eK.title,
            children: (0, l.jsx)(G.A, {
                project: t,
                title: eK.title,
                subtitle: eK.subtitle,
                steps: eK.steps,
                cardRef: eV,
            }),
        });
    if ("failed" === eK.kind)
        return (0, l.jsx)(a.d, {
            transitionState: E,
            onClose: T,
            size: "sm",
            paddingSize: "sm",
            "aria-label": eK.title,
            children: (0, l.jsx)(G.A, {
                project: t,
                title: eK.title,
                subtitle: eK.subtitle,
                steps: eK.steps,
                error: eK.error,
                actions: [
                    {
                        text: F.intl.string(F.t.cpT0Cq),
                        variant: "secondary",
                        onClick: () => {
                            T();
                        },
                    },
                    {
                        text: F.intl.string(z.default["3PvN9Y"]),
                        variant: "primary",
                        onClick: () => {
                            (T(), eG(eK.projectId, eK.guildId));
                        },
                    },
                ],
            }),
        });
    let e7 = null != eh && e$.length > 0,
        e2 = "permissions" !== eW || e7 ? eW : "overview",
        e9 = (e, t) => {
            (eX(t), eZ(e));
        },
        te = (e) => {
            if (e1 && !eR) {
                if (e7) {
                    (eB(e), e9("permissions", "forward"));
                    return;
                }
                e8(e);
            }
        },
        tt = F.intl.string(z.default.YvPDPG),
        tn = F.intl.string(z.default.HIEWCZ),
        tl = F.intl.string(z.default["ttKjC/"]),
        ti =
            "customize" === e2
                ? `${tn}: ${t.name}`
                : "permissions" === e2
                  ? F.intl.string(z.default.XWgAfc)
                  : `${tt}: ${t.name}`,
        tr = null == eH ? void 0 : "forward" === eH ? eD.sY : eD.aX,
        ta = "permissions" !== e2,
        tu = (0, l.jsxs)("div", {
            className: eD._L,
            children: [
                (0, l.jsx)(N.A, { project: t, size: "card" }),
                (0, l.jsxs)("div", {
                    className: eD.nl,
                    children: [
                        (0, l.jsx)(o.E, {
                            variant: "body-md/semibold",
                            color: "text-strong",
                            className: eD.DD,
                            children: t.name,
                        }),
                        null != e_
                            ? (0, l.jsx)(S.Ay, {
                                  creator: e_,
                                  guildId: n,
                                  surface: (0, P.X)(t, n),
                                  onOpenCreatorProfile: e5,
                                  onBeforeOpenConjure: T,
                              })
                            : null,
                    ],
                }),
            ],
        });
    return (0, l.jsx)(a.d, {
        transitionState: E,
        onClose: T,
        size: "md",
        paddingSize: "sm",
        "aria-label": ti,
        children: (0, l.jsxs)("div", {
            className: eD.Nr,
            children: [
                ta ? (0, l.jsx)(d.h, { color: "blue", className: eD.D7, "aria-hidden": !0 }) : null,
                (0, l.jsx)("div", { className: eD.b, children: (0, l.jsx)(c.s_, { shouldColorMix: ta }) }),
                (0, l.jsx)(
                    "div",
                    {
                        className: tr,
                        children: (0, l.jsx)(g.F, {
                            children:
                                "overview" === e2
                                    ? (0, l.jsxs)("div", {
                                          className: eD.nj,
                                          children: [
                                              (0, l.jsxs)("div", {
                                                  className: eD.BH,
                                                  children: [
                                                      (0, l.jsx)("div", {
                                                          className: eD.$,
                                                          children: (0, l.jsx)(f.D, {
                                                              variant: "heading-lg/semibold",
                                                              color: "text-strong",
                                                              children: tt,
                                                          }),
                                                      }),
                                                      tu,
                                                  ],
                                              }),
                                              (0, l.jsxs)("div", {
                                                  className: eD.A2,
                                                  children: [
                                                      (0, l.jsx)(o.E, {
                                                          variant: "body-sm/medium",
                                                          color: "text-strong",
                                                          children: F.intl.string(z.default.XGobu3),
                                                      }),
                                                      (0, l.jsxs)("div", {
                                                          className: eD.HP,
                                                          children: [
                                                              (0, l.jsx)(o.E, {
                                                                  variant: "body-sm/medium",
                                                                  color: "text-subtle",
                                                                  children: F.intl.string(z.default.SA8547),
                                                              }),
                                                              (0, l.jsx)(_.A, {
                                                                  target: e4,
                                                                  guilds: L,
                                                                  onChange: e6,
                                                                  position: "bottom",
                                                              }),
                                                          ],
                                                      }),
                                                      null != ez
                                                          ? (0, l.jsx)(o.E, {
                                                                variant: "body-xs/normal",
                                                                color: "text-subtle",
                                                                className: eD.xr,
                                                                children: ez,
                                                            })
                                                          : null,
                                                  ],
                                              }),
                                              e0
                                                  ? (0, l.jsx)(m.w, {
                                                        type: "warning",
                                                        role: "status",
                                                        message: F.intl.string(z.default["lh+h/p"]),
                                                    })
                                                  : null,
                                              (0, l.jsx)("div", {
                                                  className: eD.qr,
                                                  children: (0, l.jsxs)(p.e, {
                                                      justify: "end",
                                                      children: [
                                                          (0, l.jsx)(h.$, {
                                                              variant: "secondary",
                                                              text: F.intl.string(z.default.k163Pt),
                                                              disabled: !ek,
                                                              onClick: () => e9("customize", "forward"),
                                                          }),
                                                          (0, l.jsx)(h.$, {
                                                              variant: "primary",
                                                              autoFocus: ek,
                                                              text: tl,
                                                              disabled: !e1 || eR,
                                                              onClick: () => te("copy"),
                                                          }),
                                                      ],
                                                  }),
                                              }),
                                          ],
                                      })
                                    : "customize" === e2
                                      ? (0, l.jsxs)("div", {
                                            className: eD.nj,
                                            children: [
                                                (0, l.jsxs)("div", {
                                                    className: eD.BH,
                                                    children: [
                                                        (0, l.jsx)("div", {
                                                            className: eD.$,
                                                            children: (0, l.jsx)(f.D, {
                                                                variant: "heading-lg/semibold",
                                                                color: "text-strong",
                                                                children: tn,
                                                            }),
                                                        }),
                                                        tu,
                                                    ],
                                                }),
                                                (0, l.jsx)(v.f, {
                                                    label: F.intl.string(z.default["ubBv3/"]),
                                                    placeholder: F.intl.string(z.default.Da7zsg),
                                                    value: eF,
                                                    onChange: eU,
                                                    maxLength: e3,
                                                    showRemainingCharacterCount: !1,
                                                    rows: 3,
                                                }),
                                                e0
                                                    ? (0, l.jsx)(m.w, {
                                                          type: "warning",
                                                          role: "status",
                                                          message: F.intl.string(z.default["lh+h/p"]),
                                                      })
                                                    : null,
                                                (0, l.jsxs)("div", {
                                                    className: eD.Mq,
                                                    children: [
                                                        (0, l.jsx)(h.$, {
                                                            variant: "secondary",
                                                            text: F.intl.string(F.t["13/7kX"]),
                                                            onClick: () => e9("overview", "back"),
                                                        }),
                                                        (0, l.jsx)(h.$, {
                                                            variant: "primary",
                                                            text: tl,
                                                            disabled: !e1 || eR,
                                                            onClick: () => te("remix"),
                                                        }),
                                                    ],
                                                }),
                                            ],
                                        })
                                      : null != U
                                        ? (0, l.jsxs)("div", {
                                              className: eD.nj,
                                              children: [
                                                  (0, l.jsx)("div", {
                                                      className: eD.uI,
                                                      children: (0, l.jsx)(f.D, {
                                                          variant: "heading-lg/semibold",
                                                          color: "text-strong",
                                                          children: F.intl.string(z.default.XWgAfc),
                                                      }),
                                                  }),
                                                  (0, l.jsxs)(y.B, {
                                                      gap: 16,
                                                      children: [
                                                          (0, l.jsx)(o.E, {
                                                              variant: "body-md/normal",
                                                              color: "text-subtle",
                                                              children: F.intl.formatToPlainString(
                                                                  z.default["j6ScA+"],
                                                                  { projectName: eO.trim(), server: U.name },
                                                              ),
                                                          }),
                                                          (0, l.jsx)(A.D, {
                                                              label: F.intl.string(z.default.BQlj3j),
                                                              children: (e) =>
                                                                  (0, l.jsx)(D, {
                                                                      permissions: e$,
                                                                      "aria-labelledby": e.labelId,
                                                                  }),
                                                          }),
                                                      ],
                                                  }),
                                                  (0, l.jsxs)("div", {
                                                      className: eD.Mq,
                                                      children: [
                                                          (0, l.jsx)(h.$, {
                                                              variant: "secondary",
                                                              text: F.intl.string(F.t["13/7kX"]),
                                                              onClick: () =>
                                                                  e9("remix" === eq ? "customize" : "overview", "back"),
                                                          }),
                                                          (0, l.jsx)(h.$, {
                                                              variant: "primary",
                                                              autoFocus: !0,
                                                              text: tl,
                                                              disabled: !e1 || eR,
                                                              onClick: () => e8(eq),
                                                          }),
                                                      ],
                                                  }),
                                              ],
                                          })
                                        : null,
                        }),
                    },
                    e2,
                ),
            ],
        }),
    });
}
