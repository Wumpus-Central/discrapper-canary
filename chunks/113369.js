(t.d(l, { default: () => eS }), t(321073));
var n = t(477900),
    a = t(582128),
    i = t(855986),
    r = t(314116),
    s = t(234103),
    o = t(20742),
    d = t(430993),
    c = t(761508),
    u = t(331322),
    p = t(834730),
    f = t(289873),
    m = t(696208),
    g = t(540665),
    j = t(233470),
    h = t(260498),
    x = t(360047),
    v = t(258576),
    b = t(792996);
let y = [],
    A = [],
    S = { live: !1, hasPreview: !0 };
var P = t(265872),
    C = t(165862),
    E = t(477782),
    k = t(866665),
    N = t(408278),
    w = t(365199),
    _ = t(691885),
    T = t(43990),
    I = t(762026),
    F = t(700915),
    z = t(985965),
    B = t(843313);
function R(e) {
    let { linkedApps: l, onOpenSettings: t } = e,
        { callers: a, targets: i, projects: s, names: o, failed: d, saved: c, setBuild: f, remove: m } = l;
    return (0, n.jsx)("div", {
        className: B.Mf,
        children: (0, n.jsxs)(u.B, {
            gap: 24,
            children: [
                a.length > 0
                    ? (0, n.jsxs)(u.B, {
                          gap: 8,
                          children: [
                              (0, n.jsx)("h3", {
                                  className: B.Gf,
                                  children: (0, n.jsx)(p.E, {
                                      variant: "body-xs/semibold",
                                      color: "text-muted",
                                      tag: "span",
                                      children: b.intl.formatToPlainString(v.default.uLPdNT, { name: l.name }),
                                  }),
                              }),
                              a.map((e) =>
                                  (0, n.jsx)(
                                      M,
                                      {
                                          caller: e,
                                          sides: (0, I.cL)(l, e),
                                          project: s[e.project_id],
                                          targetProject: l.project,
                                          onBuildChange: (l) => f(e.project_id, l),
                                          onRemove: () => {
                                              var l, t;
                                              return (
                                                  (l = e.project_id),
                                                  (t = o[e.project_id]),
                                                  void (0, r.A)({
                                                      title: b.intl.formatToPlainString(v.default.zSfIvv, { name: t }),
                                                      subtitle: b.intl.formatToPlainString(v.default["7TX+mR"], {
                                                          name: t,
                                                      }),
                                                      confirmText: b.intl.string(v.default.vDZEGQ),
                                                      variant: "critical",
                                                      onConfirm: () => m(l),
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
                    ? (0, n.jsxs)(u.B, {
                          gap: 8,
                          children: [
                              (0, n.jsx)("h3", {
                                  className: B.Gf,
                                  children: (0, n.jsx)(p.E, {
                                      variant: "body-xs/semibold",
                                      color: "text-muted",
                                      tag: "span",
                                      children: b.intl.formatToPlainString(v.default.L3Bf1s, { name: l.name }),
                                  }),
                              }),
                              i.map((e) =>
                                  (0, n.jsx)(
                                      H,
                                      {
                                          target: e,
                                          sides: (0, I.cs)(l, e),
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
                    children: d
                        ? (0, n.jsx)(p.E, {
                              variant: "body-sm/normal",
                              color: "text-feedback-critical",
                              children: b.intl.string(v.default.dIEOrl),
                          })
                        : c
                          ? (0, n.jsx)(p.E, {
                                variant: "body-sm/normal",
                                color: "text-muted",
                                children: b.intl.string(v.default["/d6saK"]),
                            })
                          : null,
                }),
            ],
        }),
    });
}
function M(e) {
    let { caller: l, sides: t, project: i, targetProject: r, onBuildChange: s, onRemove: o } = e,
        d = a.useRef(null),
        c = b.intl.formatToPlainString(v.default.bzMlmh, { name: t.caller }),
        u = (0, I.Sj)(t, l.build),
        f = (0, I.xP)(l.purpose);
    return (0, n.jsxs)("div", {
        className: B.nf,
        children: [
            (0, n.jsxs)("div", {
                className: B.nM,
                children: [
                    (0, n.jsx)("div", {
                        className: B.UU,
                        children: (0, n.jsx)(F.A, {
                            caller: t.caller,
                            target: t.target,
                            callerProject: i,
                            targetProject: r,
                            flow: l.flow ?? null,
                        }),
                    }),
                    (0, n.jsx)(P.Y, {
                        targetElementRef: d,
                        position: "bottom",
                        align: "right",
                        animation: P.Y.Animation.NONE,
                        renderPopout: (e) => {
                            let { closePopout: t } = e;
                            return (0, n.jsx)(C.W, {
                                "data-menu-migrated": !0,
                                navId: `conjure-linked-app-${l.project_id}`,
                                "aria-label": c,
                                onClose: t,
                                onSelect: t,
                                children: (0, n.jsx)(E.rX, {
                                    children: (0, n.jsx)(E.Dr, {
                                        id: "remove",
                                        color: "danger",
                                        label: b.intl.string(v.default.bN1S9T),
                                        action: o,
                                    }),
                                }),
                            });
                        },
                        children: (e, l) => {
                            let { onClick: t } = e,
                                { isShown: a } = l;
                            return (0, n.jsx)("div", {
                                ref: d,
                                className: B.hZ,
                                children: (0, n.jsx)(k.m, {
                                    text: c,
                                    children: (0, n.jsx)(N.K, {
                                        icon: w.MoreHorizontalIcon,
                                        size: "sm",
                                        variant: "icon-only",
                                        "aria-label": c,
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
                className: B.zH,
                children: [
                    null != f ? (0, n.jsx)(z.A, { purpose: f }) : null,
                    null != u
                        ? (0, n.jsxs)("div", {
                              className: B.W0,
                              children: [
                                  null != u.preview ? (0, n.jsx)(G, { setting: u.preview, onBuildChange: s }) : null,
                                  (0, n.jsx)(G, { setting: u.live, onBuildChange: s }),
                              ],
                          })
                        : null,
                    u?.note != null
                        ? (0, n.jsx)(p.E, { variant: "body-sm/normal", color: "text-muted", children: u.note })
                        : null,
                ],
            }),
        ],
    });
}
function G(e) {
    let { setting: l, onBuildChange: t } = e;
    return (0, n.jsxs)(n.Fragment, {
        children: [
            (0, n.jsx)(p.E, { variant: "body-sm/normal", color: "text-default", className: B.px, children: l.label }),
            (0, n.jsx)("div", {
                className: B.Lt,
                children: (0, n.jsx)(_.l, {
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
function H(e) {
    let { target: l, sides: t, project: a, callerProject: i, onOpen: r } = e,
        s = (0, I.xP)(l.purpose),
        o = (0, I.ft)(t, l.build),
        d = null != a && (0, h.jf)(a);
    return (0, n.jsxs)("div", {
        className: B.nf,
        children: [
            (0, n.jsxs)("div", {
                className: B.nM,
                children: [
                    (0, n.jsx)("div", {
                        className: B.UU,
                        children: (0, n.jsx)(F.A, {
                            caller: t.caller,
                            target: t.target,
                            callerProject: i,
                            targetProject: a,
                            flow: l.flow ?? null,
                        }),
                    }),
                    d
                        ? (0, n.jsx)(T.$, {
                              size: "sm",
                              variant: "secondary",
                              text: b.intl.formatToPlainString(v.default.DfBXSF, { target: t.target }),
                              onClick: r,
                          })
                        : null,
                ],
            }),
            (0, n.jsxs)("div", {
                className: B.zH,
                children: [
                    null != s ? (0, n.jsx)(z.A, { purpose: s }) : null,
                    null != o
                        ? (0, n.jsx)(p.E, { variant: "body-sm/normal", color: "text-subtle", children: o })
                        : null,
                ],
            }),
        ],
    });
}
var U = t(722701),
    D = t(811587),
    L = t(738604),
    O = t(585412),
    J = t(44252),
    W = t(136722),
    q = t(260509),
    V = t(317525),
    Y = t(71393),
    K = t(576705),
    Q = t(426035),
    X = t(814662),
    Z = t(652215),
    $ = t(404778),
    ee = t(143129);
function el(e) {
    let {
        permissions: { settings: l, serverName: t, canChange: i, changing: r, failed: s, setAllowed: o },
    } = e;
    return (0, n.jsxs)(u.B, {
        gap: 16,
        children: [
            (0, n.jsx)(p.E, {
                variant: "body-sm/normal",
                color: "text-subtle",
                children: b.intl.formatToPlainString(i ? v.default.SbFbob : v.default["4gdNQL"], { server: t }),
            }),
            0 === l.length
                ? (0, n.jsx)(p.E, {
                      variant: "body-sm/normal",
                      color: "text-muted",
                      children: b.intl.string(v.default["5z/H7v"]),
                  })
                : (0, n.jsx)(u.B, {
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
                                                  ? b.intl.string(b.t.nOtPMM)
                                                  : !e.allowed && e.everyoneHas
                                                    ? b.intl.string(v.default["qJ/3eC"])
                                                    : e.requested
                                                      ? void 0
                                                      : b.intl.string(v.default["Y1cUP+"]),
                                          checked: e.allowed,
                                          disabled: !i || !e.held || null != r,
                                          onChange: (l) => o(e.permission, l),
                                      }),
                                  ],
                              },
                              e.permission,
                          ),
                      ),
                  }),
            s
                ? (0, n.jsx)(p.E, {
                      variant: "body-sm/normal",
                      color: "text-feedback-critical",
                      role: "alert",
                      children: b.intl.string(v.default["e/Ront"]),
                  })
                : null,
        ],
    });
}
var et = t(290713),
    en = t(616334),
    ea = t(503698),
    ei = t.n(ea),
    er = t(750943),
    es = t(22231),
    eo = t(95477),
    ed = t(103557),
    ec = t(946274);
t(951178);
var eu = t(535466),
    ep = t(154600);
function ef(e) {
    let { iconURL: l, disabled: t, onChange: i, onError: r } = e,
        s = a.useRef(null),
        o = null == l;
    return (0, n.jsxs)("div", {
        className: ep.iA,
        children: [
            (0, n.jsx)("button", {
                type: "button",
                className: ei()(ep.Vs, { [ep.A6]: o }),
                "aria-label": b.intl.string(o ? b.t["MsUY/S"] : b.t["6yrpFR"]),
                disabled: t,
                onClick: () => s.current?.activateUploadDialogue(),
                children: o
                    ? (0, n.jsx)(er.ImagePlusIcon, { size: "md", color: "currentColor" })
                    : (0, n.jsxs)(n.Fragment, {
                          children: [
                              (0, n.jsx)("img", { className: ep.uP, src: l, alt: "" }),
                              (0, n.jsx)("span", {
                                  className: ep.Jx,
                                  children: (0, n.jsx)(es.PencilIcon, {
                                      size: "custom",
                                      width: 20,
                                      height: 20,
                                      color: "currentColor",
                                  }),
                              }),
                          ],
                      }),
            }),
            (0, n.jsx)(ec.Ay, {
                ref: s,
                className: ep.Fg,
                multiple: !1,
                filters: [{ name: b.intl.string(b.t["Sp2NF+"]), extensions: eu.En }],
                maxFileSizeBytes: eu.Q0,
                onChange: (e) => {
                    (r(null), i(e));
                },
                onFileSizeError: () => r(b.intl.string(v.default.ZTAAMc)),
                "aria-hidden": !0,
            }),
        ],
    });
}
function em(e, l, t) {
    e.style.setProperty(
        "--custom-app-icon-size",
        `${(function (e, l) {
            let t = l.offsetHeight;
            for (let n = l; null != n && n !== e; n = n.offsetParent) t += n.offsetTop;
            return t;
        })(l, t)}px`,
    );
}
function eg(e) {
    let l,
        t,
        {
            iconURL: i,
            onIconChange: r,
            name: s,
            nameError: o,
            onNameChange: d,
            description: c,
            onDescriptionChange: f,
            disabled: m = !1,
        } = e,
        [g, j] = a.useState(null),
        { rowRef: h, fieldRef: x } =
            ((l = a.useRef(null)),
            (t = a.useRef(null)),
            a.useLayoutEffect(() => {
                let e = l.current,
                    n = t.current,
                    a = n?.querySelector("input")?.parentElement;
                if (null == e || null == n || null == a) return;
                em(e, n, a);
                let i = new ResizeObserver(() => em(e, n, a));
                return (i.observe(n), i.observe(a), () => i.disconnect());
            }, []),
            { rowRef: l, fieldRef: t });
    return (0, n.jsxs)(n.Fragment, {
        children: [
            (0, n.jsxs)(u.B, {
                gap: 8,
                children: [
                    (0, n.jsxs)("div", {
                        ref: h,
                        className: ep.S7,
                        children: [
                            (0, n.jsx)(ef, { iconURL: i, disabled: m, onChange: r, onError: j }),
                            (0, n.jsx)("div", {
                                ref: x,
                                className: ep.yD,
                                children: (0, n.jsx)(eo.k, {
                                    label: b.intl.string(v.default.GWBCF9),
                                    value: s,
                                    onChange: d,
                                    error: o,
                                    maxLength: 128,
                                    disabled: m,
                                    fullWidth: !0,
                                }),
                            }),
                        ],
                    }),
                    null != g
                        ? (0, n.jsx)(p.E, {
                              variant: "body-xs/normal",
                              color: "text-feedback-critical",
                              "aria-live": "polite",
                              children: g,
                          })
                        : null,
                ],
            }),
            (0, n.jsx)(ed.f, {
                label: b.intl.string(v.default.ynaGa1),
                placeholder: b.intl.string(v.default["I+3UTL"]),
                value: c,
                onChange: f,
                maxLength: 400,
                disabled: m,
            }),
        ],
    });
}
var ej = t(838117),
    eh = t(821759);
function ex(e) {
    let { projectId: l, disabled: t = !1 } = e,
        i = (0, ej.GB)(l),
        [r, s] = a.useState(!1),
        o = a.useCallback((e) => s(!(0, eh.t)(l, e)), [l]);
    return null == i
        ? null
        : (0, n.jsxs)(u.B, {
              gap: 8,
              children: [
                  (0, n.jsx)(ee.d, {
                      label: b.intl.string(v.default["Nf+zrD"]),
                      description: b.intl.string(v.default.heoCNf),
                      checked: i.enabled,
                      disabled: t || i.pending,
                      onChange: o,
                  }),
                  r || null != i.error
                      ? (0, n.jsx)(p.E, {
                            variant: "body-sm/normal",
                            color: "text-feedback-critical",
                            role: "alert",
                            children: b.intl.string(v.default["UU+oef"]),
                        })
                      : null,
              ],
          });
}
var ev = t(407431),
    eb = t(87594),
    ey = t(453430);
let eA = {
    project: v.default.W0eQfN,
    app: v.default.lFaJYF,
    secrets: v.default.vDpCPU,
    permissions: v.default.mfJiDj,
    linked: v.default.fBEHdq,
};
function eS(e) {
    let {
            projectId: l,
            guildId: t,
            initialTab: P,
            scopeKeys: C,
            note: E,
            notifyAgent: k,
            isPreview: N,
            onSaved: w,
            publishOptions: T,
            transitionState: I,
            onClose: F,
        } = e,
        z = (0, i.bG)([h.Ay], () => h.Ay.getProject(l), [l]),
        B = (0, i.bG)([g.Ay], () => "open" === g.Ay.getConnState(l), [l]),
        M = null != z && (0, h.PV)(z),
        G = null != z && (0, h.jf)(z),
        H = (function (e, l) {
            let { readOnly: t = !1 } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
                {
                    iconURL: i,
                    description: r,
                    liveReload: s,
                    name: o,
                    nameError: d,
                    nameChanged: c,
                    sharingMode: f,
                    sharingOptions: m,
                    canChangeSharing: g,
                    supportsVisibility: j,
                    saving: h,
                    saveError: x,
                    canSave: y,
                    handleIconChange: A,
                    handleNameChange: S,
                    handleDescriptionChange: P,
                    handleSharingModeChange: C,
                    handleLiveReloadChange: E,
                    submit: k,
                } = (0, eb.A)(e, l, "without_collaboration"),
                N = h || t,
                w = (0, ej.AJ)(e),
                T = a.useMemo(
                    () =>
                        m.map((e) => {
                            let { value: l, label: t } = e;
                            return { id: l, value: l, label: t };
                        }),
                    [m],
                );
            return {
                fields: (0, n.jsxs)(u.B, {
                    gap: 20,
                    children: [
                        t
                            ? (0, n.jsx)(p.E, {
                                  variant: "body-sm/normal",
                                  color: "text-muted",
                                  children: b.intl.string(v.default.s7VnVF),
                              })
                            : null,
                        w ? (0, n.jsx)(ev.A, { projectId: e }) : null,
                        (0, n.jsx)(eg, {
                            iconURL: i,
                            onIconChange: A,
                            name: o,
                            nameError: d,
                            onNameChange: S,
                            description: r,
                            onDescriptionChange: P,
                            disabled: N,
                        }),
                        j && !w
                            ? (0, n.jsx)(_.l, {
                                  selectionMode: "single",
                                  label: b.intl.string(v.default.jDBYrs),
                                  options: T,
                                  value: f ?? void 0,
                                  disabled: N || !g,
                                  onSelectionChange: C,
                                  layout: "horizontal-responsive",
                                  fullWidth: !0,
                                  fitContent: !0,
                              })
                            : null,
                        (0, n.jsx)(ex, { projectId: e, disabled: t }),
                        s.available
                            ? (0, n.jsx)(ee.d, {
                                  label: b.intl.string(v.default.eEo0ye),
                                  description: s.description,
                                  checked: s.checked,
                                  disabled: N,
                                  onChange: E,
                              })
                            : null,
                        null != x
                            ? (0, n.jsx)(p.E, {
                                  variant: "body-xs/normal",
                                  color: "text-feedback-critical",
                                  role: "alert",
                                  children: x,
                              })
                            : null,
                    ],
                }),
                canSave: y,
                saving: h,
                nameChanged: c,
                submit: k,
            };
        })(l, z?.guild_id ?? t ?? void 0, { readOnly: !M }),
        $ = (function (e, l) {
            let [t, n] = a.useState(e),
                [r, s] = a.useState(y),
                [o, d] = a.useState(A),
                [c, u] = a.useState(S),
                [p, f] = a.useState(!1),
                [m, g] = a.useState(!1);
            t !== e && (n(e), s(y), d(A), u(S), f(!1), g(!1));
            let P = (0, i.bG)([h.Ay], () => h.Ay.getProject(e)?.guild_id ?? null, [e]);
            a.useEffect(() => {
                l && null != P && "unattempted" === h.Ay.getGuildProjectsFetchState(P) && (0, j.EY)(P);
            }, [l, P]);
            let C = a.useRef(e);
            a.useEffect(() => {
                C.current = e;
            }, [e]);
            let E = (0, i.yK)(
                [h.Ay],
                () =>
                    [
                        ...new Set(
                            [
                                ...h.Ay.getOwnedProjects(),
                                ...h.Ay.getSharedWithMeProjects(),
                                ...h.Ay.getRailProjects(),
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
                            (s(l.callers), u({ live: !0 === l.live, hasPreview: l.has_preview }));
                        } catch {}
                    })(),
                    () => {
                        t = !1;
                    }
                );
            }, [e, l]),
                a.useEffect(() => {
                    if (!l || 0 === E.length) return;
                    let t = !0;
                    return (
                        !(async function () {
                            try {
                                let l = await (0, x.n9)(e, E);
                                t && d(l.targets);
                            } catch {}
                        })(),
                        () => {
                            t = !1;
                        }
                    );
                }, [e, l, E]));
            let k = (0, i.bG)([h.Ay], () => h.Ay.getProject(e), [e]),
                N = (0, i.cf)(
                    [h.Ay],
                    () =>
                        Object.fromEntries(
                            [...r, ...o].map((e) => {
                                let { project_id: l } = e;
                                return [l, h.Ay.getProject(l)];
                            }),
                        ),
                    [r, o],
                ),
                w = a.useMemo(
                    () =>
                        Object.fromEntries(
                            [...r, ...o].map((e) => {
                                let { project_id: l } = e;
                                return [
                                    l,
                                    N[l]?.name ?? b.intl.formatToPlainString(v.default.HHCa93, { projectId: l }),
                                ];
                            }),
                        ),
                    [r, N, o],
                ),
                _ = a.useCallback(
                    async (l, t) => {
                        (f(!1), g(!1));
                        try {
                            await (0, x.Ol)(e, l, { build: t });
                        } catch {
                            C.current === e && f(!0);
                            return;
                        }
                        C.current === e &&
                            (g(!0), s((e) => e.map((e) => (e.project_id === l ? { ...e, build: t } : e))));
                    },
                    [e],
                ),
                T = a.useCallback(
                    async (l) => {
                        (f(!1), g(!1));
                        try {
                            await (0, x.pc)(e, l);
                        } catch {
                            C.current === e && f(!0);
                            return;
                        }
                        C.current === e && (g(!0), s((e) => e.filter((e) => e.project_id !== l)));
                    },
                    [e],
                );
            return {
                name: k?.name ?? b.intl.formatToPlainString(v.default.HHCa93, { projectId: e }),
                project: k ?? null,
                live: c.live,
                hasPreview: c.hasPreview,
                callers: r,
                targets: o,
                projects: N,
                names: w,
                failed: p,
                saved: m,
                setBuild: _,
                remove: T,
            };
        })(l, G),
        ea = (function (e) {
            let {
                    guildId: l,
                    requested: t,
                    approved: n,
                    unread: r,
                } = (0, i.cf)(
                    [h.Ay],
                    () => {
                        let l = h.Ay.getProject(e),
                            t = h.Ay.getIntegrationStatus(e);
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
                    canChange: o,
                    heldFlags: d,
                    everyoneFlags: c,
                } = (0, i.cf)(
                    [h.Ay, Y.A, V.A, K.A],
                    () => {
                        let t = null == l ? null : Y.A.getGuild(l),
                            n = h.Ay.getProject(e);
                        return {
                            serverName: t?.name ?? "",
                            canChange: null != t && null != n && K.A.can(Z.xBc.MANAGE_GUILD, t) && (0, Q.k5)(n, t),
                            heldFlags: null == t ? null : K.A.getGuildPermissions(t),
                            everyoneFlags: null == t ? null : (V.A.getRole(t.id, (0, q.af)(t))?.permissions ?? null),
                        };
                    },
                    [l, e],
                );
            a.useEffect(() => {
                r &&
                    (async function () {
                        try {
                            await (0, j.U1)(e);
                        } catch {}
                    })();
            }, [e, r]);
            let u = a.useMemo(() => {
                    if (null == t || null == n) return null;
                    let e = W.iu(t),
                        l = W.iu(n),
                        a = W.kg(e, l).toString();
                    return (0, X.V6)(a).map((t) => {
                        let { permission: n, name: a } = t,
                            i = W.iu(n);
                        return {
                            permission: n,
                            name: a,
                            allowed: W.zy(l, i),
                            requested: W.zy(e, i),
                            held: null != d && W.zy(d, i),
                            everyoneHas: null != c && (W.zy(c, i) || W.zy(c, Z.xBc.ADMINISTRATOR)),
                        };
                    });
                }, [t, n, d, c]),
                [p, f] = a.useState(null),
                [m, g] = a.useState(!1),
                x = a.useCallback(
                    async (l, t) => {
                        (f(l), g(!1));
                        try {
                            await (0, j.tp)(e, t ? { allow: l } : { deny: l });
                        } catch {
                            g(!0);
                        } finally {
                            f(null);
                        }
                    },
                    [e],
                );
            return (0, i.bG)([h.Ay], () => null != h.Ay.getProject(e), [e]) && null != l && null != u
                ? { settings: u, serverName: s, canChange: o, changing: p, failed: m, setAllowed: x }
                : null;
        })(l),
        [ei, er] = a.useState(null);
    return (0, n.jsx)(et.A, {
        projectId: l,
        scopeKeys: C,
        note: E,
        notifyAgent: k,
        isPreview: N,
        onSaved: w,
        children: (e) => {
            let t = [];
            (null != z && t.push("project"),
                e.loaded && (e.valueCount > 0 || 0 === e.secretCount) && t.push("app"),
                e.secretCount > 0 && t.push("secrets"),
                null != ea && t.push("permissions"),
                ($.callers.length > 0 || $.targets.length > 0) && t.push("linked"));
            let a = [ei, P].find((e) => null != e && t.includes(e)) ?? t[0],
                i = e.isScoped,
                g = !M && !i && !t.includes("app") && !t.includes("secrets"),
                j = (M && H.saving) || e.saving,
                x = (function (e) {
                    let { appCanSave: l, appInvalid: t, projectCanSave: n } = e;
                    return !t && (l || n);
                })({ appCanSave: e.canSave, appInvalid: e.invalid, projectCanSave: !i && M && H.canSave }),
                y = i ? (0, J.OF)(z?.name) : b.intl.string(v.default.I2XSKe);
            return (0, n.jsx)("form", {
                onSubmit: async function (n) {
                    if ((n.preventDefault(), !x || j)) {
                        e.invalid && t.includes("app") && er("app");
                        return;
                    }
                    let s = !i && M && H.nameChanged,
                        o = await (async function (e) {
                            let { appInvalid: l, submitApp: t, submitProject: n } = e;
                            if (l) return { saved: !1, failedTab: "app" };
                            let [a, i] = await Promise.all([n?.() ?? null, t()]);
                            return null == a && i ? { saved: !0 } : { saved: !1, failedTab: a ?? "app" };
                        })({ appInvalid: e.invalid, submitApp: e.submit, submitProject: i || !M ? null : H.submit });
                    if (o.saved) {
                        (await F(),
                            s &&
                                null != T &&
                                (function (e, l) {
                                    let t = h.Ay.getProject(e);
                                    if (null == t || !(0, L.qF)(t)) return;
                                    let n = U.A.getPublishStatus(e);
                                    null != n &&
                                        (0, D.l)(n.publishState) &&
                                        (0, r.A)({
                                            title: b.intl.string(v.default["48pvCR"]),
                                            subtitle: b.intl.string(v.default["Xk+JsJ"]),
                                            confirmText: b.intl.string(v.default.guoHDk),
                                            cancelText: b.intl.string(v.default.HSyPrY),
                                            variant: "primary",
                                            onConfirm: () => {
                                                (0, O.K)(e, "name_prompt", l);
                                            },
                                        });
                                })(l, T));
                        return;
                    }
                    "app" !== o.failedTab
                        ? er("project")
                        : "secrets" !== a && er(t.includes("app") ? "app" : "secrets");
                },
                noValidate: i,
                children: (0, n.jsxs)(s.d, {
                    transitionState: I,
                    onClose: F,
                    "aria-label": y,
                    size: "lg",
                    children: [
                        (0, n.jsx)(o.rQ, {
                            title: y,
                            subtitle:
                                null == e.progress ? void 0 : b.intl.formatToPlainString(v.default.hoevP8, e.progress),
                        }),
                        (0, n.jsxs)(d.c, {
                            controls:
                                i || t.length < 2
                                    ? void 0
                                    : (0, n.jsx)(c.V, {
                                          selectedItem: a,
                                          type: "top",
                                          onItemSelect: (e) => er(e),
                                          "aria-label": b.intl.string(v.default["2dtUiI"]),
                                          children: t.map((e) =>
                                              (0, n.jsx)(c.V.Item, { id: e, children: b.intl.string(eA[e]) }, e),
                                          ),
                                      }),
                            children: [
                                i || "app" === a ? e.fields : null,
                                i || "project" !== a
                                    ? null
                                    : (0, n.jsx)(u.B, { gap: 24, className: ey.f, children: H.fields }),
                                i || "linked" !== a
                                    ? null
                                    : (0, n.jsx)(R, {
                                          linkedApps: $,
                                          onOpenSettings: (e) => {
                                              (F(), (0, en.A)(e, { initialTab: "linked" }));
                                          },
                                      }),
                                i || "secrets" !== a ? null : e.secretFields,
                                i || "permissions" !== a || null == ea ? null : (0, n.jsx)(el, { permissions: ea }),
                                i || null != a
                                    ? null
                                    : B
                                      ? (0, n.jsx)(p.E, {
                                            variant: "body-sm/normal",
                                            color: "text-muted",
                                            children: b.intl.string(v.default.lJJayk),
                                        })
                                      : (0, n.jsx)("div", { className: ey.L, children: (0, n.jsx)(f.y, {}) }),
                            ],
                        }),
                        (0, n.jsx)(m.H, {
                            actionsFullWidth: !i,
                            leading: i
                                ? (0, n.jsx)(p.E, {
                                      variant: "body-sm/normal",
                                      color: e.statusIsError ? "text-feedback-critical" : "text-muted",
                                      role: "status",
                                      lineClamp: 2,
                                      children: e.status,
                                  })
                                : void 0,
                            actions:
                                g || (("linked" === a || "permissions" === a) && !x)
                                    ? [{ text: b.intl.string(b.t.cpT0Cq), variant: "secondary", onClick: F }]
                                    : [
                                          {
                                              text: b.intl.string(b.t["ETE/oC"]),
                                              variant: "secondary",
                                              onClick: F,
                                              disabled: j,
                                          },
                                          {
                                              text: b.intl.string(i ? v.default.A7dQd9 : b.t["R3BPH+"]),
                                              variant: "primary",
                                              type: "submit",
                                              loading: j,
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
