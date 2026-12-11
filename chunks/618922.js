(n.d(l, { default: () => eY }), n(321073));
var t = n(477900),
    a = n(582128),
    r = n(503698),
    i = n.n(r),
    s = n(855986),
    u = n(314116),
    o = n(834730),
    c = n(289873),
    d = n(761508),
    m = n(234103),
    p = n(534514),
    f = n(20742),
    h = n(43990),
    g = n(596556),
    j = n(536593);
let v = new Set();
function x(e, l) {
    if (!(l in e)) return e;
    let { [l]: n, ...t } = e;
    return t;
}
var b = n(233470),
    y = n(260498),
    S = n(360047),
    w = n(258576),
    C = n(146587);
let A = [],
    k = [],
    N = { live: !1, hasPreview: !0 };
var P = n(331322),
    E = n(265872),
    _ = n(165862),
    T = n(477782),
    I = n(866665),
    R = n(408278),
    M = n(365199),
    B = n(691885),
    F = n(762026),
    z = n(700915),
    D = n(985965),
    O = n(843313);
function G(e) {
    let { linkedApps: l, onOpenSettings: n, removals: a, onUndoRemove: r, disabled: i } = e,
        { callers: s, targets: u, projects: c, names: d, saved: m, setBuild: p, remove: f } = l;
    return (0, t.jsx)("div", {
        className: O.Mf,
        children: (0, t.jsxs)(P.B, {
            gap: 24,
            children: [
                s.length > 0
                    ? (0, t.jsxs)(P.B, {
                          gap: 8,
                          children: [
                              (0, t.jsx)("h3", {
                                  className: O.Gf,
                                  children: (0, t.jsx)(o.E, {
                                      variant: "body-xs/semibold",
                                      color: "text-muted",
                                      tag: "span",
                                      children: C.intl.formatToPlainString(w.default.uLPdNT, { name: l.name }),
                                  }),
                              }),
                              s.map((e) =>
                                  (0, t.jsx)(
                                      L,
                                      {
                                          caller: e,
                                          sides: (0, F.cL)(l, e),
                                          project: c[e.project_id],
                                          targetProject: l.project,
                                          name: d[e.project_id],
                                          removing: a.has(e.project_id),
                                          disabled: i,
                                          onBuildChange: (l) => p(e.project_id, l),
                                          onRemove: () => f(e.project_id),
                                          onUndoRemove: () => r(e.project_id),
                                      },
                                      e.project_id,
                                  ),
                              ),
                          ],
                      })
                    : null,
                u.length > 0
                    ? (0, t.jsxs)(P.B, {
                          gap: 8,
                          children: [
                              (0, t.jsx)("h3", {
                                  className: O.Gf,
                                  children: (0, t.jsx)(o.E, {
                                      variant: "body-xs/semibold",
                                      color: "text-muted",
                                      tag: "span",
                                      children: C.intl.formatToPlainString(w.default.L3Bf1s, { name: l.name }),
                                  }),
                              }),
                              u.map((e) =>
                                  (0, t.jsx)(
                                      W,
                                      {
                                          target: e,
                                          sides: (0, F.cs)(l, e),
                                          project: c[e.project_id],
                                          callerProject: l.project,
                                          disabled: i,
                                          onOpen: () => n(e.project_id),
                                      },
                                      e.project_id,
                                  ),
                              ),
                          ],
                      })
                    : null,
                (0, t.jsx)("div", {
                    role: "status",
                    children: m
                        ? (0, t.jsx)(o.E, {
                              variant: "body-sm/normal",
                              color: "text-muted",
                              children: C.intl.string(w.default["/d6saK"]),
                          })
                        : null,
                }),
            ],
        }),
    });
}
function L(e) {
    let {
            caller: l,
            sides: n,
            project: r,
            targetProject: i,
            name: s,
            removing: u,
            disabled: c,
            onBuildChange: d,
            onRemove: m,
            onUndoRemove: p,
        } = e,
        f = a.useRef(null),
        g = C.intl.formatToPlainString(w.default.bzMlmh, { name: n.caller }),
        j = (0, F.Sj)(n, l.build),
        v = (0, F.xP)(l.purpose);
    return (0, t.jsxs)("div", {
        className: O.nf,
        children: [
            (0, t.jsxs)("div", {
                className: O.nM,
                children: [
                    (0, t.jsx)("div", {
                        className: O.UU,
                        children: (0, t.jsx)(z.A, {
                            caller: n.caller,
                            target: n.target,
                            callerProject: r,
                            targetProject: i,
                            flow: l.flow ?? null,
                        }),
                    }),
                    u
                        ? (0, t.jsx)(h.$, {
                              size: "sm",
                              variant: "secondary",
                              text: C.intl.string(C.t.KyUKhT),
                              disabled: c,
                              onClick: p,
                          })
                        : (0, t.jsx)(E.Y, {
                              targetElementRef: f,
                              position: "bottom",
                              align: "right",
                              animation: E.Y.Animation.NONE,
                              renderPopout: (e) => {
                                  let { closePopout: n } = e;
                                  return (0, t.jsx)(_.W, {
                                      "data-menu-migrated": !0,
                                      navId: `conjure-linked-app-${l.project_id}`,
                                      "aria-label": g,
                                      onClose: n,
                                      onSelect: n,
                                      children: (0, t.jsx)(T.rX, {
                                          children: (0, t.jsx)(T.Dr, {
                                              id: "remove",
                                              color: "danger",
                                              label: C.intl.string(w.default.bN1S9T),
                                              action: m,
                                          }),
                                      }),
                                  });
                              },
                              children: (e, l) => {
                                  let { onClick: n } = e,
                                      { isShown: a } = l;
                                  return (0, t.jsx)("div", {
                                      ref: f,
                                      className: O.hZ,
                                      children: (0, t.jsx)(I.m, {
                                          text: g,
                                          children: (0, t.jsx)(R.K, {
                                              icon: M.MoreHorizontalIcon,
                                              size: "sm",
                                              variant: "icon-only",
                                              "aria-label": g,
                                              "aria-haspopup": "menu",
                                              "aria-expanded": a,
                                              disabled: c,
                                              onClick: n,
                                          }),
                                      }),
                                  });
                              },
                          }),
                ],
            }),
            (0, t.jsxs)("div", {
                className: O.zH,
                children: [
                    null != v ? (0, t.jsx)(D.A, { purpose: v }) : null,
                    u
                        ? (0, t.jsx)(o.E, {
                              variant: "body-sm/normal",
                              color: "text-feedback-critical",
                              children: C.intl.formatToPlainString(w.default.KdWkms, { name: s }),
                          })
                        : null != j
                          ? (0, t.jsxs)("div", {
                                className: O.W0,
                                children: [
                                    null != j.preview
                                        ? (0, t.jsx)(U, { setting: j.preview, disabled: c, onBuildChange: d })
                                        : null,
                                    (0, t.jsx)(U, { setting: j.live, disabled: c, onBuildChange: d }),
                                ],
                            })
                          : null,
                    u || j?.note == null
                        ? null
                        : (0, t.jsx)(o.E, { variant: "body-sm/normal", color: "text-muted", children: j.note }),
                ],
            }),
        ],
    });
}
function U(e) {
    let { setting: l, disabled: n, onBuildChange: a } = e;
    return (0, t.jsxs)(t.Fragment, {
        children: [
            (0, t.jsx)(o.E, { variant: "body-sm/normal", color: "text-default", className: O.px, children: l.label }),
            (0, t.jsx)("div", {
                className: O.Lt,
                children: (0, t.jsx)(B.l, {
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
                    disabled: n || l.locked,
                    onSelectionChange: (e) => {
                        e !== l.value && a(l.buildFor(e));
                    },
                }),
            }),
        ],
    });
}
function W(e) {
    let { target: l, sides: n, project: a, callerProject: r, disabled: i, onOpen: s } = e,
        u = (0, F.xP)(l.purpose),
        c = (0, F.ft)(n, l.build),
        d = null != a && (0, y.jf)(a);
    return (0, t.jsxs)("div", {
        className: O.nf,
        children: [
            (0, t.jsxs)("div", {
                className: O.nM,
                children: [
                    (0, t.jsx)("div", {
                        className: O.UU,
                        children: (0, t.jsx)(z.A, {
                            caller: n.caller,
                            target: n.target,
                            callerProject: r,
                            targetProject: a,
                            flow: l.flow ?? null,
                        }),
                    }),
                    d
                        ? (0, t.jsx)(h.$, {
                              size: "sm",
                              variant: "secondary",
                              text: C.intl.formatToPlainString(w.default.DfBXSF, { target: n.target }),
                              disabled: i,
                              onClick: s,
                          })
                        : null,
                ],
            }),
            (0, t.jsxs)("div", {
                className: O.zH,
                children: [
                    null != u ? (0, t.jsx)(D.A, { purpose: u }) : null,
                    null != c
                        ? (0, t.jsx)(o.E, { variant: "body-sm/normal", color: "text-subtle", children: c })
                        : null,
                ],
            }),
        ],
    });
}
var $ = n(381991),
    H = n(44252),
    V = n(136722),
    q = n(260509),
    K = n(317525),
    J = n(71393),
    Q = n(576705),
    Y = n(426035),
    Z = n(814662),
    X = n(652215),
    ee = n(404778),
    el = n(143129);
function en(e) {
    let {
        permissions: { settings: l, canChange: n, changing: r, setAllowed: i },
    } = e;
    return (0, t.jsx)(P.B, {
        gap: 16,
        children: (0, t.jsx)(P.B, {
            gap: 12,
            children: l.map((e, l) =>
                (0, t.jsxs)(
                    a.Fragment,
                    {
                        children: [
                            l > 0 ? (0, t.jsx)(ee.c, {}) : null,
                            (0, t.jsx)(el.d, {
                                label: e.name,
                                description:
                                    n && !e.held
                                        ? C.intl.string(C.t.nOtPMM)
                                        : !e.allowed && e.everyoneHas
                                          ? C.intl.string(w.default["qJ/3eC"])
                                          : e.requested
                                            ? void 0
                                            : C.intl.string(w.default["Y1cUP+"]),
                                checked: e.allowed,
                                disabled: !n || !e.held || null != r,
                                onChange: (l) => i(e.permission, l),
                            }),
                        ],
                    },
                    e.permission,
                ),
            ),
        }),
    });
}
var et = n(290713),
    ea = n(516521),
    er = n(132581);
function ei(e) {
    let { children: l, className: n } = e,
        r = a.useRef(null),
        s = a.useRef(null),
        [u, o] = a.useState(!1);
    return (
        a.useEffect(() => {
            let e = r.current?.getScrollerNode(),
                l = s.current;
            if (null == e || null == l) return;
            let n = new IntersectionObserver(
                (e) => {
                    let [l] = e;
                    return o(l?.isIntersecting === !1);
                },
                { root: e },
            );
            return (n.observe(l), () => n.disconnect());
        }, []),
        (0, t.jsxs)(t.Fragment, {
            children: [
                (0, t.jsxs)(ea.Ch, {
                    ref: r,
                    className: i()(er.XG, n),
                    disableFocusRingScope: !0,
                    children: [(0, t.jsx)("div", { className: er.Qs, children: l }), (0, t.jsx)("div", { ref: s })],
                }),
                (0, t.jsx)("div", { className: i()(er.Rv, { [er.a0]: u }), "aria-hidden": !0 }),
            ],
        })
    );
}
var es = n(616334),
    eu = n(707554),
    eo = n(750943),
    ec = n(22231),
    ed = n(95477),
    em = n(103557),
    ep = n(946274);
n(951178);
var ef = n(535466),
    eh = n(154600);
function eg(e) {
    let { iconURL: l, disabled: n, onChange: r, onError: s } = e,
        u = a.useRef(null),
        o = null == l;
    return (0, t.jsxs)("div", {
        className: eh.iA,
        children: [
            (0, t.jsx)("button", {
                type: "button",
                className: i()(eh.Vs, { [eh.A6]: o }),
                "aria-label": C.intl.string(o ? C.t["MsUY/S"] : C.t["6yrpFR"]),
                disabled: n,
                onClick: () => u.current?.activateUploadDialogue(),
                children: o
                    ? (0, t.jsx)(eo.ImagePlusIcon, { size: "md", color: "currentColor" })
                    : (0, t.jsxs)(t.Fragment, {
                          children: [
                              (0, t.jsx)("img", { className: eh.uP, src: l, alt: "" }),
                              (0, t.jsx)("span", {
                                  className: eh.Jx,
                                  children: (0, t.jsx)(ec.PencilIcon, {
                                      size: "custom",
                                      width: 20,
                                      height: 20,
                                      color: "currentColor",
                                  }),
                              }),
                          ],
                      }),
            }),
            (0, t.jsx)(ep.Ay, {
                ref: u,
                className: eh.Fg,
                multiple: !1,
                filters: [{ name: C.intl.string(C.t["Sp2NF+"]), extensions: ef.En }],
                maxFileSizeBytes: ef.Q0,
                onChange: (e) => {
                    (s(null), r(e));
                },
                onFileSizeError: () => s(C.intl.string(w.default.ZTAAMc)),
                "aria-hidden": !0,
            }),
        ],
    });
}
function ej(e, l, n) {
    e.style.setProperty(
        "--custom-app-icon-size",
        `${(function (e, l) {
            let n = l.offsetHeight;
            for (let t = l; null != t && t !== e; t = t.offsetParent) n += t.offsetTop;
            return n;
        })(l, n)}px`,
    );
}
function ev(e) {
    let l,
        n,
        {
            iconURL: r,
            onIconChange: i,
            name: s,
            nameError: u,
            onNameChange: c,
            description: d,
            onDescriptionChange: m,
            disabled: p = !1,
        } = e,
        [f, h] = a.useState(null),
        { rowRef: g, fieldRef: j } =
            ((l = a.useRef(null)),
            (n = a.useRef(null)),
            a.useLayoutEffect(() => {
                let e = l.current,
                    t = n.current,
                    a = t?.querySelector("input")?.parentElement;
                if (null == e || null == t || null == a) return;
                ej(e, t, a);
                let r = new ResizeObserver(() => ej(e, t, a));
                return (r.observe(t), r.observe(a), () => r.disconnect());
            }, []),
            { rowRef: l, fieldRef: n });
    return (0, t.jsxs)(t.Fragment, {
        children: [
            (0, t.jsxs)(P.B, {
                gap: 8,
                children: [
                    (0, t.jsxs)("div", {
                        ref: g,
                        className: eh.S7,
                        children: [
                            (0, t.jsx)(eg, { iconURL: r, disabled: p, onChange: i, onError: h }),
                            (0, t.jsx)("div", {
                                ref: j,
                                className: eh.yD,
                                children: (0, t.jsx)(ed.k, {
                                    label: C.intl.string(w.default.GWBCF9),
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
                    null != f
                        ? (0, t.jsx)(o.E, {
                              variant: "body-xs/normal",
                              color: "text-feedback-critical",
                              "aria-live": "polite",
                              children: f,
                          })
                        : null,
                ],
            }),
            (0, t.jsx)(em.f, {
                label: C.intl.string(w.default.ynaGa1),
                placeholder: C.intl.string(w.default["I+3UTL"]),
                value: d,
                onChange: m,
                maxLength: 400,
                disabled: p,
            }),
        ],
    });
}
var ex = n(821759),
    eb = n(838117);
function ey(e) {
    let { announce: l, onShown: n } = e,
        [r] = a.useState(l);
    return (
        a.useEffect(n, [n]),
        (0, t.jsx)(o.E, {
            variant: "body-sm/normal",
            color: "text-feedback-critical",
            role: r ? "alert" : void 0,
            children: C.intl.string(w.default["UU+oef"]),
        })
    );
}
function eS(e) {
    let { edit: l, disabled: n = !1 } = e,
        { failureKey: r, shownFailureKey: i, markFailureShown: s } = l,
        u = a.useCallback(() => {
            null != r && s(r);
        }, [r, s]);
    return null == l.checked
        ? null
        : (0, t.jsxs)(P.B, {
              gap: 8,
              children: [
                  (0, t.jsx)(el.d, {
                      label: C.intl.string(w.default.S6LZWc),
                      description: C.intl.string(w.default["rA1uk/"]),
                      checked: l.checked,
                      disabled: n || l.busy || l.saving,
                      onChange: l.setChecked,
                  }),
                  null != r ? (0, t.jsx)(ey, { announce: r !== i, onShown: u }, r) : null,
              ],
          });
}
var ew = n(407431),
    eC = n(87594),
    eA = n(323384),
    ek = n(805251),
    eN = n(78921),
    eP = n(689140);
function eE(e) {
    let { viewRows: l, includes: n, addableAppChannelViews: a, onAddAppChannel: r, addAppChannelDisabled: i = !1 } = e;
    if (0 === l.length && 0 === n.length) return null;
    let s = l.filter((e) => e.missing);
    return (0, t.jsxs)(t.Fragment, {
        children: [
            (0, t.jsxs)(e_, {
                children: [
                    l.map((e) =>
                        (0, t.jsx)(
                            eT,
                            {
                                row: e,
                                onAddAppChannel: null != r && a?.has(e.view) ? r : void 0,
                                addAppChannelDisabled: i,
                            },
                            `view:${e.view}`,
                        ),
                    ),
                    n.map((e) => (0, t.jsx)(eI, { icon: eN.P[e.icon], label: e.label, isNew: e.isNew }, e.key)),
                ],
            }),
            s.length > 0
                ? (0, t.jsx)(o.E, {
                      variant: "body-sm/normal",
                      color: "text-feedback-critical",
                      role: "alert",
                      children: C.intl.formatToPlainString(w.default.Z36A4Q, {
                          views: s.map((e) => e.name).join(", "),
                      }),
                  })
                : null,
        ],
    });
}
function e_(e) {
    let { children: l } = e;
    return (0, t.jsx)("ul", { className: eP.Ge, children: l });
}
function eT(e) {
    let { row: l, onAddAppChannel: n, addAppChannelDisabled: a } = e;
    return l.missing
        ? (0, t.jsx)(eI, {
              icon: eA.AppsIcon,
              label: C.intl.formatToPlainString(w.default.qRfT8T, { view: l.name }),
              invalid: !0,
              detail: l.channels.map((e) => `#${e}`).join(", "),
          })
        : 0 === l.channels.length
          ? (0, t.jsx)(eI, {
                icon: eA.AppsIcon,
                label: l.name,
                action:
                    null != n
                        ? (0, t.jsx)(h.$, {
                              type: "button",
                              variant: "secondary",
                              size: "sm",
                              text: C.intl.string(w.default["3g7BVY"]),
                              "aria-label": C.intl.formatToPlainString(w.default.hO48cB, { view: l.name }),
                              disabled: a,
                              onClick: () => n(l),
                          })
                        : void 0,
            })
          : (0, t.jsx)(eI, {
                icon: eA.AppsIcon,
                label: l.channels.join(", "),
                kind: C.intl.string(w.default.xI4N6Q),
                isNew: l.createsChannel,
            });
}
function eI(e) {
    let { icon: l, label: n, isNew: a = !1, invalid: r = !1, kind: i, detail: s, action: u } = e;
    return (0, t.jsxs)("li", {
        className: eP.nM,
        children: [
            (0, t.jsx)(l, { size: "refresh_sm", color: "currentColor", className: eP.aL, "aria-hidden": !0 }),
            (0, t.jsx)("div", {
                className: eP.xZ,
                children: (0, t.jsx)(o.E, {
                    variant: "body-md/medium",
                    color: r ? "text-feedback-critical" : "text-default",
                    lineClamp: 1,
                    children: n,
                }),
            }),
            null != i
                ? (0, t.jsx)("div", {
                      className: eP.Ji,
                      children: (0, t.jsx)(o.E, { variant: "body-xs/normal", color: "text-subtle", children: i }),
                  })
                : null,
            null != s && "" !== s
                ? (0, t.jsx)("div", {
                      className: eP.qn,
                      children: (0, t.jsx)(o.E, {
                          variant: "body-sm/normal",
                          color: "text-subtle",
                          lineClamp: 1,
                          children: s,
                      }),
                  })
                : null,
            a
                ? (0, t.jsx)("div", {
                      className: eP._V,
                      children: (0, t.jsx)(ek.E, { type: "new", variant: "primary" }),
                  })
                : null,
            null != u ? (0, t.jsx)("div", { className: eP.vX, children: u }) : null,
        ],
    });
}
var eR = n(734057),
    eM = n(722701),
    eB = n(811587),
    eF = n(984782);
n(647193);
var ez = n(29790);
let eD = new Set();
var eO = n(60597);
function eG(e) {
    let { label: l, children: n } = e,
        r = a.useId();
    return (0, t.jsxs)("div", {
        role: "group",
        "aria-labelledby": r,
        className: eO.uW,
        children: [(0, t.jsx)(p.D, { id: r, variant: "body-sm/medium", color: "text-subtle", children: l }), n],
    });
}
function eL(e) {
    let l,
        n,
        r,
        u,
        o,
        c,
        d,
        m,
        p,
        { project: f, rows: h, onAddAppChannel: g, addAppChannelDisabled: j } = e,
        {
            viewRows: v,
            includes: x,
            addableAppChannelViews: b,
        } = ((l = f?.id),
        (n = (0, s.bG)([eM.A], () => (null != l ? eM.A.getPublishStatus(l) : null), [l])),
        (r = n?.views ?? null),
        (u = r?.mounts.appChannels),
        (o = (0, s.cf)(
            [eR.A],
            () =>
                Object.fromEntries(
                    (u ?? []).map((e) => {
                        let { id: l } = e;
                        return [l, eR.A.getChannel(l)?.name];
                    }),
                ),
            [u],
        )),
        (d =
            null !=
            (c = a.useMemo(() => {
                if (null == f || null == n || null == r) return null;
                let e = (0, ez.$0)(r, {
                    personal: "user" === f.install_scope,
                    live: (0, eB.lE)(n.publishState),
                    channelName: (e) => o[e],
                    buildAppChannels: n.previewAppChannels,
                });
                return (0, ez.zw)(e, r.views, r.mounts.appChannels).map((e) => ({
                    ...e,
                    createsChannel: !1,
                    appChannels: e.appChannels.map((e) => ({ ...e, creates: !1 })),
                }));
            }, [f, n, r, o]))),
        (m = a.useMemo(() => {
            if (null == f) return [];
            let e = (0, eF.Dy)(f, n, null);
            return d ? (0, eF.Ig)(e) : e;
        }, [f, n, d])),
        (p = a.useMemo(() => {
            if (null == f || "user" === f.install_scope || null == c) return eD;
            let e = r?.newViewChannels ?? [],
                l = new Set(
                    e.map((e) => {
                        let { view: l } = e;
                        return l;
                    }),
                ),
                n = new Set(c.filter((e) => e.appChannels.length > 0).map((e) => e.view)),
                t = e.filter((e) => {
                    let { view: l } = e;
                    return !n.has(l);
                }).length;
            if (c.reduce((e, l) => e + l.appChannels.length, 0) + t >= 5) return eD;
            let a = c.filter((e) => !e.missing && 0 === e.channels.length && !l.has(e.view)).map((e) => e.view);
            return a.length > 0 ? new Set(a) : eD;
        }, [f, c, r])),
        { viewRows: c ?? [], includes: m, addableAppChannelViews: p }),
        y = v.length > 0 || x.length > 0;
    return y || null != h
        ? (0, t.jsxs)(eG, {
              label: C.intl.string(w.default.UnSVli),
              children: [
                  (0, t.jsx)(eE, {
                      viewRows: v,
                      includes: x,
                      addableAppChannelViews: b,
                      onAddAppChannel: g,
                      addAppChannelDisabled: j,
                  }),
                  null != h ? (0, t.jsx)("div", { className: i()(eO.Ge, y && eO.$p), children: h }) : null,
              ],
          })
        : null;
}
var eU = n(453430);
let eW = {
        project: w.default.W0eQfN,
        permissions: w.default.mfJiDj,
        app: w.default.vPbIHe,
        secrets: w.default.vDpCPU,
        linked: w.default.fBEHdq,
    },
    e$ = { project: "project", permissions: "permissions", app: "app", secrets: "app", linked: "linked" },
    eH = [],
    eV = new Set();
function eq(e) {
    let { message: l, announce: n } = e,
        [r] = a.useState(n);
    return (0, t.jsx)(o.E, {
        variant: "body-sm/normal",
        color: "text-feedback-critical",
        role: r ? "alert" : void 0,
        children: l,
    });
}
function eK(e) {
    let { errors: l, failureKey: n } = e,
        r = l.map((e) => `${n}:${e}`),
        i = r.join("\n"),
        [s, u] = a.useState({ keyList: "", keys: eH, seen: eV });
    return (s.keyList !== i && u({ keyList: i, keys: r, seen: new Set([...s.seen, ...s.keys]) }), 0 === l.length)
        ? null
        : (0, t.jsx)("div", {
              className: eU.jc,
              children: l.map((e, l) => (0, t.jsx)(eq, { message: e, announce: !s.seen.has(r[l]) }, r[l])),
          });
}
function eJ(e, l) {
    if (null == l) return;
    let n = e.getBoundingClientRect(),
        t = l.getBoundingClientRect(),
        a = e.offsetWidth > 0 ? n.width / e.offsetWidth : 1,
        r = Number.parseFloat(getComputedStyle(e).scrollPaddingInlineStart),
        i = (Number.isNaN(r) ? 0 : r) * a;
    t.left < n.left + i
        ? (e.scrollLeft -= (n.left + i - t.left) / a)
        : t.right > n.right - i && (e.scrollLeft += (t.right - (n.right - i)) / a);
}
function eQ(e) {
    let { selectedTab: l, children: n } = e,
        r = a.useRef(null);
    return (
        a.useEffect(() => {
            let e = r.current;
            null != e && eJ(e, e.querySelector('[role="tab"][aria-selected="true"]'));
        }, [l]),
        (0, t.jsx)("div", { ref: r, className: eU.OW, onFocus: (e) => eJ(e.currentTarget, e.target), children: n })
    );
}
function eY(e) {
    let {
            projectId: l,
            guildId: n,
            initialTab: r,
            scopeKeys: E,
            note: _,
            notifyAgent: T,
            isPreview: I,
            onSaved: R,
            onOpenChat: M,
            onSubmittingChange: F,
            transitionState: z,
            onClose: D,
        } = e,
        O = (0, s.bG)([y.Ay], () => y.Ay.getProject(l), [l]),
        L = (0, s.bG)([g.Ay], () => "open" === g.Ay.getConnState(l), [l]),
        U = null != O && (0, y.PV)(O),
        W = null != O && (0, y.jf)(O),
        [ee, ea] = a.useState(!1),
        [er, eo] = a.useState(0);
    a.useEffect(() => {
        F?.(ee);
    }, [F, ee]);
    let ec = a.useCallback(async () => {
            ee || (await D());
        }, [D, ee]),
        ed = a.useRef(!1),
        em = a.useCallback((e) => {
            ed.current
                ? (0, u.A)({
                      title: C.intl.string(C.t.pvRCSu),
                      subtitle: C.intl.string(C.t.DRi46S),
                      confirmText: C.intl.string(C.t["6GQDFu"]),
                      cancelText: C.intl.string(C.t.DmDzZB),
                      variant: "critical",
                      onConfirm: e,
                  })
                : e();
        }, []),
        ep = a.useCallback(
            (e) => {
                em(() => {
                    var n;
                    ((n = e.name),
                        (0, g.ensureConnection)(l),
                        (0, g.dv)(l, C.intl.formatToPlainString(w.default.Qzbwab, { view: n })),
                        null != M ? M() : (0, $.A)(l),
                        D());
                });
            },
            [em, D, M, l],
        ),
        ef = (function (e, l) {
            let {
                    readOnly: n = !1,
                    locked: r = !1,
                    onAddAppChannel: i,
                } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
                {
                    iconURL: u,
                    description: c,
                    liveReload: d,
                    name: m,
                    nameError: p,
                    nameChanged: f,
                    sharingMode: h,
                    sharingOptions: g,
                    canChangeSharing: j,
                    supportsVisibility: v,
                    saving: x,
                    saveError: b,
                    canSave: S,
                    handleIconChange: A,
                    handleNameChange: k,
                    handleDescriptionChange: N,
                    handleSharingModeChange: E,
                    handleLiveReloadChange: _,
                    submit: T,
                } = (0, eC.A)(e, l, "without_collaboration", { saveTimeoutMs: 15e3 }),
                I = x || n || r,
                R = (0, eb.AJ)(e),
                M = (function (e) {
                    let l = (0, eb.GB)(e),
                        [n, t] = a.useState(null),
                        [r, i] = a.useState(!1),
                        [s, u] = a.useState(!1);
                    null == n || null == l || l.pending || n !== l.enabled || (t(null), u(!1));
                    let o = null != l && null != n && n !== l.enabled,
                        c = s || l?.error != null,
                        [d, m] = a.useState(0),
                        p = l?.error != null,
                        [f, h] = a.useState(p);
                    f !== p && (h(p), !p || r || s || m((e) => e + 1));
                    let [g, j] = a.useState(null),
                        v = a.useCallback((e) => {
                            (t(e), u(!1));
                        }, []),
                        x = a.useCallback(async () => {
                            if (!o || null == n) return !0;
                            (i(!0), u(!1));
                            let l = await (0, ex.C$)(e, n);
                            return (i(!1), l ? t(null) : (u(!0), m((e) => e + 1)), l);
                        }, [n, o, e]);
                    return {
                        checked: null == l ? null : o ? n : l.enabled,
                        busy: l?.pending === !0,
                        failed: c,
                        saveFailed: s,
                        failureKey: c ? d : null,
                        shownFailureKey: g,
                        markFailureShown: j,
                        hasEdit: o,
                        saving: r,
                        setChecked: v,
                        submit: x,
                    };
                })(e),
                F = (0, s.bG)([y.Ay], () => y.Ay.getProject(e), [e]),
                z = a.useMemo(
                    () =>
                        g.map((e) => {
                            let { value: l, label: n } = e;
                            return { id: l, value: l, label: n };
                        }),
                    [g],
                ),
                D = v && !R,
                O = D || null != M.checked,
                G = (0, t.jsx)(eu.F, {
                    forceLevel: 2,
                    children: (0, t.jsxs)("div", {
                        className: eO.Mf,
                        children: [
                            n
                                ? (0, t.jsx)(o.E, {
                                      variant: "body-sm/normal",
                                      color: "text-muted",
                                      children: C.intl.string(w.default.s7VnVF),
                                  })
                                : null,
                            R ? (0, t.jsx)(ew.A, { projectId: e }) : null,
                            (0, t.jsx)(P.B, {
                                gap: 16,
                                children: (0, t.jsx)(ev, {
                                    iconURL: u,
                                    onIconChange: A,
                                    name: m,
                                    nameError: p,
                                    onNameChange: k,
                                    description: c,
                                    onDescriptionChange: N,
                                    disabled: I,
                                }),
                            }),
                            (0, t.jsx)(eL, { project: F, onAddAppChannel: n ? void 0 : i, addAppChannelDisabled: I }),
                            O
                                ? (0, t.jsxs)(eG, {
                                      label: C.intl.string(w.default.Rdc7MC),
                                      children: [
                                          D
                                              ? (0, t.jsx)(B.l, {
                                                    selectionMode: "single",
                                                    label: C.intl.string(w.default.jDBYrs),
                                                    options: z,
                                                    value: h ?? void 0,
                                                    disabled: I || !j,
                                                    onSelectionChange: E,
                                                    layout: "horizontal-responsive",
                                                    fullWidth: !0,
                                                    fitContent: !0,
                                                })
                                              : null,
                                          (0, t.jsx)(eS, { edit: M, disabled: n || r }),
                                      ],
                                  })
                                : null,
                            d.available
                                ? (0, t.jsx)(eG, {
                                      label: C.intl.string(w.default["+HIVFh"]),
                                      children: (0, t.jsx)(el.d, {
                                          label: C.intl.string(w.default.JhM1yt),
                                          description: C.intl.string(w.default["1nbSIA"]),
                                          checked: d.checked,
                                          disabled: I,
                                          onChange: _,
                                      }),
                                  })
                                : null,
                        ],
                    }),
                }),
                L = M.saveFailed ? C.intl.string(w.default["9JPr8h"]) : null,
                U = a.useMemo(() => [...new Set([b, L].filter((e) => null != e))], [L, b]),
                W = M.submit,
                $ = a.useCallback(async () => {
                    let [e, l] = await Promise.all([T(), W()]);
                    return e ?? (l ? null : "project");
                }, [T, W]);
            return {
                fields: G,
                canSave: S || (!n && M.hasEdit),
                saving: x || M.saving,
                nameChanged: f,
                saveErrors: U,
                submit: $,
            };
        })(l, O?.guild_id ?? n ?? void 0, { readOnly: !U, locked: ee, onAddAppChannel: ep }),
        eh = (function (e, l) {
            let [n, t] = a.useState(e),
                [r, i] = a.useState(A),
                [u, o] = a.useState(k),
                [c, d] = a.useState(N),
                [m, p] = a.useState(!1),
                [f, h] = a.useState(!1);
            n !== e && (t(e), i(A), o(k), d(N), p(!1), h(!1));
            let g = (0, s.bG)([y.Ay], () => y.Ay.getProject(e)?.guild_id ?? null, [e]);
            a.useEffect(() => {
                l && null != g && "unattempted" === y.Ay.getGuildProjectsFetchState(g) && (0, b.EY)(g);
            }, [l, g]);
            let j = a.useRef(e);
            a.useEffect(() => {
                j.current = e;
            }, [e]);
            let v = (0, s.yK)(
                [y.Ay],
                () =>
                    [
                        ...new Set(
                            [
                                ...y.Ay.getOwnedProjects(),
                                ...y.Ay.getSharedWithMeProjects(),
                                ...y.Ay.getRailProjects(),
                            ].map((e) => e.id),
                        ),
                    ]
                        .filter((l) => l !== e)
                        .sort(),
                [e],
            );
            (a.useEffect(() => {
                if (!l) return;
                let n = !0;
                return (
                    !(async function () {
                        try {
                            let l = await (0, S.k_)(e);
                            if (!n) return;
                            (i(l.callers), d({ live: !0 === l.live, hasPreview: l.has_preview }));
                        } catch {}
                    })(),
                    () => {
                        n = !1;
                    }
                );
            }, [e, l]),
                a.useEffect(() => {
                    if (!l || 0 === v.length) return;
                    let n = !0;
                    return (
                        !(async function () {
                            try {
                                let l = await (0, S.n9)(e, v);
                                n && o(l.targets);
                            } catch {}
                        })(),
                        () => {
                            n = !1;
                        }
                    );
                }, [e, l, v]));
            let x = (0, s.bG)([y.Ay], () => y.Ay.getProject(e), [e]),
                P = (0, s.cf)(
                    [y.Ay],
                    () =>
                        Object.fromEntries(
                            [...r, ...u].map((e) => {
                                let { project_id: l } = e;
                                return [l, y.Ay.getProject(l)];
                            }),
                        ),
                    [r, u],
                ),
                E = a.useMemo(
                    () =>
                        Object.fromEntries(
                            [...r, ...u].map((e) => {
                                let { project_id: l } = e;
                                return [
                                    l,
                                    P[l]?.name ?? C.intl.formatToPlainString(w.default.HHCa93, { projectId: l }),
                                ];
                            }),
                        ),
                    [r, P, u],
                ),
                _ = a.useCallback(
                    async (l, n) => {
                        (p(!1), h(!1));
                        try {
                            await (0, S.Ol)(e, l, { build: n });
                        } catch {
                            return (j.current === e && p(!0), !1);
                        }
                        return (
                            j.current !== e ||
                            (h(!0), i((e) => e.map((e) => (e.project_id === l ? { ...e, build: n } : e))), !0)
                        );
                    },
                    [e],
                ),
                T = a.useCallback(
                    async (l) => {
                        (p(!1), h(!1));
                        try {
                            await (0, S.pc)(e, l);
                        } catch {
                            return (j.current === e && p(!0), !1);
                        }
                        return j.current !== e || (h(!0), i((e) => e.filter((e) => e.project_id !== l)), !0);
                    },
                    [e],
                );
            return {
                name: x?.name ?? C.intl.formatToPlainString(w.default.HHCa93, { projectId: e }),
                project: x ?? null,
                live: c.live,
                hasPreview: c.hasPreview,
                callers: r,
                targets: u,
                projects: P,
                names: E,
                failed: m,
                saved: f,
                setBuild: _,
                remove: T,
            };
        })(l, W),
        eg = (function (e, l) {
            let [n, t] = a.useState({}),
                [r, i] = a.useState(v),
                [s, u] = a.useState(!1),
                [o, c] = a.useState({}),
                { callers: d, setBuild: m, remove: p } = e,
                f = d.flatMap((e) => {
                    let { project_id: l, build: t } = e,
                        a = n[l];
                    return r.has(l) || null == a || a === t ? [] : [{ id: l, build: a }];
                }),
                h = d
                    .filter((e) => {
                        let { project_id: l } = e;
                        return r.has(l);
                    })
                    .map((e) => {
                        let { project_id: l } = e;
                        return l;
                    }),
                g = l && (f.length > 0 || h.length > 0),
                b = Object.fromEntries([
                    ...f.map((e) => {
                        let { id: l, build: n } = e;
                        return [l, n];
                    }),
                    ...h.map((e) => [e, "remove"]),
                ]),
                y = Object.entries(o).some((e) => {
                    let [l, n] = e;
                    return b[l] === n;
                }),
                S = a.useMemo(
                    () => ({
                        ...e,
                        failed: y,
                        callers: d.map((e) => {
                            let l = n[e.project_id];
                            return null == l ? e : { ...e, build: l };
                        }),
                        setBuild: (e, l) => {
                            let n = d.find((l) => l.project_id === e)?.build;
                            return (
                                t((t) => {
                                    let { [e]: a, ...r } = t;
                                    return l === n ? r : { ...r, [e]: l };
                                }),
                                c((l) => x(l, e)),
                                Promise.resolve(!0)
                            );
                        },
                        remove: (e) => (i((l) => new Set(l).add(e)), c((l) => x(l, e)), Promise.resolve(!0)),
                    }),
                    [n, d, y, e],
                );
            return {
                view: S,
                removals: r,
                undoRemove: a.useCallback((e) => {
                    (i((l) => {
                        let n = new Set(l);
                        return (n.delete(e), n);
                    }),
                        c((l) => x(l, e)));
                }, []),
                hasEdits: g,
                saving: s,
                submit: async function () {
                    if (!g) return !0;
                    function e(e, l) {
                        ("remove" === l
                            ? i((l) => new Set([...l].filter((l) => l !== e)))
                            : t((n) => (n[e] === l ? x(n, e) : n)),
                            c((n) => (n[e] === l ? x(n, e) : n)));
                    }
                    (u(!0), c({}));
                    let l = Object.entries(b);
                    try {
                        let n = await Promise.all(
                            l.map((l) => {
                                let [n, t] = l;
                                return (async function (l, n) {
                                    let t = "remove" === n ? p(l) : m(l, n),
                                        a = await (0, j.W)(t);
                                    return a.answered
                                        ? (a.value && e(l, n), a.value)
                                        : ((0, j.a)(t, (t) => {
                                              t && e(l, n);
                                          }),
                                          !1);
                                })(n, t);
                            }),
                        );
                        return (c(Object.fromEntries(l.filter((e, l) => !n[l]))), n.every(Boolean));
                    } finally {
                        u(!1);
                    }
                },
            };
        })(eh, W),
        ej = (function (e) {
            let {
                    guildId: l,
                    requested: n,
                    approved: t,
                    unread: r,
                } = (0, s.cf)(
                    [y.Ay],
                    () => {
                        let l = y.Ay.getProject(e),
                            n = y.Ay.getIntegrationStatus(e);
                        return {
                            guildId: l?.install_scope === "guild" ? (l.guild_id ?? null) : null,
                            requested: n?.approvable_bot_permissions ?? null,
                            approved: n?.approved_bot_permissions ?? null,
                            unread: null != l && null == n,
                        };
                    },
                    [e],
                ),
                {
                    serverName: i,
                    canChange: u,
                    heldFlags: o,
                    everyoneFlags: c,
                } = (0, s.cf)(
                    [y.Ay, J.A, K.A, Q.A],
                    () => {
                        let n = null == l ? null : J.A.getGuild(l),
                            t = y.Ay.getProject(e);
                        return {
                            serverName: n?.name ?? "",
                            canChange: null != n && null != t && Q.A.can(X.xBc.MANAGE_GUILD, n) && (0, Y.k5)(t, n),
                            heldFlags: null == n ? null : Q.A.getGuildPermissions(n),
                            everyoneFlags: null == n ? null : (K.A.getRole(n.id, (0, q.af)(n))?.permissions ?? null),
                        };
                    },
                    [l, e],
                );
            a.useEffect(() => {
                r &&
                    (async function () {
                        try {
                            await (0, b.U1)(e);
                        } catch {}
                    })();
            }, [e, r]);
            let d = a.useMemo(() => {
                    if (null == n || null == t) return null;
                    let e = V.iu(n),
                        l = V.iu(t),
                        a = V.kg(e, l).toString();
                    return (0, Z.V6)(a).map((n) => {
                        let { permission: t, name: a } = n,
                            r = V.iu(t);
                        return {
                            permission: t,
                            name: a,
                            allowed: V.zy(l, r),
                            requested: V.zy(e, r),
                            held: null != o && V.zy(o, r),
                            everyoneHas: null != c && (V.zy(c, r) || V.zy(c, X.xBc.ADMINISTRATOR)),
                        };
                    });
                }, [n, t, o, c]),
                [m, p] = a.useState(null),
                [f, h] = a.useState(!1),
                g = a.useCallback(
                    async (l, n) => {
                        (p(l), h(!1));
                        try {
                            await (0, b.tp)(e, n ? { allow: l } : { deny: l });
                        } catch {
                            h(!0);
                        } finally {
                            p(null);
                        }
                    },
                    [e],
                );
            return (0, s.bG)([y.Ay], () => null != y.Ay.getProject(e), [e]) && null != l && null != d
                ? { settings: d, serverName: i, canChange: u, changing: m, failed: f, setAllowed: g }
                : null;
        })(l),
        ey = (function (e, l) {
            let n = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
                [t, r] = a.useState({}),
                [i, s] = a.useState(!1),
                [u, o] = a.useState(!1),
                c = a.useRef(0),
                d = a.useMemo(
                    () =>
                        null != l && l.canChange
                            ? l.settings.flatMap((e) => {
                                  let { permission: l, allowed: n, held: a } = e,
                                      r = t[l];
                                  return a && null != r && r !== n ? [{ permission: l, allowed: r }] : [];
                              })
                            : [],
                    [t, l],
                ),
                m = l?.settings,
                p = a.useCallback(
                    (e, l) => {
                        let n = m?.find((l) => l.permission === e)?.allowed;
                        (r((t) => {
                            let { [e]: a, ...r } = t;
                            return l === n ? r : { ...r, [e]: l };
                        }),
                            o(!1));
                    },
                    [m],
                ),
                f = a.useMemo(
                    () =>
                        null == l
                            ? null
                            : {
                                  ...l,
                                  settings: l.settings.map((e) => {
                                      let l = t[e.permission];
                                      return null == l || l === e.allowed ? e : { ...e, allowed: l };
                                  }),
                                  changing: i || n ? (d[0]?.permission ?? "saving") : l.changing,
                                  failed: u || l.failed,
                                  setAllowed: p,
                              },
                    [d, t, u, n, l, i, p],
                ),
                h = a.useCallback(async () => {
                    if (0 === d.length) return !0;
                    let l = (e) =>
                        d
                            .filter((l) => l.allowed === e)
                            .reduce((e, l) => V.WQ(e, V.iu(l.permission)), V.BY)
                            .toString();
                    (s(!0), o(!1));
                    let n = ++c.current,
                        a = (0, b.tp)(e, { allow: l(!0), deny: l(!1) });
                    try {
                        if (!(await (0, j.W)(a)).answered)
                            return (
                                (0, j.a)(a, () => {
                                    c.current === n && (r((e) => (e === t ? {} : e)), o(!1));
                                }),
                                o(!0),
                                !1
                            );
                        return (r({}), !0);
                    } catch {
                        return (o(!0), !1);
                    } finally {
                        s(!1);
                    }
                }, [d, t, e]);
            return { view: f, hasEdits: d.length > 0, saving: i, submit: h };
        })(l, ej, ee),
        eA = ey.view,
        [ek, eN] = a.useState(null);
    return (0, t.jsx)(et.A, {
        projectId: l,
        scopeKeys: E,
        note: _,
        notifyAgent: T,
        isPreview: I,
        onSaved: R,
        locked: ee,
        saveTimeoutMs: 15e3,
        children: (e) => {
            let l,
                n = [];
            (null != O && n.push("project"),
                null != eA && eA.settings.length > 0 && n.push("permissions"),
                e.loaded && e.valueCount > 0 && n.push("app"),
                e.secretCount > 0 && n.push("secrets"),
                (eh.callers.length > 0 || eh.targets.length > 0) && n.push("linked"));
            let a = [ek, r].find((e) => null != e && n.includes(e)) ?? n[0],
                s = e.isScoped,
                u = ee || (U && ef.saving) || e.saving || ey.saving || eg.saving,
                g = {
                    appCanSave: e.canSave,
                    projectCanSave: !s && U && ef.canSave,
                    permissionsCanSave: !s && ey.hasEdits,
                    linkedCanSave: !s && eg.hasEdits,
                },
                j = (function (e) {
                    let {
                        appCanSave: l,
                        appInvalid: n,
                        projectCanSave: t,
                        permissionsCanSave: a = !1,
                        linkedCanSave: r = !1,
                    } = e;
                    return !n && (l || t || a || r);
                })({ ...g, appInvalid: e.invalid });
            ed.current = Object.values(g).some(Boolean);
            let v = {
                    project: !s && U ? ef.saveErrors : eH,
                    permissions: s || eA?.failed !== !0 ? eH : [C.intl.string(w.default["e/Ront"])],
                    app: null != e.saveError ? [e.saveError] : eH,
                    linked: !s && eg.view.failed ? [C.intl.string(w.default.dIEOrl)] : eH,
                },
                x = s ? "app" : null != a ? e$[a] : null;
            function b(l) {
                switch (l) {
                    case "project":
                        return ef.fields;
                    case "permissions":
                        return null != eA ? (0, t.jsx)(en, { permissions: eA }) : null;
                    case "app":
                        return e.fields;
                    case "secrets":
                        return e.secretFields;
                    case "linked":
                        return (0, t.jsx)(G, {
                            linkedApps: eg.view,
                            removals: eg.removals,
                            onUndoRemove: eg.undoRemove,
                            disabled: u,
                            onOpenSettings: (e) =>
                                em(() => {
                                    (D(), (0, es.A)(e, { initialTab: "linked" }));
                                }),
                        });
                }
            }
            let y = s ? (0, H.OF)(O?.name) : C.intl.string(w.default.I2XSKe);
            return (
                (l = s
                    ? e.fields
                    : null == a
                      ? L
                          ? (0, t.jsx)(o.E, {
                                variant: "body-sm/normal",
                                color: "text-muted",
                                children: C.intl.string(w.default.lJJayk),
                            })
                          : (0, t.jsx)("div", { className: eU.Lq, children: (0, t.jsx)(c.y, {}) })
                      : n.length < 2
                        ? b(a)
                        : (0, t.jsx)(d.V.Panel, {
                              id: a,
                              className: eU.SZ,
                              "aria-label": C.intl.string(eW[a]),
                              children: b(a),
                          })),
                (0, t.jsx)("form", {
                    onSubmit: async function (l) {
                        let t;
                        if ((l.preventDefault(), !j || u)) {
                            e.invalid && n.includes("app") && eN("app");
                            return;
                        }
                        (ea(!0), eo((e) => e + 1));
                        try {
                            t = await (async function (e) {
                                let {
                                    appInvalid: l,
                                    submitApp: n,
                                    submitProject: t,
                                    submitPermissions: a = null,
                                    submitLinked: r = null,
                                } = e;
                                if (l) return { saved: !1, failedTab: "app" };
                                let [i, s, u, o] = await Promise.all([t?.() ?? null, a?.() ?? !0, n(), r?.() ?? !0]);
                                return null != i
                                    ? { saved: !1, failedTab: i }
                                    : s
                                      ? u
                                          ? o
                                              ? { saved: !0 }
                                              : { saved: !1, failedTab: "linked" }
                                          : { saved: !1, failedTab: "app" }
                                      : { saved: !1, failedTab: "permissions" };
                            })({
                                appInvalid: e.invalid,
                                submitApp: e.submit,
                                submitProject: s || !U ? null : ef.submit,
                                submitPermissions: s ? null : ey.submit,
                                submitLinked: s ? null : eg.submit,
                            });
                        } catch (e) {
                            throw (ea(!1), e);
                        }
                        if (t.saved) return void (await D());
                        ea(!1);
                        let r = t.failedTab;
                        "app" === r
                            ? "secrets" !== a && eN(n.includes("app") ? "app" : "secrets")
                            : eN("permissions" === r || "linked" === r ? r : "project");
                    },
                    noValidate: s,
                    children: (0, t.jsx)(m.d, {
                        transitionState: z,
                        onClose: ec,
                        "aria-label": y,
                        size: "lg",
                        children: (0, t.jsx)("div", {
                            className: i()(eU.Zp, { [eU.Kb]: !s }),
                            children: (0, t.jsxs)("div", {
                                className: eU.iW,
                                children: [
                                    (0, t.jsxs)("div", {
                                        className: eU.wx,
                                        children: [
                                            (0, t.jsxs)("div", {
                                                className: eU.DD,
                                                children: [
                                                    (0, t.jsx)(p.D, {
                                                        variant: "heading-lg/medium",
                                                        color: "text-strong",
                                                        children: y,
                                                    }),
                                                    null != e.progress
                                                        ? (0, t.jsx)(o.E, {
                                                              variant: "body-sm/normal",
                                                              color: "text-subtle",
                                                              children: C.intl.formatToPlainString(
                                                                  w.default.hoevP8,
                                                                  e.progress,
                                                              ),
                                                          })
                                                        : null,
                                                ],
                                            }),
                                            (0, t.jsx)(f.s_, {}),
                                        ],
                                    }),
                                    !s && null != a && n.length >= 2
                                        ? (0, t.jsx)(eQ, {
                                              selectedTab: a,
                                              children: (0, t.jsx)(d.V, {
                                                  className: eU.$H,
                                                  selectedItem: a,
                                                  type: "top",
                                                  onItemSelect: eN,
                                                  "aria-label": C.intl.string(w.default["2dtUiI"]),
                                                  children: n.map((e) =>
                                                      (0, t.jsx)(
                                                          d.V.Item,
                                                          { id: e, children: C.intl.string(eW[e]) },
                                                          e,
                                                      ),
                                                  ),
                                              }),
                                          })
                                        : null,
                                    (0, t.jsx)(ei, { className: eU.rf, children: l }, s ? "scoped" : a),
                                    (0, t.jsxs)("footer", {
                                        className: eU.qr,
                                        children: [
                                            (0, t.jsx)(eK, { errors: null != x ? v[x] : eH, failureKey: `${er}:${x}` }),
                                            s
                                                ? (0, t.jsx)(o.E, {
                                                      variant: "body-sm/normal",
                                                      color: e.statusIsError ? "text-feedback-critical" : "text-muted",
                                                      role: "status",
                                                      lineClamp: 2,
                                                      children: e.status,
                                                  })
                                                : null,
                                            (0, t.jsxs)("div", {
                                                className: s ? eU.o1 : eU.Xu,
                                                children: [
                                                    (0, t.jsx)(h.$, {
                                                        text: C.intl.string(s ? C.t["ETE/oC"] : C.t.cpT0Cq),
                                                        variant: "secondary",
                                                        onClick: D,
                                                        disabled: u,
                                                        fullWidth: !s,
                                                    }),
                                                    (0, t.jsx)(h.$, {
                                                        text: C.intl.string(s ? w.default.A7dQd9 : C.t["R3BPH+"]),
                                                        variant: "primary",
                                                        type: "submit",
                                                        loading: u,
                                                        disabled: !j,
                                                        fullWidth: !s,
                                                        autoFocus: !0,
                                                    }),
                                                ],
                                            }),
                                        ],
                                    }),
                                ],
                            }),
                        }),
                    }),
                })
            );
        },
    });
}
