l.d(t, { default: () => eA });
var n = l(477900),
    a = l(582128),
    i = l(404938),
    r = l(323384),
    s = l(834730),
    u = l(331322),
    o = l(452027),
    d = l(103557),
    c = l(866665),
    g = l(559106),
    p = l(885574),
    m = l(143129),
    f = l(95477),
    h = l(890497),
    j = l(71393),
    y = l(855986),
    x = l(233470),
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
    P = l(782545),
    E = l(661106),
    N = l(258576),
    k = l(146587);
let _ = /[\uD800-\uDBFF]$/;
function T(e) {
    return k.intl.formatToPlainString(N.default.F6fHag, { projectName: e });
}
l(321073);
var L = l(945810),
    M = l(576705),
    G = l(711014),
    H = l(246338);
let R = "library";
var Z = l(627363),
    B = l(587895),
    F = l(814662),
    O = l(485845);
function U(e) {
    let t = v.Ay.getProject(e);
    return null == t || (0, b.O8)(t) || null == t.guild_id ? null : t.application_id;
}
function z(e) {
    let t = U(e);
    if (null == t) return v.Ay.getIntegrationStatus(e)?.approvable_bot_permissions ?? null;
    let l = B.A.isHydrated(t) ? B.A.getApplication(t) : null;
    if (null == l) return null;
    let n = l.integrationTypesConfig?.[O.b.GUILD_INSTALL]?.oauth2InstallParams ?? l.installParams,
        a = n?.permissions;
    return null != a && /^\d+$/.test(a) ? a : "0";
}
var D = l(625180),
    X = l(457827),
    V = l(373677),
    J = l(754027),
    W = l(165610);
function Q(e) {
    let t = e.preview_application_id;
    if (null == t) return () => void 0;
    let l = (0, V.PH)(null, (0, V.hR)(e.preview_supported_surfaces)),
        n = (0, V.hH)(null, l, e.remix_preview?.preview_app_channels ?? []),
        a = (0, J.Op)((0, J.jS)(e), l, n);
    return (
        D.A.launchFrame({
            applicationId: t,
            surface: a,
            launch: null == n ? void 0 : { customId: n },
            showErrorModal: !1,
        }).catch(() => void 0),
        () => (0, X.r)((0, W.VA)(t, a))
    );
}
var q = l(858899),
    K = l(976860),
    $ = l(751841),
    Y = l(381991),
    ee = l(596556),
    et = l(73153),
    el = l(345942),
    en = l(238490),
    ea = l(664619),
    ei = l(962998),
    er = l(868193),
    es = l(738604),
    eu = l(610197),
    eo = l(775434),
    ed = l(652215);
function ec(e) {
    let t = v.Ay.getIntegrationStatus(e);
    return (0, en.Qg)({
        installScope: v.Ay.getProject(e)?.install_scope ?? null,
        previewReady: t?.preview_ready === !0,
        integrationInstalled: t?.integration_installed ?? null,
        botPermissionsChanged: t?.bot_permissions_changed === !0,
    });
}
async function eg(e, t) {
    try {
        await (0, x.U1)(e);
        let l = (0, F.Zu)(v.Ay.getIntegrationStatus(e)),
            n = z(t),
            a = null == l || null == n ? null : (0, F.JV)(l, n);
        return (null != a && (await (0, x.rj)(e, a)), !0);
    } catch {
        return !1;
    }
}
var ep = l(192308),
    em = l(231723),
    ef = l(289873),
    eh = l(100663),
    ej = l(46653),
    ey = l(518477);
function ex(e) {
    (0, eh.openUserProfileModal)({
        userId: ej.default.getId(),
        guildId: e,
        tabSection: ey.RP.WIDGETS,
        appContext: ed.BRT.APP,
    });
}
function ev(e) {
    let { projectId: t, ...l } = e,
        { transitionState: a, onClose: r } = l,
        s = a === em.ip.ENTERING || a === em.ip.ENTERED;
    return (
        (0, eo.Ay)(t, s, r, ex),
        (0, n.jsx)(i.a, {
            ...l,
            title: k.intl.string(N.default.k3tQjA),
            actions: [],
            children: (0, n.jsx)(u.B, { align: "center", children: (0, n.jsx)(ef.y, {}) }),
        })
    );
}
var eb = l(561580);
function eA(e) {
    let { project: t, currentGuildId: l, shareTicket: b, transitionState: I, onClose: w } = e,
        O = "guild" === t.install_scope,
        {
            guilds: D,
            destination: X,
            destinationGuild: V,
            changesType: J,
            setDestination: W,
        } = (function (e, t, l) {
            let [n, i] = a.useState(null),
                r = (0, y.yK)(
                    [G.Ay, j.A, M.A, L.Bt],
                    () => {
                        let e = [];
                        for (let t of G.Ay.getFlattenedGuildIds()) {
                            let n = j.A.getGuild(t);
                            null != n && (0, H.sM)(n, l) && e.push(n);
                        }
                        return e;
                    },
                    [l],
                ),
                s = null != n ? r.find((e) => e.id === n) : void 0,
                u = "guild" === e.install_scope ? (r.find((e) => e.id === t) ?? r[0] ?? null) : null,
                o = n === R ? null : (s ?? u),
                d = o?.id ?? null;
            return {
                guilds: r,
                destination: d ?? R,
                destinationGuild: o,
                changesType: (0, E.Zz)(e, d),
                setDestination: i,
            };
        })(t, l, "ConjureRemixModal"),
        en = V?.id ?? null,
        [em, ef] = a.useState(""),
        [eh, ej] = a.useState(!0),
        [ey, eA] = a.useState(() => {
            var e;
            let l;
            return (
                (e = t.name),
                (l = Math.max(0, 128 - T("").length)),
                e.length <= l ? T(e) : T(e.slice(0, l).replace(_, "").trimEnd())
            );
        }),
        [eI, ew] = a.useState(!1),
        [eS, eC] = a.useState(!1),
        [eP, eE] = a.useState(null),
        { permissions: eN, loading: ek } = (function (e) {
            let t = (0, y.bG)([v.Ay], () => U(e), [e]),
                [l, n] = a.useState(null);
            a.useEffect(() => {
                if (null == t) return;
                let e = !0;
                return (
                    !(async function (t) {
                        try {
                            await Z.Ay.fetchApplications([t], !1);
                        } catch {
                            e && n(t);
                        }
                    })(t),
                    () => {
                        e = !1;
                    }
                );
            }, [t]);
            let i = (0, y.bG)(
                    [B.A],
                    () => null != t && t !== l && !B.A.isHydrated(t) && !B.A.didFetchingApplicationFail(t),
                    [t, l],
                ),
                r = (0, y.bG)(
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
            let o = (0, y.bG)([v.Ay, B.A], () => z(e), [e]);
            return { permissions: a.useMemo(() => (null == o ? [] : (0, F.PR)(o)), [o]), loading: i || (r && s !== e) };
        })(t.id),
        [e_, eT] = a.useState("details"),
        [eL, eM] = a.useState(null),
        eG = a.useMemo(() => (0, E.yG)(t, Q, b), [t, b]);
    a.useEffect(() => () => eG.dismiss(), [eG]);
    let eH = a.useMemo(
            () => (0, P.A)({ value: R, label: k.intl.string(N.default["0Vceid"]), leading: r.AppsIcon }, D),
            [D],
        ),
        eR = J
            ? k.intl.format(O ? N.default["e4/NHU"] : N.default.Olyu9M, {
                  projectName: t.name,
                  warningHook: (e, t) =>
                      (0, n.jsx)(
                          s.E,
                          { tag: "span", variant: "body-xs/normal", color: "text-feedback-warning", children: e },
                          t,
                      ),
              })
            : void 0,
        eZ = "" !== em.trim() || J,
        eB =
            0 ===
                (a.useEffect(() => {
                    (0, x.b8)();
                }, []),
                (0, y.bG)([v.Ay], () => {
                    let e = v.Ay.getMaxProjects();
                    return null != e && v.Ay.hasFetchedOwnedProjects()
                        ? Math.max(0, e - v.Ay.getOwnedProjects().length)
                        : null;
                })) &&
            !eI &&
            !eS,
        eF = (0, E.$c)(ey) && !eB,
        eO = a.useMemo(() => (0, C.IS)(), []),
        eU = a.useCallback(async () => {
            if (!eF) return;
            ew(!0);
            let e = await (async function (e, t, l, a, i) {
                var r, s, u, o, d;
                let { source: c, name: g, changes: p, autoUpdates: m } = l,
                    f = (function (e, t, l) {
                        let n = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "";
                        return l && "" === n.trim() && !(0, E.Zz)(e, t);
                    })(c, t, m, p),
                    h = null,
                    j = await e.confirm(t, f ? { name: g, copy: !0 } : { name: g }, (e, t) => {
                        (f && null != t) ||
                            ((h = e),
                            (0, K.pX)(null != t ? (0, $.Oj)(t, e) : (0, $.hU)(e), {
                                state: { conjureEntryPoint: "remix" },
                            }),
                            a());
                    });
                if (null == j) return null;
                if (!j.ok) {
                    return (
                        (0, q.P0)({ text: j.message, variant: "critical" }),
                        j.kept || null == h || ((d = h), (0, $.Xj)((0, K.JK)().location.pathname) !== d) || (0, K.aX)(),
                        j
                    );
                }
                if (
                    (!(function (e, t, l) {
                        let n = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "",
                            a = n.trim();
                        (0, E.Zz)(e, l)
                            ? (0, C.KA)(t, (0, C.Is)(null != l ? "added" : "removed", a))
                            : "" !== a && (0, ee.dv)(t, a);
                    })(c, j.projectId, t, p),
                    f || null == j.guildId || eg(j.projectId, c.id),
                    null == h)
                ) {
                    if (f && null != j.guildId) {
                        i?.(j.guildId);
                        let e = await (async function (e, t, l) {
                            let n;
                            if (
                                v.Ay.getIntegrationStatus(e)?.preview_ready !== !0 ||
                                !(await eg(e, l)) ||
                                null != (0, F.Zu)(v.Ay.getIntegrationStatus(e))
                            )
                                return null;
                            if (!(0, F.Qq)(v.Ay.getIntegrationStatus(e)) && ec(e)) {
                                try {
                                    if ((await (0, es.vL)(e, t)) !== "approved") return null;
                                } catch {
                                    return null;
                                }
                                if (ec(e)) return null;
                            }
                            try {
                                let t = await (0, ei.TV)(e);
                                n = !0 === t.ok ? null : (0, er.A)(t);
                            } catch (e) {
                                n = e instanceof Error ? e.message : k.intl.string(N.default.gMWZeG);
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
                        })(j.projectId, j.guildId, c.id);
                        if (null != e)
                            return (
                                (r = j.projectId),
                                (s = j.guildId),
                                (u = e.appChannelId),
                                null != u
                                    ? (0, K.pX)(ed.BVt.CHANNEL(s, u))
                                    : ((0, el.u)(s), (0, eo.kr)(v.Ay.getProject(r)) && ((0, eu.y)(), ex(s))),
                                a(),
                                j
                            );
                    }
                    ((0, Y.A)(j.projectId, "remix"), a());
                }
                return (
                    f &&
                        null == j.guildId &&
                        (0, eo.kr)(c) &&
                        ((o = j.projectId),
                        (0, ep.mM)(() => Promise.resolve((e) => (0, n.jsx)(ev, { ...e, projectId: o })))),
                    j
                );
            })(eG, en, { source: t, name: ey, changes: em, autoUpdates: eh }, w, (e) =>
                eE(j.A.getGuild(e)?.name ?? ""),
            );
            e?.ok === !1 && (eC(e.kept), ew(!1));
        }, [eG, en, t, ey, em, eh, eF, w]),
        ez = null != en && eN.length > 0,
        eD = ez && "permissions" === e_,
        eX = a.useCallback((e) => {
            (eM("permissions" === e ? "forward" : "back"), eT(e));
        }, []),
        eV = k.intl.string(null != en ? N.default.eayJhs : N.default.HC4Z7C),
        eJ = k.intl.string(N.default.LhVLqL),
        eW = k.intl.string(N.default["6qjRAz"]),
        eQ =
            null != eP
                ? (0, n.jsx)("div", {
                      role: "status",
                      children: (0, n.jsx)(s.E, {
                          variant: "body-sm/normal",
                          color: "text-muted",
                          children: k.intl.formatToPlainString(N.default.O25g5n, {
                              projectName: ey.trim(),
                              server: eP,
                          }),
                      }),
                  })
                : null;
    return (0, n.jsx)(i.a, {
        transitionState: I,
        onClose: w,
        title: k.intl.string(N.default.XWgAfc),
        size: "md",
        notice: eB ? { message: k.intl.string(N.default["lh+h/p"]), type: "warning", role: "status" } : void 0,
        actions: [
            eD
                ? {
                      text: k.intl.string(k.t["13/7kX"]),
                      variant: "secondary",
                      onClick: () => eX("details"),
                      disabled: eI,
                  }
                : { text: k.intl.string(k.t["ETE/oC"]), variant: "secondary", onClick: w, disabled: eI },
            ez && !eD
                ? {
                      text: k.intl.string(k.t.PDTjLN),
                      variant: "primary",
                      onClick: () => eX("permissions"),
                      disabled: !eF || ek,
                  }
                : { text: eV, variant: "primary", onClick: eU, loading: eI, disabled: !eF || ek },
        ],
        children: (0, n.jsx)(
            "div",
            {
                className: null == eL ? void 0 : "forward" === eL ? eb.sY : eb.aX,
                children:
                    eD && null != V
                        ? (0, n.jsxs)(u.B, {
                              gap: 16,
                              children: [
                                  (0, n.jsx)(s.E, {
                                      variant: "body-md/normal",
                                      color: "text-subtle",
                                      children: k.intl.formatToPlainString(N.default["j6ScA+"], {
                                          projectName: ey.trim(),
                                          server: V.name,
                                      }),
                                  }),
                                  (0, n.jsx)(o.D, {
                                      label: k.intl.string(N.default.BQlj3j),
                                      children: (e) => (0, n.jsx)(S, { permissions: eN, "aria-labelledby": e.labelId }),
                                  }),
                                  eQ,
                              ],
                          })
                        : (0, n.jsxs)(u.B, {
                              gap: 24,
                              children: [
                                  (0, n.jsx)(s.E, {
                                      variant: "body-md/normal",
                                      color: "text-subtle",
                                      children: k.intl.format(N.default["aR/jb7"], {
                                          projectName: t.name,
                                          projectHook: (e, l) =>
                                              (0, n.jsxs)(
                                                  "span",
                                                  {
                                                      className: eb.sP,
                                                      children: [
                                                          (0, n.jsx)(A.A, {
                                                              project: t,
                                                              size: "header",
                                                              className: eb.pI,
                                                          }),
                                                          (0, n.jsx)(s.E, {
                                                              tag: "span",
                                                              variant: "body-md/medium",
                                                              color: "text-strong",
                                                              className: eb.VZ,
                                                              children: e,
                                                          }),
                                                      ],
                                                  },
                                                  l,
                                              ),
                                      }),
                                  }),
                                  (0, n.jsx)(d.f, {
                                      label: k.intl.string(N.default["deAv/Y"]),
                                      placeholder: k.intl.string(N.default["vhUp/8"]),
                                      value: em,
                                      onChange: ef,
                                      maxLength: eO,
                                      rows: 3,
                                      disabled: eI,
                                  }),
                                  (0, n.jsxs)("div", {
                                      className: eb.wP,
                                      children: [
                                          (0, n.jsxs)("div", {
                                              className: eb.QI,
                                              children: [
                                                  (0, n.jsx)(s.E, {
                                                      variant: "body-md/medium",
                                                      color: "text-strong",
                                                      "aria-hidden": !0,
                                                      children: eJ,
                                                  }),
                                                  (0, n.jsx)(c.m, {
                                                      text: eW,
                                                      asContainer: !0,
                                                      ariaHidden: !0,
                                                      children: (0, n.jsx)(g.vN, {
                                                          children: (0, n.jsx)("span", {
                                                              className: eb.pq,
                                                              role: "img",
                                                              "aria-label": eW,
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
                                              className: eb.gx,
                                              children: (0, n.jsx)(m.d, {
                                                  label: eJ,
                                                  hideLabel: !0,
                                                  checked: eh && !eZ,
                                                  disabled: eI || eZ,
                                                  onChange: ej,
                                              }),
                                          }),
                                      ],
                                  }),
                                  (0, n.jsx)(f.k, {
                                      label: k.intl.string(N.default["7gI+sw"]),
                                      value: ey,
                                      onChange: eA,
                                      maxLength: 128,
                                      disabled: eI,
                                      fullWidth: !0,
                                  }),
                                  (0, n.jsx)(h.Z, {
                                      selectionMode: "single",
                                      label: k.intl.string(N.default["maL0+X"]),
                                      description: k.intl.formatToPlainString(
                                          O ? N.default.y16i9W : N.default["NG/E0J"],
                                          { projectName: t.name },
                                      ),
                                      helperText: eR,
                                      options: eH,
                                      value: X,
                                      onSelectionChange: W,
                                      disabled: eI,
                                      fullWidth: !0,
                                  }),
                                  eQ,
                              ],
                          }),
            },
            eD ? "permissions" : "details",
        ),
    });
}
