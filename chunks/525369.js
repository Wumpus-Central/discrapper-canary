l.d(t, { default: () => er });
var n = l(477900),
    a = l(582128),
    i = l(404938),
    r = l(323384),
    s = l(834730),
    o = l(331322),
    u = l(452027),
    d = l(103557),
    c = l(866665),
    g = l(559106),
    m = l(885574),
    p = l(143129),
    h = l(95477),
    f = l(890497),
    x = l(71393),
    v = l(855986),
    j = l(233470),
    y = l(260498);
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
    E = l(792996);
let N = /[\uD800-\uDBFF]$/;
function P(e) {
    return E.intl.formatToPlainString(k.default.F6fHag, { projectName: e });
}
l(321073);
var M = l(945810),
    L = l(576705),
    T = l(711014),
    H = l(246338);
let O = "library";
var R = l(814662),
    Z = l(625180),
    z = l(457827),
    G = l(373677),
    X = l(754027),
    B = l(165610);
function F(e) {
    let t = e.preview_application_id;
    if (null == t) return () => void 0;
    let l = (0, G.PH)(null, (0, G.hR)(e.preview_supported_surfaces)),
        n = (0, G.hH)(null, l, e.remix_preview?.preview_app_channels ?? []),
        a = (0, X.Op)((0, X.jS)(e), l, n);
    return (
        Z.A.launchFrame({
            applicationId: t,
            surface: a,
            launch: null == n ? void 0 : { customId: n },
            showErrorModal: !1,
        }).catch(() => void 0),
        () => (0, z.r)((0, B.VA)(t, a))
    );
}
var U = l(858899),
    V = l(976860),
    D = l(751841),
    W = l(381991),
    q = l(540665),
    J = l(73153),
    Q = l(345942),
    K = l(238490),
    Y = l(664619),
    $ = l(962998),
    ee = l(868193),
    et = l(738604),
    el = l(652215);
function en(e) {
    let t = y.Ay.getIntegrationStatus(e);
    return (0, K.Qg)({
        installScope: y.Ay.getProject(e)?.install_scope ?? null,
        previewReady: t?.preview_ready === !0,
        integrationInstalled: t?.integration_installed ?? null,
        botPermissionsChanged: t?.bot_permissions_changed === !0,
    });
}
async function ea(e, t) {
    try {
        await (0, j.U1)(e);
        let l = (0, R.Zu)(y.Ay.getIntegrationStatus(e)),
            n = y.Ay.getIntegrationStatus(t)?.approvable_bot_permissions,
            a = null == l || null == n ? null : (0, R.JV)(l, n);
        return (null != a && (await (0, j.rj)(e, a)), !0);
    } catch {
        return !1;
    }
}
var ei = l(561580);
function er(e) {
    let { project: t, currentGuildId: l, shareTicket: A, transitionState: I, onClose: Z } = e,
        z = "guild" === t.install_scope,
        {
            guilds: G,
            destination: X,
            destinationGuild: B,
            changesType: K,
            setDestination: er,
        } = (function (e, t, l) {
            let [n, i] = a.useState(null),
                r = (0, v.yK)(
                    [T.Ay, x.A, L.A, M.Bt],
                    () => {
                        let e = [];
                        for (let t of T.Ay.getFlattenedGuildIds()) {
                            let n = x.A.getGuild(t);
                            null != n && (0, H.sM)(n, l) && e.push(n);
                        }
                        return e;
                    },
                    [l],
                ),
                s = null != n ? r.find((e) => e.id === n) : void 0,
                o = "guild" === e.install_scope ? (r.find((e) => e.id === t) ?? r[0] ?? null) : null,
                u = n === O ? null : (s ?? o),
                d = u?.id ?? null;
            return {
                guilds: r,
                destination: d ?? O,
                destinationGuild: u,
                changesType: (0, _.Zz)(e, d),
                setDestination: i,
            };
        })(t, l, "ConjureRemixModal"),
        es = B?.id ?? null,
        [eo, eu] = a.useState(""),
        [ed, ec] = a.useState(!0),
        [eg, em] = a.useState(() => {
            var e;
            let l;
            return (
                (e = t.name),
                (l = Math.max(0, 128 - P("").length)),
                e.length <= l ? P(e) : P(e.slice(0, l).replace(N, "").trimEnd())
            );
        }),
        [ep, eh] = a.useState(!1),
        [ef, ex] = a.useState(!1),
        [ev, ej] = a.useState(null),
        { permissions: ey, loading: eb } = (function (e) {
            let t = (0, v.bG)([y.Ay], () => null != y.Ay.getProject(e) && null == y.Ay.getIntegrationStatus(e), [e]),
                [l, n] = a.useState(null);
            a.useEffect(() => {
                if (!t) return;
                let l = !0;
                return (
                    !(async function () {
                        try {
                            await (0, j.U1)(e);
                        } catch {
                            l && n(e);
                        }
                    })(),
                    () => {
                        l = !1;
                    }
                );
            }, [e, t]);
            let i = (0, v.bG)([y.Ay], () => y.Ay.getIntegrationStatus(e)?.approvable_bot_permissions, [e]);
            return { permissions: a.useMemo(() => (null == i ? [] : (0, R.PR)(i)), [i]), loading: t && l !== e };
        })(t.id),
        [eA, eI] = a.useState("details"),
        [ew, eS] = a.useState(null),
        eC = a.useMemo(() => (0, _.yG)(t, F, A), [t, A]);
    a.useEffect(() => () => eC.dismiss(), [eC]);
    let e_ = a.useMemo(
            () => (0, C.A)({ value: O, label: E.intl.string(k.default["0Vceid"]), leading: r.AppsIcon }, G),
            [G],
        ),
        ek = K
            ? E.intl.format(z ? k.default["e4/NHU"] : k.default.Olyu9M, {
                  projectName: t.name,
                  warningHook: (e, t) =>
                      (0, n.jsx)(
                          s.E,
                          { tag: "span", variant: "body-xs/normal", color: "text-feedback-warning", children: e },
                          t,
                      ),
              })
            : void 0,
        eE = "" !== eo.trim() || K,
        eN =
            0 ===
                (a.useEffect(() => {
                    (0, j.b8)();
                }, []),
                (0, v.bG)([y.Ay], () => {
                    let e = y.Ay.getMaxProjects();
                    return null != e && y.Ay.hasFetchedOwnedProjects()
                        ? Math.max(0, e - y.Ay.getOwnedProjects().length)
                        : null;
                })) &&
            !ep &&
            !ef,
        eP = (0, _.$c)(eg) && !eN,
        eM = a.useMemo(() => (0, S.IS)(), []),
        eL = a.useCallback(async () => {
            if (!eP) return;
            eh(!0);
            let e = await (async function (e, t, l, n, a) {
                var i, r, s;
                let { source: o, name: u, changes: d, autoUpdates: c } = l,
                    g = (function (e, t, l) {
                        let n = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "";
                        return l && "" === n.trim() && !(0, _.Zz)(e, t);
                    })(o, t, c, d),
                    m = null,
                    p = await e.confirm(t, g ? { name: u, copy: !0 } : { name: u }, (e, t) => {
                        (g && null != t) ||
                            ((m = e),
                            (0, V.pX)(null != t ? (0, D.Oj)(t, e) : (0, D.hU)(e), {
                                state: { conjureEntryPoint: "remix" },
                            }),
                            n());
                    });
                if (null == p) return null;
                if (!p.ok) {
                    return (
                        (0, U.P0)({ text: p.message, variant: "critical" }),
                        p.kept || null == m || ((i = m), (0, D.Xj)((0, V.JK)().location.pathname) !== i) || (0, V.aX)(),
                        p
                    );
                }
                if (
                    (!(function (e, t, l) {
                        let n = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "",
                            a = n.trim();
                        (0, _.Zz)(e, l)
                            ? (0, S.KA)(t, (0, S.Is)(null != l ? "added" : "removed", a))
                            : "" !== a && (0, q.dv)(t, a);
                    })(o, p.projectId, t, d),
                    g || null == p.guildId || ea(p.projectId, o.id),
                    null != m)
                )
                    return p;
                if (g && null != p.guildId) {
                    a?.(p.guildId);
                    let e = await (async function (e, t, l) {
                        let n;
                        if (
                            y.Ay.getIntegrationStatus(e)?.preview_ready !== !0 ||
                            !(await ea(e, l)) ||
                            null != (0, R.Zu)(y.Ay.getIntegrationStatus(e))
                        )
                            return null;
                        if (!(0, R.Qq)(y.Ay.getIntegrationStatus(e)) && en(e)) {
                            try {
                                if ((await (0, et.vL)(e, t)) !== "approved") return null;
                            } catch {
                                return null;
                            }
                            if (en(e)) return null;
                        }
                        try {
                            let t = await (0, $.TV)(e);
                            n = !0 === t.ok ? null : (0, ee.A)(t);
                        } catch (e) {
                            n = e instanceof Error ? e.message : E.intl.string(k.default.gMWZeG);
                        }
                        if (null != n)
                            return (
                                J.h.dispatch({ type: "CONJURE_PROJECT_PUBLISH_FAILED", projectId: e, message: n }), null
                            );
                        try {
                            await (0, Y.tZ)(e, { isPreview: !1 });
                        } catch {}
                        return { appChannelId: await (0, et.T3)(e, t) };
                    })(p.projectId, p.guildId, o.id);
                    if (null != e) {
                        return (
                            (r = p.guildId),
                            null != (s = e.appChannelId) ? (0, V.pX)(el.BVt.CHANNEL(r, s)) : (0, Q.u)(r),
                            n(),
                            p
                        );
                    }
                }
                return ((0, W.A)(p.projectId, "remix"), n(), p);
            })(eC, es, { source: t, name: eg, changes: eo, autoUpdates: ed }, Z, (e) =>
                ej(x.A.getGuild(e)?.name ?? ""),
            );
            e?.ok === !1 && (ex(e.kept), eh(!1));
        }, [eC, es, t, eg, eo, ed, eP, Z]),
        eT = null != es && ey.length > 0,
        eH = eT && "permissions" === eA,
        eO = a.useCallback((e) => {
            (eS("permissions" === e ? "forward" : "back"), eI(e));
        }, []),
        eR = E.intl.string(k.default.XWgAfc),
        eZ = E.intl.string(k.default.LhVLqL),
        ez = E.intl.string(k.default["6qjRAz"]),
        eG =
            null != ev
                ? (0, n.jsx)("div", {
                      role: "status",
                      children: (0, n.jsx)(s.E, {
                          variant: "body-sm/normal",
                          color: "text-muted",
                          children: E.intl.formatToPlainString(k.default.O25g5n, {
                              projectName: eg.trim(),
                              server: ev,
                          }),
                      }),
                  })
                : null;
    return (0, n.jsx)(i.a, {
        transitionState: I,
        onClose: Z,
        title: eR,
        size: "md",
        notice: eN ? { message: E.intl.string(k.default["lh+h/p"]), type: "warning", role: "status" } : void 0,
        actions: [
            eH
                ? {
                      text: E.intl.string(E.t["13/7kX"]),
                      variant: "secondary",
                      onClick: () => eO("details"),
                      disabled: ep,
                  }
                : { text: E.intl.string(E.t["ETE/oC"]), variant: "secondary", onClick: Z, disabled: ep },
            eT && !eH
                ? {
                      text: E.intl.string(E.t.PDTjLN),
                      variant: "primary",
                      onClick: () => eO("permissions"),
                      disabled: !eP || eb,
                  }
                : { text: eR, variant: "primary", onClick: eL, loading: ep, disabled: !eP || eb },
        ],
        children: (0, n.jsx)(
            "div",
            {
                className: null == ew ? void 0 : "forward" === ew ? ei.sY : ei.aX,
                children:
                    eH && null != B
                        ? (0, n.jsxs)(o.B, {
                              gap: 16,
                              children: [
                                  (0, n.jsx)(s.E, {
                                      variant: "body-md/normal",
                                      color: "text-subtle",
                                      children: E.intl.formatToPlainString(k.default["j6ScA+"], {
                                          projectName: eg.trim(),
                                          server: B.name,
                                      }),
                                  }),
                                  (0, n.jsx)(u.D, {
                                      label: E.intl.string(k.default.BQlj3j),
                                      children: (e) => (0, n.jsx)(w, { permissions: ey, "aria-labelledby": e.labelId }),
                                  }),
                                  eG,
                              ],
                          })
                        : (0, n.jsxs)(o.B, {
                              gap: 24,
                              children: [
                                  (0, n.jsx)(s.E, {
                                      variant: "body-md/normal",
                                      color: "text-subtle",
                                      children: E.intl.format(k.default["aR/jb7"], {
                                          projectName: t.name,
                                          projectHook: (e, l) =>
                                              (0, n.jsxs)(
                                                  "span",
                                                  {
                                                      className: ei.sP,
                                                      children: [
                                                          (0, n.jsx)(b.A, {
                                                              project: t,
                                                              size: "header",
                                                              className: ei.pI,
                                                          }),
                                                          (0, n.jsx)(s.E, {
                                                              tag: "span",
                                                              variant: "body-md/medium",
                                                              color: "text-strong",
                                                              className: ei.VZ,
                                                              children: e,
                                                          }),
                                                      ],
                                                  },
                                                  l,
                                              ),
                                      }),
                                  }),
                                  (0, n.jsx)(d.f, {
                                      label: E.intl.string(k.default["deAv/Y"]),
                                      placeholder: E.intl.string(k.default["vhUp/8"]),
                                      value: eo,
                                      onChange: eu,
                                      maxLength: eM,
                                      rows: 3,
                                      disabled: ep,
                                  }),
                                  (0, n.jsxs)("div", {
                                      className: ei.wP,
                                      children: [
                                          (0, n.jsxs)("div", {
                                              className: ei.QI,
                                              children: [
                                                  (0, n.jsx)(s.E, {
                                                      variant: "body-md/medium",
                                                      color: "text-strong",
                                                      "aria-hidden": !0,
                                                      children: eZ,
                                                  }),
                                                  (0, n.jsx)(c.m, {
                                                      text: ez,
                                                      asContainer: !0,
                                                      ariaHidden: !0,
                                                      children: (0, n.jsx)(g.vN, {
                                                          children: (0, n.jsx)("span", {
                                                              className: ei.pq,
                                                              role: "img",
                                                              "aria-label": ez,
                                                              tabIndex: 0,
                                                              children: (0, n.jsx)(m.CircleInformationIcon, {
                                                                  size: "xxs",
                                                                  color: "currentColor",
                                                              }),
                                                          }),
                                                      }),
                                                  }),
                                              ],
                                          }),
                                          (0, n.jsx)("div", {
                                              className: ei.gx,
                                              children: (0, n.jsx)(p.d, {
                                                  label: eZ,
                                                  hideLabel: !0,
                                                  checked: ed && !eE,
                                                  disabled: ep || eE,
                                                  onChange: ec,
                                              }),
                                          }),
                                      ],
                                  }),
                                  (0, n.jsx)(h.k, {
                                      label: E.intl.string(k.default["7gI+sw"]),
                                      value: eg,
                                      onChange: em,
                                      maxLength: 128,
                                      disabled: ep,
                                      fullWidth: !0,
                                  }),
                                  (0, n.jsx)(f.Z, {
                                      selectionMode: "single",
                                      label: E.intl.string(k.default["maL0+X"]),
                                      description: E.intl.string(k.default.R2uxWO),
                                      helperText: ek,
                                      options: e_,
                                      value: X,
                                      onSelectionChange: er,
                                      disabled: ep,
                                      fullWidth: !0,
                                  }),
                                  eG,
                              ],
                          }),
            },
            eH ? "permissions" : "details",
        ),
    });
}
