(t.d(l, { default: () => ev }), t(321073));
var n = t(477900),
    a = t(582128),
    r = t(855986),
    i = t(234103),
    s = t(20742),
    o = t(430993),
    d = t(761508),
    c = t(331322),
    u = t(834730),
    p = t(289873),
    f = t(696208),
    m = t(540665),
    j = t(233470),
    g = t(260498),
    h = t(360047),
    x = t(258576),
    v = t(792996);
let b = [],
    y = [],
    A = { live: !1, hasPreview: !0 };
var S = t(314116),
    P = t(265872),
    C = t(165862),
    E = t(477782),
    N = t(866665),
    k = t(408278),
    w = t(365199),
    _ = t(691885),
    I = t(43990),
    T = t(762026),
    z = t(700915),
    B = t(985965),
    F = t(843313);
function R(e) {
    let { linkedApps: l, onOpenSettings: t } = e,
        { callers: a, targets: r, projects: i, names: s, failed: o, saved: d, setBuild: p, remove: f } = l;
    return (0, n.jsx)("div", {
        className: F.Mf,
        children: (0, n.jsxs)(c.B, {
            gap: 24,
            children: [
                a.length > 0
                    ? (0, n.jsxs)(c.B, {
                          gap: 8,
                          children: [
                              (0, n.jsx)("h3", {
                                  className: F.Gf,
                                  children: (0, n.jsx)(u.E, {
                                      variant: "body-xs/semibold",
                                      color: "text-muted",
                                      tag: "span",
                                      children: v.intl.formatToPlainString(x.default.uLPdNT, { name: l.name }),
                                  }),
                              }),
                              a.map((e) =>
                                  (0, n.jsx)(
                                      M,
                                      {
                                          caller: e,
                                          sides: (0, T.cL)(l, e),
                                          project: i[e.project_id],
                                          targetProject: l.project,
                                          onBuildChange: (l) => p(e.project_id, l),
                                          onRemove: () => {
                                              var l, t;
                                              return (
                                                  (l = e.project_id),
                                                  (t = s[e.project_id]),
                                                  void (0, S.A)({
                                                      title: v.intl.formatToPlainString(x.default.zSfIvv, { name: t }),
                                                      subtitle: v.intl.formatToPlainString(x.default["7TX+mR"], {
                                                          name: t,
                                                      }),
                                                      confirmText: v.intl.string(x.default.vDZEGQ),
                                                      variant: "critical",
                                                      onConfirm: () => f(l),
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
                                  className: F.Gf,
                                  children: (0, n.jsx)(u.E, {
                                      variant: "body-xs/semibold",
                                      color: "text-muted",
                                      tag: "span",
                                      children: v.intl.formatToPlainString(x.default.L3Bf1s, { name: l.name }),
                                  }),
                              }),
                              r.map((e) =>
                                  (0, n.jsx)(
                                      U,
                                      {
                                          target: e,
                                          sides: (0, T.cs)(l, e),
                                          project: i[e.project_id],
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
                        ? (0, n.jsx)(u.E, {
                              variant: "body-sm/normal",
                              color: "text-feedback-critical",
                              children: v.intl.string(x.default.dIEOrl),
                          })
                        : d
                          ? (0, n.jsx)(u.E, {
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
function M(e) {
    let { caller: l, sides: t, project: r, targetProject: i, onBuildChange: s, onRemove: o } = e,
        d = a.useRef(null),
        c = v.intl.formatToPlainString(x.default.bzMlmh, { name: t.caller }),
        p = (0, T.Sj)(t, l.build),
        f = (0, T.xP)(l.purpose);
    return (0, n.jsxs)("div", {
        className: F.nf,
        children: [
            (0, n.jsxs)("div", {
                className: F.nM,
                children: [
                    (0, n.jsx)("div", {
                        className: F.UU,
                        children: (0, n.jsx)(z.A, {
                            caller: t.caller,
                            target: t.target,
                            callerProject: r,
                            targetProject: i,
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
                                        label: v.intl.string(x.default.bN1S9T),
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
                                className: F.hZ,
                                children: (0, n.jsx)(N.m, {
                                    text: c,
                                    children: (0, n.jsx)(k.K, {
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
                className: F.zH,
                children: [
                    null != f ? (0, n.jsx)(B.A, { purpose: f }) : null,
                    null != p
                        ? (0, n.jsxs)("div", {
                              className: F.W0,
                              children: [
                                  null != p.preview ? (0, n.jsx)(G, { setting: p.preview, onBuildChange: s }) : null,
                                  (0, n.jsx)(G, { setting: p.live, onBuildChange: s }),
                              ],
                          })
                        : null,
                    p?.note != null
                        ? (0, n.jsx)(u.E, { variant: "body-sm/normal", color: "text-muted", children: p.note })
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
            (0, n.jsx)(u.E, { variant: "body-sm/normal", color: "text-default", className: F.px, children: l.label }),
            (0, n.jsx)("div", {
                className: F.Lt,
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
function U(e) {
    let { target: l, sides: t, project: a, callerProject: r, onOpen: i } = e,
        s = (0, T.xP)(l.purpose),
        o = (0, T.ft)(t, l.build),
        d = null != a && (0, g.jf)(a);
    return (0, n.jsxs)("div", {
        className: F.nf,
        children: [
            (0, n.jsxs)("div", {
                className: F.nM,
                children: [
                    (0, n.jsx)("div", {
                        className: F.UU,
                        children: (0, n.jsx)(z.A, {
                            caller: t.caller,
                            target: t.target,
                            callerProject: r,
                            targetProject: a,
                            flow: l.flow ?? null,
                        }),
                    }),
                    d
                        ? (0, n.jsx)(I.$, {
                              size: "sm",
                              variant: "secondary",
                              text: v.intl.formatToPlainString(x.default.DfBXSF, { target: t.target }),
                              onClick: i,
                          })
                        : null,
                ],
            }),
            (0, n.jsxs)("div", {
                className: F.zH,
                children: [
                    null != s ? (0, n.jsx)(B.A, { purpose: s }) : null,
                    null != o
                        ? (0, n.jsx)(u.E, { variant: "body-sm/normal", color: "text-subtle", children: o })
                        : null,
                ],
            }),
        ],
    });
}
var H = t(44252),
    L = t(136722),
    D = t(260509),
    O = t(317525),
    W = t(71393),
    V = t(576705),
    q = t(426035),
    J = t(814662),
    Y = t(652215),
    Q = t(404778),
    K = t(143129);
function X(e) {
    let {
        permissions: { settings: l, serverName: t, canChange: r, changing: i, failed: s, setAllowed: o },
    } = e;
    return (0, n.jsxs)(c.B, {
        gap: 16,
        children: [
            (0, n.jsx)(u.E, {
                variant: "body-sm/normal",
                color: "text-subtle",
                children: v.intl.formatToPlainString(r ? x.default.SbFbob : x.default["4gdNQL"], { server: t }),
            }),
            0 === l.length
                ? (0, n.jsx)(u.E, {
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
                                      l > 0 ? (0, n.jsx)(Q.c, {}) : null,
                                      (0, n.jsx)(K.d, {
                                          label: e.name,
                                          description:
                                              r && !e.held
                                                  ? v.intl.string(v.t.nOtPMM)
                                                  : !e.allowed && e.everyoneHas
                                                    ? v.intl.string(x.default["qJ/3eC"])
                                                    : e.requested
                                                      ? void 0
                                                      : v.intl.string(x.default["Y1cUP+"]),
                                          checked: e.allowed,
                                          disabled: !r || !e.held || null != i,
                                          onChange: (l) => o(e.permission, l),
                                      }),
                                  ],
                              },
                              e.permission,
                          ),
                      ),
                  }),
            s
                ? (0, n.jsx)(u.E, {
                      variant: "body-sm/normal",
                      color: "text-feedback-critical",
                      role: "alert",
                      children: v.intl.string(x.default["e/Ront"]),
                  })
                : null,
        ],
    });
}
var Z = t(290713),
    $ = t(616334),
    ee = t(503698),
    el = t.n(ee),
    et = t(750943),
    en = t(22231),
    ea = t(95477),
    er = t(103557),
    ei = t(946274);
t(951178);
var es = t(535466),
    eo = t(154600);
function ed(e) {
    let { iconURL: l, disabled: t, onChange: r, onError: i } = e,
        s = a.useRef(null),
        o = null == l;
    return (0, n.jsxs)("div", {
        className: eo.iA,
        children: [
            (0, n.jsx)("button", {
                type: "button",
                className: el()(eo.Vs, { [eo.A6]: o }),
                "aria-label": v.intl.string(o ? v.t["MsUY/S"] : v.t["6yrpFR"]),
                disabled: t,
                onClick: () => s.current?.activateUploadDialogue(),
                children: o
                    ? (0, n.jsx)(et.ImagePlusIcon, { size: "md", color: "currentColor" })
                    : (0, n.jsxs)(n.Fragment, {
                          children: [
                              (0, n.jsx)("img", { className: eo.uP, src: l, alt: "" }),
                              (0, n.jsx)("span", {
                                  className: eo.Jx,
                                  children: (0, n.jsx)(en.PencilIcon, {
                                      size: "custom",
                                      width: 20,
                                      height: 20,
                                      color: "currentColor",
                                  }),
                              }),
                          ],
                      }),
            }),
            (0, n.jsx)(ei.Ay, {
                ref: s,
                className: eo.Fg,
                multiple: !1,
                filters: [{ name: v.intl.string(v.t["Sp2NF+"]), extensions: es.En }],
                maxFileSizeBytes: es.Q0,
                onChange: (e) => {
                    (i(null), r(e));
                },
                onFileSizeError: () => i(v.intl.string(x.default.ZTAAMc)),
                "aria-hidden": !0,
            }),
        ],
    });
}
function ec(e, l, t) {
    e.style.setProperty(
        "--custom-app-icon-size",
        `${(function (e, l) {
            let t = l.offsetHeight;
            for (let n = l; null != n && n !== e; n = n.offsetParent) t += n.offsetTop;
            return t;
        })(l, t)}px`,
    );
}
function eu(e) {
    let l,
        t,
        {
            iconURL: r,
            onIconChange: i,
            name: s,
            nameError: o,
            onNameChange: d,
            description: p,
            onDescriptionChange: f,
            disabled: m = !1,
        } = e,
        [j, g] = a.useState(null),
        { rowRef: h, fieldRef: b } =
            ((l = a.useRef(null)),
            (t = a.useRef(null)),
            a.useLayoutEffect(() => {
                let e = l.current,
                    n = t.current,
                    a = n?.querySelector("input")?.parentElement;
                if (null == e || null == n || null == a) return;
                ec(e, n, a);
                let r = new ResizeObserver(() => ec(e, n, a));
                return (r.observe(n), r.observe(a), () => r.disconnect());
            }, []),
            { rowRef: l, fieldRef: t });
    return (0, n.jsxs)(n.Fragment, {
        children: [
            (0, n.jsxs)(c.B, {
                gap: 8,
                children: [
                    (0, n.jsxs)("div", {
                        ref: h,
                        className: eo.S7,
                        children: [
                            (0, n.jsx)(ed, { iconURL: r, disabled: m, onChange: i, onError: g }),
                            (0, n.jsx)("div", {
                                ref: b,
                                className: eo.yD,
                                children: (0, n.jsx)(ea.k, {
                                    label: v.intl.string(x.default.GWBCF9),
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
                    null != j
                        ? (0, n.jsx)(u.E, {
                              variant: "body-xs/normal",
                              color: "text-feedback-critical",
                              "aria-live": "polite",
                              children: j,
                          })
                        : null,
                ],
            }),
            (0, n.jsx)(er.f, {
                label: v.intl.string(x.default.ynaGa1),
                placeholder: v.intl.string(x.default["I+3UTL"]),
                value: p,
                onChange: f,
                maxLength: 400,
                disabled: m,
            }),
        ],
    });
}
var ep = t(838117),
    ef = t(821759);
function em(e) {
    let { projectId: l, disabled: t = !1 } = e,
        r = (0, ep.GB)(l),
        [i, s] = a.useState(!1),
        o = a.useCallback((e) => s(!(0, ef.t)(l, e)), [l]);
    return null == r
        ? null
        : (0, n.jsxs)(c.B, {
              gap: 8,
              children: [
                  (0, n.jsx)(K.d, {
                      label: v.intl.string(x.default["Nf+zrD"]),
                      description: v.intl.string(x.default.heoCNf),
                      checked: r.enabled,
                      disabled: t || r.pending,
                      onChange: o,
                  }),
                  i || null != r.error
                      ? (0, n.jsx)(u.E, {
                            variant: "body-sm/normal",
                            color: "text-feedback-critical",
                            role: "alert",
                            children: v.intl.string(x.default["UU+oef"]),
                        })
                      : null,
              ],
          });
}
var ej = t(407431),
    eg = t(87594),
    eh = t(453430);
let ex = {
    project: x.default.W0eQfN,
    app: x.default.lFaJYF,
    secrets: x.default.vDpCPU,
    permissions: x.default.mfJiDj,
    linked: x.default.fBEHdq,
};
function ev(e) {
    let {
            projectId: l,
            guildId: t,
            initialTab: S,
            scopeKeys: P,
            note: C,
            notifyAgent: E,
            isPreview: N,
            onSaved: k,
            transitionState: w,
            onClose: I,
        } = e,
        T = (0, r.bG)([g.Ay], () => g.Ay.getProject(l), [l]),
        z = (0, r.bG)([m.Ay], () => "open" === m.Ay.getConnState(l), [l]),
        B = null != T && (0, g.PV)(T),
        F = null != T && (0, g.jf)(T),
        M = (function (e, l) {
            let { readOnly: t = !1 } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
                {
                    iconURL: r,
                    description: i,
                    liveReload: s,
                    name: o,
                    nameError: d,
                    nameChanged: p,
                    sharingMode: f,
                    sharingOptions: m,
                    canChangeSharing: j,
                    supportsVisibility: g,
                    saving: h,
                    saveError: b,
                    canSave: y,
                    handleIconChange: A,
                    handleNameChange: S,
                    handleDescriptionChange: P,
                    handleSharingModeChange: C,
                    handleLiveReloadChange: E,
                    submit: N,
                } = (0, eg.A)(e, l, "without_collaboration"),
                k = h || t,
                w = (0, ep.AJ)(e),
                I = a.useMemo(
                    () =>
                        m.map((e) => {
                            let { value: l, label: t } = e;
                            return { id: l, value: l, label: t };
                        }),
                    [m],
                );
            return {
                fields: (0, n.jsxs)(c.B, {
                    gap: 20,
                    children: [
                        t
                            ? (0, n.jsx)(u.E, {
                                  variant: "body-sm/normal",
                                  color: "text-muted",
                                  children: v.intl.string(x.default.s7VnVF),
                              })
                            : null,
                        w ? (0, n.jsx)(ej.A, { projectId: e }) : null,
                        (0, n.jsx)(eu, {
                            iconURL: r,
                            onIconChange: A,
                            name: o,
                            nameError: d,
                            onNameChange: S,
                            description: i,
                            onDescriptionChange: P,
                            disabled: k,
                        }),
                        g && !w
                            ? (0, n.jsx)(_.l, {
                                  selectionMode: "single",
                                  label: v.intl.string(x.default.jDBYrs),
                                  options: I,
                                  value: f ?? void 0,
                                  disabled: k || !j,
                                  onSelectionChange: C,
                                  layout: "horizontal-responsive",
                                  fullWidth: !0,
                                  fitContent: !0,
                              })
                            : null,
                        (0, n.jsx)(em, { projectId: e, disabled: t }),
                        s.available
                            ? (0, n.jsx)(K.d, {
                                  label: v.intl.string(x.default.eEo0ye),
                                  description: s.description,
                                  checked: s.checked,
                                  disabled: k,
                                  onChange: E,
                              })
                            : null,
                        null != b
                            ? (0, n.jsx)(u.E, {
                                  variant: "body-xs/normal",
                                  color: "text-feedback-critical",
                                  role: "alert",
                                  children: b,
                              })
                            : null,
                    ],
                }),
                canSave: y,
                saving: h,
                nameChanged: p,
                submit: N,
            };
        })(l, T?.guild_id ?? t ?? void 0, { readOnly: !B }),
        G = (function (e, l) {
            let [t, n] = a.useState(e),
                [i, s] = a.useState(b),
                [o, d] = a.useState(y),
                [c, u] = a.useState(A),
                [p, f] = a.useState(!1),
                [m, S] = a.useState(!1);
            t !== e && (n(e), s(b), d(y), u(A), f(!1), S(!1));
            let P = (0, r.bG)([g.Ay], () => g.Ay.getProject(e)?.guild_id ?? null, [e]);
            a.useEffect(() => {
                l && null != P && "unattempted" === g.Ay.getGuildProjectsFetchState(P) && (0, j.EY)(P);
            }, [l, P]);
            let C = a.useRef(e);
            a.useEffect(() => {
                C.current = e;
            }, [e]);
            let E = (0, r.yK)(
                [g.Ay],
                () =>
                    [
                        ...new Set(
                            [
                                ...g.Ay.getOwnedProjects(),
                                ...g.Ay.getSharedWithMeProjects(),
                                ...g.Ay.getRailProjects(),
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
                            let l = await (0, h.k_)(e);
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
                                let l = await (0, h.n9)(e, E);
                                t && d(l.targets);
                            } catch {}
                        })(),
                        () => {
                            t = !1;
                        }
                    );
                }, [e, l, E]));
            let N = (0, r.bG)([g.Ay], () => g.Ay.getProject(e), [e]),
                k = (0, r.cf)(
                    [g.Ay],
                    () =>
                        Object.fromEntries(
                            [...i, ...o].map((e) => {
                                let { project_id: l } = e;
                                return [l, g.Ay.getProject(l)];
                            }),
                        ),
                    [i, o],
                ),
                w = a.useMemo(
                    () =>
                        Object.fromEntries(
                            [...i, ...o].map((e) => {
                                let { project_id: l } = e;
                                return [
                                    l,
                                    k[l]?.name ?? v.intl.formatToPlainString(x.default.HHCa93, { projectId: l }),
                                ];
                            }),
                        ),
                    [i, k, o],
                ),
                _ = a.useCallback(
                    async (l, t) => {
                        (f(!1), S(!1));
                        try {
                            await (0, h.Ol)(e, l, { build: t });
                        } catch {
                            C.current === e && f(!0);
                            return;
                        }
                        C.current === e &&
                            (S(!0), s((e) => e.map((e) => (e.project_id === l ? { ...e, build: t } : e))));
                    },
                    [e],
                ),
                I = a.useCallback(
                    async (l) => {
                        (f(!1), S(!1));
                        try {
                            await (0, h.pc)(e, l);
                        } catch {
                            C.current === e && f(!0);
                            return;
                        }
                        C.current === e && (S(!0), s((e) => e.filter((e) => e.project_id !== l)));
                    },
                    [e],
                );
            return {
                name: N?.name ?? v.intl.formatToPlainString(x.default.HHCa93, { projectId: e }),
                project: N ?? null,
                live: c.live,
                hasPreview: c.hasPreview,
                callers: i,
                targets: o,
                projects: k,
                names: w,
                failed: p,
                saved: m,
                setBuild: _,
                remove: I,
            };
        })(l, F),
        U = (function (e) {
            let {
                    guildId: l,
                    requested: t,
                    approved: n,
                    unread: i,
                } = (0, r.cf)(
                    [g.Ay],
                    () => {
                        let l = g.Ay.getProject(e),
                            t = g.Ay.getIntegrationStatus(e);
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
                } = (0, r.cf)(
                    [g.Ay, W.A, O.A, V.A],
                    () => {
                        let t = null == l ? null : W.A.getGuild(l),
                            n = g.Ay.getProject(e);
                        return {
                            serverName: t?.name ?? "",
                            canChange: null != t && null != n && V.A.can(Y.xBc.MANAGE_GUILD, t) && (0, q.k5)(n, t),
                            heldFlags: null == t ? null : V.A.getGuildPermissions(t),
                            everyoneFlags: null == t ? null : (O.A.getRole(t.id, (0, D.af)(t))?.permissions ?? null),
                        };
                    },
                    [l, e],
                );
            a.useEffect(() => {
                i &&
                    (async function () {
                        try {
                            await (0, j.U1)(e);
                        } catch {}
                    })();
            }, [e, i]);
            let u = a.useMemo(() => {
                    if (null == t || null == n) return null;
                    let e = L.iu(t),
                        l = L.iu(n),
                        a = L.kg(e, l).toString();
                    return (0, J.V6)(a).map((t) => {
                        let { permission: n, name: a } = t,
                            r = L.iu(n);
                        return {
                            permission: n,
                            name: a,
                            allowed: L.zy(l, r),
                            requested: L.zy(e, r),
                            held: null != d && L.zy(d, r),
                            everyoneHas: null != c && (L.zy(c, r) || L.zy(c, Y.xBc.ADMINISTRATOR)),
                        };
                    });
                }, [t, n, d, c]),
                [p, f] = a.useState(null),
                [m, h] = a.useState(!1),
                x = a.useCallback(
                    async (l, t) => {
                        (f(l), h(!1));
                        try {
                            await (0, j.tp)(e, t ? { allow: l } : { deny: l });
                        } catch {
                            h(!0);
                        } finally {
                            f(null);
                        }
                    },
                    [e],
                );
            return (0, r.bG)([g.Ay], () => null != g.Ay.getProject(e), [e]) && null != l && null != u
                ? { settings: u, serverName: s, canChange: o, changing: p, failed: m, setAllowed: x }
                : null;
        })(l),
        [Q, ee] = a.useState(null);
    return (0, n.jsx)(Z.A, {
        projectId: l,
        scopeKeys: P,
        note: C,
        notifyAgent: E,
        isPreview: N,
        onSaved: k,
        children: (e) => {
            let l = [];
            (null != T && l.push("project"),
                e.loaded && (e.valueCount > 0 || 0 === e.secretCount) && l.push("app"),
                e.secretCount > 0 && l.push("secrets"),
                null != U && l.push("permissions"),
                (G.callers.length > 0 || G.targets.length > 0) && l.push("linked"));
            let t = [Q, S].find((e) => null != e && l.includes(e)) ?? l[0],
                a = e.isScoped,
                r = !B && !a && !l.includes("app") && !l.includes("secrets"),
                m = (B && M.saving) || e.saving,
                j = (function (e) {
                    let { appCanSave: l, appInvalid: t, projectCanSave: n } = e;
                    return !t && (l || n);
                })({ appCanSave: e.canSave, appInvalid: e.invalid, projectCanSave: !a && B && M.canSave }),
                g = a ? (0, H.OF)(T?.name) : v.intl.string(x.default.I2XSKe);
            return (0, n.jsx)("form", {
                onSubmit: async function (n) {
                    if ((n.preventDefault(), !j || m)) {
                        e.invalid && l.includes("app") && ee("app");
                        return;
                    }
                    let r = await (async function (e) {
                        let { appInvalid: l, submitApp: t, submitProject: n } = e;
                        if (l) return { saved: !1, failedTab: "app" };
                        let [a, r] = await Promise.all([n?.() ?? null, t()]);
                        return null == a && r ? { saved: !0 } : { saved: !1, failedTab: a ?? "app" };
                    })({ appInvalid: e.invalid, submitApp: e.submit, submitProject: a || !B ? null : M.submit });
                    r.saved
                        ? await I()
                        : "app" !== r.failedTab
                          ? ee("project")
                          : "secrets" !== t && ee(l.includes("app") ? "app" : "secrets");
                },
                noValidate: a,
                children: (0, n.jsxs)(i.d, {
                    transitionState: w,
                    onClose: I,
                    "aria-label": g,
                    size: "lg",
                    children: [
                        (0, n.jsx)(s.rQ, {
                            title: g,
                            subtitle:
                                null == e.progress ? void 0 : v.intl.formatToPlainString(x.default.hoevP8, e.progress),
                        }),
                        (0, n.jsxs)(o.c, {
                            controls:
                                a || l.length < 2
                                    ? void 0
                                    : (0, n.jsx)(d.V, {
                                          selectedItem: t,
                                          type: "top",
                                          onItemSelect: (e) => ee(e),
                                          "aria-label": v.intl.string(x.default["2dtUiI"]),
                                          children: l.map((e) =>
                                              (0, n.jsx)(d.V.Item, { id: e, children: v.intl.string(ex[e]) }, e),
                                          ),
                                      }),
                            children: [
                                a || "app" === t ? e.fields : null,
                                a || "project" !== t
                                    ? null
                                    : (0, n.jsx)(c.B, { gap: 24, className: eh.f, children: M.fields }),
                                a || "linked" !== t
                                    ? null
                                    : (0, n.jsx)(R, {
                                          linkedApps: G,
                                          onOpenSettings: (e) => {
                                              (I(), (0, $.A)(e, { initialTab: "linked" }));
                                          },
                                      }),
                                a || "secrets" !== t ? null : e.secretFields,
                                a || "permissions" !== t || null == U ? null : (0, n.jsx)(X, { permissions: U }),
                                a || null != t
                                    ? null
                                    : z
                                      ? (0, n.jsx)(u.E, {
                                            variant: "body-sm/normal",
                                            color: "text-muted",
                                            children: v.intl.string(x.default.lJJayk),
                                        })
                                      : (0, n.jsx)("div", { className: eh.L, children: (0, n.jsx)(p.y, {}) }),
                            ],
                        }),
                        (0, n.jsx)(f.H, {
                            actionsFullWidth: !a,
                            leading: a
                                ? (0, n.jsx)(u.E, {
                                      variant: "body-sm/normal",
                                      color: e.statusIsError ? "text-feedback-critical" : "text-muted",
                                      role: "status",
                                      lineClamp: 2,
                                      children: e.status,
                                  })
                                : void 0,
                            actions:
                                r || (("linked" === t || "permissions" === t) && !j)
                                    ? [{ text: v.intl.string(v.t.cpT0Cq), variant: "secondary", onClick: I }]
                                    : [
                                          {
                                              text: v.intl.string(v.t["ETE/oC"]),
                                              variant: "secondary",
                                              onClick: I,
                                              disabled: m,
                                          },
                                          {
                                              text: v.intl.string(a ? x.default.A7dQd9 : v.t["R3BPH+"]),
                                              variant: "primary",
                                              type: "submit",
                                              loading: m,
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
