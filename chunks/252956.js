(n.d(l, { default: () => e5 }), n(321073));
var t = n(477900),
    a = n(582128),
    i = n(503698),
    s = n.n(i),
    r = n(855986),
    u = n(314116),
    c = n(834730),
    o = n(289873),
    d = n(761508),
    p = n(234103),
    h = n(534514),
    m = n(20742),
    f = n(43990),
    v = n(596556),
    g = n(536593);
let j = new Set();
function b(e, l) {
    if (!(l in e)) return e;
    let { [l]: n, ...t } = e;
    return t;
}
var x = n(233470),
    y = n(260498),
    C = n(360047),
    S = n(258576),
    w = n(146587);
let A = [],
    k = [],
    N = { live: !1, hasPreview: !0 };
var P = n(331322),
    E = n(265872),
    _ = n(165862),
    I = n(477782),
    R = n(866665),
    T = n(408278),
    M = n(365199),
    F = n(691885),
    B = n(762026),
    z = n(700915),
    G = n(985965),
    D = n(843313);
function L(e) {
    let { linkedApps: l, onOpenSettings: n, removals: a, onUndoRemove: i, disabled: s } = e,
        { callers: r, targets: u, projects: o, names: d, saved: p, setBuild: h, remove: m } = l;
    return (0, t.jsx)("div", {
        className: D.Mf,
        children: (0, t.jsxs)(P.B, {
            gap: 24,
            children: [
                r.length > 0
                    ? (0, t.jsxs)(P.B, {
                          gap: 8,
                          children: [
                              (0, t.jsx)("h3", {
                                  className: D.Gf,
                                  children: (0, t.jsx)(c.E, {
                                      variant: "body-xs/semibold",
                                      color: "text-muted",
                                      tag: "span",
                                      children: w.intl.formatToPlainString(S.default.uLPdNT, { name: l.name }),
                                  }),
                              }),
                              r.map((e) =>
                                  (0, t.jsx)(
                                      O,
                                      {
                                          caller: e,
                                          sides: (0, B.cL)(l, e),
                                          project: o[e.project_id],
                                          targetProject: l.project,
                                          name: d[e.project_id],
                                          removing: a.has(e.project_id),
                                          disabled: s,
                                          onBuildChange: (l) => h(e.project_id, l),
                                          onRemove: () => m(e.project_id),
                                          onUndoRemove: () => i(e.project_id),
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
                                  className: D.Gf,
                                  children: (0, t.jsx)(c.E, {
                                      variant: "body-xs/semibold",
                                      color: "text-muted",
                                      tag: "span",
                                      children: w.intl.formatToPlainString(S.default.L3Bf1s, { name: l.name }),
                                  }),
                              }),
                              u.map((e) =>
                                  (0, t.jsx)(
                                      V,
                                      {
                                          target: e,
                                          sides: (0, B.cs)(l, e),
                                          project: o[e.project_id],
                                          callerProject: l.project,
                                          disabled: s,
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
                    children: p
                        ? (0, t.jsx)(c.E, {
                              variant: "body-sm/normal",
                              color: "text-muted",
                              children: w.intl.string(S.default["/d6saK"]),
                          })
                        : null,
                }),
            ],
        }),
    });
}
function O(e) {
    let {
            caller: l,
            sides: n,
            project: i,
            targetProject: s,
            name: r,
            removing: u,
            disabled: o,
            onBuildChange: d,
            onRemove: p,
            onUndoRemove: h,
        } = e,
        m = a.useRef(null),
        v = w.intl.formatToPlainString(S.default.bzMlmh, { name: n.caller }),
        g = (0, B.Sj)(n, l.build),
        j = (0, B.xP)(l.purpose);
    return (0, t.jsxs)("div", {
        className: D.nf,
        children: [
            (0, t.jsxs)("div", {
                className: D.nM,
                children: [
                    (0, t.jsx)("div", {
                        className: D.UU,
                        children: (0, t.jsx)(z.A, {
                            caller: n.caller,
                            target: n.target,
                            callerProject: i,
                            targetProject: s,
                            flow: l.flow ?? null,
                        }),
                    }),
                    u
                        ? (0, t.jsx)(f.$, {
                              size: "sm",
                              variant: "secondary",
                              text: w.intl.string(w.t.KyUKhT),
                              disabled: o,
                              onClick: h,
                          })
                        : (0, t.jsx)(E.Y, {
                              targetElementRef: m,
                              position: "bottom",
                              align: "right",
                              animation: E.Y.Animation.NONE,
                              renderPopout: (e) => {
                                  let { closePopout: n } = e;
                                  return (0, t.jsx)(_.W, {
                                      "data-menu-migrated": !0,
                                      navId: `conjure-linked-app-${l.project_id}`,
                                      "aria-label": v,
                                      onClose: n,
                                      onSelect: n,
                                      children: (0, t.jsx)(I.rX, {
                                          children: (0, t.jsx)(I.Dr, {
                                              id: "remove",
                                              color: "danger",
                                              label: w.intl.string(S.default.bN1S9T),
                                              action: p,
                                          }),
                                      }),
                                  });
                              },
                              children: (e, l) => {
                                  let { onClick: n } = e,
                                      { isShown: a } = l;
                                  return (0, t.jsx)("div", {
                                      ref: m,
                                      className: D.hZ,
                                      children: (0, t.jsx)(R.m, {
                                          text: v,
                                          children: (0, t.jsx)(T.K, {
                                              icon: M.MoreHorizontalIcon,
                                              size: "sm",
                                              variant: "icon-only",
                                              "aria-label": v,
                                              "aria-haspopup": "menu",
                                              "aria-expanded": a,
                                              disabled: o,
                                              onClick: n,
                                          }),
                                      }),
                                  });
                              },
                          }),
                ],
            }),
            (0, t.jsxs)("div", {
                className: D.zH,
                children: [
                    null != j ? (0, t.jsx)(G.A, { purpose: j }) : null,
                    u
                        ? (0, t.jsx)(c.E, {
                              variant: "body-sm/normal",
                              color: "text-feedback-critical",
                              children: w.intl.formatToPlainString(S.default.KdWkms, { name: r }),
                          })
                        : null != g
                          ? (0, t.jsxs)("div", {
                                className: D.W0,
                                children: [
                                    null != g.preview
                                        ? (0, t.jsx)(W, { setting: g.preview, disabled: o, onBuildChange: d })
                                        : null,
                                    (0, t.jsx)(W, { setting: g.live, disabled: o, onBuildChange: d }),
                                ],
                            })
                          : null,
                    u || g?.note == null
                        ? null
                        : (0, t.jsx)(c.E, { variant: "body-sm/normal", color: "text-muted", children: g.note }),
                ],
            }),
        ],
    });
}
function W(e) {
    let { setting: l, disabled: n, onBuildChange: a } = e;
    return (0, t.jsxs)(t.Fragment, {
        children: [
            (0, t.jsx)(c.E, { variant: "body-sm/normal", color: "text-default", className: D.px, children: l.label }),
            (0, t.jsx)("div", {
                className: D.Lt,
                children: (0, t.jsx)(F.l, {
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
function V(e) {
    let { target: l, sides: n, project: a, callerProject: i, disabled: s, onOpen: r } = e,
        u = (0, B.xP)(l.purpose),
        o = (0, B.ft)(n, l.build),
        d = null != a && (0, y.jf)(a);
    return (0, t.jsxs)("div", {
        className: D.nf,
        children: [
            (0, t.jsxs)("div", {
                className: D.nM,
                children: [
                    (0, t.jsx)("div", {
                        className: D.UU,
                        children: (0, t.jsx)(z.A, {
                            caller: n.caller,
                            target: n.target,
                            callerProject: i,
                            targetProject: a,
                            flow: l.flow ?? null,
                        }),
                    }),
                    d
                        ? (0, t.jsx)(f.$, {
                              size: "sm",
                              variant: "secondary",
                              text: w.intl.formatToPlainString(S.default.DfBXSF, { target: n.target }),
                              disabled: s,
                              onClick: r,
                          })
                        : null,
                ],
            }),
            (0, t.jsxs)("div", {
                className: D.zH,
                children: [
                    null != u ? (0, t.jsx)(G.A, { purpose: u }) : null,
                    null != o
                        ? (0, t.jsx)(c.E, { variant: "body-sm/normal", color: "text-subtle", children: o })
                        : null,
                ],
            }),
        ],
    });
}
var U = n(381991),
    $ = n(44252),
    H = n(136722),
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
        permissions: { settings: l, canChange: n, changing: i, setAllowed: s },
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
                                        ? w.intl.string(w.t.nOtPMM)
                                        : !e.allowed && e.everyoneHas
                                          ? w.intl.string(S.default["qJ/3eC"])
                                          : e.requested
                                            ? void 0
                                            : w.intl.string(S.default["Y1cUP+"]),
                                checked: e.allowed,
                                disabled: !n || !e.held || null != i,
                                onChange: (l) => s(e.permission, l),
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
    ei = n(132581);
function es(e) {
    let { children: l, className: n } = e,
        i = a.useRef(null),
        r = a.useRef(null),
        [u, c] = a.useState(!1);
    return (
        a.useEffect(() => {
            let e = i.current?.getScrollerNode(),
                l = r.current;
            if (null == e || null == l) return;
            let n = new IntersectionObserver(
                (e) => {
                    let [l] = e;
                    return c(l?.isIntersecting === !1);
                },
                { root: e },
            );
            return (n.observe(l), () => n.disconnect());
        }, []),
        (0, t.jsxs)(t.Fragment, {
            children: [
                (0, t.jsxs)(ea.Ch, {
                    ref: i,
                    className: s()(ei.XG, n),
                    disableFocusRingScope: !0,
                    children: [(0, t.jsx)("div", { className: ei.Qs, children: l }), (0, t.jsx)("div", { ref: r })],
                }),
                (0, t.jsx)("div", { className: s()(ei.Rv, { [ei.a0]: u }), "aria-hidden": !0 }),
            ],
        })
    );
}
var er = n(616334),
    eu = n(707554),
    ec = n(750943),
    eo = n(22231),
    ed = n(95477),
    ep = n(103557),
    eh = n(946274);
n(951178);
var em = n(535466),
    ef = n(154600);
function ev(e) {
    let { iconURL: l, disabled: n, onChange: i, onError: r } = e,
        u = a.useRef(null),
        c = null == l;
    return (0, t.jsxs)("div", {
        className: ef.iA,
        children: [
            (0, t.jsx)("button", {
                type: "button",
                className: s()(ef.Vs, { [ef.A6]: c }),
                "aria-label": w.intl.string(c ? w.t["MsUY/S"] : w.t["6yrpFR"]),
                disabled: n,
                onClick: () => u.current?.activateUploadDialogue(),
                children: c
                    ? (0, t.jsx)(ec.ImagePlusIcon, { size: "md", color: "currentColor" })
                    : (0, t.jsxs)(t.Fragment, {
                          children: [
                              (0, t.jsx)("img", { className: ef.uP, src: l, alt: "" }),
                              (0, t.jsx)("span", {
                                  className: ef.Jx,
                                  children: (0, t.jsx)(eo.PencilIcon, {
                                      size: "custom",
                                      width: 20,
                                      height: 20,
                                      color: "currentColor",
                                  }),
                              }),
                          ],
                      }),
            }),
            (0, t.jsx)(eh.Ay, {
                ref: u,
                className: ef.Fg,
                multiple: !1,
                filters: [{ name: w.intl.string(w.t["Sp2NF+"]), extensions: em.En }],
                maxFileSizeBytes: em.Q0,
                onChange: (e) => {
                    (r(null), i(e));
                },
                onFileSizeError: () => r(w.intl.string(S.default.ZTAAMc)),
                "aria-hidden": !0,
            }),
        ],
    });
}
function eg(e, l, n) {
    e.style.setProperty(
        "--custom-app-icon-size",
        `${(function (e, l) {
            let n = l.offsetHeight;
            for (let t = l; null != t && t !== e; t = t.offsetParent) n += t.offsetTop;
            return n;
        })(l, n)}px`,
    );
}
function ej(e) {
    let l,
        n,
        {
            iconURL: i,
            onIconChange: s,
            name: r,
            nameError: u,
            onNameChange: o,
            description: d,
            onDescriptionChange: p,
            disabled: h = !1,
        } = e,
        [m, f] = a.useState(null),
        { rowRef: v, fieldRef: g } =
            ((l = a.useRef(null)),
            (n = a.useRef(null)),
            a.useLayoutEffect(() => {
                let e = l.current,
                    t = n.current,
                    a = t?.querySelector("input")?.parentElement;
                if (null == e || null == t || null == a) return;
                eg(e, t, a);
                let i = new ResizeObserver(() => eg(e, t, a));
                return (i.observe(t), i.observe(a), () => i.disconnect());
            }, []),
            { rowRef: l, fieldRef: n });
    return (0, t.jsxs)(t.Fragment, {
        children: [
            (0, t.jsxs)(P.B, {
                gap: 8,
                children: [
                    (0, t.jsxs)("div", {
                        ref: v,
                        className: ef.S7,
                        children: [
                            (0, t.jsx)(ev, { iconURL: i, disabled: h, onChange: s, onError: f }),
                            (0, t.jsx)("div", {
                                ref: g,
                                className: ef.yD,
                                children: (0, t.jsx)(ed.k, {
                                    label: w.intl.string(S.default.GWBCF9),
                                    value: r,
                                    onChange: o,
                                    error: u,
                                    maxLength: 128,
                                    disabled: h,
                                    fullWidth: !0,
                                }),
                            }),
                        ],
                    }),
                    null != m
                        ? (0, t.jsx)(c.E, {
                              variant: "body-xs/normal",
                              color: "text-feedback-critical",
                              "aria-live": "polite",
                              children: m,
                          })
                        : null,
                ],
            }),
            (0, t.jsx)(ep.f, {
                label: w.intl.string(S.default.ynaGa1),
                placeholder: w.intl.string(S.default["I+3UTL"]),
                value: d,
                onChange: p,
                maxLength: 400,
                disabled: h,
            }),
        ],
    });
}
var eb = n(821759),
    ex = n(838117);
function ey(e) {
    let { announce: l, onShown: n } = e,
        [i] = a.useState(l);
    return (
        a.useEffect(n, [n]),
        (0, t.jsx)(c.E, {
            variant: "body-sm/normal",
            color: "text-feedback-critical",
            role: i ? "alert" : void 0,
            children: w.intl.string(S.default["UU+oef"]),
        })
    );
}
function eC(e) {
    let { edit: l, disabled: n = !1 } = e,
        { failureKey: i, shownFailureKey: s, markFailureShown: r } = l,
        u = a.useCallback(() => {
            null != i && r(i);
        }, [i, r]);
    return null == l.checked
        ? null
        : (0, t.jsxs)(P.B, {
              gap: 8,
              children: [
                  (0, t.jsx)(el.d, {
                      label: w.intl.string(S.default.S6LZWc),
                      description: w.intl.string(S.default["rA1uk/"]),
                      checked: l.checked,
                      disabled: n || l.busy || l.saving,
                      onChange: l.setChecked,
                  }),
                  null != i ? (0, t.jsx)(ey, { announce: i !== s, onShown: u }, i) : null,
              ],
          });
}
var eS = n(407431),
    ew = n(87594),
    eA = n(722701),
    ek = n(811587),
    eN = n(959508),
    eP = n(912561),
    eE = n(29790),
    e_ = n(782909);
let eI = {};
var eR = n(323384),
    eT = n(805251),
    eM = n(78921),
    eF = n(689140);
function eB(e) {
    let { viewRows: l, includes: n, addableAppChannelViews: a, onAddAppChannel: i, addAppChannelDisabled: s = !1 } = e;
    if (0 === l.length && 0 === n.length) return null;
    let r = l.filter((e) => e.missing);
    return (0, t.jsxs)(t.Fragment, {
        children: [
            (0, t.jsxs)(ez, {
                children: [
                    l.map((e) =>
                        (0, t.jsx)(
                            eG,
                            {
                                row: e,
                                onAddAppChannel: null != i && a?.has(e.view) ? i : void 0,
                                addAppChannelDisabled: s,
                            },
                            `view:${e.view}`,
                        ),
                    ),
                    n.map((e) => (0, t.jsx)(eD, { icon: eM.P[e.icon], label: e.label, isNew: e.isNew }, e.key)),
                ],
            }),
            r.length > 0
                ? (0, t.jsx)(c.E, {
                      variant: "body-sm/normal",
                      color: "text-feedback-critical",
                      role: "alert",
                      children: w.intl.formatToPlainString(S.default.Z36A4Q, {
                          views: r.map((e) => e.name).join(", "),
                      }),
                  })
                : null,
        ],
    });
}
function ez(e) {
    let { children: l } = e;
    return (0, t.jsx)("ul", { className: eF.Ge, children: l });
}
function eG(e) {
    let { row: l, onAddAppChannel: n, addAppChannelDisabled: a } = e;
    return l.missing
        ? (0, t.jsx)(eD, {
              icon: eR.AppsIcon,
              label: w.intl.formatToPlainString(S.default.qRfT8T, { view: l.name }),
              invalid: !0,
              detail: l.channels.map((e) => `#${e}`).join(", "),
          })
        : 0 === l.channels.length
          ? (0, t.jsx)(eD, {
                icon: eR.AppsIcon,
                label: l.name,
                action:
                    null != n
                        ? (0, t.jsx)(f.$, {
                              type: "button",
                              variant: "secondary",
                              size: "sm",
                              text: w.intl.string(S.default["3g7BVY"]),
                              "aria-label": w.intl.formatToPlainString(S.default.hO48cB, { view: l.name }),
                              disabled: a,
                              onClick: () => n(l),
                          })
                        : void 0,
            })
          : (0, t.jsx)(eD, {
                icon: eR.AppsIcon,
                label: l.channels.join(", "),
                kind: w.intl.string(S.default.xI4N6Q),
                isNew: l.createsChannel,
            });
}
function eD(e) {
    let { icon: l, label: n, isNew: a = !1, invalid: i = !1, kind: s, detail: r, action: u } = e;
    return (0, t.jsxs)("li", {
        className: eF.nM,
        children: [
            (0, t.jsx)(l, { size: "refresh_sm", color: "currentColor", className: eF.aL, "aria-hidden": !0 }),
            (0, t.jsx)("div", {
                className: eF.xZ,
                children: (0, t.jsx)(c.E, {
                    variant: "body-md/medium",
                    color: i ? "text-feedback-critical" : "text-default",
                    lineClamp: 1,
                    children: n,
                }),
            }),
            null != s
                ? (0, t.jsx)("div", {
                      className: eF.Ji,
                      children: (0, t.jsx)(c.E, { variant: "body-xs/normal", color: "text-subtle", children: s }),
                  })
                : null,
            null != r && "" !== r
                ? (0, t.jsx)("div", {
                      className: eF.qn,
                      children: (0, t.jsx)(c.E, {
                          variant: "body-sm/normal",
                          color: "text-subtle",
                          lineClamp: 1,
                          children: r,
                      }),
                  })
                : null,
            a
                ? (0, t.jsx)("div", {
                      className: eF._V,
                      children: (0, t.jsx)(eT.E, { type: "new", variant: "primary" }),
                  })
                : null,
            null != u ? (0, t.jsx)("div", { className: eF.vX, children: u }) : null,
        ],
    });
}
var eL = n(734057),
    eO = n(984782);
n(647193);
let eW = new Set();
var eV = n(60597);
function eU(e) {
    let { label: l, children: n } = e,
        i = a.useId();
    return (0, t.jsxs)("div", {
        role: "group",
        "aria-labelledby": i,
        className: eV.uW,
        children: [(0, t.jsx)(h.D, { id: i, variant: "body-sm/medium", color: "text-subtle", children: l }), n],
    });
}
function e$(e) {
    let l,
        n,
        i,
        u,
        c,
        o,
        d,
        p,
        h,
        { project: m, rows: f, onAddAppChannel: v, addAppChannelDisabled: g } = e,
        {
            viewRows: j,
            includes: b,
            addableAppChannelViews: x,
        } = ((l = m?.id),
        (n = (0, r.bG)([eA.A], () => (null != l ? eA.A.getPublishStatus(l) : null), [l])),
        (i = n?.views ?? null),
        (u = i?.mounts.appChannels),
        (c = (0, r.cf)(
            [eL.A],
            () =>
                Object.fromEntries(
                    (u ?? []).map((e) => {
                        let { id: l } = e;
                        return [l, eL.A.getChannel(l)?.name];
                    }),
                ),
            [u],
        )),
        (d =
            null !=
            (o = a.useMemo(() => {
                if (null == m || null == n || null == i) return null;
                let e = (0, eE.$0)(i, {
                    personal: "user" === m.install_scope,
                    live: (0, ek.l)(n.publishState),
                    channelName: (e) => c[e],
                    buildAppChannels: n.previewAppChannels,
                });
                return (0, eE.zw)(e, i.views, i.mounts.appChannels).map((e) => ({
                    ...e,
                    createsChannel: !1,
                    appChannels: e.appChannels.map((e) => ({ ...e, creates: !1 })),
                }));
            }, [m, n, i, c]))),
        (p = a.useMemo(() => {
            if (null == m) return [];
            let e = (0, eO.Dy)(m, n, null);
            return d ? (0, eO.Ig)(e) : e;
        }, [m, n, d])),
        (h = a.useMemo(() => {
            if (null == m || "user" === m.install_scope || null == o) return eW;
            let e = i?.newViewChannels ?? [],
                l = new Set(
                    e.map((e) => {
                        let { view: l } = e;
                        return l;
                    }),
                ),
                n = new Set(o.filter((e) => e.appChannels.length > 0).map((e) => e.view)),
                t = e.filter((e) => {
                    let { view: l } = e;
                    return !n.has(l);
                }).length;
            if (o.reduce((e, l) => e + l.appChannels.length, 0) + t >= 5) return eW;
            let a = o.filter((e) => !e.missing && 0 === e.channels.length && !l.has(e.view)).map((e) => e.view);
            return a.length > 0 ? new Set(a) : eW;
        }, [m, o, i])),
        { viewRows: o ?? [], includes: p, addableAppChannelViews: h }),
        y = j.length > 0 || b.length > 0;
    return y || null != f
        ? (0, t.jsxs)(eU, {
              label: w.intl.string(S.default.UnSVli),
              children: [
                  (0, t.jsx)(eB, {
                      viewRows: j,
                      includes: b,
                      addableAppChannelViews: x,
                      onAddAppChannel: v,
                      addAppChannelDisabled: g,
                  }),
                  null != f ? (0, t.jsx)("div", { className: s()(eV.Ge, y && eV.$p), children: f }) : null,
              ],
          })
        : null;
}
function eH(e) {
    let { placement: l, disabled: n } = e;
    return (0, t.jsxs)(t.Fragment, {
        children: [
            (0, t.jsx)(eq, {
                label: w.intl.string(S.default["v/8/7j"]),
                description: w.intl.string(S.default.gb76h3),
                placement: l,
                view: l.draft.activity,
                onView: l.setActivity,
                onSwitch: l.setLaunchable,
                disabled: n,
            }),
            l.personal
                ? null
                : (0, t.jsx)(eq, {
                      label: w.intl.string(S.default.N2EkbR),
                      description: w.intl.string(S.default["WSf+pc"]),
                      placement: l,
                      view: l.draft.voiceChannel,
                      onView: l.setVoiceChannel,
                      onSwitch: l.setPinnableInVoice,
                      disabled: n,
                  }),
        ],
    });
}
function eq(e) {
    let { label: l, description: n, placement: a, view: i, onView: s, onSwitch: r, disabled: u } = e;
    if (a.views.length < 2)
        return (0, t.jsx)(el.d, { label: l, description: n, checked: null != i, disabled: u, onChange: r });
    let c = (0, e_.q)(a, i);
    return (0, t.jsx)(F.l, {
        selectionMode: "single",
        label: l,
        description: n,
        options: c.map((e) => {
            let { id: l, label: n } = e;
            return { id: l, value: l, label: n };
        }),
        value: c.find((e) => e.value === i)?.id,
        disabled: u,
        onSelectionChange: (e) => s(c.find((l) => l.id === e)?.value ?? null),
        layout: "horizontal-responsive",
        fullWidth: !0,
        fitContent: !0,
    });
}
var eK = n(453430);
let eJ = {
        project: S.default.W0eQfN,
        permissions: S.default.mfJiDj,
        app: S.default.vPbIHe,
        secrets: S.default.vDpCPU,
        linked: S.default.fBEHdq,
    },
    eQ = { project: "project", permissions: "permissions", app: "app", secrets: "app", linked: "linked" },
    eY = [],
    eZ = new Set();
function eX(e) {
    let { message: l, announce: n } = e,
        [i] = a.useState(n);
    return (0, t.jsx)(c.E, {
        variant: "body-sm/normal",
        color: "text-feedback-critical",
        role: i ? "alert" : void 0,
        children: l,
    });
}
function e0(e) {
    let { errors: l, failureKey: n } = e,
        i = l.map((e) => `${n}:${e}`),
        s = i.join("\n"),
        [r, u] = a.useState({ keyList: "", keys: eY, seen: eZ });
    return (r.keyList !== s && u({ keyList: s, keys: i, seen: new Set([...r.seen, ...r.keys]) }), 0 === l.length)
        ? null
        : (0, t.jsx)("div", {
              className: eK.jc,
              children: l.map((e, l) => (0, t.jsx)(eX, { message: e, announce: !r.seen.has(i[l]) }, i[l])),
          });
}
function e1(e, l) {
    if (null == l) return;
    let n = e.getBoundingClientRect(),
        t = l.getBoundingClientRect(),
        a = e.offsetWidth > 0 ? n.width / e.offsetWidth : 1,
        i = Number.parseFloat(getComputedStyle(e).scrollPaddingInlineStart),
        s = (Number.isNaN(i) ? 0 : i) * a;
    t.left < n.left + s
        ? (e.scrollLeft -= (n.left + s - t.left) / a)
        : t.right > n.right - s && (e.scrollLeft += (t.right - (n.right - s)) / a);
}
function e2(e) {
    let { selectedTab: l, children: n } = e,
        i = a.useRef(null);
    return (
        a.useEffect(() => {
            let e = i.current;
            null != e && e1(e, e.querySelector('[role="tab"][aria-selected="true"]'));
        }, [l]),
        (0, t.jsx)("div", { ref: i, className: eK.OW, onFocus: (e) => e1(e.currentTarget, e.target), children: n })
    );
}
function e5(e) {
    let {
            projectId: l,
            guildId: n,
            initialTab: i,
            scopeKeys: E,
            note: _,
            notifyAgent: I,
            isPreview: R,
            onSaved: T,
            onOpenChat: M,
            onSubmittingChange: B,
            transitionState: z,
            onClose: G,
        } = e,
        D = (0, r.bG)([y.Ay], () => y.Ay.getProject(l), [l]),
        O = (0, r.bG)([v.Ay], () => "open" === v.Ay.getConnState(l), [l]),
        W = null != D && (0, y.PV)(D),
        V = null != D && (0, y.jf)(D),
        [ee, ea] = a.useState(!1),
        [ei, ec] = a.useState(0);
    a.useEffect(() => {
        B?.(ee);
    }, [B, ee]);
    let eo = a.useCallback(async () => {
            ee || (await G());
        }, [G, ee]),
        ed = a.useRef(!1),
        ep = a.useCallback((e) => {
            ed.current
                ? (0, u.A)({
                      title: w.intl.string(w.t.pvRCSu),
                      subtitle: w.intl.string(w.t.DRi46S),
                      confirmText: w.intl.string(w.t["6GQDFu"]),
                      cancelText: w.intl.string(w.t.DmDzZB),
                      variant: "critical",
                      onConfirm: e,
                  })
                : e();
        }, []),
        eh = a.useCallback(
            (e) => {
                ep(() => {
                    var n;
                    ((n = e.name),
                        (0, v.ensureConnection)(l),
                        (0, v.dv)(l, w.intl.formatToPlainString(S.default.Qzbwab, { view: n })),
                        null != M ? M() : (0, U.A)(l),
                        G());
                });
            },
            [ep, G, M, l],
        ),
        em = (function (e, l) {
            let {
                    readOnly: n = !1,
                    locked: i = !1,
                    onAddAppChannel: s,
                } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
                {
                    iconURL: u,
                    description: o,
                    liveReload: d,
                    name: p,
                    nameError: h,
                    nameChanged: m,
                    sharingMode: f,
                    sharingOptions: v,
                    canChangeSharing: g,
                    supportsVisibility: j,
                    saving: b,
                    saveError: x,
                    canSave: C,
                    handleIconChange: A,
                    handleNameChange: k,
                    handleDescriptionChange: N,
                    handleSharingModeChange: E,
                    handleLiveReloadChange: _,
                    submit: I,
                } = (0, ew.A)(e, l, "without_collaboration", { saveTimeoutMs: 15e3 }),
                R = b || n || i,
                T = (0, ex.AJ)(e),
                M = (function (e) {
                    let l = (0, ex.GB)(e),
                        [n, t] = a.useState(null),
                        [i, s] = a.useState(!1),
                        [r, u] = a.useState(!1);
                    null == n || null == l || l.pending || n !== l.enabled || (t(null), u(!1));
                    let c = null != l && null != n && n !== l.enabled,
                        o = r || l?.error != null,
                        [d, p] = a.useState(0),
                        h = l?.error != null,
                        [m, f] = a.useState(h);
                    m !== h && (f(h), !h || i || r || p((e) => e + 1));
                    let [v, g] = a.useState(null),
                        j = a.useCallback((e) => {
                            (t(e), u(!1));
                        }, []),
                        b = a.useCallback(async () => {
                            if (!c || null == n) return !0;
                            (s(!0), u(!1));
                            let l = await (0, eb.C$)(e, n);
                            return (s(!1), l ? t(null) : (u(!0), p((e) => e + 1)), l);
                        }, [n, c, e]);
                    return {
                        checked: null == l ? null : c ? n : l.enabled,
                        busy: l?.pending === !0,
                        failed: o,
                        saveFailed: r,
                        failureKey: o ? d : null,
                        shownFailureKey: v,
                        markFailureShown: g,
                        hasEdit: c,
                        saving: i,
                        setChecked: j,
                        submit: b,
                    };
                })(e),
                B = (function (e) {
                    let l = (0, r.bG)([y.Ay], () => y.Ay.getProject(e)?.install_scope, [e]),
                        n = (0, r.bG)([eA.A], () => eA.A.getPublishStatus(e), [e]),
                        t = (0, r.bG)([eN.A], () => eN.A.getPending(e), [e]),
                        i = "user" === l,
                        s = (0, e_.A)({ install_scope: l }, n),
                        [u, c] = a.useState(eI),
                        o =
                            n?.views == null
                                ? null
                                : (0, eE.$0)(n.views, { personal: i, live: (0, ek.l)(n.publishState) }),
                        d =
                            null != t
                                ? { activity: t.activity, voiceChannel: i ? null : t.voiceChannel }
                                : null == o
                                  ? null
                                  : { activity: o.activity, voiceChannel: o.voiceChannel },
                        p =
                            null == d
                                ? null
                                : {
                                      activity: void 0 === u.activity ? d.activity : u.activity,
                                      voiceChannel: i || void 0 === u.voiceChannel ? d.voiceChannel : u.voiceChannel,
                                  },
                        h = null != p && null != d && (p.activity !== d.activity || p.voiceChannel !== d.voiceChannel),
                        m = p?.activity ?? null,
                        f = p?.voiceChannel ?? null,
                        v = a.useCallback(() => {
                            h && ((0, eP.O)(e, { activity: m, voiceChannel: f }), c(eI));
                        }, [h, e, m, f]);
                    if (null == s || 0 === s.views.length || null == o || null == p || null == d)
                        return { placement: null, hasEdit: !1, submit: v };
                    let { views: g } = s,
                        j = (e, l) => c((n) => ({ ...n, [e]: l === d[e] ? void 0 : l }));
                    return {
                        placement: {
                            ...s,
                            draft: { ...s.draft, activity: p.activity, voiceChannel: p.voiceChannel },
                            setActivity: (e) => j("activity", e),
                            setVoiceChannel: (e) => j("voiceChannel", e),
                            setLaunchable: (e) => j("activity", e ? (0, eE.k5)("activity", o, g) : null),
                            setPinnableInVoice: (e) =>
                                j("voiceChannel", e && !i ? (0, eE.k5)("voice_channel", o, g) : null),
                        },
                        hasEdit: h,
                        submit: v,
                    };
                })(e),
                z = (0, r.bG)([y.Ay], () => y.Ay.getProject(e), [e]),
                G = a.useMemo(
                    () =>
                        v.map((e) => {
                            let { value: l, label: n } = e;
                            return { id: l, value: l, label: n };
                        }),
                    [v],
                ),
                D = j && !T,
                L = D || null != M.checked,
                O = (0, t.jsx)(eu.F, {
                    forceLevel: 2,
                    children: (0, t.jsxs)("div", {
                        className: eV.Mf,
                        children: [
                            n
                                ? (0, t.jsx)(c.E, {
                                      variant: "body-sm/normal",
                                      color: "text-muted",
                                      children: w.intl.string(S.default.s7VnVF),
                                  })
                                : null,
                            T ? (0, t.jsx)(eS.A, { projectId: e }) : null,
                            (0, t.jsx)(P.B, {
                                gap: 16,
                                children: (0, t.jsx)(ej, {
                                    iconURL: u,
                                    onIconChange: A,
                                    name: p,
                                    nameError: h,
                                    onNameChange: k,
                                    description: o,
                                    onDescriptionChange: N,
                                    disabled: R,
                                }),
                            }),
                            (0, t.jsx)(e$, {
                                project: z,
                                onAddAppChannel: n ? void 0 : s,
                                addAppChannelDisabled: R,
                                rows:
                                    null != B.placement
                                        ? (0, t.jsx)(eH, { placement: B.placement, disabled: R })
                                        : null,
                            }),
                            L
                                ? (0, t.jsxs)(eU, {
                                      label: w.intl.string(S.default.Rdc7MC),
                                      children: [
                                          D
                                              ? (0, t.jsx)(F.l, {
                                                    selectionMode: "single",
                                                    label: w.intl.string(S.default.jDBYrs),
                                                    options: G,
                                                    value: f ?? void 0,
                                                    disabled: R || !g,
                                                    onSelectionChange: E,
                                                    layout: "horizontal-responsive",
                                                    fullWidth: !0,
                                                    fitContent: !0,
                                                })
                                              : null,
                                          (0, t.jsx)(eC, { edit: M, disabled: n || i }),
                                      ],
                                  })
                                : null,
                            d.available
                                ? (0, t.jsx)(eU, {
                                      label: w.intl.string(S.default["+HIVFh"]),
                                      children: (0, t.jsx)(el.d, {
                                          label: w.intl.string(S.default.JhM1yt),
                                          description: w.intl.string(S.default["1nbSIA"]),
                                          checked: d.checked,
                                          disabled: R,
                                          onChange: _,
                                      }),
                                  })
                                : null,
                        ],
                    }),
                }),
                W = M.saveFailed ? w.intl.string(S.default["9JPr8h"]) : null,
                V = a.useMemo(() => [...new Set([x, W].filter((e) => null != e))], [W, x]),
                U = M.submit,
                $ = B.submit,
                H = a.useCallback(async () => {
                    n || $();
                    let [e, l] = await Promise.all([I(), U()]);
                    return e ?? (l ? null : "project");
                }, [n, I, U, $]);
            return {
                fields: O,
                canSave: C || (!n && (M.hasEdit || B.hasEdit)),
                saving: b || M.saving,
                nameChanged: m,
                saveErrors: V,
                submit: H,
            };
        })(l, D?.guild_id ?? n ?? void 0, { readOnly: !W, locked: ee, onAddAppChannel: eh }),
        ef = (function (e, l) {
            let [n, t] = a.useState(e),
                [i, s] = a.useState(A),
                [u, c] = a.useState(k),
                [o, d] = a.useState(N),
                [p, h] = a.useState(!1),
                [m, f] = a.useState(!1);
            n !== e && (t(e), s(A), c(k), d(N), h(!1), f(!1));
            let v = (0, r.bG)([y.Ay], () => y.Ay.getProject(e)?.guild_id ?? null, [e]);
            a.useEffect(() => {
                l && null != v && "unattempted" === y.Ay.getGuildProjectsFetchState(v) && (0, x.EY)(v);
            }, [l, v]);
            let g = a.useRef(e);
            a.useEffect(() => {
                g.current = e;
            }, [e]);
            let j = (0, r.yK)(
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
                            let l = await (0, C.k_)(e);
                            if (!n) return;
                            (s(l.callers), d({ live: !0 === l.live, hasPreview: l.has_preview }));
                        } catch {}
                    })(),
                    () => {
                        n = !1;
                    }
                );
            }, [e, l]),
                a.useEffect(() => {
                    if (!l || 0 === j.length) return;
                    let n = !0;
                    return (
                        !(async function () {
                            try {
                                let l = await (0, C.n9)(e, j);
                                n && c(l.targets);
                            } catch {}
                        })(),
                        () => {
                            n = !1;
                        }
                    );
                }, [e, l, j]));
            let b = (0, r.bG)([y.Ay], () => y.Ay.getProject(e), [e]),
                P = (0, r.cf)(
                    [y.Ay],
                    () =>
                        Object.fromEntries(
                            [...i, ...u].map((e) => {
                                let { project_id: l } = e;
                                return [l, y.Ay.getProject(l)];
                            }),
                        ),
                    [i, u],
                ),
                E = a.useMemo(
                    () =>
                        Object.fromEntries(
                            [...i, ...u].map((e) => {
                                let { project_id: l } = e;
                                return [
                                    l,
                                    P[l]?.name ?? w.intl.formatToPlainString(S.default.HHCa93, { projectId: l }),
                                ];
                            }),
                        ),
                    [i, P, u],
                ),
                _ = a.useCallback(
                    async (l, n) => {
                        (h(!1), f(!1));
                        try {
                            await (0, C.Ol)(e, l, { build: n });
                        } catch {
                            return (g.current === e && h(!0), !1);
                        }
                        return (
                            g.current !== e ||
                            (f(!0), s((e) => e.map((e) => (e.project_id === l ? { ...e, build: n } : e))), !0)
                        );
                    },
                    [e],
                ),
                I = a.useCallback(
                    async (l) => {
                        (h(!1), f(!1));
                        try {
                            await (0, C.pc)(e, l);
                        } catch {
                            return (g.current === e && h(!0), !1);
                        }
                        return g.current !== e || (f(!0), s((e) => e.filter((e) => e.project_id !== l)), !0);
                    },
                    [e],
                );
            return {
                name: b?.name ?? w.intl.formatToPlainString(S.default.HHCa93, { projectId: e }),
                project: b ?? null,
                live: o.live,
                hasPreview: o.hasPreview,
                callers: i,
                targets: u,
                projects: P,
                names: E,
                failed: p,
                saved: m,
                setBuild: _,
                remove: I,
            };
        })(l, V),
        ev = (function (e, l) {
            let [n, t] = a.useState({}),
                [i, s] = a.useState(j),
                [r, u] = a.useState(!1),
                [c, o] = a.useState({}),
                { callers: d, setBuild: p, remove: h } = e,
                m = d.flatMap((e) => {
                    let { project_id: l, build: t } = e,
                        a = n[l];
                    return i.has(l) || null == a || a === t ? [] : [{ id: l, build: a }];
                }),
                f = d
                    .filter((e) => {
                        let { project_id: l } = e;
                        return i.has(l);
                    })
                    .map((e) => {
                        let { project_id: l } = e;
                        return l;
                    }),
                v = l && (m.length > 0 || f.length > 0),
                x = Object.fromEntries([
                    ...m.map((e) => {
                        let { id: l, build: n } = e;
                        return [l, n];
                    }),
                    ...f.map((e) => [e, "remove"]),
                ]),
                y = Object.entries(c).some((e) => {
                    let [l, n] = e;
                    return x[l] === n;
                }),
                C = a.useMemo(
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
                                    let { [e]: a, ...i } = t;
                                    return l === n ? i : { ...i, [e]: l };
                                }),
                                o((l) => b(l, e)),
                                Promise.resolve(!0)
                            );
                        },
                        remove: (e) => (s((l) => new Set(l).add(e)), o((l) => b(l, e)), Promise.resolve(!0)),
                    }),
                    [n, d, y, e],
                );
            return {
                view: C,
                removals: i,
                undoRemove: a.useCallback((e) => {
                    (s((l) => {
                        let n = new Set(l);
                        return (n.delete(e), n);
                    }),
                        o((l) => b(l, e)));
                }, []),
                hasEdits: v,
                saving: r,
                submit: async function () {
                    if (!v) return !0;
                    function e(e, l) {
                        ("remove" === l
                            ? s((l) => new Set([...l].filter((l) => l !== e)))
                            : t((n) => (n[e] === l ? b(n, e) : n)),
                            o((n) => (n[e] === l ? b(n, e) : n)));
                    }
                    (u(!0), o({}));
                    let l = Object.entries(x);
                    try {
                        let n = await Promise.all(
                            l.map((l) => {
                                let [n, t] = l;
                                return (async function (l, n) {
                                    let t = "remove" === n ? h(l) : p(l, n),
                                        a = await (0, g.W)(t);
                                    return a.answered
                                        ? (a.value && e(l, n), a.value)
                                        : ((0, g.a)(t, (t) => {
                                              t && e(l, n);
                                          }),
                                          !1);
                                })(n, t);
                            }),
                        );
                        return (o(Object.fromEntries(l.filter((e, l) => !n[l]))), n.every(Boolean));
                    } finally {
                        u(!1);
                    }
                },
            };
        })(ef, V),
        eg = (function (e) {
            let {
                    guildId: l,
                    requested: n,
                    approved: t,
                    unread: i,
                } = (0, r.cf)(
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
                    serverName: s,
                    canChange: u,
                    heldFlags: c,
                    everyoneFlags: o,
                } = (0, r.cf)(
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
                i &&
                    (async function () {
                        try {
                            await (0, x.U1)(e);
                        } catch {}
                    })();
            }, [e, i]);
            let d = a.useMemo(() => {
                    if (null == n || null == t) return null;
                    let e = H.iu(n),
                        l = H.iu(t),
                        a = H.kg(e, l).toString();
                    return (0, Z.V6)(a).map((n) => {
                        let { permission: t, name: a } = n,
                            i = H.iu(t);
                        return {
                            permission: t,
                            name: a,
                            allowed: H.zy(l, i),
                            requested: H.zy(e, i),
                            held: null != c && H.zy(c, i),
                            everyoneHas: null != o && (H.zy(o, i) || H.zy(o, X.xBc.ADMINISTRATOR)),
                        };
                    });
                }, [n, t, c, o]),
                [p, h] = a.useState(null),
                [m, f] = a.useState(!1),
                v = a.useCallback(
                    async (l, n) => {
                        (h(l), f(!1));
                        try {
                            await (0, x.tp)(e, n ? { allow: l } : { deny: l });
                        } catch {
                            f(!0);
                        } finally {
                            h(null);
                        }
                    },
                    [e],
                );
            return (0, r.bG)([y.Ay], () => null != y.Ay.getProject(e), [e]) && null != l && null != d
                ? { settings: d, serverName: s, canChange: u, changing: p, failed: m, setAllowed: v }
                : null;
        })(l),
        ey = (function (e, l) {
            let n = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
                [t, i] = a.useState({}),
                [s, r] = a.useState(!1),
                [u, c] = a.useState(!1),
                o = a.useRef(0),
                d = a.useMemo(
                    () =>
                        null != l && l.canChange
                            ? l.settings.flatMap((e) => {
                                  let { permission: l, allowed: n, held: a } = e,
                                      i = t[l];
                                  return a && null != i && i !== n ? [{ permission: l, allowed: i }] : [];
                              })
                            : [],
                    [t, l],
                ),
                p = l?.settings,
                h = a.useCallback(
                    (e, l) => {
                        let n = p?.find((l) => l.permission === e)?.allowed;
                        (i((t) => {
                            let { [e]: a, ...i } = t;
                            return l === n ? i : { ...i, [e]: l };
                        }),
                            c(!1));
                    },
                    [p],
                ),
                m = a.useMemo(
                    () =>
                        null == l
                            ? null
                            : {
                                  ...l,
                                  settings: l.settings.map((e) => {
                                      let l = t[e.permission];
                                      return null == l || l === e.allowed ? e : { ...e, allowed: l };
                                  }),
                                  changing: s || n ? (d[0]?.permission ?? "saving") : l.changing,
                                  failed: u || l.failed,
                                  setAllowed: h,
                              },
                    [d, t, u, n, l, s, h],
                ),
                f = a.useCallback(async () => {
                    if (0 === d.length) return !0;
                    let l = (e) =>
                        d
                            .filter((l) => l.allowed === e)
                            .reduce((e, l) => H.WQ(e, H.iu(l.permission)), H.BY)
                            .toString();
                    (r(!0), c(!1));
                    let n = ++o.current,
                        a = (0, x.tp)(e, { allow: l(!0), deny: l(!1) });
                    try {
                        if (!(await (0, g.W)(a)).answered)
                            return (
                                (0, g.a)(a, () => {
                                    o.current === n && (i((e) => (e === t ? {} : e)), c(!1));
                                }),
                                c(!0),
                                !1
                            );
                        return (i({}), !0);
                    } catch {
                        return (c(!0), !1);
                    } finally {
                        r(!1);
                    }
                }, [d, t, e]);
            return { view: m, hasEdits: d.length > 0, saving: s, submit: f };
        })(l, eg, ee),
        eR = ey.view,
        [eT, eM] = a.useState(null);
    return (0, t.jsx)(et.A, {
        projectId: l,
        scopeKeys: E,
        note: _,
        notifyAgent: I,
        isPreview: R,
        onSaved: T,
        locked: ee,
        saveTimeoutMs: 15e3,
        children: (e) => {
            let l,
                n = [];
            (null != D && n.push("project"),
                null != eR && eR.settings.length > 0 && n.push("permissions"),
                e.loaded && e.valueCount > 0 && n.push("app"),
                e.secretCount > 0 && n.push("secrets"),
                (ef.callers.length > 0 || ef.targets.length > 0) && n.push("linked"));
            let a = [eT, i].find((e) => null != e && n.includes(e)) ?? n[0],
                r = e.isScoped,
                u = ee || (W && em.saving) || e.saving || ey.saving || ev.saving,
                v = {
                    appCanSave: e.canSave,
                    projectCanSave: !r && W && em.canSave,
                    permissionsCanSave: !r && ey.hasEdits,
                    linkedCanSave: !r && ev.hasEdits,
                },
                g = (function (e) {
                    let {
                        appCanSave: l,
                        appInvalid: n,
                        projectCanSave: t,
                        permissionsCanSave: a = !1,
                        linkedCanSave: i = !1,
                    } = e;
                    return !n && (l || t || a || i);
                })({ ...v, appInvalid: e.invalid });
            ed.current = Object.values(v).some(Boolean);
            let j = {
                    project: !r && W ? em.saveErrors : eY,
                    permissions: r || eR?.failed !== !0 ? eY : [w.intl.string(S.default["e/Ront"])],
                    app: null != e.saveError ? [e.saveError] : eY,
                    linked: !r && ev.view.failed ? [w.intl.string(S.default.dIEOrl)] : eY,
                },
                b = r ? "app" : null != a ? eQ[a] : null;
            function x(l) {
                switch (l) {
                    case "project":
                        return em.fields;
                    case "permissions":
                        return null != eR ? (0, t.jsx)(en, { permissions: eR }) : null;
                    case "app":
                        return e.fields;
                    case "secrets":
                        return e.secretFields;
                    case "linked":
                        return (0, t.jsx)(L, {
                            linkedApps: ev.view,
                            removals: ev.removals,
                            onUndoRemove: ev.undoRemove,
                            disabled: u,
                            onOpenSettings: (e) =>
                                ep(() => {
                                    (G(), (0, er.A)(e, { initialTab: "linked" }));
                                }),
                        });
                }
            }
            let y = r ? (0, $.OF)(D?.name) : w.intl.string(S.default.I2XSKe);
            return (
                (l = r
                    ? e.fields
                    : null == a
                      ? O
                          ? (0, t.jsx)(c.E, {
                                variant: "body-sm/normal",
                                color: "text-muted",
                                children: w.intl.string(S.default.lJJayk),
                            })
                          : (0, t.jsx)("div", { className: eK.Lq, children: (0, t.jsx)(o.y, {}) })
                      : n.length < 2
                        ? x(a)
                        : (0, t.jsx)(d.V.Panel, {
                              id: a,
                              className: eK.SZ,
                              "aria-label": w.intl.string(eJ[a]),
                              children: x(a),
                          })),
                (0, t.jsx)("form", {
                    onSubmit: async function (l) {
                        let t;
                        if ((l.preventDefault(), !g || u)) {
                            e.invalid && n.includes("app") && eM("app");
                            return;
                        }
                        (ea(!0), ec((e) => e + 1));
                        try {
                            t = await (async function (e) {
                                let {
                                    appInvalid: l,
                                    submitApp: n,
                                    submitProject: t,
                                    submitPermissions: a = null,
                                    submitLinked: i = null,
                                } = e;
                                if (l) return { saved: !1, failedTab: "app" };
                                let [s, r, u, c] = await Promise.all([t?.() ?? null, a?.() ?? !0, n(), i?.() ?? !0]);
                                return null != s
                                    ? { saved: !1, failedTab: s }
                                    : r
                                      ? u
                                          ? c
                                              ? { saved: !0 }
                                              : { saved: !1, failedTab: "linked" }
                                          : { saved: !1, failedTab: "app" }
                                      : { saved: !1, failedTab: "permissions" };
                            })({
                                appInvalid: e.invalid,
                                submitApp: e.submit,
                                submitProject: r || !W ? null : em.submit,
                                submitPermissions: r ? null : ey.submit,
                                submitLinked: r ? null : ev.submit,
                            });
                        } catch (e) {
                            throw (ea(!1), e);
                        }
                        if (t.saved) return void (await G());
                        ea(!1);
                        let i = t.failedTab;
                        "app" === i
                            ? "secrets" !== a && eM(n.includes("app") ? "app" : "secrets")
                            : eM("permissions" === i || "linked" === i ? i : "project");
                    },
                    noValidate: r,
                    children: (0, t.jsx)(p.d, {
                        transitionState: z,
                        onClose: eo,
                        "aria-label": y,
                        size: "lg",
                        children: (0, t.jsx)("div", {
                            className: s()(eK.Zp, { [eK.Kb]: !r }),
                            children: (0, t.jsxs)("div", {
                                className: eK.iW,
                                children: [
                                    (0, t.jsxs)("div", {
                                        className: eK.wx,
                                        children: [
                                            (0, t.jsxs)("div", {
                                                className: eK.DD,
                                                children: [
                                                    (0, t.jsx)(h.D, {
                                                        variant: "heading-lg/medium",
                                                        color: "text-strong",
                                                        children: y,
                                                    }),
                                                    null != e.progress
                                                        ? (0, t.jsx)(c.E, {
                                                              variant: "body-sm/normal",
                                                              color: "text-subtle",
                                                              children: w.intl.formatToPlainString(
                                                                  S.default.hoevP8,
                                                                  e.progress,
                                                              ),
                                                          })
                                                        : null,
                                                ],
                                            }),
                                            (0, t.jsx)(m.s_, {}),
                                        ],
                                    }),
                                    !r && null != a && n.length >= 2
                                        ? (0, t.jsx)(e2, {
                                              selectedTab: a,
                                              children: (0, t.jsx)(d.V, {
                                                  className: eK.$H,
                                                  selectedItem: a,
                                                  type: "top",
                                                  onItemSelect: eM,
                                                  "aria-label": w.intl.string(S.default["2dtUiI"]),
                                                  children: n.map((e) =>
                                                      (0, t.jsx)(
                                                          d.V.Item,
                                                          { id: e, children: w.intl.string(eJ[e]) },
                                                          e,
                                                      ),
                                                  ),
                                              }),
                                          })
                                        : null,
                                    (0, t.jsx)(es, { className: eK.rf, children: l }, r ? "scoped" : a),
                                    (0, t.jsxs)("footer", {
                                        className: eK.qr,
                                        children: [
                                            (0, t.jsx)(e0, { errors: null != b ? j[b] : eY, failureKey: `${ei}:${b}` }),
                                            r
                                                ? (0, t.jsx)(c.E, {
                                                      variant: "body-sm/normal",
                                                      color: e.statusIsError ? "text-feedback-critical" : "text-muted",
                                                      role: "status",
                                                      lineClamp: 2,
                                                      children: e.status,
                                                  })
                                                : null,
                                            (0, t.jsxs)("div", {
                                                className: r ? eK.o1 : eK.Xu,
                                                children: [
                                                    (0, t.jsx)(f.$, {
                                                        text: w.intl.string(r ? w.t["ETE/oC"] : w.t.cpT0Cq),
                                                        variant: "secondary",
                                                        onClick: G,
                                                        disabled: u,
                                                        fullWidth: !r,
                                                    }),
                                                    (0, t.jsx)(f.$, {
                                                        text: w.intl.string(r ? S.default.A7dQd9 : w.t["R3BPH+"]),
                                                        variant: "primary",
                                                        type: "submit",
                                                        loading: u,
                                                        disabled: !g,
                                                        fullWidth: !r,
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
