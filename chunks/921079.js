l.d(t, { default: () => et });
var n = l(477900),
    a = l(582128),
    i = l(189213),
    r = l(323384),
    s = l(834730),
    d = l(331322),
    u = l(103557),
    o = l(866665),
    c = l(559106),
    g = l(885574),
    p = l(143129),
    h = l(95477),
    m = l(890497),
    f = l(71393),
    v = l(855986),
    x = l(233470),
    j = l(260498);
l(951178);
var y = l(845079),
    b = l(947275),
    w = l(782545),
    A = l(661106),
    I = l(258576),
    C = l(792996);
let _ = /[\uD800-\uDBFF]$/;
function k(e) {
    return C.intl.formatToPlainString(I.default.F6fHag, { projectName: e });
}
l(321073);
var E = l(945810),
    S = l(576705),
    N = l(711014),
    P = l(246338);
let M = "library";
var L = l(625180),
    O = l(457827),
    H = l(373677),
    R = l(754027),
    T = l(939398),
    z = l(165610);
function F(e) {
    let t = e.preview_application_id;
    if (null == t) return () => void 0;
    let l = (0, H.PH)(null, (0, H.hR)(e.preview_supported_surfaces)),
        n = (0, T.h)(null, l, e.remix_preview?.preview_app_channels ?? []),
        a = (0, R.Op)((0, R.jS)(e), l);
    return (
        L.A.launchFrame({
            applicationId: t,
            surface: a,
            launch: null == n ? void 0 : { customId: n },
            showErrorModal: !1,
        }).catch(() => void 0),
        () => (0, O.r)((0, z.VA)(t, a))
    );
}
var Z = l(858899),
    G = l(976860),
    V = l(751841),
    X = l(381991),
    B = l(540665),
    U = l(73153),
    W = l(345942),
    q = l(238490),
    D = l(664619),
    J = l(962998),
    K = l(868193),
    Q = l(738604),
    $ = l(652215);
function Y(e) {
    let t = j.Ay.getIntegrationStatus(e);
    return (0, q.Qg)({
        installScope: j.Ay.getProject(e)?.install_scope ?? null,
        previewReady: t?.preview_ready === !0,
        integrationInstalled: t?.integration_installed ?? null,
        botPermissionsChanged: t?.bot_permissions_changed === !0,
    });
}
var ee = l(561580);
function et(e) {
    let { project: t, currentGuildId: l, shareTicket: L, transitionState: O, onClose: H } = e,
        R = "guild" === t.install_scope,
        {
            guilds: T,
            destination: z,
            destinationGuild: q,
            changesType: et,
            setDestination: el,
        } = (function (e, t, l) {
            let [n, i] = a.useState(null),
                r = (0, v.yK)(
                    [N.Ay, f.A, S.A, E.Bt],
                    () => {
                        let e = [];
                        for (let t of N.Ay.getFlattenedGuildIds()) {
                            let n = f.A.getGuild(t);
                            null != n && (0, P.sM)(n, l) && e.push(n);
                        }
                        return e;
                    },
                    [l],
                ),
                s = null != n ? r.find((e) => e.id === n) : void 0,
                d = "guild" === e.install_scope ? (r.find((e) => e.id === t) ?? r[0] ?? null) : null,
                u = n === M ? null : (s ?? d),
                o = u?.id ?? null;
            return {
                guilds: r,
                destination: o ?? M,
                destinationGuild: u,
                changesType: (0, A.Zz)(e, o),
                setDestination: i,
            };
        })(t, l, "ConjureRemixModal"),
        en = q?.id ?? null,
        [ea, ei] = a.useState(""),
        [er, es] = a.useState(!0),
        [ed, eu] = a.useState(() => {
            var e;
            let l;
            return (
                (e = t.name),
                (l = Math.max(0, 128 - k("").length)),
                e.length <= l ? k(e) : k(e.slice(0, l).replace(_, "").trimEnd())
            );
        }),
        [eo, ec] = a.useState(!1),
        [eg, ep] = a.useState(!1),
        [eh, em] = a.useState(null),
        ef = a.useMemo(() => (0, A.yG)(t, F, L), [t, L]);
    a.useEffect(() => () => ef.dismiss(), [ef]);
    let ev = a.useMemo(
            () => (0, w.A)({ value: M, label: C.intl.string(I.default["0Vceid"]), leading: r.AppsIcon }, T),
            [T],
        ),
        ex = et
            ? C.intl.format(R ? I.default["e4/NHU"] : I.default.Olyu9M, {
                  projectName: t.name,
                  warningHook: (e, t) =>
                      (0, n.jsx)(
                          s.E,
                          { tag: "span", variant: "body-xs/normal", color: "text-feedback-warning", children: e },
                          t,
                      ),
              })
            : void 0,
        ej = "" !== ea.trim() || et,
        ey =
            0 ===
                (a.useEffect(() => {
                    (0, x.b8)();
                }, []),
                (0, v.bG)([j.Ay], () => {
                    let e = j.Ay.getMaxProjects();
                    return null != e && j.Ay.hasFetchedOwnedProjects()
                        ? Math.max(0, e - j.Ay.getOwnedProjects().length)
                        : null;
                })) &&
            !eo &&
            !eg,
        eb = (0, A.$c)(ed) && !ey,
        ew = a.useMemo(() => (0, b.IS)(), []),
        eA = a.useCallback(async () => {
            if (!eb) return;
            ec(!0);
            let e = await (async function (e, t, l, n, a) {
                var i, r, s;
                let { source: d, name: u, changes: o, autoUpdates: c } = l,
                    g = (function (e, t, l) {
                        let n = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "";
                        return l && "" === n.trim() && !(0, A.Zz)(e, t);
                    })(d, t, c, o),
                    p = null,
                    h = await e.confirm(t, g ? { name: u, copy: !0 } : { name: u }, (e, t) => {
                        (g && null != t) ||
                            ((p = e),
                            (0, G.pX)(null != t ? (0, V.Oj)(t, e) : (0, V.hU)(e), {
                                state: { conjureEntryPoint: "remix" },
                            }),
                            n());
                    });
                if (null == h) return null;
                if (!h.ok) {
                    return (
                        (0, Z.P0)({ text: h.message, variant: "critical" }),
                        h.kept || null == p || ((i = p), (0, V.Xj)((0, G.JK)().location.pathname) !== i) || (0, G.aX)(),
                        h
                    );
                }
                if (
                    (!(function (e, t, l) {
                        let n = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "",
                            a = n.trim();
                        (0, A.Zz)(e, l)
                            ? (0, b.KA)(t, (0, b.Is)(null != l ? "added" : "removed", a))
                            : "" !== a && (0, B.dv)(t, a);
                    })(d, h.projectId, t, o),
                    null != p)
                )
                    return h;
                if (g && null != h.guildId) {
                    a?.(h.guildId);
                    let e = await (async function (e, t) {
                        let l;
                        if (j.Ay.getIntegrationStatus(e)?.preview_ready !== !0) return null;
                        if (Y(e)) {
                            try {
                                if ((await (0, Q.vL)(e, t)) !== "approved") return null;
                            } catch {
                                return null;
                            }
                            if (Y(e)) return null;
                        }
                        try {
                            let t = await (0, J.TV)(e);
                            l = !0 === t.ok ? null : (0, K.A)(t);
                        } catch (e) {
                            l = e instanceof Error ? e.message : C.intl.string(I.default.gMWZeG);
                        }
                        if (null != l)
                            return (
                                U.h.dispatch({ type: "CONJURE_PROJECT_PUBLISH_FAILED", projectId: e, message: l }), null
                            );
                        try {
                            await (0, D.tZ)(e, { isPreview: !1 });
                        } catch {}
                        return { appChannelId: await (0, Q.T3)(e, t) };
                    })(h.projectId, h.guildId);
                    if (null != e) {
                        return (
                            (r = h.guildId),
                            null != (s = e.appChannelId) ? (0, G.pX)($.BVt.CHANNEL(r, s)) : (0, W.u)(r),
                            n(),
                            h
                        );
                    }
                }
                return ((0, X.A)(h.projectId, "remix"), n(), h);
            })(ef, en, { source: t, name: ed, changes: ea, autoUpdates: er }, H, (e) =>
                em(f.A.getGuild(e)?.name ?? ""),
            );
            e?.ok === !1 && (ep(e.kept), ec(!1));
        }, [ef, en, t, ed, ea, er, eb, H]),
        eI = C.intl.string(I.default.XWgAfc),
        eC = C.intl.string(I.default.LhVLqL),
        e_ = C.intl.string(I.default["6qjRAz"]);
    return (0, n.jsx)(i.a, {
        transitionState: O,
        onClose: H,
        title: eI,
        size: "md",
        notice: ey ? { message: C.intl.string(I.default["lh+h/p"]), type: "warning", role: "status" } : void 0,
        actions: [
            { text: C.intl.string(C.t["ETE/oC"]), variant: "secondary", onClick: H, disabled: eo },
            { text: eI, variant: "primary", onClick: eA, loading: eo, disabled: !eb },
        ],
        children: (0, n.jsxs)(d.B, {
            gap: 24,
            children: [
                (0, n.jsx)(s.E, {
                    variant: "body-md/normal",
                    color: "text-subtle",
                    children: C.intl.format(I.default["aR/jb7"], {
                        projectName: t.name,
                        projectHook: (e, l) =>
                            (0, n.jsxs)(
                                "span",
                                {
                                    className: ee.sP,
                                    children: [
                                        (0, n.jsx)(y.A, { project: t, size: "header", className: ee.pI }),
                                        (0, n.jsx)(s.E, {
                                            tag: "span",
                                            variant: "body-md/medium",
                                            color: "text-strong",
                                            className: ee.VZ,
                                            children: e,
                                        }),
                                    ],
                                },
                                l,
                            ),
                    }),
                }),
                (0, n.jsx)(u.f, {
                    label: C.intl.string(I.default["deAv/Y"]),
                    placeholder: C.intl.string(I.default["vhUp/8"]),
                    value: ea,
                    onChange: ei,
                    maxLength: ew,
                    rows: 3,
                    disabled: eo,
                }),
                (0, n.jsxs)("div", {
                    className: ee.wP,
                    children: [
                        (0, n.jsxs)("div", {
                            className: ee.QI,
                            children: [
                                (0, n.jsx)(s.E, {
                                    variant: "body-md/medium",
                                    color: "text-strong",
                                    "aria-hidden": !0,
                                    children: eC,
                                }),
                                (0, n.jsx)(o.m, {
                                    text: e_,
                                    asContainer: !0,
                                    ariaHidden: !0,
                                    children: (0, n.jsx)(c.vN, {
                                        children: (0, n.jsx)("span", {
                                            className: ee.pq,
                                            role: "img",
                                            "aria-label": e_,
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
                            className: ee.gx,
                            children: (0, n.jsx)(p.d, {
                                label: eC,
                                hideLabel: !0,
                                checked: er && !ej,
                                disabled: eo || ej,
                                onChange: es,
                            }),
                        }),
                    ],
                }),
                (0, n.jsx)(h.k, {
                    label: C.intl.string(I.default["7gI+sw"]),
                    value: ed,
                    onChange: eu,
                    maxLength: 128,
                    disabled: eo,
                    fullWidth: !0,
                }),
                (0, n.jsx)(m.Z, {
                    selectionMode: "single",
                    label: C.intl.string(I.default["maL0+X"]),
                    description: C.intl.string(I.default.R2uxWO),
                    helperText: ex,
                    options: ev,
                    value: z,
                    onSelectionChange: el,
                    disabled: eo,
                    fullWidth: !0,
                }),
                null != eh
                    ? (0, n.jsx)("div", {
                          role: "status",
                          children: (0, n.jsx)(s.E, {
                              variant: "body-sm/normal",
                              color: "text-muted",
                              children: C.intl.formatToPlainString(I.default.O25g5n, {
                                  projectName: ed.trim(),
                                  server: eh,
                              }),
                          }),
                      })
                    : null,
            ],
        }),
    });
}
