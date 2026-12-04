l.d(t, { default: () => ec });
var n = l(477900),
    a = l(582128),
    i = l(404938),
    r = l(323384),
    s = l(834730),
    u = l(331322),
    d = l(452027),
    o = l(103557),
    c = l(866665),
    g = l(559106),
    p = l(885574),
    m = l(143129),
    h = l(95477),
    f = l(890497),
    y = l(71393),
    x = l(855986),
    j = l(233470),
    v = l(260498);
l(951178);
var b = l(845079),
    A = l(231483),
    I = l(532076);
function w(e) {
    let { permissions: t, "aria-labelledby": l } = e;
    return (0, n.jsx)("ul", {
        className: I.p,
        "aria-labelledby": l,
        children: t.map((e) =>
            (0, n.jsxs)(
                "li",
                {
                    className: I.n,
                    children: [
                        (0, n.jsx)(A.ShieldIcon, { size: "xs", color: "currentColor", "aria-hidden": !0 }),
                        (0, n.jsx)(s.E, { variant: "body-sm/medium", color: "text-strong", children: e }),
                    ],
                },
                e,
            ),
        ),
    });
}
var S = l(947275),
    C = l(782545),
    _ = l(661106),
    k = l(258576),
    P = l(792996);
let E = /[\uD800-\uDBFF]$/;
function N(e) {
    return P.intl.formatToPlainString(k.default.F6fHag, { projectName: e });
}
l(321073);
var L = l(945810),
    M = l(576705),
    T = l(711014),
    G = l(246338);
let H = "library";
var F = l(627363),
    O = l(587895),
    R = l(814662),
    Z = l(485845);
function z(e) {
    let t = v.Ay.getProject(e);
    return null != t && null == t.guild_ids && null != t.guild_id ? t.application_id : null;
}
function U(e) {
    let t = z(e);
    if (null == t) return v.Ay.getIntegrationStatus(e)?.approvable_bot_permissions ?? null;
    let l = O.A.isHydrated(t) ? O.A.getApplication(t) : null;
    if (null == l) return null;
    let n = l.integrationTypesConfig?.[Z.b.GUILD_INSTALL]?.oauth2InstallParams ?? l.installParams,
        a = n?.permissions;
    return null != a && /^\d+$/.test(a) ? a : "0";
}
var X = l(625180),
    B = l(457827),
    V = l(373677),
    D = l(754027),
    W = l(165610);
function q(e) {
    let t = e.preview_application_id;
    if (null == t) return () => void 0;
    let l = (0, V.PH)(null, (0, V.hR)(e.preview_supported_surfaces)),
        n = (0, V.hH)(null, l, e.remix_preview?.preview_app_channels ?? []),
        a = (0, D.Op)((0, D.jS)(e), l, n);
    return (
        X.A.launchFrame({
            applicationId: t,
            surface: a,
            launch: null == n ? void 0 : { customId: n },
            showErrorModal: !1,
        }).catch(() => void 0),
        () => (0, B.r)((0, W.VA)(t, a))
    );
}
var J = l(858899),
    Q = l(976860),
    K = l(751841),
    $ = l(381991),
    Y = l(540665),
    ee = l(73153),
    et = l(345942),
    el = l(238490),
    en = l(664619),
    ea = l(962998),
    ei = l(868193),
    er = l(738604),
    es = l(652215);
function eu(e) {
    let t = v.Ay.getIntegrationStatus(e);
    return (0, el.Qg)({
        installScope: v.Ay.getProject(e)?.install_scope ?? null,
        previewReady: t?.preview_ready === !0,
        integrationInstalled: t?.integration_installed ?? null,
        botPermissionsChanged: t?.bot_permissions_changed === !0,
    });
}
async function ed(e, t) {
    try {
        await (0, j.U1)(e);
        let l = (0, R.Zu)(v.Ay.getIntegrationStatus(e)),
            n = U(t),
            a = null == l || null == n ? null : (0, R.JV)(l, n);
        return (null != a && (await (0, j.rj)(e, a)), !0);
    } catch {
        return !1;
    }
}
var eo = l(561580);
function ec(e) {
    let { project: t, currentGuildId: l, shareTicket: A, transitionState: I, onClose: Z } = e,
        X = "guild" === t.install_scope,
        {
            guilds: B,
            destination: V,
            destinationGuild: D,
            changesType: W,
            setDestination: el,
        } = (function (e, t, l) {
            let [n, i] = a.useState(null),
                r = (0, x.yK)(
                    [T.Ay, y.A, M.A, L.Bt],
                    () => {
                        let e = [];
                        for (let t of T.Ay.getFlattenedGuildIds()) {
                            let n = y.A.getGuild(t);
                            null != n && (0, G.sM)(n, l) && e.push(n);
                        }
                        return e;
                    },
                    [l],
                ),
                s = null != n ? r.find((e) => e.id === n) : void 0,
                u = "guild" === e.install_scope ? (r.find((e) => e.id === t) ?? r[0] ?? null) : null,
                d = n === H ? null : (s ?? u),
                o = d?.id ?? null;
            return {
                guilds: r,
                destination: o ?? H,
                destinationGuild: d,
                changesType: (0, _.Zz)(e, o),
                setDestination: i,
            };
        })(t, l, "ConjureRemixModal"),
        ec = D?.id ?? null,
        [eg, ep] = a.useState(""),
        [em, eh] = a.useState(!0),
        [ef, ey] = a.useState(() => {
            var e;
            let l;
            return (
                (e = t.name),
                (l = Math.max(0, 128 - N("").length)),
                e.length <= l ? N(e) : N(e.slice(0, l).replace(E, "").trimEnd())
            );
        }),
        [ex, ej] = a.useState(!1),
        [ev, eb] = a.useState(!1),
        [eA, eI] = a.useState(null),
        { permissions: ew, loading: eS } = (function (e) {
            let t = (0, x.bG)([v.Ay], () => z(e), [e]),
                [l, n] = a.useState(null);
            a.useEffect(() => {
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
            let i = (0, x.bG)(
                    [O.A],
                    () => null != t && t !== l && !O.A.isHydrated(t) && !O.A.didFetchingApplicationFail(t),
                    [t, l],
                ),
                r = (0, x.bG)(
                    [v.Ay],
                    () => null == t && null != v.Ay.getProject(e) && null == v.Ay.getIntegrationStatus(e),
                    [e, t],
                ),
                [s, u] = a.useState(null);
            a.useEffect(() => {
                if (!r) return;
                let t = !0;
                return (
                    !(async function () {
                        try {
                            await (0, j.U1)(e);
                        } catch {
                            t && u(e);
                        }
                    })(),
                    () => {
                        t = !1;
                    }
                );
            }, [e, r]);
            let d = (0, x.bG)([v.Ay, O.A], () => U(e), [e]);
            return { permissions: a.useMemo(() => (null == d ? [] : (0, R.PR)(d)), [d]), loading: i || (r && s !== e) };
        })(t.id),
        [eC, e_] = a.useState("details"),
        [ek, eP] = a.useState(null),
        eE = a.useMemo(() => (0, _.yG)(t, q, A), [t, A]);
    a.useEffect(() => () => eE.dismiss(), [eE]);
    let eN = a.useMemo(
            () => (0, C.A)({ value: H, label: P.intl.string(k.default["0Vceid"]), leading: r.AppsIcon }, B),
            [B],
        ),
        eL = W
            ? P.intl.format(X ? k.default["e4/NHU"] : k.default.Olyu9M, {
                  projectName: t.name,
                  warningHook: (e, t) =>
                      (0, n.jsx)(
                          s.E,
                          { tag: "span", variant: "body-xs/normal", color: "text-feedback-warning", children: e },
                          t,
                      ),
              })
            : void 0,
        eM = "" !== eg.trim() || W,
        eT =
            0 ===
                (a.useEffect(() => {
                    (0, j.b8)();
                }, []),
                (0, x.bG)([v.Ay], () => {
                    let e = v.Ay.getMaxProjects();
                    return null != e && v.Ay.hasFetchedOwnedProjects()
                        ? Math.max(0, e - v.Ay.getOwnedProjects().length)
                        : null;
                })) &&
            !ex &&
            !ev,
        eG = (0, _.$c)(ef) && !eT,
        eH = a.useMemo(() => (0, S.IS)(), []),
        eF = a.useCallback(async () => {
            if (!eG) return;
            ej(!0);
            let e = await (async function (e, t, l, n, a) {
                var i, r, s;
                let { source: u, name: d, changes: o, autoUpdates: c } = l,
                    g = (function (e, t, l) {
                        let n = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "";
                        return l && "" === n.trim() && !(0, _.Zz)(e, t);
                    })(u, t, c, o),
                    p = null,
                    m = await e.confirm(t, g ? { name: d, copy: !0 } : { name: d }, (e, t) => {
                        (g && null != t) ||
                            ((p = e),
                            (0, Q.pX)(null != t ? (0, K.Oj)(t, e) : (0, K.hU)(e), {
                                state: { conjureEntryPoint: "remix" },
                            }),
                            n());
                    });
                if (null == m) return null;
                if (!m.ok) {
                    return (
                        (0, J.P0)({ text: m.message, variant: "critical" }),
                        m.kept || null == p || ((i = p), (0, K.Xj)((0, Q.JK)().location.pathname) !== i) || (0, Q.aX)(),
                        m
                    );
                }
                if (
                    (!(function (e, t, l) {
                        let n = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "",
                            a = n.trim();
                        (0, _.Zz)(e, l)
                            ? (0, S.KA)(t, (0, S.Is)(null != l ? "added" : "removed", a))
                            : "" !== a && (0, Y.dv)(t, a);
                    })(u, m.projectId, t, o),
                    g || null == m.guildId || ed(m.projectId, u.id),
                    null != p)
                )
                    return m;
                if (g && null != m.guildId) {
                    a?.(m.guildId);
                    let e = await (async function (e, t, l) {
                        let n;
                        if (
                            v.Ay.getIntegrationStatus(e)?.preview_ready !== !0 ||
                            !(await ed(e, l)) ||
                            null != (0, R.Zu)(v.Ay.getIntegrationStatus(e))
                        )
                            return null;
                        if (!(0, R.Qq)(v.Ay.getIntegrationStatus(e)) && eu(e)) {
                            try {
                                if ((await (0, er.vL)(e, t)) !== "approved") return null;
                            } catch {
                                return null;
                            }
                            if (eu(e)) return null;
                        }
                        try {
                            let t = await (0, ea.TV)(e);
                            n = !0 === t.ok ? null : (0, ei.A)(t);
                        } catch (e) {
                            n = e instanceof Error ? e.message : P.intl.string(k.default.gMWZeG);
                        }
                        if (null != n)
                            return (
                                ee.h.dispatch({ type: "CONJURE_PROJECT_PUBLISH_FAILED", projectId: e, message: n }),
                                null
                            );
                        try {
                            await (0, en.tZ)(e, { isPreview: !1 });
                        } catch {}
                        return { appChannelId: await (0, er.T3)(e, t) };
                    })(m.projectId, m.guildId, u.id);
                    if (null != e) {
                        return (
                            (r = m.guildId),
                            null != (s = e.appChannelId) ? (0, Q.pX)(es.BVt.CHANNEL(r, s)) : (0, et.u)(r),
                            n(),
                            m
                        );
                    }
                }
                return ((0, $.A)(m.projectId, "remix"), n(), m);
            })(eE, ec, { source: t, name: ef, changes: eg, autoUpdates: em }, Z, (e) =>
                eI(y.A.getGuild(e)?.name ?? ""),
            );
            e?.ok === !1 && (eb(e.kept), ej(!1));
        }, [eE, ec, t, ef, eg, em, eG, Z]),
        eO = null != ec && ew.length > 0,
        eR = eO && "permissions" === eC,
        eZ = a.useCallback((e) => {
            (eP("permissions" === e ? "forward" : "back"), e_(e));
        }, []),
        ez = P.intl.string(k.default.XWgAfc),
        eU = P.intl.string(k.default.LhVLqL),
        eX = P.intl.string(k.default["6qjRAz"]),
        eB =
            null != eA
                ? (0, n.jsx)("div", {
                      role: "status",
                      children: (0, n.jsx)(s.E, {
                          variant: "body-sm/normal",
                          color: "text-muted",
                          children: P.intl.formatToPlainString(k.default.O25g5n, {
                              projectName: ef.trim(),
                              server: eA,
                          }),
                      }),
                  })
                : null;
    return (0, n.jsx)(i.a, {
        transitionState: I,
        onClose: Z,
        title: ez,
        size: "md",
        notice: eT ? { message: P.intl.string(k.default["lh+h/p"]), type: "warning", role: "status" } : void 0,
        actions: [
            eR
                ? {
                      text: P.intl.string(P.t["13/7kX"]),
                      variant: "secondary",
                      onClick: () => eZ("details"),
                      disabled: ex,
                  }
                : { text: P.intl.string(P.t["ETE/oC"]), variant: "secondary", onClick: Z, disabled: ex },
            eO && !eR
                ? {
                      text: P.intl.string(P.t.PDTjLN),
                      variant: "primary",
                      onClick: () => eZ("permissions"),
                      disabled: !eG || eS,
                  }
                : { text: ez, variant: "primary", onClick: eF, loading: ex, disabled: !eG || eS },
        ],
        children: (0, n.jsx)(
            "div",
            {
                className: null == ek ? void 0 : "forward" === ek ? eo.sY : eo.aX,
                children:
                    eR && null != D
                        ? (0, n.jsxs)(u.B, {
                              gap: 16,
                              children: [
                                  (0, n.jsx)(s.E, {
                                      variant: "body-md/normal",
                                      color: "text-subtle",
                                      children: P.intl.formatToPlainString(k.default["j6ScA+"], {
                                          projectName: ef.trim(),
                                          server: D.name,
                                      }),
                                  }),
                                  (0, n.jsx)(d.D, {
                                      label: P.intl.string(k.default.BQlj3j),
                                      children: (e) => (0, n.jsx)(w, { permissions: ew, "aria-labelledby": e.labelId }),
                                  }),
                                  eB,
                              ],
                          })
                        : (0, n.jsxs)(u.B, {
                              gap: 24,
                              children: [
                                  (0, n.jsx)(s.E, {
                                      variant: "body-md/normal",
                                      color: "text-subtle",
                                      children: P.intl.format(k.default["aR/jb7"], {
                                          projectName: t.name,
                                          projectHook: (e, l) =>
                                              (0, n.jsxs)(
                                                  "span",
                                                  {
                                                      className: eo.sP,
                                                      children: [
                                                          (0, n.jsx)(b.A, {
                                                              project: t,
                                                              size: "header",
                                                              className: eo.pI,
                                                          }),
                                                          (0, n.jsx)(s.E, {
                                                              tag: "span",
                                                              variant: "body-md/medium",
                                                              color: "text-strong",
                                                              className: eo.VZ,
                                                              children: e,
                                                          }),
                                                      ],
                                                  },
                                                  l,
                                              ),
                                      }),
                                  }),
                                  (0, n.jsx)(o.f, {
                                      label: P.intl.string(k.default["deAv/Y"]),
                                      placeholder: P.intl.string(k.default["vhUp/8"]),
                                      value: eg,
                                      onChange: ep,
                                      maxLength: eH,
                                      rows: 3,
                                      disabled: ex,
                                  }),
                                  (0, n.jsxs)("div", {
                                      className: eo.wP,
                                      children: [
                                          (0, n.jsxs)("div", {
                                              className: eo.QI,
                                              children: [
                                                  (0, n.jsx)(s.E, {
                                                      variant: "body-md/medium",
                                                      color: "text-strong",
                                                      "aria-hidden": !0,
                                                      children: eU,
                                                  }),
                                                  (0, n.jsx)(c.m, {
                                                      text: eX,
                                                      asContainer: !0,
                                                      ariaHidden: !0,
                                                      children: (0, n.jsx)(g.vN, {
                                                          children: (0, n.jsx)("span", {
                                                              className: eo.pq,
                                                              role: "img",
                                                              "aria-label": eX,
                                                              tabIndex: 0,
                                                              children: (0, n.jsx)(p.CircleInformationIcon, {
                                                                  size: "xxs",
                                                                  color: "currentColor",
                                                              }),
                                                          }),
                                                      }),
                                                  }),
                                              ],
                                          }),
                                          (0, n.jsx)("div", {
                                              className: eo.gx,
                                              children: (0, n.jsx)(m.d, {
                                                  label: eU,
                                                  hideLabel: !0,
                                                  checked: em && !eM,
                                                  disabled: ex || eM,
                                                  onChange: eh,
                                              }),
                                          }),
                                      ],
                                  }),
                                  (0, n.jsx)(h.k, {
                                      label: P.intl.string(k.default["7gI+sw"]),
                                      value: ef,
                                      onChange: ey,
                                      maxLength: 128,
                                      disabled: ex,
                                      fullWidth: !0,
                                  }),
                                  (0, n.jsx)(f.Z, {
                                      selectionMode: "single",
                                      label: P.intl.string(k.default["maL0+X"]),
                                      description: P.intl.string(k.default.R2uxWO),
                                      helperText: eL,
                                      options: eN,
                                      value: V,
                                      onSelectionChange: el,
                                      disabled: ex,
                                      fullWidth: !0,
                                  }),
                                  eB,
                              ],
                          }),
            },
            eR ? "permissions" : "details",
        ),
    });
}
