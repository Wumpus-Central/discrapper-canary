(t.d(l, { default: () => e1 }), t(321073));
var n = t(477900),
    a = t(582128),
    r = t(503698),
    i = t.n(r),
    s = t(855986),
    d = t(314116),
    u = t(834730),
    o = t(289873),
    c = t(761508),
    m = t(234103),
    p = t(534514),
    h = t(20742),
    f = t(43990),
    g = t(596556),
    j = t(380682),
    v = t(258576),
    x = t(146587),
    b = t(536593);
let y = new Set();
function C(e, l) {
    if (!(l in e)) return e;
    let { [l]: t, ...n } = e;
    return n;
}
var S = t(233470),
    w = t(260498),
    A = t(360047);
let k = [],
    N = [],
    P = { live: !1, hasPreview: !0 };
var E = t(707554),
    T = t(331322),
    _ = t(323384),
    R = t(646514),
    I = t(265872),
    B = t(165862),
    M = t(477782),
    z = t(866665),
    F = t(408278),
    D = t(365199),
    $ = t(404778),
    L = t(143129),
    O = t(845079),
    G = t(762026),
    U = t(985965),
    W = t(843313);
let V = new Set();
function K(e) {
    let {
            linkedApps: l,
            onOpenSettings: t,
            onConnectApp: a,
            removals: r,
            onUndoRemove: i,
            targetRemovals: s = V,
            onUndoRemoveTarget: d,
            disabled: o,
        } = e,
        {
            callers: c,
            targets: m,
            projects: h,
            names: g,
            saved: j,
            setBuild: b,
            remove: y,
            setTargetBuild: C,
            removeTarget: S,
        } = l;
    return 0 === c.length && 0 === m.length
        ? (0, n.jsx)(E.F, {
              forceLevel: 2,
              children: (0, n.jsx)("div", {
                  className: W.Mf,
                  children: (0, n.jsx)("div", {
                      className: W.Ie,
                      children: (0, n.jsxs)(T.B, {
                          gap: 12,
                          align: "start",
                          children: [
                              (0, n.jsxs)(T.B, {
                                  gap: 4,
                                  children: [
                                      (0, n.jsx)(p.D, {
                                          variant: "heading-md/semibold",
                                          color: "text-strong",
                                          children: x.intl.string(v.default.Os0o04),
                                      }),
                                      (0, n.jsx)(u.E, {
                                          variant: "body-sm/normal",
                                          color: "text-subtle",
                                          children: x.intl.string(v.default.HLPZMu),
                                      }),
                                  ],
                              }),
                              (0, n.jsxs)("ul", {
                                  className: W.K1,
                                  children: [
                                      (0, n.jsx)("li", {
                                          className: W.M0,
                                          children: (0, n.jsxs)(u.E, {
                                              variant: "body-sm/normal",
                                              color: "text-subtle",
                                              children: [
                                                  (0, n.jsxs)(u.E, {
                                                      tag: "span",
                                                      variant: "body-sm/semibold",
                                                      color: "text-default",
                                                      children: [x.intl.string(v.default.fRTWn2), ":"],
                                                  }),
                                                  " ",
                                                  x.intl.string(v.default.p7G7PQ),
                                              ],
                                          }),
                                      }),
                                      (0, n.jsx)("li", {
                                          className: W.M0,
                                          children: (0, n.jsxs)(u.E, {
                                              variant: "body-sm/normal",
                                              color: "text-subtle",
                                              children: [
                                                  (0, n.jsxs)(u.E, {
                                                      tag: "span",
                                                      variant: "body-sm/semibold",
                                                      color: "text-default",
                                                      children: [x.intl.string(v.default["5/XYee"]), ":"],
                                                  }),
                                                  " ",
                                                  x.intl.string(v.default.rdQhKP),
                                              ],
                                          }),
                                      }),
                                  ],
                              }),
                              null != a
                                  ? (0, n.jsxs)(T.B, {
                                        gap: 6,
                                        align: "start",
                                        children: [
                                            (0, n.jsx)(f.$, {
                                                size: "sm",
                                                variant: "primary",
                                                text: x.intl.string(v.default["6ZzPbr"]),
                                                disabled: o,
                                                onClick: a,
                                            }),
                                            (0, n.jsx)(u.E, {
                                                variant: "body-xs/normal",
                                                color: "text-muted",
                                                children: x.intl.string(v.default.hTSow9),
                                            }),
                                        ],
                                    })
                                  : null,
                          ],
                      }),
                  }),
              }),
          })
        : (0, n.jsx)("div", {
              className: W.Mf,
              children: (0, n.jsxs)(T.B, {
                  gap: 24,
                  children: [
                      c.length > 0
                          ? (0, n.jsxs)(T.B, {
                                gap: 8,
                                children: [
                                    (0, n.jsx)("h3", {
                                        className: W.Gf,
                                        children: (0, n.jsx)(u.E, {
                                            variant: "body-xs/semibold",
                                            color: "text-muted",
                                            tag: "span",
                                            children: x.intl.string(v.default.uLPdNT),
                                        }),
                                    }),
                                    c.map((e) =>
                                        (0, n.jsx)(
                                            q,
                                            {
                                                navId: `conjure-linked-caller-${e.project_id}`,
                                                otherName: g[e.project_id],
                                                otherProject: h[e.project_id] ?? null,
                                                sides: (0, G.cL)(l, e),
                                                build: e.build,
                                                purpose: e.purpose,
                                                editable: !0,
                                                removing: r.has(e.project_id),
                                                disabled: o,
                                                onBuildChange: (l) => b(e.project_id, l),
                                                onRemove: () => y(e.project_id),
                                                onUndoRemove: () => i(e.project_id),
                                            },
                                            e.project_id,
                                        ),
                                    ),
                                ],
                            })
                          : null,
                      m.length > 0
                          ? (0, n.jsxs)(T.B, {
                                gap: 8,
                                children: [
                                    (0, n.jsx)("h3", {
                                        className: W.Gf,
                                        children: (0, n.jsx)(u.E, {
                                            variant: "body-xs/semibold",
                                            color: "text-muted",
                                            tag: "span",
                                            children: x.intl.string(v.default.L3Bf1s),
                                        }),
                                    }),
                                    m.map((e) => {
                                        let a = h[e.project_id] ?? null,
                                            r = null != a && (0, w.jf)(a) && null != C && null != S;
                                        return (0, n.jsx)(
                                            q,
                                            {
                                                navId: `conjure-linked-target-${e.project_id}`,
                                                otherName: g[e.project_id],
                                                otherProject: a,
                                                sides: (0, G.cs)(l, e),
                                                build: e.build,
                                                purpose: e.purpose,
                                                editable: r,
                                                removing: s.has(e.project_id),
                                                disabled: o,
                                                onBuildChange: (l) => C?.(e.project_id, l),
                                                onRemove: () => S?.(e.project_id),
                                                onUndoRemove: () => d?.(e.project_id),
                                                onOpenTargetSettings:
                                                    null != a && (0, w.jf)(a) ? () => t(e.project_id) : void 0,
                                            },
                                            e.project_id,
                                        );
                                    }),
                                ],
                            })
                          : null,
                      null != a
                          ? (0, n.jsx)("div", {
                                children: (0, n.jsx)(f.$, {
                                    size: "sm",
                                    variant: "secondary",
                                    text: x.intl.string(v.default.v3ACTL),
                                    disabled: o,
                                    onClick: a,
                                }),
                            })
                          : null,
                      (0, n.jsx)("div", {
                          role: "status",
                          children: j
                              ? (0, n.jsx)(u.E, {
                                    variant: "body-sm/normal",
                                    color: "text-muted",
                                    children: x.intl.string(v.default["/d6saK"]),
                                })
                              : null,
                      }),
                  ],
              }),
          });
}
function q(e) {
    let {
            navId: l,
            otherName: t,
            otherProject: r,
            sides: i,
            build: s,
            purpose: d,
            editable: o,
            removing: c,
            disabled: m,
            onBuildChange: p,
            onRemove: h,
            onUndoRemove: g,
            onOpenTargetSettings: j,
        } = e,
        b = a.useRef(null),
        y = x.intl.formatToPlainString(v.default.bzMlmh, { name: t }),
        C = o ? (0, G.Sj)(i, s) : null,
        S = o ? null : (0, G.ft)(i, s),
        w = (0, G.xP)(d);
    return (0, n.jsxs)("div", {
        className: W.nf,
        children: [
            (0, n.jsxs)("div", {
                className: W.nM,
                children: [
                    (0, n.jsxs)("div", {
                        className: W.yA,
                        children: [
                            null != r
                                ? (0, n.jsx)(O.A, { project: r, size: "header" })
                                : (0, n.jsx)("div", {
                                      className: W.Pz,
                                      children: (0, n.jsx)(_.AppsIcon, {
                                          size: "xxs",
                                          color: R.A.colors.INTERACTIVE_ICON_DEFAULT,
                                      }),
                                  }),
                            (0, n.jsx)(u.E, {
                                variant: "body-md/semibold",
                                color: "text-strong",
                                lineClamp: 1,
                                children: t,
                            }),
                        ],
                    }),
                    o
                        ? c
                            ? (0, n.jsx)(f.$, {
                                  size: "sm",
                                  variant: "secondary",
                                  text: x.intl.string(x.t.KyUKhT),
                                  disabled: m,
                                  onClick: g,
                              })
                            : (0, n.jsx)(I.Y, {
                                  targetElementRef: b,
                                  position: "bottom",
                                  align: "right",
                                  animation: I.Y.Animation.NONE,
                                  renderPopout: (e) => {
                                      let { closePopout: t } = e;
                                      return (0, n.jsx)(B.W, {
                                          "data-menu-migrated": !0,
                                          navId: l,
                                          "aria-label": y,
                                          onClose: t,
                                          onSelect: t,
                                          children: (0, n.jsxs)(M.rX, {
                                              children: [
                                                  null != j
                                                      ? (0, n.jsx)(M.Dr, {
                                                            id: "open-target",
                                                            label: x.intl.formatToPlainString(v.default.DfBXSF, {
                                                                target: i.target,
                                                            }),
                                                            action: j,
                                                        })
                                                      : null,
                                                  (0, n.jsx)(M.Dr, {
                                                      id: "remove",
                                                      color: "danger",
                                                      label: x.intl.string(v.default.bN1S9T),
                                                      action: h,
                                                  }),
                                              ],
                                          }),
                                      });
                                  },
                                  children: (e, l) => {
                                      let { onClick: t } = e,
                                          { isShown: a } = l;
                                      return (0, n.jsx)("div", {
                                          ref: b,
                                          className: W.hZ,
                                          children: (0, n.jsx)(z.m, {
                                              text: y,
                                              children: (0, n.jsx)(F.K, {
                                                  icon: D.MoreHorizontalIcon,
                                                  size: "sm",
                                                  variant: "icon-only",
                                                  "aria-label": y,
                                                  "aria-haspopup": "menu",
                                                  "aria-expanded": a,
                                                  disabled: m,
                                                  onClick: t,
                                              }),
                                          }),
                                      });
                                  },
                              })
                        : null != j
                          ? (0, n.jsx)(f.$, {
                                size: "sm",
                                variant: "secondary",
                                text: x.intl.formatToPlainString(v.default.DfBXSF, { target: i.target }),
                                disabled: m,
                                onClick: j,
                            })
                          : null,
                ],
            }),
            null != w ? (0, n.jsx)("div", { className: W.T4, children: (0, n.jsx)(U.A, { purpose: w }) }) : null,
            c
                ? (0, n.jsx)(u.E, {
                      variant: "body-sm/normal",
                      color: "text-feedback-critical",
                      children: x.intl.formatToPlainString(v.default.KdWkms, { name: t }),
                  })
                : o && null != C
                  ? (0, n.jsxs)(n.Fragment, {
                        children: [
                            null != C.testDataToggle
                                ? (0, n.jsxs)(n.Fragment, {
                                      children: [
                                          (0, n.jsx)($.c, {}),
                                          (0, n.jsx)(L.d, {
                                              label: C.testDataToggle.label,
                                              description: C.testDataToggle.description,
                                              checked: C.testDataToggle.checked,
                                              disabled: m,
                                              onChange: (e) => p(C.testDataToggle.buildFor(e)),
                                          }),
                                      ],
                                  })
                                : null,
                            null != C.note
                                ? (0, n.jsx)(u.E, { variant: "body-sm/normal", color: "text-muted", children: C.note })
                                : null,
                            C.legacyLiveUsesPreview
                                ? (0, n.jsx)("div", {
                                      children: (0, n.jsx)(f.$, {
                                          size: "sm",
                                          variant: "secondary",
                                          text: x.intl.string(v.default.oLIrTG),
                                          disabled: m,
                                          onClick: () => p(C.fixLiveBuild),
                                      }),
                                  })
                                : null,
                        ],
                    })
                  : null != S
                    ? (0, n.jsx)(u.E, { variant: "body-sm/normal", color: "text-subtle", children: S })
                    : null,
        ],
    });
}
var H = t(381991),
    Q = t(44252),
    Y = t(136722),
    Z = t(260509),
    J = t(317525),
    X = t(71393),
    ee = t(576705),
    el = t(426035),
    et = t(814662),
    en = t(652215);
function ea(e) {
    let {
        permissions: { settings: l, canChange: t, changing: r, setAllowed: i },
    } = e;
    return (0, n.jsx)(T.B, {
        gap: 16,
        children: (0, n.jsx)(T.B, {
            gap: 12,
            children: l.map((e, l) =>
                (0, n.jsxs)(
                    a.Fragment,
                    {
                        children: [
                            l > 0 ? (0, n.jsx)($.c, {}) : null,
                            (0, n.jsx)(L.d, {
                                label: e.name,
                                description:
                                    t && !e.held
                                        ? x.intl.string(x.t.nOtPMM)
                                        : !e.allowed && e.everyoneHas
                                          ? x.intl.string(v.default["qJ/3eC"])
                                          : e.requested
                                            ? void 0
                                            : x.intl.string(v.default["Y1cUP+"]),
                                checked: e.allowed,
                                disabled: !t || !e.held || null != r,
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
var er = t(822116);
function ei(e) {
    let { title: l, status: t, statusTone: a, description: r } = e;
    return (0, n.jsx)("div", {
        className: er.Nr,
        children: (0, n.jsxs)(T.B, {
            gap: 4,
            children: [
                (0, n.jsxs)("div", {
                    className: er.MY,
                    children: [
                        (0, n.jsx)(p.D, { variant: "heading-sm/semibold", color: "text-strong", children: l }),
                        (0, n.jsx)(u.E, {
                            tag: "span",
                            variant: "body-xs/semibold",
                            color: "active" === a ? "text-feedback-positive" : "text-muted",
                            children: t,
                        }),
                    ],
                }),
                (0, n.jsx)(u.E, { variant: "body-sm/normal", color: "text-subtle", children: r }),
            ],
        }),
    });
}
function es(e) {
    let { hasPreview: l, isLive: t, hasConnectedApps: a, disabled: r, onManageBackups: i, onOpenConnectedApps: s } = e;
    return (0, n.jsx)(E.F, {
        forceLevel: 2,
        children: (0, n.jsx)("div", {
            className: er.Mf,
            children: (0, n.jsxs)(T.B, {
                gap: 12,
                children: [
                    (0, n.jsx)(u.E, {
                        variant: "body-sm/normal",
                        color: "text-subtle",
                        children: x.intl.string(l ? v.default.rOjt5M : v.default.wRcCY8),
                    }),
                    (0, n.jsx)(T.B, {
                        gap: 8,
                        children: l
                            ? (0, n.jsxs)(n.Fragment, {
                                  children: [
                                      (0, n.jsx)(ei, {
                                          title: x.intl.string(v.default.cjJdqL),
                                          status: x.intl.string(v.default.djGfCK),
                                          statusTone: "active",
                                          description: x.intl.string(v.default.NBIzSZ),
                                      }),
                                      (0, n.jsx)(ei, {
                                          title: x.intl.string(v.default.yLsAhA),
                                          status: x.intl.string(t ? v.default.djGfCK : v.default["9iTzqy"]),
                                          statusTone: t ? "active" : "muted",
                                          description: x.intl.string(t ? v.default.zhnA45 : v.default.LXh3yd),
                                      }),
                                  ],
                              })
                            : (0, n.jsx)(ei, {
                                  title: x.intl.string(v.default.h3WBgO),
                                  status: x.intl.string(v.default.djGfCK),
                                  statusTone: "active",
                                  description: x.intl.string(v.default.sk1otB),
                              }),
                    }),
                    a
                        ? (0, n.jsx)(u.E, {
                              variant: "body-sm/normal",
                              color: "text-muted",
                              children: x.intl.string(v.default.ktShzF),
                          })
                        : null,
                    (0, n.jsxs)(T.B, {
                        direction: "horizontal",
                        gap: 8,
                        wrap: !0,
                        children: [
                            null != i
                                ? (0, n.jsx)(f.$, {
                                      size: "sm",
                                      variant: "secondary",
                                      text: x.intl.string(v.default.DwC4Rm),
                                      disabled: r,
                                      onClick: i,
                                  })
                                : null,
                            a && null != s
                                ? (0, n.jsx)(f.$, {
                                      size: "sm",
                                      variant: "secondary",
                                      text: x.intl.string(v.default.ApimDg),
                                      disabled: r,
                                      onClick: s,
                                  })
                                : null,
                        ],
                    }),
                ],
            }),
        }),
    });
}
var ed = t(290713),
    eu = t(516521),
    eo = t(132581);
function ec(e) {
    let { children: l, className: t } = e,
        r = a.useRef(null),
        s = a.useRef(null),
        [d, u] = a.useState(!1);
    return (
        a.useEffect(() => {
            let e = r.current?.getScrollerNode(),
                l = s.current;
            if (null == e || null == l) return;
            let t = new IntersectionObserver(
                (e) => {
                    let [l] = e;
                    return u(l?.isIntersecting === !1);
                },
                { root: e },
            );
            return (t.observe(l), () => t.disconnect());
        }, []),
        (0, n.jsxs)(n.Fragment, {
            children: [
                (0, n.jsxs)(eu.Ch, {
                    ref: r,
                    className: i()(eo.XG, t),
                    disableFocusRingScope: !0,
                    children: [(0, n.jsx)("div", { className: eo.Qs, children: l }), (0, n.jsx)("div", { ref: s })],
                }),
                (0, n.jsx)("div", { className: i()(eo.Rv, { [eo.a0]: d }), "aria-hidden": !0 }),
            ],
        })
    );
}
var em = t(616334),
    ep = t(691885),
    eh = t(750943),
    ef = t(22231),
    eg = t(95477),
    ej = t(103557),
    ev = t(946274);
t(951178);
var ex = t(535466),
    eb = t(154600);
function ey(e) {
    let { iconURL: l, disabled: t, onChange: r, onError: s } = e,
        d = a.useRef(null),
        u = null == l;
    return (0, n.jsxs)("div", {
        className: eb.iA,
        children: [
            (0, n.jsx)("button", {
                type: "button",
                className: i()(eb.Vs, { [eb.A6]: u }),
                "aria-label": x.intl.string(u ? x.t["MsUY/S"] : x.t["6yrpFR"]),
                disabled: t,
                onClick: () => d.current?.activateUploadDialogue(),
                children: u
                    ? (0, n.jsx)(eh.ImagePlusIcon, { size: "md", color: "currentColor" })
                    : (0, n.jsxs)(n.Fragment, {
                          children: [
                              (0, n.jsx)("img", { className: eb.uP, src: l, alt: "" }),
                              (0, n.jsx)("span", {
                                  className: eb.Jx,
                                  children: (0, n.jsx)(ef.PencilIcon, {
                                      size: "custom",
                                      width: 20,
                                      height: 20,
                                      color: "currentColor",
                                  }),
                              }),
                          ],
                      }),
            }),
            (0, n.jsx)(ev.Ay, {
                ref: d,
                className: eb.Fg,
                multiple: !1,
                filters: [{ name: x.intl.string(x.t["Sp2NF+"]), extensions: ex.En }],
                maxFileSizeBytes: ex.Q0,
                onChange: (e) => {
                    (s(null), r(e));
                },
                onFileSizeError: () => s(x.intl.string(v.default.ZTAAMc)),
                "aria-hidden": !0,
            }),
        ],
    });
}
function eC(e, l, t) {
    e.style.setProperty(
        "--custom-app-icon-size",
        `${(function (e, l) {
            let t = l.offsetHeight;
            for (let n = l; null != n && n !== e; n = n.offsetParent) t += n.offsetTop;
            return t;
        })(l, t)}px`,
    );
}
function eS(e) {
    let l,
        t,
        {
            iconURL: r,
            onIconChange: i,
            name: s,
            nameError: d,
            onNameChange: o,
            description: c,
            onDescriptionChange: m,
            disabled: p = !1,
        } = e,
        [h, f] = a.useState(null),
        { rowRef: g, fieldRef: j } =
            ((l = a.useRef(null)),
            (t = a.useRef(null)),
            a.useLayoutEffect(() => {
                let e = l.current,
                    n = t.current,
                    a = n?.querySelector("input")?.parentElement;
                if (null == e || null == n || null == a) return;
                eC(e, n, a);
                let r = new ResizeObserver(() => eC(e, n, a));
                return (r.observe(n), r.observe(a), () => r.disconnect());
            }, []),
            { rowRef: l, fieldRef: t });
    return (0, n.jsxs)(n.Fragment, {
        children: [
            (0, n.jsxs)(T.B, {
                gap: 8,
                children: [
                    (0, n.jsxs)("div", {
                        ref: g,
                        className: eb.S7,
                        children: [
                            (0, n.jsx)(ey, { iconURL: r, disabled: p, onChange: i, onError: f }),
                            (0, n.jsx)("div", {
                                ref: j,
                                className: eb.yD,
                                children: (0, n.jsx)(eg.k, {
                                    label: x.intl.string(v.default.GWBCF9),
                                    value: s,
                                    onChange: o,
                                    error: d,
                                    maxLength: 128,
                                    disabled: p,
                                    fullWidth: !0,
                                }),
                            }),
                        ],
                    }),
                    null != h
                        ? (0, n.jsx)(u.E, {
                              variant: "body-xs/normal",
                              color: "text-feedback-critical",
                              "aria-live": "polite",
                              children: h,
                          })
                        : null,
                ],
            }),
            (0, n.jsx)(ej.f, {
                label: x.intl.string(v.default.ynaGa1),
                placeholder: x.intl.string(v.default["I+3UTL"]),
                value: c,
                onChange: m,
                maxLength: 400,
                disabled: p,
            }),
        ],
    });
}
var ew = t(821759),
    eA = t(838117);
function ek(e) {
    let { announce: l, onShown: t } = e,
        [r] = a.useState(l);
    return (
        a.useEffect(t, [t]),
        (0, n.jsx)(u.E, {
            variant: "body-sm/normal",
            color: "text-feedback-critical",
            role: r ? "alert" : void 0,
            children: x.intl.string(v.default["UU+oef"]),
        })
    );
}
function eN(e) {
    let { edit: l, disabled: t = !1 } = e,
        { failureKey: r, shownFailureKey: i, markFailureShown: s } = l,
        d = a.useCallback(() => {
            null != r && s(r);
        }, [r, s]);
    return null == l.checked
        ? null
        : (0, n.jsxs)(T.B, {
              gap: 8,
              children: [
                  (0, n.jsx)(L.d, {
                      label: x.intl.string(v.default.S6LZWc),
                      description: x.intl.string(v.default["rA1uk/"]),
                      checked: l.checked,
                      disabled: t || l.busy || l.saving,
                      onChange: l.setChecked,
                  }),
                  null != r ? (0, n.jsx)(ek, { announce: r !== i, onShown: d }, r) : null,
              ],
          });
}
var eP = t(407431),
    eE = t(87594),
    eT = t(805251),
    e_ = t(78921),
    eR = t(689140);
function eI(e) {
    let { viewRows: l, includes: t, addableAppChannelViews: a, onAddAppChannel: r, addAppChannelDisabled: i = !1 } = e;
    if (0 === l.length && 0 === t.length) return null;
    let s = l.filter((e) => e.missing);
    return (0, n.jsxs)(n.Fragment, {
        children: [
            (0, n.jsxs)(eB, {
                children: [
                    l.map((e) =>
                        (0, n.jsx)(
                            eM,
                            {
                                row: e,
                                onAddAppChannel: null != r && a?.has(e.view) ? r : void 0,
                                addAppChannelDisabled: i,
                            },
                            `view:${e.view}`,
                        ),
                    ),
                    t.map((e) => (0, n.jsx)(ez, { icon: e_.P[e.icon], label: e.label, isNew: e.isNew }, e.key)),
                ],
            }),
            s.length > 0
                ? (0, n.jsx)(u.E, {
                      variant: "body-sm/normal",
                      color: "text-feedback-critical",
                      role: "alert",
                      children: x.intl.formatToPlainString(v.default.Z36A4Q, {
                          views: s.map((e) => e.name).join(", "),
                      }),
                  })
                : null,
        ],
    });
}
function eB(e) {
    let { children: l } = e;
    return (0, n.jsx)("ul", { className: eR.Ge, children: l });
}
function eM(e) {
    let { row: l, onAddAppChannel: t, addAppChannelDisabled: a } = e;
    return l.missing
        ? (0, n.jsx)(ez, {
              icon: _.AppsIcon,
              label: x.intl.formatToPlainString(v.default.qRfT8T, { view: l.name }),
              invalid: !0,
              detail: l.channels.map((e) => `#${e}`).join(", "),
          })
        : 0 === l.channels.length
          ? (0, n.jsx)(ez, {
                icon: _.AppsIcon,
                label: l.name,
                action:
                    null != t
                        ? (0, n.jsx)(f.$, {
                              type: "button",
                              variant: "secondary",
                              size: "sm",
                              text: x.intl.string(v.default["3g7BVY"]),
                              "aria-label": x.intl.formatToPlainString(v.default.hO48cB, { view: l.name }),
                              disabled: a,
                              onClick: () => t(l),
                          })
                        : void 0,
            })
          : (0, n.jsx)(ez, {
                icon: _.AppsIcon,
                label: l.channels.join(", "),
                kind: x.intl.string(v.default.xI4N6Q),
                isNew: l.createsChannel,
            });
}
function ez(e) {
    let { icon: l, label: t, isNew: a = !1, invalid: r = !1, kind: i, detail: s, action: d } = e;
    return (0, n.jsxs)("li", {
        className: eR.nM,
        children: [
            (0, n.jsx)(l, { size: "refresh_sm", color: "currentColor", className: eR.aL, "aria-hidden": !0 }),
            (0, n.jsx)("div", {
                className: eR.xZ,
                children: (0, n.jsx)(u.E, {
                    variant: "body-md/medium",
                    color: r ? "text-feedback-critical" : "text-default",
                    lineClamp: 1,
                    children: t,
                }),
            }),
            null != i
                ? (0, n.jsx)("div", {
                      className: eR.Ji,
                      children: (0, n.jsx)(u.E, { variant: "body-xs/normal", color: "text-subtle", children: i }),
                  })
                : null,
            null != s && "" !== s
                ? (0, n.jsx)("div", {
                      className: eR.qn,
                      children: (0, n.jsx)(u.E, {
                          variant: "body-sm/normal",
                          color: "text-subtle",
                          lineClamp: 1,
                          children: s,
                      }),
                  })
                : null,
            a
                ? (0, n.jsx)("div", {
                      className: eR._V,
                      children: (0, n.jsx)(eT.E, { type: "new", variant: "primary" }),
                  })
                : null,
            null != d ? (0, n.jsx)("div", { className: eR.vX, children: d }) : null,
        ],
    });
}
var eF = t(734057),
    eD = t(722701),
    e$ = t(811587),
    eL = t(984782);
t(647193);
var eO = t(29790);
let eG = new Set();
var eU = t(60597);
function eW(e) {
    let { label: l, children: t } = e,
        r = a.useId();
    return (0, n.jsxs)("div", {
        role: "group",
        "aria-labelledby": r,
        className: eU.uW,
        children: [(0, n.jsx)(p.D, { id: r, variant: "body-sm/medium", color: "text-subtle", children: l }), t],
    });
}
function eV(e) {
    let l,
        t,
        r,
        d,
        u,
        o,
        c,
        m,
        p,
        { project: h, rows: f, onAddAppChannel: g, addAppChannelDisabled: j } = e,
        {
            viewRows: b,
            includes: y,
            addableAppChannelViews: C,
        } = ((l = h?.id),
        (t = (0, s.bG)([eD.A], () => (null != l ? eD.A.getPublishStatus(l) : null), [l])),
        (r = t?.views ?? null),
        (d = r?.mounts.appChannels),
        (u = (0, s.cf)(
            [eF.A],
            () =>
                Object.fromEntries(
                    (d ?? []).map((e) => {
                        let { id: l } = e;
                        return [l, eF.A.getChannel(l)?.name];
                    }),
                ),
            [d],
        )),
        (c =
            null !=
            (o = a.useMemo(() => {
                if (null == h || null == t || null == r) return null;
                let e = (0, eO.$0)(r, {
                    personal: "user" === h.install_scope,
                    live: (0, e$.lE)(t.publishState),
                    channelName: (e) => u[e],
                    buildAppChannels: t.previewAppChannels,
                });
                return (0, eO.zw)(e, r.views, r.mounts.appChannels).map((e) => ({
                    ...e,
                    createsChannel: !1,
                    appChannels: e.appChannels.map((e) => ({ ...e, creates: !1 })),
                }));
            }, [h, t, r, u]))),
        (m = a.useMemo(() => {
            if (null == h) return [];
            let e = (0, eL.Dy)(h, t, null);
            return c ? (0, eL.Ig)(e) : e;
        }, [h, t, c])),
        (p = a.useMemo(() => {
            if (null == h || "user" === h.install_scope || null == o) return eG;
            let e = r?.newViewChannels ?? [],
                l = new Set(
                    e.map((e) => {
                        let { view: l } = e;
                        return l;
                    }),
                ),
                t = new Set(o.filter((e) => e.appChannels.length > 0).map((e) => e.view)),
                n = e.filter((e) => {
                    let { view: l } = e;
                    return !t.has(l);
                }).length;
            if (o.reduce((e, l) => e + l.appChannels.length, 0) + n >= 5) return eG;
            let a = o.filter((e) => !e.missing && 0 === e.channels.length && !l.has(e.view)).map((e) => e.view);
            return a.length > 0 ? new Set(a) : eG;
        }, [h, o, r])),
        { viewRows: o ?? [], includes: m, addableAppChannelViews: p }),
        S = b.length > 0 || y.length > 0;
    return S || null != f
        ? (0, n.jsxs)(eW, {
              label: x.intl.string(v.default.UnSVli),
              children: [
                  (0, n.jsx)(eI, {
                      viewRows: b,
                      includes: y,
                      addableAppChannelViews: C,
                      onAddAppChannel: g,
                      addAppChannelDisabled: j,
                  }),
                  null != f ? (0, n.jsx)("div", { className: i()(eU.Ge, S && eU.$p), children: f }) : null,
              ],
          })
        : null;
}
var eK = t(453430);
let eq = {
        project: v.default.W0eQfN,
        permissions: v.default.mfJiDj,
        app: v.default.vPbIHe,
        secrets: v.default.vDpCPU,
        linked: v.default.fBEHdq,
        database: v.default["8sBs86"],
    },
    eH = {
        project: "project",
        permissions: "permissions",
        app: "app",
        secrets: "app",
        linked: "linked",
        database: "project",
    },
    eQ = [],
    eY = new Set();
function eZ(e) {
    let { message: l, announce: t } = e,
        [r] = a.useState(t);
    return (0, n.jsx)(u.E, {
        variant: "body-sm/normal",
        color: "text-feedback-critical",
        role: r ? "alert" : void 0,
        children: l,
    });
}
function eJ(e) {
    let { errors: l, failureKey: t } = e,
        r = l.map((e) => `${t}:${e}`),
        i = r.join("\n"),
        [s, d] = a.useState({ keyList: "", keys: eQ, seen: eY });
    return (s.keyList !== i && d({ keyList: i, keys: r, seen: new Set([...s.seen, ...s.keys]) }), 0 === l.length)
        ? null
        : (0, n.jsx)("div", {
              className: eK.jc,
              children: l.map((e, l) => (0, n.jsx)(eZ, { message: e, announce: !s.seen.has(r[l]) }, r[l])),
          });
}
function eX(e, l) {
    if (null == l) return;
    let t = e.getBoundingClientRect(),
        n = l.getBoundingClientRect(),
        a = e.offsetWidth > 0 ? t.width / e.offsetWidth : 1,
        r = Number.parseFloat(getComputedStyle(e).scrollPaddingInlineStart),
        i = (Number.isNaN(r) ? 0 : r) * a;
    n.left < t.left + i
        ? (e.scrollLeft -= (t.left + i - n.left) / a)
        : n.right > t.right - i && (e.scrollLeft += (n.right - (t.right - i)) / a);
}
function e0(e) {
    let { selectedTab: l, children: t } = e,
        r = a.useRef(null);
    return (
        a.useEffect(() => {
            let e = r.current;
            null != e && eX(e, e.querySelector('[role="tab"][aria-selected="true"]'));
        }, [l]),
        (0, n.jsx)("div", { ref: r, className: eK.OW, onFocus: (e) => eX(e.currentTarget, e.target), children: t })
    );
}
function e1(e) {
    let {
            projectId: l,
            guildId: t,
            initialTab: r,
            scopeKeys: _,
            note: R,
            notifyAgent: I,
            isPreview: B,
            onSaved: M,
            onOpenChat: z,
            onOpenDatabaseHistory: F,
            onSubmittingChange: D,
            transitionState: $,
            onClose: O,
        } = e,
        G = (0, s.bG)([w.Ay], () => w.Ay.getProject(l), [l]),
        U = (0, s.bG)([g.Ay], () => "open" === g.Ay.getConnState(l), [l]),
        W = null != G && (0, w.PV)(G),
        V = null != G && (0, w.jf)(G),
        [q, er] = a.useState(!1),
        [ei, eu] = a.useState(0);
    a.useEffect(() => {
        D?.(q);
    }, [D, q]);
    let eo = a.useCallback(async () => {
            q || (await O());
        }, [O, q]),
        eh = a.useRef(!1),
        ef = a.useCallback((e) => {
            eh.current
                ? (0, d.A)({
                      title: x.intl.string(x.t.pvRCSu),
                      subtitle: x.intl.string(x.t.DRi46S),
                      confirmText: x.intl.string(x.t["6GQDFu"]),
                      cancelText: x.intl.string(x.t.DmDzZB),
                      variant: "critical",
                      onConfirm: e,
                  })
                : e();
        }, []),
        eg = a.useCallback(
            (e) => {
                ef(() => {
                    var t;
                    ((t = e.name),
                        (0, g.ensureConnection)(l),
                        (0, g.dv)(l, x.intl.formatToPlainString(v.default.Qzbwab, { view: t })),
                        null != z ? z() : (0, H.A)(l),
                        O());
                });
            },
            [ef, O, z, l],
        ),
        ej = a.useCallback(() => {
            ef(() => {
                ((0, g.ensureConnection)(l),
                    (0, g.dv)(l, x.intl.string(v.default.Lzc5tO)),
                    null != z ? z() : (0, H.A)(l),
                    O());
            });
        }, [ef, O, z, l]),
        ev = a.useCallback(() => {
            ef(() => {
                (O(),
                    null != F
                        ? F()
                        : (0, j.A)({
                              projectId: l,
                              initialTab: "database",
                              restoreDisabled: !0,
                              onRestoreVersion: () => {},
                          }));
            });
        }, [ef, O, F, l]),
        ex = (function (e, l) {
            let {
                    readOnly: t = !1,
                    locked: r = !1,
                    onAddAppChannel: i,
                } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
                {
                    iconURL: d,
                    description: o,
                    liveReload: c,
                    name: m,
                    nameError: p,
                    nameChanged: h,
                    sharingMode: f,
                    sharingOptions: g,
                    canChangeSharing: j,
                    supportsVisibility: b,
                    saving: y,
                    saveError: C,
                    canSave: S,
                    handleIconChange: A,
                    handleNameChange: k,
                    handleDescriptionChange: N,
                    handleSharingModeChange: P,
                    handleLiveReloadChange: _,
                    submit: R,
                } = (0, eE.A)(e, l, "without_collaboration", { saveTimeoutMs: 15e3 }),
                I = y || t || r,
                B = (0, eA.AJ)(e),
                M = (function (e) {
                    let l = (0, eA.GB)(e),
                        [t, n] = a.useState(null),
                        [r, i] = a.useState(!1),
                        [s, d] = a.useState(!1);
                    null == t || null == l || l.pending || t !== l.enabled || (n(null), d(!1));
                    let u = null != l && null != t && t !== l.enabled,
                        o = s || l?.error != null,
                        [c, m] = a.useState(0),
                        p = l?.error != null,
                        [h, f] = a.useState(p);
                    h !== p && (f(p), !p || r || s || m((e) => e + 1));
                    let [g, j] = a.useState(null),
                        v = a.useCallback((e) => {
                            (n(e), d(!1));
                        }, []),
                        x = a.useCallback(async () => {
                            if (!u || null == t) return !0;
                            (i(!0), d(!1));
                            let l = await (0, ew.C$)(e, t);
                            return (i(!1), l ? n(null) : (d(!0), m((e) => e + 1)), l);
                        }, [t, u, e]);
                    return {
                        checked: null == l ? null : u ? t : l.enabled,
                        busy: l?.pending === !0,
                        failed: o,
                        saveFailed: s,
                        failureKey: o ? c : null,
                        shownFailureKey: g,
                        markFailureShown: j,
                        hasEdit: u,
                        saving: r,
                        setChecked: v,
                        submit: x,
                    };
                })(e),
                z = (0, s.bG)([w.Ay], () => w.Ay.getProject(e), [e]),
                F = a.useMemo(
                    () =>
                        g.map((e) => {
                            let { value: l, label: t } = e;
                            return { id: l, value: l, label: t };
                        }),
                    [g],
                ),
                D = b && !B,
                $ = D || null != M.checked,
                O = (0, n.jsx)(E.F, {
                    forceLevel: 2,
                    children: (0, n.jsxs)("div", {
                        className: eU.Mf,
                        children: [
                            t
                                ? (0, n.jsx)(u.E, {
                                      variant: "body-sm/normal",
                                      color: "text-muted",
                                      children: x.intl.string(v.default.s7VnVF),
                                  })
                                : null,
                            B ? (0, n.jsx)(eP.A, { projectId: e }) : null,
                            (0, n.jsx)(T.B, {
                                gap: 16,
                                children: (0, n.jsx)(eS, {
                                    iconURL: d,
                                    onIconChange: A,
                                    name: m,
                                    nameError: p,
                                    onNameChange: k,
                                    description: o,
                                    onDescriptionChange: N,
                                    disabled: I,
                                }),
                            }),
                            (0, n.jsx)(eV, { project: z, onAddAppChannel: t ? void 0 : i, addAppChannelDisabled: I }),
                            $
                                ? (0, n.jsxs)(eW, {
                                      label: x.intl.string(v.default.Rdc7MC),
                                      children: [
                                          D
                                              ? (0, n.jsx)(ep.l, {
                                                    selectionMode: "single",
                                                    label: x.intl.string(v.default.jDBYrs),
                                                    options: F,
                                                    value: f ?? void 0,
                                                    disabled: I || !j,
                                                    onSelectionChange: P,
                                                    layout: "horizontal-responsive",
                                                    fullWidth: !0,
                                                    fitContent: !0,
                                                })
                                              : null,
                                          (0, n.jsx)(eN, { edit: M, disabled: t || r }),
                                      ],
                                  })
                                : null,
                            c.available
                                ? (0, n.jsx)(eW, {
                                      label: x.intl.string(v.default["+HIVFh"]),
                                      children: (0, n.jsx)(L.d, {
                                          label: x.intl.string(v.default.JhM1yt),
                                          description: x.intl.string(v.default["1nbSIA"]),
                                          checked: c.checked,
                                          disabled: I,
                                          onChange: _,
                                      }),
                                  })
                                : null,
                        ],
                    }),
                }),
                G = M.saveFailed ? x.intl.string(v.default["9JPr8h"]) : null,
                U = a.useMemo(() => [...new Set([C, G].filter((e) => null != e))], [G, C]),
                W = M.submit,
                V = a.useCallback(async () => {
                    let [e, l] = await Promise.all([R(), W()]);
                    return e ?? (l ? null : "project");
                }, [R, W]);
            return {
                fields: O,
                canSave: S || (!t && M.hasEdit),
                saving: y || M.saving,
                nameChanged: h,
                saveErrors: U,
                submit: V,
            };
        })(l, G?.guild_id ?? t ?? void 0, { readOnly: !W, locked: q, onAddAppChannel: eg }),
        eb = (function (e, l) {
            let [t, n] = a.useState(e),
                [r, i] = a.useState(k),
                [d, u] = a.useState(N),
                [o, c] = a.useState(P),
                [m, p] = a.useState(!1),
                [h, f] = a.useState(!1);
            t !== e && (n(e), i(k), u(N), c(P), p(!1), f(!1));
            let g = (0, s.bG)([w.Ay], () => w.Ay.getProject(e)?.guild_id ?? null, [e]);
            a.useEffect(() => {
                l && null != g && "unattempted" === w.Ay.getGuildProjectsFetchState(g) && (0, S.EY)(g);
            }, [l, g]);
            let j = a.useRef(e);
            a.useEffect(() => {
                j.current = e;
            }, [e]);
            let b = (0, s.yK)(
                [w.Ay],
                () =>
                    [
                        ...new Set(
                            [
                                ...w.Ay.getOwnedProjects(),
                                ...w.Ay.getSharedWithMeProjects(),
                                ...w.Ay.getRailProjects(),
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
                            let l = await (0, A.k_)(e);
                            if (!t) return;
                            (i(l.callers), c({ live: !0 === l.live, hasPreview: l.has_preview }));
                        } catch {}
                    })(),
                    () => {
                        t = !1;
                    }
                );
            }, [e, l]),
                a.useEffect(() => {
                    if (!l || 0 === b.length) return;
                    let t = !0;
                    return (
                        !(async function () {
                            try {
                                let l = await (0, A.n9)(e, b);
                                t && u(l.targets);
                            } catch {}
                        })(),
                        () => {
                            t = !1;
                        }
                    );
                }, [e, l, b]));
            let y = (0, s.bG)([w.Ay], () => w.Ay.getProject(e), [e]),
                C = (0, s.cf)(
                    [w.Ay],
                    () =>
                        Object.fromEntries(
                            [...r, ...d].map((e) => {
                                let { project_id: l } = e;
                                return [l, w.Ay.getProject(l)];
                            }),
                        ),
                    [r, d],
                ),
                E = a.useMemo(
                    () =>
                        Object.fromEntries(
                            [...r, ...d].map((e) => {
                                let { project_id: l } = e;
                                return [
                                    l,
                                    C[l]?.name ?? x.intl.formatToPlainString(v.default.HHCa93, { projectId: l }),
                                ];
                            }),
                        ),
                    [r, C, d],
                ),
                T = a.useCallback(
                    async (l, t) => {
                        (p(!1), f(!1));
                        try {
                            await (0, A.Ol)(e, l, { build: t });
                        } catch {
                            return (j.current === e && p(!0), !1);
                        }
                        return (
                            j.current !== e ||
                            (f(!0), i((e) => e.map((e) => (e.project_id === l ? { ...e, build: t } : e))), !0)
                        );
                    },
                    [e],
                ),
                _ = a.useCallback(
                    async (l) => {
                        (p(!1), f(!1));
                        try {
                            await (0, A.pc)(e, l);
                        } catch {
                            return (j.current === e && p(!0), !1);
                        }
                        return j.current !== e || (f(!0), i((e) => e.filter((e) => e.project_id !== l)), !0);
                    },
                    [e],
                ),
                R = a.useCallback(
                    async (l, t) => {
                        (p(!1), f(!1));
                        try {
                            await (0, A.Ol)(l, e, { build: t });
                        } catch {
                            return (j.current === e && p(!0), !1);
                        }
                        return (
                            j.current !== e ||
                            (f(!0), u((e) => e.map((e) => (e.project_id === l ? { ...e, build: t } : e))), !0)
                        );
                    },
                    [e],
                ),
                I = a.useCallback(
                    async (l) => {
                        (p(!1), f(!1));
                        try {
                            await (0, A.pc)(l, e);
                        } catch {
                            return (j.current === e && p(!0), !1);
                        }
                        return j.current !== e || (f(!0), u((e) => e.filter((e) => e.project_id !== l)), !0);
                    },
                    [e],
                );
            return {
                name: y?.name ?? x.intl.formatToPlainString(v.default.HHCa93, { projectId: e }),
                project: y ?? null,
                live: o.live,
                hasPreview: o.hasPreview,
                callers: r,
                targets: d,
                projects: C,
                names: E,
                failed: m,
                saved: h,
                setBuild: T,
                remove: _,
                setTargetBuild: R,
                removeTarget: I,
            };
        })(l, V),
        ey = (function (e, l) {
            let [t, n] = a.useState({}),
                [r, i] = a.useState({}),
                [s, d] = a.useState(y),
                [u, o] = a.useState(y),
                [c, m] = a.useState(!1),
                [p, h] = a.useState({}),
                { callers: f, targets: g, setBuild: j, remove: v, setTargetBuild: x, removeTarget: S } = e,
                w = f.flatMap((e) => {
                    let { project_id: l, build: n } = e,
                        a = t[l];
                    return s.has(l) || null == a || a === n ? [] : [{ key: `c:${l}`, id: l, side: "caller", edit: a }];
                }),
                A = f
                    .filter((e) => {
                        let { project_id: l } = e;
                        return s.has(l);
                    })
                    .map((e) => {
                        let { project_id: l } = e;
                        return { key: `c:${l}`, id: l, side: "caller", edit: "remove" };
                    }),
                k = g.flatMap((e) => {
                    let { project_id: l, build: t } = e,
                        n = r[l];
                    return u.has(l) || null == n || n === t ? [] : [{ key: `t:${l}`, id: l, side: "target", edit: n }];
                }),
                N = g
                    .filter((e) => {
                        let { project_id: l } = e;
                        return u.has(l);
                    })
                    .map((e) => {
                        let { project_id: l } = e;
                        return { key: `t:${l}`, id: l, side: "target", edit: "remove" };
                    }),
                P = [...w, ...A, ...k, ...N],
                E = l && P.length > 0,
                T = Object.fromEntries(
                    P.map((e) => {
                        let { key: l, edit: t } = e;
                        return [l, t];
                    }),
                ),
                _ = Object.entries(p).some((e) => {
                    let [l, t] = e;
                    return T[l] === t;
                }),
                R = a.useMemo(
                    () => ({
                        ...e,
                        failed: _,
                        callers: f.map((e) => {
                            let l = t[e.project_id];
                            return null == l ? e : { ...e, build: l };
                        }),
                        targets: g.map((e) => {
                            let l = r[e.project_id];
                            return null == l ? e : { ...e, build: l };
                        }),
                        setBuild: (e, l) => {
                            let t = f.find((l) => l.project_id === e)?.build;
                            return (
                                n((n) => {
                                    let { [e]: a, ...r } = n;
                                    return l === t ? r : { ...r, [e]: l };
                                }),
                                h((l) => C(l, `c:${e}`)),
                                Promise.resolve(!0)
                            );
                        },
                        remove: (e) => (d((l) => new Set(l).add(e)), h((l) => C(l, `c:${e}`)), Promise.resolve(!0)),
                        ...(null != x
                            ? {
                                  setTargetBuild: (e, l) => {
                                      let t = g.find((l) => l.project_id === e)?.build;
                                      return (
                                          i((n) => {
                                              let { [e]: a, ...r } = n;
                                              return l === t ? r : { ...r, [e]: l };
                                          }),
                                          h((l) => C(l, `t:${e}`)),
                                          Promise.resolve(!0)
                                      );
                                  },
                              }
                            : {}),
                        ...(null != S
                            ? {
                                  removeTarget: (e) => (
                                      o((l) => new Set(l).add(e)),
                                      h((l) => C(l, `t:${e}`)),
                                      Promise.resolve(!0)
                                  ),
                              }
                            : {}),
                    }),
                    [t, f, _, e, S, x, r, g],
                ),
                I = a.useCallback((e) => {
                    (d((l) => {
                        let t = new Set(l);
                        return (t.delete(e), t);
                    }),
                        h((l) => C(l, `c:${e}`)));
                }, []);
            return {
                view: R,
                removals: s,
                undoRemove: I,
                targetRemovals: u,
                undoRemoveTarget: a.useCallback((e) => {
                    (o((l) => {
                        let t = new Set(l);
                        return (t.delete(e), t);
                    }),
                        h((l) => C(l, `t:${e}`)));
                }, []),
                hasEdits: E,
                saving: c,
                submit: async function () {
                    if (!E) return !0;
                    function e(e) {
                        let { key: l, id: t, side: a, edit: r } = e;
                        ("caller" === a
                            ? "remove" === r
                                ? d((e) => new Set([...e].filter((e) => e !== t)))
                                : n((e) => (e[t] === r ? C(e, t) : e))
                            : "remove" === r
                              ? o((e) => new Set([...e].filter((e) => e !== t)))
                              : i((e) => (e[t] === r ? C(e, t) : e)),
                            h((e) => (e[l] === r ? C(e, l) : e)));
                    }
                    (m(!0), h({}));
                    try {
                        let l = await Promise.all(
                            P.map(async function (l) {
                                let t =
                                        "caller" === l.side
                                            ? "remove" === l.edit
                                                ? v(l.id)
                                                : j(l.id, l.edit)
                                            : "remove" === l.edit
                                              ? (S?.(l.id) ?? Promise.resolve(!1))
                                              : (x?.(l.id, l.edit) ?? Promise.resolve(!1)),
                                    n = await (0, b.W)(t);
                                return n.answered
                                    ? (n.value && e(l), n.value)
                                    : ((0, b.a)(t, (t) => {
                                          t && e(l);
                                      }),
                                      !1);
                            }),
                        );
                        return (
                            h(
                                Object.fromEntries(
                                    P.filter((e, t) => !l[t]).map((e) => {
                                        let { key: l, edit: t } = e;
                                        return [l, t];
                                    }),
                                ),
                            ),
                            l.every(Boolean)
                        );
                    } finally {
                        m(!1);
                    }
                },
            };
        })(eb, V),
        eC = (function (e) {
            let {
                    guildId: l,
                    requested: t,
                    approved: n,
                    unread: r,
                } = (0, s.cf)(
                    [w.Ay],
                    () => {
                        let l = w.Ay.getProject(e),
                            t = w.Ay.getIntegrationStatus(e);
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
                    serverName: i,
                    canChange: d,
                    heldFlags: u,
                    everyoneFlags: o,
                } = (0, s.cf)(
                    [w.Ay, X.A, J.A, ee.A],
                    () => {
                        let t = null == l ? null : X.A.getGuild(l),
                            n = w.Ay.getProject(e);
                        return {
                            serverName: t?.name ?? "",
                            canChange: null != t && null != n && ee.A.can(en.xBc.MANAGE_GUILD, t) && (0, el.k5)(n, t),
                            heldFlags: null == t ? null : ee.A.getGuildPermissions(t),
                            everyoneFlags: null == t ? null : (J.A.getRole(t.id, (0, Z.af)(t))?.permissions ?? null),
                        };
                    },
                    [l, e],
                );
            a.useEffect(() => {
                r &&
                    (async function () {
                        try {
                            await (0, S.U1)(e);
                        } catch {}
                    })();
            }, [e, r]);
            let c = a.useMemo(() => {
                    if (null == t || null == n) return null;
                    let e = Y.iu(t),
                        l = Y.iu(n),
                        a = Y.kg(e, l).toString();
                    return (0, et.V6)(a).map((t) => {
                        let { permission: n, name: a } = t,
                            r = Y.iu(n);
                        return {
                            permission: n,
                            name: a,
                            allowed: Y.zy(l, r),
                            requested: Y.zy(e, r),
                            held: null != u && Y.zy(u, r),
                            everyoneHas: null != o && (Y.zy(o, r) || Y.zy(o, en.xBc.ADMINISTRATOR)),
                        };
                    });
                }, [t, n, u, o]),
                [m, p] = a.useState(null),
                [h, f] = a.useState(!1),
                g = a.useCallback(
                    async (l, t) => {
                        (p(l), f(!1));
                        try {
                            await (0, S.tp)(e, t ? { allow: l } : { deny: l });
                        } catch {
                            f(!0);
                        } finally {
                            p(null);
                        }
                    },
                    [e],
                );
            return (0, s.bG)([w.Ay], () => null != w.Ay.getProject(e), [e]) && null != l && null != c
                ? { settings: c, serverName: i, canChange: d, changing: m, failed: h, setAllowed: g }
                : null;
        })(l),
        ek = (function (e, l) {
            let t = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
                [n, r] = a.useState({}),
                [i, s] = a.useState(!1),
                [d, u] = a.useState(!1),
                o = a.useRef(0),
                c = a.useMemo(
                    () =>
                        null != l && l.canChange
                            ? l.settings.flatMap((e) => {
                                  let { permission: l, allowed: t, held: a } = e,
                                      r = n[l];
                                  return a && null != r && r !== t ? [{ permission: l, allowed: r }] : [];
                              })
                            : [],
                    [n, l],
                ),
                m = l?.settings,
                p = a.useCallback(
                    (e, l) => {
                        let t = m?.find((l) => l.permission === e)?.allowed;
                        (r((n) => {
                            let { [e]: a, ...r } = n;
                            return l === t ? r : { ...r, [e]: l };
                        }),
                            u(!1));
                    },
                    [m],
                ),
                h = a.useMemo(
                    () =>
                        null == l
                            ? null
                            : {
                                  ...l,
                                  settings: l.settings.map((e) => {
                                      let l = n[e.permission];
                                      return null == l || l === e.allowed ? e : { ...e, allowed: l };
                                  }),
                                  changing: i || t ? (c[0]?.permission ?? "saving") : l.changing,
                                  failed: d || l.failed,
                                  setAllowed: p,
                              },
                    [c, n, d, t, l, i, p],
                ),
                f = a.useCallback(async () => {
                    if (0 === c.length) return !0;
                    let l = (e) =>
                        c
                            .filter((l) => l.allowed === e)
                            .reduce((e, l) => Y.WQ(e, Y.iu(l.permission)), Y.BY)
                            .toString();
                    (s(!0), u(!1));
                    let t = ++o.current,
                        a = (0, S.tp)(e, { allow: l(!0), deny: l(!1) });
                    try {
                        if (!(await (0, b.W)(a)).answered)
                            return (
                                (0, b.a)(a, () => {
                                    o.current === t && (r((e) => (e === n ? {} : e)), u(!1));
                                }),
                                u(!0),
                                !1
                            );
                        return (r({}), !0);
                    } catch {
                        return (u(!0), !1);
                    } finally {
                        s(!1);
                    }
                }, [c, n, e]);
            return { view: h, hasEdits: c.length > 0, saving: i, submit: f };
        })(l, eC, q),
        eT = ek.view,
        [e_, eR] = a.useState(null);
    return (0, n.jsx)(ed.A, {
        projectId: l,
        scopeKeys: _,
        note: R,
        notifyAgent: I,
        isPreview: B,
        onSaved: M,
        locked: q,
        saveTimeoutMs: 15e3,
        children: (e) => {
            let l,
                t = [];
            (null != G && t.push("project"),
                null != eT && eT.settings.length > 0 && t.push("permissions"),
                e.loaded && e.valueCount > 0 && t.push("app"),
                e.secretCount > 0 && t.push("secrets"),
                (V || eb.callers.length > 0 || eb.targets.length > 0) && t.push("linked"),
                V && t.push("database"));
            let a = [e_, r].find((e) => null != e && t.includes(e)) ?? t[0],
                s = e.isScoped,
                d = q || (W && ex.saving) || e.saving || ek.saving || ey.saving,
                g = {
                    appCanSave: e.canSave,
                    projectCanSave: !s && W && ex.canSave,
                    permissionsCanSave: !s && ek.hasEdits,
                    linkedCanSave: !s && ey.hasEdits,
                },
                j = (function (e) {
                    let {
                        appCanSave: l,
                        appInvalid: t,
                        projectCanSave: n,
                        permissionsCanSave: a = !1,
                        linkedCanSave: r = !1,
                    } = e;
                    return !t && (l || n || a || r);
                })({ ...g, appInvalid: e.invalid });
            eh.current = Object.values(g).some(Boolean);
            let b = {
                    project: !s && W ? ex.saveErrors : eQ,
                    permissions: s || eT?.failed !== !0 ? eQ : [x.intl.string(v.default["e/Ront"])],
                    app: null != e.saveError ? [e.saveError] : eQ,
                    linked: !s && ey.view.failed ? [x.intl.string(v.default.dIEOrl)] : eQ,
                },
                y = s ? "app" : null != a ? eH[a] : null;
            function C(l) {
                switch (l) {
                    case "project":
                        return ex.fields;
                    case "permissions":
                        return null != eT ? (0, n.jsx)(ea, { permissions: eT }) : null;
                    case "app":
                        return e.fields;
                    case "secrets":
                        return e.secretFields;
                    case "linked":
                        return (0, n.jsx)(K, {
                            linkedApps: ey.view,
                            removals: ey.removals,
                            onUndoRemove: ey.undoRemove,
                            targetRemovals: ey.targetRemovals,
                            onUndoRemoveTarget: ey.undoRemoveTarget,
                            disabled: d,
                            onConnectApp: V ? ej : void 0,
                            onOpenSettings: (e) =>
                                ef(() => {
                                    (O(), (0, em.A)(e, { initialTab: "linked" }));
                                }),
                        });
                    case "database":
                        return (0, n.jsx)(es, {
                            hasPreview: eb.hasPreview,
                            isLive: eb.live,
                            hasConnectedApps: eb.callers.length > 0 || eb.targets.length > 0,
                            disabled: d,
                            onManageBackups: ev,
                            onOpenConnectedApps: () => eR("linked"),
                        });
                }
            }
            let S = s ? (0, Q.OF)(G?.name) : x.intl.string(v.default.I2XSKe);
            return (
                (l = s
                    ? e.fields
                    : null == a
                      ? U
                          ? (0, n.jsx)(u.E, {
                                variant: "body-sm/normal",
                                color: "text-muted",
                                children: x.intl.string(v.default.lJJayk),
                            })
                          : (0, n.jsx)("div", { className: eK.Lq, children: (0, n.jsx)(o.y, {}) })
                      : t.length < 2
                        ? C(a)
                        : (0, n.jsx)(c.V.Panel, {
                              id: a,
                              className: eK.SZ,
                              "aria-label": x.intl.string(eq[a]),
                              children: C(a),
                          })),
                (0, n.jsx)("form", {
                    onSubmit: async function (l) {
                        let n;
                        if ((l.preventDefault(), !j || d)) {
                            e.invalid && t.includes("app") && eR("app");
                            return;
                        }
                        (er(!0), eu((e) => e + 1));
                        try {
                            n = await (async function (e) {
                                let {
                                    appInvalid: l,
                                    submitApp: t,
                                    submitProject: n,
                                    submitPermissions: a = null,
                                    submitLinked: r = null,
                                } = e;
                                if (l) return { saved: !1, failedTab: "app" };
                                let [i, s, d, u] = await Promise.all([n?.() ?? null, a?.() ?? !0, t(), r?.() ?? !0]);
                                return null != i
                                    ? { saved: !1, failedTab: i }
                                    : s
                                      ? d
                                          ? u
                                              ? { saved: !0 }
                                              : { saved: !1, failedTab: "linked" }
                                          : { saved: !1, failedTab: "app" }
                                      : { saved: !1, failedTab: "permissions" };
                            })({
                                appInvalid: e.invalid,
                                submitApp: e.submit,
                                submitProject: s || !W ? null : ex.submit,
                                submitPermissions: s ? null : ek.submit,
                                submitLinked: s ? null : ey.submit,
                            });
                        } catch (e) {
                            throw (er(!1), e);
                        }
                        if (n.saved) return void (await O());
                        er(!1);
                        let r = n.failedTab;
                        "app" === r
                            ? "secrets" !== a && eR(t.includes("app") ? "app" : "secrets")
                            : eR("permissions" === r || "linked" === r ? r : "project");
                    },
                    noValidate: s,
                    children: (0, n.jsx)(m.d, {
                        transitionState: $,
                        onClose: eo,
                        "aria-label": S,
                        size: "lg",
                        children: (0, n.jsx)("div", {
                            className: i()(eK.Zp, { [eK.Kb]: !s }),
                            children: (0, n.jsxs)("div", {
                                className: eK.iW,
                                children: [
                                    (0, n.jsxs)("div", {
                                        className: eK.wx,
                                        children: [
                                            (0, n.jsxs)("div", {
                                                className: eK.DD,
                                                children: [
                                                    (0, n.jsx)(p.D, {
                                                        variant: "heading-lg/medium",
                                                        color: "text-strong",
                                                        children: S,
                                                    }),
                                                    null != e.progress
                                                        ? (0, n.jsx)(u.E, {
                                                              variant: "body-sm/normal",
                                                              color: "text-subtle",
                                                              children: x.intl.formatToPlainString(
                                                                  v.default.hoevP8,
                                                                  e.progress,
                                                              ),
                                                          })
                                                        : null,
                                                ],
                                            }),
                                            (0, n.jsx)(h.s_, {}),
                                        ],
                                    }),
                                    !s && null != a && t.length >= 2
                                        ? (0, n.jsx)(e0, {
                                              selectedTab: a,
                                              children: (0, n.jsx)(c.V, {
                                                  className: eK.$H,
                                                  selectedItem: a,
                                                  type: "top",
                                                  onItemSelect: eR,
                                                  "aria-label": x.intl.string(v.default["2dtUiI"]),
                                                  children: t.map((e) =>
                                                      (0, n.jsx)(
                                                          c.V.Item,
                                                          { id: e, children: x.intl.string(eq[e]) },
                                                          e,
                                                      ),
                                                  ),
                                              }),
                                          })
                                        : null,
                                    (0, n.jsx)(ec, { className: eK.rf, children: l }, s ? "scoped" : a),
                                    (0, n.jsxs)("footer", {
                                        className: eK.qr,
                                        children: [
                                            (0, n.jsx)(eJ, { errors: null != y ? b[y] : eQ, failureKey: `${ei}:${y}` }),
                                            s
                                                ? (0, n.jsx)(u.E, {
                                                      variant: "body-sm/normal",
                                                      color: e.statusIsError ? "text-feedback-critical" : "text-muted",
                                                      role: "status",
                                                      lineClamp: 2,
                                                      children: e.status,
                                                  })
                                                : null,
                                            (0, n.jsxs)("div", {
                                                className: s ? eK.o1 : eK.Xu,
                                                children: [
                                                    (0, n.jsx)(f.$, {
                                                        text: x.intl.string(s ? x.t["ETE/oC"] : x.t.cpT0Cq),
                                                        variant: "secondary",
                                                        onClick: O,
                                                        disabled: d,
                                                        fullWidth: !s,
                                                    }),
                                                    (0, n.jsx)(f.$, {
                                                        text: x.intl.string(s ? v.default.A7dQd9 : x.t["R3BPH+"]),
                                                        variant: "primary",
                                                        type: "submit",
                                                        loading: d,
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
