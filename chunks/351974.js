(t.d(l, { default: () => eD }), t(321073));
var n = t(477900),
    a = t(582128),
    r = t(855986),
    i = t(314116),
    s = t(224640),
    u = t(20742),
    c = t(430993),
    d = t(761508),
    o = t(331322),
    f = t(834730),
    g = t(289873),
    p = t(696208),
    h = t(540665),
    m = t(233470),
    j = t(260498),
    x = t(360047),
    b = t(258576),
    v = t(792996);
let y = [],
    S = [],
    C = { live: !1, hasPreview: !0 };
var k = t(265872),
    A = t(165862),
    P = t(477782),
    E = t(866665),
    w = t(408278),
    _ = t(365199),
    N = t(691885),
    I = t(821609),
    T = t(762026),
    B = t(700915),
    L = t(985965),
    R = t(843313);
function z(e) {
    let { linkedApps: l, onOpenSettings: t } = e,
        { callers: a, targets: r, projects: s, names: u, failed: c, saved: d, setBuild: g, remove: p } = l;
    return (0, n.jsx)("div", {
        className: R.Mf,
        children: (0, n.jsxs)(o.B, {
            gap: 24,
            children: [
                a.length > 0
                    ? (0, n.jsxs)(o.B, {
                          gap: 8,
                          children: [
                              (0, n.jsx)("h3", {
                                  className: R.Gf,
                                  children: (0, n.jsx)(f.E, {
                                      variant: "body-xs/semibold",
                                      color: "text-muted",
                                      tag: "span",
                                      children: v.intl.formatToPlainString(b.default.uLPdNT, { name: l.name }),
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
                                          onBuildChange: (l) => g(e.project_id, l),
                                          onRemove: () => {
                                              var l, t;
                                              return (
                                                  (l = e.project_id),
                                                  (t = u[e.project_id]),
                                                  void (0, i.A)({
                                                      title: v.intl.formatToPlainString(b.default.zSfIvv, { name: t }),
                                                      subtitle: v.intl.formatToPlainString(b.default["7TX+mR"], {
                                                          name: t,
                                                      }),
                                                      confirmText: v.intl.string(b.default.vDZEGQ),
                                                      variant: "critical",
                                                      onConfirm: () => p(l),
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
                r.length > 0
                    ? (0, n.jsxs)(o.B, {
                          gap: 8,
                          children: [
                              (0, n.jsx)("h3", {
                                  className: R.Gf,
                                  children: (0, n.jsx)(f.E, {
                                      variant: "body-xs/semibold",
                                      color: "text-muted",
                                      tag: "span",
                                      children: v.intl.formatToPlainString(b.default.L3Bf1s, { name: l.name }),
                                  }),
                              }),
                              r.map((e) =>
                                  (0, n.jsx)(
                                      G,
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
                    children: c
                        ? (0, n.jsx)(f.E, {
                              variant: "body-sm/normal",
                              color: "text-feedback-critical",
                              children: v.intl.string(b.default.dIEOrl),
                          })
                        : d
                          ? (0, n.jsx)(f.E, {
                                variant: "body-sm/normal",
                                color: "text-muted",
                                children: v.intl.string(b.default["/d6saK"]),
                            })
                          : null,
                }),
            ],
        }),
    });
}
function F(e) {
    let { caller: l, sides: t, project: r, targetProject: i, onBuildChange: s, onRemove: u } = e,
        c = a.useRef(null),
        d = v.intl.formatToPlainString(b.default.bzMlmh, { name: t.caller }),
        o = (0, T.Sj)(t, l.build),
        g = (0, T.xP)(l.purpose);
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
                            callerProject: r,
                            targetProject: i,
                            flow: l.flow ?? null,
                        }),
                    }),
                    (0, n.jsx)(k.Y, {
                        targetElementRef: c,
                        position: "bottom",
                        align: "right",
                        animation: k.Y.Animation.NONE,
                        renderPopout: (e) => {
                            let { closePopout: t } = e;
                            return (0, n.jsx)(A.W, {
                                "data-menu-migrated": !0,
                                navId: `conjure-linked-app-${l.project_id}`,
                                "aria-label": d,
                                onClose: t,
                                onSelect: t,
                                children: (0, n.jsx)(P.rX, {
                                    children: (0, n.jsx)(P.Dr, {
                                        id: "remove",
                                        color: "danger",
                                        label: v.intl.string(b.default.bN1S9T),
                                        action: u,
                                    }),
                                }),
                            });
                        },
                        children: (e, l) => {
                            let { onClick: t } = e,
                                { isShown: a } = l;
                            return (0, n.jsx)("div", {
                                ref: c,
                                className: R.hZ,
                                children: (0, n.jsx)(E.m, {
                                    text: d,
                                    children: (0, n.jsx)(w.K, {
                                        icon: _.MoreHorizontalIcon,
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
                    null != g ? (0, n.jsx)(L.A, { purpose: g }) : null,
                    null != o
                        ? (0, n.jsxs)("div", {
                              className: R.W0,
                              children: [
                                  null != o.preview ? (0, n.jsx)(M, { setting: o.preview, onBuildChange: s }) : null,
                                  (0, n.jsx)(M, { setting: o.live, onBuildChange: s }),
                              ],
                          })
                        : null,
                    o?.note != null
                        ? (0, n.jsx)(f.E, { variant: "body-sm/normal", color: "text-muted", children: o.note })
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
function G(e) {
    let { target: l, sides: t, project: a, callerProject: r, onOpen: i } = e,
        s = (0, T.xP)(l.purpose),
        u = (0, T.ft)(t, l.build),
        c = null != a && (0, j.jf)(a);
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
                            callerProject: r,
                            targetProject: a,
                            flow: l.flow ?? null,
                        }),
                    }),
                    c
                        ? (0, n.jsx)(I.$, {
                              size: "sm",
                              variant: "secondary",
                              text: v.intl.formatToPlainString(b.default.DfBXSF, { target: t.target }),
                              onClick: i,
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
var U = t(557744),
    D = t(223347),
    O = t(822313),
    H = t(359589),
    V = t(722701),
    W = t(811587),
    Z = t(769732),
    J = t(585412),
    K = t(534514),
    X = t(44255),
    Q = t(303345),
    q = t(416473);
function Y(e) {
    let { projectId: l, canEdit: t } = e,
        s = (function (e, l) {
            let t = (0, r.bG)([h.Ay], () => "open" === h.Ay.getConnState(e), [e]);
            a.useEffect(() => {
                l && (0, h.ensureConnection)(e);
            }, [e, l]);
            let [n, i] = a.useState(null),
                [s, u] = a.useState(!0),
                [c, d] = a.useState(!1),
                [o, f] = a.useState(!1),
                [g, p] = a.useState(null),
                [m, j] = a.useState(null),
                [x, y] = a.useState(0),
                S = a.useRef(!1),
                C = a.useRef({ value: 0 });
            a.useEffect(() => {
                if (!l || !t) return;
                let n = C.current,
                    a = ++n.value;
                return (
                    (0, q.fi)(e)
                        .then((e) => {
                            C.current.value === a && (i(e), d(!0), u(!1));
                        })
                        .catch(() => {
                            C.current.value === a && (p(v.intl.string(b.default.n25haz)), u(!1));
                        }),
                    () => {
                        n.value++;
                    }
                );
            }, [e, l, t, x]);
            let k = a.useCallback(() => {
                    (u(!0), p(null), y((e) => e + 1));
                }, []),
                A = a.useCallback(async () => {
                    if (!l || !c || S.current) return;
                    S.current = !0;
                    let t = ++C.current.value;
                    (f(!0), p(null), j(null));
                    try {
                        let l = await (0, q.MN)(e);
                        if (C.current.value !== t) return;
                        (i(l), j(v.intl.string(b.default.lwN30C)));
                    } catch (e) {
                        C.current.value === t && p(e instanceof Q.A ? e.message : v.intl.string(b.default.i5Xp1l));
                    } finally {
                        ((S.current = !1), C.current.value === t && f(!1));
                    }
                }, [l, c, e]);
            return { saved: n, loading: s, loaded: c, deleting: o, error: g, status: m, retry: k, remove: A };
        })(l, t),
        u = a.useId();
    return !t || (s.loaded && null == s.saved && null == s.error && null == s.status)
        ? null
        : (0, n.jsxs)(o.B, {
              as: "section",
              gap: 16,
              "aria-labelledby": u,
              children: [
                  (0, n.jsx)(K.D, { id: u, variant: "heading-sm/semibold", children: v.intl.string(b.default.ptzKKH) }),
                  s.loading
                      ? (0, n.jsx)(f.E, {
                            variant: "body-sm/normal",
                            role: "status",
                            children: v.intl.string(b.default["71yzD9"]),
                        })
                      : null,
                  s.loaded && null != s.saved
                      ? (0, n.jsxs)(n.Fragment, {
                            children: [
                                (0, n.jsx)(f.E, {
                                    variant: "body-sm/normal",
                                    color: "text-subtle",
                                    children: v.intl.string(b.default.ubcNP7),
                                }),
                                (0, n.jsxs)(o.B, {
                                    gap: 8,
                                    children: [
                                        (0, X.Dt)(s.saved).map((e, l) =>
                                            (0, n.jsx)(f.E, { variant: "body-sm/normal", children: e }, l),
                                        ),
                                        (0, n.jsx)(I.$, {
                                            type: "button",
                                            variant: "secondary",
                                            text: v.intl.string(b.default.J7ZMMf),
                                            disabled: s.deleting,
                                            onClick: function () {
                                                (0, i.A)({
                                                    title: v.intl.string(b.default["Tw/KaB"]),
                                                    subtitle: v.intl.string(b.default.qr1iIe),
                                                    confirmText: v.intl.string(b.default.J7ZMMf),
                                                    variant: "critical",
                                                    onConfirm: s.remove,
                                                });
                                            },
                                        }),
                                    ],
                                }),
                            ],
                        })
                      : null,
                  null != s.error
                      ? (0, n.jsx)(f.E, {
                            variant: "body-sm/normal",
                            color: "text-feedback-critical",
                            role: "alert",
                            children: s.error,
                        })
                      : null,
                  null != s.status
                      ? (0, n.jsx)(f.E, { variant: "body-sm/normal", role: "status", children: s.status })
                      : null,
                  s.loading || null == s.error
                      ? null
                      : (0, n.jsx)(I.$, {
                            type: "button",
                            variant: "secondary",
                            text: v.intl.string(b.default.iLTcFU),
                            onClick: s.retry,
                        }),
              ],
          });
}
var $ = t(44252),
    ee = t(290713),
    el = t(616334),
    et = t(143129),
    en = t(890497),
    ea = t(904363),
    er = t(540338),
    ei = t(503698),
    es = t.n(ei),
    eu = t(750943),
    ec = t(22231),
    ed = t(95477),
    eo = t(103557),
    ef = t(946274),
    eg = t(951178),
    ep = t(535466),
    eh = t(154600);
function em(e) {
    let { iconURL: l, disabled: t, onChange: r, onError: i } = e,
        s = a.useRef(null),
        u = null == l;
    return (0, n.jsxs)("div", {
        className: eh.iA,
        children: [
            (0, n.jsx)("button", {
                type: "button",
                className: es()(eh.Vs, { [eh.A6]: u }),
                "aria-label": v.intl.string(u ? v.t["MsUY/S"] : v.t["6yrpFR"]),
                disabled: t,
                onClick: () => s.current?.activateUploadDialogue(),
                children: u
                    ? (0, n.jsx)(eu.ImagePlusIcon, { size: "md", color: "currentColor" })
                    : (0, n.jsxs)(n.Fragment, {
                          children: [
                              (0, n.jsx)("img", { className: eh.uP, src: l, alt: "" }),
                              (0, n.jsx)("span", {
                                  className: eh.Jx,
                                  children: (0, n.jsx)(ec.PencilIcon, {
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
                className: eh.Fg,
                multiple: !1,
                filters: [{ name: v.intl.string(v.t["Sp2NF+"]), extensions: ep.En }],
                maxFileSizeBytes: ep.Q0,
                onChange: (e) => {
                    (i(null), r(e));
                },
                onFileSizeError: () => i(v.intl.string(b.default.ZTAAMc)),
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
function ex(e) {
    let l,
        t,
        {
            iconURL: r,
            onIconChange: i,
            name: s,
            nameError: u,
            onNameChange: c,
            description: d,
            onDescriptionChange: g,
            disabled: p = !1,
        } = e,
        [h, m] = a.useState(null),
        { rowRef: j, fieldRef: x } =
            ((l = a.useRef(null)),
            (t = a.useRef(null)),
            a.useLayoutEffect(() => {
                let e = l.current,
                    n = t.current,
                    a = n?.querySelector("input")?.parentElement;
                if (null == e || null == n || null == a) return;
                ej(e, n, a);
                let r = new ResizeObserver(() => ej(e, n, a));
                return (r.observe(n), r.observe(a), () => r.disconnect());
            }, []),
            { rowRef: l, fieldRef: t });
    return (0, n.jsxs)(n.Fragment, {
        children: [
            (0, n.jsxs)(o.B, {
                gap: 8,
                children: [
                    (0, n.jsxs)("div", {
                        ref: j,
                        className: eh.S7,
                        children: [
                            (0, n.jsx)(em, { iconURL: r, disabled: p, onChange: i, onError: m }),
                            (0, n.jsx)("div", {
                                ref: x,
                                className: eh.yD,
                                children: (0, n.jsx)(ed.k, {
                                    label: v.intl.string(b.default.GWBCF9),
                                    value: s,
                                    onChange: c,
                                    error: u,
                                    maxLength: 128,
                                    disabled: p,
                                    fullWidth: !0,
                                }),
                            }),
                        ],
                    }),
                    null != h
                        ? (0, n.jsx)(f.E, {
                              variant: "body-xs/normal",
                              color: "text-feedback-critical",
                              "aria-live": "polite",
                              children: h,
                          })
                        : null,
                ],
            }),
            (0, n.jsx)(eo.f, {
                label: v.intl.string(b.default.ynaGa1),
                placeholder: v.intl.string(b.default["I+3UTL"]),
                value: d,
                onChange: g,
                maxLength: 400,
                disabled: p,
            }),
        ],
    });
}
var eb = t(838117),
    ev = t(821759);
function ey(e) {
    let { projectId: l } = e,
        t = (0, eb.GB)(l),
        [r, i] = a.useState(!1),
        s = a.useCallback((e) => i(!(0, ev.t)(l, e)), [l]);
    return null == t
        ? null
        : (0, n.jsxs)(o.B, {
              gap: 8,
              children: [
                  (0, n.jsx)(et.d, {
                      label: v.intl.string(b.default["Nf+zrD"]),
                      description: v.intl.string(b.default.heoCNf),
                      checked: t.enabled,
                      disabled: t.pending,
                      onChange: s,
                  }),
                  r || null != t.error
                      ? (0, n.jsx)(f.E, {
                            variant: "body-sm/normal",
                            color: "text-feedback-critical",
                            role: "alert",
                            children: v.intl.string(b.default["UU+oef"]),
                        })
                      : null,
              ],
          });
}
var eS = t(407431),
    eC = t(71393),
    ek = t(256616),
    eA = t(313537);
function eP(e) {
    let { projectId: l } = e,
        t = (0, r.bG)([j.Ay], () => j.Ay.getProject(l), [l]),
        a = (0, eA.fL)(t),
        i = (0, r.bG)([eC.A], () => eC.A.getGuild(a)?.name, [a]);
    if (null == t || !(0, j.PV)(t) || "guild" !== t.install_scope) return null;
    let s = v.intl.string(b.default.n431L5);
    return (0, n.jsxs)(o.B, {
        direction: "horizontal",
        justify: "space-between",
        align: "center",
        gap: 16,
        role: "group",
        "aria-label": s,
        children: [
            (0, n.jsxs)(o.B, {
                gap: 4,
                children: [
                    (0, n.jsx)(f.E, { variant: "body-md/medium", color: "text-strong", children: s }),
                    (0, n.jsx)(f.E, {
                        variant: "body-sm/normal",
                        color: "text-muted",
                        children: v.intl.formatToPlainString(b.default["KWBh/Q"], {
                            server: i ?? v.intl.string(b.default["6bhivN"]),
                        }),
                    }),
                ],
            }),
            (0, n.jsx)(I.$, {
                variant: "critical-secondary",
                size: "sm",
                text: v.intl.string(b.default.mS61Dm),
                onClick: () => (0, ek.A)({ project: t }),
            }),
        ],
    });
}
t(938796);
var eE = t(862026),
    ew = t(709753),
    e_ = t(961553),
    eN = t(944142),
    eI = t(788493),
    eT = t(532247),
    eB = t(426035),
    eL = t(685033),
    eR = t(621709),
    ez = t(246338),
    eF = t(277085);
let eM = "anyone_with_manage_server";
var eG = t(453430);
let eU = {
    project: b.default.W0eQfN,
    app: b.default.lFaJYF,
    secrets: b.default.vDpCPU,
    model: b.default.Rs3qc9,
    linked: b.default.fBEHdq,
    experimental: b.default["0Pe9uw"],
};
function eD(e) {
    let {
            projectId: l,
            guildId: t,
            initialTab: k,
            scopeKeys: A,
            note: P,
            notifyAgent: E,
            isPreview: w,
            onSaved: _,
            publishOptions: I,
            transitionState: T,
            onClose: B,
        } = e,
        L = (0, r.bG)([j.Ay], () => j.Ay.getProject(l), [l]),
        R = (0, r.bG)([U.A], () => U.A.getModelSettings(l), [l]),
        F = (0, r.bG)([h.Ay], () => "open" === h.Ay.getConnState(l), [l]),
        M = null != L && (0, j.PV)(L),
        G = null != L && (0, j.jf)(L),
        D = (function (e, l) {
            let { readOnly: t = !1 } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
                i = (0, ea.A)(l),
                s = a.useId(),
                {
                    iconURL: u,
                    description: c,
                    liveReload: d,
                    smartContext: g,
                    hostApproval: p,
                    name: h,
                    nameError: x,
                    nameChanged: y,
                    sharingMode: S,
                    sharingOptions: C,
                    canChangeSharing: k,
                    isGuildCollaboration: A,
                    usesPreviewApp: P,
                    canChangePreviewApp: E,
                    selectedRoleIds: w,
                    showsManageServerDefault: _,
                    supportsVisibility: I,
                    supportsCollaboration: T,
                    supportsCollaboratorRoles: B,
                    checkingAppInGuild: L,
                    saving: R,
                    selectionError: z,
                    saveError: F,
                    experimentalError: M,
                    canSave: G,
                    handleIconChange: U,
                    handleNameChange: D,
                    handleDescriptionChange: O,
                    handleFlagChange: H,
                    handleSharingModeChange: V,
                    handleUsesPreviewAppChange: W,
                    handleLiveReloadChange: J,
                    handleRoleSelectionChange: K,
                    handleSmartContextChange: X,
                    handleRequireHostApprovalChange: Q,
                    submit: q,
                } = (function (e, l) {
                    var t;
                    let n,
                        i = (0, r.bG)([j.Ay], () => j.Ay.getProject(e), [e]),
                        s = (function (e) {
                            let l = (0, r.bG)([eN.A], () => eN.A.getLiveReload(e), [e]),
                                [t, n] = a.useState(null),
                                [i, s] = a.useState(null);
                            null != i && l !== i.before && s(null);
                            let u = null != i && l === i.before ? i.enabled : l?.enabled;
                            null != t && t === u && n(null);
                            let c = null != l && null != t && t !== u,
                                d = a.useCallback(
                                    () =>
                                        !c ||
                                        null == t ||
                                        (!!(0, eI.c)(e, t) && (s({ enabled: t, before: l }), n(null), !0)),
                                    [c, t, l, e],
                                );
                            return {
                                available: null != l,
                                checked: t ?? u ?? !1,
                                description: null == l ? "" : (0, eT.oV)(l),
                                changed: c,
                                setChecked: n,
                                save: d,
                            };
                        })(e),
                        u = s.save,
                        c = (0, e_.A)(e),
                        { changes: d, commit: o } = c,
                        f = (0, eE.Q)(e),
                        g = f.save,
                        p = (0, ew._t)(e),
                        h = p.save,
                        x = i?.collaborator_role_ids ?? [],
                        [y, S] = a.useState(i?.name ?? ""),
                        [C, k] = a.useState(null),
                        [A, P] = a.useState(y),
                        [E, w] = a.useState(i?.flags ?? 0),
                        [_, N] = a.useState(() => [...x]),
                        I = (0, eL.A)(e),
                        T = a.useMemo(() => (0, eR.R)(), []),
                        [B, L] = a.useState(null),
                        R = i?.install_scope === "guild" ? (i.guild_id ?? null) : null,
                        [z, F] = a.useState(R);
                    R !== z && (F(R), w(i?.flags ?? 0), N([...x]), L(null), k(null));
                    let M = i?.uses_preview_app,
                        [G, U] = a.useState(null);
                    null != G && G === M && U(null);
                    let [D, O] = a.useState(!1),
                        [H, V] = a.useState(null),
                        [W, J] = a.useState(null),
                        [K, X] = a.useState(null),
                        [Q, q] = a.useState(null),
                        [Y, $] = a.useState(!1),
                        ee = a.useRef(null),
                        el = a.useRef(!1),
                        et = A.trim(),
                        en = null != i && (0, eg.IU)(i),
                        ea = null != i && "guild" === i.install_scope,
                        er = ea && null != l && (0, eg.RX)(i),
                        { isPublic: ei, isGuildCollaboration: es } = (0, ez.n5)(E),
                        eu = B ?? I.shareLinksEnabled,
                        ec = en && null != B && B !== I.shareLinksEnabled,
                        ed = null != i && et !== y,
                        eo = en && E !== (C?.flags ?? i?.flags ?? 0),
                        ef =
                            er &&
                            ((t = C?.roleIds ?? x), !((n = new Set(_)).size === t.length && t.every((e) => n.has(e)))),
                        ep = null != M,
                        eh = G ?? M ?? !1,
                        em = ep && null != G,
                        ej = ed || eo || ec || ef || em || c.changed,
                        ex = ej || s.changed || f.changed || p.changed,
                        { setIcon: eb, setDescription: ev } = c,
                        ey = s.setChecked,
                        eS = f.setChecked,
                        eC = p.setChecked,
                        ek = a.useCallback(
                            (e) => {
                                (eb(e), X(null));
                            },
                            [eb],
                        ),
                        eA = a.useCallback(
                            (e) => {
                                (ev(e), X(null));
                            },
                            [ev],
                        ),
                        eP = a.useCallback((e) => {
                            (P(e), V(null), X(null));
                        }, []),
                        eM = a.useCallback((e, l) => {
                            (w((t) => (l ? t | e : t & ~e)), J(null), X(null));
                        }, []),
                        eG = a.useCallback((e) => {
                            (w((l) => ("public" === e ? l | eg.Zh.PUBLIC : l & ~eg.Zh.PUBLIC)),
                                L("public" === e ? null : "link" === e),
                                X(null));
                        }, []),
                        eU = a.useCallback((e) => {
                            (U(e), X(null));
                        }, []),
                        eD = a.useCallback(
                            (e) => {
                                (ey(e), X(null));
                            },
                            [ey],
                        ),
                        eO = a.useCallback(async () => {
                            if (null == i || null == l || null == i.preview_application_id || ee.current === l)
                                return !0;
                            if (el.current) return !1;
                            ((el.current = !0), $(!0));
                            try {
                                let e = await (0, eB.cC)(i, l);
                                if (!1 !== e) return (!0 === e && (ee.current = l), !0);
                                await (0, Z.vL)(i.id, l);
                                let t = (await (0, eB.cC)(i, l)) === !0;
                                return (t && (ee.current = l), t);
                            } finally {
                                ((el.current = !1), $(!1));
                            }
                        }, [l, i]),
                        eH = a.useCallback(
                            async (e) => {
                                if (e.length > 25)
                                    return void J(v.intl.formatToPlainString(b.default["dH7+/Z"], { max: 25 }));
                                let l = () => {
                                    (N(e), J(null), X(null));
                                };
                                if (!e.some((e) => !_.includes(e))) return void l();
                                try {
                                    (await eO()) && l();
                                } catch {}
                            },
                            [eO, _],
                        ),
                        eV = a.useCallback(
                            (e) => {
                                (eS(e), q(null));
                            },
                            [eS],
                        ),
                        eW = a.useCallback(
                            (e) => {
                                (eC(e), q(null));
                            },
                            [eC],
                        ),
                        eZ = a.useCallback(async () => {
                            if (null == i || !ex || D) return null;
                            let t = ed ? (0, eF.p)(et) : null;
                            if (null != t) return (V(t), "project");
                            let n = { ...d };
                            (ed && (n.name = et),
                                eo && (n.flags = E),
                                ec && (n.share_links_enabled = B),
                                ef && (n.collaborator_role_ids = [..._].sort()),
                                em && (n.uses_preview_app = eh),
                                null == i.guild_id && null != l && (ef || (eo && es)) && (n.guild_id = l),
                                O(!0),
                                X(null),
                                q(null));
                            try {
                                if (
                                    (ej &&
                                        (await (0, m.CW)(e, n),
                                        S(et),
                                        k({ flags: E, roleIds: [..._] }),
                                        null != B && I.setShareLinksEnabled(B),
                                        L(null),
                                        o()),
                                    !u())
                                )
                                    return (X(v.intl.string(b.default.XzkNBw)), "project");
                                if (!g() || !h()) return (q(v.intl.string(b.default["9JPr8h"])), "experimental");
                                return null;
                            } catch {
                                return (X(v.intl.string(b.default["9JPr8h"])), "project");
                            } finally {
                                O(!1);
                            }
                        }, [o, E, eo, l, ex, d, es, ed, em, eh, i, e, ej, ef, h, u, g, D, _, I, ec, B, et]);
                    return {
                        iconURL: c.iconURL,
                        description: c.description,
                        liveReload: s,
                        smartContext: f,
                        hostApproval: p,
                        name: A,
                        nameError: H,
                        nameChanged: ed,
                        sharingMode: ei ? "public" : null == eu ? null : eu ? "link" : "collaborators",
                        sharingOptions: T,
                        canChangeSharing: en && (null != I.shareLinksEnabled || I.loadFailed),
                        isGuildCollaboration: es,
                        usesPreviewApp: eh,
                        canChangePreviewApp: ep,
                        selectedRoleIds: _,
                        showsManageServerDefault: es && 0 === _.length,
                        supportsVisibility: en,
                        supportsCollaboration: ea,
                        supportsCollaboratorRoles: er,
                        checkingAppInGuild: Y,
                        saving: D,
                        selectionError: W,
                        saveError: K,
                        experimentalError: Q,
                        canSave: ex && "" !== et,
                        handleIconChange: ek,
                        handleNameChange: eP,
                        handleDescriptionChange: eA,
                        handleFlagChange: eM,
                        handleSharingModeChange: eG,
                        handleUsesPreviewAppChange: eU,
                        handleLiveReloadChange: eD,
                        handleRoleSelectionChange: eH,
                        ensureAppInGuild: eO,
                        handleSmartContextChange: eV,
                        handleRequireHostApprovalChange: eW,
                        submit: eZ,
                    };
                })(e, l),
                Y = R || t,
                $ = (0, eb.AJ)(e),
                ee = a.useMemo(
                    () => (_ ? [{ id: eM, label: v.intl.string(b.default.Ukbq9W), value: eM, disabled: !0 }, ...i] : i),
                    [i, _],
                ),
                el = a.useCallback(
                    (e) => {
                        let l = e.filter((e) => e !== eM);
                        (_ && 0 === l.length) || K(l);
                    },
                    [K, _],
                ),
                ei = a.useMemo(
                    () =>
                        C.map((e) => {
                            let { value: l, label: t } = e;
                            return { id: l, value: l, label: t };
                        }),
                    [C],
                );
            return {
                fields: (0, n.jsxs)(o.B, {
                    gap: 20,
                    children: [
                        t
                            ? (0, n.jsx)(f.E, {
                                  variant: "body-sm/normal",
                                  color: "text-muted",
                                  children: v.intl.string(b.default.s7VnVF),
                              })
                            : null,
                        $ ? (0, n.jsx)(eS.A, { projectId: e }) : null,
                        (0, n.jsx)(ex, {
                            iconURL: u,
                            onIconChange: U,
                            name: h,
                            nameError: x,
                            onNameChange: D,
                            description: c,
                            onDescriptionChange: O,
                            disabled: Y,
                        }),
                        I && !$
                            ? (0, n.jsx)(N.l, {
                                  selectionMode: "single",
                                  label: v.intl.string(b.default.jDBYrs),
                                  options: ei,
                                  value: S ?? void 0,
                                  disabled: Y || !k,
                                  onSelectionChange: V,
                                  layout: "horizontal-responsive",
                                  fullWidth: !0,
                                  fitContent: !0,
                              })
                            : null,
                        t ? null : (0, n.jsx)(ey, { projectId: e }),
                        I && T
                            ? (0, n.jsxs)(o.B, {
                                  gap: 12,
                                  children: [
                                      (0, n.jsx)(et.d, {
                                          label: v.intl.string(b.default.lVvR4E),
                                          description: v.intl.string(b.default.SQZGoV),
                                          checked: A,
                                          disabled: Y,
                                          onChange: (e) => H(eg.Zh.GUILD_COLLABORATION, e),
                                      }),
                                      B && A
                                          ? (0, n.jsxs)(o.B, {
                                                gap: 8,
                                                children: [
                                                    (0, n.jsx)(en.Z, {
                                                        selectionMode: "multiple",
                                                        label: v.intl.string(b.default["pO3+p5"]),
                                                        placeholder: v.intl.string(b.default.gvL7QS),
                                                        helperText: v.intl.string(b.default.AXPSq7),
                                                        value: _ ? [eM] : w,
                                                        options: ee,
                                                        maxOptionsVisible: 6,
                                                        wrapTags: !0,
                                                        disabled: Y || L,
                                                        "aria-invalid": null != z,
                                                        "aria-errormessage": null != z ? s : void 0,
                                                        onSelectionChange: el,
                                                    }),
                                                    w.length > 0
                                                        ? (0, n.jsx)(f.E, {
                                                              variant: "body-xs/normal",
                                                              color: "text-muted",
                                                              children: v.intl.formatToPlainString(b.default.g5I05P, {
                                                                  count: w.length,
                                                                  max: 25,
                                                              }),
                                                          })
                                                        : null,
                                                    null != z
                                                        ? (0, n.jsx)(f.E, {
                                                              id: s,
                                                              variant: "body-xs/normal",
                                                              color: "text-feedback-critical",
                                                              role: "alert",
                                                              children: z,
                                                          })
                                                        : null,
                                                ],
                                            })
                                          : null,
                                  ],
                              })
                            : null,
                        E
                            ? (0, n.jsx)(et.d, {
                                  label: v.intl.string(b.default.DV2hcV),
                                  description: v.intl.string(b.default.yjWIzb),
                                  checked: P,
                                  disabled: Y,
                                  onChange: W,
                              })
                            : null,
                        d.available
                            ? (0, n.jsx)(et.d, {
                                  label: v.intl.string(b.default.eEo0ye),
                                  description: d.description,
                                  checked: d.checked,
                                  disabled: Y,
                                  onChange: J,
                              })
                            : null,
                        t ? null : (0, n.jsx)(eP, { projectId: e }),
                        null != F
                            ? (0, n.jsx)(f.E, {
                                  variant: "body-xs/normal",
                                  color: "text-feedback-critical",
                                  role: "alert",
                                  children: F,
                              })
                            : null,
                    ],
                }),
                experimentalFields: (0, n.jsxs)(o.B, {
                    gap: 20,
                    children: [
                        (0, n.jsx)(et.d, {
                            label: v.intl.string(b.default["4liZ45"]),
                            description: v.intl.string(b.default.I5cl7p),
                            checked: g.checked,
                            disabled: R,
                            onChange: X,
                        }),
                        (0, n.jsx)(et.d, {
                            label: v.intl.string(b.default.mpjaVm),
                            description: v.intl.string(b.default["2PxChh"]),
                            checked: p.checked,
                            disabled: R,
                            onChange: Q,
                        }),
                        (0, n.jsx)(er.u, { projectId: e }),
                        null != M
                            ? (0, n.jsx)(f.E, {
                                  variant: "body-xs/normal",
                                  color: "text-feedback-critical",
                                  role: "alert",
                                  children: M,
                              })
                            : null,
                    ],
                }),
                canSave: G,
                saving: R,
                nameChanged: y,
                submit: q,
            };
        })(l, L?.guild_id ?? t ?? void 0, { readOnly: !M }),
        O = (function (e, l) {
            let [t, n] = a.useState(e),
                [i, s] = a.useState(y),
                [u, c] = a.useState(S),
                [d, o] = a.useState(C),
                [f, g] = a.useState(!1),
                [p, h] = a.useState(!1);
            t !== e && (n(e), s(y), c(S), o(C), g(!1), h(!1));
            let k = (0, r.bG)([j.Ay], () => j.Ay.getProject(e)?.guild_id ?? null, [e]);
            a.useEffect(() => {
                l && null != k && "unattempted" === j.Ay.getGuildProjectsFetchState(k) && (0, m.EY)(k);
            }, [l, k]);
            let A = a.useRef(e);
            a.useEffect(() => {
                A.current = e;
            }, [e]);
            let P = (0, r.yK)(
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
                            let l = await (0, x.k_)(e);
                            if (!t) return;
                            (s(l.callers), o({ live: !0 === l.live, hasPreview: !1 !== l.has_preview }));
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
                                let l = await (0, x.n9)(e, P);
                                t && c(l.targets);
                            } catch {}
                        })(),
                        () => {
                            t = !1;
                        }
                    );
                }, [e, l, P]));
            let E = (0, r.bG)([j.Ay], () => j.Ay.getProject(e), [e]),
                w = (0, r.cf)(
                    [j.Ay],
                    () =>
                        Object.fromEntries(
                            [...i, ...u].map((e) => {
                                let { project_id: l } = e;
                                return [l, j.Ay.getProject(l)];
                            }),
                        ),
                    [i, u],
                ),
                _ = a.useMemo(
                    () =>
                        Object.fromEntries(
                            [...i, ...u].map((e) => {
                                let { project_id: l } = e;
                                return [
                                    l,
                                    w[l]?.name ?? v.intl.formatToPlainString(b.default.HHCa93, { projectId: l }),
                                ];
                            }),
                        ),
                    [i, w, u],
                ),
                N = a.useCallback(
                    async (l, t) => {
                        (g(!1), h(!1));
                        try {
                            await (0, x.Ol)(e, l, { build: t });
                        } catch {
                            A.current === e && g(!0);
                            return;
                        }
                        A.current === e &&
                            (h(!0), s((e) => e.map((e) => (e.project_id === l ? { ...e, build: t } : e))));
                    },
                    [e],
                ),
                I = a.useCallback(
                    async (l) => {
                        (g(!1), h(!1));
                        try {
                            await (0, x.pc)(e, l);
                        } catch {
                            A.current === e && g(!0);
                            return;
                        }
                        A.current === e && (h(!0), s((e) => e.filter((e) => e.project_id !== l)));
                    },
                    [e],
                );
            return {
                name: E?.name ?? v.intl.formatToPlainString(b.default.HHCa93, { projectId: e }),
                project: E ?? null,
                live: d.live,
                hasPreview: d.hasPreview,
                callers: i,
                targets: u,
                projects: w,
                names: _,
                failed: f,
                saved: p,
                setBuild: N,
                remove: I,
            };
        })(l, G),
        [H, K] = a.useState(null);
    return (0, n.jsx)(ee.A, {
        projectId: l,
        scopeKeys: A,
        note: P,
        notifyAgent: E,
        isPreview: w,
        onSaved: _,
        children: (e) => {
            let t = [];
            ((M || G) && t.push("project"),
                e.loaded && (e.valueCount > 0 || 0 === e.secretCount) && t.push("app"),
                e.secretCount > 0 && t.push("secrets"),
                R?.tierSettings != null && t.push("model"),
                (O.callers.length > 0 || O.targets.length > 0) && t.push("linked"),
                M && t.push("experimental"));
            let a = [H, k].find((e) => null != e && t.includes(e)) ?? t[0],
                r = e.isScoped,
                h = !M && !r && !t.includes("app") && !t.includes("secrets"),
                m = (M && D.saving) || e.saving,
                x = (function (e) {
                    let { appCanSave: l, appInvalid: t, projectCanSave: n } = e;
                    return !t && (l || n);
                })({ appCanSave: e.canSave, appInvalid: e.invalid, projectCanSave: !r && M && D.canSave }),
                y = r ? (0, $.OF)(L?.name) : v.intl.string(b.default.I2XSKe);
            return (0, n.jsx)("form", {
                onSubmit: async function (n) {
                    if ((n.preventDefault(), !x || m)) {
                        e.invalid && t.includes("app") && K("app");
                        return;
                    }
                    let s = !r && M && D.nameChanged,
                        u = await (async function (e) {
                            let { appInvalid: l, submitApp: t, submitProject: n } = e;
                            if (l) return { saved: !1, failedTab: "app" };
                            let [a, r] = await Promise.all([n?.() ?? null, t()]);
                            return null == a && r ? { saved: !0 } : { saved: !1, failedTab: a ?? "app" };
                        })({ appInvalid: e.invalid, submitApp: e.submit, submitProject: r || !M ? null : D.submit });
                    if (u.saved) {
                        (await B(),
                            s &&
                                null != I &&
                                (function (e, l) {
                                    let t = j.Ay.getProject(e);
                                    if (null == t || !(0, Z.qF)(t)) return;
                                    let n = V.A.getPublishStatus(e);
                                    null != n &&
                                        (0, W.l)(n.publishState) &&
                                        (0, i.A)({
                                            title: v.intl.string(b.default["48pvCR"]),
                                            subtitle: v.intl.string(b.default["Xk+JsJ"]),
                                            confirmText: v.intl.string(b.default.guoHDk),
                                            cancelText: v.intl.string(b.default.HSyPrY),
                                            variant: "primary",
                                            onConfirm: () => {
                                                (0, J.K)(e, "name_prompt", l);
                                            },
                                        });
                                })(l, I));
                        return;
                    }
                    "app" !== u.failedTab
                        ? K(u.failedTab)
                        : "secrets" !== a && K(t.includes("app") ? "app" : "secrets");
                },
                noValidate: r,
                children: (0, n.jsxs)(s.d, {
                    transitionState: T,
                    onClose: B,
                    "aria-label": y,
                    size: "lg",
                    children: [
                        (0, n.jsx)(u.rQ, {
                            title: y,
                            subtitle:
                                null == e.progress ? void 0 : v.intl.formatToPlainString(b.default.hoevP8, e.progress),
                        }),
                        (0, n.jsxs)(c.c, {
                            controls:
                                r || t.length < 2
                                    ? void 0
                                    : (0, n.jsx)(d.V, {
                                          selectedItem: a,
                                          type: "top",
                                          onItemSelect: (e) => K(e),
                                          "aria-label": v.intl.string(b.default["2dtUiI"]),
                                          children: t.map((e) =>
                                              (0, n.jsx)(d.V.Item, { id: e, children: v.intl.string(eU[e]) }, e),
                                          ),
                                      }),
                            children: [
                                r || "app" === a ? e.fields : null,
                                r || "project" !== a
                                    ? null
                                    : (0, n.jsxs)(o.B, {
                                          gap: 24,
                                          className: eG.f,
                                          children: [D.fields, (0, n.jsx)(Y, { projectId: l, canEdit: G }, l)],
                                      }),
                                r || "linked" !== a
                                    ? null
                                    : (0, n.jsx)(z, {
                                          linkedApps: O,
                                          onOpenSettings: (e) => {
                                              (B(), (0, el.A)(e, { initialTab: "linked" }));
                                          },
                                      }),
                                r || "experimental" !== a ? null : D.experimentalFields,
                                r || "secrets" !== a ? null : e.secretFields,
                                r || "model" !== a || R?.tierSettings == null
                                    ? null
                                    : (0, n.jsx)(eO, { projectId: l, modelSettings: R, tierSettings: R.tierSettings }),
                                r || null != a
                                    ? null
                                    : F
                                      ? (0, n.jsx)(f.E, {
                                            variant: "body-sm/normal",
                                            color: "text-muted",
                                            children: v.intl.string(b.default.lJJayk),
                                        })
                                      : (0, n.jsx)("div", { className: eG.L, children: (0, n.jsx)(g.y, {}) }),
                            ],
                        }),
                        (0, n.jsx)(p.H, {
                            actionsFullWidth: !r,
                            leading: r
                                ? (0, n.jsx)(f.E, {
                                      variant: "body-sm/normal",
                                      color: e.statusIsError ? "text-feedback-critical" : "text-muted",
                                      role: "status",
                                      lineClamp: 2,
                                      children: e.status,
                                  })
                                : void 0,
                            actions:
                                h || ("linked" === a && !x)
                                    ? [{ text: v.intl.string(v.t.cpT0Cq), variant: "secondary", onClick: B }]
                                    : [
                                          {
                                              text: v.intl.string(v.t["ETE/oC"]),
                                              variant: "secondary",
                                              onClick: B,
                                              disabled: m,
                                          },
                                          {
                                              text: v.intl.string(r ? b.default.A7dQd9 : v.t["R3BPH+"]),
                                              variant: "primary",
                                              type: "submit",
                                              loading: m,
                                              disabled: !x,
                                          },
                                      ],
                        }),
                    ],
                }),
            });
        },
    });
}
function eO(e) {
    let { projectId: l, modelSettings: t, tierSettings: i } = e,
        s = (0, r.bG)([h.Ay], () => "open" === h.Ay.getConnState(l), [l]),
        u = a.useCallback((e) => (0, D.X)(l, e), [l]),
        [c, d] = (0, O.A)(i, u);
    return (0, n.jsx)(H.A, { settings: c, tiers: t.tiers, choices: t.choices, disabled: !s, onChange: d });
}
