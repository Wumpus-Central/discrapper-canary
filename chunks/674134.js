(t.d(l, { default: () => eR }), t(321073));
var n = t(477900),
    a = t(582128),
    i = t(855986),
    r = t(314116),
    s = t(234103),
    u = t(20742),
    o = t(430993),
    d = t(761508),
    c = t(331322),
    f = t(834730),
    p = t(289873),
    g = t(696208),
    m = t(540665),
    h = t(233470),
    j = t(260498),
    b = t(360047),
    x = t(258576),
    v = t(792996);
let y = [],
    S = [],
    C = { live: !1, hasPreview: !0 };
var A = t(265872),
    k = t(165862),
    P = t(477782),
    E = t(866665),
    _ = t(408278),
    w = t(365199),
    N = t(691885),
    I = t(43990),
    T = t(762026),
    B = t(700915),
    L = t(985965),
    R = t(843313);
function z(e) {
    let { linkedApps: l, onOpenSettings: t } = e,
        { callers: a, targets: i, projects: s, names: u, failed: o, saved: d, setBuild: p, remove: g } = l;
    return (0, n.jsx)("div", {
        className: R.Mf,
        children: (0, n.jsxs)(c.B, {
            gap: 24,
            children: [
                a.length > 0
                    ? (0, n.jsxs)(c.B, {
                          gap: 8,
                          children: [
                              (0, n.jsx)("h3", {
                                  className: R.Gf,
                                  children: (0, n.jsx)(f.E, {
                                      variant: "body-xs/semibold",
                                      color: "text-muted",
                                      tag: "span",
                                      children: v.intl.formatToPlainString(x.default.uLPdNT, { name: l.name }),
                                  }),
                              }),
                              a.map((e) =>
                                  (0, n.jsx)(
                                      F,
                                      {
                                          caller: e,
                                          sides: (0, T.cL)(l, e),
                                          project: s[e.project_id],
                                          targetProject: l.project,
                                          onBuildChange: (l) => p(e.project_id, l),
                                          onRemove: () => {
                                              var l, t;
                                              return (
                                                  (l = e.project_id),
                                                  (t = u[e.project_id]),
                                                  void (0, r.A)({
                                                      title: v.intl.formatToPlainString(x.default.zSfIvv, { name: t }),
                                                      subtitle: v.intl.formatToPlainString(x.default["7TX+mR"], {
                                                          name: t,
                                                      }),
                                                      confirmText: v.intl.string(x.default.vDZEGQ),
                                                      variant: "critical",
                                                      onConfirm: () => g(l),
                                                  })
                                              );
                                          },
                                      },
                                      e.project_id,
                                  ),
                              ),
                          ],
                      })
                    : null,
                i.length > 0
                    ? (0, n.jsxs)(c.B, {
                          gap: 8,
                          children: [
                              (0, n.jsx)("h3", {
                                  className: R.Gf,
                                  children: (0, n.jsx)(f.E, {
                                      variant: "body-xs/semibold",
                                      color: "text-muted",
                                      tag: "span",
                                      children: v.intl.formatToPlainString(x.default.L3Bf1s, { name: l.name }),
                                  }),
                              }),
                              i.map((e) =>
                                  (0, n.jsx)(
                                      U,
                                      {
                                          target: e,
                                          sides: (0, T.cs)(l, e),
                                          project: s[e.project_id],
                                          callerProject: l.project,
                                          onOpen: () => t(e.project_id),
                                      },
                                      e.project_id,
                                  ),
                              ),
                          ],
                      })
                    : null,
                (0, n.jsx)("div", {
                    role: "status",
                    children: o
                        ? (0, n.jsx)(f.E, {
                              variant: "body-sm/normal",
                              color: "text-feedback-critical",
                              children: v.intl.string(x.default.dIEOrl),
                          })
                        : d
                          ? (0, n.jsx)(f.E, {
                                variant: "body-sm/normal",
                                color: "text-muted",
                                children: v.intl.string(x.default["/d6saK"]),
                            })
                          : null,
                }),
            ],
        }),
    });
}
function F(e) {
    let { caller: l, sides: t, project: i, targetProject: r, onBuildChange: s, onRemove: u } = e,
        o = a.useRef(null),
        d = v.intl.formatToPlainString(x.default.bzMlmh, { name: t.caller }),
        c = (0, T.Sj)(t, l.build),
        p = (0, T.xP)(l.purpose);
    return (0, n.jsxs)("div", {
        className: R.nf,
        children: [
            (0, n.jsxs)("div", {
                className: R.nM,
                children: [
                    (0, n.jsx)("div", {
                        className: R.UU,
                        children: (0, n.jsx)(B.A, {
                            caller: t.caller,
                            target: t.target,
                            callerProject: i,
                            targetProject: r,
                            flow: l.flow ?? null,
                        }),
                    }),
                    (0, n.jsx)(A.Y, {
                        targetElementRef: o,
                        position: "bottom",
                        align: "right",
                        animation: A.Y.Animation.NONE,
                        renderPopout: (e) => {
                            let { closePopout: t } = e;
                            return (0, n.jsx)(k.W, {
                                "data-menu-migrated": !0,
                                navId: `conjure-linked-app-${l.project_id}`,
                                "aria-label": d,
                                onClose: t,
                                onSelect: t,
                                children: (0, n.jsx)(P.rX, {
                                    children: (0, n.jsx)(P.Dr, {
                                        id: "remove",
                                        color: "danger",
                                        label: v.intl.string(x.default.bN1S9T),
                                        action: u,
                                    }),
                                }),
                            });
                        },
                        children: (e, l) => {
                            let { onClick: t } = e,
                                { isShown: a } = l;
                            return (0, n.jsx)("div", {
                                ref: o,
                                className: R.hZ,
                                children: (0, n.jsx)(E.m, {
                                    text: d,
                                    children: (0, n.jsx)(_.K, {
                                        icon: w.MoreHorizontalIcon,
                                        size: "sm",
                                        variant: "icon-only",
                                        "aria-label": d,
                                        "aria-haspopup": "menu",
                                        "aria-expanded": a,
                                        onClick: t,
                                    }),
                                }),
                            });
                        },
                    }),
                ],
            }),
            (0, n.jsxs)("div", {
                className: R.zH,
                children: [
                    null != p ? (0, n.jsx)(L.A, { purpose: p }) : null,
                    null != c
                        ? (0, n.jsxs)("div", {
                              className: R.W0,
                              children: [
                                  null != c.preview ? (0, n.jsx)(M, { setting: c.preview, onBuildChange: s }) : null,
                                  (0, n.jsx)(M, { setting: c.live, onBuildChange: s }),
                              ],
                          })
                        : null,
                    c?.note != null
                        ? (0, n.jsx)(f.E, { variant: "body-sm/normal", color: "text-muted", children: c.note })
                        : null,
                ],
            }),
        ],
    });
}
function M(e) {
    let { setting: l, onBuildChange: t } = e;
    return (0, n.jsxs)(n.Fragment, {
        children: [
            (0, n.jsx)(f.E, { variant: "body-sm/normal", color: "text-default", className: R.px, children: l.label }),
            (0, n.jsx)("div", {
                className: R.Lt,
                children: (0, n.jsx)(N.l, {
                    label: l.label,
                    hideLabel: !0,
                    options: l.options.map((e) => ({
                        id: e.data,
                        value: e.data,
                        label: e.label,
                        description: e.description,
                        disabled: e.disabled,
                    })),
                    value: l.value,
                    selectionMode: "single",
                    fullWidth: !0,
                    disabled: l.locked,
                    onSelectionChange: (e) => {
                        e !== l.value && t(l.buildFor(e));
                    },
                }),
            }),
        ],
    });
}
function U(e) {
    let { target: l, sides: t, project: a, callerProject: i, onOpen: r } = e,
        s = (0, T.xP)(l.purpose),
        u = (0, T.ft)(t, l.build),
        o = null != a && (0, j.jf)(a);
    return (0, n.jsxs)("div", {
        className: R.nf,
        children: [
            (0, n.jsxs)("div", {
                className: R.nM,
                children: [
                    (0, n.jsx)("div", {
                        className: R.UU,
                        children: (0, n.jsx)(B.A, {
                            caller: t.caller,
                            target: t.target,
                            callerProject: i,
                            targetProject: a,
                            flow: l.flow ?? null,
                        }),
                    }),
                    o
                        ? (0, n.jsx)(I.$, {
                              size: "sm",
                              variant: "secondary",
                              text: v.intl.formatToPlainString(x.default.DfBXSF, { target: t.target }),
                              onClick: r,
                          })
                        : null,
                ],
            }),
            (0, n.jsxs)("div", {
                className: R.zH,
                children: [
                    null != s ? (0, n.jsx)(L.A, { purpose: s }) : null,
                    null != u
                        ? (0, n.jsx)(f.E, { variant: "body-sm/normal", color: "text-subtle", children: u })
                        : null,
                ],
            }),
        ],
    });
}
var G = t(722701),
    O = t(811587),
    H = t(738604),
    D = t(585412),
    V = t(44252),
    q = t(136722),
    J = t(260509),
    W = t(317525),
    Q = t(71393),
    Z = t(576705),
    Y = t(426035),
    X = t(814662),
    K = t(652215),
    $ = t(404778),
    ee = t(143129);
function el(e) {
    let {
        permissions: { settings: l, serverName: t, canChange: i, changing: r, failed: s, setAllowed: u },
    } = e;
    return (0, n.jsxs)(c.B, {
        gap: 16,
        children: [
            (0, n.jsx)(f.E, {
                variant: "body-sm/normal",
                color: "text-subtle",
                children: v.intl.formatToPlainString(i ? x.default.SbFbob : x.default["4gdNQL"], { server: t }),
            }),
            0 === l.length
                ? (0, n.jsx)(f.E, {
                      variant: "body-sm/normal",
                      color: "text-muted",
                      children: v.intl.string(x.default["5z/H7v"]),
                  })
                : (0, n.jsx)(c.B, {
                      gap: 12,
                      children: l.map((e, l) =>
                          (0, n.jsxs)(
                              a.Fragment,
                              {
                                  children: [
                                      l > 0 ? (0, n.jsx)($.c, {}) : null,
                                      (0, n.jsx)(ee.d, {
                                          label: e.name,
                                          description:
                                              i && !e.held
                                                  ? v.intl.string(v.t.nOtPMM)
                                                  : !e.allowed && e.everyoneHas
                                                    ? v.intl.string(x.default["qJ/3eC"])
                                                    : e.requested
                                                      ? void 0
                                                      : v.intl.string(x.default["Y1cUP+"]),
                                          checked: e.allowed,
                                          disabled: !i || !e.held || null != r,
                                          onChange: (l) => u(e.permission, l),
                                      }),
                                  ],
                              },
                              e.permission,
                          ),
                      ),
                  }),
            s
                ? (0, n.jsx)(f.E, {
                      variant: "body-sm/normal",
                      color: "text-feedback-critical",
                      role: "alert",
                      children: v.intl.string(x.default["e/Ront"]),
                  })
                : null,
        ],
    });
}
var et = t(290713),
    en = t(616334),
    ea = t(890497),
    ei = t(904363),
    er = t(503698),
    es = t.n(er),
    eu = t(750943),
    eo = t(22231),
    ed = t(95477),
    ec = t(103557),
    ef = t(946274),
    ep = t(951178),
    eg = t(535466),
    em = t(154600);
function eh(e) {
    let { iconURL: l, disabled: t, onChange: i, onError: r } = e,
        s = a.useRef(null),
        u = null == l;
    return (0, n.jsxs)("div", {
        className: em.iA,
        children: [
            (0, n.jsx)("button", {
                type: "button",
                className: es()(em.Vs, { [em.A6]: u }),
                "aria-label": v.intl.string(u ? v.t["MsUY/S"] : v.t["6yrpFR"]),
                disabled: t,
                onClick: () => s.current?.activateUploadDialogue(),
                children: u
                    ? (0, n.jsx)(eu.ImagePlusIcon, { size: "md", color: "currentColor" })
                    : (0, n.jsxs)(n.Fragment, {
                          children: [
                              (0, n.jsx)("img", { className: em.uP, src: l, alt: "" }),
                              (0, n.jsx)("span", {
                                  className: em.Jx,
                                  children: (0, n.jsx)(eo.PencilIcon, {
                                      size: "custom",
                                      width: 20,
                                      height: 20,
                                      color: "currentColor",
                                  }),
                              }),
                          ],
                      }),
            }),
            (0, n.jsx)(ef.Ay, {
                ref: s,
                className: em.Fg,
                multiple: !1,
                filters: [{ name: v.intl.string(v.t["Sp2NF+"]), extensions: eg.En }],
                maxFileSizeBytes: eg.Q0,
                onChange: (e) => {
                    (r(null), i(e));
                },
                onFileSizeError: () => r(v.intl.string(x.default.ZTAAMc)),
                "aria-hidden": !0,
            }),
        ],
    });
}
function ej(e, l, t) {
    e.style.setProperty(
        "--custom-app-icon-size",
        `${(function (e, l) {
            let t = l.offsetHeight;
            for (let n = l; null != n && n !== e; n = n.offsetParent) t += n.offsetTop;
            return t;
        })(l, t)}px`,
    );
}
function eb(e) {
    let l,
        t,
        {
            iconURL: i,
            onIconChange: r,
            name: s,
            nameError: u,
            onNameChange: o,
            description: d,
            onDescriptionChange: p,
            disabled: g = !1,
        } = e,
        [m, h] = a.useState(null),
        { rowRef: j, fieldRef: b } =
            ((l = a.useRef(null)),
            (t = a.useRef(null)),
            a.useLayoutEffect(() => {
                let e = l.current,
                    n = t.current,
                    a = n?.querySelector("input")?.parentElement;
                if (null == e || null == n || null == a) return;
                ej(e, n, a);
                let i = new ResizeObserver(() => ej(e, n, a));
                return (i.observe(n), i.observe(a), () => i.disconnect());
            }, []),
            { rowRef: l, fieldRef: t });
    return (0, n.jsxs)(n.Fragment, {
        children: [
            (0, n.jsxs)(c.B, {
                gap: 8,
                children: [
                    (0, n.jsxs)("div", {
                        ref: j,
                        className: em.S7,
                        children: [
                            (0, n.jsx)(eh, { iconURL: i, disabled: g, onChange: r, onError: h }),
                            (0, n.jsx)("div", {
                                ref: b,
                                className: em.yD,
                                children: (0, n.jsx)(ed.k, {
                                    label: v.intl.string(x.default.GWBCF9),
                                    value: s,
                                    onChange: o,
                                    error: u,
                                    maxLength: 128,
                                    disabled: g,
                                    fullWidth: !0,
                                }),
                            }),
                        ],
                    }),
                    null != m
                        ? (0, n.jsx)(f.E, {
                              variant: "body-xs/normal",
                              color: "text-feedback-critical",
                              "aria-live": "polite",
                              children: m,
                          })
                        : null,
                ],
            }),
            (0, n.jsx)(ec.f, {
                label: v.intl.string(x.default.ynaGa1),
                placeholder: v.intl.string(x.default["I+3UTL"]),
                value: d,
                onChange: p,
                maxLength: 400,
                disabled: g,
            }),
        ],
    });
}
var ex = t(838117),
    ev = t(821759);
function ey(e) {
    let { projectId: l, disabled: t = !1 } = e,
        i = (0, ex.GB)(l),
        [r, s] = a.useState(!1),
        u = a.useCallback((e) => s(!(0, ev.t)(l, e)), [l]);
    return null == i
        ? null
        : (0, n.jsxs)(c.B, {
              gap: 8,
              children: [
                  (0, n.jsx)(ee.d, {
                      label: v.intl.string(x.default["Nf+zrD"]),
                      description: v.intl.string(x.default.heoCNf),
                      checked: i.enabled,
                      disabled: t || i.pending,
                      onChange: u,
                  }),
                  r || null != i.error
                      ? (0, n.jsx)(f.E, {
                            variant: "body-sm/normal",
                            color: "text-feedback-critical",
                            role: "alert",
                            children: v.intl.string(x.default["UU+oef"]),
                        })
                      : null,
              ],
          });
}
var eS = t(407431);
t(938796);
var eC = t(772461),
    eA = t(961553),
    ek = t(944142),
    eP = t(788493),
    eE = t(532247),
    e_ = t(685033),
    ew = t(621709),
    eN = t(246338),
    eI = t(277085);
let eT = "anyone_with_manage_server";
var eB = t(453430);
let eL = {
    project: x.default.W0eQfN,
    app: x.default.lFaJYF,
    secrets: x.default.vDpCPU,
    permissions: x.default.mfJiDj,
    linked: x.default.fBEHdq,
};
function eR(e) {
    let {
            projectId: l,
            guildId: t,
            initialTab: A,
            scopeKeys: k,
            note: P,
            notifyAgent: E,
            isPreview: _,
            onSaved: w,
            publishOptions: I,
            transitionState: T,
            onClose: B,
        } = e,
        L = (0, i.bG)([j.Ay], () => j.Ay.getProject(l), [l]),
        R = (0, i.bG)([m.Ay], () => "open" === m.Ay.getConnState(l), [l]),
        F = null != L && (0, j.PV)(L),
        M = null != L && (0, j.jf)(L),
        U = (function (e, l) {
            let { readOnly: t = !1 } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
                r = (0, ei.A)(l),
                s = a.useId(),
                {
                    iconURL: u,
                    description: o,
                    liveReload: d,
                    name: p,
                    nameError: g,
                    nameChanged: m,
                    sharingMode: b,
                    sharingOptions: y,
                    canChangeSharing: S,
                    isGuildCollaboration: C,
                    selectedRoleIds: A,
                    showsManageServerDefault: k,
                    supportsVisibility: P,
                    supportsCollaboration: E,
                    supportsCollaboratorRoles: _,
                    checkingAppInGuild: w,
                    saving: I,
                    selectionError: T,
                    saveError: B,
                    canSave: L,
                    handleIconChange: R,
                    handleNameChange: z,
                    handleDescriptionChange: F,
                    handleFlagChange: M,
                    handleSharingModeChange: U,
                    handleLiveReloadChange: G,
                    handleRoleSelectionChange: O,
                    submit: D,
                } = (function (e, l) {
                    var t;
                    let n,
                        r = (0, i.bG)([j.Ay], () => j.Ay.getProject(e), [e]),
                        s = (function (e) {
                            let l = (0, i.bG)([ek.A], () => ek.A.getLiveReload(e), [e]),
                                [t, n] = a.useState(null),
                                [r, s] = a.useState(null);
                            null != r && l !== r.before && s(null);
                            let u = null != r && l === r.before ? r.enabled : l?.enabled;
                            null != t && t === u && n(null);
                            let o = null != l && null != t && t !== u,
                                d = a.useCallback(
                                    () =>
                                        !o ||
                                        null == t ||
                                        (!!(0, eP.c)(e, t) && (s({ enabled: t, before: l }), n(null), !0)),
                                    [o, t, l, e],
                                );
                            return {
                                available: null != l,
                                checked: t ?? u ?? !1,
                                description: null == l ? "" : (0, eE.oV)(l),
                                changed: o,
                                setChecked: n,
                                save: d,
                            };
                        })(e),
                        u = s.save,
                        o = (0, eA.A)(e),
                        { changes: d, commit: c } = o,
                        f = (0, eC._t)(e),
                        p = f.save,
                        g = r?.collaborator_role_ids ?? [],
                        [m, b] = a.useState(r?.name ?? ""),
                        [y, S] = a.useState(null),
                        [C, A] = a.useState(m),
                        [k, P] = a.useState(r?.flags ?? 0),
                        [E, _] = a.useState(() => [...g]),
                        w = (0, e_.A)(e),
                        N = a.useMemo(() => (0, ew.R)(), []),
                        [I, T] = a.useState(null),
                        B = r?.install_scope === "guild" ? (r.guild_id ?? null) : null,
                        [L, R] = a.useState(B);
                    B !== L && (R(B), P(r?.flags ?? 0), _([...g]), T(null), S(null));
                    let [z, F] = a.useState(!1),
                        [M, U] = a.useState(null),
                        [G, O] = a.useState(null),
                        [D, V] = a.useState(null),
                        [q, J] = a.useState(null),
                        [W, Q] = a.useState(!1),
                        Z = a.useRef(null),
                        K = a.useRef(!1),
                        $ = C.trim(),
                        ee = null != r,
                        el = null != r && "guild" === r.install_scope,
                        et = el && null != l,
                        { isPublic: en, isGuildCollaboration: ea } = (0, eN.n5)(k),
                        ei = I ?? w.shareLinksEnabled,
                        er = ee && null != I && I !== w.shareLinksEnabled,
                        es = null != r && $ !== m,
                        eu = ee && k !== (y?.flags ?? r?.flags ?? 0),
                        eo =
                            et &&
                            ((t = y?.roleIds ?? g), !((n = new Set(E)).size === t.length && t.every((e) => n.has(e)))),
                        ed = es || eu || er || eo || o.changed,
                        ec = ed || s.changed || f.changed,
                        { setIcon: ef, setDescription: eg } = o,
                        em = s.setChecked,
                        eh = f.setChecked,
                        ej = a.useCallback(
                            (e) => {
                                (ef(e), V(null));
                            },
                            [ef],
                        ),
                        eb = a.useCallback(
                            (e) => {
                                (eg(e), V(null));
                            },
                            [eg],
                        ),
                        ex = a.useCallback((e) => {
                            (A(e), U(null), V(null));
                        }, []),
                        ev = a.useCallback((e, l) => {
                            (P((t) => (l ? t | e : t & ~e)), O(null), V(null));
                        }, []),
                        ey = a.useCallback((e) => {
                            (P((l) => ("public" === e ? l | ep.Zh.PUBLIC : l & ~ep.Zh.PUBLIC)),
                                T("public" === e ? null : "link" === e),
                                V(null));
                        }, []),
                        eS = a.useCallback(
                            (e) => {
                                (em(e), V(null));
                            },
                            [em],
                        ),
                        eT = a.useCallback(async () => {
                            if (
                                null == r ||
                                null == l ||
                                null == r.preview_application_id ||
                                Z.current === l ||
                                (0, X.Qq)(j.Ay.getIntegrationStatus(r.id))
                            )
                                return !0;
                            if (K.current) return !1;
                            ((K.current = !0), Q(!0));
                            try {
                                let e = await (0, Y.cC)(r, l);
                                if (!1 !== e) return (!0 === e && (Z.current = l), !0);
                                await (0, H.vL)(r.id, l);
                                let t = (await (0, Y.cC)(r, l)) === !0;
                                return (t && (Z.current = l), t);
                            } finally {
                                ((K.current = !1), Q(!1));
                            }
                        }, [l, r]),
                        eB = a.useCallback(
                            async (e) => {
                                if (e.length > 25)
                                    return void O(v.intl.formatToPlainString(x.default["dH7+/Z"], { max: 25 }));
                                let l = () => {
                                    (_(e), O(null), V(null));
                                };
                                if (!e.some((e) => !E.includes(e))) return void l();
                                try {
                                    (await eT()) && l();
                                } catch {}
                            },
                            [eT, E],
                        ),
                        eL = a.useCallback(
                            (e) => {
                                (eh(e), J(null));
                            },
                            [eh],
                        ),
                        eR = a.useCallback(async () => {
                            if (null == r || !ec || z) return null;
                            let t = es ? (0, eI.p)($) : null;
                            if (null != t) return (U(t), "project");
                            let n = { ...d };
                            (es && (n.name = $),
                                eu && (n.flags = k),
                                er && (n.share_links_enabled = I),
                                eo && (n.collaborator_role_ids = [...E].sort()),
                                null == r.guild_id && null != l && (eo || (eu && ea)) && (n.guild_id = l),
                                F(!0),
                                V(null),
                                J(null));
                            try {
                                if (
                                    (ed &&
                                        (await (0, h.CW)(e, n),
                                        b($),
                                        S({ flags: k, roleIds: [...E] }),
                                        null != I && w.setShareLinksEnabled(I),
                                        T(null),
                                        c()),
                                    !u())
                                )
                                    return (V(v.intl.string(x.default.XzkNBw)), "project");
                                if (!p()) return (J(v.intl.string(x.default["9JPr8h"])), "experimental");
                                return null;
                            } catch {
                                return (V(v.intl.string(x.default["9JPr8h"])), "project");
                            } finally {
                                F(!1);
                            }
                        }, [c, k, eu, l, ec, d, ea, es, r, e, ed, eo, p, u, z, E, w, er, I, $]);
                    return {
                        iconURL: o.iconURL,
                        description: o.description,
                        liveReload: s,
                        hostApproval: f,
                        name: C,
                        nameError: M,
                        nameChanged: es,
                        sharingMode: en ? "public" : null == ei ? null : ei ? "link" : "collaborators",
                        sharingOptions: N,
                        canChangeSharing: ee && (null != w.shareLinksEnabled || w.loadFailed),
                        isGuildCollaboration: ea,
                        selectedRoleIds: E,
                        showsManageServerDefault: ea && 0 === E.length,
                        supportsVisibility: ee,
                        supportsCollaboration: el,
                        supportsCollaboratorRoles: et,
                        checkingAppInGuild: W,
                        saving: z,
                        selectionError: G,
                        saveError: D,
                        experimentalError: q,
                        canSave: ec && "" !== $,
                        handleIconChange: ej,
                        handleNameChange: ex,
                        handleDescriptionChange: eb,
                        handleFlagChange: ev,
                        handleSharingModeChange: ey,
                        handleLiveReloadChange: eS,
                        handleRoleSelectionChange: eB,
                        ensureAppInGuild: eT,
                        handleRequireHostApprovalChange: eL,
                        submit: eR,
                    };
                })(e, l),
                V = I || t,
                q = (0, ex.AJ)(e),
                J = a.useMemo(
                    () => (k ? [{ id: eT, label: v.intl.string(x.default.Ukbq9W), value: eT, disabled: !0 }, ...r] : r),
                    [r, k],
                ),
                W = a.useCallback(
                    (e) => {
                        let l = e.filter((e) => e !== eT);
                        (k && 0 === l.length) || O(l);
                    },
                    [O, k],
                ),
                Q = a.useMemo(
                    () =>
                        y.map((e) => {
                            let { value: l, label: t } = e;
                            return { id: l, value: l, label: t };
                        }),
                    [y],
                );
            return {
                fields: (0, n.jsxs)(c.B, {
                    gap: 20,
                    children: [
                        t
                            ? (0, n.jsx)(f.E, {
                                  variant: "body-sm/normal",
                                  color: "text-muted",
                                  children: v.intl.string(x.default.s7VnVF),
                              })
                            : null,
                        q ? (0, n.jsx)(eS.A, { projectId: e }) : null,
                        (0, n.jsx)(eb, {
                            iconURL: u,
                            onIconChange: R,
                            name: p,
                            nameError: g,
                            onNameChange: z,
                            description: o,
                            onDescriptionChange: F,
                            disabled: V,
                        }),
                        P && !q
                            ? (0, n.jsx)(N.l, {
                                  selectionMode: "single",
                                  label: v.intl.string(x.default.jDBYrs),
                                  options: Q,
                                  value: b ?? void 0,
                                  disabled: V || !S,
                                  onSelectionChange: U,
                                  layout: "horizontal-responsive",
                                  fullWidth: !0,
                                  fitContent: !0,
                              })
                            : null,
                        (0, n.jsx)(ey, { projectId: e, disabled: t }),
                        P && E
                            ? (0, n.jsxs)(c.B, {
                                  gap: 12,
                                  children: [
                                      (0, n.jsx)(ee.d, {
                                          label: v.intl.string(x.default.lVvR4E),
                                          description: v.intl.string(x.default.SQZGoV),
                                          checked: C,
                                          disabled: V,
                                          onChange: (e) => M(ep.Zh.GUILD_COLLABORATION, e),
                                      }),
                                      _ && C
                                          ? (0, n.jsxs)(c.B, {
                                                gap: 8,
                                                children: [
                                                    (0, n.jsx)(ea.Z, {
                                                        selectionMode: "multiple",
                                                        label: v.intl.string(x.default["pO3+p5"]),
                                                        placeholder: v.intl.string(x.default.gvL7QS),
                                                        helperText: v.intl.string(x.default.AXPSq7),
                                                        value: k ? [eT] : A,
                                                        options: J,
                                                        maxOptionsVisible: 6,
                                                        wrapTags: !0,
                                                        disabled: V || w,
                                                        "aria-invalid": null != T,
                                                        "aria-errormessage": null != T ? s : void 0,
                                                        onSelectionChange: W,
                                                    }),
                                                    A.length > 0
                                                        ? (0, n.jsx)(f.E, {
                                                              variant: "body-xs/normal",
                                                              color: "text-muted",
                                                              children: v.intl.formatToPlainString(x.default.g5I05P, {
                                                                  count: A.length,
                                                                  max: 25,
                                                              }),
                                                          })
                                                        : null,
                                                    null != T
                                                        ? (0, n.jsx)(f.E, {
                                                              id: s,
                                                              variant: "body-xs/normal",
                                                              color: "text-feedback-critical",
                                                              role: "alert",
                                                              children: T,
                                                          })
                                                        : null,
                                                ],
                                            })
                                          : null,
                                  ],
                              })
                            : null,
                        d.available
                            ? (0, n.jsx)(ee.d, {
                                  label: v.intl.string(x.default.eEo0ye),
                                  description: d.description,
                                  checked: d.checked,
                                  disabled: V,
                                  onChange: G,
                              })
                            : null,
                        null != B
                            ? (0, n.jsx)(f.E, {
                                  variant: "body-xs/normal",
                                  color: "text-feedback-critical",
                                  role: "alert",
                                  children: B,
                              })
                            : null,
                    ],
                }),
                canSave: L,
                saving: I,
                nameChanged: m,
                submit: D,
            };
        })(l, L?.guild_id ?? t ?? void 0, { readOnly: !F }),
        $ = (function (e, l) {
            let [t, n] = a.useState(e),
                [r, s] = a.useState(y),
                [u, o] = a.useState(S),
                [d, c] = a.useState(C),
                [f, p] = a.useState(!1),
                [g, m] = a.useState(!1);
            t !== e && (n(e), s(y), o(S), c(C), p(!1), m(!1));
            let A = (0, i.bG)([j.Ay], () => j.Ay.getProject(e)?.guild_id ?? null, [e]);
            a.useEffect(() => {
                l && null != A && "unattempted" === j.Ay.getGuildProjectsFetchState(A) && (0, h.EY)(A);
            }, [l, A]);
            let k = a.useRef(e);
            a.useEffect(() => {
                k.current = e;
            }, [e]);
            let P = (0, i.yK)(
                [j.Ay],
                () =>
                    [
                        ...new Set(
                            [
                                ...j.Ay.getOwnedProjects(),
                                ...j.Ay.getSharedWithMeProjects(),
                                ...j.Ay.getRailProjects(),
                            ].map((e) => e.id),
                        ),
                    ]
                        .filter((l) => l !== e)
                        .sort(),
                [e],
            );
            (a.useEffect(() => {
                if (!l) return;
                let t = !0;
                return (
                    !(async function () {
                        try {
                            let l = await (0, b.k_)(e);
                            if (!t) return;
                            (s(l.callers), c({ live: !0 === l.live, hasPreview: l.has_preview }));
                        } catch {}
                    })(),
                    () => {
                        t = !1;
                    }
                );
            }, [e, l]),
                a.useEffect(() => {
                    if (!l || 0 === P.length) return;
                    let t = !0;
                    return (
                        !(async function () {
                            try {
                                let l = await (0, b.n9)(e, P);
                                t && o(l.targets);
                            } catch {}
                        })(),
                        () => {
                            t = !1;
                        }
                    );
                }, [e, l, P]));
            let E = (0, i.bG)([j.Ay], () => j.Ay.getProject(e), [e]),
                _ = (0, i.cf)(
                    [j.Ay],
                    () =>
                        Object.fromEntries(
                            [...r, ...u].map((e) => {
                                let { project_id: l } = e;
                                return [l, j.Ay.getProject(l)];
                            }),
                        ),
                    [r, u],
                ),
                w = a.useMemo(
                    () =>
                        Object.fromEntries(
                            [...r, ...u].map((e) => {
                                let { project_id: l } = e;
                                return [
                                    l,
                                    _[l]?.name ?? v.intl.formatToPlainString(x.default.HHCa93, { projectId: l }),
                                ];
                            }),
                        ),
                    [r, _, u],
                ),
                N = a.useCallback(
                    async (l, t) => {
                        (p(!1), m(!1));
                        try {
                            await (0, b.Ol)(e, l, { build: t });
                        } catch {
                            k.current === e && p(!0);
                            return;
                        }
                        k.current === e &&
                            (m(!0), s((e) => e.map((e) => (e.project_id === l ? { ...e, build: t } : e))));
                    },
                    [e],
                ),
                I = a.useCallback(
                    async (l) => {
                        (p(!1), m(!1));
                        try {
                            await (0, b.pc)(e, l);
                        } catch {
                            k.current === e && p(!0);
                            return;
                        }
                        k.current === e && (m(!0), s((e) => e.filter((e) => e.project_id !== l)));
                    },
                    [e],
                );
            return {
                name: E?.name ?? v.intl.formatToPlainString(x.default.HHCa93, { projectId: e }),
                project: E ?? null,
                live: d.live,
                hasPreview: d.hasPreview,
                callers: r,
                targets: u,
                projects: _,
                names: w,
                failed: f,
                saved: g,
                setBuild: N,
                remove: I,
            };
        })(l, M),
        er = (function (e) {
            let {
                    guildId: l,
                    requested: t,
                    approved: n,
                    unread: r,
                } = (0, i.cf)(
                    [j.Ay],
                    () => {
                        let l = j.Ay.getProject(e),
                            t = j.Ay.getIntegrationStatus(e);
                        return {
                            guildId: l?.install_scope === "guild" ? (l.guild_id ?? null) : null,
                            requested: t?.approvable_bot_permissions ?? null,
                            approved: t?.approved_bot_permissions ?? null,
                            unread: null != l && null == t,
                        };
                    },
                    [e],
                ),
                {
                    serverName: s,
                    canChange: u,
                    heldFlags: o,
                    everyoneFlags: d,
                } = (0, i.cf)(
                    [j.Ay, Q.A, W.A, Z.A],
                    () => {
                        let t = null == l ? null : Q.A.getGuild(l),
                            n = j.Ay.getProject(e);
                        return {
                            serverName: t?.name ?? "",
                            canChange: null != t && null != n && Z.A.can(K.xBc.MANAGE_GUILD, t) && (0, Y.k5)(n, t),
                            heldFlags: null == t ? null : Z.A.getGuildPermissions(t),
                            everyoneFlags: null == t ? null : (W.A.getRole(t.id, (0, J.af)(t))?.permissions ?? null),
                        };
                    },
                    [l, e],
                );
            a.useEffect(() => {
                r &&
                    (async function () {
                        try {
                            await (0, h.U1)(e);
                        } catch {}
                    })();
            }, [e, r]);
            let c = a.useMemo(() => {
                    if (null == t || null == n) return null;
                    let e = q.iu(t),
                        l = q.iu(n),
                        a = q.kg(e, l).toString();
                    return (0, X.V6)(a).map((t) => {
                        let { permission: n, name: a } = t,
                            i = q.iu(n);
                        return {
                            permission: n,
                            name: a,
                            allowed: q.zy(l, i),
                            requested: q.zy(e, i),
                            held: null != o && q.zy(o, i),
                            everyoneHas: null != d && (q.zy(d, i) || q.zy(d, K.xBc.ADMINISTRATOR)),
                        };
                    });
                }, [t, n, o, d]),
                [f, p] = a.useState(null),
                [g, m] = a.useState(!1),
                b = a.useCallback(
                    async (l, t) => {
                        (p(l), m(!1));
                        try {
                            await (0, h.tp)(e, t ? { allow: l } : { deny: l });
                        } catch {
                            m(!0);
                        } finally {
                            p(null);
                        }
                    },
                    [e],
                );
            return (0, i.bG)([j.Ay], () => null != j.Ay.getProject(e), [e]) && null != l && null != c
                ? { settings: c, serverName: s, canChange: u, changing: f, failed: g, setAllowed: b }
                : null;
        })(l),
        [es, eu] = a.useState(null);
    return (0, n.jsx)(et.A, {
        projectId: l,
        scopeKeys: k,
        note: P,
        notifyAgent: E,
        isPreview: _,
        onSaved: w,
        children: (e) => {
            let t = [];
            (null != L && t.push("project"),
                e.loaded && (e.valueCount > 0 || 0 === e.secretCount) && t.push("app"),
                e.secretCount > 0 && t.push("secrets"),
                null != er && t.push("permissions"),
                ($.callers.length > 0 || $.targets.length > 0) && t.push("linked"));
            let a = [es, A].find((e) => null != e && t.includes(e)) ?? t[0],
                i = e.isScoped,
                m = !F && !i && !t.includes("app") && !t.includes("secrets"),
                h = (F && U.saving) || e.saving,
                b = (function (e) {
                    let { appCanSave: l, appInvalid: t, projectCanSave: n } = e;
                    return !t && (l || n);
                })({ appCanSave: e.canSave, appInvalid: e.invalid, projectCanSave: !i && F && U.canSave }),
                y = i ? (0, V.OF)(L?.name) : v.intl.string(x.default.I2XSKe);
            return (0, n.jsx)("form", {
                onSubmit: async function (n) {
                    if ((n.preventDefault(), !b || h)) {
                        e.invalid && t.includes("app") && eu("app");
                        return;
                    }
                    let s = !i && F && U.nameChanged,
                        u = await (async function (e) {
                            let { appInvalid: l, submitApp: t, submitProject: n } = e;
                            if (l) return { saved: !1, failedTab: "app" };
                            let [a, i] = await Promise.all([n?.() ?? null, t()]);
                            return null == a && i ? { saved: !0 } : { saved: !1, failedTab: a ?? "app" };
                        })({ appInvalid: e.invalid, submitApp: e.submit, submitProject: i || !F ? null : U.submit });
                    if (u.saved) {
                        (await B(),
                            s &&
                                null != I &&
                                (function (e, l) {
                                    let t = j.Ay.getProject(e);
                                    if (null == t || !(0, H.qF)(t)) return;
                                    let n = G.A.getPublishStatus(e);
                                    null != n &&
                                        (0, O.l)(n.publishState) &&
                                        (0, r.A)({
                                            title: v.intl.string(x.default["48pvCR"]),
                                            subtitle: v.intl.string(x.default["Xk+JsJ"]),
                                            confirmText: v.intl.string(x.default.guoHDk),
                                            cancelText: v.intl.string(x.default.HSyPrY),
                                            variant: "primary",
                                            onConfirm: () => {
                                                (0, D.K)(e, "name_prompt", l);
                                            },
                                        });
                                })(l, I));
                        return;
                    }
                    "app" !== u.failedTab
                        ? eu("project")
                        : "secrets" !== a && eu(t.includes("app") ? "app" : "secrets");
                },
                noValidate: i,
                children: (0, n.jsxs)(s.d, {
                    transitionState: T,
                    onClose: B,
                    "aria-label": y,
                    size: "lg",
                    children: [
                        (0, n.jsx)(u.rQ, {
                            title: y,
                            subtitle:
                                null == e.progress ? void 0 : v.intl.formatToPlainString(x.default.hoevP8, e.progress),
                        }),
                        (0, n.jsxs)(o.c, {
                            controls:
                                i || t.length < 2
                                    ? void 0
                                    : (0, n.jsx)(d.V, {
                                          selectedItem: a,
                                          type: "top",
                                          onItemSelect: (e) => eu(e),
                                          "aria-label": v.intl.string(x.default["2dtUiI"]),
                                          children: t.map((e) =>
                                              (0, n.jsx)(d.V.Item, { id: e, children: v.intl.string(eL[e]) }, e),
                                          ),
                                      }),
                            children: [
                                i || "app" === a ? e.fields : null,
                                i || "project" !== a
                                    ? null
                                    : (0, n.jsx)(c.B, { gap: 24, className: eB.f, children: U.fields }),
                                i || "linked" !== a
                                    ? null
                                    : (0, n.jsx)(z, {
                                          linkedApps: $,
                                          onOpenSettings: (e) => {
                                              (B(), (0, en.A)(e, { initialTab: "linked" }));
                                          },
                                      }),
                                i || "secrets" !== a ? null : e.secretFields,
                                i || "permissions" !== a || null == er ? null : (0, n.jsx)(el, { permissions: er }),
                                i || null != a
                                    ? null
                                    : R
                                      ? (0, n.jsx)(f.E, {
                                            variant: "body-sm/normal",
                                            color: "text-muted",
                                            children: v.intl.string(x.default.lJJayk),
                                        })
                                      : (0, n.jsx)("div", { className: eB.L, children: (0, n.jsx)(p.y, {}) }),
                            ],
                        }),
                        (0, n.jsx)(g.H, {
                            actionsFullWidth: !i,
                            leading: i
                                ? (0, n.jsx)(f.E, {
                                      variant: "body-sm/normal",
                                      color: e.statusIsError ? "text-feedback-critical" : "text-muted",
                                      role: "status",
                                      lineClamp: 2,
                                      children: e.status,
                                  })
                                : void 0,
                            actions:
                                m || (("linked" === a || "permissions" === a) && !b)
                                    ? [{ text: v.intl.string(v.t.cpT0Cq), variant: "secondary", onClick: B }]
                                    : [
                                          {
                                              text: v.intl.string(v.t["ETE/oC"]),
                                              variant: "secondary",
                                              onClick: B,
                                              disabled: h,
                                          },
                                          {
                                              text: v.intl.string(i ? x.default.A7dQd9 : v.t["R3BPH+"]),
                                              variant: "primary",
                                              type: "submit",
                                              loading: h,
                                              disabled: !b,
                                          },
                                      ],
                        }),
                    ],
                }),
            });
        },
    });
}
