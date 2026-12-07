l.d(t, { default: () => eg });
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
    v = l(260498),
    b = l(951178),
    A = l(845079),
    I = l(231483),
    w = l(532076);
function S(e) {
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
var C = l(947275),
    _ = l(782545),
    k = l(661106),
    P = l(258576),
    E = l(792996);
let N = /[\uD800-\uDBFF]$/;
function L(e) {
    return E.intl.formatToPlainString(P.default.F6fHag, { projectName: e });
}
l(321073);
var M = l(945810),
    T = l(576705),
    G = l(711014),
    H = l(246338);
let O = "library";
var F = l(627363),
    R = l(587895),
    Z = l(814662),
    z = l(485845);
function U(e) {
    let t = v.Ay.getProject(e);
    return null == t || (0, b.O8)(t) || null == t.guild_id ? null : t.application_id;
}
function X(e) {
    let t = U(e);
    if (null == t) return v.Ay.getIntegrationStatus(e)?.approvable_bot_permissions ?? null;
    let l = R.A.isHydrated(t) ? R.A.getApplication(t) : null;
    if (null == l) return null;
    let n = l.integrationTypesConfig?.[z.b.GUILD_INSTALL]?.oauth2InstallParams ?? l.installParams,
        a = n?.permissions;
    return null != a && /^\d+$/.test(a) ? a : "0";
}
var B = l(625180),
    V = l(457827),
    D = l(373677),
    W = l(754027),
    q = l(165610);
function J(e) {
    let t = e.preview_application_id;
    if (null == t) return () => void 0;
    let l = (0, D.PH)(null, (0, D.hR)(e.preview_supported_surfaces)),
        n = (0, D.hH)(null, l, e.remix_preview?.preview_app_channels ?? []),
        a = (0, W.Op)((0, W.jS)(e), l, n);
    return (
        B.A.launchFrame({
            applicationId: t,
            surface: a,
            launch: null == n ? void 0 : { customId: n },
            showErrorModal: !1,
        }).catch(() => void 0),
        () => (0, V.r)((0, q.VA)(t, a))
    );
}
var Q = l(858899),
    K = l(976860),
    $ = l(751841),
    Y = l(381991),
    ee = l(540665),
    et = l(73153),
    el = l(345942),
    en = l(238490),
    ea = l(664619),
    ei = l(962998),
    er = l(868193),
    es = l(738604),
    eu = l(652215);
function ed(e) {
    let t = v.Ay.getIntegrationStatus(e);
    return (0, en.Qg)({
        installScope: v.Ay.getProject(e)?.install_scope ?? null,
        previewReady: t?.preview_ready === !0,
        integrationInstalled: t?.integration_installed ?? null,
        botPermissionsChanged: t?.bot_permissions_changed === !0,
    });
}
async function eo(e, t) {
    try {
        await (0, j.U1)(e);
        let l = (0, Z.Zu)(v.Ay.getIntegrationStatus(e)),
            n = X(t),
            a = null == l || null == n ? null : (0, Z.JV)(l, n);
        return (null != a && (await (0, j.rj)(e, a)), !0);
    } catch {
        return !1;
    }
}
var ec = l(561580);
function eg(e) {
    let { project: t, currentGuildId: l, shareTicket: b, transitionState: I, onClose: w } = e,
        z = "guild" === t.install_scope,
        {
            guilds: B,
            destination: V,
            destinationGuild: D,
            changesType: W,
            setDestination: q,
        } = (function (e, t, l) {
            let [n, i] = a.useState(null),
                r = (0, x.yK)(
                    [G.Ay, y.A, T.A, M.Bt],
                    () => {
                        let e = [];
                        for (let t of G.Ay.getFlattenedGuildIds()) {
                            let n = y.A.getGuild(t);
                            null != n && (0, H.sM)(n, l) && e.push(n);
                        }
                        return e;
                    },
                    [l],
                ),
                s = null != n ? r.find((e) => e.id === n) : void 0,
                u = "guild" === e.install_scope ? (r.find((e) => e.id === t) ?? r[0] ?? null) : null,
                d = n === O ? null : (s ?? u),
                o = d?.id ?? null;
            return {
                guilds: r,
                destination: o ?? O,
                destinationGuild: d,
                changesType: (0, k.Zz)(e, o),
                setDestination: i,
            };
        })(t, l, "ConjureRemixModal"),
        en = D?.id ?? null,
        [eg, ep] = a.useState(""),
        [em, eh] = a.useState(!0),
        [ef, ey] = a.useState(() => {
            var e;
            let l;
            return (
                (e = t.name),
                (l = Math.max(0, 128 - L("").length)),
                e.length <= l ? L(e) : L(e.slice(0, l).replace(N, "").trimEnd())
            );
        }),
        [ex, ej] = a.useState(!1),
        [ev, eb] = a.useState(!1),
        [eA, eI] = a.useState(null),
        { permissions: ew, loading: eS } = (function (e) {
            let t = (0, x.bG)([v.Ay], () => U(e), [e]),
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
                    [R.A],
                    () => null != t && t !== l && !R.A.isHydrated(t) && !R.A.didFetchingApplicationFail(t),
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
            let d = (0, x.bG)([v.Ay, R.A], () => X(e), [e]);
            return { permissions: a.useMemo(() => (null == d ? [] : (0, Z.PR)(d)), [d]), loading: i || (r && s !== e) };
        })(t.id),
        [eC, e_] = a.useState("details"),
        [ek, eP] = a.useState(null),
        eE = a.useMemo(() => (0, k.yG)(t, J, b), [t, b]);
    a.useEffect(() => () => eE.dismiss(), [eE]);
    let eN = a.useMemo(
            () => (0, _.A)({ value: O, label: E.intl.string(P.default["0Vceid"]), leading: r.AppsIcon }, B),
            [B],
        ),
        eL = W
            ? E.intl.format(z ? P.default["e4/NHU"] : P.default.Olyu9M, {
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
        eG = (0, k.$c)(ef) && !eT,
        eH = a.useMemo(() => (0, C.IS)(), []),
        eO = a.useCallback(async () => {
            if (!eG) return;
            ej(!0);
            let e = await (async function (e, t, l, n, a) {
                var i, r, s;
                let { source: u, name: d, changes: o, autoUpdates: c } = l,
                    g = (function (e, t, l) {
                        let n = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "";
                        return l && "" === n.trim() && !(0, k.Zz)(e, t);
                    })(u, t, c, o),
                    p = null,
                    m = await e.confirm(t, g ? { name: d, copy: !0 } : { name: d }, (e, t) => {
                        (g && null != t) ||
                            ((p = e),
                            (0, K.pX)(null != t ? (0, $.Oj)(t, e) : (0, $.hU)(e), {
                                state: { conjureEntryPoint: "remix" },
                            }),
                            n());
                    });
                if (null == m) return null;
                if (!m.ok) {
                    return (
                        (0, Q.P0)({ text: m.message, variant: "critical" }),
                        m.kept || null == p || ((i = p), (0, $.Xj)((0, K.JK)().location.pathname) !== i) || (0, K.aX)(),
                        m
                    );
                }
                if (
                    (!(function (e, t, l) {
                        let n = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "",
                            a = n.trim();
                        (0, k.Zz)(e, l)
                            ? (0, C.KA)(t, (0, C.Is)(null != l ? "added" : "removed", a))
                            : "" !== a && (0, ee.dv)(t, a);
                    })(u, m.projectId, t, o),
                    g || null == m.guildId || eo(m.projectId, u.id),
                    null != p)
                )
                    return m;
                if (g && null != m.guildId) {
                    a?.(m.guildId);
                    let e = await (async function (e, t, l) {
                        let n;
                        if (
                            v.Ay.getIntegrationStatus(e)?.preview_ready !== !0 ||
                            !(await eo(e, l)) ||
                            null != (0, Z.Zu)(v.Ay.getIntegrationStatus(e))
                        )
                            return null;
                        if (!(0, Z.Qq)(v.Ay.getIntegrationStatus(e)) && ed(e)) {
                            try {
                                if ((await (0, es.vL)(e, t)) !== "approved") return null;
                            } catch {
                                return null;
                            }
                            if (ed(e)) return null;
                        }
                        try {
                            let t = await (0, ei.TV)(e);
                            n = !0 === t.ok ? null : (0, er.A)(t);
                        } catch (e) {
                            n = e instanceof Error ? e.message : E.intl.string(P.default.gMWZeG);
                        }
                        if (null != n)
                            return (
                                et.h.dispatch({ type: "CONJURE_PROJECT_PUBLISH_FAILED", projectId: e, message: n }),
                                null
                            );
                        try {
                            await (0, ea.tZ)(e, { isPreview: !1 });
                        } catch {}
                        return { appChannelId: await (0, es.T3)(e, t) };
                    })(m.projectId, m.guildId, u.id);
                    if (null != e) {
                        return (
                            (r = m.guildId),
                            null != (s = e.appChannelId) ? (0, K.pX)(eu.BVt.CHANNEL(r, s)) : (0, el.u)(r),
                            n(),
                            m
                        );
                    }
                }
                return ((0, Y.A)(m.projectId, "remix"), n(), m);
            })(eE, en, { source: t, name: ef, changes: eg, autoUpdates: em }, w, (e) =>
                eI(y.A.getGuild(e)?.name ?? ""),
            );
            e?.ok === !1 && (eb(e.kept), ej(!1));
        }, [eE, en, t, ef, eg, em, eG, w]),
        eF = null != en && ew.length > 0,
        eR = eF && "permissions" === eC,
        eZ = a.useCallback((e) => {
            (eP("permissions" === e ? "forward" : "back"), e_(e));
        }, []),
        ez = E.intl.string(P.default.XWgAfc),
        eU = E.intl.string(P.default.LhVLqL),
        eX = E.intl.string(P.default["6qjRAz"]),
        eB =
            null != eA
                ? (0, n.jsx)("div", {
                      role: "status",
                      children: (0, n.jsx)(s.E, {
                          variant: "body-sm/normal",
                          color: "text-muted",
                          children: E.intl.formatToPlainString(P.default.O25g5n, {
                              projectName: ef.trim(),
                              server: eA,
                          }),
                      }),
                  })
                : null;
    return (0, n.jsx)(i.a, {
        transitionState: I,
        onClose: w,
        title: ez,
        size: "md",
        notice: eT ? { message: E.intl.string(P.default["lh+h/p"]), type: "warning", role: "status" } : void 0,
        actions: [
            eR
                ? {
                      text: E.intl.string(E.t["13/7kX"]),
                      variant: "secondary",
                      onClick: () => eZ("details"),
                      disabled: ex,
                  }
                : { text: E.intl.string(E.t["ETE/oC"]), variant: "secondary", onClick: w, disabled: ex },
            eF && !eR
                ? {
                      text: E.intl.string(E.t.PDTjLN),
                      variant: "primary",
                      onClick: () => eZ("permissions"),
                      disabled: !eG || eS,
                  }
                : { text: ez, variant: "primary", onClick: eO, loading: ex, disabled: !eG || eS },
        ],
        children: (0, n.jsx)(
            "div",
            {
                className: null == ek ? void 0 : "forward" === ek ? ec.sY : ec.aX,
                children:
                    eR && null != D
                        ? (0, n.jsxs)(u.B, {
                              gap: 16,
                              children: [
                                  (0, n.jsx)(s.E, {
                                      variant: "body-md/normal",
                                      color: "text-subtle",
                                      children: E.intl.formatToPlainString(P.default["j6ScA+"], {
                                          projectName: ef.trim(),
                                          server: D.name,
                                      }),
                                  }),
                                  (0, n.jsx)(d.D, {
                                      label: E.intl.string(P.default.BQlj3j),
                                      children: (e) => (0, n.jsx)(S, { permissions: ew, "aria-labelledby": e.labelId }),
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
                                      children: E.intl.format(P.default["aR/jb7"], {
                                          projectName: t.name,
                                          projectHook: (e, l) =>
                                              (0, n.jsxs)(
                                                  "span",
                                                  {
                                                      className: ec.sP,
                                                      children: [
                                                          (0, n.jsx)(A.A, {
                                                              project: t,
                                                              size: "header",
                                                              className: ec.pI,
                                                          }),
                                                          (0, n.jsx)(s.E, {
                                                              tag: "span",
                                                              variant: "body-md/medium",
                                                              color: "text-strong",
                                                              className: ec.VZ,
                                                              children: e,
                                                          }),
                                                      ],
                                                  },
                                                  l,
                                              ),
                                      }),
                                  }),
                                  (0, n.jsx)(o.f, {
                                      label: E.intl.string(P.default["deAv/Y"]),
                                      placeholder: E.intl.string(P.default["vhUp/8"]),
                                      value: eg,
                                      onChange: ep,
                                      maxLength: eH,
                                      rows: 3,
                                      disabled: ex,
                                  }),
                                  (0, n.jsxs)("div", {
                                      className: ec.wP,
                                      children: [
                                          (0, n.jsxs)("div", {
                                              className: ec.QI,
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
                                                              className: ec.pq,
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
                                              className: ec.gx,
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
                                      label: E.intl.string(P.default["7gI+sw"]),
                                      value: ef,
                                      onChange: ey,
                                      maxLength: 128,
                                      disabled: ex,
                                      fullWidth: !0,
                                  }),
                                  (0, n.jsx)(f.Z, {
                                      selectionMode: "single",
                                      label: E.intl.string(P.default["maL0+X"]),
                                      description: E.intl.string(P.default.R2uxWO),
                                      helperText: eL,
                                      options: eN,
                                      value: V,
                                      onSelectionChange: q,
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
