(t.d(l, { default: () => eJ }), t(321073));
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
    j = t(260498),
    x = t(360047),
    b = t(258576),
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
                    ? (0, n.jsxs)(c.B, {
                          gap: 8,
                          children: [
                              (0, n.jsx)("h3", {
                                  className: z.Gf,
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
                    children: o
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
        o = a.useRef(null),
        d = v.intl.formatToPlainString(b.default.bzMlmh, { name: t.caller }),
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
        o = null != a && (0, j.jf)(a);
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
    K = t(44255),
    Q = t(303345),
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
                [h, j] = a.useState(null),
                [x, y] = a.useState(0),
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
                            C.current.value === a && (p(v.intl.string(b.default.n25haz)), u(!1));
                        }),
                    () => {
                        n.value++;
                    }
                );
            }, [e, l, t, x]);
            let A = a.useCallback(() => {
                    (u(!0), p(null), y((e) => e + 1));
                }, []),
                k = a.useCallback(async () => {
                    if (!l || !o || S.current) return;
                    S.current = !0;
                    let t = ++C.current.value;
                    (f(!0), p(null), j(null));
                    try {
                        let l = await (0, X.MN)(e);
                        if (C.current.value !== t) return;
                        (i(l), j(v.intl.string(b.default.lwN30C)));
                    } catch (e) {
                        C.current.value === t && p(e instanceof Q.A ? e.message : v.intl.string(b.default.i5Xp1l));
                    } finally {
                        ((S.current = !1), C.current.value === t && f(!1));
                    }
                }, [l, o, e]);
            return { saved: n, loading: s, loaded: o, deleting: c, error: g, status: h, retry: A, remove: k };
        })(l, t),
        u = a.useId();
    return !t || (s.loaded && null == s.saved && null == s.error && null == s.status)
        ? null
        : (0, n.jsxs)(c.B, {
              as: "section",
              gap: 16,
              "aria-labelledby": u,
              children: [
                  (0, n.jsx)(Z.D, { id: u, variant: "heading-sm/semibold", children: v.intl.string(b.default.ptzKKH) }),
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
                                (0, n.jsxs)(c.B, {
                                    gap: 8,
                                    children: [
                                        (0, K.Dt)(s.saved).map((e, l) =>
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
                children: v.intl.formatToPlainString(r ? b.default.SbFbob : b.default["4gdNQL"], { server: t }),
            }),
            0 === l.length
                ? (0, n.jsx)(f.E, {
                      variant: "body-sm/normal",
                      color: "text-muted",
                      children: v.intl.string(b.default["5z/H7v"]),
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
                                                    : v.intl.string(b.default["Y1cUP+"]),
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
                      children: v.intl.string(b.default["e/Ront"]),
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
    ej = t(750943),
    ex = t(22231),
    eb = t(95477),
    ev = t(103557),
    ey = t(946274),
    eS = t(951178),
    eC = t(535466),
    eA = t(154600);
function ek(e) {
    let { iconURL: l, disabled: t, onChange: r, onError: i } = e,
        s = a.useRef(null),
        u = null == l;
    return (0, n.jsxs)("div", {
        className: eA.iA,
        children: [
            (0, n.jsx)("button", {
                type: "button",
                className: eh()(eA.Vs, { [eA.A6]: u }),
                "aria-label": v.intl.string(u ? v.t["MsUY/S"] : v.t["6yrpFR"]),
                disabled: t,
                onClick: () => s.current?.activateUploadDialogue(),
                children: u
                    ? (0, n.jsx)(ej.ImagePlusIcon, { size: "md", color: "currentColor" })
                    : (0, n.jsxs)(n.Fragment, {
                          children: [
                              (0, n.jsx)("img", { className: eA.uP, src: l, alt: "" }),
                              (0, n.jsx)("span", {
                                  className: eA.Jx,
                                  children: (0, n.jsx)(ex.PencilIcon, {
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
                className: eA.Fg,
                multiple: !1,
                filters: [{ name: v.intl.string(v.t["Sp2NF+"]), extensions: eC.En }],
                maxFileSizeBytes: eC.Q0,
                onChange: (e) => {
                    (i(null), r(e));
                },
                onFileSizeError: () => i(v.intl.string(b.default.ZTAAMc)),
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
        { rowRef: j, fieldRef: x } =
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
                        ref: j,
                        className: eA.S7,
                        children: [
                            (0, n.jsx)(ek, { iconURL: r, disabled: p, onChange: i, onError: h }),
                            (0, n.jsx)("div", {
                                ref: x,
                                className: eA.yD,
                                children: (0, n.jsx)(eb.k, {
                                    label: v.intl.string(b.default.GWBCF9),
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
var e_ = t(838117),
    ew = t(821759);
function eN(e) {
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
var eI = t(407431),
    eT = t(256616),
    eB = t(313537);
function eL(e) {
    let { projectId: l } = e,
        t = (0, r.bG)([j.Ay], () => j.Ay.getProject(l), [l]),
        a = (0, eB.fL)(t),
        i = (0, r.bG)([et.A], () => et.A.getGuild(a)?.name, [a]);
    if (null == t || !(0, j.PV)(t) || "guild" !== t.install_scope) return null;
    let s = v.intl.string(b.default.n431L5);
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
                onClick: () => (0, eT.A)({ project: t }),
            }),
        ],
    });
}
t(938796);
var ez = t(772461),
    eR = t(961553),
    eF = t(944142),
    eM = t(788493),
    eG = t(532247),
    eU = t(685033),
    eD = t(621709),
    eO = t(246338),
    eH = t(277085);
let eV = "anyone_with_manage_server";
var eW = t(453430);
let eq = {
    project: b.default.W0eQfN,
    app: b.default.lFaJYF,
    secrets: b.default.vDpCPU,
    permissions: b.default.mfJiDj,
    model: b.default.Rs3qc9,
    linked: b.default.fBEHdq,
    experimental: b.default["0Pe9uw"],
};
function eJ(e) {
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
        L = (0, r.bG)([j.Ay], () => j.Ay.getProject(l), [l]),
        z = (0, r.bG)([U.A], () => U.A.getModelSettings(l), [l]),
        F = (0, r.bG)([m.Ay], () => "open" === m.Ay.getConnState(l), [l]),
        M = null != L && (0, j.PV)(L),
        G = null != L && (0, j.jf)(L),
        D = (function (e, l) {
            let { readOnly: t = !1 } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
                i = (0, eg.A)(l),
                s = a.useId(),
                {
                    iconURL: u,
                    description: o,
                    liveReload: d,
                    hostApproval: g,
                    name: p,
                    nameError: m,
                    nameChanged: x,
                    sharingMode: y,
                    sharingOptions: S,
                    canChangeSharing: C,
                    isGuildCollaboration: A,
                    usesPreviewApp: k,
                    canChangePreviewApp: P,
                    selectedRoleIds: E,
                    showsManageServerDefault: _,
                    supportsVisibility: w,
                    supportsCollaboration: I,
                    supportsCollaboratorRoles: T,
                    checkingAppInGuild: B,
                    saving: L,
                    selectionError: z,
                    saveError: R,
                    experimentalError: F,
                    canSave: M,
                    handleIconChange: G,
                    handleNameChange: U,
                    handleDescriptionChange: D,
                    handleFlagChange: O,
                    handleSharingModeChange: H,
                    handleUsesPreviewAppChange: V,
                    handleLiveReloadChange: W,
                    handleRoleSelectionChange: J,
                    handleRequireHostApprovalChange: Z,
                    submit: K,
                } = (function (e, l) {
                    var t;
                    let n,
                        i = (0, r.bG)([j.Ay], () => j.Ay.getProject(e), [e]),
                        s = (function (e) {
                            let l = (0, r.bG)([eF.A], () => eF.A.getLiveReload(e), [e]),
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
                                        (!!(0, eM.c)(e, t) && (s({ enabled: t, before: l }), n(null), !0)),
                                    [o, t, l, e],
                                );
                            return {
                                available: null != l,
                                checked: t ?? u ?? !1,
                                description: null == l ? "" : (0, eG.oV)(l),
                                changed: o,
                                setChecked: n,
                                save: d,
                            };
                        })(e),
                        u = s.save,
                        o = (0, eR.A)(e),
                        { changes: d, commit: c } = o,
                        f = (0, ez._t)(e),
                        g = f.save,
                        p = i?.collaborator_role_ids ?? [],
                        [m, x] = a.useState(i?.name ?? ""),
                        [y, S] = a.useState(null),
                        [C, A] = a.useState(m),
                        [k, P] = a.useState(i?.flags ?? 0),
                        [E, _] = a.useState(() => [...p]),
                        w = (0, eU.A)(e),
                        N = a.useMemo(() => (0, eD.R)(), []),
                        [I, T] = a.useState(null),
                        B = i?.install_scope === "guild" ? (i.guild_id ?? null) : null,
                        [L, z] = a.useState(B);
                    B !== L && (z(B), P(i?.flags ?? 0), _([...p]), T(null), S(null));
                    let R = i?.uses_preview_app,
                        [F, M] = a.useState(null);
                    null != F && F === R && M(null);
                    let [G, U] = a.useState(!1),
                        [D, O] = a.useState(null),
                        [H, V] = a.useState(null),
                        [W, J] = a.useState(null),
                        [Z, K] = a.useState(null),
                        [Q, X] = a.useState(!1),
                        Y = a.useRef(null),
                        $ = a.useRef(!1),
                        ee = C.trim(),
                        el = null != i && (0, eS.IU)(i),
                        et = null != i && "guild" === i.install_scope,
                        en = et && null != l && (0, eS.RX)(i),
                        { isPublic: ei, isGuildCollaboration: es } = (0, eO.n5)(k),
                        eu = I ?? w.shareLinksEnabled,
                        eo = el && null != I && I !== w.shareLinksEnabled,
                        ed = null != i && ee !== m,
                        ec = el && k !== (y?.flags ?? i?.flags ?? 0),
                        ef =
                            en &&
                            ((t = y?.roleIds ?? p), !((n = new Set(E)).size === t.length && t.every((e) => n.has(e)))),
                        eg = null != R,
                        ep = F ?? R ?? !1,
                        em = eg && null != F,
                        eh = ed || ec || eo || ef || em || o.changed,
                        ej = eh || s.changed || f.changed,
                        { setIcon: ex, setDescription: eb } = o,
                        ev = s.setChecked,
                        ey = f.setChecked,
                        eC = a.useCallback(
                            (e) => {
                                (ex(e), J(null));
                            },
                            [ex],
                        ),
                        eA = a.useCallback(
                            (e) => {
                                (eb(e), J(null));
                            },
                            [eb],
                        ),
                        ek = a.useCallback((e) => {
                            (A(e), O(null), J(null));
                        }, []),
                        eP = a.useCallback((e, l) => {
                            (P((t) => (l ? t | e : t & ~e)), V(null), J(null));
                        }, []),
                        eE = a.useCallback((e) => {
                            (P((l) => ("public" === e ? l | eS.Zh.PUBLIC : l & ~eS.Zh.PUBLIC)),
                                T("public" === e ? null : "link" === e),
                                J(null));
                        }, []),
                        e_ = a.useCallback((e) => {
                            (M(e), J(null));
                        }, []),
                        ew = a.useCallback(
                            (e) => {
                                (ev(e), J(null));
                            },
                            [ev],
                        ),
                        eN = a.useCallback(async () => {
                            if (
                                null == i ||
                                null == l ||
                                null == i.preview_application_id ||
                                Y.current === l ||
                                (0, er.Qq)(j.Ay.getIntegrationStatus(i.id))
                            )
                                return !0;
                            if ($.current) return !1;
                            (($.current = !0), X(!0));
                            try {
                                let e = await (0, ea.cC)(i, l);
                                if (!1 !== e) return (!0 === e && (Y.current = l), !0);
                                await (0, q.vL)(i.id, l);
                                let t = (await (0, ea.cC)(i, l)) === !0;
                                return (t && (Y.current = l), t);
                            } finally {
                                (($.current = !1), X(!1));
                            }
                        }, [l, i]),
                        eI = a.useCallback(
                            async (e) => {
                                if (e.length > 25)
                                    return void V(v.intl.formatToPlainString(b.default["dH7+/Z"], { max: 25 }));
                                let l = () => {
                                    (_(e), V(null), J(null));
                                };
                                if (!e.some((e) => !E.includes(e))) return void l();
                                try {
                                    (await eN()) && l();
                                } catch {}
                            },
                            [eN, E],
                        ),
                        eT = a.useCallback(
                            (e) => {
                                (ey(e), K(null));
                            },
                            [ey],
                        ),
                        eB = a.useCallback(async () => {
                            if (null == i || !ej || G) return null;
                            let t = ed ? (0, eH.p)(ee) : null;
                            if (null != t) return (O(t), "project");
                            let n = { ...d };
                            (ed && (n.name = ee),
                                ec && (n.flags = k),
                                eo && (n.share_links_enabled = I),
                                ef && (n.collaborator_role_ids = [...E].sort()),
                                em && (n.uses_preview_app = ep),
                                null == i.guild_id && null != l && (ef || (ec && es)) && (n.guild_id = l),
                                U(!0),
                                J(null),
                                K(null));
                            try {
                                if (
                                    (eh &&
                                        (await (0, h.CW)(e, n),
                                        x(ee),
                                        S({ flags: k, roleIds: [...E] }),
                                        null != I && w.setShareLinksEnabled(I),
                                        T(null),
                                        c()),
                                    !u())
                                )
                                    return (J(v.intl.string(b.default.XzkNBw)), "project");
                                if (!g()) return (K(v.intl.string(b.default["9JPr8h"])), "experimental");
                                return null;
                            } catch {
                                return (J(v.intl.string(b.default["9JPr8h"])), "project");
                            } finally {
                                U(!1);
                            }
                        }, [c, k, ec, l, ej, d, es, ed, em, ep, i, e, eh, ef, g, u, G, E, w, eo, I, ee]);
                    return {
                        iconURL: o.iconURL,
                        description: o.description,
                        liveReload: s,
                        hostApproval: f,
                        name: C,
                        nameError: D,
                        nameChanged: ed,
                        sharingMode: ei ? "public" : null == eu ? null : eu ? "link" : "collaborators",
                        sharingOptions: N,
                        canChangeSharing: el && (null != w.shareLinksEnabled || w.loadFailed),
                        isGuildCollaboration: es,
                        usesPreviewApp: ep,
                        canChangePreviewApp: eg,
                        selectedRoleIds: E,
                        showsManageServerDefault: es && 0 === E.length,
                        supportsVisibility: el,
                        supportsCollaboration: et,
                        supportsCollaboratorRoles: en,
                        checkingAppInGuild: Q,
                        saving: G,
                        selectionError: H,
                        saveError: W,
                        experimentalError: Z,
                        canSave: ej && "" !== ee,
                        handleIconChange: eC,
                        handleNameChange: ek,
                        handleDescriptionChange: eA,
                        handleFlagChange: eP,
                        handleSharingModeChange: eE,
                        handleUsesPreviewAppChange: e_,
                        handleLiveReloadChange: ew,
                        handleRoleSelectionChange: eI,
                        ensureAppInGuild: eN,
                        handleRequireHostApprovalChange: eT,
                        submit: eB,
                    };
                })(e, l),
                Q = L || t,
                X = (0, e_.AJ)(e),
                Y = a.useMemo(
                    () => (_ ? [{ id: eV, label: v.intl.string(b.default.Ukbq9W), value: eV, disabled: !0 }, ...i] : i),
                    [i, _],
                ),
                $ = a.useCallback(
                    (e) => {
                        let l = e.filter((e) => e !== eV);
                        (_ && 0 === l.length) || J(l);
                    },
                    [J, _],
                ),
                ee = a.useMemo(
                    () =>
                        S.map((e) => {
                            let { value: l, label: t } = e;
                            return { id: l, value: l, label: t };
                        }),
                    [S],
                );
            return {
                fields: (0, n.jsxs)(c.B, {
                    gap: 20,
                    children: [
                        t
                            ? (0, n.jsx)(f.E, {
                                  variant: "body-sm/normal",
                                  color: "text-muted",
                                  children: v.intl.string(b.default.s7VnVF),
                              })
                            : null,
                        X ? (0, n.jsx)(eI.A, { projectId: e }) : null,
                        (0, n.jsx)(eE, {
                            iconURL: u,
                            onIconChange: G,
                            name: p,
                            nameError: m,
                            onNameChange: U,
                            description: o,
                            onDescriptionChange: D,
                            disabled: Q,
                        }),
                        w && !X
                            ? (0, n.jsx)(N.l, {
                                  selectionMode: "single",
                                  label: v.intl.string(b.default.jDBYrs),
                                  options: ee,
                                  value: y ?? void 0,
                                  disabled: Q || !C,
                                  onSelectionChange: H,
                                  layout: "horizontal-responsive",
                                  fullWidth: !0,
                                  fitContent: !0,
                              })
                            : null,
                        t ? null : (0, n.jsx)(eN, { projectId: e }),
                        w && I
                            ? (0, n.jsxs)(c.B, {
                                  gap: 12,
                                  children: [
                                      (0, n.jsx)(eu.d, {
                                          label: v.intl.string(b.default.lVvR4E),
                                          description: v.intl.string(b.default.SQZGoV),
                                          checked: A,
                                          disabled: Q,
                                          onChange: (e) => O(eS.Zh.GUILD_COLLABORATION, e),
                                      }),
                                      T && A
                                          ? (0, n.jsxs)(c.B, {
                                                gap: 8,
                                                children: [
                                                    (0, n.jsx)(ef.Z, {
                                                        selectionMode: "multiple",
                                                        label: v.intl.string(b.default["pO3+p5"]),
                                                        placeholder: v.intl.string(b.default.gvL7QS),
                                                        helperText: v.intl.string(b.default.AXPSq7),
                                                        value: _ ? [eV] : E,
                                                        options: Y,
                                                        maxOptionsVisible: 6,
                                                        wrapTags: !0,
                                                        disabled: Q || B,
                                                        "aria-invalid": null != z,
                                                        "aria-errormessage": null != z ? s : void 0,
                                                        onSelectionChange: $,
                                                    }),
                                                    E.length > 0
                                                        ? (0, n.jsx)(f.E, {
                                                              variant: "body-xs/normal",
                                                              color: "text-muted",
                                                              children: v.intl.formatToPlainString(b.default.g5I05P, {
                                                                  count: E.length,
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
                        P
                            ? (0, n.jsx)(eu.d, {
                                  label: v.intl.string(b.default.DV2hcV),
                                  description: v.intl.string(b.default.yjWIzb),
                                  checked: k,
                                  disabled: Q,
                                  onChange: V,
                              })
                            : null,
                        d.available
                            ? (0, n.jsx)(eu.d, {
                                  label: v.intl.string(b.default.eEo0ye),
                                  description: d.description,
                                  checked: d.checked,
                                  disabled: Q,
                                  onChange: W,
                              })
                            : null,
                        t ? null : (0, n.jsx)(eL, { projectId: e }),
                        null != R
                            ? (0, n.jsx)(f.E, {
                                  variant: "body-xs/normal",
                                  color: "text-feedback-critical",
                                  role: "alert",
                                  children: R,
                              })
                            : null,
                    ],
                }),
                experimentalFields: (0, n.jsxs)(c.B, {
                    gap: 20,
                    children: [
                        (0, n.jsx)(eu.d, {
                            label: v.intl.string(b.default.mpjaVm),
                            description: v.intl.string(b.default["2PxChh"]),
                            checked: g.checked,
                            disabled: L,
                            onChange: Z,
                        }),
                        (0, n.jsx)(ep.u, { projectId: e }),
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
                canSave: M,
                saving: L,
                nameChanged: x,
                submit: K,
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
            let A = (0, r.bG)([j.Ay], () => j.Ay.getProject(e)?.guild_id ?? null, [e]);
            a.useEffect(() => {
                l && null != A && "unattempted" === j.Ay.getGuildProjectsFetchState(A) && (0, h.EY)(A);
            }, [l, A]);
            let k = a.useRef(e);
            a.useEffect(() => {
                k.current = e;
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
                                let l = await (0, x.n9)(e, P);
                                t && o(l.targets);
                            } catch {}
                        })(),
                        () => {
                            t = !1;
                        }
                    );
                }, [e, l, P]));
            let E = (0, r.bG)([j.Ay], () => j.Ay.getProject(e), [e]),
                _ = (0, r.cf)(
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
                w = a.useMemo(
                    () =>
                        Object.fromEntries(
                            [...i, ...u].map((e) => {
                                let { project_id: l } = e;
                                return [
                                    l,
                                    _[l]?.name ?? v.intl.formatToPlainString(b.default.HHCa93, { projectId: l }),
                                ];
                            }),
                        ),
                    [i, _, u],
                ),
                N = a.useCallback(
                    async (l, t) => {
                        (g(!1), m(!1));
                        try {
                            await (0, x.Ol)(e, l, { build: t });
                        } catch {
                            k.current === e && g(!0);
                            return;
                        }
                        k.current === e &&
                            (m(!0), s((e) => e.map((e) => (e.project_id === l ? { ...e, build: t } : e))));
                    },
                    [e],
                ),
                I = a.useCallback(
                    async (l) => {
                        (g(!1), m(!1));
                        try {
                            await (0, x.pc)(e, l);
                        } catch {
                            k.current === e && g(!0);
                            return;
                        }
                        k.current === e && (m(!0), s((e) => e.filter((e) => e.project_id !== l)));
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
                projects: _,
                names: w,
                failed: f,
                saved: p,
                setBuild: N,
                remove: I,
            };
        })(l, G),
        H = (function (e) {
            let {
                    guildId: l,
                    requested: t,
                    approved: n,
                    unread: i,
                } = (0, r.cf)(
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
                } = (0, r.cf)(
                    [j.Ay, et.A, el.A, en.A],
                    () => {
                        let t = null == l ? null : et.A.getGuild(l),
                            n = j.Ay.getProject(e);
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
            return (0, r.bG)([j.Ay], () => null != j.Ay.getProject(e), [e]) && null != l && null != d
                ? { settings: d, serverName: s, canChange: u, changing: c, failed: g, setAllowed: m }
                : null;
        })(l),
        [Z, K] = a.useState(null);
    return (0, n.jsx)(ed.A, {
        projectId: l,
        scopeKeys: k,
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
            let a = [Z, A].find((e) => null != e && t.includes(e)) ?? t[0],
                r = e.isScoped,
                m = !M && !r && !t.includes("app") && !t.includes("secrets"),
                h = (M && D.saving) || e.saving,
                x = (function (e) {
                    let { appCanSave: l, appInvalid: t, projectCanSave: n } = e;
                    return !t && (l || n);
                })({ appCanSave: e.canSave, appInvalid: e.invalid, projectCanSave: !r && M && D.canSave }),
                y = r ? (0, $.OF)(L?.name) : v.intl.string(b.default.I2XSKe);
            return (0, n.jsx)("form", {
                onSubmit: async function (n) {
                    if ((n.preventDefault(), !x || h)) {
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
                                    if (null == t || !(0, q.qF)(t)) return;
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
                        (0, n.jsxs)(o.c, {
                            controls:
                                r || t.length < 2
                                    ? void 0
                                    : (0, n.jsx)(d.V, {
                                          selectedItem: a,
                                          type: "top",
                                          onItemSelect: (e) => K(e),
                                          "aria-label": v.intl.string(b.default["2dtUiI"]),
                                          children: t.map((e) =>
                                              (0, n.jsx)(d.V.Item, { id: e, children: v.intl.string(eq[e]) }, e),
                                          ),
                                      }),
                            children: [
                                r || "app" === a ? e.fields : null,
                                r || "project" !== a
                                    ? null
                                    : (0, n.jsxs)(c.B, {
                                          gap: 24,
                                          className: eW.f,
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
                                    : (0, n.jsx)(eZ, { projectId: l, modelSettings: z, tierSettings: z.tierSettings }),
                                r || null != a
                                    ? null
                                    : F
                                      ? (0, n.jsx)(f.E, {
                                            variant: "body-sm/normal",
                                            color: "text-muted",
                                            children: v.intl.string(b.default.lJJayk),
                                        })
                                      : (0, n.jsx)("div", { className: eW.L, children: (0, n.jsx)(g.y, {}) }),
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
                                m || (("linked" === a || "permissions" === a) && !x)
                                    ? [{ text: v.intl.string(v.t.cpT0Cq), variant: "secondary", onClick: B }]
                                    : [
                                          {
                                              text: v.intl.string(v.t["ETE/oC"]),
                                              variant: "secondary",
                                              onClick: B,
                                              disabled: h,
                                          },
                                          {
                                              text: v.intl.string(r ? b.default.A7dQd9 : v.t["R3BPH+"]),
                                              variant: "primary",
                                              type: "submit",
                                              loading: h,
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
function eZ(e) {
    let { projectId: l, modelSettings: t, tierSettings: i } = e,
        s = (0, r.bG)([m.Ay], () => "open" === m.Ay.getConnState(l), [l]),
        u = a.useCallback((e) => (0, D.X)(l, e), [l]),
        [o, d] = (0, O.A)(i, u);
    return (0, n.jsx)(H.A, { settings: o, tiers: t.tiers, choices: t.choices, disabled: !s, onChange: d });
}
