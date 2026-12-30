(t.d(l, { default: () => ln }), t(321073));
var n = t(477900),
    a = t(582128),
    i = t(503698),
    r = t.n(i),
    s = t(855986),
    u = t(314116),
    d = t(834730),
    o = t(289873),
    c = t(761508),
    m = t(234103),
    h = t(534514),
    p = t(20742),
    f = t(43990),
    g = t(596556),
    v = t(380682),
    j = t(536608),
    x = t(215380),
    b = t(146587),
    y = t(536593);
let C = new Set();
function S(e, l) {
    if (!(l in e)) return e;
    let { [l]: t, ...n } = e;
    return n;
}
var k = t(233470),
    w = t(260498),
    A = t(360047);
let N = [],
    E = [],
    P = { live: !1, hasPreview: !0 };
var I = t(707554),
    T = t(331322),
    _ = t(323384),
    R = t(646514),
    z = t(954040),
    F = t(165862),
    B = t(477782),
    M = t(866665),
    D = t(408278),
    L = t(365199),
    G = t(404778),
    $ = t(143129),
    O = t(845079),
    U = t(60597);
function W(e) {
    let { label: l, children: t } = e,
        i = a.useId();
    return (0, n.jsxs)("div", {
        role: "group",
        "aria-labelledby": i,
        className: U.uW,
        children: [(0, n.jsx)(h.D, { id: i, variant: "body-sm/medium", color: "text-subtle", children: l }), t],
    });
}
var K = t(762026),
    V = t(985965),
    q = t(843313);
let H = new Set();
function Q(e) {
    let {
            linkedApps: l,
            onOpenSettings: t,
            onConnectApp: a,
            removals: i,
            onUndoRemove: r,
            targetRemovals: s = H,
            onUndoRemoveTarget: u,
            disabled: o,
        } = e,
        {
            callers: c,
            targets: m,
            projects: h,
            names: p,
            saved: g,
            setBuild: v,
            remove: j,
            setTargetBuild: y,
            removeTarget: C,
        } = l;
    return 0 === c.length && 0 === m.length
        ? (0, n.jsxs)("div", {
              className: q.nN,
              children: [
                  (0, n.jsx)(d.E, {
                      variant: "body-sm/normal",
                      color: "text-subtle",
                      children: b.intl.string(x.default.HLPZMu),
                  }),
                  (0, n.jsxs)("ul", {
                      className: q.Ge,
                      children: [
                          (0, n.jsxs)("li", {
                              className: q.KG,
                              children: [
                                  (0, n.jsx)(d.E, {
                                      variant: "body-md/semibold",
                                      color: "text-strong",
                                      children: b.intl.string(x.default.fRTWn2),
                                  }),
                                  (0, n.jsx)(d.E, {
                                      variant: "body-sm/normal",
                                      color: "text-subtle",
                                      children: b.intl.string(x.default.p7G7PQ),
                                  }),
                              ],
                          }),
                          (0, n.jsxs)("li", {
                              className: q.KG,
                              children: [
                                  (0, n.jsx)(d.E, {
                                      variant: "body-md/semibold",
                                      color: "text-strong",
                                      children: b.intl.string(x.default["5/XYee"]),
                                  }),
                                  (0, n.jsx)(d.E, {
                                      variant: "body-sm/normal",
                                      color: "text-subtle",
                                      children: b.intl.string(x.default.rdQhKP),
                                  }),
                              ],
                          }),
                      ],
                  }),
                  null != a
                      ? (0, n.jsx)("div", {
                            children: (0, n.jsx)(f.$, {
                                size: "sm",
                                variant: "primary",
                                text: b.intl.string(x.default["6ZzPbr"]),
                                disabled: o,
                                onClick: a,
                            }),
                        })
                      : null,
              ],
          })
        : (0, n.jsx)(I.F, {
              forceLevel: 2,
              children: (0, n.jsxs)("div", {
                  children: [
                      (0, n.jsxs)("div", {
                          className: q.Mf,
                          children: [
                              c.length > 0
                                  ? (0, n.jsx)(W, {
                                        label: b.intl.string(x.default.uLPdNT),
                                        children: (0, n.jsx)(T.B, {
                                            gap: 12,
                                            children: c.map((e) =>
                                                (0, n.jsx)(
                                                    X,
                                                    {
                                                        navId: `conjure-linked-caller-${e.project_id}`,
                                                        otherName: p[e.project_id],
                                                        otherProject: h[e.project_id] ?? null,
                                                        sides: (0, K.cL)(l, e),
                                                        build: e.build,
                                                        purpose: e.purpose,
                                                        editable: !0,
                                                        removing: i.has(e.project_id),
                                                        disabled: o,
                                                        onBuildChange: (l) => v(e.project_id, l),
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
                                  ? (0, n.jsx)(W, {
                                        label: b.intl.string(x.default.L3Bf1s),
                                        children: (0, n.jsx)(T.B, {
                                            gap: 12,
                                            children: m.map((e) => {
                                                let a = h[e.project_id] ?? null,
                                                    i = null != a && (0, w.jf)(a) && null != y && null != C;
                                                return (0, n.jsx)(
                                                    X,
                                                    {
                                                        navId: `conjure-linked-target-${e.project_id}`,
                                                        otherName: p[e.project_id],
                                                        otherProject: a,
                                                        sides: (0, K.cs)(l, e),
                                                        build: e.build,
                                                        purpose: e.purpose,
                                                        editable: i,
                                                        removing: s.has(e.project_id),
                                                        disabled: o,
                                                        onBuildChange: (l) => y?.(e.project_id, l),
                                                        onRemove: () => C?.(e.project_id),
                                                        onUndoRemove: () => u?.(e.project_id),
                                                        onOpenTargetSettings:
                                                            null != a && (0, w.jf)(a) ? () => t(e.project_id) : void 0,
                                                    },
                                                    e.project_id,
                                                );
                                            }),
                                        }),
                                    })
                                  : null,
                              null != a
                                  ? (0, n.jsx)("div", {
                                        children: (0, n.jsx)(f.$, {
                                            size: "sm",
                                            variant: "secondary",
                                            text: b.intl.string(x.default.v3ACTL),
                                            disabled: o,
                                            onClick: a,
                                        }),
                                    })
                                  : null,
                          ],
                      }),
                      (0, n.jsx)("div", {
                          role: "status",
                          className: q.h5,
                          children: g
                              ? (0, n.jsx)(d.E, {
                                    variant: "body-sm/normal",
                                    color: "text-muted",
                                    children: b.intl.string(x.default["/d6saK"]),
                                })
                              : null,
                      }),
                  ],
              }),
          });
}
function X(e) {
    let {
            navId: l,
            otherName: t,
            otherProject: i,
            sides: r,
            build: s,
            purpose: u,
            editable: o,
            removing: c,
            disabled: m,
            onBuildChange: h,
            onRemove: p,
            onUndoRemove: g,
            onOpenTargetSettings: v,
        } = e,
        j = a.useRef(null),
        y = b.intl.formatToPlainString(x.default.bzMlmh, { name: t }),
        C = o ? (0, K.Sj)(r, s) : null,
        S = o ? null : (0, K.ft)(r, s),
        k = (0, K.xP)(u);
    return (0, n.jsxs)("div", {
        className: q.nf,
        children: [
            (0, n.jsxs)("div", {
                className: q.nM,
                children: [
                    (0, n.jsxs)("div", {
                        className: q.yA,
                        children: [
                            null != i
                                ? (0, n.jsx)(O.A, { project: i, size: "header" })
                                : (0, n.jsx)("div", {
                                      className: q.Pz,
                                      children: (0, n.jsx)(_.AppsIcon, {
                                          size: "xxs",
                                          color: R.A.colors.INTERACTIVE_ICON_DEFAULT,
                                      }),
                                  }),
                            (0, n.jsx)(d.E, {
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
                                  text: b.intl.string(b.t.KyUKhT),
                                  disabled: m,
                                  onClick: g,
                              })
                            : (0, n.jsx)(z.Y, {
                                  targetElementRef: j,
                                  position: "bottom",
                                  align: "right",
                                  animation: z.Y.Animation.NONE,
                                  renderPopout: (e) => {
                                      let { closePopout: t } = e;
                                      return (0, n.jsx)(F.W, {
                                          "data-menu-migrated": !0,
                                          navId: l,
                                          "aria-label": y,
                                          onClose: t,
                                          onSelect: t,
                                          children: (0, n.jsxs)(B.rX, {
                                              children: [
                                                  null != v
                                                      ? (0, n.jsx)(B.Dr, {
                                                            id: "open-target",
                                                            label: b.intl.formatToPlainString(x.default.DfBXSF, {
                                                                target: r.target,
                                                            }),
                                                            action: v,
                                                        })
                                                      : null,
                                                  (0, n.jsx)(B.Dr, {
                                                      id: "remove",
                                                      color: "danger",
                                                      label: b.intl.string(x.default.bN1S9T),
                                                      action: p,
                                                  }),
                                              ],
                                          }),
                                      });
                                  },
                                  children: (e, l) => {
                                      let { onClick: t } = e,
                                          { isShown: a } = l;
                                      return (0, n.jsx)("div", {
                                          ref: j,
                                          className: q.hZ,
                                          children: (0, n.jsx)(M.m, {
                                              text: y,
                                              children: (0, n.jsx)(D.K, {
                                                  icon: L.MoreHorizontalIcon,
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
                        : null != v
                          ? (0, n.jsx)(f.$, {
                                size: "sm",
                                variant: "secondary",
                                text: b.intl.formatToPlainString(x.default.DfBXSF, { target: r.target }),
                                disabled: m,
                                onClick: v,
                            })
                          : null,
                ],
            }),
            null != k ? (0, n.jsx)("div", { className: q.T4, children: (0, n.jsx)(V.A, { purpose: k }) }) : null,
            c
                ? (0, n.jsx)(d.E, {
                      variant: "body-sm/normal",
                      color: "text-feedback-critical",
                      children: b.intl.formatToPlainString(x.default.KdWkms, { name: t }),
                  })
                : o && null != C
                  ? (0, n.jsxs)(n.Fragment, {
                        children: [
                            null != C.testDataToggle
                                ? (0, n.jsxs)(n.Fragment, {
                                      children: [
                                          (0, n.jsx)(G.c, {}),
                                          (0, n.jsx)($.d, {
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
                                ? (0, n.jsx)(d.E, { variant: "body-sm/normal", color: "text-muted", children: C.note })
                                : null,
                            C.legacyLiveUsesPreview
                                ? (0, n.jsx)("div", {
                                      children: (0, n.jsx)(f.$, {
                                          size: "sm",
                                          variant: "secondary",
                                          text: b.intl.string(x.default.oLIrTG),
                                          disabled: m,
                                          onClick: () => h(C.fixLiveBuild),
                                      }),
                                  })
                                : null,
                        ],
                    })
                  : null != S
                    ? (0, n.jsx)(d.E, { variant: "body-sm/normal", color: "text-subtle", children: S })
                    : null,
        ],
    });
}
var Y = t(381991),
    Z = t(533835),
    J = t(44252),
    ee = t(136722),
    el = t(260509),
    et = t(317525),
    en = t(71393),
    ea = t(576705),
    ei = t(426035),
    er = t(814662),
    es = t(652215);
function eu(e) {
    let {
        permissions: { settings: l, canChange: t, changing: i, setAllowed: r },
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
                            l > 0 ? (0, n.jsx)(G.c, {}) : null,
                            (0, n.jsx)($.d, {
                                label: e.name,
                                description:
                                    t && !e.held
                                        ? b.intl.string(b.t.nOtPMM)
                                        : !e.allowed && e.everyoneHas
                                          ? b.intl.string(x.default["qJ/3eC"])
                                          : e.requested
                                            ? void 0
                                            : b.intl.string(x.default["Y1cUP+"]),
                                checked: e.allowed,
                                disabled: !t || !e.held || null != i,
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
var ed = t(128761),
    eo = t(503922);
let ec = { preview: null, live: null };
async function em(e, l) {
    try {
        return (function (e) {
            let l = -1 / 0,
                t = null;
            for (let n of e) {
                if (n.expired) continue;
                let e = (0, ed.YD)(n.createdAt);
                null != e && e > l && ((l = e), (t = n.createdAt));
            }
            if (null == t) return null;
            let n = (0, ed.lG)(t);
            return null == n.relative ? null : { relative: n.relative, absolute: n.absolute };
        })(await (0, eo.DM)(e, l));
    } catch {
        return null;
    }
}
var eh = t(822116);
function ep(e) {
    let { title: l, description: t, lastBackup: a } = e;
    return (0, n.jsxs)("li", {
        className: eh.nM,
        children: [
            (0, n.jsxs)("div", {
                className: eh.uV,
                children: [
                    (0, n.jsx)(d.E, { variant: "body-md/semibold", color: "text-strong", children: l }),
                    null != a
                        ? (0, n.jsx)(d.E, {
                              variant: "body-xs/normal",
                              color: "text-muted",
                              title: a.absolute ?? void 0,
                              children: b.intl.formatToPlainString(x.default.YQtn5L, { time: a.relative }),
                          })
                        : null,
                ],
            }),
            (0, n.jsx)(d.E, { variant: "body-sm/normal", color: "text-subtle", children: t }),
        ],
    });
}
function ef(e) {
    let {
            projectId: l,
            hasPreview: t,
            isLive: i,
            hasConnectedApps: r,
            disabled: s,
            onManageBackups: u,
            onOpenConnectedApps: o,
        } = e,
        c = (function (e, l, t) {
            let [n, i] = a.useState({ projectId: e, backups: ec });
            return (
                a.useEffect(() => {
                    let n = !0;
                    return (
                        !(async function () {
                            let [a, r] = await Promise.all([
                                l ? em(e, "preview") : Promise.resolve(null),
                                !l || t ? em(e, "stable") : Promise.resolve(null),
                            ]);
                            n && i({ projectId: e, backups: { preview: a, live: r } });
                        })(),
                        () => {
                            n = !1;
                        }
                    );
                }, [e, l, t]),
                n.projectId === e ? n.backups : ec
            );
        })(l, t, i);
    return (0, n.jsxs)("div", {
        className: eh.Mf,
        children: [
            (0, n.jsx)(d.E, {
                variant: "body-sm/normal",
                color: "text-subtle",
                children: b.intl.string(t ? x.default.rOjt5M : x.default.wRcCY8),
            }),
            (0, n.jsx)("ul", {
                className: eh.Ge,
                children: t
                    ? (0, n.jsxs)(n.Fragment, {
                          children: [
                              (0, n.jsx)(ep, {
                                  title: b.intl.string(x.default.cjJdqL),
                                  description: b.intl.string(x.default.NBIzSZ),
                                  lastBackup: c.preview,
                              }),
                              i
                                  ? (0, n.jsx)(ep, {
                                        title: b.intl.string(x.default.yLsAhA),
                                        description: b.intl.string(x.default.zhnA45),
                                        lastBackup: c.live,
                                    })
                                  : null,
                          ],
                      })
                    : (0, n.jsx)(ep, {
                          title: b.intl.string(x.default.h3WBgO),
                          description: b.intl.string(x.default.sk1otB),
                          lastBackup: c.live,
                      }),
            }),
            r
                ? (0, n.jsx)(d.E, {
                      variant: "body-sm/normal",
                      color: "text-muted",
                      children: b.intl.string(x.default.ktShzF),
                  })
                : null,
            (0, n.jsxs)(T.B, {
                direction: "horizontal",
                gap: 8,
                wrap: !0,
                children: [
                    null != u
                        ? (0, n.jsx)(f.$, {
                              size: "sm",
                              variant: "secondary",
                              text: b.intl.string(x.default.DwC4Rm),
                              disabled: s,
                              onClick: u,
                          })
                        : null,
                    r && null != o
                        ? (0, n.jsx)(f.$, {
                              size: "sm",
                              variant: "secondary",
                              text: b.intl.string(x.default.ApimDg),
                              disabled: s,
                              onClick: o,
                          })
                        : null,
                ],
            }),
        ],
    });
}
var eg = t(811359),
    ev = t(516521),
    ej = t(132581);
function ex(e) {
    let { children: l, className: t } = e,
        i = a.useRef(null),
        s = a.useRef(null),
        [u, d] = a.useState(!1);
    return (
        a.useEffect(() => {
            let e = i.current?.getScrollerNode(),
                l = s.current;
            if (null == e || null == l) return;
            let t = new IntersectionObserver(
                (e) => {
                    let [l] = e;
                    return d(l?.isIntersecting === !1);
                },
                { root: e },
            );
            return (t.observe(l), () => t.disconnect());
        }, []),
        (0, n.jsxs)(n.Fragment, {
            children: [
                (0, n.jsxs)(ev.Ch, {
                    ref: i,
                    className: r()(ej.XG, t),
                    disableFocusRingScope: !0,
                    children: [(0, n.jsx)("div", { className: ej.Qs, children: l }), (0, n.jsx)("div", { ref: s })],
                }),
                (0, n.jsx)("div", { className: r()(ej.Rv, { [ej.a0]: u }), "aria-hidden": !0 }),
            ],
        })
    );
}
var eb = t(616334),
    ey = t(638882),
    eC = t(559106),
    eS = t(750943),
    ek = t(22231),
    ew = t(241326),
    eA = t(765178),
    eN = t(191023),
    eE = t(95635),
    eP = t(95477),
    eI = t(103557),
    eT = t(946274);
t(951178);
var e_ = t(535466),
    eR = t(154600);
function ez(e) {
    let { iconURL: l, disabled: t, onChange: i, onRemove: s, onError: u } = e,
        d = a.useRef(null),
        o = null == l,
        c = a.useCallback(() => {
            (u(null), s?.());
        }, [u, s]);
    return (0, n.jsxs)("div", {
        className: eR.iA,
        children: [
            (0, n.jsx)(eC.vN, {
                children: (0, n.jsx)("button", {
                    type: "button",
                    className: r()(eR.Vs, { [eR.A6]: o }),
                    "aria-label": b.intl.string(o ? b.t["MsUY/S"] : x.default.iwCCor),
                    disabled: t,
                    onClick: () => d.current?.activateUploadDialogue(),
                    children: o
                        ? (0, n.jsx)(eS.ImagePlusIcon, { size: "md", color: "currentColor", "aria-hidden": !0 })
                        : (0, n.jsxs)(n.Fragment, {
                              children: [
                                  (0, n.jsx)("img", { className: eR.uP, src: l, alt: "" }),
                                  (0, n.jsx)("span", {
                                      className: eR.Jx,
                                      "aria-hidden": !0,
                                      children: (0, n.jsx)(ek.PencilIcon, {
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
            o || t || null == s
                ? null
                : (0, n.jsx)("div", {
                      className: eR.mI,
                      children: (0, n.jsx)(M.m, {
                          text: b.intl.string(x.default.gqtFOS),
                          children: (0, n.jsx)(D.K, {
                              icon: ew.TrashIcon,
                              variant: "critical-primary",
                              size: "sm",
                              "aria-label": b.intl.string(x.default.gqtFOS),
                              onClick: c,
                          }),
                      }),
                  }),
            (0, n.jsx)(eT.Ay, {
                ref: d,
                className: eR.Fg,
                multiple: !1,
                filters: [{ name: b.intl.string(b.t["Sp2NF+"]), extensions: e_.En }],
                maxFileSizeBytes: e_.Q0,
                onChange: (e, l) => {
                    e_.tr.has(l.type) ? (u(null), i(e)) : u(b.intl.string(x.default.TWrjpi));
                },
                onFileSizeError: () => u(b.intl.string(x.default.ZTAAMc)),
                "aria-hidden": !0,
            }),
        ],
    });
}
function eF(e) {
    let {
            iconURL: l,
            onIconChange: t,
            onIconRemove: i,
            coverURL: r,
            coverFromScreenshot: s,
            disabled: u,
            onCoverChange: c,
            onScreenshotCover: m,
            onCaptureCover: h,
            onCoverRemove: p,
        } = e,
        g = a.useId(),
        v = a.useRef(null),
        [j, y] = a.useState(null),
        [C, S] = a.useState(!1),
        k = null == r,
        w = a.useCallback(() => {
            v.current?.activateUploadDialogue();
        }, []),
        A = a.useCallback(() => {
            (y(null), p());
        }, [p]),
        N = a.useCallback(async () => {
            if (null != h && null != m) {
                (y(null), S(!0));
                try {
                    let e = await h();
                    null != e
                        ? (m(e), eA.O.announce(b.intl.string(x.default.eQFG7M), "polite"))
                        : y(b.intl.string(x.default.KW9Lbz));
                } catch {
                    y(b.intl.string(x.default["/SoEe4"]));
                } finally {
                    S(!1);
                }
            }
        }, [h, m]);
    return (0, n.jsxs)("div", {
        role: "group",
        "aria-labelledby": g,
        className: eR.nL,
        children: [
            (0, n.jsx)(d.E, {
                id: g,
                variant: "body-md/medium",
                color: "text-strong",
                children: b.intl.string(x.default["6ZNmn9"]),
            }),
            (0, n.jsxs)("div", {
                className: eR.TW,
                children: [
                    k
                        ? null == h || null == m || u
                            ? (0, n.jsx)(eC.vN, {
                                  children: (0, n.jsxs)("button", {
                                      type: "button",
                                      className: eR.eS,
                                      "aria-label": b.intl.string(x.default.HX14dX),
                                      "aria-busy": C,
                                      disabled: u || C,
                                      onClick: w,
                                      children: [
                                          (0, n.jsx)(eS.ImagePlusIcon, {
                                              size: "md",
                                              color: "currentColor",
                                              "aria-hidden": !0,
                                          }),
                                          (0, n.jsx)(d.E, {
                                              tag: "span",
                                              variant: "body-sm/medium",
                                              color: "none",
                                              children: b.intl.string(x.default.HX14dX),
                                          }),
                                      ],
                                  }),
                              })
                            : (0, n.jsxs)("div", {
                                  className: eR.K6,
                                  "aria-busy": C,
                                  children: [
                                      (0, n.jsx)(f.$, {
                                          variant: "secondary",
                                          size: "sm",
                                          icon: eS.ImagePlusIcon,
                                          text: b.intl.string(x.default.HX14dX),
                                          disabled: C,
                                          onClick: w,
                                      }),
                                      (0, n.jsx)(f.$, {
                                          variant: "secondary",
                                          size: "sm",
                                          icon: eN.ImageIcon,
                                          text: b.intl.string(x.default.oNaz83),
                                          loading: C,
                                          onClick: N,
                                      }),
                                  ],
                              })
                        : (0, n.jsxs)("div", {
                              className: eR.Nq,
                              "aria-busy": C,
                              children: [
                                  (0, n.jsx)("img", { className: eR.N4, src: r, alt: "" }),
                                  u
                                      ? null
                                      : (0, n.jsxs)("div", {
                                            className: eR.mE,
                                            children: [
                                                (0, n.jsx)(M.m, {
                                                    text: b.intl.string(x.default.hWGi2y),
                                                    children: (0, n.jsx)(D.K, {
                                                        icon: eE.UploadIcon,
                                                        variant: "overlay-secondary",
                                                        size: "md",
                                                        "aria-label": b.intl.string(x.default.hWGi2y),
                                                        disabled: C,
                                                        onClick: w,
                                                    }),
                                                }),
                                                null != h && null != m
                                                    ? (0, n.jsx)(M.m, {
                                                          text: b.intl.string(x.default.oNaz83),
                                                          children: (0, n.jsx)(D.K, {
                                                              icon: eN.ImageIcon,
                                                              variant: "overlay-secondary",
                                                              size: "md",
                                                              "aria-label": b.intl.string(x.default.oNaz83),
                                                              loading: C,
                                                              onClick: N,
                                                          }),
                                                      })
                                                    : null,
                                                (0, n.jsx)(M.m, {
                                                    text: b.intl.string(x.default.GY3j4h),
                                                    children: (0, n.jsx)(D.K, {
                                                        icon: ew.TrashIcon,
                                                        variant: "critical-primary",
                                                        size: "md",
                                                        "aria-label": b.intl.string(x.default.GY3j4h),
                                                        disabled: C,
                                                        onClick: A,
                                                    }),
                                                }),
                                            ],
                                        }),
                                  C
                                      ? (0, n.jsx)("span", {
                                            className: eR.FG,
                                            children: (0, n.jsx)(o.y, { type: o.t.SPINNING_CIRCLE_SIMPLE }),
                                        })
                                      : null,
                              ],
                          }),
                    (0, n.jsxs)("div", {
                        className: eR._e,
                        children: [
                            (0, n.jsx)(ez, { iconURL: l, disabled: u, onChange: t, onRemove: i, onError: y }),
                            (0, n.jsx)(d.E, {
                                className: eR.h2,
                                variant: "body-xs/normal",
                                color: "text-muted",
                                children: b.intl.string(x.default.mG9jDA),
                            }),
                        ],
                    }),
                ],
            }),
            s
                ? (0, n.jsx)(d.E, {
                      variant: "body-xs/normal",
                      color: "text-subtle",
                      children: b.intl.string(x.default.eQFG7M),
                  })
                : null,
            null != j
                ? (0, n.jsx)(d.E, {
                      variant: "body-xs/normal",
                      color: "text-feedback-critical",
                      role: "alert",
                      children: j,
                  })
                : null,
            (0, n.jsx)(eT.Ay, {
                ref: v,
                className: eR.Fg,
                multiple: !1,
                filters: [{ name: b.intl.string(b.t["Sp2NF+"]), extensions: e_.En }],
                maxFileSizeBytes: e_.Q0,
                onChange: (e, l) => {
                    e_.tr.has(l.type) ? (y(null), c(e)) : y(b.intl.string(x.default.TWrjpi));
                },
                onFileSizeError: () => y(b.intl.string(x.default.ZTAAMc)),
                "aria-hidden": !0,
            }),
        ],
    });
}
function eB(e) {
    let {
        iconURL: l,
        onIconChange: t,
        onIconRemove: a,
        coverURL: i,
        coverFromScreenshot: r = !1,
        onCoverChange: s,
        onScreenshotCover: u,
        onCaptureCover: d,
        onCoverRemove: o,
        name: c,
        nameError: m,
        onNameChange: h,
        description: p,
        onDescriptionChange: f,
        disabled: g = !1,
    } = e;
    return (0, n.jsxs)("div", {
        className: eR.D_,
        children: [
            (0, n.jsx)(eF, {
                iconURL: l,
                onIconChange: t,
                onIconRemove: a,
                coverURL: i,
                coverFromScreenshot: r,
                disabled: g,
                onCoverChange: s,
                onScreenshotCover: u,
                onCaptureCover: d,
                onCoverRemove: o,
            }),
            (0, n.jsxs)("div", {
                className: eR.iB,
                children: [
                    (0, n.jsx)(eP.k, {
                        label: b.intl.string(x.default.GWBCF9),
                        value: c,
                        onChange: h,
                        error: m,
                        maxLength: 128,
                        disabled: g,
                        fullWidth: !0,
                    }),
                    (0, n.jsx)(eI.f, {
                        label: b.intl.string(x.default.ynaGa1),
                        placeholder: b.intl.string(x.default["I+3UTL"]),
                        value: p,
                        onChange: f,
                        maxLength: 400,
                        disabled: g,
                    }),
                ],
            }),
        ],
    });
}
var eM = t(821759),
    eD = t(60498);
function eL(e) {
    let { announce: l, onShown: t } = e,
        [i] = a.useState(l);
    return (
        a.useEffect(t, [t]),
        (0, n.jsx)(d.E, {
            variant: "body-sm/normal",
            color: "text-feedback-critical",
            role: i ? "alert" : void 0,
            children: b.intl.string(x.default["UU+oef"]),
        })
    );
}
function eG(e) {
    let { edit: l, disabled: t = !1 } = e,
        { failureKey: i, shownFailureKey: r, markFailureShown: s } = l,
        u = a.useCallback(() => {
            null != i && s(i);
        }, [i, s]);
    return null == l.checked
        ? null
        : (0, n.jsxs)(T.B, {
              gap: 8,
              children: [
                  (0, n.jsx)($.d, {
                      label: b.intl.string(x.default.S6LZWc),
                      description: b.intl.string(x.default["rA1uk/"]),
                      checked: l.checked,
                      disabled: t || l.busy || l.saving,
                      onChange: l.setChecked,
                  }),
                  null != i ? (0, n.jsx)(eL, { announce: i !== r, onShown: u }, i) : null,
              ],
          });
}
var e$ = t(407431),
    eO = t(352631),
    eU = t(87594),
    eW = t(805251),
    eK = t(78921),
    eV = t(689140);
function eq(e) {
    let { viewRows: l, includes: t, addableAppChannelViews: a, onAddAppChannel: i, addAppChannelDisabled: r = !1 } = e;
    if (0 === l.length && 0 === t.length) return null;
    let s = l.filter((e) => e.missing);
    return (0, n.jsxs)(n.Fragment, {
        children: [
            (0, n.jsxs)(eH, {
                children: [
                    l.map((e) =>
                        (0, n.jsx)(
                            eQ,
                            {
                                row: e,
                                onAddAppChannel: null != i && a?.has(e.view) ? i : void 0,
                                addAppChannelDisabled: r,
                            },
                            `view:${e.view}`,
                        ),
                    ),
                    t.map((e) => (0, n.jsx)(eX, { icon: eK.P[e.icon], label: e.label, isNew: e.isNew }, e.key)),
                ],
            }),
            s.length > 0
                ? (0, n.jsx)(d.E, {
                      variant: "body-sm/normal",
                      color: "text-feedback-critical",
                      role: "alert",
                      children: b.intl.formatToPlainString(x.default.Z36A4Q, {
                          views: s.map((e) => e.name).join(", "),
                      }),
                  })
                : null,
        ],
    });
}
function eH(e) {
    let { children: l } = e;
    return (0, n.jsx)("ul", { className: eV.Ge, children: l });
}
function eQ(e) {
    let { row: l, onAddAppChannel: t, addAppChannelDisabled: a } = e;
    return l.missing
        ? (0, n.jsx)(eX, {
              icon: _.AppsIcon,
              label: b.intl.formatToPlainString(x.default.qRfT8T, { view: l.name }),
              invalid: !0,
              detail: l.channels.map((e) => `#${e}`).join(", "),
          })
        : 0 === l.channels.length
          ? (0, n.jsx)(eX, {
                icon: _.AppsIcon,
                label: l.name,
                action:
                    null != t
                        ? (0, n.jsx)(f.$, {
                              type: "button",
                              variant: "secondary",
                              size: "sm",
                              text: b.intl.string(x.default["3g7BVY"]),
                              "aria-label": b.intl.formatToPlainString(x.default.hO48cB, { view: l.name }),
                              disabled: a,
                              onClick: () => t(l),
                          })
                        : void 0,
            })
          : (0, n.jsx)(eX, {
                icon: _.AppsIcon,
                label: l.channels.join(", "),
                kind: b.intl.string(x.default.xI4N6Q),
                isNew: l.createsChannel,
            });
}
function eX(e) {
    let { icon: l, label: t, isNew: a = !1, invalid: i = !1, kind: r, detail: s, action: u } = e;
    return (0, n.jsxs)("li", {
        className: eV.nM,
        children: [
            (0, n.jsx)(l, { size: "refresh_sm", color: "currentColor", className: eV.aL, "aria-hidden": !0 }),
            (0, n.jsx)("div", {
                className: eV.xZ,
                children: (0, n.jsx)(d.E, {
                    variant: "body-md/medium",
                    color: i ? "text-feedback-critical" : "text-default",
                    lineClamp: 1,
                    children: t,
                }),
            }),
            null != r
                ? (0, n.jsx)("div", {
                      className: eV.Ji,
                      children: (0, n.jsx)(d.E, { variant: "body-xs/normal", color: "text-subtle", children: r }),
                  })
                : null,
            null != s && "" !== s
                ? (0, n.jsx)("div", {
                      className: eV.qn,
                      children: (0, n.jsx)(d.E, {
                          variant: "body-sm/normal",
                          color: "text-subtle",
                          lineClamp: 1,
                          children: s,
                      }),
                  })
                : null,
            a
                ? (0, n.jsx)("div", {
                      className: eV._V,
                      children: (0, n.jsx)(eW.E, { type: "new", variant: "primary" }),
                  })
                : null,
            null != u ? (0, n.jsx)("div", { className: eV.vX, children: u }) : null,
        ],
    });
}
var eY = t(734057),
    eZ = t(722701),
    eJ = t(811587),
    e0 = t(984782);
t(647193);
var e1 = t(29790);
let e2 = new Set();
function e3(e) {
    let l,
        t,
        i,
        u,
        d,
        o,
        c,
        m,
        h,
        { project: p, rows: f, onAddAppChannel: g, addAppChannelDisabled: v } = e,
        {
            viewRows: j,
            includes: y,
            addableAppChannelViews: C,
        } = ((l = p?.id),
        (t = (0, s.bG)([eZ.A], () => (null != l ? eZ.A.getPublishStatus(l) : null), [l])),
        (i = t?.views ?? null),
        (u = i?.mounts.appChannels),
        (d = (0, s.cf)(
            [eY.A],
            () =>
                Object.fromEntries(
                    (u ?? []).map((e) => {
                        let { id: l } = e;
                        return [l, eY.A.getChannel(l)?.name];
                    }),
                ),
            [u],
        )),
        (c =
            null !=
            (o = a.useMemo(() => {
                if (null == p || null == t || null == i) return null;
                let e = (0, e1.$0)(i, {
                    personal: "user" === p.install_scope,
                    live: (0, eJ.lE)(t.publishState),
                    channelName: (e) => d[e],
                    buildAppChannels: t.previewAppChannels,
                });
                return (0, e1.zw)(e, i.views, i.mounts.appChannels).map((e) => ({
                    ...e,
                    createsChannel: !1,
                    appChannels: e.appChannels.map((e) => ({ ...e, creates: !1 })),
                }));
            }, [p, t, i, d]))),
        (m = a.useMemo(() => {
            if (null == p) return [];
            let e = (0, e0.Dy)(p, t, null);
            return c ? (0, e0.Ig)(e) : e;
        }, [p, t, c])),
        (h = a.useMemo(() => {
            if (null == p || "user" === p.install_scope || null == o) return e2;
            let e = i?.newViewChannels ?? [],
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
            if (o.reduce((e, l) => e + l.appChannels.length, 0) + n >= 5) return e2;
            let a = o.filter((e) => !e.missing && 0 === e.channels.length && !l.has(e.view)).map((e) => e.view);
            return a.length > 0 ? new Set(a) : e2;
        }, [p, o, i])),
        { viewRows: o ?? [], includes: m, addableAppChannelViews: h }),
        S = j.length > 0 || y.length > 0;
    return S || null != f
        ? (0, n.jsxs)(W, {
              label: b.intl.string(x.default.UnSVli),
              children: [
                  (0, n.jsx)(eq, {
                      viewRows: j,
                      includes: y,
                      addableAppChannelViews: C,
                      onAddAppChannel: g,
                      addAppChannelDisabled: v,
                  }),
                  null != f ? (0, n.jsx)("div", { className: r()(U.Ge, S && U.$p), children: f }) : null,
              ],
          })
        : null;
}
var e5 = t(453430);
let e6 = {
        project: x.default.W0eQfN,
        permissions: x.default.mfJiDj,
        app: x.default.lFaJYF,
        secrets: x.default.vDpCPU,
        linked: x.default.fBEHdq,
        database: x.default["8sBs86"],
    },
    e4 = {
        project: "project",
        permissions: "permissions",
        app: "app",
        secrets: "app",
        linked: "linked",
        database: "project",
    },
    e8 = [],
    e7 = new Set();
function e9(e) {
    let { message: l, announce: t } = e,
        [i] = a.useState(t);
    return (0, n.jsx)(d.E, {
        variant: "body-sm/normal",
        color: "text-feedback-critical",
        role: i ? "alert" : void 0,
        children: l,
    });
}
function le(e) {
    let { errors: l, failureKey: t } = e,
        i = l.map((e) => `${t}:${e}`),
        r = i.join("\n"),
        [s, u] = a.useState({ keyList: "", keys: e8, seen: e7 });
    return (s.keyList !== r && u({ keyList: r, keys: i, seen: new Set([...s.seen, ...s.keys]) }), 0 === l.length)
        ? null
        : (0, n.jsx)("div", {
              className: e5.jc,
              children: l.map((e, l) => (0, n.jsx)(e9, { message: e, announce: !s.seen.has(i[l]) }, i[l])),
          });
}
function ll(e, l) {
    if (null == l) return;
    let t = e.getBoundingClientRect(),
        n = l.getBoundingClientRect(),
        a = e.offsetWidth > 0 ? t.width / e.offsetWidth : 1,
        i = Number.parseFloat(getComputedStyle(e).scrollPaddingInlineStart),
        r = (Number.isNaN(i) ? 0 : i) * a;
    n.left < t.left + r
        ? (e.scrollLeft -= (t.left + r - n.left) / a)
        : n.right > t.right - r && (e.scrollLeft += (n.right - (t.right - r)) / a);
}
function lt(e) {
    let { selectedTab: l, children: t } = e,
        i = a.useRef(null);
    return (
        a.useEffect(() => {
            let e = i.current;
            null != e && ll(e, e.querySelector('[role="tab"][aria-selected="true"]'));
        }, [l]),
        (0, n.jsx)("div", { ref: i, className: e5.OW, onFocus: (e) => ll(e.currentTarget, e.target), children: t })
    );
}
function ln(e) {
    let {
            projectId: l,
            guildId: t,
            initialTab: i,
            scopeKeys: _,
            note: R,
            notifyAgent: z,
            isPreview: F,
            onSaved: B,
            onOpenChat: M,
            onOpenDatabaseHistory: D,
            onSubmittingChange: L,
            transitionState: G,
            onClose: O,
        } = e,
        K = (0, s.bG)([w.Ay], () => w.Ay.getProject(l), [l]),
        V = (0, s.bG)([g.Ay], () => "open" === g.Ay.getConnState(l), [l]),
        q = null != K && (0, w.PV)(K),
        H = null != K && (0, w.jf)(K),
        X = (0, Z.A)(K ?? null),
        [ed, eo] = a.useState(!1),
        [ec, em] = a.useState(0);
    a.useEffect(() => {
        L?.(ed);
    }, [L, ed]);
    let eh = a.useCallback(async () => {
            ed || (await O());
        }, [O, ed]),
        ep = a.useRef(!1),
        ev = a.useCallback((e) => {
            ep.current
                ? (0, u.A)({
                      title: b.intl.string(b.t.pvRCSu),
                      subtitle: b.intl.string(b.t.DRi46S),
                      confirmText: b.intl.string(b.t["6GQDFu"]),
                      cancelText: b.intl.string(b.t.DmDzZB),
                      variant: "critical",
                      onConfirm: e,
                  })
                : e();
        }, []),
        ej = a.useCallback(
            (e) => {
                ev(() => {
                    var t;
                    ((t = e.name),
                        (0, g.ensureConnection)(l),
                        (0, g.dv)(l, b.intl.formatToPlainString(x.default.Qzbwab, { view: t })),
                        null != M ? M() : (0, Y.A)(l),
                        O());
                });
            },
            [ev, O, M, l],
        ),
        eC = a.useCallback(() => {
            ev(() => {
                ((0, j.MP)(l, b.intl.string(x.default.Lzc5tO)), null != M ? M() : (0, Y.A)(l), O());
            });
        }, [ev, O, M, l]),
        eS = a.useCallback(() => {
            ev(() => {
                (O(),
                    null != D
                        ? D()
                        : (0, v.A)({
                              projectId: l,
                              initialTab: "database",
                              restoreDisabled: !0,
                              onRestoreVersion: () => {},
                          }));
            });
        }, [ev, O, D, l]),
        ek = (function (e, l) {
            let {
                    readOnly: t = !1,
                    locked: i = !1,
                    onAddAppChannel: r,
                } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
                {
                    iconURL: u,
                    coverURL: o,
                    coverFromScreenshot: c,
                    description: m,
                    liveReload: h,
                    name: p,
                    nameError: f,
                    nameChanged: g,
                    sharingMode: v,
                    sharingOptions: j,
                    sharingLoading: y,
                    canChangeSharing: C,
                    supportsVisibility: S,
                    saving: k,
                    saveError: A,
                    canSave: N,
                    handleIconChange: E,
                    handleIconRemove: P,
                    handleCoverChange: _,
                    handleScreenshotCoverChange: R,
                    handleCoverRemove: z,
                    handleNameChange: F,
                    handleDescriptionChange: B,
                    handleSharingModeChange: M,
                    handleLiveReloadChange: D,
                    submit: L,
                } = (0, eU.A)(e, l, "without_collaboration", { saveTimeoutMs: 15e3 }),
                G = k || t || i,
                O = (0, eD.AJ)(e),
                K = (function (e) {
                    let l = (0, eD.GB)(e),
                        [t, n] = a.useState(null),
                        [i, r] = a.useState(!1),
                        [s, u] = a.useState(!1);
                    null == t || null == l || l.pending || t !== l.enabled || (n(null), u(!1));
                    let d = null != l && null != t && t !== l.enabled,
                        o = s || l?.error != null,
                        [c, m] = a.useState(0),
                        h = l?.error != null,
                        [p, f] = a.useState(h);
                    p !== h && (f(h), !h || i || s || m((e) => e + 1));
                    let [g, v] = a.useState(null),
                        j = a.useCallback((e) => {
                            (n(e), u(!1));
                        }, []),
                        x = a.useCallback(async () => {
                            if (!d || null == t) return !0;
                            (r(!0), u(!1));
                            let l = await (0, eM.C$)(e, t);
                            return (r(!1), l ? n(null) : (u(!0), m((e) => e + 1)), l);
                        }, [t, d, e]);
                    return {
                        checked: null == l ? null : d ? t : l.enabled,
                        busy: l?.pending === !0,
                        failed: o,
                        saveFailed: s,
                        failureKey: o ? c : null,
                        shownFailureKey: g,
                        markFailureShown: v,
                        hasEdit: d,
                        saving: i,
                        setChecked: j,
                        submit: x,
                    };
                })(e),
                V = (0, s.bG)([w.Ay], () => w.Ay.getProject(e), [e]),
                q = a.useCallback(() => (0, ey.A)(e, { refresh: !0 }), [e]),
                H = S && !O,
                Q = H || null != K.checked,
                X = j.find((e) => e.value === v),
                Y = (0, n.jsx)(I.F, {
                    forceLevel: 2,
                    children: (0, n.jsxs)("div", {
                        className: U.Mf,
                        children: [
                            t
                                ? (0, n.jsx)(d.E, {
                                      variant: "body-sm/normal",
                                      color: "text-muted",
                                      children: b.intl.string(x.default.s7VnVF),
                                  })
                                : null,
                            O ? (0, n.jsx)(e$.A, { projectId: e }) : null,
                            (0, n.jsx)(T.B, {
                                gap: 16,
                                children: (0, n.jsx)(eB, {
                                    iconURL: u,
                                    onIconChange: E,
                                    onIconRemove: P,
                                    coverURL: o,
                                    coverFromScreenshot: c,
                                    onCoverChange: _,
                                    onScreenshotCover: R,
                                    onCaptureCover: q,
                                    onCoverRemove: z,
                                    name: p,
                                    nameError: f,
                                    onNameChange: F,
                                    description: m,
                                    onDescriptionChange: B,
                                    disabled: G,
                                }),
                            }),
                            (0, n.jsx)(e3, { project: V, onAddAppChannel: t ? void 0 : r, addAppChannelDisabled: G }),
                            Q
                                ? (0, n.jsxs)(W, {
                                      label: b.intl.string(x.default.Rdc7MC),
                                      children: [
                                          H
                                              ? (0, n.jsx)(eO.A, {
                                                    options: j,
                                                    value: v,
                                                    loading: y,
                                                    disabled: G || !C,
                                                    helperText: X?.description,
                                                    onChange: M,
                                                })
                                              : null,
                                          (0, n.jsx)(eG, { edit: K, disabled: t || i }),
                                      ],
                                  })
                                : null,
                            h.available
                                ? (0, n.jsx)(W, {
                                      label: b.intl.string(x.default["+HIVFh"]),
                                      children: (0, n.jsx)($.d, {
                                          label: b.intl.string(x.default.JhM1yt),
                                          description: b.intl.string(x.default["1nbSIA"]),
                                          checked: h.checked,
                                          disabled: G,
                                          onChange: D,
                                      }),
                                  })
                                : null,
                        ],
                    }),
                }),
                Z = K.saveFailed ? b.intl.string(x.default["9JPr8h"]) : null,
                J = a.useMemo(() => [...new Set([A, Z].filter((e) => null != e))], [Z, A]),
                ee = K.submit,
                el = a.useCallback(async () => {
                    let [e, l] = await Promise.all([L(), ee()]);
                    return e ?? (l ? null : "project");
                }, [L, ee]);
            return {
                fields: Y,
                canSave: N || (!t && K.hasEdit),
                saving: k || K.saving,
                nameChanged: g,
                saveErrors: J,
                submit: el,
            };
        })(l, K?.guild_id ?? t ?? void 0, { readOnly: !q, locked: ed, onAddAppChannel: ej }),
        ew = (function (e, l) {
            let [t, n] = a.useState(e),
                [i, r] = a.useState(N),
                [u, d] = a.useState(E),
                [o, c] = a.useState(P),
                [m, h] = a.useState(!1),
                [p, f] = a.useState(!1);
            t !== e && (n(e), r(N), d(E), c(P), h(!1), f(!1));
            let g = (0, s.bG)([w.Ay], () => w.Ay.getProject(e)?.guild_id ?? null, [e]);
            a.useEffect(() => {
                l && null != g && "unattempted" === w.Ay.getGuildProjectsFetchState(g) && (0, k.EY)(g);
            }, [l, g]);
            let v = a.useRef(e);
            a.useEffect(() => {
                v.current = e;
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
                let t = !0;
                return (
                    !(async function () {
                        try {
                            let l = await (0, A.k_)(e);
                            if (!t) return;
                            (r(l.callers), c({ live: !0 === l.live, hasPreview: l.has_preview }));
                        } catch {}
                    })(),
                    () => {
                        t = !1;
                    }
                );
            }, [e, l]),
                a.useEffect(() => {
                    if (!l || 0 === j.length) return;
                    let t = !0;
                    return (
                        !(async function () {
                            try {
                                let l = await (0, A.n9)(e, j);
                                t && d(l.targets);
                            } catch {}
                        })(),
                        () => {
                            t = !1;
                        }
                    );
                }, [e, l, j]));
            let y = (0, s.bG)([w.Ay], () => w.Ay.getProject(e), [e]),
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
                                    C[l]?.name ?? b.intl.formatToPlainString(x.default.HHCa93, { projectId: l }),
                                ];
                            }),
                        ),
                    [i, C, u],
                ),
                I = a.useCallback(
                    async (l, t) => {
                        (h(!1), f(!1));
                        try {
                            await (0, A.Ol)(e, l, { build: t });
                        } catch {
                            return (v.current === e && h(!0), !1);
                        }
                        return (
                            v.current !== e ||
                            (f(!0), r((e) => e.map((e) => (e.project_id === l ? { ...e, build: t } : e))), !0)
                        );
                    },
                    [e],
                ),
                T = a.useCallback(
                    async (l) => {
                        (h(!1), f(!1));
                        try {
                            await (0, A.pc)(e, l);
                        } catch {
                            return (v.current === e && h(!0), !1);
                        }
                        return v.current !== e || (f(!0), r((e) => e.filter((e) => e.project_id !== l)), !0);
                    },
                    [e],
                ),
                _ = a.useCallback(
                    async (l, t) => {
                        (h(!1), f(!1));
                        try {
                            await (0, A.Ol)(l, e, { build: t });
                        } catch {
                            return (v.current === e && h(!0), !1);
                        }
                        return (
                            v.current !== e ||
                            (f(!0), d((e) => e.map((e) => (e.project_id === l ? { ...e, build: t } : e))), !0)
                        );
                    },
                    [e],
                ),
                R = a.useCallback(
                    async (l) => {
                        (h(!1), f(!1));
                        try {
                            await (0, A.pc)(l, e);
                        } catch {
                            return (v.current === e && h(!0), !1);
                        }
                        return v.current !== e || (f(!0), d((e) => e.filter((e) => e.project_id !== l)), !0);
                    },
                    [e],
                );
            return {
                name: y?.name ?? b.intl.formatToPlainString(x.default.HHCa93, { projectId: e }),
                project: y ?? null,
                live: o.live,
                hasPreview: o.hasPreview,
                callers: i,
                targets: u,
                projects: C,
                names: S,
                failed: m,
                saved: p,
                setBuild: I,
                remove: T,
                setTargetBuild: _,
                removeTarget: R,
            };
        })(l, H),
        eA = (function (e, l) {
            let [t, n] = a.useState({}),
                [i, r] = a.useState({}),
                [s, u] = a.useState(C),
                [d, o] = a.useState(C),
                [c, m] = a.useState(!1),
                [h, p] = a.useState({}),
                { callers: f, targets: g, setBuild: v, remove: j, setTargetBuild: x, removeTarget: b } = e,
                k = f.flatMap((e) => {
                    let { project_id: l, build: n } = e,
                        a = t[l];
                    return s.has(l) || null == a || a === n ? [] : [{ key: `c:${l}`, id: l, side: "caller", edit: a }];
                }),
                w = f
                    .filter((e) => {
                        let { project_id: l } = e;
                        return s.has(l);
                    })
                    .map((e) => {
                        let { project_id: l } = e;
                        return { key: `c:${l}`, id: l, side: "caller", edit: "remove" };
                    }),
                A = g.flatMap((e) => {
                    let { project_id: l, build: t } = e,
                        n = i[l];
                    return d.has(l) || null == n || n === t ? [] : [{ key: `t:${l}`, id: l, side: "target", edit: n }];
                }),
                N = g
                    .filter((e) => {
                        let { project_id: l } = e;
                        return d.has(l);
                    })
                    .map((e) => {
                        let { project_id: l } = e;
                        return { key: `t:${l}`, id: l, side: "target", edit: "remove" };
                    }),
                E = [...k, ...w, ...A, ...N],
                P = l && E.length > 0,
                I = Object.fromEntries(
                    E.map((e) => {
                        let { key: l, edit: t } = e;
                        return [l, t];
                    }),
                ),
                T = Object.entries(h).some((e) => {
                    let [l, t] = e;
                    return I[l] === t;
                }),
                _ = a.useMemo(
                    () => ({
                        ...e,
                        failed: T,
                        callers: f.map((e) => {
                            let l = t[e.project_id];
                            return null == l ? e : { ...e, build: l };
                        }),
                        targets: g.map((e) => {
                            let l = i[e.project_id];
                            return null == l ? e : { ...e, build: l };
                        }),
                        setBuild: (e, l) => {
                            let t = f.find((l) => l.project_id === e)?.build;
                            return (
                                n((n) => {
                                    let { [e]: a, ...i } = n;
                                    return l === t ? i : { ...i, [e]: l };
                                }),
                                p((l) => S(l, `c:${e}`)),
                                Promise.resolve(!0)
                            );
                        },
                        remove: (e) => (u((l) => new Set(l).add(e)), p((l) => S(l, `c:${e}`)), Promise.resolve(!0)),
                        ...(null != x
                            ? {
                                  setTargetBuild: (e, l) => {
                                      let t = g.find((l) => l.project_id === e)?.build;
                                      return (
                                          r((n) => {
                                              let { [e]: a, ...i } = n;
                                              return l === t ? i : { ...i, [e]: l };
                                          }),
                                          p((l) => S(l, `t:${e}`)),
                                          Promise.resolve(!0)
                                      );
                                  },
                              }
                            : {}),
                        ...(null != b
                            ? {
                                  removeTarget: (e) => (
                                      o((l) => new Set(l).add(e)),
                                      p((l) => S(l, `t:${e}`)),
                                      Promise.resolve(!0)
                                  ),
                              }
                            : {}),
                    }),
                    [t, f, T, e, b, x, i, g],
                ),
                R = a.useCallback((e) => {
                    (u((l) => {
                        let t = new Set(l);
                        return (t.delete(e), t);
                    }),
                        p((l) => S(l, `c:${e}`)));
                }, []);
            return {
                view: _,
                removals: s,
                undoRemove: R,
                targetRemovals: d,
                undoRemoveTarget: a.useCallback((e) => {
                    (o((l) => {
                        let t = new Set(l);
                        return (t.delete(e), t);
                    }),
                        p((l) => S(l, `t:${e}`)));
                }, []),
                hasEdits: P,
                saving: c,
                submit: async function () {
                    if (!P) return !0;
                    function e(e) {
                        let { key: l, id: t, side: a, edit: i } = e;
                        ("caller" === a
                            ? "remove" === i
                                ? u((e) => new Set([...e].filter((e) => e !== t)))
                                : n((e) => (e[t] === i ? S(e, t) : e))
                            : "remove" === i
                              ? o((e) => new Set([...e].filter((e) => e !== t)))
                              : r((e) => (e[t] === i ? S(e, t) : e)),
                            p((e) => (e[l] === i ? S(e, l) : e)));
                    }
                    (m(!0), p({}));
                    try {
                        let l = await Promise.all(
                            E.map(async function (l) {
                                let t =
                                        "caller" === l.side
                                            ? "remove" === l.edit
                                                ? j(l.id)
                                                : v(l.id, l.edit)
                                            : "remove" === l.edit
                                              ? (b?.(l.id) ?? Promise.resolve(!1))
                                              : (x?.(l.id, l.edit) ?? Promise.resolve(!1)),
                                    n = await (0, y.W)(t);
                                return n.answered
                                    ? (n.value && e(l), n.value)
                                    : ((0, y.a)(t, (t) => {
                                          t && e(l);
                                      }),
                                      !1);
                            }),
                        );
                        return (
                            p(
                                Object.fromEntries(
                                    E.filter((e, t) => !l[t]).map((e) => {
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
        })(ew, H),
        eN = (function (e) {
            let {
                    guildId: l,
                    requested: t,
                    approved: n,
                    unread: i,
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
                    serverName: r,
                    canChange: u,
                    heldFlags: d,
                    everyoneFlags: o,
                } = (0, s.cf)(
                    [w.Ay, en.A, et.A, ea.A],
                    () => {
                        let t = null == l ? null : en.A.getGuild(l),
                            n = w.Ay.getProject(e);
                        return {
                            serverName: t?.name ?? "",
                            canChange: null != t && null != n && ea.A.can(es.xBc.MANAGE_GUILD, t) && (0, ei.k5)(n, t),
                            heldFlags: null == t ? null : ea.A.getGuildPermissions(t),
                            everyoneFlags: null == t ? null : (et.A.getRole(t.id, (0, el.af)(t))?.permissions ?? null),
                        };
                    },
                    [l, e],
                );
            a.useEffect(() => {
                i &&
                    (async function () {
                        try {
                            await (0, k.U1)(e);
                        } catch {}
                    })();
            }, [e, i]);
            let c = a.useMemo(() => {
                    if (null == t || null == n) return null;
                    let e = ee.iu(t),
                        l = ee.iu(n),
                        a = ee.kg(e, l).toString();
                    return (0, er.V6)(a).map((t) => {
                        let { permission: n, name: a } = t,
                            i = ee.iu(n);
                        return {
                            permission: n,
                            name: a,
                            allowed: ee.zy(l, i),
                            requested: ee.zy(e, i),
                            held: null != d && ee.zy(d, i),
                            everyoneHas: null != o && (ee.zy(o, i) || ee.zy(o, es.xBc.ADMINISTRATOR)),
                        };
                    });
                }, [t, n, d, o]),
                [m, h] = a.useState(null),
                [p, f] = a.useState(!1),
                g = a.useCallback(
                    async (l, t) => {
                        (h(l), f(!1));
                        try {
                            await (0, k.tp)(e, t ? { allow: l } : { deny: l });
                        } catch {
                            f(!0);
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
        eE = (function (e, l) {
            let t = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
                [n, i] = a.useState({}),
                [r, s] = a.useState(!1),
                [u, d] = a.useState(!1),
                o = a.useRef(0),
                c = a.useMemo(
                    () =>
                        null != l && l.canChange
                            ? l.settings.flatMap((e) => {
                                  let { permission: l, allowed: t, held: a } = e,
                                      i = n[l];
                                  return a && null != i && i !== t ? [{ permission: l, allowed: i }] : [];
                              })
                            : [],
                    [n, l],
                ),
                m = l?.settings,
                h = a.useCallback(
                    (e, l) => {
                        let t = m?.find((l) => l.permission === e)?.allowed;
                        (i((n) => {
                            let { [e]: a, ...i } = n;
                            return l === t ? i : { ...i, [e]: l };
                        }),
                            d(!1));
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
                                      let l = n[e.permission];
                                      return null == l || l === e.allowed ? e : { ...e, allowed: l };
                                  }),
                                  changing: r || t ? (c[0]?.permission ?? "saving") : l.changing,
                                  failed: u || l.failed,
                                  setAllowed: h,
                              },
                    [c, n, u, t, l, r, h],
                ),
                f = a.useCallback(async () => {
                    if (0 === c.length) return !0;
                    let l = (e) =>
                        c
                            .filter((l) => l.allowed === e)
                            .reduce((e, l) => ee.WQ(e, ee.iu(l.permission)), ee.BY)
                            .toString();
                    (s(!0), d(!1));
                    let t = ++o.current,
                        a = (0, k.tp)(e, { allow: l(!0), deny: l(!1) });
                    try {
                        if (!(await (0, y.W)(a)).answered)
                            return (
                                (0, y.a)(a, () => {
                                    o.current === t && (i((e) => (e === n ? {} : e)), d(!1));
                                }),
                                d(!0),
                                !1
                            );
                        return (i({}), !0);
                    } catch {
                        return (d(!0), !1);
                    } finally {
                        s(!1);
                    }
                }, [c, n, e]);
            return { view: p, hasEdits: c.length > 0, saving: r, submit: f };
        })(l, eN, ed),
        eP = eE.view,
        [eI, eT] = a.useState(null);
    return (0, n.jsx)(eg.A, {
        projectId: l,
        scopeKeys: _,
        note: R,
        notifyAgent: z,
        isPreview: F,
        onSaved: B,
        locked: ed,
        saveTimeoutMs: 15e3,
        children: (e) => {
            let t,
                a = [];
            (null != K && a.push("project"),
                null != eP && eP.settings.length > 0 && a.push("permissions"),
                e.loaded && e.valueCount > 0 && a.push("app"),
                e.secretCount > 0 && a.push("secrets"),
                (H || ew.callers.length > 0 || ew.targets.length > 0) && a.push("linked"),
                H && a.push("database"));
            let s = [eI, i].find((e) => null != e && a.includes(e)) ?? a[0],
                u = e.isScoped,
                g = ed || (q && ek.saving) || e.saving || eE.saving || eA.saving,
                v = {
                    appCanSave: e.canSave,
                    projectCanSave: !u && q && ek.canSave,
                    permissionsCanSave: !u && eE.hasEdits,
                    linkedCanSave: !u && eA.hasEdits,
                },
                j = (function (e) {
                    let {
                        appCanSave: l,
                        appInvalid: t,
                        projectCanSave: n,
                        permissionsCanSave: a = !1,
                        linkedCanSave: i = !1,
                    } = e;
                    return !t && (l || n || a || i);
                })({ ...v, appInvalid: e.invalid });
            ep.current = Object.values(v).some(Boolean);
            let y = {
                    project: !u && q ? ek.saveErrors : e8,
                    permissions: u || eP?.failed !== !0 ? e8 : [b.intl.string(x.default["e/Ront"])],
                    app: null != e.saveError ? [e.saveError] : e8,
                    linked: !u && eA.view.failed ? [b.intl.string(x.default.dIEOrl)] : e8,
                },
                C = u ? "app" : null != s ? e4[s] : null;
            function S(t) {
                switch (t) {
                    case "project":
                        return ek.fields;
                    case "permissions":
                        return null != eP ? (0, n.jsx)(eu, { permissions: eP }) : null;
                    case "app":
                        return e.fields;
                    case "secrets":
                        return e.secretFields;
                    case "linked":
                        return (0, n.jsx)(Q, {
                            linkedApps: eA.view,
                            removals: eA.removals,
                            onUndoRemove: eA.undoRemove,
                            targetRemovals: eA.targetRemovals,
                            onUndoRemoveTarget: eA.undoRemoveTarget,
                            disabled: g,
                            onConnectApp: H ? eC : void 0,
                            onOpenSettings: (e) =>
                                ev(() => {
                                    (O(), (0, eb.A)(e, { initialTab: "linked" }));
                                }),
                        });
                    case "database":
                        return (0, n.jsx)(ef, {
                            projectId: l,
                            hasPreview: ew.hasPreview,
                            isLive: X || ew.live,
                            hasConnectedApps: ew.callers.length > 0 || ew.targets.length > 0,
                            disabled: g,
                            onManageBackups: eS,
                            onOpenConnectedApps: () => eT("linked"),
                        });
                }
            }
            let k = u ? (0, J.OF)(K?.name) : b.intl.string(x.default.I2XSKe);
            return (
                (t = u
                    ? e.fields
                    : null == s
                      ? V
                          ? (0, n.jsx)(d.E, {
                                variant: "body-sm/normal",
                                color: "text-muted",
                                children: b.intl.string(x.default.lJJayk),
                            })
                          : (0, n.jsx)("div", { className: e5.Lq, children: (0, n.jsx)(o.y, {}) })
                      : a.length < 2
                        ? S(s)
                        : (0, n.jsx)(c.V.Panel, {
                              id: s,
                              className: e5.SZ,
                              "aria-label": b.intl.string(e6[s]),
                              children: S(s),
                          })),
                (0, n.jsx)("form", {
                    onSubmit: async function (l) {
                        let t;
                        if ((l.preventDefault(), !j || g)) {
                            e.invalid && a.includes("app") && eT("app");
                            return;
                        }
                        (eo(!0), em((e) => e + 1));
                        try {
                            t = await (async function (e) {
                                let {
                                    appInvalid: l,
                                    submitApp: t,
                                    submitProject: n,
                                    submitPermissions: a = null,
                                    submitLinked: i = null,
                                } = e;
                                if (l) return { saved: !1, failedTab: "app" };
                                let [r, s, u, d] = await Promise.all([n?.() ?? null, a?.() ?? !0, t(), i?.() ?? !0]);
                                return null != r
                                    ? { saved: !1, failedTab: r }
                                    : s
                                      ? u
                                          ? d
                                              ? { saved: !0 }
                                              : { saved: !1, failedTab: "linked" }
                                          : { saved: !1, failedTab: "app" }
                                      : { saved: !1, failedTab: "permissions" };
                            })({
                                appInvalid: e.invalid,
                                submitApp: e.submit,
                                submitProject: u || !q ? null : ek.submit,
                                submitPermissions: u ? null : eE.submit,
                                submitLinked: u ? null : eA.submit,
                            });
                        } catch (e) {
                            throw (eo(!1), e);
                        }
                        if (t.saved) return void (await O());
                        eo(!1);
                        let n = t.failedTab;
                        "app" === n
                            ? "secrets" !== s && eT(a.includes("app") ? "app" : "secrets")
                            : eT("permissions" === n || "linked" === n ? n : "project");
                    },
                    noValidate: u,
                    children: (0, n.jsx)(m.d, {
                        transitionState: G,
                        onClose: eh,
                        "aria-label": k,
                        size: "lg",
                        children: (0, n.jsx)("div", {
                            className: r()(e5.Zp, { [e5.Kb]: !u }),
                            children: (0, n.jsxs)("div", {
                                className: e5.iW,
                                children: [
                                    (0, n.jsxs)("div", {
                                        className: e5.wx,
                                        children: [
                                            (0, n.jsxs)("div", {
                                                className: e5.DD,
                                                children: [
                                                    (0, n.jsx)(h.D, {
                                                        variant: "heading-lg/medium",
                                                        color: "text-strong",
                                                        children: k,
                                                    }),
                                                    null != e.progress
                                                        ? (0, n.jsx)(d.E, {
                                                              variant: "body-sm/normal",
                                                              color: "text-subtle",
                                                              children: b.intl.formatToPlainString(
                                                                  x.default.hoevP8,
                                                                  e.progress,
                                                              ),
                                                          })
                                                        : null,
                                                ],
                                            }),
                                            (0, n.jsx)(p.s_, {}),
                                        ],
                                    }),
                                    !u && null != s && a.length >= 2
                                        ? (0, n.jsx)(lt, {
                                              selectedTab: s,
                                              children: (0, n.jsx)(c.V, {
                                                  className: e5.$H,
                                                  selectedItem: s,
                                                  type: "top",
                                                  onItemSelect: eT,
                                                  "aria-label": b.intl.string(x.default["2dtUiI"]),
                                                  children: a.map((e) =>
                                                      (0, n.jsx)(
                                                          c.V.Item,
                                                          { id: e, children: b.intl.string(e6[e]) },
                                                          e,
                                                      ),
                                                  ),
                                              }),
                                          })
                                        : null,
                                    (0, n.jsx)(ex, { className: e5.rf, children: t }, u ? "scoped" : s),
                                    (0, n.jsxs)("footer", {
                                        className: e5.qr,
                                        children: [
                                            (0, n.jsx)(le, { errors: null != C ? y[C] : e8, failureKey: `${ec}:${C}` }),
                                            u
                                                ? (0, n.jsx)(d.E, {
                                                      variant: "body-sm/normal",
                                                      color: e.statusIsError ? "text-feedback-critical" : "text-muted",
                                                      role: "status",
                                                      lineClamp: 2,
                                                      children: e.status,
                                                  })
                                                : null,
                                            (0, n.jsxs)("div", {
                                                className: u ? e5.o1 : e5.Xu,
                                                children: [
                                                    (0, n.jsx)(f.$, {
                                                        text: b.intl.string(u ? b.t["ETE/oC"] : b.t.cpT0Cq),
                                                        variant: "secondary",
                                                        onClick: O,
                                                        disabled: g,
                                                        fullWidth: !u,
                                                    }),
                                                    (0, n.jsx)(f.$, {
                                                        text: b.intl.string(u ? x.default.A7dQd9 : b.t["R3BPH+"]),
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
