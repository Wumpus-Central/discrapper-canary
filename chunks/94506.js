n.d(t, { default: () => eD });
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
    S = n(995377);
n(245001);
var P = n(233470),
    C = n(260498),
    I = n(899434),
    _ = n(984405),
    k = n(751841),
    E = n(845079),
    N = n(231483),
    T = n(532076);
function L(e) {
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
                        (0, l.jsx)(N.ShieldIcon, { size: "xs", color: "currentColor", "aria-hidden": !0 }),
                        (0, l.jsx)(o.E, { variant: "body-sm/medium", color: "text-strong", children: e }),
                    ],
                },
                e,
            ),
        ),
    });
}
var D = n(736393),
    G = n(661106),
    M = n(951178),
    O = n(215380),
    z = n(146587);
let F = /[\uD800-\uDBFF]$/;
function U(e) {
    return z.intl.formatToPlainString(O.default.F6fHag, { projectName: e });
}
function $(e, t) {
    return e.length <= t ? e : e.slice(0, t).replace(F, "").trimEnd();
}
n(932967);
var R = n(596556),
    W = n(533835),
    Z = n(624048),
    q = n(141227);
function B(e, t) {
    let n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "",
        l = (e ?? "").trim(),
        i = z.intl.formatToPlainString("added" === t ? O.default.nN91Bk : O.default.S7cmxq, {
            projectName: "" !== l ? l : "this app",
        }),
        r = n.trim();
    return "" === r
        ? i
        : `${i}

${r}`;
}
function H(e, t, n) {
    let l = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "";
    return n && "" === l.trim() && !(0, G.Zz)(e, t);
}
n(321073);
var X = n(945810),
    V = n(71393),
    J = n(576705),
    Y = n(711014),
    K = n(246338);
let Q = "library";
var ee = n(51906),
    et = n(775602),
    en = n(382483),
    el = n(46653),
    ei = n(487159),
    er = n(894443),
    ea = n(383134),
    eu = n(73153),
    es = n(426035),
    eo = n(238490),
    ed = n(664619),
    ec = n(814662),
    eg = n(962998),
    ef = n(868193),
    em = n(738604),
    ep = n(485845),
    eh = n(587895);
function ev(e) {
    let t = C.Ay.getProject(e);
    return null == t || (0, M.O8)(t) || null == t.guild_id ? null : t.application_id;
}
function ey(e) {
    let t = ev(e);
    if (null == t) return C.Ay.getIntegrationStatus(e)?.approvable_bot_permissions ?? null;
    let n = eh.A.isHydrated(t) ? eh.A.getApplication(t) : null;
    if (null == n) return null;
    let l = n.integrationTypesConfig?.[ep.b.GUILD_INSTALL]?.oauth2InstallParams ?? n.installParams,
        i = l?.permissions;
    return null != i && /^\d+$/.test(i) ? i : "0";
}
var eA = n(652215);
function ej(e) {
    let t = C.Ay.getIntegrationStatus(e);
    return (0, eo.Qg)({
        installScope: C.Ay.getProject(e)?.install_scope ?? null,
        previewReady: t?.preview_ready === !0,
        integrationInstalled: t?.integration_installed ?? null,
        botPermissionsChanged: t?.bot_permissions_changed === !0,
    });
}
async function ex(e, t) {
    try {
        await (0, P.U1)(e);
        let n = (0, ec.Zu)(C.Ay.getIntegrationStatus(e)),
            l = ey(t),
            i = null == n || null == l ? null : (0, ec.JV)(n, l);
        return (null != i && (await (0, P.rj)(e, i)), !0);
    } catch {
        return !1;
    }
}
function eb(e, t) {
    let n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
        l = C.Ay.getProject(e),
        i = null != t ? V.A.getGuild(t) : null;
    return (function (e) {
        let { project: t, guildId: n, appChannelId: l, canManageGuild: i = !1, canOpenOverlay: r = !1 } = e;
        if (null != n && null != l) return { type: "app_channel", guildId: n, channelId: l };
        let a = t?.supported_surfaces ?? [];
        return null != t && a.includes(M.q7.PROFILE_WIDGET)
            ? { type: "profile_widget", ...(null != n ? { guildId: n } : {}), applicationId: t.application_id }
            : null != t && a.includes(M.q7.BOT)
              ? { type: "bot_dm", botUserId: (0, es.Du)(t) }
              : null != n && a.includes(M.q7.AUTOMOD) && i
                ? { type: "automod", guildId: n }
                : r && null != t && a.includes(M.q7.OVERLAY)
                  ? { type: "overlay" }
                  : null;
    })({
        project: l,
        guildId: t,
        appChannelId: n,
        canManageGuild: null != i && J.A.can(eA.xBc.MANAGE_GUILD, i),
        canOpenOverlay: (0, I.de)(),
    });
}
function ew(e, t, n) {
    return "convert" === e
        ? null == t
            ? z.intl.string(O.default["2TH5KD"])
            : null != n
              ? z.intl.formatToPlainString(O.default["ic4+9u"], { server: n })
              : z.intl.string(O.default["5hZZcU"])
        : "customize" === e
          ? z.intl.string(O.default.nPHAZU)
          : null != n
            ? z.intl.formatToPlainString(O.default["4PdfX/"], { server: n })
            : z.intl.string(O.default.JdEug0);
}
function eS(e, t, n) {
    let l;
    return (
        (l =
            "convert" === e
                ? z.intl.string(O.default.OiqZcK)
                : "customize" === e
                  ? z.intl.string(O.default.f18FQe)
                  : null != t
                    ? z.intl.formatToPlainString(O.default.kixDyu, { server: t })
                    : z.intl.string(n ? O.default.FUZyEf : O.default["9oa9Om"])),
        [z.intl.string(O.default.hnnqud), z.intl.string(O.default.b4zSWD), l]
    );
}
var eP = n(627363),
    eC = n(625180),
    eI = n(457827),
    e_ = n(373677),
    ek = n(754027),
    eE = n(165610);
function eN(e) {
    let t = e.preview_application_id;
    if (null == t) return () => void 0;
    let n = (0, e_.PH)(null, (0, e_.hR)(e.preview_supported_surfaces)),
        l = (0, e_.hH)(null, n, e.remix_preview?.preview_app_channels ?? []),
        i = (0, ek.Op)((0, ek.jS)(e), n, l);
    return (
        eC.A.launchFrame({
            applicationId: t,
            surface: i,
            launch: null == l ? void 0 : { customId: l },
            showErrorModal: !1,
        }).catch(() => void 0),
        () => (0, eI.r)((0, eE.VA)(t, i))
    );
}
var eT = n(561580);
function eL(e, t) {
    (0, j.pX)(null != t ? (0, k.Oj)(t, e) : (0, k.hU)(e), { state: { conjureEntryPoint: "remix" } });
}
function eD(e) {
    let { project: t, currentGuildId: n, shareTicket: j, transitionState: k, onClose: N } = e,
        {
            guilds: T,
            destination: M,
            destinationGuild: F,
            changesType: es,
            setDestination: eo,
        } = (function (e, t) {
            let [n, l] = i.useState(null),
                a = (0, r.yK)(
                    [Y.Ay, V.A, J.A, X.Bt],
                    () => {
                        let e = [];
                        for (let n of Y.Ay.getFlattenedGuildIds()) {
                            let l = V.A.getGuild(n);
                            null != l && (0, K.sM)(l, t) && e.push(l);
                        }
                        return e;
                    },
                    [t],
                ),
                u = null != n && n !== Q ? (a.find((e) => e.id === n) ?? null) : null,
                s = "guild" === e.install_scope ? (0 === a.length ? Q : null) : Q,
                o = n === Q ? Q : (u?.id ?? s),
                d = null != o && o !== Q ? u : null,
                c = d?.id ?? null;
            return {
                guilds: a,
                destination: o,
                destinationGuild: d,
                changesType: null != o && (0, G.Zz)(e, c),
                setDestination: l,
            };
        })(t, "ConjureRemixModal"),
        ep = F?.id ?? null,
        eC = null != M,
        { owner: eI } = (0, w.A)(t, !0),
        [e_, ek] = i.useState(null),
        eE = null != e_ && e_.serverId === ep;
    (i.useEffect(() => {
        "unattempted" === C.Ay.getOwnedProjectsFetchState() && (0, P.listMyProjects)();
    }, []),
        i.useEffect(() => {
            null != ep && ep !== t.guild_id && "unattempted" === C.Ay.getGuildProjectsFetchState(ep) && (0, P.EY)(ep);
        }, [t.guild_id, ep]));
    let eD = (0, r.bG)(
            [C.Ay],
            () =>
                eC &&
                !eE &&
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
                })(t, ep, C.Ay.getOwnedProjects(), null != ep ? C.Ay.getSharedProjects(ep) : []),
            [eC, eE, t, ep],
        ),
        eG = i.useMemo(
            () =>
                eE
                    ? e_.name
                    : (function (e) {
                          let t = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
                              n = e.trim();
                          if (!t) return $(n, 128);
                          let l = Math.max(0, 128 - U("").length);
                          return U($(n, l));
                      })(t.name, eD),
            [eE, e_, t.name, eD],
        ),
        eM = es ? z.intl.string(null != F ? O.default.q0sZ1o : O.default.A7bjPh) : null;
    i.useEffect(() => {
        null != eM && u.O.announce(eM, "polite");
    }, [eM]);
    let [eO, ez] = i.useState(""),
        { permissions: eF, loading: eU } = (function (e) {
            let t = (0, r.bG)([C.Ay], () => ev(e), [e]),
                [n, l] = i.useState(null);
            i.useEffect(() => {
                if (null == t) return;
                let e = !0;
                return (
                    !(async function (t) {
                        try {
                            await eP.Ay.fetchApplications([t], !1);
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
                    [eh.A],
                    () => null != t && t !== n && !eh.A.isHydrated(t) && !eh.A.didFetchingApplicationFail(t),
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
                            await (0, P.U1)(e);
                        } catch {
                            t && o(e);
                        }
                    })(),
                    () => {
                        t = !1;
                    }
                );
            }, [e, u]);
            let d = (0, r.bG)([C.Ay, eh.A], () => ey(e), [e]);
            return {
                permissions: i.useMemo(() => (null == d ? [] : (0, ec.PR)(d)), [d]),
                loading: a || (u && s !== e),
            };
        })(t.id),
        [e$, eR] = i.useState("overview"),
        [eW, eZ] = i.useState("copy"),
        [eq, eB] = i.useState(null),
        eH = i.useRef(null),
        eX = i.useMemo(() => (0, G.yG)(t, eN, j), [t, j]);
    i.useEffect(() => () => eX.dismiss(), [eX]);
    let eV = (function (e) {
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
                            let g = el.default.getId();
                            function f() {
                                return el.default.getId() === g;
                            }
                            try {
                                let e = r.trim(),
                                    s = H(n, i, c, d),
                                    v = (function (e, t, n) {
                                        let l = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "",
                                            i =
                                                arguments.length > 4 && void 0 !== arguments[4]
                                                    ? arguments[4]
                                                    : (0, W.o)(e);
                                        return !!H(e, t, n, l) && (null == t || i);
                                    })(n, i, c, d),
                                    y = (0, G.Zz)(n, i),
                                    A = v ? "copy" : y ? "convert" : "customize",
                                    j = "copy" === A && null == i && (0, ea.k)(n),
                                    x = null != i ? (V.A.getGuild(i)?.name ?? null) : null,
                                    b = z.intl.formatToPlainString(O.default.lDV3VN, { projectName: e });
                                function m(e) {
                                    u.current && a(e);
                                }
                                function p(e, t, n, l) {
                                    m({
                                        kind: "running",
                                        title: b,
                                        subtitle: ew(A, t, n),
                                        steps: (0, ei.h)(eS(A, n, j), e, l),
                                    });
                                }
                                async function h(t, n, i, r) {
                                    if ((p(3, n, i), !u.current || !f())) return;
                                    let a = l ?? 260 * !et.Ay.useReducedMotion;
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
                                let { projectId: S, guildId: I } = w,
                                    _ = null != I ? (V.A.getGuild(I)?.name ?? null) : null,
                                    k = (function (e, t, n) {
                                        let l = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "",
                                            i = l.trim();
                                        return (0, G.Zz)(e, n)
                                            ? ((0, Z.u6)(t),
                                              (0, q.cb)(t, i, B(e.name, null != n ? "added" : "removed", i)))
                                            : ("" !== i && (0, R.dv)(t, i), Promise.resolve(!0));
                                    })(n, S, i, d);
                                (v || null == I || ex(S, n.id), p(1, I, _));
                                let E = await (function (e, t) {
                                    function n() {
                                        let t = er.A.getFailure(e);
                                        return null != t
                                            ? { ok: !1, reason: t }
                                            : er.A.isSetupCompleted(e) ||
                                                (!(er.A.isStarting(e) || null != er.A.getSetupStartedAt(e)) &&
                                                    C.Ay.getIntegrationStatus(e)?.preview_ready === !0)
                                              ? { ok: !0 }
                                              : null;
                                    }
                                    let l = n();
                                    if (null != l) return Promise.resolve(l);
                                    let i = er.A.getSetupStage(e);
                                    return (
                                        null != i && t(i),
                                        new Promise((l) => {
                                            let r = i,
                                                a = null != er.A.getSetupStartedAt(e),
                                                u = (e) => {
                                                    (clearTimeout(s),
                                                        er.A.removeChangeListener(o),
                                                        C.Ay.removeChangeListener(o),
                                                        l(e));
                                                },
                                                s = setTimeout(() => u({ ok: !0 }), a ? 45e3 : 3e4),
                                                o = () => {
                                                    a ||
                                                        null == er.A.getSetupStartedAt(e) ||
                                                        ((a = !0),
                                                        clearTimeout(s),
                                                        (s = setTimeout(() => u({ ok: !0 }), 45e3)));
                                                    let l = er.A.getSetupStage(e);
                                                    null != l && l !== r && ((r = l), t(l));
                                                    let i = n();
                                                    null != i && u(i);
                                                };
                                            (er.A.addChangeListener(o), C.Ay.addChangeListener(o));
                                        })
                                    );
                                })(S, (e) => {
                                    "preparing" === e && p(1, I, _, z.intl.string(O.default.rwUuys));
                                });
                                if (!f()) return w;
                                if (!E.ok)
                                    return (
                                        y && (0, Z.MX)(S),
                                        m({
                                            kind: "failed",
                                            projectId: S,
                                            guildId: I,
                                            title: b,
                                            subtitle: ew(A, I, _),
                                            steps: (0, ei.h)(eS(A, _, j), 1, void 0, 1),
                                            error: z.intl.formatToPlainString(O.default.Up6Ssw, { reason: E.reason }),
                                        }),
                                        w
                                    );
                                y && (0, Z.E8)(S, k);
                                let N = null != I && !1 === er.A.getSourceLive(S);
                                if ("copy" !== A || N) return (N && v && ex(S, n.id), await h(S, I, _, null), w);
                                if ((p(2, I, _), null != I)) {
                                    let e = await (async function (e, t, n, l) {
                                        let i,
                                            r = el.default.getId();
                                        function a() {
                                            return el.default.getId() === r;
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
                                                                    await (0, P.U1)(e);
                                                                } catch {}
                                                                l();
                                                            })());
                                                    }));
                                            if ((l?.onPreviewWaiting?.(!1), !t || !a())) return null;
                                        }
                                        if (
                                            !(await ex(e, n)) ||
                                            !a() ||
                                            null != (0, ec.Zu)(C.Ay.getIntegrationStatus(e))
                                        )
                                            return null;
                                        if (!(0, ec.Qq)(C.Ay.getIntegrationStatus(e)) && ej(e)) {
                                            l?.onConsentWaiting?.(!0);
                                            try {
                                                if ((await (0, em.vL)(e, t)) !== "approved") return null;
                                            } catch {
                                                return null;
                                            } finally {
                                                l?.onConsentWaiting?.(!1);
                                            }
                                            if (!a() || ej(e)) return null;
                                        }
                                        try {
                                            let t = await (0, eg.TV)(e);
                                            i = !0 === t.ok ? null : (0, ef.A)(t);
                                        } catch (e) {
                                            i = e instanceof Error ? e.message : z.intl.string(O.default.gMWZeG);
                                        }
                                        if (!a()) return null;
                                        if (null != i)
                                            return (
                                                eu.h.dispatch({
                                                    type: "CONJURE_PROJECT_PUBLISH_FAILED",
                                                    projectId: e,
                                                    message: i,
                                                }),
                                                null
                                            );
                                        try {
                                            await (0, ed.tZ)(e, { isPreview: !1 });
                                        } catch {}
                                        return { appChannelId: await (0, em.T3)(e, t) };
                                    })(S, I, n.id, {
                                        onPreviewWaiting: (e) =>
                                            p(e ? 1 : 2, I, _, e ? z.intl.string(O.default.rwUuys) : void 0),
                                        onConsentWaiting: (e) =>
                                            p(2, I, _, e ? z.intl.string(O.default.JZWWkt) : void 0),
                                    });
                                    if (!f()) return w;
                                    let t = null != e ? eb(S, I, e.appChannelId) : null;
                                    return (await h(S, I, _, t), w);
                                }
                                if (
                                    (await (async function (e, t, n) {
                                        function l() {
                                            return el.default.getId() === n;
                                        }
                                        try {
                                            await (0, P.U1)(e);
                                        } catch {}
                                        if (!l()) return;
                                        let i = (0, ea.k)(t);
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
                                                                  er.A.removeChangeListener(i),
                                                                  t(e));
                                                          },
                                                          i = () => {
                                                              if (null != er.A.getFailure(e)) return void l(null);
                                                              let t = n();
                                                              null != t && l(t);
                                                          },
                                                          r = setTimeout(() => l(C.Ay.getProject(e) ?? null), 15e3);
                                                      (C.Ay.addChangeListener(i), er.A.addChangeListener(i));
                                                  });
                                        })(e, !0);
                                        l() &&
                                            i &&
                                            null != r &&
                                            (0, ea.k)(r) &&
                                            (await (0, ee.yO)((0, en.un)(r.application_id, { force: !0 })),
                                            l() && (0, ea.D)(r.application_id, !0));
                                    })(S, n, g),
                                    !f())
                                )
                                    return w;
                                let T = eb(S, null);
                                return (await h(S, null, null, T), w);
                            } finally {
                                s.current = !1;
                            }
                        },
                        [t, l],
                    ),
                }
            );
        })({
            remix: eX,
            onComplete: i.useCallback(
                (e) => {
                    let n = (0, b.Vd)(eH.current),
                        l = C.Ay.getProject(e.projectId) ?? t;
                    (N(),
                        (0, b.HW)({
                            project: l,
                            label: e.name,
                            target: (0, b.TW)(e.guildId),
                            sourceRect: n,
                            onLanded: () => {
                                null != e.destination
                                    ? (0, I.D5)(e.destination, { transitionToGuildFirst: !0 })
                                    : eL(e.projectId, e.guildId);
                            },
                        }));
                },
                [N, t],
            ),
        }),
        { phase: eJ } = eV,
        eY = "running" === eJ.kind,
        eK =
            0 ===
                (i.useEffect(() => {
                    (0, P.b8)();
                }, []),
                (0, r.bG)([C.Ay], () => {
                    let e = C.Ay.getMaxProjects();
                    return null != e && C.Ay.hasFetchedOwnedProjects()
                        ? Math.max(0, e - C.Ay.getOwnedProjects().length)
                        : null;
                })) &&
            !eY &&
            !eE,
        eQ = eC && (0, G.$c)(eG) && !eK,
        e0 = i.useMemo(
            () =>
                (function () {
                    let e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "";
                    return 64e3 - Math.max(B(e, "added").length, B(e, "removed").length) - 2;
                })(t.name),
            [t.name],
        ),
        e3 = i.useCallback(() => {
            null != eI &&
                (N(), (0, x.openUserProfileModal)({ userId: eI.id, guildId: n ?? void 0, appContext: eA.BRT.APP }));
        }, [n, N, eI]),
        e1 = null == M ? null : (ep ?? "user"),
        e4 = i.useCallback((e) => eo("user" === e ? Q : e), [eo]),
        e5 = i.useCallback(
            async (e) => {
                if (!eQ) return;
                let n = "copy" === e,
                    l = await eV.start({ source: t, serverId: ep, name: eG, changes: n ? "" : eO, autoUpdates: n });
                l?.ok === !1 &&
                    (ek(l.kept ? { serverId: ep, name: eG } : null),
                    (0, s.P0)({ text: l.message, variant: "critical" }));
            },
            [eQ, eV, t, ep, eG, eO],
        );
    if ("running" === eJ.kind)
        return (0, l.jsx)(a.d, {
            transitionState: k,
            onClose: N,
            size: "sm",
            paddingSize: "sm",
            "aria-label": eJ.title,
            children: (0, l.jsx)(D.A, {
                project: t,
                title: eJ.title,
                subtitle: eJ.subtitle,
                steps: eJ.steps,
                cardRef: eH,
            }),
        });
    if ("failed" === eJ.kind)
        return (0, l.jsx)(a.d, {
            transitionState: k,
            onClose: N,
            size: "sm",
            paddingSize: "sm",
            "aria-label": eJ.title,
            children: (0, l.jsx)(D.A, {
                project: t,
                title: eJ.title,
                subtitle: eJ.subtitle,
                steps: eJ.steps,
                error: eJ.error,
                actions: [
                    {
                        text: z.intl.string(z.t.cpT0Cq),
                        variant: "secondary",
                        onClick: () => {
                            N();
                        },
                    },
                    {
                        text: z.intl.string(O.default["3PvN9Y"]),
                        variant: "primary",
                        onClick: () => {
                            (N(), eL(eJ.projectId, eJ.guildId));
                        },
                    },
                ],
            }),
        });
    let e8 = null != ep && eF.length > 0,
        e7 = "permissions" !== e$ || e8 ? e$ : "overview",
        e2 = (e, t) => {
            (eB(t), eR(e));
        },
        e6 = (e) => {
            if (eQ && !eU) {
                if (e8) {
                    (eZ(e), e2("permissions", "forward"));
                    return;
                }
                e5(e);
            }
        },
        e9 = z.intl.string(O.default.YvPDPG),
        te = z.intl.string(O.default.HIEWCZ),
        tt = z.intl.string(O.default["ttKjC/"]),
        tn =
            "customize" === e7
                ? `${te}: ${t.name}`
                : "permissions" === e7
                  ? z.intl.string(O.default.XWgAfc)
                  : `${e9}: ${t.name}`,
        tl = null == eq ? void 0 : "forward" === eq ? eT.sY : eT.aX,
        ti = "permissions" !== e7,
        tr = (0, l.jsxs)("div", {
            className: eT._L,
            children: [
                (0, l.jsx)(E.A, { project: t, size: "card" }),
                (0, l.jsxs)("div", {
                    className: eT.nl,
                    children: [
                        (0, l.jsx)(o.E, {
                            variant: "body-md/semibold",
                            color: "text-strong",
                            className: eT.DD,
                            children: t.name,
                        }),
                        null != eI
                            ? (0, l.jsx)(S.Ay, {
                                  creator: eI,
                                  guildId: n,
                                  onOpenCreatorProfile: e3,
                                  onBeforeOpenConjure: N,
                              })
                            : null,
                    ],
                }),
            ],
        });
    return (0, l.jsx)(a.d, {
        transitionState: k,
        onClose: N,
        size: "md",
        paddingSize: "sm",
        "aria-label": tn,
        children: (0, l.jsxs)("div", {
            className: eT.Nr,
            children: [
                ti ? (0, l.jsx)(d.h, { color: "blue", className: eT.D7, "aria-hidden": !0 }) : null,
                (0, l.jsx)("div", { className: eT.b, children: (0, l.jsx)(c.s_, { shouldColorMix: ti }) }),
                (0, l.jsx)(
                    "div",
                    {
                        className: tl,
                        children: (0, l.jsx)(g.F, {
                            children:
                                "overview" === e7
                                    ? (0, l.jsxs)("div", {
                                          className: eT.nj,
                                          children: [
                                              (0, l.jsxs)("div", {
                                                  className: eT.BH,
                                                  children: [
                                                      (0, l.jsx)("div", {
                                                          className: eT.$,
                                                          children: (0, l.jsx)(f.D, {
                                                              variant: "heading-lg/semibold",
                                                              color: "text-strong",
                                                              children: e9,
                                                          }),
                                                      }),
                                                      tr,
                                                  ],
                                              }),
                                              (0, l.jsxs)("div", {
                                                  className: eT.A2,
                                                  children: [
                                                      (0, l.jsx)(o.E, {
                                                          variant: "body-sm/medium",
                                                          color: "text-strong",
                                                          children: z.intl.string(O.default.XGobu3),
                                                      }),
                                                      (0, l.jsxs)("div", {
                                                          className: eT.HP,
                                                          children: [
                                                              (0, l.jsx)(o.E, {
                                                                  variant: "body-sm/medium",
                                                                  color: "text-subtle",
                                                                  children: z.intl.string(O.default.SA8547),
                                                              }),
                                                              (0, l.jsx)(_.A, {
                                                                  target: e1,
                                                                  guilds: T,
                                                                  onChange: e4,
                                                                  position: "bottom",
                                                              }),
                                                          ],
                                                      }),
                                                      null != eM
                                                          ? (0, l.jsx)(o.E, {
                                                                variant: "body-xs/normal",
                                                                color: "text-subtle",
                                                                className: eT.xr,
                                                                children: eM,
                                                            })
                                                          : null,
                                                  ],
                                              }),
                                              eK
                                                  ? (0, l.jsx)(m.w, {
                                                        type: "warning",
                                                        role: "status",
                                                        message: z.intl.string(O.default["lh+h/p"]),
                                                    })
                                                  : null,
                                              (0, l.jsx)("div", {
                                                  className: eT.qr,
                                                  children: (0, l.jsxs)(p.e, {
                                                      justify: "end",
                                                      children: [
                                                          (0, l.jsx)(h.$, {
                                                              variant: "secondary",
                                                              text: z.intl.string(O.default.k163Pt),
                                                              disabled: !eC,
                                                              onClick: () => e2("customize", "forward"),
                                                          }),
                                                          (0, l.jsx)(h.$, {
                                                              variant: "primary",
                                                              autoFocus: eC,
                                                              text: tt,
                                                              disabled: !eQ || eU,
                                                              onClick: () => e6("copy"),
                                                          }),
                                                      ],
                                                  }),
                                              }),
                                          ],
                                      })
                                    : "customize" === e7
                                      ? (0, l.jsxs)("div", {
                                            className: eT.nj,
                                            children: [
                                                (0, l.jsxs)("div", {
                                                    className: eT.BH,
                                                    children: [
                                                        (0, l.jsx)("div", {
                                                            className: eT.$,
                                                            children: (0, l.jsx)(f.D, {
                                                                variant: "heading-lg/semibold",
                                                                color: "text-strong",
                                                                children: te,
                                                            }),
                                                        }),
                                                        tr,
                                                    ],
                                                }),
                                                (0, l.jsx)(v.f, {
                                                    label: z.intl.string(O.default["ubBv3/"]),
                                                    placeholder: z.intl.string(O.default.Da7zsg),
                                                    value: eO,
                                                    onChange: ez,
                                                    maxLength: e0,
                                                    showRemainingCharacterCount: !1,
                                                    rows: 3,
                                                }),
                                                eK
                                                    ? (0, l.jsx)(m.w, {
                                                          type: "warning",
                                                          role: "status",
                                                          message: z.intl.string(O.default["lh+h/p"]),
                                                      })
                                                    : null,
                                                (0, l.jsxs)("div", {
                                                    className: eT.Mq,
                                                    children: [
                                                        (0, l.jsx)(h.$, {
                                                            variant: "secondary",
                                                            text: z.intl.string(z.t["13/7kX"]),
                                                            onClick: () => e2("overview", "back"),
                                                        }),
                                                        (0, l.jsx)(h.$, {
                                                            variant: "primary",
                                                            text: tt,
                                                            disabled: !eQ || eU,
                                                            onClick: () => e6("remix"),
                                                        }),
                                                    ],
                                                }),
                                            ],
                                        })
                                      : null != F
                                        ? (0, l.jsxs)("div", {
                                              className: eT.nj,
                                              children: [
                                                  (0, l.jsx)("div", {
                                                      className: eT.uI,
                                                      children: (0, l.jsx)(f.D, {
                                                          variant: "heading-lg/semibold",
                                                          color: "text-strong",
                                                          children: z.intl.string(O.default.XWgAfc),
                                                      }),
                                                  }),
                                                  (0, l.jsxs)(y.B, {
                                                      gap: 16,
                                                      children: [
                                                          (0, l.jsx)(o.E, {
                                                              variant: "body-md/normal",
                                                              color: "text-subtle",
                                                              children: z.intl.formatToPlainString(
                                                                  O.default["j6ScA+"],
                                                                  { projectName: eG.trim(), server: F.name },
                                                              ),
                                                          }),
                                                          (0, l.jsx)(A.D, {
                                                              label: z.intl.string(O.default.BQlj3j),
                                                              children: (e) =>
                                                                  (0, l.jsx)(L, {
                                                                      permissions: eF,
                                                                      "aria-labelledby": e.labelId,
                                                                  }),
                                                          }),
                                                      ],
                                                  }),
                                                  (0, l.jsxs)("div", {
                                                      className: eT.Mq,
                                                      children: [
                                                          (0, l.jsx)(h.$, {
                                                              variant: "secondary",
                                                              text: z.intl.string(z.t["13/7kX"]),
                                                              onClick: () =>
                                                                  e2("remix" === eW ? "customize" : "overview", "back"),
                                                          }),
                                                          (0, l.jsx)(h.$, {
                                                              variant: "primary",
                                                              autoFocus: !0,
                                                              text: tt,
                                                              disabled: !eQ || eU,
                                                              onClick: () => e5(eW),
                                                          }),
                                                      ],
                                                  }),
                                              ],
                                          })
                                        : null,
                        }),
                    },
                    e7,
                ),
            ],
        }),
    });
}
