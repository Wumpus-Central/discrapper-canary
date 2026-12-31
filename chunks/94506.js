n.d(t, { default: () => eF });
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
    w = n(812081),
    b = n(631030),
    S = n(995377),
    P = n(605106);
n(245001);
var C = n(233470),
    I = n(260498),
    _ = n(899434),
    k = n(984405),
    N = n(751841),
    E = n(845079),
    T = n(231483),
    L = n(532076);
function G(e) {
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
var M = n(736393),
    O = n(661106),
    D = n(951178),
    F = n(215380),
    z = n(146587);
let R = /[\uD800-\uDBFF]$/;
function U(e) {
    return z.intl.formatToPlainString(F.default.F6fHag, { projectName: e });
}
function $(e, t) {
    return e.length <= t ? e : e.slice(0, t).replace(R, "").trimEnd();
}
n(932967);
var W = n(596556),
    Z = n(533835),
    H = n(624048),
    q = n(141227);
function B(e, t) {
    let n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "",
        l = (e ?? "").trim(),
        i = z.intl.formatToPlainString("added" === t ? F.default.nN91Bk : F.default.S7cmxq, {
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
    return n && "" === l.trim() && !(0, O.Zz)(e, t);
}
n(321073);
var V = n(945810),
    Y = n(71393),
    J = n(576705),
    K = n(711014),
    Q = n(246338);
let ee = "library";
var et = n(51906),
    en = n(73153),
    el = n(775602),
    ei = n(382483),
    er = n(46653),
    ea = n(487159),
    eu = n(894443),
    es = n(229882),
    eo = n(383134),
    ed = n(426035),
    ec = n(238490),
    eg = n(664619),
    ef = n(814662),
    em = n(962998),
    ep = n(868193),
    eh = n(738604),
    ev = n(485845),
    ey = n(587895);
function eA(e) {
    let t = I.Ay.getProject(e);
    return null == t || (0, D.O8)(t) || null == t.guild_id ? null : t.application_id;
}
function ej(e) {
    let t = eA(e);
    if (null == t) return I.Ay.getIntegrationStatus(e)?.approvable_bot_permissions ?? null;
    let n = ey.A.isHydrated(t) ? ey.A.getApplication(t) : null;
    if (null == n) return null;
    let l = n.integrationTypesConfig?.[ev.b.GUILD_INSTALL]?.oauth2InstallParams ?? n.installParams,
        i = l?.permissions;
    return null != i && /^\d+$/.test(i) ? i : "0";
}
var ex = n(652215);
function ew(e) {
    let t = I.Ay.getIntegrationStatus(e);
    return (0, ec.Qg)({
        installScope: I.Ay.getProject(e)?.install_scope ?? null,
        previewReady: t?.preview_ready === !0,
        integrationInstalled: t?.integration_installed ?? null,
        botPermissionsChanged: t?.bot_permissions_changed === !0,
    });
}
async function eb(e, t) {
    try {
        await (0, C.U1)(e);
        let n = (0, ef.Zu)(I.Ay.getIntegrationStatus(e)),
            l = ej(t),
            i = null == n || null == l ? null : (0, ef.JV)(n, l);
        return (null != i && (await (0, C.rj)(e, i)), !0);
    } catch {
        return !1;
    }
}
function eS(e, t) {
    let n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
        l = I.Ay.getProject(e),
        i = null != t ? Y.A.getGuild(t) : null;
    return (function (e) {
        let { project: t, guildId: n, appChannelId: l, canManageGuild: i = !1, canOpenOverlay: r = !1 } = e;
        if (null != n && null != l) return { type: "app_channel", guildId: n, channelId: l };
        let a = t?.supported_surfaces ?? [];
        return null != t && a.includes(D.q7.PROFILE_WIDGET)
            ? { type: "profile_widget", ...(null != n ? { guildId: n } : {}), applicationId: t.application_id }
            : null != t && a.includes(D.q7.BOT)
              ? { type: "bot_dm", botUserId: (0, ed.Du)(t) }
              : null != n && a.includes(D.q7.AUTOMOD) && i
                ? { type: "automod", guildId: n }
                : r && null != t && a.includes(D.q7.OVERLAY)
                  ? { type: "overlay" }
                  : null;
    })({
        project: l,
        guildId: t,
        appChannelId: n,
        canManageGuild: null != i && J.A.can(ex.xBc.MANAGE_GUILD, i),
        canOpenOverlay: (0, _.de)(),
    });
}
var eP = n(47046);
function eC(e, t, n) {
    return "convert" === e
        ? null == t
            ? z.intl.string(F.default["2TH5KD"])
            : null != n
              ? z.intl.formatToPlainString(F.default["ic4+9u"], { server: n })
              : z.intl.string(F.default["5hZZcU"])
        : "customize" === e
          ? z.intl.string(F.default.nPHAZU)
          : z.intl.string(F.default.qjLk8X);
}
function eI(e) {
    let t;
    return (
        (t =
            "convert" === e
                ? z.intl.string(F.default.OiqZcK)
                : "customize" === e
                  ? z.intl.string(F.default.f18FQe)
                  : z.intl.string(F.default.ZunhKb)),
        [z.intl.string(F.default.hnnqud), z.intl.string(F.default.b4zSWD), t]
    );
}
function e_(e, t) {
    function n() {
        let t = eu.A.getFailure(e);
        return null != t
            ? { ok: !1, reason: t }
            : eu.A.isSetupCompleted(e) ||
                (!(eu.A.isStarting(e) || null != eu.A.getSetupStartedAt(e)) &&
                    I.Ay.getIntegrationStatus(e)?.preview_ready === !0)
              ? { ok: !0 }
              : null;
    }
    let l = n();
    if (null != l) return Promise.resolve(l);
    let i = eu.A.getSetupStage(e);
    return (
        null != i && t(i),
        new Promise((l) => {
            let r = i,
                a = null != eu.A.getSetupStartedAt(e),
                u = (e) => {
                    (clearTimeout(s), eu.A.removeChangeListener(o), I.Ay.removeChangeListener(o), l(e));
                },
                s = setTimeout(() => u({ ok: !0 }), a ? 45e3 : 3e4),
                o = () => {
                    a ||
                        null == eu.A.getSetupStartedAt(e) ||
                        ((a = !0), clearTimeout(s), (s = setTimeout(() => u({ ok: !0 }), 45e3)));
                    let l = eu.A.getSetupStage(e);
                    null != l && l !== r && ((r = l), t(l));
                    let i = n();
                    null != i && u(i);
                };
            (eu.A.addChangeListener(o), I.Ay.addChangeListener(o));
        })
    );
}
var ek = n(627363),
    eN = n(625180),
    eE = n(457827),
    eT = n(373677),
    eL = n(754027),
    eG = n(165610);
function eM(e) {
    let t = e.preview_application_id;
    if (null == t) return () => void 0;
    let n = (0, eT.PH)(null, (0, eT.hR)(e.preview_supported_surfaces)),
        l = (0, eT.hH)(null, n, e.remix_preview?.preview_app_channels ?? []),
        i = (0, eL.Op)((0, eL.jS)(e), n, l);
    return (
        eN.A.launchFrame({
            applicationId: t,
            surface: i,
            launch: null == l ? void 0 : { customId: l },
            showErrorModal: !1,
        }).catch(() => void 0),
        () => (0, eE.r)((0, eG.VA)(t, i))
    );
}
var eO = n(561580);
function eD(e, t) {
    (0, j.pX)(null != t ? (0, N.Oj)(t, e) : (0, N.hU)(e), { state: { conjureEntryPoint: "remix" } });
}
function eF(e) {
    let { project: t, currentGuildId: n, shareTicket: j, transitionState: N, onClose: T } = e,
        {
            guilds: L,
            destination: D,
            destinationGuild: R,
            changesType: ed,
            setDestination: ec,
        } = (function (e, t) {
            let [n, l] = i.useState(null),
                a = (0, r.yK)(
                    [K.Ay, Y.A, J.A, V.Bt],
                    () => {
                        let e = [];
                        for (let n of K.Ay.getFlattenedGuildIds()) {
                            let l = Y.A.getGuild(n);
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
                changesType: null != o && (0, O.Zz)(e, c),
                setDestination: l,
            };
        })(t, "ConjureRemixModal"),
        ev = R?.id ?? null,
        eN = null != D,
        { owner: eE } = (0, b.A)(t, !0),
        [eT, eL] = i.useState(null),
        eG = null != eT && eT.serverId === ev;
    (i.useEffect(() => {
        "unattempted" === I.Ay.getOwnedProjectsFetchState() && (0, C.listMyProjects)();
    }, []),
        i.useEffect(() => {
            null != ev && ev !== t.guild_id && "unattempted" === I.Ay.getGuildProjectsFetchState(ev) && (0, C.EY)(ev);
        }, [t.guild_id, ev]));
    let eF = (0, r.bG)(
            [I.Ay],
            () =>
                eN &&
                !eG &&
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
                })(t, ev, I.Ay.getOwnedProjects(), null != ev ? I.Ay.getSharedProjects(ev) : []),
            [eN, eG, t, ev],
        ),
        ez = i.useMemo(
            () =>
                eG
                    ? eT.name
                    : (function (e) {
                          let t = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
                              n = e.trim();
                          if (!t) return $(n, 128);
                          let l = Math.max(0, 128 - U("").length);
                          return U($(n, l));
                      })(t.name, eF),
            [eG, eT, t.name, eF],
        ),
        eR = ed ? z.intl.string(null != R ? F.default.q0sZ1o : F.default.A7bjPh) : null;
    i.useEffect(() => {
        null != eR && u.O.announce(eR, "polite");
    }, [eR]);
    let [eU, e$] = i.useState(""),
        { permissions: eW, loading: eZ } = (function (e) {
            let t = (0, r.bG)([I.Ay], () => eA(e), [e]),
                [n, l] = i.useState(null);
            i.useEffect(() => {
                if (null == t) return;
                let e = !0;
                return (
                    !(async function (t) {
                        try {
                            await ek.Ay.fetchApplications([t], !1);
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
                    [ey.A],
                    () => null != t && t !== n && !ey.A.isHydrated(t) && !ey.A.didFetchingApplicationFail(t),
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
            let d = (0, r.bG)([I.Ay, ey.A], () => ej(e), [e]);
            return {
                permissions: i.useMemo(() => (null == d ? [] : (0, ef.PR)(d)), [d]),
                loading: a || (u && s !== e),
            };
        })(t.id),
        [eH, eq] = i.useState("overview"),
        [eB, eX] = i.useState("copy"),
        [eV, eY] = i.useState(null),
        eJ = i.useRef(null),
        eK = i.useMemo(() => (0, O.yG)(t, eM, j), [t, j]);
    i.useEffect(() => () => eK.dismiss(), [eK]);
    let eQ = (function (e) {
            let { remix: t, onComplete: n, handoffDelayMs: l } = e,
                [r, a] = i.useState({ kind: "form" }),
                u = i.useRef(!0),
                s = i.useRef(!1),
                o = i.useRef(null),
                d = i.useRef(n);
            return (
                i.useEffect(() => {
                    d.current = n;
                }, [n]),
                i.useEffect(
                    () => (
                        (u.current = !0),
                        () => {
                            u.current = !1;
                            let e = o.current;
                            null != e &&
                                (0, eP.A)({
                                    text: z.intl.formatToPlainString(F.default.w7iwYY, { projectName: e }),
                                    variant: "default",
                                });
                        }
                    ),
                    [],
                ),
                {
                    phase: r,
                    start: i.useCallback(
                        async (e) => {
                            let { source: n, serverId: i, name: r, changes: c, autoUpdates: g } = e;
                            if (s.current) return null;
                            s.current = !0;
                            let f = er.default.getId();
                            function m() {
                                return er.default.getId() === f;
                            }
                            let p = null;
                            try {
                                let e = r.trim(),
                                    s = X(n, i, g, c),
                                    A = (function (e, t, n) {
                                        let l = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "",
                                            i =
                                                arguments.length > 4 && void 0 !== arguments[4]
                                                    ? arguments[4]
                                                    : (0, Z.o)(e);
                                        return !!X(e, t, n, l) && (null == t || i);
                                    })(n, i, g, c),
                                    j = (0, O.Zz)(n, i),
                                    x = A ? "copy" : j ? "convert" : "customize";
                                "copy" === x && (o.current = e);
                                let w = null != i ? (Y.A.getGuild(i)?.name ?? null) : null,
                                    b = z.intl.string(F.default.lDV3VN);
                                function h(e) {
                                    u.current && a(e);
                                }
                                function v(e, t, n, l) {
                                    h({
                                        kind: "running",
                                        title: b,
                                        subtitle: eC(x, t, n),
                                        steps: (0, ea.h)(eI(x), e, l),
                                    });
                                }
                                async function y(t, i, r, a) {
                                    let s = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "ready";
                                    if (((o.current = null), v(3, i, r), !m())) return;
                                    let c = I.Ay.getProject(t) ?? n,
                                        g = () => {
                                            "none" !== s && (0, es.ul)({ project: c, name: e, guildId: i, kind: s });
                                        };
                                    if (!u.current) return void g();
                                    let f = l ?? 260 * !el.Ay.useReducedMotion;
                                    if (
                                        (await (f <= 0
                                            ? Promise.resolve()
                                            : new Promise((e) => {
                                                  setTimeout(e, f);
                                              })),
                                        m())
                                    ) {
                                        if (!u.current) return void g();
                                        d.current({ projectId: t, name: e, guildId: i, destination: a });
                                    }
                                }
                                v(0, i, w);
                                let S = await t.confirm(i, s ? { name: e, copy: !0 } : { name: e });
                                if (!m()) return S;
                                if (null == S) return (h({ kind: "form" }), null);
                                if (!S.ok) return (h({ kind: "form" }), S);
                                let { projectId: P, guildId: _ } = S,
                                    k = null != _ ? (Y.A.getGuild(_)?.name ?? null) : null,
                                    N = (function (e, t, n) {
                                        let l = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "",
                                            i = l.trim();
                                        return (0, O.Zz)(e, n)
                                            ? ((0, H.u6)(t),
                                              (0, q.cb)(t, i, B(e.name, null != n ? "added" : "removed", i)))
                                            : ("" !== i && (0, W.dv)(t, i), Promise.resolve(!0));
                                    })(n, P, i, c);
                                if ((A || null == _ || eb(P, n.id), "copy" !== x))
                                    return (
                                        j &&
                                            (async function (e, t, n) {
                                                let l = await e_(e, () => void 0);
                                                er.default.getId() === n && (l.ok ? (0, H.E8)(e, t) : (0, H.MX)(e));
                                            })(P, N, f),
                                        u.current &&
                                            m() &&
                                            d.current({ projectId: P, name: e, guildId: _, destination: null }),
                                        S
                                    );
                                ((p = P),
                                    en.h.dispatch({ type: "CONJURE_REMIX_FINISHING_SET", projectId: P, finishing: !0 }),
                                    v(1, _, k));
                                let E = await e_(P, (e) => {
                                    "preparing" === e && v(1, _, k, z.intl.string(F.default.rwUuys));
                                });
                                if (!m()) return S;
                                if (!E.ok) {
                                    if (((o.current = null), !u.current)) {
                                        let t = I.Ay.getProject(P) ?? n;
                                        return ((0, es.ul)({ project: t, name: e, guildId: _, kind: "failed" }), S);
                                    }
                                    return (
                                        h({
                                            kind: "failed",
                                            projectId: P,
                                            guildId: _,
                                            title: b,
                                            subtitle: eC(x, _, k),
                                            steps: (0, ea.h)(eI(x), 1, void 0, 1),
                                            error: z.intl.formatToPlainString(F.default.Up6Ssw, { reason: E.reason }),
                                        }),
                                        S
                                    );
                                }
                                if (null != _ && !1 === eu.A.getSourceLive(P))
                                    return (eb(P, n.id), await y(P, _, k, null), S);
                                if ((v(2, _, k), null != _)) {
                                    let e = await (async function (e, t, n, l) {
                                        let i,
                                            r = er.default.getId();
                                        function a() {
                                            return er.default.getId() === r;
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
                                            null != (0, ef.Zu)(I.Ay.getIntegrationStatus(e))
                                        )
                                            return null;
                                        if (!(0, ef.Qq)(I.Ay.getIntegrationStatus(e)) && ew(e)) {
                                            l?.onConsentWaiting?.(!0);
                                            try {
                                                if ((await (0, eh.vL)(e, t)) !== "approved") return null;
                                            } catch {
                                                return null;
                                            } finally {
                                                l?.onConsentWaiting?.(!1);
                                            }
                                            if (!a() || ew(e)) return null;
                                        }
                                        try {
                                            let t = await (0, em.TV)(e);
                                            i = !0 === t.ok ? null : (0, ep.A)(t);
                                        } catch (e) {
                                            i = e instanceof Error ? e.message : z.intl.string(F.default.gMWZeG);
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
                                            await (0, eg.tZ)(e, { isPreview: !1 });
                                        } catch {}
                                        return { appChannelId: await (0, eh.T3)(e, t) };
                                    })(P, _, n.id, {
                                        onPreviewWaiting: (e) =>
                                            v(e ? 1 : 2, _, k, e ? z.intl.string(F.default.rwUuys) : void 0),
                                        onConsentWaiting: (e) =>
                                            v(2, _, k, e ? z.intl.string(F.default.JZWWkt) : void 0),
                                    });
                                    if (!m()) return S;
                                    let t = null != e ? eS(P, _, e.appChannelId) : null;
                                    return (await y(P, _, k, t, null != e ? "ready" : "failed"), S);
                                }
                                if (
                                    (await (async function (e, t, n) {
                                        function l() {
                                            return er.default.getId() === n;
                                        }
                                        try {
                                            await (0, C.U1)(e);
                                        } catch {}
                                        if (!l()) return;
                                        let i = (0, eo.k)(t);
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
                                                                  eu.A.removeChangeListener(i),
                                                                  t(e));
                                                          },
                                                          i = () => {
                                                              if (null != eu.A.getFailure(e)) return void l(null);
                                                              let t = n();
                                                              null != t && l(t);
                                                          },
                                                          r = setTimeout(() => l(I.Ay.getProject(e) ?? null), 15e3);
                                                      (I.Ay.addChangeListener(i), eu.A.addChangeListener(i));
                                                  });
                                        })(e, !0);
                                        l() &&
                                            i &&
                                            null != r &&
                                            (0, eo.k)(r) &&
                                            (await (0, et.yO)((0, ei.un)(r.application_id, { force: !0 })),
                                            l() && (0, eo.D)(r.application_id, !0));
                                    })(P, n, f),
                                    !m())
                                )
                                    return S;
                                let T = null != eu.A.getFailure(P),
                                    L =
                                        !T &&
                                        (eu.A.isSetupCompleted(P) ||
                                            I.Ay.getIntegrationStatus(P)?.preview_ready === !0),
                                    G = eS(P, null);
                                return (await y(P, null, null, G, T ? "failed" : L ? "ready" : "none"), S);
                            } finally {
                                (null != p &&
                                    en.h.dispatch({ type: "CONJURE_REMIX_FINISHING_SET", projectId: p, finishing: !1 }),
                                    (o.current = null),
                                    (s.current = !1));
                            }
                        },
                        [t, l],
                    ),
                }
            );
        })({
            remix: eK,
            onComplete: i.useCallback(
                (e) => {
                    let n = (0, w.Vd)(eJ.current),
                        l = I.Ay.getProject(e.projectId) ?? t;
                    (T(),
                        (0, w.HW)({
                            project: l,
                            label: e.name,
                            target: (0, w.TW)(e.guildId),
                            sourceRect: n,
                            onLanded: () => {
                                null != e.destination
                                    ? (0, _.D5)(e.destination, { transitionToGuildFirst: !0 })
                                    : eD(e.projectId, e.guildId);
                            },
                        }));
                },
                [T, t],
            ),
        }),
        { phase: e0 } = eQ,
        e1 = "running" === e0.kind,
        e3 =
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
            !e1 &&
            !eG,
        e4 = eN && (0, O.$c)(ez) && !e3,
        e5 = i.useMemo(
            () =>
                (function () {
                    let e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "";
                    return 64e3 - Math.max(B(e, "added").length, B(e, "removed").length) - 2;
                })(t.name),
            [t.name],
        ),
        e8 = i.useCallback(() => {
            null != eE &&
                (T(), (0, x.openUserProfileModal)({ userId: eE.id, guildId: n ?? void 0, appContext: ex.BRT.APP }));
        }, [n, T, eE]),
        e2 = null == D ? null : (ev ?? "user"),
        e6 = i.useCallback((e) => ec("user" === e ? ee : e), [ec]),
        e7 = i.useCallback(
            async (e) => {
                if (!e4) return;
                let n = "copy" === e,
                    l = await eQ.start({ source: t, serverId: ev, name: ez, changes: n ? "" : eU, autoUpdates: n });
                l?.ok === !1 &&
                    (eL(l.kept ? { serverId: ev, name: ez } : null),
                    (0, s.P0)({ text: l.message, variant: "critical" }));
            },
            [e4, eQ, t, ev, ez, eU],
        );
    if ("running" === e0.kind)
        return (0, l.jsx)(a.d, {
            transitionState: N,
            onClose: T,
            size: "sm",
            paddingSize: "sm",
            "aria-label": e0.title,
            children: (0, l.jsx)(M.A, {
                project: t,
                title: e0.title,
                subtitle: e0.subtitle,
                steps: e0.steps,
                cardRef: eJ,
            }),
        });
    if ("failed" === e0.kind)
        return (0, l.jsx)(a.d, {
            transitionState: N,
            onClose: T,
            size: "sm",
            paddingSize: "sm",
            "aria-label": e0.title,
            children: (0, l.jsx)(M.A, {
                project: t,
                title: e0.title,
                subtitle: e0.subtitle,
                steps: e0.steps,
                error: e0.error,
                actions: [
                    {
                        text: z.intl.string(z.t.cpT0Cq),
                        variant: "secondary",
                        onClick: () => {
                            T();
                        },
                    },
                    {
                        text: z.intl.string(F.default["3PvN9Y"]),
                        variant: "primary",
                        onClick: () => {
                            (T(), eD(e0.projectId, e0.guildId));
                        },
                    },
                ],
            }),
        });
    let e9 = null != ev && eW.length > 0,
        te = "permissions" !== eH || e9 ? eH : "overview",
        tt = (e, t) => {
            (eY(t), eq(e));
        },
        tn = (e) => {
            if (e4 && !eZ) {
                if (e9) {
                    (eX(e), tt("permissions", "forward"));
                    return;
                }
                e7(e);
            }
        },
        tl = z.intl.string(F.default.YvPDPG),
        ti = z.intl.string(F.default.HIEWCZ),
        tr = z.intl.string(F.default["ttKjC/"]),
        ta =
            "customize" === te
                ? `${ti}: ${t.name}`
                : "permissions" === te
                  ? z.intl.string(F.default.XWgAfc)
                  : `${tl}: ${t.name}`,
        tu = null == eV ? void 0 : "forward" === eV ? eO.sY : eO.aX,
        ts = "permissions" !== te,
        to = (0, l.jsxs)("div", {
            className: eO._L,
            children: [
                (0, l.jsx)(E.A, { project: t, size: "card" }),
                (0, l.jsxs)("div", {
                    className: eO.nl,
                    children: [
                        (0, l.jsx)(o.E, {
                            variant: "body-md/semibold",
                            color: "text-strong",
                            className: eO.DD,
                            children: t.name,
                        }),
                        null != eE
                            ? (0, l.jsx)(S.Ay, {
                                  creator: eE,
                                  guildId: n,
                                  surface: (0, P.X)(t, n),
                                  onOpenCreatorProfile: e8,
                                  onBeforeOpenConjure: T,
                              })
                            : null,
                    ],
                }),
            ],
        });
    return (0, l.jsx)(a.d, {
        transitionState: N,
        onClose: T,
        size: "md",
        paddingSize: "sm",
        "aria-label": ta,
        children: (0, l.jsxs)("div", {
            className: eO.Nr,
            children: [
                ts ? (0, l.jsx)(d.h, { color: "blue", className: eO.D7, "aria-hidden": !0 }) : null,
                (0, l.jsx)("div", { className: eO.b, children: (0, l.jsx)(c.s_, { shouldColorMix: ts }) }),
                (0, l.jsx)(
                    "div",
                    {
                        className: tu,
                        children: (0, l.jsx)(g.F, {
                            children:
                                "overview" === te
                                    ? (0, l.jsxs)("div", {
                                          className: eO.nj,
                                          children: [
                                              (0, l.jsxs)("div", {
                                                  className: eO.BH,
                                                  children: [
                                                      (0, l.jsx)("div", {
                                                          className: eO.$,
                                                          children: (0, l.jsx)(f.D, {
                                                              variant: "heading-lg/semibold",
                                                              color: "text-strong",
                                                              children: tl,
                                                          }),
                                                      }),
                                                      to,
                                                  ],
                                              }),
                                              (0, l.jsxs)("div", {
                                                  className: eO.A2,
                                                  children: [
                                                      (0, l.jsx)(o.E, {
                                                          variant: "body-sm/medium",
                                                          color: "text-strong",
                                                          children: z.intl.string(F.default.XGobu3),
                                                      }),
                                                      (0, l.jsxs)("div", {
                                                          className: eO.HP,
                                                          children: [
                                                              (0, l.jsx)(o.E, {
                                                                  variant: "body-sm/medium",
                                                                  color: "text-subtle",
                                                                  children: z.intl.string(F.default.SA8547),
                                                              }),
                                                              (0, l.jsx)(k.A, {
                                                                  target: e2,
                                                                  guilds: L,
                                                                  onChange: e6,
                                                                  position: "bottom",
                                                              }),
                                                          ],
                                                      }),
                                                      null != eR
                                                          ? (0, l.jsx)(o.E, {
                                                                variant: "body-xs/normal",
                                                                color: "text-subtle",
                                                                className: eO.xr,
                                                                children: eR,
                                                            })
                                                          : null,
                                                  ],
                                              }),
                                              e3
                                                  ? (0, l.jsx)(m.w, {
                                                        type: "warning",
                                                        role: "status",
                                                        message: z.intl.string(F.default["lh+h/p"]),
                                                    })
                                                  : null,
                                              (0, l.jsx)("div", {
                                                  className: eO.qr,
                                                  children: (0, l.jsxs)(p.e, {
                                                      justify: "end",
                                                      children: [
                                                          (0, l.jsx)(h.$, {
                                                              variant: "secondary",
                                                              text: z.intl.string(F.default.k163Pt),
                                                              disabled: !eN,
                                                              onClick: () => tt("customize", "forward"),
                                                          }),
                                                          (0, l.jsx)(h.$, {
                                                              variant: "primary",
                                                              autoFocus: eN,
                                                              text: tr,
                                                              disabled: !e4 || eZ,
                                                              onClick: () => tn("copy"),
                                                          }),
                                                      ],
                                                  }),
                                              }),
                                          ],
                                      })
                                    : "customize" === te
                                      ? (0, l.jsxs)("div", {
                                            className: eO.nj,
                                            children: [
                                                (0, l.jsxs)("div", {
                                                    className: eO.BH,
                                                    children: [
                                                        (0, l.jsx)("div", {
                                                            className: eO.$,
                                                            children: (0, l.jsx)(f.D, {
                                                                variant: "heading-lg/semibold",
                                                                color: "text-strong",
                                                                children: ti,
                                                            }),
                                                        }),
                                                        to,
                                                    ],
                                                }),
                                                (0, l.jsx)(v.f, {
                                                    label: z.intl.string(F.default["ubBv3/"]),
                                                    placeholder: z.intl.string(F.default.Da7zsg),
                                                    value: eU,
                                                    onChange: e$,
                                                    maxLength: e5,
                                                    showRemainingCharacterCount: !1,
                                                    rows: 3,
                                                }),
                                                e3
                                                    ? (0, l.jsx)(m.w, {
                                                          type: "warning",
                                                          role: "status",
                                                          message: z.intl.string(F.default["lh+h/p"]),
                                                      })
                                                    : null,
                                                (0, l.jsxs)("div", {
                                                    className: eO.Mq,
                                                    children: [
                                                        (0, l.jsx)(h.$, {
                                                            variant: "secondary",
                                                            text: z.intl.string(z.t["13/7kX"]),
                                                            onClick: () => tt("overview", "back"),
                                                        }),
                                                        (0, l.jsx)(h.$, {
                                                            variant: "primary",
                                                            text: tr,
                                                            disabled: !e4 || eZ,
                                                            onClick: () => tn("remix"),
                                                        }),
                                                    ],
                                                }),
                                            ],
                                        })
                                      : null != R
                                        ? (0, l.jsxs)("div", {
                                              className: eO.nj,
                                              children: [
                                                  (0, l.jsx)("div", {
                                                      className: eO.uI,
                                                      children: (0, l.jsx)(f.D, {
                                                          variant: "heading-lg/semibold",
                                                          color: "text-strong",
                                                          children: z.intl.string(F.default.XWgAfc),
                                                      }),
                                                  }),
                                                  (0, l.jsxs)(y.B, {
                                                      gap: 16,
                                                      children: [
                                                          (0, l.jsx)(o.E, {
                                                              variant: "body-md/normal",
                                                              color: "text-subtle",
                                                              children: z.intl.formatToPlainString(
                                                                  F.default["j6ScA+"],
                                                                  { projectName: ez.trim(), server: R.name },
                                                              ),
                                                          }),
                                                          (0, l.jsx)(A.D, {
                                                              label: z.intl.string(F.default.BQlj3j),
                                                              children: (e) =>
                                                                  (0, l.jsx)(G, {
                                                                      permissions: eW,
                                                                      "aria-labelledby": e.labelId,
                                                                  }),
                                                          }),
                                                      ],
                                                  }),
                                                  (0, l.jsxs)("div", {
                                                      className: eO.Mq,
                                                      children: [
                                                          (0, l.jsx)(h.$, {
                                                              variant: "secondary",
                                                              text: z.intl.string(z.t["13/7kX"]),
                                                              onClick: () =>
                                                                  tt("remix" === eB ? "customize" : "overview", "back"),
                                                          }),
                                                          (0, l.jsx)(h.$, {
                                                              variant: "primary",
                                                              autoFocus: !0,
                                                              text: tr,
                                                              disabled: !e4 || eZ,
                                                              onClick: () => e7(eB),
                                                          }),
                                                      ],
                                                  }),
                                              ],
                                          })
                                        : null,
                        }),
                    },
                    te,
                ),
            ],
        }),
    });
}
