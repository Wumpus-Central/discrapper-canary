l.d(t, { default: () => eP });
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
    f = l(143129),
    m = l(95477),
    h = l(890497),
    y = l(71393),
    j = l(855986),
    x = l(233470),
    v = l(260498),
    A = l(951178),
    b = l(845079),
    I = l(231483),
    w = l(532076);
function E(e) {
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
    P = l(782545),
    _ = l(661106),
    C = l(258576),
    N = l(146587);
let k = /[\uD800-\uDBFF]$/;
function T(e) {
    return N.intl.formatToPlainString(C.default.F6fHag, { projectName: e });
}
l(321073);
var G = l(945810),
    L = l(576705),
    M = l(711014),
    R = l(246338);
let O = "library";
var F = l(627363),
    H = l(587895),
    U = l(814662),
    B = l(485845);
function D(e) {
    let t = v.Ay.getProject(e);
    return null == t || (0, A.O8)(t) || null == t.guild_id ? null : t.application_id;
}
function Z(e) {
    let t = D(e);
    if (null == t) return v.Ay.getIntegrationStatus(e)?.approvable_bot_permissions ?? null;
    let l = H.A.isHydrated(t) ? H.A.getApplication(t) : null;
    if (null == l) return null;
    let n = l.integrationTypesConfig?.[B.b.GUILD_INSTALL]?.oauth2InstallParams ?? l.installParams,
        a = n?.permissions;
    return null != a && /^\d+$/.test(a) ? a : "0";
}
var z = l(625180),
    X = l(457827),
    V = l(373677),
    W = l(754027),
    q = l(165610);
function Q(e) {
    let t = e.preview_application_id;
    if (null == t) return () => void 0;
    let l = (0, V.PH)(null, (0, V.hR)(e.preview_supported_surfaces)),
        n = (0, V.hH)(null, l, e.remix_preview?.preview_app_channels ?? []),
        a = (0, W.Op)((0, W.jS)(e), l, n);
    return (
        z.A.launchFrame({
            applicationId: t,
            surface: a,
            launch: null == n ? void 0 : { customId: n },
            showErrorModal: !1,
        }).catch(() => void 0),
        () => (0, X.r)((0, q.VA)(t, a))
    );
}
var J = l(858899),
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
    eo = l(51906),
    ed = l(803306),
    ec = l(633075),
    eg = l(851767),
    ep = l(46653),
    ef = l(894443);
function em(e) {
    return e?.supported_surfaces?.includes(A.q7.PROFILE_WIDGET) ?? !1;
}
var eh = l(652215);
function ey(e) {
    let t = v.Ay.getIntegrationStatus(e);
    return (0, en.Qg)({
        installScope: v.Ay.getProject(e)?.install_scope ?? null,
        previewReady: t?.preview_ready === !0,
        integrationInstalled: t?.integration_installed ?? null,
        botPermissionsChanged: t?.bot_permissions_changed === !0,
    });
}
async function ej(e, t) {
    try {
        await (0, x.U1)(e);
        let l = (0, U.Zu)(v.Ay.getIntegrationStatus(e)),
            n = Z(t),
            a = null == l || null == n ? null : (0, U.JV)(l, n);
        return (null != a && (await (0, x.rj)(e, a)), !0);
    } catch {
        return !1;
    }
}
var ex = l(192308),
    ev = l(231723),
    eA = l(289873),
    eb = l(100663),
    eI = l(518477);
function ew(e) {
    (0, eb.openUserProfileModal)({
        userId: ep.default.getId(),
        guildId: e,
        tabSection: eI.RP.WIDGETS,
        appContext: eh.BRT.APP,
    });
}
function eE(e) {
    let t,
        l,
        { projectId: r, ...s } = e,
        { transitionState: o, onClose: d } = s,
        c = o === ev.ip.ENTERING || o === ev.ip.ENTERED;
    return (
        (t = (0, j.bG)([ef.A], () => null != ef.A.getFailure(r), [r])),
        (l = (0, j.bG)(
            [v.Ay],
            () => {
                let e = v.Ay.getProject(r);
                return em(e) ? e?.application_id : void 0;
            },
            [r],
        )),
        a.useEffect(() => {
            c && t && d();
        }, [c, t, d]),
        a.useEffect(() => {
            if (!c || null == l) return;
            let e = !1;
            return (
                (0, eo.yO)(
                    (async function (t) {
                        let l = await (async function (e) {
                            let t = ep.default.getId();
                            try {
                                await (0, ed.eO)(t);
                            } catch {
                                return !1;
                            }
                            return (eg.A.getUserProfile(t)?.widgets ?? []).some((t) => (0, ec.E)(t, e));
                        })(t);
                        !e && (d(), l && ew());
                    })(l),
                ),
                () => {
                    e = !0;
                }
            );
        }, [c, l, d, ew]),
        (0, n.jsx)(i.a, {
            ...s,
            title: N.intl.string(C.default.k3tQjA),
            actions: [],
            children: (0, n.jsx)(u.B, { align: "center", children: (0, n.jsx)(eA.y, {}) }),
        })
    );
}
var eS = l(561580);
function eP(e) {
    let { project: t, currentGuildId: l, shareTicket: A, transitionState: I, onClose: w } = e,
        B = "guild" === t.install_scope,
        {
            guilds: z,
            destination: X,
            destinationGuild: V,
            changesType: W,
            setDestination: q,
        } = (function (e, t, l) {
            let [n, i] = a.useState(null),
                r = (0, j.yK)(
                    [M.Ay, y.A, L.A, G.Bt],
                    () => {
                        let e = [];
                        for (let t of M.Ay.getFlattenedGuildIds()) {
                            let n = y.A.getGuild(t);
                            null != n && (0, R.sM)(n, l) && e.push(n);
                        }
                        return e;
                    },
                    [l],
                ),
                s = null != n ? r.find((e) => e.id === n) : void 0,
                u = "guild" === e.install_scope ? (r.find((e) => e.id === t) ?? r[0] ?? null) : null,
                o = n === O ? null : (s ?? u),
                d = o?.id ?? null;
            return {
                guilds: r,
                destination: d ?? O,
                destinationGuild: o,
                changesType: (0, _.Zz)(e, d),
                setDestination: i,
            };
        })(t, l, "ConjureRemixModal"),
        en = V?.id ?? null,
        [eo, ed] = a.useState(""),
        [ec, eg] = a.useState(!0),
        [ep, ef] = a.useState(() => {
            var e;
            let l;
            return (
                (e = t.name),
                (l = Math.max(0, 128 - T("").length)),
                e.length <= l ? T(e) : T(e.slice(0, l).replace(k, "").trimEnd())
            );
        }),
        [ev, eA] = a.useState(!1),
        [eb, eI] = a.useState(!1),
        [eP, e_] = a.useState(null),
        { permissions: eC, loading: eN } = (function (e) {
            let t = (0, j.bG)([v.Ay], () => D(e), [e]),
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
            let i = (0, j.bG)(
                    [H.A],
                    () => null != t && t !== l && !H.A.isHydrated(t) && !H.A.didFetchingApplicationFail(t),
                    [t, l],
                ),
                r = (0, j.bG)(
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
            let o = (0, j.bG)([v.Ay, H.A], () => Z(e), [e]);
            return { permissions: a.useMemo(() => (null == o ? [] : (0, U.PR)(o)), [o]), loading: i || (r && s !== e) };
        })(t.id),
        [ek, eT] = a.useState("details"),
        [eG, eL] = a.useState(null),
        eM = a.useMemo(() => (0, _.yG)(t, Q, A), [t, A]);
    a.useEffect(() => () => eM.dismiss(), [eM]);
    let eR = a.useMemo(
            () => (0, P.A)({ value: O, label: N.intl.string(C.default["0Vceid"]), leading: r.AppsIcon }, z),
            [z],
        ),
        eO = W
            ? N.intl.format(B ? C.default["e4/NHU"] : C.default.Olyu9M, {
                  projectName: t.name,
                  warningHook: (e, t) =>
                      (0, n.jsx)(
                          s.E,
                          { tag: "span", variant: "body-xs/normal", color: "text-feedback-warning", children: e },
                          t,
                      ),
              })
            : void 0,
        eF = "" !== eo.trim() || W,
        eH =
            0 ===
                (a.useEffect(() => {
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
        eU = (0, _.$c)(ep) && !eH,
        eB = a.useMemo(() => (0, S.IS)(), []),
        eD = a.useCallback(async () => {
            if (!eU) return;
            eA(!0);
            let e = await (async function (e, t, l, a, i) {
                var r, s, u, o, d;
                let { source: c, name: g, changes: p, autoUpdates: f } = l,
                    m = (function (e, t, l) {
                        let n = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "";
                        return l && "" === n.trim() && !(0, _.Zz)(e, t);
                    })(c, t, f, p),
                    h = null,
                    y = await e.confirm(t, m ? { name: g, copy: !0 } : { name: g }, (e, t) => {
                        (m && null != t) ||
                            ((h = e),
                            (0, K.pX)(null != t ? (0, $.Oj)(t, e) : (0, $.hU)(e), {
                                state: { conjureEntryPoint: "remix" },
                            }),
                            a());
                    });
                if (null == y) return null;
                if (!y.ok) {
                    return (
                        (0, J.P0)({ text: y.message, variant: "critical" }),
                        y.kept || null == h || ((d = h), (0, $.Xj)((0, K.JK)().location.pathname) !== d) || (0, K.aX)(),
                        y
                    );
                }
                if (
                    (!(function (e, t, l) {
                        let n = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "",
                            a = n.trim();
                        (0, _.Zz)(e, l)
                            ? (0, S.KA)(t, (0, S.Is)(null != l ? "added" : "removed", a))
                            : "" !== a && (0, ee.dv)(t, a);
                    })(c, y.projectId, t, p),
                    m || null == y.guildId || ej(y.projectId, c.id),
                    null == h)
                ) {
                    if (m && null != y.guildId) {
                        i?.(y.guildId);
                        let e = await (async function (e, t, l) {
                            let n;
                            if (
                                v.Ay.getIntegrationStatus(e)?.preview_ready !== !0 ||
                                !(await ej(e, l)) ||
                                null != (0, U.Zu)(v.Ay.getIntegrationStatus(e))
                            )
                                return null;
                            if (!(0, U.Qq)(v.Ay.getIntegrationStatus(e)) && ey(e)) {
                                try {
                                    if ((await (0, es.vL)(e, t)) !== "approved") return null;
                                } catch {
                                    return null;
                                }
                                if (ey(e)) return null;
                            }
                            try {
                                let t = await (0, ei.TV)(e);
                                n = !0 === t.ok ? null : (0, er.A)(t);
                            } catch (e) {
                                n = e instanceof Error ? e.message : N.intl.string(C.default.gMWZeG);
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
                        })(y.projectId, y.guildId, c.id);
                        if (null != e)
                            return (
                                (r = y.projectId),
                                (s = y.guildId),
                                (u = e.appChannelId),
                                null != u
                                    ? (0, K.pX)(eh.BVt.CHANNEL(s, u))
                                    : ((0, el.u)(s), em(v.Ay.getProject(r)) && ((0, eu.y)(), ew(s))),
                                a(),
                                y
                            );
                    }
                    ((0, Y.A)(y.projectId, "remix"), a());
                }
                return (
                    m &&
                        null == y.guildId &&
                        em(c) &&
                        ((o = y.projectId),
                        (0, ex.mM)(() => Promise.resolve((e) => (0, n.jsx)(eE, { ...e, projectId: o })))),
                    y
                );
            })(eM, en, { source: t, name: ep, changes: eo, autoUpdates: ec }, w, (e) =>
                e_(y.A.getGuild(e)?.name ?? ""),
            );
            e?.ok === !1 && (eI(e.kept), eA(!1));
        }, [eM, en, t, ep, eo, ec, eU, w]),
        eZ = null != en && eC.length > 0,
        ez = eZ && "permissions" === ek,
        eX = a.useCallback((e) => {
            (eL("permissions" === e ? "forward" : "back"), eT(e));
        }, []),
        eV = N.intl.string(C.default.XWgAfc),
        eW = N.intl.string(C.default.LhVLqL),
        eq = N.intl.string(C.default["6qjRAz"]),
        eQ =
            null != eP
                ? (0, n.jsx)("div", {
                      role: "status",
                      children: (0, n.jsx)(s.E, {
                          variant: "body-sm/normal",
                          color: "text-muted",
                          children: N.intl.formatToPlainString(C.default.O25g5n, {
                              projectName: ep.trim(),
                              server: eP,
                          }),
                      }),
                  })
                : null;
    return (0, n.jsx)(i.a, {
        transitionState: I,
        onClose: w,
        title: eV,
        size: "md",
        notice: eH ? { message: N.intl.string(C.default["lh+h/p"]), type: "warning", role: "status" } : void 0,
        actions: [
            ez
                ? {
                      text: N.intl.string(N.t["13/7kX"]),
                      variant: "secondary",
                      onClick: () => eX("details"),
                      disabled: ev,
                  }
                : { text: N.intl.string(N.t["ETE/oC"]), variant: "secondary", onClick: w, disabled: ev },
            eZ && !ez
                ? {
                      text: N.intl.string(N.t.PDTjLN),
                      variant: "primary",
                      onClick: () => eX("permissions"),
                      disabled: !eU || eN,
                  }
                : { text: eV, variant: "primary", onClick: eD, loading: ev, disabled: !eU || eN },
        ],
        children: (0, n.jsx)(
            "div",
            {
                className: null == eG ? void 0 : "forward" === eG ? eS.sY : eS.aX,
                children:
                    ez && null != V
                        ? (0, n.jsxs)(u.B, {
                              gap: 16,
                              children: [
                                  (0, n.jsx)(s.E, {
                                      variant: "body-md/normal",
                                      color: "text-subtle",
                                      children: N.intl.formatToPlainString(C.default["j6ScA+"], {
                                          projectName: ep.trim(),
                                          server: V.name,
                                      }),
                                  }),
                                  (0, n.jsx)(o.D, {
                                      label: N.intl.string(C.default.BQlj3j),
                                      children: (e) => (0, n.jsx)(E, { permissions: eC, "aria-labelledby": e.labelId }),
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
                                      children: N.intl.format(C.default["aR/jb7"], {
                                          projectName: t.name,
                                          projectHook: (e, l) =>
                                              (0, n.jsxs)(
                                                  "span",
                                                  {
                                                      className: eS.sP,
                                                      children: [
                                                          (0, n.jsx)(b.A, {
                                                              project: t,
                                                              size: "header",
                                                              className: eS.pI,
                                                          }),
                                                          (0, n.jsx)(s.E, {
                                                              tag: "span",
                                                              variant: "body-md/medium",
                                                              color: "text-strong",
                                                              className: eS.VZ,
                                                              children: e,
                                                          }),
                                                      ],
                                                  },
                                                  l,
                                              ),
                                      }),
                                  }),
                                  (0, n.jsx)(d.f, {
                                      label: N.intl.string(C.default["deAv/Y"]),
                                      placeholder: N.intl.string(C.default["vhUp/8"]),
                                      value: eo,
                                      onChange: ed,
                                      maxLength: eB,
                                      rows: 3,
                                      disabled: ev,
                                  }),
                                  (0, n.jsxs)("div", {
                                      className: eS.wP,
                                      children: [
                                          (0, n.jsxs)("div", {
                                              className: eS.QI,
                                              children: [
                                                  (0, n.jsx)(s.E, {
                                                      variant: "body-md/medium",
                                                      color: "text-strong",
                                                      "aria-hidden": !0,
                                                      children: eW,
                                                  }),
                                                  (0, n.jsx)(c.m, {
                                                      text: eq,
                                                      asContainer: !0,
                                                      ariaHidden: !0,
                                                      children: (0, n.jsx)(g.vN, {
                                                          children: (0, n.jsx)("span", {
                                                              className: eS.pq,
                                                              role: "img",
                                                              "aria-label": eq,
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
                                              className: eS.gx,
                                              children: (0, n.jsx)(f.d, {
                                                  label: eW,
                                                  hideLabel: !0,
                                                  checked: ec && !eF,
                                                  disabled: ev || eF,
                                                  onChange: eg,
                                              }),
                                          }),
                                      ],
                                  }),
                                  (0, n.jsx)(m.k, {
                                      label: N.intl.string(C.default["7gI+sw"]),
                                      value: ep,
                                      onChange: ef,
                                      maxLength: 128,
                                      disabled: ev,
                                      fullWidth: !0,
                                  }),
                                  (0, n.jsx)(h.Z, {
                                      selectionMode: "single",
                                      label: N.intl.string(C.default["maL0+X"]),
                                      description: N.intl.string(C.default.R2uxWO),
                                      helperText: eO,
                                      options: eR,
                                      value: X,
                                      onSelectionChange: q,
                                      disabled: ev,
                                      fullWidth: !0,
                                  }),
                                  eQ,
                              ],
                          }),
            },
            ez ? "permissions" : "details",
        ),
    });
}
