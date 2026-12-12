l.d(t, { default: () => ex });
var n = l(477900),
    i = l(582128),
    a = l(404938),
    r = l(323384),
    s = l(834730),
    u = l(331322),
    d = l(452027),
    o = l(103557),
    c = l(866665),
    p = l(559106),
    g = l(885574),
    m = l(143129),
    f = l(95477),
    h = l(890497),
    y = l(71393),
    j = l(855986),
    x = l(233470),
    v = l(260498),
    A = l(951178),
    b = l(845079),
    I = l(231483),
    w = l(532076);
function _(e) {
    let { permissions: t, "aria-labelledby": l } = e;
    return (0, n.jsx)("ul", {
        className: w.p,
        "aria-labelledby": l,
        children: t.map((e) =>
            (0, n.jsxs)(
                "li",
                {
                    className: w.n,
                    children: [
                        (0, n.jsx)(I.ShieldIcon, { size: "xs", color: "currentColor", "aria-hidden": !0 }),
                        (0, n.jsx)(s.E, { variant: "body-sm/medium", color: "text-strong", children: e }),
                    ],
                },
                e,
            ),
        ),
    });
}
var S = l(947275),
    E = l(782545),
    C = l(661106),
    P = l(258576),
    N = l(146587);
let k = /[\uD800-\uDBFF]$/;
function G(e) {
    return N.intl.formatToPlainString(P.default.F6fHag, { projectName: e });
}
l(321073);
var T = l(945810),
    M = l(576705),
    L = l(711014),
    O = l(246338);
let D = "library";
var F = l(627363),
    H = l(587895),
    R = l(814662),
    U = l(485845);
function Z(e) {
    let t = v.Ay.getProject(e);
    return null == t || (0, A.O8)(t) || null == t.guild_id ? null : t.application_id;
}
function B(e) {
    let t = Z(e);
    if (null == t) return v.Ay.getIntegrationStatus(e)?.approvable_bot_permissions ?? null;
    let l = H.A.isHydrated(t) ? H.A.getApplication(t) : null;
    if (null == l) return null;
    let n = l.integrationTypesConfig?.[U.b.GUILD_INSTALL]?.oauth2InstallParams ?? l.installParams,
        i = n?.permissions;
    return null != i && /^\d+$/.test(i) ? i : "0";
}
var z = l(625180),
    q = l(457827),
    X = l(373677),
    J = l(754027),
    V = l(165610);
function W(e) {
    let t = e.preview_application_id;
    if (null == t) return () => void 0;
    let l = (0, X.PH)(null, (0, X.hR)(e.preview_supported_surfaces)),
        n = (0, X.hH)(null, l, e.remix_preview?.preview_app_channels ?? []),
        i = (0, J.Op)((0, J.jS)(e), l, n);
    return (
        z.A.launchFrame({
            applicationId: t,
            surface: i,
            launch: null == n ? void 0 : { customId: n },
            showErrorModal: !1,
        }).catch(() => void 0),
        () => (0, q.r)((0, V.VA)(t, i))
    );
}
var Q = l(858899),
    K = l(976860),
    $ = l(751841),
    Y = l(381991),
    ee = l(596556),
    et = l(73153),
    el = l(899434),
    en = l(426035),
    ei = l(238490),
    ea = l(664619),
    er = l(962998),
    es = l(868193),
    eu = l(738604),
    ed = l(652215);
function eo(e) {
    let t = v.Ay.getIntegrationStatus(e);
    return (0, ei.Qg)({
        installScope: v.Ay.getProject(e)?.install_scope ?? null,
        previewReady: t?.preview_ready === !0,
        integrationInstalled: t?.integration_installed ?? null,
        botPermissionsChanged: t?.bot_permissions_changed === !0,
    });
}
async function ec(e, t) {
    try {
        await (0, x.U1)(e);
        let l = (0, R.Zu)(v.Ay.getIntegrationStatus(e)),
            n = B(t),
            i = null == l || null == n ? null : (0, R.JV)(l, n);
        return (null != i && (await (0, x.rj)(e, i)), !0);
    } catch {
        return !1;
    }
}
function ep(e, t) {
    let l = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
        n = v.Ay.getProject(e),
        i = null != t ? y.A.getGuild(t) : null,
        a = (function (e) {
            let { project: t, guildId: l, appChannelId: n, canManageGuild: i = !1 } = e;
            if (null != l && null != n) return { type: "app_channel", guildId: l, channelId: n };
            let a = t?.supported_surfaces ?? [];
            return null != t && a.includes(A.q7.PROFILE_WIDGET)
                ? { type: "profile_widget", ...(null != l ? { guildId: l } : {}), applicationId: t.application_id }
                : null != t && a.includes(A.q7.BOT)
                  ? { type: "bot_dm", botUserId: (0, en.Du)(t) }
                  : null != l && a.includes(A.q7.AUTOMOD) && i
                    ? { type: "automod", guildId: l }
                    : null != l
                      ? { type: "server", guildId: l }
                      : null;
        })({ project: n, guildId: t, appChannelId: l, canManageGuild: null != i && M.A.can(ed.xBc.MANAGE_GUILD, i) });
    return null != a && ((0, el.D5)(a, { transitionToGuildFirst: !0 }), !0);
}
var eg = l(775434),
    em = l(192308),
    ef = l(231723),
    eh = l(289873);
function ey(e) {
    let { projectId: t, ...l } = e,
        { transitionState: i, onClose: r } = l,
        s = i === ef.ip.ENTERING || i === ef.ip.ENTERED;
    return (
        (0, eg.Ay)(t, s, r, el.lG),
        (0, n.jsx)(a.a, {
            ...l,
            title: N.intl.string(P.default.k3tQjA),
            actions: [],
            children: (0, n.jsx)(u.B, { align: "center", children: (0, n.jsx)(eh.y, {}) }),
        })
    );
}
var ej = l(561580);
function ex(e) {
    let { project: t, currentGuildId: l, shareTicket: A, transitionState: I, onClose: w } = e,
        U = "guild" === t.install_scope,
        {
            guilds: z,
            destination: q,
            destinationGuild: X,
            changesType: J,
            setDestination: V,
        } = (function (e, t, l) {
            let [n, a] = i.useState(null),
                r = (0, j.yK)(
                    [L.Ay, y.A, M.A, T.Bt],
                    () => {
                        let e = [];
                        for (let t of L.Ay.getFlattenedGuildIds()) {
                            let n = y.A.getGuild(t);
                            null != n && (0, O.sM)(n, l) && e.push(n);
                        }
                        return e;
                    },
                    [l],
                ),
                s = null != n ? r.find((e) => e.id === n) : void 0,
                u = "guild" === e.install_scope ? (r.find((e) => e.id === t) ?? r[0] ?? null) : null,
                d = n === D ? null : (s ?? u),
                o = d?.id ?? null;
            return {
                guilds: r,
                destination: o ?? D,
                destinationGuild: d,
                changesType: (0, C.Zz)(e, o),
                setDestination: a,
            };
        })(t, l, "ConjureRemixModal"),
        el = X?.id ?? null,
        [en, ei] = i.useState(""),
        [ed, ef] = i.useState(!0),
        [eh, ex] = i.useState(() => {
            var e;
            let l;
            return (
                (e = t.name),
                (l = Math.max(0, 128 - G("").length)),
                e.length <= l ? G(e) : G(e.slice(0, l).replace(k, "").trimEnd())
            );
        }),
        [ev, eA] = i.useState(!1),
        [eb, eI] = i.useState(!1),
        [ew, e_] = i.useState(null),
        { permissions: eS, loading: eE } = (function (e) {
            let t = (0, j.bG)([v.Ay], () => Z(e), [e]),
                [l, n] = i.useState(null);
            i.useEffect(() => {
                if (null == t) return;
                let e = !0;
                return (
                    !(async function (t) {
                        try {
                            await F.Ay.fetchApplications([t], !1);
                        } catch {
                            e && n(t);
                        }
                    })(t),
                    () => {
                        e = !1;
                    }
                );
            }, [t]);
            let a = (0, j.bG)(
                    [H.A],
                    () => null != t && t !== l && !H.A.isHydrated(t) && !H.A.didFetchingApplicationFail(t),
                    [t, l],
                ),
                r = (0, j.bG)(
                    [v.Ay],
                    () => null == t && null != v.Ay.getProject(e) && null == v.Ay.getIntegrationStatus(e),
                    [e, t],
                ),
                [s, u] = i.useState(null);
            i.useEffect(() => {
                if (!r) return;
                let t = !0;
                return (
                    !(async function () {
                        try {
                            await (0, x.U1)(e);
                        } catch {
                            t && u(e);
                        }
                    })(),
                    () => {
                        t = !1;
                    }
                );
            }, [e, r]);
            let d = (0, j.bG)([v.Ay, H.A], () => B(e), [e]);
            return { permissions: i.useMemo(() => (null == d ? [] : (0, R.PR)(d)), [d]), loading: a || (r && s !== e) };
        })(t.id),
        [eC, eP] = i.useState("details"),
        [eN, ek] = i.useState(null),
        eG = i.useMemo(() => (0, C.yG)(t, W, A), [t, A]);
    i.useEffect(() => () => eG.dismiss(), [eG]);
    let eT = i.useMemo(
            () => (0, E.A)({ value: D, label: N.intl.string(P.default["0Vceid"]), leading: r.AppsIcon }, z),
            [z],
        ),
        eM = J
            ? N.intl.format(U ? P.default["e4/NHU"] : P.default.Olyu9M, {
                  projectName: t.name,
                  warningHook: (e, t) =>
                      (0, n.jsx)(
                          s.E,
                          { tag: "span", variant: "body-xs/normal", color: "text-feedback-warning", children: e },
                          t,
                      ),
              })
            : void 0,
        eL = "" !== en.trim() || J,
        eO =
            0 ===
                (i.useEffect(() => {
                    (0, x.b8)();
                }, []),
                (0, j.bG)([v.Ay], () => {
                    let e = v.Ay.getMaxProjects();
                    return null != e && v.Ay.hasFetchedOwnedProjects()
                        ? Math.max(0, e - v.Ay.getOwnedProjects().length)
                        : null;
                })) &&
            !ev &&
            !eb,
        eD = (0, C.$c)(eh) && !eO,
        eF = i.useMemo(() => (0, S.IS)(), []),
        eH = i.useCallback(async () => {
            if (!eD) return;
            eA(!0);
            let e = await (async function (e, t, l, i, a) {
                var r, s;
                let { source: u, name: d, changes: o, autoUpdates: c } = l,
                    p = (function (e, t, l) {
                        let n = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "";
                        return l && "" === n.trim() && !(0, C.Zz)(e, t);
                    })(u, t, c, o),
                    g = null,
                    m = await e.confirm(t, p ? { name: d, copy: !0 } : { name: d }, (e, t) => {
                        (p && null != t) ||
                            ((g = e),
                            (0, K.pX)(null != t ? (0, $.Oj)(t, e) : (0, $.hU)(e), {
                                state: { conjureEntryPoint: "remix" },
                            }),
                            i());
                    });
                if (null == m) return null;
                if (!m.ok) {
                    return (
                        (0, Q.P0)({ text: m.message, variant: "critical" }),
                        m.kept || null == g || ((r = g), (0, $.Xj)((0, K.JK)().location.pathname) !== r) || (0, K.aX)(),
                        m
                    );
                }
                if (
                    (!(function (e, t, l) {
                        let n = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "",
                            i = n.trim();
                        (0, C.Zz)(e, l)
                            ? (0, S.KA)(t, (0, S.Is)(null != l ? "added" : "removed", i))
                            : "" !== i && (0, ee.dv)(t, i);
                    })(u, m.projectId, t, o),
                    p || null == m.guildId || ec(m.projectId, u.id),
                    null == g)
                ) {
                    if (p && null != m.guildId) {
                        a?.(m.guildId);
                        let e = await (async function (e, t, l) {
                            let n;
                            if (
                                v.Ay.getIntegrationStatus(e)?.preview_ready !== !0 ||
                                !(await ec(e, l)) ||
                                null != (0, R.Zu)(v.Ay.getIntegrationStatus(e))
                            )
                                return null;
                            if (!(0, R.Qq)(v.Ay.getIntegrationStatus(e)) && eo(e)) {
                                try {
                                    if ((await (0, eu.vL)(e, t)) !== "approved") return null;
                                } catch {
                                    return null;
                                }
                                if (eo(e)) return null;
                            }
                            try {
                                let t = await (0, er.TV)(e);
                                n = !0 === t.ok ? null : (0, es.A)(t);
                            } catch (e) {
                                n = e instanceof Error ? e.message : N.intl.string(P.default.gMWZeG);
                            }
                            if (null != n)
                                return (
                                    et.h.dispatch({ type: "CONJURE_PROJECT_PUBLISH_FAILED", projectId: e, message: n }),
                                    null
                                );
                            try {
                                await (0, ea.tZ)(e, { isPreview: !1 });
                            } catch {}
                            return { appChannelId: await (0, eu.T3)(e, t) };
                        })(m.projectId, m.guildId, u.id);
                        if (null != e) return (ep(m.projectId, m.guildId, e.appChannelId), i(), m);
                    }
                    ((0, Y.A)(m.projectId, "remix"), i());
                }
                if (p && null == m.guildId)
                    if ((0, eg.kr)(u)) {
                        ((s = m.projectId),
                            (0, em.mM)(() => Promise.resolve((e) => (0, n.jsx)(ey, { ...e, projectId: s }))));
                    } else ep(m.projectId, null);
                return m;
            })(eG, el, { source: t, name: eh, changes: en, autoUpdates: ed }, w, (e) =>
                e_(y.A.getGuild(e)?.name ?? ""),
            );
            e?.ok === !1 && (eI(e.kept), eA(!1));
        }, [eG, el, t, eh, en, ed, eD, w]),
        eR = null != el && eS.length > 0,
        eU = eR && "permissions" === eC,
        eZ = i.useCallback((e) => {
            (ek("permissions" === e ? "forward" : "back"), eP(e));
        }, []),
        eB = N.intl.string(null != el ? P.default.eayJhs : P.default.HC4Z7C),
        ez = N.intl.string(P.default.LhVLqL),
        eq = N.intl.string(P.default["6qjRAz"]),
        eX =
            null != ew
                ? (0, n.jsx)("div", {
                      role: "status",
                      children: (0, n.jsx)(s.E, {
                          variant: "body-sm/normal",
                          color: "text-muted",
                          children: N.intl.formatToPlainString(P.default.O25g5n, {
                              projectName: eh.trim(),
                              server: ew,
                          }),
                      }),
                  })
                : null;
    return (0, n.jsx)(a.a, {
        transitionState: I,
        onClose: w,
        title: N.intl.string(P.default.XWgAfc),
        size: "md",
        notice: eO ? { message: N.intl.string(P.default["lh+h/p"]), type: "warning", role: "status" } : void 0,
        actions: [
            eU
                ? {
                      text: N.intl.string(N.t["13/7kX"]),
                      variant: "secondary",
                      onClick: () => eZ("details"),
                      disabled: ev,
                  }
                : { text: N.intl.string(N.t["ETE/oC"]), variant: "secondary", onClick: w, disabled: ev },
            eR && !eU
                ? {
                      text: N.intl.string(N.t.PDTjLN),
                      variant: "primary",
                      onClick: () => eZ("permissions"),
                      disabled: !eD || eE,
                  }
                : { text: eB, variant: "primary", onClick: eH, loading: ev, disabled: !eD || eE },
        ],
        children: (0, n.jsx)(
            "div",
            {
                className: null == eN ? void 0 : "forward" === eN ? ej.sY : ej.aX,
                children:
                    eU && null != X
                        ? (0, n.jsxs)(u.B, {
                              gap: 16,
                              children: [
                                  (0, n.jsx)(s.E, {
                                      variant: "body-md/normal",
                                      color: "text-subtle",
                                      children: N.intl.formatToPlainString(P.default["j6ScA+"], {
                                          projectName: eh.trim(),
                                          server: X.name,
                                      }),
                                  }),
                                  (0, n.jsx)(d.D, {
                                      label: N.intl.string(P.default.BQlj3j),
                                      children: (e) => (0, n.jsx)(_, { permissions: eS, "aria-labelledby": e.labelId }),
                                  }),
                                  eX,
                              ],
                          })
                        : (0, n.jsxs)(u.B, {
                              gap: 24,
                              children: [
                                  (0, n.jsx)(s.E, {
                                      variant: "body-md/normal",
                                      color: "text-subtle",
                                      children: N.intl.format(P.default["aR/jb7"], {
                                          projectName: t.name,
                                          projectHook: (e, l) =>
                                              (0, n.jsxs)(
                                                  "span",
                                                  {
                                                      className: ej.sP,
                                                      children: [
                                                          (0, n.jsx)(b.A, {
                                                              project: t,
                                                              size: "header",
                                                              className: ej.pI,
                                                          }),
                                                          (0, n.jsx)(s.E, {
                                                              tag: "span",
                                                              variant: "body-md/medium",
                                                              color: "text-strong",
                                                              className: ej.VZ,
                                                              children: e,
                                                          }),
                                                      ],
                                                  },
                                                  l,
                                              ),
                                      }),
                                  }),
                                  (0, n.jsx)(o.f, {
                                      label: N.intl.string(P.default["deAv/Y"]),
                                      placeholder: N.intl.string(P.default["vhUp/8"]),
                                      value: en,
                                      onChange: ei,
                                      maxLength: eF,
                                      rows: 3,
                                      disabled: ev,
                                  }),
                                  (0, n.jsxs)("div", {
                                      className: ej.wP,
                                      children: [
                                          (0, n.jsxs)("div", {
                                              className: ej.QI,
                                              children: [
                                                  (0, n.jsx)(s.E, {
                                                      variant: "body-md/medium",
                                                      color: "text-strong",
                                                      "aria-hidden": !0,
                                                      children: ez,
                                                  }),
                                                  (0, n.jsx)(c.m, {
                                                      text: eq,
                                                      asContainer: !0,
                                                      ariaHidden: !0,
                                                      children: (0, n.jsx)(p.vN, {
                                                          children: (0, n.jsx)("span", {
                                                              className: ej.pq,
                                                              role: "img",
                                                              "aria-label": eq,
                                                              tabIndex: 0,
                                                              children: (0, n.jsx)(g.CircleInformationIcon, {
                                                                  size: "xxs",
                                                                  color: "currentColor",
                                                              }),
                                                          }),
                                                      }),
                                                  }),
                                              ],
                                          }),
                                          (0, n.jsx)("div", {
                                              className: ej.gx,
                                              children: (0, n.jsx)(m.d, {
                                                  label: ez,
                                                  hideLabel: !0,
                                                  checked: ed && !eL,
                                                  disabled: ev || eL,
                                                  onChange: ef,
                                              }),
                                          }),
                                      ],
                                  }),
                                  (0, n.jsx)(f.k, {
                                      label: N.intl.string(P.default["7gI+sw"]),
                                      value: eh,
                                      onChange: ex,
                                      maxLength: 128,
                                      disabled: ev,
                                      fullWidth: !0,
                                  }),
                                  (0, n.jsx)(h.Z, {
                                      selectionMode: "single",
                                      label: N.intl.string(P.default["maL0+X"]),
                                      description: N.intl.formatToPlainString(
                                          U ? P.default.y16i9W : P.default["NG/E0J"],
                                          { projectName: t.name },
                                      ),
                                      helperText: eM,
                                      options: eT,
                                      value: q,
                                      onSelectionChange: V,
                                      disabled: ev,
                                      fullWidth: !0,
                                  }),
                                  eX,
                              ],
                          }),
            },
            eU ? "permissions" : "details",
        ),
    });
}
