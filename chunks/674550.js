(t.d(l, { default: () => eZ }), t(321073));
var n = t(477900),
    a = t(582128),
    r = t(855986),
    i = t(314116),
    s = t(234103),
    u = t(20742),
    o = t(430993),
    d = t(761508),
    c = t(331322),
    f = t(834730),
    g = t(289873),
    p = t(696208),
    m = t(540665),
    h = t(233470),
    b = t(260498),
    j = t(360047),
    x = t(258576),
    v = t(792996);
let y = [],
    S = [],
    C = { live: !1, hasPreview: !0 };
var k = t(265872),
    A = t(165862),
    P = t(477782),
    E = t(866665),
    _ = t(408278),
    w = t(365199),
    I = t(691885),
    N = t(821609),
    T = t(762026),
    B = t(700915),
    L = t(985965),
    z = t(843313);
function R(e) {
    let { linkedApps: l, onOpenSettings: t } = e,
        { callers: a, targets: r, projects: s, names: u, failed: o, saved: d, setBuild: g, remove: p } = l;
    return (0, n.jsx)("div", {
        className: z.Mf,
        children: (0, n.jsxs)(c.B, {
            gap: 24,
            children: [
                a.length > 0
                    ? (0, n.jsxs)(c.B, {
                          gap: 8,
                          children: [
                              (0, n.jsx)("h3", {
                                  className: z.Gf,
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
                                          onBuildChange: (l) => g(e.project_id, l),
                                          onRemove: () => {
                                              var l, t;
                                              return (
                                                  (l = e.project_id),
                                                  (t = u[e.project_id]),
                                                  void (0, i.A)({
                                                      title: v.intl.formatToPlainString(x.default.zSfIvv, { name: t }),
                                                      subtitle: v.intl.formatToPlainString(x.default["7TX+mR"], {
                                                          name: t,
                                                      }),
                                                      confirmText: v.intl.string(x.default.vDZEGQ),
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
                    ? (0, n.jsxs)(c.B, {
                          gap: 8,
                          children: [
                              (0, n.jsx)("h3", {
                                  className: z.Gf,
                                  children: (0, n.jsx)(f.E, {
                                      variant: "body-xs/semibold",
                                      color: "text-muted",
                                      tag: "span",
                                      children: v.intl.formatToPlainString(x.default.L3Bf1s, { name: l.name }),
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
    let { caller: l, sides: t, project: r, targetProject: i, onBuildChange: s, onRemove: u } = e,
        o = a.useRef(null),
        d = v.intl.formatToPlainString(x.default.bzMlmh, { name: t.caller }),
        c = (0, T.Sj)(t, l.build),
        g = (0, T.xP)(l.purpose);
    return (0, n.jsxs)("div", {
        className: z.nf,
        children: [
            (0, n.jsxs)("div", {
                className: z.nM,
                children: [
                    (0, n.jsx)("div", {
                        className: z.UU,
                        children: (0, n.jsx)(B.A, {
                            caller: t.caller,
                            target: t.target,
                            callerProject: r,
                            targetProject: i,
                            flow: l.flow ?? null,
                        }),
                    }),
                    (0, n.jsx)(k.Y, {
                        targetElementRef: o,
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
                                className: z.hZ,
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
                className: z.zH,
                children: [
                    null != g ? (0, n.jsx)(L.A, { purpose: g }) : null,
                    null != c
                        ? (0, n.jsxs)("div", {
                              className: z.W0,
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
            (0, n.jsx)(f.E, { variant: "body-sm/normal", color: "text-default", className: z.px, children: l.label }),
            (0, n.jsx)("div", {
                className: z.Lt,
                children: (0, n.jsx)(I.l, {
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
        o = null != a && (0, b.jf)(a);
    return (0, n.jsxs)("div", {
        className: z.nf,
        children: [
            (0, n.jsxs)("div", {
                className: z.nM,
                children: [
                    (0, n.jsx)("div", {
                        className: z.UU,
                        children: (0, n.jsx)(B.A, {
                            caller: t.caller,
                            target: t.target,
                            callerProject: r,
                            targetProject: a,
                            flow: l.flow ?? null,
                        }),
                    }),
                    o
                        ? (0, n.jsx)(N.$, {
                              size: "sm",
                              variant: "secondary",
                              text: v.intl.formatToPlainString(x.default.DfBXSF, { target: t.target }),
                              onClick: i,
                          })
                        : null,
                ],
            }),
            (0, n.jsxs)("div", {
                className: z.zH,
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
    q = t(738604),
    J = t(585412),
    Z = t(534514),
    Q = t(44255),
    K = t(303345),
    X = t(416473);
function Y(e) {
    let { projectId: l, canEdit: t } = e,
        s = (function (e, l) {
            let t = (0, r.bG)([m.Ay], () => "open" === m.Ay.getConnState(e), [e]);
            a.useEffect(() => {
                l && (0, m.ensureConnection)(e);
            }, [e, l]);
            let [n, i] = a.useState(null),
                [s, u] = a.useState(!0),
                [o, d] = a.useState(!1),
                [c, f] = a.useState(!1),
                [g, p] = a.useState(null),
                [h, b] = a.useState(null),
                [j, y] = a.useState(0),
                S = a.useRef(!1),
                C = a.useRef({ value: 0 });
            a.useEffect(() => {
                if (!l || !t) return;
                let n = C.current,
                    a = ++n.value;
                return (
                    (0, X.fi)(e)
                        .then((e) => {
                            C.current.value === a && (i(e), d(!0), u(!1));
                        })
                        .catch(() => {
                            C.current.value === a && (p(v.intl.string(x.default.n25haz)), u(!1));
                        }),
                    () => {
                        n.value++;
                    }
                );
            }, [e, l, t, j]);
            let k = a.useCallback(() => {
                    (u(!0), p(null), y((e) => e + 1));
                }, []),
                A = a.useCallback(async () => {
                    if (!l || !o || S.current) return;
                    S.current = !0;
                    let t = ++C.current.value;
                    (f(!0), p(null), b(null));
                    try {
                        let l = await (0, X.MN)(e);
                        if (C.current.value !== t) return;
                        (i(l), b(v.intl.string(x.default.lwN30C)));
                    } catch (e) {
                        C.current.value === t && p(e instanceof K.A ? e.message : v.intl.string(x.default.i5Xp1l));
                    } finally {
                        ((S.current = !1), C.current.value === t && f(!1));
                    }
                }, [l, o, e]);
            return { saved: n, loading: s, loaded: o, deleting: c, error: g, status: h, retry: k, remove: A };
        })(l, t),
        u = a.useId();
    return !t || (s.loaded && null == s.saved && null == s.error && null == s.status)
        ? null
        : (0, n.jsxs)(c.B, {
              as: "section",
              gap: 16,
              "aria-labelledby": u,
              children: [
                  (0, n.jsx)(Z.D, { id: u, variant: "heading-sm/semibold", children: v.intl.string(x.default.ptzKKH) }),
                  s.loading
                      ? (0, n.jsx)(f.E, {
                            variant: "body-sm/normal",
                            role: "status",
                            children: v.intl.string(x.default["71yzD9"]),
                        })
                      : null,
                  s.loaded && null != s.saved
                      ? (0, n.jsxs)(n.Fragment, {
                            children: [
                                (0, n.jsx)(f.E, {
                                    variant: "body-sm/normal",
                                    color: "text-subtle",
                                    children: v.intl.string(x.default.ubcNP7),
                                }),
                                (0, n.jsxs)(c.B, {
                                    gap: 8,
                                    children: [
                                        (0, Q.Dt)(s.saved).map((e, l) =>
                                            (0, n.jsx)(f.E, { variant: "body-sm/normal", children: e }, l),
                                        ),
                                        (0, n.jsx)(N.$, {
                                            type: "button",
                                            variant: "secondary",
                                            text: v.intl.string(x.default.J7ZMMf),
                                            disabled: s.deleting,
                                            onClick: function () {
                                                (0, i.A)({
                                                    title: v.intl.string(x.default["Tw/KaB"]),
                                                    subtitle: v.intl.string(x.default.qr1iIe),
                                                    confirmText: v.intl.string(x.default.J7ZMMf),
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
                      : (0, n.jsx)(N.$, {
                            type: "button",
                            variant: "secondary",
                            text: v.intl.string(x.default.iLTcFU),
                            onClick: s.retry,
                        }),
              ],
          });
}
var $ = t(44252),
    ee = t(136722),
    el = t(317525),
    et = t(71393),
    en = t(576705),
    ea = t(426035),
    er = t(814662),
    ei = t(652215),
    es = t(404778),
    eu = t(143129);
function eo(e) {
    let {
        permissions: { settings: l, serverName: t, canChange: r, changing: i, failed: s, setAllowed: u },
    } = e;
    return (0, n.jsxs)(c.B, {
        gap: 16,
        children: [
            (0, n.jsx)(f.E, {
                variant: "body-sm/normal",
                color: "text-subtle",
                children: v.intl.formatToPlainString(r ? x.default.SbFbob : x.default["4gdNQL"], { server: t }),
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
                                      l > 0 ? (0, n.jsx)(es.c, {}) : null,
                                      (0, n.jsx)(eu.d, {
                                          label: e.name,
                                          description:
                                              r && !e.held
                                                  ? v.intl.string(v.t.nOtPMM)
                                                  : e.requested
                                                    ? void 0
                                                    : v.intl.string(x.default["Y1cUP+"]),
                                          checked: e.allowed,
                                          disabled: !r || !e.held || null != i,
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
var ed = t(290713),
    ec = t(616334),
    ef = t(890497),
    eg = t(904363),
    ep = t(540338),
    em = t(503698),
    eh = t.n(em),
    eb = t(750943),
    ej = t(22231),
    ex = t(95477),
    ev = t(103557),
    ey = t(946274),
    eS = t(951178),
    eC = t(535466),
    ek = t(154600);
function eA(e) {
    let { iconURL: l, disabled: t, onChange: r, onError: i } = e,
        s = a.useRef(null),
        u = null == l;
    return (0, n.jsxs)("div", {
        className: ek.iA,
        children: [
            (0, n.jsx)("button", {
                type: "button",
                className: eh()(ek.Vs, { [ek.A6]: u }),
                "aria-label": v.intl.string(u ? v.t["MsUY/S"] : v.t["6yrpFR"]),
                disabled: t,
                onClick: () => s.current?.activateUploadDialogue(),
                children: u
                    ? (0, n.jsx)(eb.ImagePlusIcon, { size: "md", color: "currentColor" })
                    : (0, n.jsxs)(n.Fragment, {
                          children: [
                              (0, n.jsx)("img", { className: ek.uP, src: l, alt: "" }),
                              (0, n.jsx)("span", {
                                  className: ek.Jx,
                                  children: (0, n.jsx)(ej.PencilIcon, {
                                      size: "custom",
                                      width: 20,
                                      height: 20,
                                      color: "currentColor",
                                  }),
                              }),
                          ],
                      }),
            }),
            (0, n.jsx)(ey.Ay, {
                ref: s,
                className: ek.Fg,
                multiple: !1,
                filters: [{ name: v.intl.string(v.t["Sp2NF+"]), extensions: eC.En }],
                maxFileSizeBytes: eC.Q0,
                onChange: (e) => {
                    (i(null), r(e));
                },
                onFileSizeError: () => i(v.intl.string(x.default.ZTAAMc)),
                "aria-hidden": !0,
            }),
        ],
    });
}
function eP(e, l, t) {
    e.style.setProperty(
        "--custom-app-icon-size",
        `${(function (e, l) {
            let t = l.offsetHeight;
            for (let n = l; null != n && n !== e; n = n.offsetParent) t += n.offsetTop;
            return t;
        })(l, t)}px`,
    );
}
function eE(e) {
    let l,
        t,
        {
            iconURL: r,
            onIconChange: i,
            name: s,
            nameError: u,
            onNameChange: o,
            description: d,
            onDescriptionChange: g,
            disabled: p = !1,
        } = e,
        [m, h] = a.useState(null),
        { rowRef: b, fieldRef: j } =
            ((l = a.useRef(null)),
            (t = a.useRef(null)),
            a.useLayoutEffect(() => {
                let e = l.current,
                    n = t.current,
                    a = n?.querySelector("input")?.parentElement;
                if (null == e || null == n || null == a) return;
                eP(e, n, a);
                let r = new ResizeObserver(() => eP(e, n, a));
                return (r.observe(n), r.observe(a), () => r.disconnect());
            }, []),
            { rowRef: l, fieldRef: t });
    return (0, n.jsxs)(n.Fragment, {
        children: [
            (0, n.jsxs)(c.B, {
                gap: 8,
                children: [
                    (0, n.jsxs)("div", {
                        ref: b,
                        className: ek.S7,
                        children: [
                            (0, n.jsx)(eA, { iconURL: r, disabled: p, onChange: i, onError: h }),
                            (0, n.jsx)("div", {
                                ref: j,
                                className: ek.yD,
                                children: (0, n.jsx)(ex.k, {
                                    label: v.intl.string(x.default.GWBCF9),
                                    value: s,
                                    onChange: o,
                                    error: u,
                                    maxLength: 128,
                                    disabled: p,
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
            (0, n.jsx)(ev.f, {
                label: v.intl.string(x.default.ynaGa1),
                placeholder: v.intl.string(x.default["I+3UTL"]),
                value: d,
                onChange: g,
                maxLength: 400,
                disabled: p,
            }),
        ],
    });
}
var e_ = t(838117),
    ew = t(821759);
function eI(e) {
    let { projectId: l } = e,
        t = (0, e_.GB)(l),
        [r, i] = a.useState(!1),
        s = a.useCallback((e) => i(!(0, ew.t)(l, e)), [l]);
    return null == t
        ? null
        : (0, n.jsxs)(c.B, {
              gap: 8,
              children: [
                  (0, n.jsx)(eu.d, {
                      label: v.intl.string(x.default["Nf+zrD"]),
                      description: v.intl.string(x.default.heoCNf),
                      checked: t.enabled,
                      disabled: t.pending,
                      onChange: s,
                  }),
                  r || null != t.error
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
var eN = t(407431),
    eT = t(256616),
    eB = t(313537);
function eL(e) {
    let { projectId: l } = e,
        t = (0, r.bG)([b.Ay], () => b.Ay.getProject(l), [l]),
        a = (0, eB.fL)(t),
        i = (0, r.bG)([et.A], () => et.A.getGuild(a)?.name, [a]);
    if (null == t || !(0, b.PV)(t) || "guild" !== t.install_scope) return null;
    let s = v.intl.string(x.default.n431L5);
    return (0, n.jsxs)(c.B, {
        direction: "horizontal",
        justify: "space-between",
        align: "center",
        gap: 16,
        role: "group",
        "aria-label": s,
        children: [
            (0, n.jsxs)(c.B, {
                gap: 4,
                children: [
                    (0, n.jsx)(f.E, { variant: "body-md/medium", color: "text-strong", children: s }),
                    (0, n.jsx)(f.E, {
                        variant: "body-sm/normal",
                        color: "text-muted",
                        children: v.intl.formatToPlainString(x.default["KWBh/Q"], {
                            server: i ?? v.intl.string(x.default["6bhivN"]),
                        }),
                    }),
                ],
            }),
            (0, n.jsx)(N.$, {
                variant: "critical-secondary",
                size: "sm",
                text: v.intl.string(x.default.mS61Dm),
                onClick: () => (0, eT.A)({ project: t }),
            }),
        ],
    });
}
t(938796);
var ez = t(862026),
    eR = t(709753),
    eF = t(961553),
    eM = t(944142),
    eG = t(788493),
    eU = t(532247),
    eD = t(685033),
    eO = t(621709),
    eH = t(246338),
    eV = t(277085);
let eW = "anyone_with_manage_server";
var eq = t(453430);
let eJ = {
    project: x.default.W0eQfN,
    app: x.default.lFaJYF,
    secrets: x.default.vDpCPU,
    permissions: x.default.mfJiDj,
    model: x.default.Rs3qc9,
    linked: x.default.fBEHdq,
    experimental: x.default["0Pe9uw"],
};
function eZ(e) {
    let {
            projectId: l,
            guildId: t,
            initialTab: k,
            scopeKeys: A,
            note: P,
            notifyAgent: E,
            isPreview: _,
            onSaved: w,
            publishOptions: N,
            transitionState: T,
            onClose: B,
        } = e,
        L = (0, r.bG)([b.Ay], () => b.Ay.getProject(l), [l]),
        z = (0, r.bG)([U.A], () => U.A.getModelSettings(l), [l]),
        F = (0, r.bG)([m.Ay], () => "open" === m.Ay.getConnState(l), [l]),
        M = null != L && (0, b.PV)(L),
        G = null != L && (0, b.jf)(L),
        D = (function (e, l) {
            let { readOnly: t = !1 } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
                i = (0, eg.A)(l),
                s = a.useId(),
                {
                    iconURL: u,
                    description: o,
                    liveReload: d,
                    smartContext: g,
                    hostApproval: p,
                    name: m,
                    nameError: j,
                    nameChanged: y,
                    sharingMode: S,
                    sharingOptions: C,
                    canChangeSharing: k,
                    isGuildCollaboration: A,
                    usesPreviewApp: P,
                    canChangePreviewApp: E,
                    selectedRoleIds: _,
                    showsManageServerDefault: w,
                    supportsVisibility: N,
                    supportsCollaboration: T,
                    supportsCollaboratorRoles: B,
                    checkingAppInGuild: L,
                    saving: z,
                    selectionError: R,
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
                    handleRoleSelectionChange: Z,
                    handleSmartContextChange: Q,
                    handleRequireHostApprovalChange: K,
                    submit: X,
                } = (function (e, l) {
                    var t;
                    let n,
                        i = (0, r.bG)([b.Ay], () => b.Ay.getProject(e), [e]),
                        s = (function (e) {
                            let l = (0, r.bG)([eM.A], () => eM.A.getLiveReload(e), [e]),
                                [t, n] = a.useState(null),
                                [i, s] = a.useState(null);
                            null != i && l !== i.before && s(null);
                            let u = null != i && l === i.before ? i.enabled : l?.enabled;
                            null != t && t === u && n(null);
                            let o = null != l && null != t && t !== u,
                                d = a.useCallback(
                                    () =>
                                        !o ||
                                        null == t ||
                                        (!!(0, eG.c)(e, t) && (s({ enabled: t, before: l }), n(null), !0)),
                                    [o, t, l, e],
                                );
                            return {
                                available: null != l,
                                checked: t ?? u ?? !1,
                                description: null == l ? "" : (0, eU.oV)(l),
                                changed: o,
                                setChecked: n,
                                save: d,
                            };
                        })(e),
                        u = s.save,
                        o = (0, eF.A)(e),
                        { changes: d, commit: c } = o,
                        f = (0, ez.Q)(e),
                        g = f.save,
                        p = (0, eR._t)(e),
                        m = p.save,
                        j = i?.collaborator_role_ids ?? [],
                        [y, S] = a.useState(i?.name ?? ""),
                        [C, k] = a.useState(null),
                        [A, P] = a.useState(y),
                        [E, _] = a.useState(i?.flags ?? 0),
                        [w, I] = a.useState(() => [...j]),
                        N = (0, eD.A)(e),
                        T = a.useMemo(() => (0, eO.R)(), []),
                        [B, L] = a.useState(null),
                        z = i?.install_scope === "guild" ? (i.guild_id ?? null) : null,
                        [R, F] = a.useState(z);
                    z !== R && (F(z), _(i?.flags ?? 0), I([...j]), L(null), k(null));
                    let M = i?.uses_preview_app,
                        [G, U] = a.useState(null);
                    null != G && G === M && U(null);
                    let [D, O] = a.useState(!1),
                        [H, V] = a.useState(null),
                        [W, J] = a.useState(null),
                        [Z, Q] = a.useState(null),
                        [K, X] = a.useState(null),
                        [Y, $] = a.useState(!1),
                        ee = a.useRef(null),
                        el = a.useRef(!1),
                        et = A.trim(),
                        en = null != i && (0, eS.IU)(i),
                        ei = null != i && "guild" === i.install_scope,
                        es = ei && null != l && (0, eS.RX)(i),
                        { isPublic: eu, isGuildCollaboration: eo } = (0, eH.n5)(E),
                        ed = B ?? N.shareLinksEnabled,
                        ec = en && null != B && B !== N.shareLinksEnabled,
                        ef = null != i && et !== y,
                        eg = en && E !== (C?.flags ?? i?.flags ?? 0),
                        ep =
                            es &&
                            ((t = C?.roleIds ?? j), !((n = new Set(w)).size === t.length && t.every((e) => n.has(e)))),
                        em = null != M,
                        eh = G ?? M ?? !1,
                        eb = em && null != G,
                        ej = ef || eg || ec || ep || eb || o.changed,
                        ex = ej || s.changed || f.changed || p.changed,
                        { setIcon: ev, setDescription: ey } = o,
                        eC = s.setChecked,
                        ek = f.setChecked,
                        eA = p.setChecked,
                        eP = a.useCallback(
                            (e) => {
                                (ev(e), Q(null));
                            },
                            [ev],
                        ),
                        eE = a.useCallback(
                            (e) => {
                                (ey(e), Q(null));
                            },
                            [ey],
                        ),
                        e_ = a.useCallback((e) => {
                            (P(e), V(null), Q(null));
                        }, []),
                        ew = a.useCallback((e, l) => {
                            (_((t) => (l ? t | e : t & ~e)), J(null), Q(null));
                        }, []),
                        eI = a.useCallback((e) => {
                            (_((l) => ("public" === e ? l | eS.Zh.PUBLIC : l & ~eS.Zh.PUBLIC)),
                                L("public" === e ? null : "link" === e),
                                Q(null));
                        }, []),
                        eN = a.useCallback((e) => {
                            (U(e), Q(null));
                        }, []),
                        eT = a.useCallback(
                            (e) => {
                                (eC(e), Q(null));
                            },
                            [eC],
                        ),
                        eB = a.useCallback(async () => {
                            if (
                                null == i ||
                                null == l ||
                                null == i.preview_application_id ||
                                ee.current === l ||
                                (0, er.Qq)(b.Ay.getIntegrationStatus(i.id))
                            )
                                return !0;
                            if (el.current) return !1;
                            ((el.current = !0), $(!0));
                            try {
                                let e = await (0, ea.cC)(i, l);
                                if (!1 !== e) return (!0 === e && (ee.current = l), !0);
                                await (0, q.vL)(i.id, l);
                                let t = (await (0, ea.cC)(i, l)) === !0;
                                return (t && (ee.current = l), t);
                            } finally {
                                ((el.current = !1), $(!1));
                            }
                        }, [l, i]),
                        eL = a.useCallback(
                            async (e) => {
                                if (e.length > 25)
                                    return void J(v.intl.formatToPlainString(x.default["dH7+/Z"], { max: 25 }));
                                let l = () => {
                                    (I(e), J(null), Q(null));
                                };
                                if (!e.some((e) => !w.includes(e))) return void l();
                                try {
                                    (await eB()) && l();
                                } catch {}
                            },
                            [eB, w],
                        ),
                        eW = a.useCallback(
                            (e) => {
                                (ek(e), X(null));
                            },
                            [ek],
                        ),
                        eq = a.useCallback(
                            (e) => {
                                (eA(e), X(null));
                            },
                            [eA],
                        ),
                        eJ = a.useCallback(async () => {
                            if (null == i || !ex || D) return null;
                            let t = ef ? (0, eV.p)(et) : null;
                            if (null != t) return (V(t), "project");
                            let n = { ...d };
                            (ef && (n.name = et),
                                eg && (n.flags = E),
                                ec && (n.share_links_enabled = B),
                                ep && (n.collaborator_role_ids = [...w].sort()),
                                eb && (n.uses_preview_app = eh),
                                null == i.guild_id && null != l && (ep || (eg && eo)) && (n.guild_id = l),
                                O(!0),
                                Q(null),
                                X(null));
                            try {
                                if (
                                    (ej &&
                                        (await (0, h.CW)(e, n),
                                        S(et),
                                        k({ flags: E, roleIds: [...w] }),
                                        null != B && N.setShareLinksEnabled(B),
                                        L(null),
                                        c()),
                                    !u())
                                )
                                    return (Q(v.intl.string(x.default.XzkNBw)), "project");
                                if (!g() || !m()) return (X(v.intl.string(x.default["9JPr8h"])), "experimental");
                                return null;
                            } catch {
                                return (Q(v.intl.string(x.default["9JPr8h"])), "project");
                            } finally {
                                O(!1);
                            }
                        }, [c, E, eg, l, ex, d, eo, ef, eb, eh, i, e, ej, ep, m, u, g, D, w, N, ec, B, et]);
                    return {
                        iconURL: o.iconURL,
                        description: o.description,
                        liveReload: s,
                        smartContext: f,
                        hostApproval: p,
                        name: A,
                        nameError: H,
                        nameChanged: ef,
                        sharingMode: eu ? "public" : null == ed ? null : ed ? "link" : "collaborators",
                        sharingOptions: T,
                        canChangeSharing: en && (null != N.shareLinksEnabled || N.loadFailed),
                        isGuildCollaboration: eo,
                        usesPreviewApp: eh,
                        canChangePreviewApp: em,
                        selectedRoleIds: w,
                        showsManageServerDefault: eo && 0 === w.length,
                        supportsVisibility: en,
                        supportsCollaboration: ei,
                        supportsCollaboratorRoles: es,
                        checkingAppInGuild: Y,
                        saving: D,
                        selectionError: W,
                        saveError: Z,
                        experimentalError: K,
                        canSave: ex && "" !== et,
                        handleIconChange: eP,
                        handleNameChange: e_,
                        handleDescriptionChange: eE,
                        handleFlagChange: ew,
                        handleSharingModeChange: eI,
                        handleUsesPreviewAppChange: eN,
                        handleLiveReloadChange: eT,
                        handleRoleSelectionChange: eL,
                        ensureAppInGuild: eB,
                        handleSmartContextChange: eW,
                        handleRequireHostApprovalChange: eq,
                        submit: eJ,
                    };
                })(e, l),
                Y = z || t,
                $ = (0, e_.AJ)(e),
                ee = a.useMemo(
                    () => (w ? [{ id: eW, label: v.intl.string(x.default.Ukbq9W), value: eW, disabled: !0 }, ...i] : i),
                    [i, w],
                ),
                el = a.useCallback(
                    (e) => {
                        let l = e.filter((e) => e !== eW);
                        (w && 0 === l.length) || Z(l);
                    },
                    [Z, w],
                ),
                et = a.useMemo(
                    () =>
                        C.map((e) => {
                            let { value: l, label: t } = e;
                            return { id: l, value: l, label: t };
                        }),
                    [C],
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
                        $ ? (0, n.jsx)(eN.A, { projectId: e }) : null,
                        (0, n.jsx)(eE, {
                            iconURL: u,
                            onIconChange: U,
                            name: m,
                            nameError: j,
                            onNameChange: D,
                            description: o,
                            onDescriptionChange: O,
                            disabled: Y,
                        }),
                        N && !$
                            ? (0, n.jsx)(I.l, {
                                  selectionMode: "single",
                                  label: v.intl.string(x.default.jDBYrs),
                                  options: et,
                                  value: S ?? void 0,
                                  disabled: Y || !k,
                                  onSelectionChange: V,
                                  layout: "horizontal-responsive",
                                  fullWidth: !0,
                                  fitContent: !0,
                              })
                            : null,
                        t ? null : (0, n.jsx)(eI, { projectId: e }),
                        N && T
                            ? (0, n.jsxs)(c.B, {
                                  gap: 12,
                                  children: [
                                      (0, n.jsx)(eu.d, {
                                          label: v.intl.string(x.default.lVvR4E),
                                          description: v.intl.string(x.default.SQZGoV),
                                          checked: A,
                                          disabled: Y,
                                          onChange: (e) => H(eS.Zh.GUILD_COLLABORATION, e),
                                      }),
                                      B && A
                                          ? (0, n.jsxs)(c.B, {
                                                gap: 8,
                                                children: [
                                                    (0, n.jsx)(ef.Z, {
                                                        selectionMode: "multiple",
                                                        label: v.intl.string(x.default["pO3+p5"]),
                                                        placeholder: v.intl.string(x.default.gvL7QS),
                                                        helperText: v.intl.string(x.default.AXPSq7),
                                                        value: w ? [eW] : _,
                                                        options: ee,
                                                        maxOptionsVisible: 6,
                                                        wrapTags: !0,
                                                        disabled: Y || L,
                                                        "aria-invalid": null != R,
                                                        "aria-errormessage": null != R ? s : void 0,
                                                        onSelectionChange: el,
                                                    }),
                                                    _.length > 0
                                                        ? (0, n.jsx)(f.E, {
                                                              variant: "body-xs/normal",
                                                              color: "text-muted",
                                                              children: v.intl.formatToPlainString(x.default.g5I05P, {
                                                                  count: _.length,
                                                                  max: 25,
                                                              }),
                                                          })
                                                        : null,
                                                    null != R
                                                        ? (0, n.jsx)(f.E, {
                                                              id: s,
                                                              variant: "body-xs/normal",
                                                              color: "text-feedback-critical",
                                                              role: "alert",
                                                              children: R,
                                                          })
                                                        : null,
                                                ],
                                            })
                                          : null,
                                  ],
                              })
                            : null,
                        E
                            ? (0, n.jsx)(eu.d, {
                                  label: v.intl.string(x.default.DV2hcV),
                                  description: v.intl.string(x.default.yjWIzb),
                                  checked: P,
                                  disabled: Y,
                                  onChange: W,
                              })
                            : null,
                        d.available
                            ? (0, n.jsx)(eu.d, {
                                  label: v.intl.string(x.default.eEo0ye),
                                  description: d.description,
                                  checked: d.checked,
                                  disabled: Y,
                                  onChange: J,
                              })
                            : null,
                        t ? null : (0, n.jsx)(eL, { projectId: e }),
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
                experimentalFields: (0, n.jsxs)(c.B, {
                    gap: 20,
                    children: [
                        (0, n.jsx)(eu.d, {
                            label: v.intl.string(x.default["4liZ45"]),
                            description: v.intl.string(x.default.I5cl7p),
                            checked: g.checked,
                            disabled: z,
                            onChange: Q,
                        }),
                        (0, n.jsx)(eu.d, {
                            label: v.intl.string(x.default.mpjaVm),
                            description: v.intl.string(x.default["2PxChh"]),
                            checked: p.checked,
                            disabled: z,
                            onChange: K,
                        }),
                        (0, n.jsx)(ep.u, { projectId: e }),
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
                saving: z,
                nameChanged: y,
                submit: X,
            };
        })(l, L?.guild_id ?? t ?? void 0, { readOnly: !M }),
        O = (function (e, l) {
            let [t, n] = a.useState(e),
                [i, s] = a.useState(y),
                [u, o] = a.useState(S),
                [d, c] = a.useState(C),
                [f, g] = a.useState(!1),
                [p, m] = a.useState(!1);
            t !== e && (n(e), s(y), o(S), c(C), g(!1), m(!1));
            let k = (0, r.bG)([b.Ay], () => b.Ay.getProject(e)?.guild_id ?? null, [e]);
            a.useEffect(() => {
                l && null != k && "unattempted" === b.Ay.getGuildProjectsFetchState(k) && (0, h.EY)(k);
            }, [l, k]);
            let A = a.useRef(e);
            a.useEffect(() => {
                A.current = e;
            }, [e]);
            let P = (0, r.yK)(
                [b.Ay],
                () =>
                    [
                        ...new Set(
                            [
                                ...b.Ay.getOwnedProjects(),
                                ...b.Ay.getSharedWithMeProjects(),
                                ...b.Ay.getRailProjects(),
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
                            let l = await (0, j.k_)(e);
                            if (!t) return;
                            (s(l.callers), c({ live: !0 === l.live, hasPreview: !1 !== l.has_preview }));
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
                                let l = await (0, j.n9)(e, P);
                                t && o(l.targets);
                            } catch {}
                        })(),
                        () => {
                            t = !1;
                        }
                    );
                }, [e, l, P]));
            let E = (0, r.bG)([b.Ay], () => b.Ay.getProject(e), [e]),
                _ = (0, r.cf)(
                    [b.Ay],
                    () =>
                        Object.fromEntries(
                            [...i, ...u].map((e) => {
                                let { project_id: l } = e;
                                return [l, b.Ay.getProject(l)];
                            }),
                        ),
                    [i, u],
                ),
                w = a.useMemo(
                    () =>
                        Object.fromEntries(
                            [...i, ...u].map((e) => {
                                let { project_id: l } = e;
                                return [
                                    l,
                                    _[l]?.name ?? v.intl.formatToPlainString(x.default.HHCa93, { projectId: l }),
                                ];
                            }),
                        ),
                    [i, _, u],
                ),
                I = a.useCallback(
                    async (l, t) => {
                        (g(!1), m(!1));
                        try {
                            await (0, j.Ol)(e, l, { build: t });
                        } catch {
                            A.current === e && g(!0);
                            return;
                        }
                        A.current === e &&
                            (m(!0), s((e) => e.map((e) => (e.project_id === l ? { ...e, build: t } : e))));
                    },
                    [e],
                ),
                N = a.useCallback(
                    async (l) => {
                        (g(!1), m(!1));
                        try {
                            await (0, j.pc)(e, l);
                        } catch {
                            A.current === e && g(!0);
                            return;
                        }
                        A.current === e && (m(!0), s((e) => e.filter((e) => e.project_id !== l)));
                    },
                    [e],
                );
            return {
                name: E?.name ?? v.intl.formatToPlainString(x.default.HHCa93, { projectId: e }),
                project: E ?? null,
                live: d.live,
                hasPreview: d.hasPreview,
                callers: i,
                targets: u,
                projects: _,
                names: w,
                failed: f,
                saved: p,
                setBuild: I,
                remove: N,
            };
        })(l, G),
        H = (function (e) {
            let {
                    guildId: l,
                    requested: t,
                    approved: n,
                    unread: i,
                } = (0, r.cf)(
                    [b.Ay],
                    () => {
                        let l = b.Ay.getProject(e),
                            t = b.Ay.getIntegrationStatus(e);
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
                } = (0, r.cf)(
                    [b.Ay, et.A, el.A, en.A],
                    () => {
                        let t = null == l ? null : et.A.getGuild(l),
                            n = b.Ay.getProject(e);
                        return {
                            serverName: t?.name ?? "",
                            canChange: null != t && null != n && en.A.can(ei.xBc.MANAGE_GUILD, t) && (0, ea.k5)(n, t),
                            heldFlags: null == t ? null : en.A.getGuildPermissions(t),
                        };
                    },
                    [l, e],
                );
            a.useEffect(() => {
                i &&
                    (async function () {
                        try {
                            await (0, h.U1)(e);
                        } catch {}
                    })();
            }, [e, i]);
            let d = a.useMemo(() => {
                    if (null == t || null == n) return null;
                    let e = ee.iu(t),
                        l = ee.iu(n),
                        a = ee.kg(e, l).toString();
                    return (0, er.V6)(a).map((t) => {
                        let { permission: n, name: a } = t,
                            r = ee.iu(n);
                        return {
                            permission: n,
                            name: a,
                            allowed: ee.zy(l, r),
                            requested: ee.zy(e, r),
                            held: null != o && ee.zy(o, r),
                        };
                    });
                }, [t, n, o]),
                [c, f] = a.useState(null),
                [g, p] = a.useState(!1),
                m = a.useCallback(
                    async (l, t) => {
                        (f(l), p(!1));
                        try {
                            await (0, h.tp)(e, t ? { allow: l } : { deny: l });
                        } catch {
                            p(!0);
                        } finally {
                            f(null);
                        }
                    },
                    [e],
                );
            return (0, r.bG)([b.Ay], () => null != b.Ay.getProject(e), [e]) && null != l && null != d
                ? { settings: d, serverName: s, canChange: u, changing: c, failed: g, setAllowed: m }
                : null;
        })(l),
        [Z, Q] = a.useState(null);
    return (0, n.jsx)(ed.A, {
        projectId: l,
        scopeKeys: A,
        note: P,
        notifyAgent: E,
        isPreview: _,
        onSaved: w,
        children: (e) => {
            let t = [];
            ((M || G) && t.push("project"),
                e.loaded && (e.valueCount > 0 || 0 === e.secretCount) && t.push("app"),
                e.secretCount > 0 && t.push("secrets"),
                null != H && t.push("permissions"),
                z?.tierSettings != null && t.push("model"),
                (O.callers.length > 0 || O.targets.length > 0) && t.push("linked"),
                M && t.push("experimental"));
            let a = [Z, k].find((e) => null != e && t.includes(e)) ?? t[0],
                r = e.isScoped,
                m = !M && !r && !t.includes("app") && !t.includes("secrets"),
                h = (M && D.saving) || e.saving,
                j = (function (e) {
                    let { appCanSave: l, appInvalid: t, projectCanSave: n } = e;
                    return !t && (l || n);
                })({ appCanSave: e.canSave, appInvalid: e.invalid, projectCanSave: !r && M && D.canSave }),
                y = r ? (0, $.OF)(L?.name) : v.intl.string(x.default.I2XSKe);
            return (0, n.jsx)("form", {
                onSubmit: async function (n) {
                    if ((n.preventDefault(), !j || h)) {
                        e.invalid && t.includes("app") && Q("app");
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
                                null != N &&
                                (function (e, l) {
                                    let t = b.Ay.getProject(e);
                                    if (null == t || !(0, q.qF)(t)) return;
                                    let n = V.A.getPublishStatus(e);
                                    null != n &&
                                        (0, W.l)(n.publishState) &&
                                        (0, i.A)({
                                            title: v.intl.string(x.default["48pvCR"]),
                                            subtitle: v.intl.string(x.default["Xk+JsJ"]),
                                            confirmText: v.intl.string(x.default.guoHDk),
                                            cancelText: v.intl.string(x.default.HSyPrY),
                                            variant: "primary",
                                            onConfirm: () => {
                                                (0, J.K)(e, "name_prompt", l);
                                            },
                                        });
                                })(l, N));
                        return;
                    }
                    "app" !== u.failedTab
                        ? Q(u.failedTab)
                        : "secrets" !== a && Q(t.includes("app") ? "app" : "secrets");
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
                                null == e.progress ? void 0 : v.intl.formatToPlainString(x.default.hoevP8, e.progress),
                        }),
                        (0, n.jsxs)(o.c, {
                            controls:
                                r || t.length < 2
                                    ? void 0
                                    : (0, n.jsx)(d.V, {
                                          selectedItem: a,
                                          type: "top",
                                          onItemSelect: (e) => Q(e),
                                          "aria-label": v.intl.string(x.default["2dtUiI"]),
                                          children: t.map((e) =>
                                              (0, n.jsx)(d.V.Item, { id: e, children: v.intl.string(eJ[e]) }, e),
                                          ),
                                      }),
                            children: [
                                r || "app" === a ? e.fields : null,
                                r || "project" !== a
                                    ? null
                                    : (0, n.jsxs)(c.B, {
                                          gap: 24,
                                          className: eq.f,
                                          children: [D.fields, (0, n.jsx)(Y, { projectId: l, canEdit: G }, l)],
                                      }),
                                r || "linked" !== a
                                    ? null
                                    : (0, n.jsx)(R, {
                                          linkedApps: O,
                                          onOpenSettings: (e) => {
                                              (B(), (0, ec.A)(e, { initialTab: "linked" }));
                                          },
                                      }),
                                r || "experimental" !== a ? null : D.experimentalFields,
                                r || "secrets" !== a ? null : e.secretFields,
                                r || "permissions" !== a || null == H ? null : (0, n.jsx)(eo, { permissions: H }),
                                r || "model" !== a || z?.tierSettings == null
                                    ? null
                                    : (0, n.jsx)(eQ, { projectId: l, modelSettings: z, tierSettings: z.tierSettings }),
                                r || null != a
                                    ? null
                                    : F
                                      ? (0, n.jsx)(f.E, {
                                            variant: "body-sm/normal",
                                            color: "text-muted",
                                            children: v.intl.string(x.default.lJJayk),
                                        })
                                      : (0, n.jsx)("div", { className: eq.L, children: (0, n.jsx)(g.y, {}) }),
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
                                m || (("linked" === a || "permissions" === a) && !j)
                                    ? [{ text: v.intl.string(v.t.cpT0Cq), variant: "secondary", onClick: B }]
                                    : [
                                          {
                                              text: v.intl.string(v.t["ETE/oC"]),
                                              variant: "secondary",
                                              onClick: B,
                                              disabled: h,
                                          },
                                          {
                                              text: v.intl.string(r ? x.default.A7dQd9 : v.t["R3BPH+"]),
                                              variant: "primary",
                                              type: "submit",
                                              loading: h,
                                              disabled: !j,
                                          },
                                      ],
                        }),
                    ],
                }),
            });
        },
    });
}
function eQ(e) {
    let { projectId: l, modelSettings: t, tierSettings: i } = e,
        s = (0, r.bG)([m.Ay], () => "open" === m.Ay.getConnState(l), [l]),
        u = a.useCallback((e) => (0, D.X)(l, e), [l]),
        [o, d] = (0, O.A)(i, u);
    return (0, n.jsx)(H.A, { settings: o, tiers: t.tiers, choices: t.choices, disabled: !s, onChange: d });
}
