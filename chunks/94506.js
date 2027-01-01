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
    j = n(452027),
    A = n(976860),
    x = n(100663),
    b = n(812081),
    w = n(631030),
    S = n(995377),
    P = n(605106);
n(245001);
var I = n(233470),
    C = n(260498),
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
var H = n(596556),
    Z = n(533835),
    q = n(624048),
    B = n(141227);
function X(e, t) {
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
function W(e, t, n) {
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
function ej(e) {
    let t = C.Ay.getProject(e);
    return null == t || (0, D.O8)(t) || null == t.guild_id ? null : t.application_id;
}
function eA(e) {
    let t = ej(e);
    if (null == t) return C.Ay.getIntegrationStatus(e)?.approvable_bot_permissions ?? null;
    let n = ey.A.isHydrated(t) ? ey.A.getApplication(t) : null;
    if (null == n) return null;
    let l = n.integrationTypesConfig?.[ev.b.GUILD_INSTALL]?.oauth2InstallParams ?? n.installParams,
        i = l?.permissions;
    return null != i && /^\d+$/.test(i) ? i : "0";
}
var ex = n(652215);
function eb(e) {
    let t = C.Ay.getIntegrationStatus(e);
    return (0, ec.Qg)({
        installScope: C.Ay.getProject(e)?.install_scope ?? null,
        previewReady: t?.preview_ready === !0,
        integrationInstalled: t?.integration_installed ?? null,
        botPermissionsChanged: t?.bot_permissions_changed === !0,
    });
}
async function ew(e, t) {
    try {
        await (0, I.U1)(e);
        let n = (0, ef.Zu)(C.Ay.getIntegrationStatus(e)),
            l = eA(t),
            i = null == n || null == l ? null : (0, ef.JV)(n, l);
        return (null != i && (await (0, I.rj)(e, i)), !0);
    } catch {
        return !1;
    }
}
function eS(e, t) {
    let n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
        l = C.Ay.getProject(e),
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
function eI(e, t, n) {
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
function eC(e) {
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
function e_(e) {
    function t() {
        let t = eu.A.getFailure(e);
        return null != t
            ? { ok: !1, reason: t }
            : eu.A.isSetupCompleted(e) ||
                (!(eu.A.isStarting(e) || null != eu.A.getSetupStartedAt(e)) &&
                    C.Ay.getIntegrationStatus(e)?.preview_ready === !0)
              ? { ok: !0 }
              : null;
    }
    let n = t();
    return null != n
        ? Promise.resolve(n)
        : new Promise((n) => {
              let l = null != eu.A.getSetupStartedAt(e),
                  i = (e) => {
                      (clearTimeout(r), eu.A.removeChangeListener(a), C.Ay.removeChangeListener(a), n(e));
                  },
                  r = setTimeout(() => i({ ok: !0 }), l ? 45e3 : 3e4),
                  a = () => {
                      l ||
                          null == eu.A.getSetupStartedAt(e) ||
                          ((l = !0), clearTimeout(r), (r = setTimeout(() => i({ ok: !0 }), 45e3)));
                      let n = t();
                      null != n && i(n);
                  };
              (eu.A.addChangeListener(a), C.Ay.addChangeListener(a));
          });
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
    (0, A.pX)(null != t ? (0, N.Oj)(t, e) : (0, N.hU)(e), { state: { conjureEntryPoint: "remix" } });
}
function eF(e) {
    let { project: t, currentGuildId: n, shareTicket: A, transitionState: N, onClose: T } = e,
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
        { owner: eE } = (0, w.A)(t, !0),
        [eT, eL] = i.useState(null),
        eG = null != eT && eT.serverId === ev;
    (i.useEffect(() => {
        "unattempted" === C.Ay.getOwnedProjectsFetchState() && (0, I.listMyProjects)();
    }, []),
        i.useEffect(() => {
            null != ev && ev !== t.guild_id && "unattempted" === C.Ay.getGuildProjectsFetchState(ev) && (0, I.EY)(ev);
        }, [t.guild_id, ev]));
    let eF = (0, r.bG)(
            [C.Ay],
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
                })(t, ev, C.Ay.getOwnedProjects(), null != ev ? C.Ay.getSharedProjects(ev) : []),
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
        { permissions: eH, loading: eZ } = (function (e) {
            let t = (0, r.bG)([C.Ay], () => ej(e), [e]),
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
                    [C.Ay],
                    () => null == t && null != C.Ay.getProject(e) && null == C.Ay.getIntegrationStatus(e),
                    [e, t],
                ),
                [s, o] = i.useState(null);
            i.useEffect(() => {
                if (!u) return;
                let t = !0;
                return (
                    !(async function () {
                        try {
                            await (0, I.U1)(e);
                        } catch {
                            t && o(e);
                        }
                    })(),
                    () => {
                        t = !1;
                    }
                );
            }, [e, u]);
            let d = (0, r.bG)([C.Ay, ey.A], () => eA(e), [e]);
            return {
                permissions: i.useMemo(() => (null == d ? [] : (0, ef.PR)(d)), [d]),
                loading: a || (u && s !== e),
            };
        })(t.id),
        [eq, eB] = i.useState("overview"),
        [eX, eW] = i.useState("copy"),
        [eV, eY] = i.useState(null),
        eJ = i.useRef(null),
        eK = i.useMemo(() => (0, O.yG)(t, eM, A), [t, A]);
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
                                    s = W(n, i, g, c),
                                    j = (function (e, t, n) {
                                        let l = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "",
                                            i =
                                                arguments.length > 4 && void 0 !== arguments[4]
                                                    ? arguments[4]
                                                    : (0, Z.o)(e);
                                        return !!W(e, t, n, l) && (null == t || i);
                                    })(n, i, g, c),
                                    A = (0, O.Zz)(n, i),
                                    x = j ? "copy" : A ? "convert" : "customize";
                                "copy" === x && (o.current = e);
                                let b = null != i ? (Y.A.getGuild(i)?.name ?? null) : null,
                                    w = z.intl.string(F.default.lDV3VN);
                                function h(e) {
                                    u.current && a(e);
                                }
                                function v(e, t, n) {
                                    h({ kind: "running", title: w, subtitle: eI(x, t, n), steps: (0, ea.h)(eC(x), e) });
                                }
                                async function y(t, i, r, a) {
                                    let s = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "ready";
                                    if (((o.current = null), v(3, i, r), !m())) return;
                                    let c = C.Ay.getProject(t) ?? n,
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
                                v(0, i, b);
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
                                            ? ((0, q.u6)(t),
                                              (0, B.cb)(t, i, X(e.name, null != n ? "added" : "removed", i)))
                                            : ("" !== i && (0, H.dv)(t, i), Promise.resolve(!0));
                                    })(n, P, i, c);
                                if ((j || null == _ || ew(P, n.id), "copy" !== x))
                                    return (
                                        A &&
                                            (async function (e, t, n) {
                                                let l = await e_(e);
                                                er.default.getId() === n && (l.ok ? (0, q.E8)(e, t) : (0, q.MX)(e));
                                            })(P, N, f),
                                        u.current &&
                                            m() &&
                                            d.current({ projectId: P, name: e, guildId: _, destination: null }),
                                        S
                                    );
                                ((p = P),
                                    en.h.dispatch({ type: "CONJURE_REMIX_FINISHING_SET", projectId: P, finishing: !0 }),
                                    v(1, _, k));
                                let E = await e_(P);
                                if (!m()) return S;
                                if (!E.ok) {
                                    if (((o.current = null), !u.current)) {
                                        let t = C.Ay.getProject(P) ?? n;
                                        return ((0, es.ul)({ project: t, name: e, guildId: _, kind: "failed" }), S);
                                    }
                                    return (
                                        h({
                                            kind: "failed",
                                            projectId: P,
                                            guildId: _,
                                            title: w,
                                            subtitle: eI(x, _, k),
                                            steps: (0, ea.h)(eC(x), 1, void 0, 1),
                                            error: z.intl.formatToPlainString(F.default.Up6Ssw, { reason: E.reason }),
                                        }),
                                        S
                                    );
                                }
                                if (null != _ && !1 === eu.A.getSourceLive(P))
                                    return (ew(P, n.id), await y(P, _, k, null), S);
                                if ((v(2, _, k), null != _)) {
                                    let e = await (async function (e, t, n, l) {
                                        let i,
                                            r = er.default.getId();
                                        function a() {
                                            return er.default.getId() === r;
                                        }
                                        if (C.Ay.getIntegrationStatus(e)?.preview_ready !== !0) {
                                            var u;
                                            l?.onPreviewWaiting?.(!0);
                                            let t = await ((u = l?.signal),
                                            C.Ay.getIntegrationStatus(e)?.preview_ready === !0
                                                ? Promise.resolve(!0)
                                                : u?.aborted === !0
                                                  ? Promise.resolve(!1)
                                                  : new Promise((t) => {
                                                        let n = (e) => {
                                                                (clearTimeout(r),
                                                                    C.Ay.removeChangeListener(l),
                                                                    u?.removeEventListener("abort", i),
                                                                    t(e));
                                                            },
                                                            l = () => {
                                                                C.Ay.getIntegrationStatus(e)?.preview_ready === !0 &&
                                                                    n(!0);
                                                            },
                                                            i = () => n(!1),
                                                            r = setTimeout(
                                                                () =>
                                                                    n(
                                                                        C.Ay.getIntegrationStatus(e)?.preview_ready ===
                                                                            !0,
                                                                    ),
                                                                45e3,
                                                            );
                                                        (C.Ay.addChangeListener(l),
                                                            u?.addEventListener("abort", i, { once: !0 }),
                                                            (async () => {
                                                                try {
                                                                    await (0, I.U1)(e);
                                                                } catch {}
                                                                l();
                                                            })());
                                                    }));
                                            if ((l?.onPreviewWaiting?.(!1), !t || !a())) return null;
                                        }
                                        if (
                                            !(await ew(e, n)) ||
                                            !a() ||
                                            null != (0, ef.Zu)(C.Ay.getIntegrationStatus(e))
                                        )
                                            return null;
                                        if (!(0, ef.Qq)(C.Ay.getIntegrationStatus(e)) && eb(e)) {
                                            try {
                                                if ((await (0, eh.vL)(e, t)) !== "approved") return null;
                                            } catch {
                                                return null;
                                            }
                                            if (!a() || eb(e)) return null;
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
                                    })(P, _, n.id, { onPreviewWaiting: (e) => v(e ? 1 : 2, _, k) });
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
                                            await (0, I.U1)(e);
                                        } catch {}
                                        if (!l()) return;
                                        let i = (0, eo.k)(t);
                                        if (!(i || (t.supported_surfaces?.length ?? 0) > 0)) return;
                                        let r = await (function (e, t) {
                                            function n() {
                                                let n = C.Ay.getProject(e);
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
                                                                  C.Ay.removeChangeListener(i),
                                                                  eu.A.removeChangeListener(i),
                                                                  t(e));
                                                          },
                                                          i = () => {
                                                              if (null != eu.A.getFailure(e)) return void l(null);
                                                              let t = n();
                                                              null != t && l(t);
                                                          },
                                                          r = setTimeout(() => l(C.Ay.getProject(e) ?? null), 15e3);
                                                      (C.Ay.addChangeListener(i), eu.A.addChangeListener(i));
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
                                            C.Ay.getIntegrationStatus(P)?.preview_ready === !0),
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
                    let n = (0, b.Vd)(eJ.current),
                        l = C.Ay.getProject(e.projectId) ?? t;
                    (T(),
                        (0, b.HW)({
                            project: l,
                            label: e.name,
                            target: (0, b.TW)(e.guildId),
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
        e3 = "running" === e0.kind,
        e1 =
            0 ===
                (i.useEffect(() => {
                    (0, I.b8)();
                }, []),
                (0, r.bG)([C.Ay], () => {
                    let e = C.Ay.getMaxProjects();
                    return null != e && C.Ay.hasFetchedOwnedProjects()
                        ? Math.max(0, e - C.Ay.getOwnedProjects().length)
                        : null;
                })) &&
            !e3 &&
            !eG,
        e4 = eN && (0, O.$c)(ez) && !e1,
        e5 = i.useMemo(
            () =>
                (function () {
                    let e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "";
                    return 64e3 - Math.max(X(e, "added").length, X(e, "removed").length) - 2;
                })(t.name),
            [t.name],
        ),
        e8 = i.useCallback(() => {
            null != eE &&
                (T(), (0, x.openUserProfileModal)({ userId: eE.id, guildId: n ?? void 0, appContext: ex.BRT.APP }));
        }, [n, T, eE]),
        e6 = null == D ? null : (ev ?? "user"),
        e7 = i.useCallback((e) => ec("user" === e ? ee : e), [ec]),
        e2 = i.useCallback(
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
    let e9 = null != ev && eH.length > 0,
        te = "permissions" !== eq || e9 ? eq : "overview",
        tt = (e, t) => {
            (eY(t), eB(e));
        },
        tn = (e) => {
            if (e4 && !eZ) {
                if (e9) {
                    (eW(e), tt("permissions", "forward"));
                    return;
                }
                e2(e);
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
                                                                  target: e6,
                                                                  guilds: L,
                                                                  onChange: e7,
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
                                              e1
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
                                                e1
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
                                                          (0, l.jsx)(j.D, {
                                                              label: z.intl.string(F.default.BQlj3j),
                                                              children: (e) =>
                                                                  (0, l.jsx)(G, {
                                                                      permissions: eH,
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
                                                                  tt("remix" === eX ? "customize" : "overview", "back"),
                                                          }),
                                                          (0, l.jsx)(h.$, {
                                                              variant: "primary",
                                                              autoFocus: !0,
                                                              text: tr,
                                                              disabled: !e4 || eZ,
                                                              onClick: () => e2(eX),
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
