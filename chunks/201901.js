(n.d(l, { default: () => ls }), n(321073));
var t = n(477900),
    a = n(582128),
    i = n(503698),
    r = n.n(i),
    s = n(855986),
    u = n(314116),
    o = n(834730),
    d = n(289873),
    c = n(761508),
    m = n(234103),
    h = n(534514),
    p = n(20742),
    v = n(43990),
    g = n(596556),
    f = n(380682),
    j = n(150994),
    x = n(536608),
    b = n(215380),
    y = n(146587),
    C = n(536593);
let S = new Set();
function k(e, l) {
    if (!(l in e)) return e;
    let { [l]: n, ...t } = e;
    return t;
}
var A = n(233470),
    w = n(260498),
    N = n(360047);
let P = [],
    E = [],
    I = { live: !1, hasPreview: !0 };
var T = n(707554),
    _ = n(331322),
    R = n(323384),
    z = n(646514),
    F = n(954040),
    M = n(165862),
    B = n(477782),
    L = n(866665),
    G = n(408278),
    D = n(365199),
    $ = n(404778),
    O = n(143129),
    W = n(845079),
    U = n(60597);
function K(e) {
    let { label: l, children: n } = e,
        i = a.useId();
    return (0, t.jsxs)("div", {
        role: "group",
        "aria-labelledby": i,
        className: U.uW,
        children: [(0, t.jsx)(h.D, { id: i, variant: "body-sm/medium", color: "text-subtle", children: l }), n],
    });
}
var q = n(762026),
    H = n(985965),
    V = n(843313);
let Q = new Set();
function X(e) {
    let {
            linkedApps: l,
            onOpenSettings: n,
            onConnectApp: a,
            removals: i,
            onUndoRemove: r,
            targetRemovals: s = Q,
            onUndoRemoveTarget: u,
            disabled: d,
        } = e,
        {
            callers: c,
            targets: m,
            projects: h,
            names: p,
            saved: g,
            setBuild: f,
            remove: j,
            setTargetBuild: x,
            removeTarget: C,
        } = l;
    return 0 === c.length && 0 === m.length
        ? (0, t.jsxs)("div", {
              className: V.nN,
              children: [
                  (0, t.jsx)(o.E, {
                      variant: "body-sm/normal",
                      color: "text-subtle",
                      children: y.intl.string(b.default.HLPZMu),
                  }),
                  (0, t.jsxs)("ul", {
                      className: V.Ge,
                      children: [
                          (0, t.jsxs)("li", {
                              className: V.KG,
                              children: [
                                  (0, t.jsx)(o.E, {
                                      variant: "body-md/semibold",
                                      color: "text-strong",
                                      children: y.intl.string(b.default.fRTWn2),
                                  }),
                                  (0, t.jsx)(o.E, {
                                      variant: "body-sm/normal",
                                      color: "text-subtle",
                                      children: y.intl.string(b.default.p7G7PQ),
                                  }),
                              ],
                          }),
                          (0, t.jsxs)("li", {
                              className: V.KG,
                              children: [
                                  (0, t.jsx)(o.E, {
                                      variant: "body-md/semibold",
                                      color: "text-strong",
                                      children: y.intl.string(b.default["5/XYee"]),
                                  }),
                                  (0, t.jsx)(o.E, {
                                      variant: "body-sm/normal",
                                      color: "text-subtle",
                                      children: y.intl.string(b.default.rdQhKP),
                                  }),
                              ],
                          }),
                      ],
                  }),
                  null != a
                      ? (0, t.jsx)("div", {
                            children: (0, t.jsx)(v.$, {
                                size: "sm",
                                variant: "primary",
                                text: y.intl.string(b.default["6ZzPbr"]),
                                disabled: d,
                                onClick: a,
                            }),
                        })
                      : null,
              ],
          })
        : (0, t.jsx)(T.F, {
              forceLevel: 2,
              children: (0, t.jsxs)("div", {
                  children: [
                      (0, t.jsxs)("div", {
                          className: V.Mf,
                          children: [
                              c.length > 0
                                  ? (0, t.jsx)(K, {
                                        label: y.intl.string(b.default.uLPdNT),
                                        children: (0, t.jsx)(_.B, {
                                            gap: 12,
                                            children: c.map((e) =>
                                                (0, t.jsx)(
                                                    Y,
                                                    {
                                                        navId: `conjure-linked-caller-${e.project_id}`,
                                                        otherName: p[e.project_id],
                                                        otherProject: h[e.project_id] ?? null,
                                                        sides: (0, q.cL)(l, e),
                                                        build: e.build,
                                                        purpose: e.purpose,
                                                        editable: !0,
                                                        removing: i.has(e.project_id),
                                                        disabled: d,
                                                        onBuildChange: (l) => f(e.project_id, l),
                                                        onRemove: () => j(e.project_id),
                                                        onUndoRemove: () => r(e.project_id),
                                                    },
                                                    e.project_id,
                                                ),
                                            ),
                                        }),
                                    })
                                  : null,
                              m.length > 0
                                  ? (0, t.jsx)(K, {
                                        label: y.intl.string(b.default.L3Bf1s),
                                        children: (0, t.jsx)(_.B, {
                                            gap: 12,
                                            children: m.map((e) => {
                                                let a = h[e.project_id] ?? null,
                                                    i = null != a && (0, w.jf)(a) && null != x && null != C;
                                                return (0, t.jsx)(
                                                    Y,
                                                    {
                                                        navId: `conjure-linked-target-${e.project_id}`,
                                                        otherName: p[e.project_id],
                                                        otherProject: a,
                                                        sides: (0, q.cs)(l, e),
                                                        build: e.build,
                                                        purpose: e.purpose,
                                                        editable: i,
                                                        removing: s.has(e.project_id),
                                                        disabled: d,
                                                        onBuildChange: (l) => x?.(e.project_id, l),
                                                        onRemove: () => C?.(e.project_id),
                                                        onUndoRemove: () => u?.(e.project_id),
                                                        onOpenTargetSettings:
                                                            null != a && (0, w.jf)(a) ? () => n(e.project_id) : void 0,
                                                    },
                                                    e.project_id,
                                                );
                                            }),
                                        }),
                                    })
                                  : null,
                              null != a
                                  ? (0, t.jsx)("div", {
                                        children: (0, t.jsx)(v.$, {
                                            size: "sm",
                                            variant: "secondary",
                                            text: y.intl.string(b.default.v3ACTL),
                                            disabled: d,
                                            onClick: a,
                                        }),
                                    })
                                  : null,
                          ],
                      }),
                      (0, t.jsx)("div", {
                          role: "status",
                          className: V.h5,
                          children: g
                              ? (0, t.jsx)(o.E, {
                                    variant: "body-sm/normal",
                                    color: "text-muted",
                                    children: y.intl.string(b.default["/d6saK"]),
                                })
                              : null,
                      }),
                  ],
              }),
          });
}
function Y(e) {
    let {
            navId: l,
            otherName: n,
            otherProject: i,
            sides: r,
            build: s,
            purpose: u,
            editable: d,
            removing: c,
            disabled: m,
            onBuildChange: h,
            onRemove: p,
            onUndoRemove: g,
            onOpenTargetSettings: f,
        } = e,
        j = a.useRef(null),
        x = y.intl.formatToPlainString(b.default.bzMlmh, { name: n }),
        C = d ? (0, q.Sj)(r, s) : null,
        S = d ? null : (0, q.ft)(r, s),
        k = (0, q.xP)(u);
    return (0, t.jsxs)("div", {
        className: V.nf,
        children: [
            (0, t.jsxs)("div", {
                className: V.nM,
                children: [
                    (0, t.jsxs)("div", {
                        className: V.yA,
                        children: [
                            null != i
                                ? (0, t.jsx)(W.A, { project: i, size: "header" })
                                : (0, t.jsx)("div", {
                                      className: V.Pz,
                                      children: (0, t.jsx)(R.AppsIcon, {
                                          size: "xxs",
                                          color: z.A.colors.INTERACTIVE_ICON_DEFAULT,
                                      }),
                                  }),
                            (0, t.jsx)(o.E, {
                                variant: "body-md/semibold",
                                color: "text-strong",
                                lineClamp: 1,
                                children: n,
                            }),
                        ],
                    }),
                    d
                        ? c
                            ? (0, t.jsx)(v.$, {
                                  size: "sm",
                                  variant: "secondary",
                                  text: y.intl.string(y.t.KyUKhT),
                                  disabled: m,
                                  onClick: g,
                              })
                            : (0, t.jsx)(F.Y, {
                                  targetElementRef: j,
                                  position: "bottom",
                                  align: "right",
                                  animation: F.Y.Animation.NONE,
                                  renderPopout: (e) => {
                                      let { closePopout: n } = e;
                                      return (0, t.jsx)(M.W, {
                                          "data-menu-migrated": !0,
                                          navId: l,
                                          "aria-label": x,
                                          onClose: n,
                                          onSelect: n,
                                          children: (0, t.jsxs)(B.rX, {
                                              children: [
                                                  null != f
                                                      ? (0, t.jsx)(B.Dr, {
                                                            id: "open-target",
                                                            label: y.intl.formatToPlainString(b.default.DfBXSF, {
                                                                target: r.target,
                                                            }),
                                                            action: f,
                                                        })
                                                      : null,
                                                  (0, t.jsx)(B.Dr, {
                                                      id: "remove",
                                                      color: "danger",
                                                      label: y.intl.string(b.default.bN1S9T),
                                                      action: p,
                                                  }),
                                              ],
                                          }),
                                      });
                                  },
                                  children: (e, l) => {
                                      let { onClick: n } = e,
                                          { isShown: a } = l;
                                      return (0, t.jsx)("div", {
                                          ref: j,
                                          className: V.hZ,
                                          children: (0, t.jsx)(L.m, {
                                              text: x,
                                              children: (0, t.jsx)(G.K, {
                                                  icon: D.MoreHorizontalIcon,
                                                  size: "sm",
                                                  variant: "icon-only",
                                                  "aria-label": x,
                                                  "aria-haspopup": "menu",
                                                  "aria-expanded": a,
                                                  disabled: m,
                                                  onClick: n,
                                              }),
                                          }),
                                      });
                                  },
                              })
                        : null != f
                          ? (0, t.jsx)(v.$, {
                                size: "sm",
                                variant: "secondary",
                                text: y.intl.formatToPlainString(b.default.DfBXSF, { target: r.target }),
                                disabled: m,
                                onClick: f,
                            })
                          : null,
                ],
            }),
            null != k ? (0, t.jsx)("div", { className: V.T4, children: (0, t.jsx)(H.A, { purpose: k }) }) : null,
            c
                ? (0, t.jsx)(o.E, {
                      variant: "body-sm/normal",
                      color: "text-feedback-critical",
                      children: y.intl.formatToPlainString(b.default.KdWkms, { name: n }),
                  })
                : d && null != C
                  ? (0, t.jsxs)(t.Fragment, {
                        children: [
                            null != C.testDataToggle
                                ? (0, t.jsxs)(t.Fragment, {
                                      children: [
                                          (0, t.jsx)($.c, {}),
                                          (0, t.jsx)(O.d, {
                                              label: C.testDataToggle.label,
                                              description: C.testDataToggle.description,
                                              checked: C.testDataToggle.checked,
                                              disabled: m,
                                              onChange: (e) => h(C.testDataToggle.buildFor(e)),
                                          }),
                                      ],
                                  })
                                : null,
                            null != C.note
                                ? (0, t.jsx)(o.E, { variant: "body-sm/normal", color: "text-muted", children: C.note })
                                : null,
                            C.legacyLiveUsesPreview
                                ? (0, t.jsx)("div", {
                                      children: (0, t.jsx)(v.$, {
                                          size: "sm",
                                          variant: "secondary",
                                          text: y.intl.string(b.default.oLIrTG),
                                          disabled: m,
                                          onClick: () => h(C.fixLiveBuild),
                                      }),
                                  })
                                : null,
                        ],
                    })
                  : null != S
                    ? (0, t.jsx)(o.E, { variant: "body-sm/normal", color: "text-subtle", children: S })
                    : null,
        ],
    });
}
var Z = n(381991),
    J = n(533835),
    ee = n(44252),
    el = n(136722),
    en = n(260509),
    et = n(317525),
    ea = n(71393),
    ei = n(576705),
    er = n(426035),
    es = n(814662),
    eu = n(652215);
function eo(e) {
    let {
        permissions: { settings: l, canChange: n, changing: i, setAllowed: r },
    } = e;
    return (0, t.jsx)(_.B, {
        gap: 16,
        children: (0, t.jsx)(_.B, {
            gap: 12,
            children: l.map((e, l) =>
                (0, t.jsxs)(
                    a.Fragment,
                    {
                        children: [
                            l > 0 ? (0, t.jsx)($.c, {}) : null,
                            (0, t.jsx)(O.d, {
                                label: e.name,
                                description:
                                    n && !e.held
                                        ? y.intl.string(y.t.nOtPMM)
                                        : !e.allowed && e.everyoneHas
                                          ? y.intl.string(b.default["qJ/3eC"])
                                          : e.requested
                                            ? void 0
                                            : y.intl.string(b.default["Y1cUP+"]),
                                checked: e.allowed,
                                disabled: !n || !e.held || null != i,
                                onChange: (l) => r(e.permission, l),
                            }),
                        ],
                    },
                    e.permission,
                ),
            ),
        }),
    });
}
var ed = n(128761),
    ec = n(503922);
let em = { preview: null, live: null };
async function eh(e, l) {
    try {
        return (function (e) {
            let l = -1 / 0,
                n = null;
            for (let t of e) {
                if (t.expired) continue;
                let e = (0, ed.YD)(t.createdAt);
                null != e && e > l && ((l = e), (n = t.createdAt));
            }
            if (null == n) return null;
            let t = (0, ed.lG)(n);
            return null == t.relative ? null : { relative: t.relative, absolute: t.absolute };
        })(await (0, ec.DM)(e, l));
    } catch {
        return null;
    }
}
var ep = n(822116);
function ev(e) {
    let { title: l, description: n, lastBackup: a } = e;
    return (0, t.jsxs)("li", {
        className: ep.nM,
        children: [
            (0, t.jsxs)("div", {
                className: ep.uV,
                children: [
                    (0, t.jsx)(o.E, { variant: "body-md/semibold", color: "text-strong", children: l }),
                    null != a
                        ? (0, t.jsx)(o.E, {
                              variant: "body-xs/normal",
                              color: "text-muted",
                              title: a.absolute ?? void 0,
                              children: y.intl.formatToPlainString(b.default.YQtn5L, { time: a.relative }),
                          })
                        : null,
                ],
            }),
            (0, t.jsx)(o.E, { variant: "body-sm/normal", color: "text-subtle", children: n }),
        ],
    });
}
function eg(e) {
    let {
            projectId: l,
            hasPreview: n,
            isLive: i,
            hasConnectedApps: r,
            disabled: s,
            onManageBackups: u,
            onOpenConnectedApps: d,
        } = e,
        c = (function (e, l, n) {
            let [t, i] = a.useState({ projectId: e, backups: em });
            return (
                a.useEffect(() => {
                    let t = !0;
                    return (
                        !(async function () {
                            let [a, r] = await Promise.all([
                                l ? eh(e, "preview") : Promise.resolve(null),
                                !l || n ? eh(e, "stable") : Promise.resolve(null),
                            ]);
                            t && i({ projectId: e, backups: { preview: a, live: r } });
                        })(),
                        () => {
                            t = !1;
                        }
                    );
                }, [e, l, n]),
                t.projectId === e ? t.backups : em
            );
        })(l, n, i);
    return (0, t.jsxs)("div", {
        className: ep.Mf,
        children: [
            (0, t.jsx)(o.E, {
                variant: "body-sm/normal",
                color: "text-subtle",
                children: y.intl.string(n ? b.default.rOjt5M : b.default.wRcCY8),
            }),
            (0, t.jsx)("ul", {
                className: ep.Ge,
                children: n
                    ? (0, t.jsxs)(t.Fragment, {
                          children: [
                              (0, t.jsx)(ev, {
                                  title: y.intl.string(b.default.cjJdqL),
                                  description: y.intl.string(b.default.NBIzSZ),
                                  lastBackup: c.preview,
                              }),
                              i
                                  ? (0, t.jsx)(ev, {
                                        title: y.intl.string(b.default.yLsAhA),
                                        description: y.intl.string(b.default.zhnA45),
                                        lastBackup: c.live,
                                    })
                                  : null,
                          ],
                      })
                    : (0, t.jsx)(ev, {
                          title: y.intl.string(b.default.h3WBgO),
                          description: y.intl.string(b.default.sk1otB),
                          lastBackup: c.live,
                      }),
            }),
            r
                ? (0, t.jsx)(o.E, {
                      variant: "body-sm/normal",
                      color: "text-muted",
                      children: y.intl.string(b.default.ktShzF),
                  })
                : null,
            (0, t.jsxs)(_.B, {
                direction: "horizontal",
                gap: 8,
                wrap: !0,
                children: [
                    null != u
                        ? (0, t.jsx)(v.$, {
                              size: "sm",
                              variant: "secondary",
                              text: y.intl.string(b.default.DwC4Rm),
                              disabled: s,
                              onClick: u,
                          })
                        : null,
                    r && null != d
                        ? (0, t.jsx)(v.$, {
                              size: "sm",
                              variant: "secondary",
                              text: y.intl.string(b.default.ApimDg),
                              disabled: s,
                              onClick: d,
                          })
                        : null,
                ],
            }),
        ],
    });
}
var ef = n(811359),
    ej = n(516521),
    ex = n(132581);
function eb(e) {
    let { children: l, className: n } = e,
        i = a.useRef(null),
        s = a.useRef(null),
        [u, o] = a.useState(!1);
    return (
        a.useEffect(() => {
            let e = i.current?.getScrollerNode(),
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
                (0, t.jsxs)(ej.Ch, {
                    ref: i,
                    className: r()(ex.XG, n),
                    disableFocusRingScope: !0,
                    children: [(0, t.jsx)("div", { className: ex.Qs, children: l }), (0, t.jsx)("div", { ref: s })],
                }),
                (0, t.jsx)("div", { className: r()(ex.Rv, { [ex.a0]: u }), "aria-hidden": !0 }),
            ],
        })
    );
}
var ey = n(616334),
    eC = n(638882),
    eS = n(559106),
    ek = n(750943),
    eA = n(22231),
    ew = n(241326),
    eN = n(765178),
    eP = n(191023),
    eE = n(152367),
    eI = n(95635),
    eT = n(95477),
    e_ = n(103557),
    eR = n(946274);
n(951178);
var ez = n(535466),
    eF = n(154600);
function eM(e) {
    let { iconURL: l, disabled: n, onChange: i, onRemove: s, onError: u } = e,
        o = a.useRef(null),
        d = null == l,
        c = a.useCallback(() => {
            (u(null), s?.());
        }, [u, s]);
    return (0, t.jsxs)("div", {
        className: eF.iA,
        children: [
            (0, t.jsx)(eS.vN, {
                children: (0, t.jsx)("button", {
                    type: "button",
                    className: r()(eF.Vs, { [eF.A6]: d }),
                    "aria-label": y.intl.string(d ? y.t["MsUY/S"] : b.default.iwCCor),
                    disabled: n,
                    onClick: () => o.current?.activateUploadDialogue(),
                    children: d
                        ? (0, t.jsx)(ek.ImagePlusIcon, { size: "md", color: "currentColor", "aria-hidden": !0 })
                        : (0, t.jsxs)(t.Fragment, {
                              children: [
                                  (0, t.jsx)("img", { className: eF.uP, src: l, alt: "" }),
                                  (0, t.jsx)("span", {
                                      className: eF.Jx,
                                      "aria-hidden": !0,
                                      children: (0, t.jsx)(eA.PencilIcon, {
                                          size: "custom",
                                          width: 20,
                                          height: 20,
                                          color: "currentColor",
                                      }),
                                  }),
                              ],
                          }),
                }),
            }),
            d || n || null == s
                ? null
                : (0, t.jsx)("div", {
                      className: eF.mI,
                      children: (0, t.jsx)(L.m, {
                          text: y.intl.string(b.default.gqtFOS),
                          children: (0, t.jsx)(G.K, {
                              icon: ew.TrashIcon,
                              variant: "critical-primary",
                              size: "sm",
                              "aria-label": y.intl.string(b.default.gqtFOS),
                              onClick: c,
                          }),
                      }),
                  }),
            (0, t.jsx)(eR.Ay, {
                ref: o,
                className: eF.Fg,
                multiple: !1,
                filters: [{ name: y.intl.string(y.t["Sp2NF+"]), extensions: ez.En }],
                maxFileSizeBytes: ez.Q0,
                onChange: (e, l) => {
                    ez.tr.has(l.type) ? (u(null), i(e)) : u(y.intl.string(b.default.TWrjpi));
                },
                onFileSizeError: () => u(y.intl.string(b.default.ZTAAMc)),
                "aria-hidden": !0,
            }),
        ],
    });
}
function eB(e) {
    let {
            iconURL: l,
            onIconChange: n,
            onIconRemove: i,
            coverURL: r,
            coverFromScreenshot: s,
            disabled: u,
            onCoverChange: c,
            onScreenshotCover: m,
            onCaptureCover: h,
            onAskConjureCover: p,
            onCoverRemove: g,
        } = e,
        f = a.useId(),
        j = a.useRef(null),
        [x, C] = a.useState(null),
        [S, k] = a.useState(!1),
        A = null == r,
        w = a.useCallback(() => {
            j.current?.activateUploadDialogue();
        }, []),
        N = a.useCallback(() => {
            (C(null), g());
        }, [g]),
        P = a.useCallback(async () => {
            if (null != h && null != m) {
                (C(null), k(!0));
                try {
                    let e = await h();
                    null != e
                        ? (m(e), eN.O.announce(y.intl.string(b.default.eQFG7M), "polite"))
                        : C(y.intl.string(b.default.KW9Lbz));
                } catch {
                    C(y.intl.string(b.default["/SoEe4"]));
                } finally {
                    k(!1);
                }
            }
        }, [h, m]);
    return (0, t.jsxs)("div", {
        role: "group",
        "aria-labelledby": f,
        className: eF.nL,
        children: [
            (0, t.jsx)(o.E, {
                id: f,
                variant: "body-md/medium",
                color: "text-strong",
                children: y.intl.string(b.default["6ZNmn9"]),
            }),
            (0, t.jsxs)("div", {
                className: eF.TW,
                children: [
                    A
                        ? ((null == h || null == m) && null == p) || u
                            ? (0, t.jsx)(eS.vN, {
                                  children: (0, t.jsxs)("button", {
                                      type: "button",
                                      className: eF.eS,
                                      "aria-label": y.intl.string(b.default.HX14dX),
                                      "aria-busy": S,
                                      disabled: u || S,
                                      onClick: w,
                                      children: [
                                          (0, t.jsx)(ek.ImagePlusIcon, {
                                              size: "md",
                                              color: "currentColor",
                                              "aria-hidden": !0,
                                          }),
                                          (0, t.jsx)(o.E, {
                                              tag: "span",
                                              variant: "body-sm/medium",
                                              color: "none",
                                              children: y.intl.string(b.default.HX14dX),
                                          }),
                                      ],
                                  }),
                              })
                            : (0, t.jsxs)("div", {
                                  className: eF.K6,
                                  "aria-busy": S,
                                  children: [
                                      (0, t.jsx)(v.$, {
                                          variant: "secondary",
                                          size: "sm",
                                          icon: ek.ImagePlusIcon,
                                          text: y.intl.string(b.default.HX14dX),
                                          disabled: S,
                                          onClick: w,
                                      }),
                                      null != h && null != m
                                          ? (0, t.jsx)(v.$, {
                                                variant: "secondary",
                                                size: "sm",
                                                icon: eP.ImageIcon,
                                                text: y.intl.string(b.default.oNaz83),
                                                loading: S,
                                                onClick: P,
                                            })
                                          : null,
                                      null != p
                                          ? (0, t.jsx)(v.$, {
                                                variant: "secondary",
                                                size: "sm",
                                                icon: eE.MagicWandIcon,
                                                text: y.intl.string(b.default.OmHPES),
                                                disabled: S,
                                                onClick: p,
                                            })
                                          : null,
                                  ],
                              })
                        : (0, t.jsxs)("div", {
                              className: eF.Nq,
                              "aria-busy": S,
                              children: [
                                  (0, t.jsx)("img", { className: eF.N4, src: r, alt: "" }),
                                  u
                                      ? null
                                      : (0, t.jsxs)("div", {
                                            className: eF.mE,
                                            children: [
                                                (0, t.jsx)(L.m, {
                                                    text: y.intl.string(b.default.hWGi2y),
                                                    children: (0, t.jsx)(G.K, {
                                                        icon: eI.UploadIcon,
                                                        variant: "overlay-secondary",
                                                        size: "md",
                                                        "aria-label": y.intl.string(b.default.hWGi2y),
                                                        disabled: S,
                                                        onClick: w,
                                                    }),
                                                }),
                                                null != h && null != m
                                                    ? (0, t.jsx)(L.m, {
                                                          text: y.intl.string(b.default.oNaz83),
                                                          children: (0, t.jsx)(G.K, {
                                                              icon: eP.ImageIcon,
                                                              variant: "overlay-secondary",
                                                              size: "md",
                                                              "aria-label": y.intl.string(b.default.oNaz83),
                                                              loading: S,
                                                              onClick: P,
                                                          }),
                                                      })
                                                    : null,
                                                null != p
                                                    ? (0, t.jsx)(L.m, {
                                                          text: y.intl.string(b.default.OmHPES),
                                                          children: (0, t.jsx)(G.K, {
                                                              icon: eE.MagicWandIcon,
                                                              variant: "overlay-secondary",
                                                              size: "md",
                                                              "aria-label": y.intl.string(b.default.OmHPES),
                                                              disabled: S,
                                                              onClick: p,
                                                          }),
                                                      })
                                                    : null,
                                                (0, t.jsx)(L.m, {
                                                    text: y.intl.string(b.default.GY3j4h),
                                                    children: (0, t.jsx)(G.K, {
                                                        icon: ew.TrashIcon,
                                                        variant: "critical-primary",
                                                        size: "md",
                                                        "aria-label": y.intl.string(b.default.GY3j4h),
                                                        disabled: S,
                                                        onClick: N,
                                                    }),
                                                }),
                                            ],
                                        }),
                                  S
                                      ? (0, t.jsx)("span", {
                                            className: eF.FG,
                                            children: (0, t.jsx)(d.y, { type: d.t.SPINNING_CIRCLE_SIMPLE }),
                                        })
                                      : null,
                              ],
                          }),
                    (0, t.jsxs)("div", {
                        className: eF._e,
                        children: [
                            (0, t.jsx)(eM, { iconURL: l, disabled: u, onChange: n, onRemove: i, onError: C }),
                            (0, t.jsx)(o.E, {
                                className: eF.h2,
                                variant: "body-xs/normal",
                                color: "text-muted",
                                children: y.intl.string(b.default.mG9jDA),
                            }),
                        ],
                    }),
                ],
            }),
            s
                ? (0, t.jsx)(o.E, {
                      variant: "body-xs/normal",
                      color: "text-subtle",
                      children: y.intl.string(b.default.eQFG7M),
                  })
                : null,
            null != x
                ? (0, t.jsx)(o.E, {
                      variant: "body-xs/normal",
                      color: "text-feedback-critical",
                      role: "alert",
                      children: x,
                  })
                : null,
            (0, t.jsx)(eR.Ay, {
                ref: j,
                className: eF.Fg,
                multiple: !1,
                filters: [{ name: y.intl.string(y.t["Sp2NF+"]), extensions: ez.En }],
                maxFileSizeBytes: ez.Q0,
                onChange: (e, l) => {
                    ez.tr.has(l.type) ? (C(null), c(e)) : C(y.intl.string(b.default.TWrjpi));
                },
                onFileSizeError: () => C(y.intl.string(b.default.ZTAAMc)),
                "aria-hidden": !0,
            }),
        ],
    });
}
function eL(e) {
    let {
        iconURL: l,
        onIconChange: n,
        onIconRemove: a,
        coverURL: i,
        coverFromScreenshot: r = !1,
        onCoverChange: s,
        onScreenshotCover: u,
        onCaptureCover: o,
        onAskConjureCover: d,
        onCoverRemove: c,
        name: m,
        nameError: h,
        onNameChange: p,
        description: v,
        onDescriptionChange: g,
        disabled: f = !1,
    } = e;
    return (0, t.jsxs)("div", {
        className: eF.D_,
        children: [
            (0, t.jsx)(eB, {
                iconURL: l,
                onIconChange: n,
                onIconRemove: a,
                coverURL: i,
                coverFromScreenshot: r,
                disabled: f,
                onCoverChange: s,
                onScreenshotCover: u,
                onCaptureCover: o,
                onAskConjureCover: d,
                onCoverRemove: c,
            }),
            (0, t.jsxs)("div", {
                className: eF.iB,
                children: [
                    (0, t.jsx)(eT.k, {
                        label: y.intl.string(b.default.GWBCF9),
                        value: m,
                        onChange: p,
                        error: h,
                        maxLength: 128,
                        disabled: f,
                        fullWidth: !0,
                    }),
                    (0, t.jsx)(e_.f, {
                        label: y.intl.string(b.default.ynaGa1),
                        placeholder: y.intl.string(b.default["I+3UTL"]),
                        value: v,
                        onChange: g,
                        maxLength: 400,
                        disabled: f,
                    }),
                ],
            }),
        ],
    });
}
var eG = n(821759),
    eD = n(60498);
function e$(e) {
    let { announce: l, onShown: n } = e,
        [i] = a.useState(l);
    return (
        a.useEffect(n, [n]),
        (0, t.jsx)(o.E, {
            variant: "body-sm/normal",
            color: "text-feedback-critical",
            role: i ? "alert" : void 0,
            children: y.intl.string(b.default["UU+oef"]),
        })
    );
}
function eO(e) {
    let { edit: l, disabled: n = !1 } = e,
        { failureKey: i, shownFailureKey: r, markFailureShown: s } = l,
        u = a.useCallback(() => {
            null != i && s(i);
        }, [i, s]);
    return null == l.checked
        ? null
        : (0, t.jsxs)(_.B, {
              gap: 8,
              children: [
                  (0, t.jsx)(O.d, {
                      label: y.intl.string(b.default.S6LZWc),
                      description: y.intl.string(b.default["rA1uk/"]),
                      checked: l.checked,
                      disabled: n || l.busy || l.saving,
                      onChange: l.setChecked,
                  }),
                  null != i ? (0, t.jsx)(e$, { announce: i !== r, onShown: u }, i) : null,
              ],
          });
}
var eW = n(407431),
    eU = n(352631),
    eK = n(722701),
    eq = n(811587),
    eH = n(959508),
    eV = n(912561),
    eQ = n(29790),
    eX = n(87594),
    eY = n(805251),
    eZ = n(78921),
    eJ = n(689140);
function e0(e) {
    let { viewRows: l, includes: n, addableAppChannelViews: a, onAddAppChannel: i, addAppChannelDisabled: r = !1 } = e;
    if (0 === l.length && 0 === n.length) return null;
    let s = l.filter((e) => e.missing);
    return (0, t.jsxs)(t.Fragment, {
        children: [
            (0, t.jsxs)(e1, {
                children: [
                    l.map((e) =>
                        (0, t.jsx)(
                            e2,
                            {
                                row: e,
                                onAddAppChannel: null != i && a?.has(e.view) ? i : void 0,
                                addAppChannelDisabled: r,
                            },
                            `view:${e.view}`,
                        ),
                    ),
                    n.map((e) => (0, t.jsx)(e5, { icon: eZ.P[e.icon], label: e.label, isNew: e.isNew }, e.key)),
                ],
            }),
            s.length > 0
                ? (0, t.jsx)(o.E, {
                      variant: "body-sm/normal",
                      color: "text-feedback-critical",
                      role: "alert",
                      children: y.intl.formatToPlainString(b.default.Z36A4Q, {
                          views: s.map((e) => e.name).join(", "),
                      }),
                  })
                : null,
        ],
    });
}
function e1(e) {
    let { children: l } = e;
    return (0, t.jsx)("ul", { className: eJ.Ge, children: l });
}
function e2(e) {
    let { row: l, onAddAppChannel: n, addAppChannelDisabled: a } = e;
    return l.missing
        ? (0, t.jsx)(e5, {
              icon: R.AppsIcon,
              label: y.intl.formatToPlainString(b.default.qRfT8T, { view: l.name }),
              invalid: !0,
              detail: l.channels.map((e) => `#${e}`).join(", "),
          })
        : 0 === l.channels.length
          ? (0, t.jsx)(e5, {
                icon: R.AppsIcon,
                label: l.name,
                action:
                    null != n
                        ? (0, t.jsx)(v.$, {
                              type: "button",
                              variant: "secondary",
                              size: "sm",
                              text: y.intl.string(b.default["3g7BVY"]),
                              "aria-label": y.intl.formatToPlainString(b.default.hO48cB, { view: l.name }),
                              disabled: a,
                              onClick: () => n(l),
                          })
                        : void 0,
            })
          : (0, t.jsx)(e5, {
                icon: R.AppsIcon,
                label: l.channels.join(", "),
                kind: y.intl.string(b.default.xI4N6Q),
                isNew: l.createsChannel,
            });
}
function e5(e) {
    let { icon: l, label: n, isNew: a = !1, invalid: i = !1, kind: r, detail: s, action: u } = e;
    return (0, t.jsxs)("li", {
        className: eJ.nM,
        children: [
            (0, t.jsx)(l, { size: "refresh_sm", color: "currentColor", className: eJ.aL, "aria-hidden": !0 }),
            (0, t.jsx)("div", {
                className: eJ.xZ,
                children: (0, t.jsx)(o.E, {
                    variant: "body-md/medium",
                    color: i ? "text-feedback-critical" : "text-default",
                    lineClamp: 1,
                    children: n,
                }),
            }),
            null != r
                ? (0, t.jsx)("div", {
                      className: eJ.Ji,
                      children: (0, t.jsx)(o.E, { variant: "body-xs/normal", color: "text-subtle", children: r }),
                  })
                : null,
            null != s && "" !== s
                ? (0, t.jsx)("div", {
                      className: eJ.qn,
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
                      className: eJ._V,
                      children: (0, t.jsx)(eY.E, { type: "new", variant: "primary" }),
                  })
                : null,
            null != u ? (0, t.jsx)("div", { className: eJ.vX, children: u }) : null,
        ],
    });
}
var e3 = n(734057),
    e6 = n(984782);
n(647193);
let e4 = new Set();
function e8(e) {
    let l,
        n,
        i,
        u,
        o,
        d,
        c,
        m,
        h,
        { project: p, rows: v, onAddAppChannel: g, addAppChannelDisabled: f } = e,
        {
            viewRows: j,
            includes: x,
            addableAppChannelViews: C,
        } = ((l = p?.id),
        (n = (0, s.bG)([eK.A], () => (null != l ? eK.A.getPublishStatus(l) : null), [l])),
        (i = n?.views ?? null),
        (u = i?.mounts.appChannels),
        (o = (0, s.cf)(
            [e3.A],
            () =>
                Object.fromEntries(
                    (u ?? []).map((e) => {
                        let { id: l } = e;
                        return [l, e3.A.getChannel(l)?.name];
                    }),
                ),
            [u],
        )),
        (c =
            null !=
            (d = a.useMemo(() => {
                if (null == p || null == n || null == i) return null;
                let e = (0, eQ.$0)(i, {
                    personal: "user" === p.install_scope,
                    live: (0, eq.lE)(n.publishState),
                    channelName: (e) => o[e],
                    buildAppChannels: n.previewAppChannels,
                });
                return (0, eQ.zw)(e, i.views, i.mounts.appChannels).map((e) => ({
                    ...e,
                    createsChannel: !1,
                    appChannels: e.appChannels.map((e) => ({ ...e, creates: !1 })),
                }));
            }, [p, n, i, o]))),
        (m = a.useMemo(() => {
            if (null == p) return [];
            let e = (0, e6.Dy)(p, n, null);
            return c ? (0, e6.Ig)(e) : e;
        }, [p, n, c])),
        (h = a.useMemo(() => {
            if (null == p || "user" === p.install_scope || null == d) return e4;
            let e = i?.newViewChannels ?? [],
                l = new Set(
                    e.map((e) => {
                        let { view: l } = e;
                        return l;
                    }),
                ),
                n = new Set(d.filter((e) => e.appChannels.length > 0).map((e) => e.view)),
                t = e.filter((e) => {
                    let { view: l } = e;
                    return !n.has(l);
                }).length;
            if (d.reduce((e, l) => e + l.appChannels.length, 0) + t >= 5) return e4;
            let a = d.filter((e) => !e.missing && 0 === e.channels.length && !l.has(e.view)).map((e) => e.view);
            return a.length > 0 ? new Set(a) : e4;
        }, [p, d, i])),
        { viewRows: d ?? [], includes: m, addableAppChannelViews: h }),
        S = j.length > 0 || x.length > 0;
    return S || null != v
        ? (0, t.jsxs)(K, {
              label: y.intl.string(b.default.UnSVli),
              children: [
                  (0, t.jsx)(e0, {
                      viewRows: j,
                      includes: x,
                      addableAppChannelViews: C,
                      onAddAppChannel: g,
                      addAppChannelDisabled: f,
                  }),
                  null != v ? (0, t.jsx)("div", { className: r()(U.Ge, S && U.$p), children: v }) : null,
              ],
          })
        : null;
}
var e7 = n(453430);
let e9 = {
        project: b.default.W0eQfN,
        permissions: b.default.mfJiDj,
        app: b.default.lFaJYF,
        secrets: b.default.vDpCPU,
        linked: b.default.fBEHdq,
        database: b.default["8sBs86"],
    },
    le = {
        project: "project",
        permissions: "permissions",
        app: "app",
        secrets: "app",
        linked: "linked",
        database: "project",
    },
    ll = [],
    ln = new Set();
function lt(e) {
    let { message: l, announce: n } = e,
        [i] = a.useState(n);
    return (0, t.jsx)(o.E, {
        variant: "body-sm/normal",
        color: "text-feedback-critical",
        role: i ? "alert" : void 0,
        children: l,
    });
}
function la(e) {
    let { errors: l, failureKey: n } = e,
        i = l.map((e) => `${n}:${e}`),
        r = i.join("\n"),
        [s, u] = a.useState({ keyList: "", keys: ll, seen: ln });
    return (s.keyList !== r && u({ keyList: r, keys: i, seen: new Set([...s.seen, ...s.keys]) }), 0 === l.length)
        ? null
        : (0, t.jsx)("div", {
              className: e7.jc,
              children: l.map((e, l) => (0, t.jsx)(lt, { message: e, announce: !s.seen.has(i[l]) }, i[l])),
          });
}
function li(e, l) {
    if (null == l) return;
    let n = e.getBoundingClientRect(),
        t = l.getBoundingClientRect(),
        a = e.offsetWidth > 0 ? n.width / e.offsetWidth : 1,
        i = Number.parseFloat(getComputedStyle(e).scrollPaddingInlineStart),
        r = (Number.isNaN(i) ? 0 : i) * a;
    t.left < n.left + r
        ? (e.scrollLeft -= (n.left + r - t.left) / a)
        : t.right > n.right - r && (e.scrollLeft += (t.right - (n.right - r)) / a);
}
function lr(e) {
    let { selectedTab: l, children: n } = e,
        i = a.useRef(null);
    return (
        a.useEffect(() => {
            let e = i.current;
            null != e && li(e, e.querySelector('[role="tab"][aria-selected="true"]'));
        }, [l]),
        (0, t.jsx)("div", { ref: i, className: e7.OW, onFocus: (e) => li(e.currentTarget, e.target), children: n })
    );
}
function ls(e) {
    let {
            projectId: l,
            guildId: n,
            initialTab: i,
            scopeKeys: R,
            note: z,
            notifyAgent: F,
            isPreview: M,
            onSaved: B,
            onOpenChat: L,
            onOpenDatabaseHistory: G,
            onSubmittingChange: D,
            transitionState: $,
            onClose: W,
        } = e,
        q = (0, s.bG)([w.Ay], () => w.Ay.getProject(l), [l]),
        H = (0, s.bG)([g.Ay], () => "open" === g.Ay.getConnState(l), [l]),
        V = null != q && (0, w.PV)(q),
        Q = null != q && (0, w.jf)(q),
        Y = (0, J.A)(q ?? null),
        [ed, ec] = a.useState(!1),
        [em, eh] = a.useState(0);
    a.useEffect(() => {
        D?.(ed);
    }, [D, ed]);
    let ep = a.useCallback(async () => {
            ed || (await W());
        }, [W, ed]),
        ev = a.useRef(!1),
        ej = a.useCallback((e) => {
            ev.current
                ? (0, u.A)({
                      title: y.intl.string(y.t.pvRCSu),
                      subtitle: y.intl.string(y.t.DRi46S),
                      confirmText: y.intl.string(y.t["6GQDFu"]),
                      cancelText: y.intl.string(y.t.DmDzZB),
                      variant: "critical",
                      onConfirm: e,
                  })
                : e();
        }, []),
        ex = a.useCallback(
            (e) => {
                ej(() => {
                    var n;
                    ((n = e.name),
                        (0, g.ensureConnection)(l),
                        (0, g.dv)(l, y.intl.formatToPlainString(b.default.Qzbwab, { view: n })),
                        null != L ? L() : (0, Z.A)(l),
                        W());
                });
            },
            [ej, W, L, l],
        ),
        eS = a.useCallback(() => {
            ej(() => {
                ((0, x.MP)(l, y.intl.string(b.default.Lzc5tO)), null != L ? L() : (0, Z.A)(l), W());
            });
        }, [ej, W, L, l]),
        ek = a.useCallback(() => {
            ej(() => {
                ((0, j.A)(l), null != L ? L() : (0, Z.A)(l), W());
            });
        }, [ej, W, L, l]),
        eA = a.useCallback(() => {
            ej(() => {
                (W(),
                    null != G
                        ? G()
                        : (0, f.A)({
                              projectId: l,
                              initialTab: "database",
                              restoreDisabled: !0,
                              onRestoreVersion: () => {},
                          }));
            });
        }, [ej, W, G, l]),
        ew = (function (e, l) {
            let {
                    readOnly: n = !1,
                    locked: i = !1,
                    onAddAppChannel: r,
                    onAskConjureCover: u,
                } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
                {
                    iconURL: d,
                    coverURL: c,
                    coverFromScreenshot: m,
                    description: h,
                    liveReload: p,
                    name: v,
                    nameError: g,
                    nameChanged: f,
                    sharingMode: j,
                    sharingOptions: x,
                    sharingLoading: C,
                    canChangeSharing: S,
                    supportsVisibility: k,
                    saving: A,
                    saveError: N,
                    canSave: P,
                    handleIconChange: E,
                    handleIconRemove: I,
                    handleCoverChange: R,
                    handleScreenshotCoverChange: z,
                    handleCoverRemove: F,
                    handleNameChange: M,
                    handleDescriptionChange: B,
                    handleSharingModeChange: L,
                    handleLiveReloadChange: G,
                    submit: D,
                } = (0, eX.A)(e, l, "without_collaboration", { saveTimeoutMs: 15e3 }),
                $ = A || n || i,
                W = (0, eD.AJ)(e),
                q = (function (e) {
                    let l = (0, eD.GB)(e),
                        [n, t] = a.useState(null),
                        [i, r] = a.useState(!1),
                        [s, u] = a.useState(!1);
                    null == n || null == l || l.pending || n !== l.enabled || (t(null), u(!1));
                    let o = null != l && null != n && n !== l.enabled,
                        d = s || l?.error != null,
                        [c, m] = a.useState(0),
                        h = l?.error != null,
                        [p, v] = a.useState(h);
                    p !== h && (v(h), !h || i || s || m((e) => e + 1));
                    let [g, f] = a.useState(null),
                        j = a.useCallback((e) => {
                            (t(e), u(!1));
                        }, []),
                        x = a.useCallback(async () => {
                            if (!o || null == n) return !0;
                            (r(!0), u(!1));
                            let l = await (0, eG.C$)(e, n);
                            return (r(!1), l ? t(null) : (u(!0), m((e) => e + 1)), l);
                        }, [n, o, e]);
                    return {
                        checked: null == l ? null : o ? n : l.enabled,
                        busy: l?.pending === !0,
                        failed: d,
                        saveFailed: s,
                        failureKey: d ? c : null,
                        shownFailureKey: g,
                        markFailureShown: f,
                        hasEdit: o,
                        saving: i,
                        setChecked: j,
                        submit: x,
                    };
                })(e),
                H = (function (e) {
                    let l = (0, s.bG)([w.Ay], () => w.Ay.getProject(e)?.install_scope, [e]),
                        n = (0, s.bG)([eK.A], () => eK.A.getPublishStatus(e), [e]),
                        t = (0, s.bG)([eH.A], () => eH.A.getPending(e), [e]),
                        i = "user" === l,
                        r = n?.views ?? null,
                        u = r?.views ?? null,
                        o = null != n && (0, eq.lE)(n.publishState),
                        d = a.useMemo(() => {
                            if (null == r || null == n) return null;
                            let e = (0, eQ.$0)(r, { personal: i, live: o, buildAppChannels: n.previewAppChannels });
                            return i ? e : (0, eQ.mT)(e, r);
                        }, [o, i, n, r]),
                        c = !i && null != d && null != u && u.length > 0 && d.appChannels.length > 0,
                        m =
                            null != t
                                ? null != t.activity || null != t.voiceChannel
                                : i || r?.requestedAppLauncher == null
                                  ? o && null != r
                                      ? null != r.mounts.activity || null != r.mounts.voiceChannel
                                      : null != d && (null != d.activity || null != d.voiceChannel)
                                  : r.requestedAppLauncher,
                        [h, p] = a.useState(void 0),
                        v = h ?? m,
                        g = c && void 0 !== h && h !== m,
                        f = a.useCallback((e) => p(e === m ? void 0 : e), [m]),
                        j = a.useCallback(() => {
                            if (!g || null == d || null == u) return;
                            let l = v
                                ? {
                                      activity: (0, eQ.k5)("activity", d, u),
                                      voiceChannel: (0, eQ.k5)("voice_channel", d, u),
                                  }
                                : { activity: null, voiceChannel: null };
                            ((0, eV.O)(e, l), p(void 0));
                        }, [v, g, d, e, u]);
                    return { available: c, checked: v, hasEdit: g, onChange: f, submit: j };
                })(e),
                V = (0, s.bG)([w.Ay], () => w.Ay.getProject(e), [e]),
                Q = a.useCallback(() => (0, eC.A)(e, { refresh: !0 }), [e]),
                X = k && !W,
                Y = X || null != q.checked,
                Z = x.find((e) => e.value === j),
                J = (0, t.jsx)(T.F, {
                    forceLevel: 2,
                    children: (0, t.jsxs)("div", {
                        className: U.Mf,
                        children: [
                            n
                                ? (0, t.jsx)(o.E, {
                                      variant: "body-sm/normal",
                                      color: "text-muted",
                                      children: y.intl.string(b.default.s7VnVF),
                                  })
                                : null,
                            W ? (0, t.jsx)(eW.A, { projectId: e }) : null,
                            (0, t.jsx)(_.B, {
                                gap: 16,
                                children: (0, t.jsx)(eL, {
                                    iconURL: d,
                                    onIconChange: E,
                                    onIconRemove: I,
                                    coverURL: c,
                                    coverFromScreenshot: m,
                                    onCoverChange: R,
                                    onScreenshotCover: z,
                                    onCaptureCover: Q,
                                    onAskConjureCover: n || W ? void 0 : u,
                                    onCoverRemove: F,
                                    name: v,
                                    nameError: g,
                                    onNameChange: M,
                                    description: h,
                                    onDescriptionChange: B,
                                    disabled: $,
                                }),
                            }),
                            (0, t.jsx)(e8, {
                                project: V,
                                rows: H.available
                                    ? (0, t.jsx)(O.d, {
                                          label: y.intl.string(b.default.g3wbSF),
                                          description: y.intl.string(b.default.Ptow8q),
                                          checked: H.checked,
                                          disabled: $,
                                          onChange: H.onChange,
                                      })
                                    : void 0,
                                onAddAppChannel: n ? void 0 : r,
                                addAppChannelDisabled: $,
                            }),
                            Y
                                ? (0, t.jsxs)(K, {
                                      label: y.intl.string(b.default.Rdc7MC),
                                      children: [
                                          X
                                              ? (0, t.jsx)(eU.A, {
                                                    options: x,
                                                    value: j,
                                                    loading: C,
                                                    disabled: $ || !S,
                                                    helperText: Z?.description,
                                                    onChange: L,
                                                })
                                              : null,
                                          (0, t.jsx)(eO, { edit: q, disabled: n || i }),
                                      ],
                                  })
                                : null,
                            p.available
                                ? (0, t.jsx)(K, {
                                      label: y.intl.string(b.default["+HIVFh"]),
                                      children: (0, t.jsx)(O.d, {
                                          label: y.intl.string(b.default.JhM1yt),
                                          description: y.intl.string(b.default["1nbSIA"]),
                                          checked: p.checked,
                                          disabled: $,
                                          onChange: G,
                                      }),
                                  })
                                : null,
                        ],
                    }),
                }),
                ee = q.saveFailed ? y.intl.string(b.default["9JPr8h"]) : null,
                el = a.useMemo(() => [...new Set([N, ee].filter((e) => null != e))], [ee, N]),
                en = q.submit,
                et = H.submit,
                ea = a.useCallback(async () => {
                    et();
                    let [e, l] = await Promise.all([D(), en()]);
                    return e ?? (l ? null : "project");
                }, [D, et, en]);
            return {
                fields: J,
                canSave: P || (!n && (q.hasEdit || H.hasEdit)),
                saving: A || q.saving,
                nameChanged: f,
                saveErrors: el,
                submit: ea,
            };
        })(l, q?.guild_id ?? n ?? void 0, { readOnly: !V, locked: ed, onAddAppChannel: ex, onAskConjureCover: ek }),
        eN = (function (e, l) {
            let [n, t] = a.useState(e),
                [i, r] = a.useState(P),
                [u, o] = a.useState(E),
                [d, c] = a.useState(I),
                [m, h] = a.useState(!1),
                [p, v] = a.useState(!1);
            n !== e && (t(e), r(P), o(E), c(I), h(!1), v(!1));
            let g = (0, s.bG)([w.Ay], () => w.Ay.getProject(e)?.guild_id ?? null, [e]);
            a.useEffect(() => {
                l && null != g && "unattempted" === w.Ay.getGuildProjectsFetchState(g) && (0, A.EY)(g);
            }, [l, g]);
            let f = a.useRef(e);
            a.useEffect(() => {
                f.current = e;
            }, [e]);
            let j = (0, s.yK)(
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
                let n = !0;
                return (
                    !(async function () {
                        try {
                            let l = await (0, N.k_)(e);
                            if (!n) return;
                            (r(l.callers), c({ live: !0 === l.live, hasPreview: l.has_preview }));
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
                                let l = await (0, N.n9)(e, j);
                                n && o(l.targets);
                            } catch {}
                        })(),
                        () => {
                            n = !1;
                        }
                    );
                }, [e, l, j]));
            let x = (0, s.bG)([w.Ay], () => w.Ay.getProject(e), [e]),
                C = (0, s.cf)(
                    [w.Ay],
                    () =>
                        Object.fromEntries(
                            [...i, ...u].map((e) => {
                                let { project_id: l } = e;
                                return [l, w.Ay.getProject(l)];
                            }),
                        ),
                    [i, u],
                ),
                S = a.useMemo(
                    () =>
                        Object.fromEntries(
                            [...i, ...u].map((e) => {
                                let { project_id: l } = e;
                                return [
                                    l,
                                    C[l]?.name ?? y.intl.formatToPlainString(b.default.HHCa93, { projectId: l }),
                                ];
                            }),
                        ),
                    [i, C, u],
                ),
                k = a.useCallback(
                    async (l, n) => {
                        (h(!1), v(!1));
                        try {
                            await (0, N.Ol)(e, l, { build: n });
                        } catch {
                            return (f.current === e && h(!0), !1);
                        }
                        return (
                            f.current !== e ||
                            (v(!0), r((e) => e.map((e) => (e.project_id === l ? { ...e, build: n } : e))), !0)
                        );
                    },
                    [e],
                ),
                T = a.useCallback(
                    async (l) => {
                        (h(!1), v(!1));
                        try {
                            await (0, N.pc)(e, l);
                        } catch {
                            return (f.current === e && h(!0), !1);
                        }
                        return f.current !== e || (v(!0), r((e) => e.filter((e) => e.project_id !== l)), !0);
                    },
                    [e],
                ),
                _ = a.useCallback(
                    async (l, n) => {
                        (h(!1), v(!1));
                        try {
                            await (0, N.Ol)(l, e, { build: n });
                        } catch {
                            return (f.current === e && h(!0), !1);
                        }
                        return (
                            f.current !== e ||
                            (v(!0), o((e) => e.map((e) => (e.project_id === l ? { ...e, build: n } : e))), !0)
                        );
                    },
                    [e],
                ),
                R = a.useCallback(
                    async (l) => {
                        (h(!1), v(!1));
                        try {
                            await (0, N.pc)(l, e);
                        } catch {
                            return (f.current === e && h(!0), !1);
                        }
                        return f.current !== e || (v(!0), o((e) => e.filter((e) => e.project_id !== l)), !0);
                    },
                    [e],
                );
            return {
                name: x?.name ?? y.intl.formatToPlainString(b.default.HHCa93, { projectId: e }),
                project: x ?? null,
                live: d.live,
                hasPreview: d.hasPreview,
                callers: i,
                targets: u,
                projects: C,
                names: S,
                failed: m,
                saved: p,
                setBuild: k,
                remove: T,
                setTargetBuild: _,
                removeTarget: R,
            };
        })(l, Q),
        eP = (function (e, l) {
            let [n, t] = a.useState({}),
                [i, r] = a.useState({}),
                [s, u] = a.useState(S),
                [o, d] = a.useState(S),
                [c, m] = a.useState(!1),
                [h, p] = a.useState({}),
                { callers: v, targets: g, setBuild: f, remove: j, setTargetBuild: x, removeTarget: b } = e,
                y = v.flatMap((e) => {
                    let { project_id: l, build: t } = e,
                        a = n[l];
                    return s.has(l) || null == a || a === t ? [] : [{ key: `c:${l}`, id: l, side: "caller", edit: a }];
                }),
                A = v
                    .filter((e) => {
                        let { project_id: l } = e;
                        return s.has(l);
                    })
                    .map((e) => {
                        let { project_id: l } = e;
                        return { key: `c:${l}`, id: l, side: "caller", edit: "remove" };
                    }),
                w = g.flatMap((e) => {
                    let { project_id: l, build: n } = e,
                        t = i[l];
                    return o.has(l) || null == t || t === n ? [] : [{ key: `t:${l}`, id: l, side: "target", edit: t }];
                }),
                N = g
                    .filter((e) => {
                        let { project_id: l } = e;
                        return o.has(l);
                    })
                    .map((e) => {
                        let { project_id: l } = e;
                        return { key: `t:${l}`, id: l, side: "target", edit: "remove" };
                    }),
                P = [...y, ...A, ...w, ...N],
                E = l && P.length > 0,
                I = Object.fromEntries(
                    P.map((e) => {
                        let { key: l, edit: n } = e;
                        return [l, n];
                    }),
                ),
                T = Object.entries(h).some((e) => {
                    let [l, n] = e;
                    return I[l] === n;
                }),
                _ = a.useMemo(
                    () => ({
                        ...e,
                        failed: T,
                        callers: v.map((e) => {
                            let l = n[e.project_id];
                            return null == l ? e : { ...e, build: l };
                        }),
                        targets: g.map((e) => {
                            let l = i[e.project_id];
                            return null == l ? e : { ...e, build: l };
                        }),
                        setBuild: (e, l) => {
                            let n = v.find((l) => l.project_id === e)?.build;
                            return (
                                t((t) => {
                                    let { [e]: a, ...i } = t;
                                    return l === n ? i : { ...i, [e]: l };
                                }),
                                p((l) => k(l, `c:${e}`)),
                                Promise.resolve(!0)
                            );
                        },
                        remove: (e) => (u((l) => new Set(l).add(e)), p((l) => k(l, `c:${e}`)), Promise.resolve(!0)),
                        ...(null != x
                            ? {
                                  setTargetBuild: (e, l) => {
                                      let n = g.find((l) => l.project_id === e)?.build;
                                      return (
                                          r((t) => {
                                              let { [e]: a, ...i } = t;
                                              return l === n ? i : { ...i, [e]: l };
                                          }),
                                          p((l) => k(l, `t:${e}`)),
                                          Promise.resolve(!0)
                                      );
                                  },
                              }
                            : {}),
                        ...(null != b
                            ? {
                                  removeTarget: (e) => (
                                      d((l) => new Set(l).add(e)),
                                      p((l) => k(l, `t:${e}`)),
                                      Promise.resolve(!0)
                                  ),
                              }
                            : {}),
                    }),
                    [n, v, T, e, b, x, i, g],
                ),
                R = a.useCallback((e) => {
                    (u((l) => {
                        let n = new Set(l);
                        return (n.delete(e), n);
                    }),
                        p((l) => k(l, `c:${e}`)));
                }, []);
            return {
                view: _,
                removals: s,
                undoRemove: R,
                targetRemovals: o,
                undoRemoveTarget: a.useCallback((e) => {
                    (d((l) => {
                        let n = new Set(l);
                        return (n.delete(e), n);
                    }),
                        p((l) => k(l, `t:${e}`)));
                }, []),
                hasEdits: E,
                saving: c,
                submit: async function () {
                    if (!E) return !0;
                    function e(e) {
                        let { key: l, id: n, side: a, edit: i } = e;
                        ("caller" === a
                            ? "remove" === i
                                ? u((e) => new Set([...e].filter((e) => e !== n)))
                                : t((e) => (e[n] === i ? k(e, n) : e))
                            : "remove" === i
                              ? d((e) => new Set([...e].filter((e) => e !== n)))
                              : r((e) => (e[n] === i ? k(e, n) : e)),
                            p((e) => (e[l] === i ? k(e, l) : e)));
                    }
                    (m(!0), p({}));
                    try {
                        let l = await Promise.all(
                            P.map(async function (l) {
                                let n =
                                        "caller" === l.side
                                            ? "remove" === l.edit
                                                ? j(l.id)
                                                : f(l.id, l.edit)
                                            : "remove" === l.edit
                                              ? (b?.(l.id) ?? Promise.resolve(!1))
                                              : (x?.(l.id, l.edit) ?? Promise.resolve(!1)),
                                    t = await (0, C.W)(n);
                                return t.answered
                                    ? (t.value && e(l), t.value)
                                    : ((0, C.a)(n, (n) => {
                                          n && e(l);
                                      }),
                                      !1);
                            }),
                        );
                        return (
                            p(
                                Object.fromEntries(
                                    P.filter((e, n) => !l[n]).map((e) => {
                                        let { key: l, edit: n } = e;
                                        return [l, n];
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
        })(eN, Q),
        eE = (function (e) {
            let {
                    guildId: l,
                    requested: n,
                    approved: t,
                    unread: i,
                } = (0, s.cf)(
                    [w.Ay],
                    () => {
                        let l = w.Ay.getProject(e),
                            n = w.Ay.getIntegrationStatus(e);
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
                    serverName: r,
                    canChange: u,
                    heldFlags: o,
                    everyoneFlags: d,
                } = (0, s.cf)(
                    [w.Ay, ea.A, et.A, ei.A],
                    () => {
                        let n = null == l ? null : ea.A.getGuild(l),
                            t = w.Ay.getProject(e);
                        return {
                            serverName: n?.name ?? "",
                            canChange: null != n && null != t && ei.A.can(eu.xBc.MANAGE_GUILD, n) && (0, er.k5)(t, n),
                            heldFlags: null == n ? null : ei.A.getGuildPermissions(n),
                            everyoneFlags: null == n ? null : (et.A.getRole(n.id, (0, en.af)(n))?.permissions ?? null),
                        };
                    },
                    [l, e],
                );
            a.useEffect(() => {
                i &&
                    (async function () {
                        try {
                            await (0, A.U1)(e);
                        } catch {}
                    })();
            }, [e, i]);
            let c = a.useMemo(() => {
                    if (null == n || null == t) return null;
                    let e = el.iu(n),
                        l = el.iu(t),
                        a = el.kg(e, l).toString();
                    return (0, es.V6)(a).map((n) => {
                        let { permission: t, name: a } = n,
                            i = el.iu(t);
                        return {
                            permission: t,
                            name: a,
                            allowed: el.zy(l, i),
                            requested: el.zy(e, i),
                            held: null != o && el.zy(o, i),
                            everyoneHas: null != d && (el.zy(d, i) || el.zy(d, eu.xBc.ADMINISTRATOR)),
                        };
                    });
                }, [n, t, o, d]),
                [m, h] = a.useState(null),
                [p, v] = a.useState(!1),
                g = a.useCallback(
                    async (l, n) => {
                        (h(l), v(!1));
                        try {
                            await (0, A.tp)(e, n ? { allow: l } : { deny: l });
                        } catch {
                            v(!0);
                        } finally {
                            h(null);
                        }
                    },
                    [e],
                );
            return (0, s.bG)([w.Ay], () => null != w.Ay.getProject(e), [e]) && null != l && null != c
                ? { settings: c, serverName: r, canChange: u, changing: m, failed: p, setAllowed: g }
                : null;
        })(l),
        eI = (function (e, l) {
            let n = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
                [t, i] = a.useState({}),
                [r, s] = a.useState(!1),
                [u, o] = a.useState(!1),
                d = a.useRef(0),
                c = a.useMemo(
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
                m = l?.settings,
                h = a.useCallback(
                    (e, l) => {
                        let n = m?.find((l) => l.permission === e)?.allowed;
                        (i((t) => {
                            let { [e]: a, ...i } = t;
                            return l === n ? i : { ...i, [e]: l };
                        }),
                            o(!1));
                    },
                    [m],
                ),
                p = a.useMemo(
                    () =>
                        null == l
                            ? null
                            : {
                                  ...l,
                                  settings: l.settings.map((e) => {
                                      let l = t[e.permission];
                                      return null == l || l === e.allowed ? e : { ...e, allowed: l };
                                  }),
                                  changing: r || n ? (c[0]?.permission ?? "saving") : l.changing,
                                  failed: u || l.failed,
                                  setAllowed: h,
                              },
                    [c, t, u, n, l, r, h],
                ),
                v = a.useCallback(async () => {
                    if (0 === c.length) return !0;
                    let l = (e) =>
                        c
                            .filter((l) => l.allowed === e)
                            .reduce((e, l) => el.WQ(e, el.iu(l.permission)), el.BY)
                            .toString();
                    (s(!0), o(!1));
                    let n = ++d.current,
                        a = (0, A.tp)(e, { allow: l(!0), deny: l(!1) });
                    try {
                        if (!(await (0, C.W)(a)).answered)
                            return (
                                (0, C.a)(a, () => {
                                    d.current === n && (i((e) => (e === t ? {} : e)), o(!1));
                                }),
                                o(!0),
                                !1
                            );
                        return (i({}), !0);
                    } catch {
                        return (o(!0), !1);
                    } finally {
                        s(!1);
                    }
                }, [c, t, e]);
            return { view: p, hasEdits: c.length > 0, saving: r, submit: v };
        })(l, eE, ed),
        eT = eI.view,
        [e_, eR] = a.useState(null);
    return (0, t.jsx)(ef.A, {
        projectId: l,
        scopeKeys: R,
        note: z,
        notifyAgent: F,
        isPreview: M,
        onSaved: B,
        locked: ed,
        saveTimeoutMs: 15e3,
        children: (e) => {
            let n,
                a = [];
            (null != q && a.push("project"),
                null != eT && eT.settings.length > 0 && a.push("permissions"),
                e.loaded && e.valueCount > 0 && a.push("app"),
                e.secretCount > 0 && a.push("secrets"),
                (Q || eN.callers.length > 0 || eN.targets.length > 0) && a.push("linked"),
                Q && a.push("database"));
            let s = [e_, i].find((e) => null != e && a.includes(e)) ?? a[0],
                u = e.isScoped,
                g = ed || (V && ew.saving) || e.saving || eI.saving || eP.saving,
                f = {
                    appCanSave: e.canSave,
                    projectCanSave: !u && V && ew.canSave,
                    permissionsCanSave: !u && eI.hasEdits,
                    linkedCanSave: !u && eP.hasEdits,
                },
                j = (function (e) {
                    let {
                        appCanSave: l,
                        appInvalid: n,
                        projectCanSave: t,
                        permissionsCanSave: a = !1,
                        linkedCanSave: i = !1,
                    } = e;
                    return !n && (l || t || a || i);
                })({ ...f, appInvalid: e.invalid });
            ev.current = Object.values(f).some(Boolean);
            let x = {
                    project: !u && V ? ew.saveErrors : ll,
                    permissions: u || eT?.failed !== !0 ? ll : [y.intl.string(b.default["e/Ront"])],
                    app: null != e.saveError ? [e.saveError] : ll,
                    linked: !u && eP.view.failed ? [y.intl.string(b.default.dIEOrl)] : ll,
                },
                C = u ? "app" : null != s ? le[s] : null;
            function S(n) {
                switch (n) {
                    case "project":
                        return ew.fields;
                    case "permissions":
                        return null != eT ? (0, t.jsx)(eo, { permissions: eT }) : null;
                    case "app":
                        return e.fields;
                    case "secrets":
                        return e.secretFields;
                    case "linked":
                        return (0, t.jsx)(X, {
                            linkedApps: eP.view,
                            removals: eP.removals,
                            onUndoRemove: eP.undoRemove,
                            targetRemovals: eP.targetRemovals,
                            onUndoRemoveTarget: eP.undoRemoveTarget,
                            disabled: g,
                            onConnectApp: Q ? eS : void 0,
                            onOpenSettings: (e) =>
                                ej(() => {
                                    (W(), (0, ey.A)(e, { initialTab: "linked" }));
                                }),
                        });
                    case "database":
                        return (0, t.jsx)(eg, {
                            projectId: l,
                            hasPreview: eN.hasPreview,
                            isLive: Y || eN.live,
                            hasConnectedApps: eN.callers.length > 0 || eN.targets.length > 0,
                            disabled: g,
                            onManageBackups: eA,
                            onOpenConnectedApps: () => eR("linked"),
                        });
                }
            }
            let k = u ? (0, ee.OF)(q?.name) : y.intl.string(b.default.I2XSKe);
            return (
                (n = u
                    ? e.fields
                    : null == s
                      ? H
                          ? (0, t.jsx)(o.E, {
                                variant: "body-sm/normal",
                                color: "text-muted",
                                children: y.intl.string(b.default.lJJayk),
                            })
                          : (0, t.jsx)("div", { className: e7.Lq, children: (0, t.jsx)(d.y, {}) })
                      : a.length < 2
                        ? S(s)
                        : (0, t.jsx)(c.V.Panel, {
                              id: s,
                              className: e7.SZ,
                              "aria-label": y.intl.string(e9[s]),
                              children: S(s),
                          })),
                (0, t.jsx)("form", {
                    onSubmit: async function (l) {
                        let n;
                        if ((l.preventDefault(), !j || g)) {
                            e.invalid && a.includes("app") && eR("app");
                            return;
                        }
                        (ec(!0), eh((e) => e + 1));
                        try {
                            n = await (async function (e) {
                                let {
                                    appInvalid: l,
                                    submitApp: n,
                                    submitProject: t,
                                    submitPermissions: a = null,
                                    submitLinked: i = null,
                                } = e;
                                if (l) return { saved: !1, failedTab: "app" };
                                let [r, s, u, o] = await Promise.all([t?.() ?? null, a?.() ?? !0, n(), i?.() ?? !0]);
                                return null != r
                                    ? { saved: !1, failedTab: r }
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
                                submitProject: u || !V ? null : ew.submit,
                                submitPermissions: u ? null : eI.submit,
                                submitLinked: u ? null : eP.submit,
                            });
                        } catch (e) {
                            throw (ec(!1), e);
                        }
                        if (n.saved) return void (await W());
                        ec(!1);
                        let t = n.failedTab;
                        "app" === t
                            ? "secrets" !== s && eR(a.includes("app") ? "app" : "secrets")
                            : eR("permissions" === t || "linked" === t ? t : "project");
                    },
                    noValidate: u,
                    children: (0, t.jsx)(m.d, {
                        transitionState: $,
                        onClose: ep,
                        "aria-label": k,
                        size: "lg",
                        children: (0, t.jsx)("div", {
                            className: r()(e7.Zp, { [e7.Kb]: !u }),
                            children: (0, t.jsxs)("div", {
                                className: e7.iW,
                                children: [
                                    (0, t.jsxs)("div", {
                                        className: e7.wx,
                                        children: [
                                            (0, t.jsxs)("div", {
                                                className: e7.DD,
                                                children: [
                                                    (0, t.jsx)(h.D, {
                                                        variant: "heading-lg/medium",
                                                        color: "text-strong",
                                                        children: k,
                                                    }),
                                                    null != e.progress
                                                        ? (0, t.jsx)(o.E, {
                                                              variant: "body-sm/normal",
                                                              color: "text-subtle",
                                                              children: y.intl.formatToPlainString(
                                                                  b.default.hoevP8,
                                                                  e.progress,
                                                              ),
                                                          })
                                                        : null,
                                                ],
                                            }),
                                            (0, t.jsx)(p.s_, {}),
                                        ],
                                    }),
                                    !u && null != s && a.length >= 2
                                        ? (0, t.jsx)(lr, {
                                              selectedTab: s,
                                              children: (0, t.jsx)(c.V, {
                                                  className: e7.$H,
                                                  selectedItem: s,
                                                  type: "top",
                                                  onItemSelect: eR,
                                                  "aria-label": y.intl.string(b.default["2dtUiI"]),
                                                  children: a.map((e) =>
                                                      (0, t.jsx)(
                                                          c.V.Item,
                                                          { id: e, children: y.intl.string(e9[e]) },
                                                          e,
                                                      ),
                                                  ),
                                              }),
                                          })
                                        : null,
                                    (0, t.jsx)(eb, { className: e7.rf, children: n }, u ? "scoped" : s),
                                    (0, t.jsxs)("footer", {
                                        className: e7.qr,
                                        children: [
                                            (0, t.jsx)(la, { errors: null != C ? x[C] : ll, failureKey: `${em}:${C}` }),
                                            u
                                                ? (0, t.jsx)(o.E, {
                                                      variant: "body-sm/normal",
                                                      color: e.statusIsError ? "text-feedback-critical" : "text-muted",
                                                      role: "status",
                                                      lineClamp: 2,
                                                      children: e.status,
                                                  })
                                                : null,
                                            (0, t.jsxs)("div", {
                                                className: u ? e7.o1 : e7.Xu,
                                                children: [
                                                    (0, t.jsx)(v.$, {
                                                        text: y.intl.string(u ? y.t["ETE/oC"] : y.t.cpT0Cq),
                                                        variant: "secondary",
                                                        onClick: W,
                                                        disabled: g,
                                                        fullWidth: !u,
                                                    }),
                                                    (0, t.jsx)(v.$, {
                                                        text: y.intl.string(u ? b.default.A7dQd9 : y.t["R3BPH+"]),
                                                        variant: "primary",
                                                        type: "submit",
                                                        loading: g,
                                                        disabled: !j,
                                                        fullWidth: !u,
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
