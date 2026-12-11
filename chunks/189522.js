(t.d(l, { default: () => e1 }), t(321073));
var n = t(477900),
    i = t(582128),
    a = t(503698),
    s = t.n(a),
    r = t(855986),
    u = t(314116),
    c = t(834730),
    o = t(289873),
    d = t(761508),
    m = t(234103),
    p = t(534514),
    h = t(20742),
    f = t(43990),
    v = t(596556),
    g = t(536593);
let j = new Set();
function b(e, l) {
    if (!(l in e)) return e;
    let { [l]: t, ...n } = e;
    return n;
}
var x = t(233470),
    y = t(260498),
    S = t(360047),
    C = t(258576),
    w = t(146587);
let A = [],
    k = [],
    N = { live: !1, hasPreview: !0 };
var P = t(331322),
    E = t(265872),
    _ = t(165862),
    I = t(477782),
    R = t(866665),
    T = t(408278),
    M = t(365199),
    F = t(691885),
    B = t(762026),
    z = t(700915),
    G = t(985965),
    L = t(843313);
function O(e) {
    let { linkedApps: l, onOpenSettings: t, removals: i, onUndoRemove: a, disabled: s } = e,
        { callers: r, targets: u, projects: o, names: d, saved: m, setBuild: p, remove: h } = l;
    return (0, n.jsx)("div", {
        className: L.Mf,
        children: (0, n.jsxs)(P.B, {
            gap: 24,
            children: [
                r.length > 0
                    ? (0, n.jsxs)(P.B, {
                          gap: 8,
                          children: [
                              (0, n.jsx)("h3", {
                                  className: L.Gf,
                                  children: (0, n.jsx)(c.E, {
                                      variant: "body-xs/semibold",
                                      color: "text-muted",
                                      tag: "span",
                                      children: w.intl.formatToPlainString(C.default.uLPdNT, { name: l.name }),
                                  }),
                              }),
                              r.map((e) =>
                                  (0, n.jsx)(
                                      W,
                                      {
                                          caller: e,
                                          sides: (0, B.cL)(l, e),
                                          project: o[e.project_id],
                                          targetProject: l.project,
                                          name: d[e.project_id],
                                          removing: i.has(e.project_id),
                                          disabled: s,
                                          onBuildChange: (l) => p(e.project_id, l),
                                          onRemove: () => h(e.project_id),
                                          onUndoRemove: () => a(e.project_id),
                                      },
                                      e.project_id,
                                  ),
                              ),
                          ],
                      })
                    : null,
                u.length > 0
                    ? (0, n.jsxs)(P.B, {
                          gap: 8,
                          children: [
                              (0, n.jsx)("h3", {
                                  className: L.Gf,
                                  children: (0, n.jsx)(c.E, {
                                      variant: "body-xs/semibold",
                                      color: "text-muted",
                                      tag: "span",
                                      children: w.intl.formatToPlainString(C.default.L3Bf1s, { name: l.name }),
                                  }),
                              }),
                              u.map((e) =>
                                  (0, n.jsx)(
                                      U,
                                      {
                                          target: e,
                                          sides: (0, B.cs)(l, e),
                                          project: o[e.project_id],
                                          callerProject: l.project,
                                          disabled: s,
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
                    children: m
                        ? (0, n.jsx)(c.E, {
                              variant: "body-sm/normal",
                              color: "text-muted",
                              children: w.intl.string(C.default["/d6saK"]),
                          })
                        : null,
                }),
            ],
        }),
    });
}
function W(e) {
    let {
            caller: l,
            sides: t,
            project: a,
            targetProject: s,
            name: r,
            removing: u,
            disabled: o,
            onBuildChange: d,
            onRemove: m,
            onUndoRemove: p,
        } = e,
        h = i.useRef(null),
        v = w.intl.formatToPlainString(C.default.bzMlmh, { name: t.caller }),
        g = (0, B.Sj)(t, l.build),
        j = (0, B.xP)(l.purpose);
    return (0, n.jsxs)("div", {
        className: L.nf,
        children: [
            (0, n.jsxs)("div", {
                className: L.nM,
                children: [
                    (0, n.jsx)("div", {
                        className: L.UU,
                        children: (0, n.jsx)(z.A, {
                            caller: t.caller,
                            target: t.target,
                            callerProject: a,
                            targetProject: s,
                            flow: l.flow ?? null,
                        }),
                    }),
                    u
                        ? (0, n.jsx)(f.$, {
                              size: "sm",
                              variant: "secondary",
                              text: w.intl.string(w.t.KyUKhT),
                              disabled: o,
                              onClick: p,
                          })
                        : (0, n.jsx)(E.Y, {
                              targetElementRef: h,
                              position: "bottom",
                              align: "right",
                              animation: E.Y.Animation.NONE,
                              renderPopout: (e) => {
                                  let { closePopout: t } = e;
                                  return (0, n.jsx)(_.W, {
                                      "data-menu-migrated": !0,
                                      navId: `conjure-linked-app-${l.project_id}`,
                                      "aria-label": v,
                                      onClose: t,
                                      onSelect: t,
                                      children: (0, n.jsx)(I.rX, {
                                          children: (0, n.jsx)(I.Dr, {
                                              id: "remove",
                                              color: "danger",
                                              label: w.intl.string(C.default.bN1S9T),
                                              action: m,
                                          }),
                                      }),
                                  });
                              },
                              children: (e, l) => {
                                  let { onClick: t } = e,
                                      { isShown: i } = l;
                                  return (0, n.jsx)("div", {
                                      ref: h,
                                      className: L.hZ,
                                      children: (0, n.jsx)(R.m, {
                                          text: v,
                                          children: (0, n.jsx)(T.K, {
                                              icon: M.MoreHorizontalIcon,
                                              size: "sm",
                                              variant: "icon-only",
                                              "aria-label": v,
                                              "aria-haspopup": "menu",
                                              "aria-expanded": i,
                                              disabled: o,
                                              onClick: t,
                                          }),
                                      }),
                                  });
                              },
                          }),
                ],
            }),
            (0, n.jsxs)("div", {
                className: L.zH,
                children: [
                    null != j ? (0, n.jsx)(G.A, { purpose: j }) : null,
                    u
                        ? (0, n.jsx)(c.E, {
                              variant: "body-sm/normal",
                              color: "text-feedback-critical",
                              children: w.intl.formatToPlainString(C.default.KdWkms, { name: r }),
                          })
                        : null != g
                          ? (0, n.jsxs)("div", {
                                className: L.W0,
                                children: [
                                    null != g.preview
                                        ? (0, n.jsx)(D, { setting: g.preview, disabled: o, onBuildChange: d })
                                        : null,
                                    (0, n.jsx)(D, { setting: g.live, disabled: o, onBuildChange: d }),
                                ],
                            })
                          : null,
                    u || g?.note == null
                        ? null
                        : (0, n.jsx)(c.E, { variant: "body-sm/normal", color: "text-muted", children: g.note }),
                ],
            }),
        ],
    });
}
function D(e) {
    let { setting: l, disabled: t, onBuildChange: i } = e;
    return (0, n.jsxs)(n.Fragment, {
        children: [
            (0, n.jsx)(c.E, { variant: "body-sm/normal", color: "text-default", className: L.px, children: l.label }),
            (0, n.jsx)("div", {
                className: L.Lt,
                children: (0, n.jsx)(F.l, {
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
                    disabled: t || l.locked,
                    onSelectionChange: (e) => {
                        e !== l.value && i(l.buildFor(e));
                    },
                }),
            }),
        ],
    });
}
function U(e) {
    let { target: l, sides: t, project: i, callerProject: a, disabled: s, onOpen: r } = e,
        u = (0, B.xP)(l.purpose),
        o = (0, B.ft)(t, l.build),
        d = null != i && (0, y.jf)(i);
    return (0, n.jsxs)("div", {
        className: L.nf,
        children: [
            (0, n.jsxs)("div", {
                className: L.nM,
                children: [
                    (0, n.jsx)("div", {
                        className: L.UU,
                        children: (0, n.jsx)(z.A, {
                            caller: t.caller,
                            target: t.target,
                            callerProject: a,
                            targetProject: i,
                            flow: l.flow ?? null,
                        }),
                    }),
                    d
                        ? (0, n.jsx)(f.$, {
                              size: "sm",
                              variant: "secondary",
                              text: w.intl.formatToPlainString(C.default.DfBXSF, { target: t.target }),
                              disabled: s,
                              onClick: r,
                          })
                        : null,
                ],
            }),
            (0, n.jsxs)("div", {
                className: L.zH,
                children: [
                    null != u ? (0, n.jsx)(G.A, { purpose: u }) : null,
                    null != o
                        ? (0, n.jsx)(c.E, { variant: "body-sm/normal", color: "text-subtle", children: o })
                        : null,
                ],
            }),
        ],
    });
}
var V = t(44252),
    $ = t(136722),
    H = t(260509),
    q = t(317525),
    K = t(71393),
    J = t(576705),
    Q = t(426035),
    Z = t(814662),
    Y = t(652215),
    X = t(404778),
    ee = t(143129);
function el(e) {
    let {
        permissions: { settings: l, canChange: t, changing: a, setAllowed: s },
    } = e;
    return (0, n.jsx)(P.B, {
        gap: 16,
        children: (0, n.jsx)(P.B, {
            gap: 12,
            children: l.map((e, l) =>
                (0, n.jsxs)(
                    i.Fragment,
                    {
                        children: [
                            l > 0 ? (0, n.jsx)(X.c, {}) : null,
                            (0, n.jsx)(ee.d, {
                                label: e.name,
                                description:
                                    t && !e.held
                                        ? w.intl.string(w.t.nOtPMM)
                                        : !e.allowed && e.everyoneHas
                                          ? w.intl.string(C.default["qJ/3eC"])
                                          : e.requested
                                            ? void 0
                                            : w.intl.string(C.default["Y1cUP+"]),
                                checked: e.allowed,
                                disabled: !t || !e.held || null != a,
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
var et = t(290713),
    en = t(516521),
    ei = t(132581);
function ea(e) {
    let { children: l, className: t } = e,
        a = i.useRef(null),
        r = i.useRef(null),
        [u, c] = i.useState(!1);
    return (
        i.useEffect(() => {
            let e = a.current?.getScrollerNode(),
                l = r.current;
            if (null == e || null == l) return;
            let t = new IntersectionObserver(
                (e) => {
                    let [l] = e;
                    return c(l?.isIntersecting === !1);
                },
                { root: e },
            );
            return (t.observe(l), () => t.disconnect());
        }, []),
        (0, n.jsxs)(n.Fragment, {
            children: [
                (0, n.jsxs)(en.Ch, {
                    ref: a,
                    className: s()(ei.XG, t),
                    disableFocusRingScope: !0,
                    children: [(0, n.jsx)("div", { className: ei.Qs, children: l }), (0, n.jsx)("div", { ref: r })],
                }),
                (0, n.jsx)("div", { className: s()(ei.Rv, { [ei.a0]: u }), "aria-hidden": !0 }),
            ],
        })
    );
}
var es = t(616334),
    er = t(707554),
    eu = t(750943),
    ec = t(22231),
    eo = t(95477),
    ed = t(103557),
    em = t(946274);
t(951178);
var ep = t(535466),
    eh = t(154600);
function ef(e) {
    let { iconURL: l, disabled: t, onChange: a, onError: r } = e,
        u = i.useRef(null),
        c = null == l;
    return (0, n.jsxs)("div", {
        className: eh.iA,
        children: [
            (0, n.jsx)("button", {
                type: "button",
                className: s()(eh.Vs, { [eh.A6]: c }),
                "aria-label": w.intl.string(c ? w.t["MsUY/S"] : w.t["6yrpFR"]),
                disabled: t,
                onClick: () => u.current?.activateUploadDialogue(),
                children: c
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
            (0, n.jsx)(em.Ay, {
                ref: u,
                className: eh.Fg,
                multiple: !1,
                filters: [{ name: w.intl.string(w.t["Sp2NF+"]), extensions: ep.En }],
                maxFileSizeBytes: ep.Q0,
                onChange: (e) => {
                    (r(null), a(e));
                },
                onFileSizeError: () => r(w.intl.string(C.default.ZTAAMc)),
                "aria-hidden": !0,
            }),
        ],
    });
}
function ev(e, l, t) {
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
            iconURL: a,
            onIconChange: s,
            name: r,
            nameError: u,
            onNameChange: o,
            description: d,
            onDescriptionChange: m,
            disabled: p = !1,
        } = e,
        [h, f] = i.useState(null),
        { rowRef: v, fieldRef: g } =
            ((l = i.useRef(null)),
            (t = i.useRef(null)),
            i.useLayoutEffect(() => {
                let e = l.current,
                    n = t.current,
                    i = n?.querySelector("input")?.parentElement;
                if (null == e || null == n || null == i) return;
                ev(e, n, i);
                let a = new ResizeObserver(() => ev(e, n, i));
                return (a.observe(n), a.observe(i), () => a.disconnect());
            }, []),
            { rowRef: l, fieldRef: t });
    return (0, n.jsxs)(n.Fragment, {
        children: [
            (0, n.jsxs)(P.B, {
                gap: 8,
                children: [
                    (0, n.jsxs)("div", {
                        ref: v,
                        className: eh.S7,
                        children: [
                            (0, n.jsx)(ef, { iconURL: a, disabled: p, onChange: s, onError: f }),
                            (0, n.jsx)("div", {
                                ref: g,
                                className: eh.yD,
                                children: (0, n.jsx)(eo.k, {
                                    label: w.intl.string(C.default.GWBCF9),
                                    value: r,
                                    onChange: o,
                                    error: u,
                                    maxLength: 128,
                                    disabled: p,
                                    fullWidth: !0,
                                }),
                            }),
                        ],
                    }),
                    null != h
                        ? (0, n.jsx)(c.E, {
                              variant: "body-xs/normal",
                              color: "text-feedback-critical",
                              "aria-live": "polite",
                              children: h,
                          })
                        : null,
                ],
            }),
            (0, n.jsx)(ed.f, {
                label: w.intl.string(C.default.ynaGa1),
                placeholder: w.intl.string(C.default["I+3UTL"]),
                value: d,
                onChange: m,
                maxLength: 400,
                disabled: p,
            }),
        ],
    });
}
var ej = t(821759),
    eb = t(838117);
function ex(e) {
    let { announce: l, onShown: t } = e,
        [a] = i.useState(l);
    return (
        i.useEffect(t, [t]),
        (0, n.jsx)(c.E, {
            variant: "body-sm/normal",
            color: "text-feedback-critical",
            role: a ? "alert" : void 0,
            children: w.intl.string(C.default["UU+oef"]),
        })
    );
}
function ey(e) {
    let { edit: l, disabled: t = !1 } = e,
        { failureKey: a, shownFailureKey: s, markFailureShown: r } = l,
        u = i.useCallback(() => {
            null != a && r(a);
        }, [a, r]);
    return null == l.checked
        ? null
        : (0, n.jsxs)(P.B, {
              gap: 8,
              children: [
                  (0, n.jsx)(ee.d, {
                      label: w.intl.string(C.default.S6LZWc),
                      description: w.intl.string(C.default["rA1uk/"]),
                      checked: l.checked,
                      disabled: t || l.busy || l.saving,
                      onChange: l.setChecked,
                  }),
                  null != a ? (0, n.jsx)(ex, { announce: a !== s, onShown: u }, a) : null,
              ],
          });
}
var eS = t(407431),
    eC = t(87594),
    ew = t(722701),
    eA = t(811587),
    ek = t(959508),
    eN = t(912561),
    eP = t(29790),
    eE = t(782909);
let e_ = {};
var eI = t(323384),
    eR = t(805251),
    eT = t(78921),
    eM = t(689140);
function eF(e) {
    let { viewRows: l, includes: t } = e;
    if (0 === l.length && 0 === t.length) return null;
    let i = l.filter((e) => e.missing);
    return (0, n.jsxs)(n.Fragment, {
        children: [
            (0, n.jsxs)(eB, {
                children: [
                    l.map((e) => (0, n.jsx)(ez, { row: e }, `view:${e.view}`)),
                    t.map((e) => (0, n.jsx)(eG, { icon: eT.P[e.icon], label: e.label, isNew: e.isNew }, e.key)),
                ],
            }),
            i.length > 0
                ? (0, n.jsx)(c.E, {
                      variant: "body-sm/normal",
                      color: "text-feedback-critical",
                      role: "alert",
                      children: w.intl.formatToPlainString(C.default.Z36A4Q, {
                          views: i.map((e) => e.name).join(", "),
                      }),
                  })
                : null,
        ],
    });
}
function eB(e) {
    let { children: l } = e;
    return (0, n.jsx)("ul", { className: eM.Ge, children: l });
}
function ez(e) {
    let { row: l } = e;
    return l.missing
        ? (0, n.jsx)(eG, {
              icon: eI.AppsIcon,
              label: w.intl.formatToPlainString(C.default.qRfT8T, { view: l.name }),
              invalid: !0,
              detail: l.channels.map((e) => `#${e}`).join(", "),
          })
        : 0 === l.channels.length
          ? (0, n.jsx)(eG, { icon: eI.AppsIcon, label: l.name })
          : (0, n.jsx)(eG, {
                icon: eI.AppsIcon,
                label: l.channels.join(", "),
                kind: w.intl.string(C.default.xI4N6Q),
                isNew: l.createsChannel,
            });
}
function eG(e) {
    let { icon: l, label: t, isNew: i = !1, invalid: a = !1, kind: s, detail: r } = e;
    return (0, n.jsxs)("li", {
        className: eM.nM,
        children: [
            (0, n.jsx)(l, { size: "refresh_sm", color: "currentColor", className: eM.aL, "aria-hidden": !0 }),
            (0, n.jsx)("div", {
                className: eM.xZ,
                children: (0, n.jsx)(c.E, {
                    variant: "body-md/medium",
                    color: a ? "text-feedback-critical" : "text-default",
                    lineClamp: 1,
                    children: t,
                }),
            }),
            null != s
                ? (0, n.jsx)("div", {
                      className: eM.Ji,
                      children: (0, n.jsx)(c.E, { variant: "body-xs/normal", color: "text-subtle", children: s }),
                  })
                : null,
            null != r && "" !== r
                ? (0, n.jsx)("div", {
                      className: eM.qn,
                      children: (0, n.jsx)(c.E, {
                          variant: "body-sm/normal",
                          color: "text-subtle",
                          lineClamp: 1,
                          children: r,
                      }),
                  })
                : null,
            i
                ? (0, n.jsx)("div", {
                      className: eM._V,
                      children: (0, n.jsx)(eR.E, { type: "new", variant: "primary" }),
                  })
                : null,
        ],
    });
}
var eL = t(734057),
    eO = t(984782),
    eW = t(60597);
function eD(e) {
    let { label: l, children: t } = e,
        a = i.useId();
    return (0, n.jsxs)("div", {
        role: "group",
        "aria-labelledby": a,
        className: eW.uW,
        children: [(0, n.jsx)(p.D, { id: a, variant: "body-sm/medium", color: "text-subtle", children: l }), t],
    });
}
function eU(e) {
    let l,
        t,
        a,
        u,
        c,
        o,
        d,
        { project: m, rows: p } = e,
        { viewRows: h, includes: f } =
            ((l = m?.id),
            (t = (0, r.bG)([ew.A], () => (null != l ? ew.A.getPublishStatus(l) : null), [l])),
            (a = t?.views ?? null),
            (u = a?.mounts.appChannels),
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
                (o = i.useMemo(() => {
                    if (null == m || null == t || null == a) return null;
                    let e = (0, eP.$0)(a, {
                        personal: "user" === m.install_scope,
                        live: (0, eA.l)(t.publishState),
                        channelName: (e) => c[e],
                        buildAppChannels: t.previewAppChannels,
                    });
                    return (0, eP.zw)(e, a.views, a.mounts.appChannels).map((e) => ({
                        ...e,
                        createsChannel: !1,
                        appChannels: e.appChannels.map((e) => ({ ...e, creates: !1 })),
                    }));
                }, [m, t, a, c]))),
            {
                viewRows: o ?? [],
                includes: i.useMemo(() => {
                    if (null == m) return [];
                    let e = (0, eO.Dy)(m, t, null);
                    return d ? (0, eO.Ig)(e) : e;
                }, [m, t, d]),
            }),
        v = h.length > 0 || f.length > 0;
    return v || null != p
        ? (0, n.jsxs)(eD, {
              label: w.intl.string(C.default.UnSVli),
              children: [
                  (0, n.jsx)(eF, { viewRows: h, includes: f }),
                  null != p ? (0, n.jsx)("div", { className: s()(eW.Ge, v && eW.$p), children: p }) : null,
              ],
          })
        : null;
}
function eV(e) {
    let { placement: l, disabled: t } = e;
    return (0, n.jsxs)(n.Fragment, {
        children: [
            (0, n.jsx)(e$, {
                label: w.intl.string(C.default["v/8/7j"]),
                description: w.intl.string(C.default.gb76h3),
                placement: l,
                view: l.draft.activity,
                onView: l.setActivity,
                onSwitch: l.setLaunchable,
                disabled: t,
            }),
            l.personal
                ? null
                : (0, n.jsx)(e$, {
                      label: w.intl.string(C.default.N2EkbR),
                      description: w.intl.string(C.default["WSf+pc"]),
                      placement: l,
                      view: l.draft.voiceChannel,
                      onView: l.setVoiceChannel,
                      onSwitch: l.setPinnableInVoice,
                      disabled: t,
                  }),
        ],
    });
}
function e$(e) {
    let { label: l, description: t, placement: i, view: a, onView: s, onSwitch: r, disabled: u } = e;
    if (i.views.length < 2)
        return (0, n.jsx)(ee.d, { label: l, description: t, checked: null != a, disabled: u, onChange: r });
    let c = (0, eE.q)(i, a);
    return (0, n.jsx)(F.l, {
        selectionMode: "single",
        label: l,
        description: t,
        options: c.map((e) => {
            let { id: l, label: t } = e;
            return { id: l, value: l, label: t };
        }),
        value: c.find((e) => e.value === a)?.id,
        disabled: u,
        onSelectionChange: (e) => s(c.find((l) => l.id === e)?.value ?? null),
        layout: "horizontal-responsive",
        fullWidth: !0,
        fitContent: !0,
    });
}
var eH = t(453430);
let eq = {
        project: C.default.W0eQfN,
        permissions: C.default.mfJiDj,
        app: C.default.vPbIHe,
        secrets: C.default.vDpCPU,
        linked: C.default.fBEHdq,
    },
    eK = { project: "project", permissions: "permissions", app: "app", secrets: "app", linked: "linked" },
    eJ = [],
    eQ = new Set();
function eZ(e) {
    let { message: l, announce: t } = e,
        [a] = i.useState(t);
    return (0, n.jsx)(c.E, {
        variant: "body-sm/normal",
        color: "text-feedback-critical",
        role: a ? "alert" : void 0,
        children: l,
    });
}
function eY(e) {
    let { errors: l, failureKey: t } = e,
        a = l.map((e) => `${t}:${e}`),
        s = a.join("\n"),
        [r, u] = i.useState({ keyList: "", keys: eJ, seen: eQ });
    return (r.keyList !== s && u({ keyList: s, keys: a, seen: new Set([...r.seen, ...r.keys]) }), 0 === l.length)
        ? null
        : (0, n.jsx)("div", {
              className: eH.jc,
              children: l.map((e, l) => (0, n.jsx)(eZ, { message: e, announce: !r.seen.has(a[l]) }, a[l])),
          });
}
function eX(e, l) {
    if (null == l) return;
    let t = e.getBoundingClientRect(),
        n = l.getBoundingClientRect(),
        i = e.offsetWidth > 0 ? t.width / e.offsetWidth : 1,
        a = Number.parseFloat(getComputedStyle(e).scrollPaddingInlineStart),
        s = (Number.isNaN(a) ? 0 : a) * i;
    n.left < t.left + s
        ? (e.scrollLeft -= (t.left + s - n.left) / i)
        : n.right > t.right - s && (e.scrollLeft += (n.right - (t.right - s)) / i);
}
function e0(e) {
    let { selectedTab: l, children: t } = e,
        a = i.useRef(null);
    return (
        i.useEffect(() => {
            let e = a.current;
            null != e && eX(e, e.querySelector('[role="tab"][aria-selected="true"]'));
        }, [l]),
        (0, n.jsx)("div", { ref: a, className: eH.OW, onFocus: (e) => eX(e.currentTarget, e.target), children: t })
    );
}
function e1(e) {
    let {
            projectId: l,
            guildId: t,
            initialTab: a,
            scopeKeys: E,
            note: _,
            notifyAgent: I,
            isPreview: R,
            onSaved: T,
            onSubmittingChange: M,
            transitionState: B,
            onClose: z,
        } = e,
        G = (0, r.bG)([y.Ay], () => y.Ay.getProject(l), [l]),
        L = (0, r.bG)([v.Ay], () => "open" === v.Ay.getConnState(l), [l]),
        W = null != G && (0, y.PV)(G),
        D = null != G && (0, y.jf)(G),
        [U, X] = i.useState(!1),
        [en, ei] = i.useState(0);
    i.useEffect(() => {
        M?.(U);
    }, [M, U]);
    let eu = i.useCallback(async () => {
            U || (await z());
        }, [z, U]),
        ec = (function (e, l) {
            let { readOnly: t = !1, locked: a = !1 } =
                    arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
                {
                    iconURL: s,
                    description: u,
                    liveReload: o,
                    name: d,
                    nameError: m,
                    nameChanged: p,
                    sharingMode: h,
                    sharingOptions: f,
                    canChangeSharing: v,
                    supportsVisibility: g,
                    saving: j,
                    saveError: b,
                    canSave: x,
                    handleIconChange: S,
                    handleNameChange: A,
                    handleDescriptionChange: k,
                    handleSharingModeChange: N,
                    handleLiveReloadChange: E,
                    submit: _,
                } = (0, eC.A)(e, l, "without_collaboration", { saveTimeoutMs: 15e3 }),
                I = j || t || a,
                R = (0, eb.AJ)(e),
                T = (function (e) {
                    let l = (0, eb.GB)(e),
                        [t, n] = i.useState(null),
                        [a, s] = i.useState(!1),
                        [r, u] = i.useState(!1);
                    null == t || null == l || l.pending || t !== l.enabled || (n(null), u(!1));
                    let c = null != l && null != t && t !== l.enabled,
                        o = r || l?.error != null,
                        [d, m] = i.useState(0),
                        p = l?.error != null,
                        [h, f] = i.useState(p);
                    h !== p && (f(p), !p || a || r || m((e) => e + 1));
                    let [v, g] = i.useState(null),
                        j = i.useCallback((e) => {
                            (n(e), u(!1));
                        }, []),
                        b = i.useCallback(async () => {
                            if (!c || null == t) return !0;
                            (s(!0), u(!1));
                            let l = await (0, ej.C$)(e, t);
                            return (s(!1), l ? n(null) : (u(!0), m((e) => e + 1)), l);
                        }, [t, c, e]);
                    return {
                        checked: null == l ? null : c ? t : l.enabled,
                        busy: l?.pending === !0,
                        failed: o,
                        saveFailed: r,
                        failureKey: o ? d : null,
                        shownFailureKey: v,
                        markFailureShown: g,
                        hasEdit: c,
                        saving: a,
                        setChecked: j,
                        submit: b,
                    };
                })(e),
                M = (function (e) {
                    let l = (0, r.bG)([y.Ay], () => y.Ay.getProject(e)?.install_scope, [e]),
                        t = (0, r.bG)([ew.A], () => ew.A.getPublishStatus(e), [e]),
                        n = (0, r.bG)([ek.A], () => ek.A.getPending(e), [e]),
                        a = "user" === l,
                        s = (0, eE.A)({ install_scope: l }, t),
                        [u, c] = i.useState(e_),
                        o =
                            t?.views == null
                                ? null
                                : (0, eP.$0)(t.views, { personal: a, live: (0, eA.l)(t.publishState) }),
                        d =
                            null != n
                                ? { activity: n.activity, voiceChannel: a ? null : n.voiceChannel }
                                : null == o
                                  ? null
                                  : { activity: o.activity, voiceChannel: o.voiceChannel },
                        m =
                            null == d
                                ? null
                                : {
                                      activity: void 0 === u.activity ? d.activity : u.activity,
                                      voiceChannel: a || void 0 === u.voiceChannel ? d.voiceChannel : u.voiceChannel,
                                  },
                        p = null != m && null != d && (m.activity !== d.activity || m.voiceChannel !== d.voiceChannel),
                        h = m?.activity ?? null,
                        f = m?.voiceChannel ?? null,
                        v = i.useCallback(() => {
                            p && ((0, eN.O)(e, { activity: h, voiceChannel: f }), c(e_));
                        }, [p, e, h, f]);
                    if (null == s || 0 === s.views.length || null == o || null == m || null == d)
                        return { placement: null, hasEdit: !1, submit: v };
                    let { views: g } = s,
                        j = (e, l) => c((t) => ({ ...t, [e]: l === d[e] ? void 0 : l }));
                    return {
                        placement: {
                            ...s,
                            draft: { ...s.draft, activity: m.activity, voiceChannel: m.voiceChannel },
                            setActivity: (e) => j("activity", e),
                            setVoiceChannel: (e) => j("voiceChannel", e),
                            setLaunchable: (e) => j("activity", e ? (0, eP.k5)("activity", o, g) : null),
                            setPinnableInVoice: (e) =>
                                j("voiceChannel", e && !a ? (0, eP.k5)("voice_channel", o, g) : null),
                        },
                        hasEdit: p,
                        submit: v,
                    };
                })(e),
                B = (0, r.bG)([y.Ay], () => y.Ay.getProject(e), [e]),
                z = i.useMemo(
                    () =>
                        f.map((e) => {
                            let { value: l, label: t } = e;
                            return { id: l, value: l, label: t };
                        }),
                    [f],
                ),
                G = g && !R,
                L = G || null != T.checked,
                O = (0, n.jsx)(er.F, {
                    forceLevel: 2,
                    children: (0, n.jsxs)("div", {
                        className: eW.Mf,
                        children: [
                            t
                                ? (0, n.jsx)(c.E, {
                                      variant: "body-sm/normal",
                                      color: "text-muted",
                                      children: w.intl.string(C.default.s7VnVF),
                                  })
                                : null,
                            R ? (0, n.jsx)(eS.A, { projectId: e }) : null,
                            (0, n.jsx)(P.B, {
                                gap: 16,
                                children: (0, n.jsx)(eg, {
                                    iconURL: s,
                                    onIconChange: S,
                                    name: d,
                                    nameError: m,
                                    onNameChange: A,
                                    description: u,
                                    onDescriptionChange: k,
                                    disabled: I,
                                }),
                            }),
                            (0, n.jsx)(eU, {
                                project: B,
                                rows:
                                    null != M.placement
                                        ? (0, n.jsx)(eV, { placement: M.placement, disabled: I })
                                        : null,
                            }),
                            L
                                ? (0, n.jsxs)(eD, {
                                      label: w.intl.string(C.default.Rdc7MC),
                                      children: [
                                          G
                                              ? (0, n.jsx)(F.l, {
                                                    selectionMode: "single",
                                                    label: w.intl.string(C.default.jDBYrs),
                                                    options: z,
                                                    value: h ?? void 0,
                                                    disabled: I || !v,
                                                    onSelectionChange: N,
                                                    layout: "horizontal-responsive",
                                                    fullWidth: !0,
                                                    fitContent: !0,
                                                })
                                              : null,
                                          (0, n.jsx)(ey, { edit: T, disabled: t || a }),
                                      ],
                                  })
                                : null,
                            o.available
                                ? (0, n.jsx)(eD, {
                                      label: w.intl.string(C.default["+HIVFh"]),
                                      children: (0, n.jsx)(ee.d, {
                                          label: w.intl.string(C.default.JhM1yt),
                                          description: w.intl.string(C.default["1nbSIA"]),
                                          checked: o.checked,
                                          disabled: I,
                                          onChange: E,
                                      }),
                                  })
                                : null,
                        ],
                    }),
                }),
                W = T.saveFailed ? w.intl.string(C.default["9JPr8h"]) : null,
                D = i.useMemo(() => [...new Set([b, W].filter((e) => null != e))], [W, b]),
                U = T.submit,
                V = M.submit,
                $ = i.useCallback(async () => {
                    t || V();
                    let [e, l] = await Promise.all([_(), U()]);
                    return e ?? (l ? null : "project");
                }, [t, _, U, V]);
            return {
                fields: O,
                canSave: x || (!t && (T.hasEdit || M.hasEdit)),
                saving: j || T.saving,
                nameChanged: p,
                saveErrors: D,
                submit: $,
            };
        })(l, G?.guild_id ?? t ?? void 0, { readOnly: !W, locked: U }),
        eo = (function (e, l) {
            let [t, n] = i.useState(e),
                [a, s] = i.useState(A),
                [u, c] = i.useState(k),
                [o, d] = i.useState(N),
                [m, p] = i.useState(!1),
                [h, f] = i.useState(!1);
            t !== e && (n(e), s(A), c(k), d(N), p(!1), f(!1));
            let v = (0, r.bG)([y.Ay], () => y.Ay.getProject(e)?.guild_id ?? null, [e]);
            i.useEffect(() => {
                l && null != v && "unattempted" === y.Ay.getGuildProjectsFetchState(v) && (0, x.EY)(v);
            }, [l, v]);
            let g = i.useRef(e);
            i.useEffect(() => {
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
            (i.useEffect(() => {
                if (!l) return;
                let t = !0;
                return (
                    !(async function () {
                        try {
                            let l = await (0, S.k_)(e);
                            if (!t) return;
                            (s(l.callers), d({ live: !0 === l.live, hasPreview: l.has_preview }));
                        } catch {}
                    })(),
                    () => {
                        t = !1;
                    }
                );
            }, [e, l]),
                i.useEffect(() => {
                    if (!l || 0 === j.length) return;
                    let t = !0;
                    return (
                        !(async function () {
                            try {
                                let l = await (0, S.n9)(e, j);
                                t && c(l.targets);
                            } catch {}
                        })(),
                        () => {
                            t = !1;
                        }
                    );
                }, [e, l, j]));
            let b = (0, r.bG)([y.Ay], () => y.Ay.getProject(e), [e]),
                P = (0, r.cf)(
                    [y.Ay],
                    () =>
                        Object.fromEntries(
                            [...a, ...u].map((e) => {
                                let { project_id: l } = e;
                                return [l, y.Ay.getProject(l)];
                            }),
                        ),
                    [a, u],
                ),
                E = i.useMemo(
                    () =>
                        Object.fromEntries(
                            [...a, ...u].map((e) => {
                                let { project_id: l } = e;
                                return [
                                    l,
                                    P[l]?.name ?? w.intl.formatToPlainString(C.default.HHCa93, { projectId: l }),
                                ];
                            }),
                        ),
                    [a, P, u],
                ),
                _ = i.useCallback(
                    async (l, t) => {
                        (p(!1), f(!1));
                        try {
                            await (0, S.Ol)(e, l, { build: t });
                        } catch {
                            return (g.current === e && p(!0), !1);
                        }
                        return (
                            g.current !== e ||
                            (f(!0), s((e) => e.map((e) => (e.project_id === l ? { ...e, build: t } : e))), !0)
                        );
                    },
                    [e],
                ),
                I = i.useCallback(
                    async (l) => {
                        (p(!1), f(!1));
                        try {
                            await (0, S.pc)(e, l);
                        } catch {
                            return (g.current === e && p(!0), !1);
                        }
                        return g.current !== e || (f(!0), s((e) => e.filter((e) => e.project_id !== l)), !0);
                    },
                    [e],
                );
            return {
                name: b?.name ?? w.intl.formatToPlainString(C.default.HHCa93, { projectId: e }),
                project: b ?? null,
                live: o.live,
                hasPreview: o.hasPreview,
                callers: a,
                targets: u,
                projects: P,
                names: E,
                failed: m,
                saved: h,
                setBuild: _,
                remove: I,
            };
        })(l, D),
        ed = (function (e, l) {
            let [t, n] = i.useState({}),
                [a, s] = i.useState(j),
                [r, u] = i.useState(!1),
                [c, o] = i.useState({}),
                { callers: d, setBuild: m, remove: p } = e,
                h = d.flatMap((e) => {
                    let { project_id: l, build: n } = e,
                        i = t[l];
                    return a.has(l) || null == i || i === n ? [] : [{ id: l, build: i }];
                }),
                f = d
                    .filter((e) => {
                        let { project_id: l } = e;
                        return a.has(l);
                    })
                    .map((e) => {
                        let { project_id: l } = e;
                        return l;
                    }),
                v = l && (h.length > 0 || f.length > 0),
                x = Object.fromEntries([
                    ...h.map((e) => {
                        let { id: l, build: t } = e;
                        return [l, t];
                    }),
                    ...f.map((e) => [e, "remove"]),
                ]),
                y = Object.entries(c).some((e) => {
                    let [l, t] = e;
                    return x[l] === t;
                }),
                S = i.useMemo(
                    () => ({
                        ...e,
                        failed: y,
                        callers: d.map((e) => {
                            let l = t[e.project_id];
                            return null == l ? e : { ...e, build: l };
                        }),
                        setBuild: (e, l) => {
                            let t = d.find((l) => l.project_id === e)?.build;
                            return (
                                n((n) => {
                                    let { [e]: i, ...a } = n;
                                    return l === t ? a : { ...a, [e]: l };
                                }),
                                o((l) => b(l, e)),
                                Promise.resolve(!0)
                            );
                        },
                        remove: (e) => (s((l) => new Set(l).add(e)), o((l) => b(l, e)), Promise.resolve(!0)),
                    }),
                    [t, d, y, e],
                );
            return {
                view: S,
                removals: a,
                undoRemove: i.useCallback((e) => {
                    (s((l) => {
                        let t = new Set(l);
                        return (t.delete(e), t);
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
                            : n((t) => (t[e] === l ? b(t, e) : t)),
                            o((t) => (t[e] === l ? b(t, e) : t)));
                    }
                    (u(!0), o({}));
                    let l = Object.entries(x);
                    try {
                        let t = await Promise.all(
                            l.map((l) => {
                                let [t, n] = l;
                                return (async function (l, t) {
                                    let n = "remove" === t ? p(l) : m(l, t),
                                        i = await (0, g.W)(n);
                                    return i.answered
                                        ? (i.value && e(l, t), i.value)
                                        : ((0, g.a)(n, (n) => {
                                              n && e(l, t);
                                          }),
                                          !1);
                                })(t, n);
                            }),
                        );
                        return (o(Object.fromEntries(l.filter((e, l) => !t[l]))), t.every(Boolean));
                    } finally {
                        u(!1);
                    }
                },
            };
        })(eo, D),
        em = (function (e) {
            let {
                    guildId: l,
                    requested: t,
                    approved: n,
                    unread: a,
                } = (0, r.cf)(
                    [y.Ay],
                    () => {
                        let l = y.Ay.getProject(e),
                            t = y.Ay.getIntegrationStatus(e);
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
                    heldFlags: c,
                    everyoneFlags: o,
                } = (0, r.cf)(
                    [y.Ay, K.A, q.A, J.A],
                    () => {
                        let t = null == l ? null : K.A.getGuild(l),
                            n = y.Ay.getProject(e);
                        return {
                            serverName: t?.name ?? "",
                            canChange: null != t && null != n && J.A.can(Y.xBc.MANAGE_GUILD, t) && (0, Q.k5)(n, t),
                            heldFlags: null == t ? null : J.A.getGuildPermissions(t),
                            everyoneFlags: null == t ? null : (q.A.getRole(t.id, (0, H.af)(t))?.permissions ?? null),
                        };
                    },
                    [l, e],
                );
            i.useEffect(() => {
                a &&
                    (async function () {
                        try {
                            await (0, x.U1)(e);
                        } catch {}
                    })();
            }, [e, a]);
            let d = i.useMemo(() => {
                    if (null == t || null == n) return null;
                    let e = $.iu(t),
                        l = $.iu(n),
                        i = $.kg(e, l).toString();
                    return (0, Z.V6)(i).map((t) => {
                        let { permission: n, name: i } = t,
                            a = $.iu(n);
                        return {
                            permission: n,
                            name: i,
                            allowed: $.zy(l, a),
                            requested: $.zy(e, a),
                            held: null != c && $.zy(c, a),
                            everyoneHas: null != o && ($.zy(o, a) || $.zy(o, Y.xBc.ADMINISTRATOR)),
                        };
                    });
                }, [t, n, c, o]),
                [m, p] = i.useState(null),
                [h, f] = i.useState(!1),
                v = i.useCallback(
                    async (l, t) => {
                        (p(l), f(!1));
                        try {
                            await (0, x.tp)(e, t ? { allow: l } : { deny: l });
                        } catch {
                            f(!0);
                        } finally {
                            p(null);
                        }
                    },
                    [e],
                );
            return (0, r.bG)([y.Ay], () => null != y.Ay.getProject(e), [e]) && null != l && null != d
                ? { settings: d, serverName: s, canChange: u, changing: m, failed: h, setAllowed: v }
                : null;
        })(l),
        ep = (function (e, l) {
            let t = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
                [n, a] = i.useState({}),
                [s, r] = i.useState(!1),
                [u, c] = i.useState(!1),
                o = i.useRef(0),
                d = i.useMemo(
                    () =>
                        null != l && l.canChange
                            ? l.settings.flatMap((e) => {
                                  let { permission: l, allowed: t, held: i } = e,
                                      a = n[l];
                                  return i && null != a && a !== t ? [{ permission: l, allowed: a }] : [];
                              })
                            : [],
                    [n, l],
                ),
                m = l?.settings,
                p = i.useCallback(
                    (e, l) => {
                        let t = m?.find((l) => l.permission === e)?.allowed;
                        (a((n) => {
                            let { [e]: i, ...a } = n;
                            return l === t ? a : { ...a, [e]: l };
                        }),
                            c(!1));
                    },
                    [m],
                ),
                h = i.useMemo(
                    () =>
                        null == l
                            ? null
                            : {
                                  ...l,
                                  settings: l.settings.map((e) => {
                                      let l = n[e.permission];
                                      return null == l || l === e.allowed ? e : { ...e, allowed: l };
                                  }),
                                  changing: s || t ? (d[0]?.permission ?? "saving") : l.changing,
                                  failed: u || l.failed,
                                  setAllowed: p,
                              },
                    [d, n, u, t, l, s, p],
                ),
                f = i.useCallback(async () => {
                    if (0 === d.length) return !0;
                    let l = (e) =>
                        d
                            .filter((l) => l.allowed === e)
                            .reduce((e, l) => $.WQ(e, $.iu(l.permission)), $.BY)
                            .toString();
                    (r(!0), c(!1));
                    let t = ++o.current,
                        i = (0, x.tp)(e, { allow: l(!0), deny: l(!1) });
                    try {
                        if (!(await (0, g.W)(i)).answered)
                            return (
                                (0, g.a)(i, () => {
                                    o.current === t && (a((e) => (e === n ? {} : e)), c(!1));
                                }),
                                c(!0),
                                !1
                            );
                        return (a({}), !0);
                    } catch {
                        return (c(!0), !1);
                    } finally {
                        r(!1);
                    }
                }, [d, n, e]);
            return { view: h, hasEdits: d.length > 0, saving: s, submit: f };
        })(l, em, U),
        eh = ep.view,
        [ef, ev] = i.useState(null);
    return (0, n.jsx)(et.A, {
        projectId: l,
        scopeKeys: E,
        note: _,
        notifyAgent: I,
        isPreview: R,
        onSaved: T,
        locked: U,
        saveTimeoutMs: 15e3,
        children: (e) => {
            let l,
                t = [];
            (null != G && t.push("project"),
                null != eh && eh.settings.length > 0 && t.push("permissions"),
                e.loaded && e.valueCount > 0 && t.push("app"),
                e.secretCount > 0 && t.push("secrets"),
                (eo.callers.length > 0 || eo.targets.length > 0) && t.push("linked"));
            let i = [ef, a].find((e) => null != e && t.includes(e)) ?? t[0],
                r = e.isScoped,
                v = U || (W && ec.saving) || e.saving || ep.saving || ed.saving,
                g = {
                    appCanSave: e.canSave,
                    projectCanSave: !r && W && ec.canSave,
                    permissionsCanSave: !r && ep.hasEdits,
                    linkedCanSave: !r && ed.hasEdits,
                },
                j = (function (e) {
                    let {
                        appCanSave: l,
                        appInvalid: t,
                        projectCanSave: n,
                        permissionsCanSave: i = !1,
                        linkedCanSave: a = !1,
                    } = e;
                    return !t && (l || n || i || a);
                })({ ...g, appInvalid: e.invalid }),
                b = Object.values(g).some(Boolean),
                x = {
                    project: !r && W ? ec.saveErrors : eJ,
                    permissions: r || eh?.failed !== !0 ? eJ : [w.intl.string(C.default["e/Ront"])],
                    app: null != e.saveError ? [e.saveError] : eJ,
                    linked: !r && ed.view.failed ? [w.intl.string(C.default.dIEOrl)] : eJ,
                },
                y = r ? "app" : null != i ? eK[i] : null;
            function S(l) {
                switch (l) {
                    case "project":
                        return ec.fields;
                    case "permissions":
                        return null != eh ? (0, n.jsx)(el, { permissions: eh }) : null;
                    case "app":
                        return e.fields;
                    case "secrets":
                        return e.secretFields;
                    case "linked":
                        return (0, n.jsx)(O, {
                            linkedApps: ed.view,
                            removals: ed.removals,
                            onUndoRemove: ed.undoRemove,
                            disabled: v,
                            onOpenSettings: (e) => {
                                function l() {
                                    (z(), (0, es.A)(e, { initialTab: "linked" }));
                                }
                                b
                                    ? (0, u.A)({
                                          title: w.intl.string(w.t.pvRCSu),
                                          subtitle: w.intl.string(w.t.DRi46S),
                                          confirmText: w.intl.string(w.t["6GQDFu"]),
                                          cancelText: w.intl.string(w.t.DmDzZB),
                                          variant: "critical",
                                          onConfirm: l,
                                      })
                                    : l();
                            },
                        });
                }
            }
            let A = r ? (0, V.OF)(G?.name) : w.intl.string(C.default.I2XSKe);
            return (
                (l = r
                    ? e.fields
                    : null == i
                      ? L
                          ? (0, n.jsx)(c.E, {
                                variant: "body-sm/normal",
                                color: "text-muted",
                                children: w.intl.string(C.default.lJJayk),
                            })
                          : (0, n.jsx)("div", { className: eH.Lq, children: (0, n.jsx)(o.y, {}) })
                      : t.length < 2
                        ? S(i)
                        : (0, n.jsx)(d.V.Panel, {
                              id: i,
                              className: eH.SZ,
                              "aria-label": w.intl.string(eq[i]),
                              children: S(i),
                          })),
                (0, n.jsx)("form", {
                    onSubmit: async function (l) {
                        let n;
                        if ((l.preventDefault(), !j || v)) {
                            e.invalid && t.includes("app") && ev("app");
                            return;
                        }
                        (X(!0), ei((e) => e + 1));
                        try {
                            n = await (async function (e) {
                                let {
                                    appInvalid: l,
                                    submitApp: t,
                                    submitProject: n,
                                    submitPermissions: i = null,
                                    submitLinked: a = null,
                                } = e;
                                if (l) return { saved: !1, failedTab: "app" };
                                let [s, r, u, c] = await Promise.all([n?.() ?? null, i?.() ?? !0, t(), a?.() ?? !0]);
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
                                submitProject: r || !W ? null : ec.submit,
                                submitPermissions: r ? null : ep.submit,
                                submitLinked: r ? null : ed.submit,
                            });
                        } catch (e) {
                            throw (X(!1), e);
                        }
                        if (n.saved) return void (await z());
                        X(!1);
                        let a = n.failedTab;
                        "app" === a
                            ? "secrets" !== i && ev(t.includes("app") ? "app" : "secrets")
                            : ev("permissions" === a || "linked" === a ? a : "project");
                    },
                    noValidate: r,
                    children: (0, n.jsx)(m.d, {
                        transitionState: B,
                        onClose: eu,
                        "aria-label": A,
                        size: "lg",
                        children: (0, n.jsx)("div", {
                            className: s()(eH.Zp, { [eH.Kb]: !r }),
                            children: (0, n.jsxs)("div", {
                                className: eH.iW,
                                children: [
                                    (0, n.jsxs)("div", {
                                        className: eH.wx,
                                        children: [
                                            (0, n.jsxs)("div", {
                                                className: eH.DD,
                                                children: [
                                                    (0, n.jsx)(p.D, {
                                                        variant: "heading-lg/medium",
                                                        color: "text-strong",
                                                        children: A,
                                                    }),
                                                    null != e.progress
                                                        ? (0, n.jsx)(c.E, {
                                                              variant: "body-sm/normal",
                                                              color: "text-subtle",
                                                              children: w.intl.formatToPlainString(
                                                                  C.default.hoevP8,
                                                                  e.progress,
                                                              ),
                                                          })
                                                        : null,
                                                ],
                                            }),
                                            (0, n.jsx)(h.s_, {}),
                                        ],
                                    }),
                                    !r && null != i && t.length >= 2
                                        ? (0, n.jsx)(e0, {
                                              selectedTab: i,
                                              children: (0, n.jsx)(d.V, {
                                                  className: eH.$H,
                                                  selectedItem: i,
                                                  type: "top",
                                                  onItemSelect: ev,
                                                  "aria-label": w.intl.string(C.default["2dtUiI"]),
                                                  children: t.map((e) =>
                                                      (0, n.jsx)(
                                                          d.V.Item,
                                                          { id: e, children: w.intl.string(eq[e]) },
                                                          e,
                                                      ),
                                                  ),
                                              }),
                                          })
                                        : null,
                                    (0, n.jsx)(ea, { className: eH.rf, children: l }, r ? "scoped" : i),
                                    (0, n.jsxs)("footer", {
                                        className: eH.qr,
                                        children: [
                                            (0, n.jsx)(eY, { errors: null != y ? x[y] : eJ, failureKey: `${en}:${y}` }),
                                            r
                                                ? (0, n.jsx)(c.E, {
                                                      variant: "body-sm/normal",
                                                      color: e.statusIsError ? "text-feedback-critical" : "text-muted",
                                                      role: "status",
                                                      lineClamp: 2,
                                                      children: e.status,
                                                  })
                                                : null,
                                            (0, n.jsxs)("div", {
                                                className: r ? eH.o1 : eH.Xu,
                                                children: [
                                                    (0, n.jsx)(f.$, {
                                                        text: w.intl.string(r ? w.t["ETE/oC"] : w.t.cpT0Cq),
                                                        variant: "secondary",
                                                        onClick: z,
                                                        disabled: v,
                                                        fullWidth: !r,
                                                    }),
                                                    (0, n.jsx)(f.$, {
                                                        text: w.intl.string(r ? C.default.A7dQd9 : w.t["R3BPH+"]),
                                                        variant: "primary",
                                                        type: "submit",
                                                        loading: v,
                                                        disabled: !j,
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
