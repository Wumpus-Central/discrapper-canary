(t.d(l, { default: () => ln }), t(321073));
var n = t(477900),
    r = t(582128),
    a = t(503698),
    i = t.n(a),
    s = t(855986),
    o = t(314116),
    u = t(834730),
    d = t(289873),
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
function w(e, l) {
    if (!(l in e)) return e;
    let { [l]: t, ...n } = e;
    return n;
}
var S = t(233470),
    k = t(260498),
    A = t(360047);
let N = [],
    P = [],
    E = { live: !1, hasPreview: !0 };
var T = t(707554),
    I = t(331322),
    _ = t(323384),
    R = t(646514),
    F = t(265872),
    z = t(165862),
    B = t(477782),
    $ = t(866665),
    D = t(408278),
    M = t(365199),
    L = t(404778),
    G = t(143129),
    O = t(845079),
    U = t(60597);
function W(e) {
    let { label: l, children: t } = e,
        a = r.useId();
    return (0, n.jsxs)("div", {
        role: "group",
        "aria-labelledby": a,
        className: U.uW,
        children: [(0, n.jsx)(h.D, { id: a, variant: "body-sm/medium", color: "text-subtle", children: l }), t],
    });
}
var K = t(762026),
    V = t(985965),
    q = t(843313);
let Q = new Set();
function H(e) {
    let {
            linkedApps: l,
            onOpenSettings: t,
            onConnectApp: r,
            removals: a,
            onUndoRemove: i,
            targetRemovals: s = Q,
            onUndoRemoveTarget: o,
            disabled: d,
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
                  (0, n.jsx)(u.E, {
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
                                  (0, n.jsx)(u.E, {
                                      variant: "body-md/semibold",
                                      color: "text-strong",
                                      children: b.intl.string(x.default.fRTWn2),
                                  }),
                                  (0, n.jsx)(u.E, {
                                      variant: "body-sm/normal",
                                      color: "text-subtle",
                                      children: b.intl.string(x.default.p7G7PQ),
                                  }),
                              ],
                          }),
                          (0, n.jsxs)("li", {
                              className: q.KG,
                              children: [
                                  (0, n.jsx)(u.E, {
                                      variant: "body-md/semibold",
                                      color: "text-strong",
                                      children: b.intl.string(x.default["5/XYee"]),
                                  }),
                                  (0, n.jsx)(u.E, {
                                      variant: "body-sm/normal",
                                      color: "text-subtle",
                                      children: b.intl.string(x.default.rdQhKP),
                                  }),
                              ],
                          }),
                      ],
                  }),
                  null != r
                      ? (0, n.jsx)("div", {
                            children: (0, n.jsx)(f.$, {
                                size: "sm",
                                variant: "primary",
                                text: b.intl.string(x.default["6ZzPbr"]),
                                disabled: d,
                                onClick: r,
                            }),
                        })
                      : null,
              ],
          })
        : (0, n.jsx)(T.F, {
              forceLevel: 2,
              children: (0, n.jsxs)("div", {
                  children: [
                      (0, n.jsxs)("div", {
                          className: q.Mf,
                          children: [
                              c.length > 0
                                  ? (0, n.jsx)(W, {
                                        label: b.intl.string(x.default.uLPdNT),
                                        children: (0, n.jsx)(I.B, {
                                            gap: 12,
                                            children: c.map((e) =>
                                                (0, n.jsx)(
                                                    Y,
                                                    {
                                                        navId: `conjure-linked-caller-${e.project_id}`,
                                                        otherName: p[e.project_id],
                                                        otherProject: h[e.project_id] ?? null,
                                                        sides: (0, K.cL)(l, e),
                                                        build: e.build,
                                                        purpose: e.purpose,
                                                        editable: !0,
                                                        removing: a.has(e.project_id),
                                                        disabled: d,
                                                        onBuildChange: (l) => v(e.project_id, l),
                                                        onRemove: () => j(e.project_id),
                                                        onUndoRemove: () => i(e.project_id),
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
                                        children: (0, n.jsx)(I.B, {
                                            gap: 12,
                                            children: m.map((e) => {
                                                let r = h[e.project_id] ?? null,
                                                    a = null != r && (0, k.jf)(r) && null != y && null != C;
                                                return (0, n.jsx)(
                                                    Y,
                                                    {
                                                        navId: `conjure-linked-target-${e.project_id}`,
                                                        otherName: p[e.project_id],
                                                        otherProject: r,
                                                        sides: (0, K.cs)(l, e),
                                                        build: e.build,
                                                        purpose: e.purpose,
                                                        editable: a,
                                                        removing: s.has(e.project_id),
                                                        disabled: d,
                                                        onBuildChange: (l) => y?.(e.project_id, l),
                                                        onRemove: () => C?.(e.project_id),
                                                        onUndoRemove: () => o?.(e.project_id),
                                                        onOpenTargetSettings:
                                                            null != r && (0, k.jf)(r) ? () => t(e.project_id) : void 0,
                                                    },
                                                    e.project_id,
                                                );
                                            }),
                                        }),
                                    })
                                  : null,
                              null != r
                                  ? (0, n.jsx)("div", {
                                        children: (0, n.jsx)(f.$, {
                                            size: "sm",
                                            variant: "secondary",
                                            text: b.intl.string(x.default.v3ACTL),
                                            disabled: d,
                                            onClick: r,
                                        }),
                                    })
                                  : null,
                          ],
                      }),
                      (0, n.jsx)("div", {
                          role: "status",
                          className: q.h5,
                          children: g
                              ? (0, n.jsx)(u.E, {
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
function Y(e) {
    let {
            navId: l,
            otherName: t,
            otherProject: a,
            sides: i,
            build: s,
            purpose: o,
            editable: d,
            removing: c,
            disabled: m,
            onBuildChange: h,
            onRemove: p,
            onUndoRemove: g,
            onOpenTargetSettings: v,
        } = e,
        j = r.useRef(null),
        y = b.intl.formatToPlainString(x.default.bzMlmh, { name: t }),
        C = d ? (0, K.Sj)(i, s) : null,
        w = d ? null : (0, K.ft)(i, s),
        S = (0, K.xP)(o);
    return (0, n.jsxs)("div", {
        className: q.nf,
        children: [
            (0, n.jsxs)("div", {
                className: q.nM,
                children: [
                    (0, n.jsxs)("div", {
                        className: q.yA,
                        children: [
                            null != a
                                ? (0, n.jsx)(O.A, { project: a, size: "header" })
                                : (0, n.jsx)("div", {
                                      className: q.Pz,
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
                    d
                        ? c
                            ? (0, n.jsx)(f.$, {
                                  size: "sm",
                                  variant: "secondary",
                                  text: b.intl.string(b.t.KyUKhT),
                                  disabled: m,
                                  onClick: g,
                              })
                            : (0, n.jsx)(F.Y, {
                                  targetElementRef: j,
                                  position: "bottom",
                                  align: "right",
                                  animation: F.Y.Animation.NONE,
                                  renderPopout: (e) => {
                                      let { closePopout: t } = e;
                                      return (0, n.jsx)(z.W, {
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
                                                                target: i.target,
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
                                          { isShown: r } = l;
                                      return (0, n.jsx)("div", {
                                          ref: j,
                                          className: q.hZ,
                                          children: (0, n.jsx)($.m, {
                                              text: y,
                                              children: (0, n.jsx)(D.K, {
                                                  icon: M.MoreHorizontalIcon,
                                                  size: "sm",
                                                  variant: "icon-only",
                                                  "aria-label": y,
                                                  "aria-haspopup": "menu",
                                                  "aria-expanded": r,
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
                                text: b.intl.formatToPlainString(x.default.DfBXSF, { target: i.target }),
                                disabled: m,
                                onClick: v,
                            })
                          : null,
                ],
            }),
            null != S ? (0, n.jsx)("div", { className: q.T4, children: (0, n.jsx)(V.A, { purpose: S }) }) : null,
            c
                ? (0, n.jsx)(u.E, {
                      variant: "body-sm/normal",
                      color: "text-feedback-critical",
                      children: b.intl.formatToPlainString(x.default.KdWkms, { name: t }),
                  })
                : d && null != C
                  ? (0, n.jsxs)(n.Fragment, {
                        children: [
                            null != C.testDataToggle
                                ? (0, n.jsxs)(n.Fragment, {
                                      children: [
                                          (0, n.jsx)(L.c, {}),
                                          (0, n.jsx)(G.d, {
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
                                ? (0, n.jsx)(u.E, { variant: "body-sm/normal", color: "text-muted", children: C.note })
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
                  : null != w
                    ? (0, n.jsx)(u.E, { variant: "body-sm/normal", color: "text-subtle", children: w })
                    : null,
        ],
    });
}
var Z = t(381991),
    X = t(533835),
    J = t(44252),
    ee = t(136722),
    el = t(260509),
    et = t(317525),
    en = t(71393),
    er = t(576705),
    ea = t(426035),
    ei = t(814662),
    es = t(652215);
function eo(e) {
    let {
        permissions: { settings: l, canChange: t, changing: a, setAllowed: i },
    } = e;
    return (0, n.jsx)(I.B, {
        gap: 16,
        children: (0, n.jsx)(I.B, {
            gap: 12,
            children: l.map((e, l) =>
                (0, n.jsxs)(
                    r.Fragment,
                    {
                        children: [
                            l > 0 ? (0, n.jsx)(L.c, {}) : null,
                            (0, n.jsx)(G.d, {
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
                                disabled: !t || !e.held || null != a,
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
var eu = t(128761),
    ed = t(517222);
let ec = { preview: null, live: null };
async function em(e, l) {
    try {
        return (function (e) {
            let l = -1 / 0,
                t = null;
            for (let n of e) {
                if (n.expired) continue;
                let e = (0, eu.YD)(n.createdAt);
                null != e && e > l && ((l = e), (t = n.createdAt));
            }
            if (null == t) return null;
            let n = (0, eu.lG)(t);
            return null == n.relative ? null : { relative: n.relative, absolute: n.absolute };
        })(await (0, ed.DM)(e, l));
    } catch {
        return null;
    }
}
var eh = t(822116);
function ep(e) {
    let { title: l, description: t, lastBackup: r } = e;
    return (0, n.jsxs)("li", {
        className: eh.nM,
        children: [
            (0, n.jsxs)("div", {
                className: eh.uV,
                children: [
                    (0, n.jsx)(u.E, { variant: "body-md/semibold", color: "text-strong", children: l }),
                    null != r
                        ? (0, n.jsx)(u.E, {
                              variant: "body-xs/normal",
                              color: "text-muted",
                              title: r.absolute ?? void 0,
                              children: b.intl.formatToPlainString(x.default.YQtn5L, { time: r.relative }),
                          })
                        : null,
                ],
            }),
            (0, n.jsx)(u.E, { variant: "body-sm/normal", color: "text-subtle", children: t }),
        ],
    });
}
function ef(e) {
    let {
            projectId: l,
            hasPreview: t,
            isLive: a,
            hasConnectedApps: i,
            disabled: s,
            onManageBackups: o,
            onOpenConnectedApps: d,
        } = e,
        c = (function (e, l, t) {
            let [n, a] = r.useState({ projectId: e, backups: ec });
            return (
                r.useEffect(() => {
                    let n = !0;
                    return (
                        !(async function () {
                            let [r, i] = await Promise.all([
                                l ? em(e, "preview") : Promise.resolve(null),
                                !l || t ? em(e, "stable") : Promise.resolve(null),
                            ]);
                            n && a({ projectId: e, backups: { preview: r, live: i } });
                        })(),
                        () => {
                            n = !1;
                        }
                    );
                }, [e, l, t]),
                n.projectId === e ? n.backups : ec
            );
        })(l, t, a);
    return (0, n.jsxs)("div", {
        className: eh.Mf,
        children: [
            (0, n.jsx)(u.E, {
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
                              a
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
            i
                ? (0, n.jsx)(u.E, {
                      variant: "body-sm/normal",
                      color: "text-muted",
                      children: b.intl.string(x.default.ktShzF),
                  })
                : null,
            (0, n.jsxs)(I.B, {
                direction: "horizontal",
                gap: 8,
                wrap: !0,
                children: [
                    null != o
                        ? (0, n.jsx)(f.$, {
                              size: "sm",
                              variant: "secondary",
                              text: b.intl.string(x.default.DwC4Rm),
                              disabled: s,
                              onClick: o,
                          })
                        : null,
                    i && null != d
                        ? (0, n.jsx)(f.$, {
                              size: "sm",
                              variant: "secondary",
                              text: b.intl.string(x.default.ApimDg),
                              disabled: s,
                              onClick: d,
                          })
                        : null,
                ],
            }),
        ],
    });
}
var eg = t(564853),
    ev = t(516521),
    ej = t(132581);
function ex(e) {
    let { children: l, className: t } = e,
        a = r.useRef(null),
        s = r.useRef(null),
        [o, u] = r.useState(!1);
    return (
        r.useEffect(() => {
            let e = a.current?.getScrollerNode(),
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
                (0, n.jsxs)(ev.Ch, {
                    ref: a,
                    className: i()(ej.XG, t),
                    disableFocusRingScope: !0,
                    children: [(0, n.jsx)("div", { className: ej.Qs, children: l }), (0, n.jsx)("div", { ref: s })],
                }),
                (0, n.jsx)("div", { className: i()(ej.Rv, { [ej.a0]: o }), "aria-hidden": !0 }),
            ],
        })
    );
}
var eb = t(616334),
    ey = t(638882),
    eC = t(559106),
    ew = t(750943),
    eS = t(22231),
    ek = t(241326),
    eA = t(765178),
    eN = t(95635),
    eP = t(191023),
    eE = t(95477),
    eT = t(103557),
    eI = t(946274);
t(951178);
var e_ = t(535466),
    eR = t(154600);
function eF(e) {
    let { iconURL: l, disabled: t, onChange: a, onRemove: s, onError: o } = e,
        u = r.useRef(null),
        d = null == l,
        c = r.useCallback(() => {
            (o(null), s?.());
        }, [o, s]);
    return (0, n.jsxs)("div", {
        className: eR.iA,
        children: [
            (0, n.jsx)(eC.vN, {
                children: (0, n.jsx)("button", {
                    type: "button",
                    className: i()(eR.Vs, { [eR.A6]: d }),
                    "aria-label": b.intl.string(d ? b.t["MsUY/S"] : x.default.iwCCor),
                    disabled: t,
                    onClick: () => u.current?.activateUploadDialogue(),
                    children: d
                        ? (0, n.jsx)(ew.ImagePlusIcon, { size: "md", color: "currentColor", "aria-hidden": !0 })
                        : (0, n.jsxs)(n.Fragment, {
                              children: [
                                  (0, n.jsx)("img", { className: eR.uP, src: l, alt: "" }),
                                  (0, n.jsx)("span", {
                                      className: eR.Jx,
                                      "aria-hidden": !0,
                                      children: (0, n.jsx)(eS.PencilIcon, {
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
            d || t || null == s
                ? null
                : (0, n.jsx)("div", {
                      className: eR.mI,
                      children: (0, n.jsx)($.m, {
                          text: b.intl.string(x.default.gqtFOS),
                          children: (0, n.jsx)(D.K, {
                              icon: ek.TrashIcon,
                              variant: "critical-primary",
                              size: "sm",
                              "aria-label": b.intl.string(x.default.gqtFOS),
                              onClick: c,
                          }),
                      }),
                  }),
            (0, n.jsx)(eI.Ay, {
                ref: u,
                className: eR.Fg,
                multiple: !1,
                filters: [{ name: b.intl.string(b.t["Sp2NF+"]), extensions: e_.En }],
                maxFileSizeBytes: e_.Q0,
                onChange: (e, l) => {
                    e_.tr.has(l.type) ? (o(null), a(e)) : o(b.intl.string(x.default.TWrjpi));
                },
                onFileSizeError: () => o(b.intl.string(x.default.ZTAAMc)),
                "aria-hidden": !0,
            }),
        ],
    });
}
function ez(e) {
    let {
            iconURL: l,
            onIconChange: t,
            onIconRemove: a,
            coverURL: i,
            coverFromScreenshot: s,
            disabled: o,
            onCoverChange: c,
            onScreenshotCover: m,
            onCaptureCover: h,
            onCoverRemove: p,
        } = e,
        f = r.useId(),
        g = r.useRef(null),
        [v, j] = r.useState(null),
        [y, C] = r.useState(!1),
        w = null == i,
        S = r.useCallback(() => {
            g.current?.activateUploadDialogue();
        }, []),
        k = r.useCallback(() => {
            (j(null), p());
        }, [p]),
        A = r.useCallback(async () => {
            if (null != h && null != m) {
                (j(null), C(!0));
                try {
                    let e = await h();
                    null != e
                        ? (m(e), eA.O.announce(b.intl.string(x.default.eQFG7M), "polite"))
                        : j(b.intl.string(x.default.KW9Lbz));
                } catch {
                    j(b.intl.string(x.default["/SoEe4"]));
                } finally {
                    C(!1);
                }
            }
        }, [h, m]);
    return (0, n.jsxs)("div", {
        role: "group",
        "aria-labelledby": f,
        className: eR.nL,
        children: [
            (0, n.jsx)(u.E, {
                id: f,
                variant: "body-md/medium",
                color: "text-strong",
                children: b.intl.string(x.default["6ZNmn9"]),
            }),
            (0, n.jsxs)("div", {
                className: eR.TW,
                children: [
                    w
                        ? (0, n.jsx)(eC.vN, {
                              children: (0, n.jsxs)("button", {
                                  type: "button",
                                  className: eR.eS,
                                  "aria-label": b.intl.string(x.default.HX14dX),
                                  "aria-busy": y,
                                  disabled: o || y,
                                  onClick: S,
                                  children: [
                                      (0, n.jsx)(ew.ImagePlusIcon, {
                                          size: "md",
                                          color: "currentColor",
                                          "aria-hidden": !0,
                                      }),
                                      (0, n.jsx)(u.E, {
                                          tag: "span",
                                          variant: "body-sm/medium",
                                          color: "none",
                                          children: b.intl.string(x.default.HX14dX),
                                      }),
                                  ],
                              }),
                          })
                        : (0, n.jsxs)("div", {
                              className: eR.Nq,
                              "aria-busy": y,
                              children: [
                                  (0, n.jsx)("img", { className: eR.N4, src: i, alt: "" }),
                                  o
                                      ? null
                                      : (0, n.jsxs)("div", {
                                            className: eR.mE,
                                            children: [
                                                (0, n.jsx)($.m, {
                                                    text: b.intl.string(x.default.hWGi2y),
                                                    children: (0, n.jsx)(D.K, {
                                                        icon: eN.UploadIcon,
                                                        variant: "overlay-secondary",
                                                        size: "md",
                                                        "aria-label": b.intl.string(x.default.hWGi2y),
                                                        disabled: y,
                                                        onClick: S,
                                                    }),
                                                }),
                                                null != h && null != m
                                                    ? (0, n.jsx)($.m, {
                                                          text: b.intl.string(x.default.oNaz83),
                                                          children: (0, n.jsx)(D.K, {
                                                              icon: eP.ImageIcon,
                                                              variant: "overlay-secondary",
                                                              size: "md",
                                                              "aria-label": b.intl.string(x.default.oNaz83),
                                                              loading: y,
                                                              onClick: A,
                                                          }),
                                                      })
                                                    : null,
                                                (0, n.jsx)($.m, {
                                                    text: b.intl.string(x.default.GY3j4h),
                                                    children: (0, n.jsx)(D.K, {
                                                        icon: ek.TrashIcon,
                                                        variant: "critical-primary",
                                                        size: "md",
                                                        "aria-label": b.intl.string(x.default.GY3j4h),
                                                        disabled: y,
                                                        onClick: k,
                                                    }),
                                                }),
                                            ],
                                        }),
                                  y
                                      ? (0, n.jsx)("span", {
                                            className: eR.FG,
                                            children: (0, n.jsx)(d.y, { type: d.t.SPINNING_CIRCLE_SIMPLE }),
                                        })
                                      : null,
                              ],
                          }),
                    (0, n.jsxs)("div", {
                        className: eR._e,
                        children: [
                            (0, n.jsx)(eF, { iconURL: l, disabled: o, onChange: t, onRemove: a, onError: j }),
                            (0, n.jsx)(u.E, {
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
                ? (0, n.jsx)(u.E, {
                      variant: "body-xs/normal",
                      color: "text-subtle",
                      children: b.intl.string(x.default.eQFG7M),
                  })
                : null,
            null != v
                ? (0, n.jsx)(u.E, {
                      variant: "body-xs/normal",
                      color: "text-feedback-critical",
                      role: "alert",
                      children: v,
                  })
                : null,
            (0, n.jsx)(eI.Ay, {
                ref: g,
                className: eR.Fg,
                multiple: !1,
                filters: [{ name: b.intl.string(b.t["Sp2NF+"]), extensions: e_.En }],
                maxFileSizeBytes: e_.Q0,
                onChange: (e, l) => {
                    e_.tr.has(l.type) ? (j(null), c(e)) : j(b.intl.string(x.default.TWrjpi));
                },
                onFileSizeError: () => j(b.intl.string(x.default.ZTAAMc)),
                "aria-hidden": !0,
            }),
        ],
    });
}
function eB(e) {
    let {
        iconURL: l,
        onIconChange: t,
        onIconRemove: r,
        coverURL: a,
        coverFromScreenshot: i = !1,
        onCoverChange: s,
        onScreenshotCover: o,
        onCaptureCover: u,
        onCoverRemove: d,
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
            (0, n.jsx)(ez, {
                iconURL: l,
                onIconChange: t,
                onIconRemove: r,
                coverURL: a,
                coverFromScreenshot: i,
                disabled: g,
                onCoverChange: s,
                onScreenshotCover: o,
                onCaptureCover: u,
                onCoverRemove: d,
            }),
            (0, n.jsxs)("div", {
                className: eR.iB,
                children: [
                    (0, n.jsx)(eE.k, {
                        label: b.intl.string(x.default.GWBCF9),
                        value: c,
                        onChange: h,
                        error: m,
                        maxLength: 128,
                        disabled: g,
                        fullWidth: !0,
                    }),
                    (0, n.jsx)(eT.f, {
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
var e$ = t(821759),
    eD = t(60498);
function eM(e) {
    let { announce: l, onShown: t } = e,
        [a] = r.useState(l);
    return (
        r.useEffect(t, [t]),
        (0, n.jsx)(u.E, {
            variant: "body-sm/normal",
            color: "text-feedback-critical",
            role: a ? "alert" : void 0,
            children: b.intl.string(x.default["UU+oef"]),
        })
    );
}
function eL(e) {
    let { edit: l, disabled: t = !1 } = e,
        { failureKey: a, shownFailureKey: i, markFailureShown: s } = l,
        o = r.useCallback(() => {
            null != a && s(a);
        }, [a, s]);
    return null == l.checked
        ? null
        : (0, n.jsxs)(I.B, {
              gap: 8,
              children: [
                  (0, n.jsx)(G.d, {
                      label: b.intl.string(x.default.S6LZWc),
                      description: b.intl.string(x.default["rA1uk/"]),
                      checked: l.checked,
                      disabled: t || l.busy || l.saving,
                      onChange: l.setChecked,
                  }),
                  null != a ? (0, n.jsx)(eM, { announce: a !== i, onShown: o }, a) : null,
              ],
          });
}
var eG = t(407431),
    eO = t(352631),
    eU = t(87594),
    eW = t(805251),
    eK = t(78921),
    eV = t(689140);
function eq(e) {
    let { viewRows: l, includes: t, addableAppChannelViews: r, onAddAppChannel: a, addAppChannelDisabled: i = !1 } = e;
    if (0 === l.length && 0 === t.length) return null;
    let s = l.filter((e) => e.missing);
    return (0, n.jsxs)(n.Fragment, {
        children: [
            (0, n.jsxs)(eQ, {
                children: [
                    l.map((e) =>
                        (0, n.jsx)(
                            eH,
                            {
                                row: e,
                                onAddAppChannel: null != a && r?.has(e.view) ? a : void 0,
                                addAppChannelDisabled: i,
                            },
                            `view:${e.view}`,
                        ),
                    ),
                    t.map((e) => (0, n.jsx)(eY, { icon: eK.P[e.icon], label: e.label, isNew: e.isNew }, e.key)),
                ],
            }),
            s.length > 0
                ? (0, n.jsx)(u.E, {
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
function eQ(e) {
    let { children: l } = e;
    return (0, n.jsx)("ul", { className: eV.Ge, children: l });
}
function eH(e) {
    let { row: l, onAddAppChannel: t, addAppChannelDisabled: r } = e;
    return l.missing
        ? (0, n.jsx)(eY, {
              icon: _.AppsIcon,
              label: b.intl.formatToPlainString(x.default.qRfT8T, { view: l.name }),
              invalid: !0,
              detail: l.channels.map((e) => `#${e}`).join(", "),
          })
        : 0 === l.channels.length
          ? (0, n.jsx)(eY, {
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
                              disabled: r,
                              onClick: () => t(l),
                          })
                        : void 0,
            })
          : (0, n.jsx)(eY, {
                icon: _.AppsIcon,
                label: l.channels.join(", "),
                kind: b.intl.string(x.default.xI4N6Q),
                isNew: l.createsChannel,
            });
}
function eY(e) {
    let { icon: l, label: t, isNew: r = !1, invalid: a = !1, kind: i, detail: s, action: o } = e;
    return (0, n.jsxs)("li", {
        className: eV.nM,
        children: [
            (0, n.jsx)(l, { size: "refresh_sm", color: "currentColor", className: eV.aL, "aria-hidden": !0 }),
            (0, n.jsx)("div", {
                className: eV.xZ,
                children: (0, n.jsx)(u.E, {
                    variant: "body-md/medium",
                    color: a ? "text-feedback-critical" : "text-default",
                    lineClamp: 1,
                    children: t,
                }),
            }),
            null != i
                ? (0, n.jsx)("div", {
                      className: eV.Ji,
                      children: (0, n.jsx)(u.E, { variant: "body-xs/normal", color: "text-subtle", children: i }),
                  })
                : null,
            null != s && "" !== s
                ? (0, n.jsx)("div", {
                      className: eV.qn,
                      children: (0, n.jsx)(u.E, {
                          variant: "body-sm/normal",
                          color: "text-subtle",
                          lineClamp: 1,
                          children: s,
                      }),
                  })
                : null,
            r
                ? (0, n.jsx)("div", {
                      className: eV._V,
                      children: (0, n.jsx)(eW.E, { type: "new", variant: "primary" }),
                  })
                : null,
            null != o ? (0, n.jsx)("div", { className: eV.vX, children: o }) : null,
        ],
    });
}
var eZ = t(734057),
    eX = t(722701),
    eJ = t(811587),
    e0 = t(984782);
t(647193);
var e1 = t(29790);
let e2 = new Set();
function e3(e) {
    let l,
        t,
        a,
        o,
        u,
        d,
        c,
        m,
        h,
        { project: p, rows: f, onAddAppChannel: g, addAppChannelDisabled: v } = e,
        {
            viewRows: j,
            includes: y,
            addableAppChannelViews: C,
        } = ((l = p?.id),
        (t = (0, s.bG)([eX.A], () => (null != l ? eX.A.getPublishStatus(l) : null), [l])),
        (a = t?.views ?? null),
        (o = a?.mounts.appChannels),
        (u = (0, s.cf)(
            [eZ.A],
            () =>
                Object.fromEntries(
                    (o ?? []).map((e) => {
                        let { id: l } = e;
                        return [l, eZ.A.getChannel(l)?.name];
                    }),
                ),
            [o],
        )),
        (c =
            null !=
            (d = r.useMemo(() => {
                if (null == p || null == t || null == a) return null;
                let e = (0, e1.$0)(a, {
                    personal: "user" === p.install_scope,
                    live: (0, eJ.lE)(t.publishState),
                    channelName: (e) => u[e],
                    buildAppChannels: t.previewAppChannels,
                });
                return (0, e1.zw)(e, a.views, a.mounts.appChannels).map((e) => ({
                    ...e,
                    createsChannel: !1,
                    appChannels: e.appChannels.map((e) => ({ ...e, creates: !1 })),
                }));
            }, [p, t, a, u]))),
        (m = r.useMemo(() => {
            if (null == p) return [];
            let e = (0, e0.Dy)(p, t, null);
            return c ? (0, e0.Ig)(e) : e;
        }, [p, t, c])),
        (h = r.useMemo(() => {
            if (null == p || "user" === p.install_scope || null == d) return e2;
            let e = a?.newViewChannels ?? [],
                l = new Set(
                    e.map((e) => {
                        let { view: l } = e;
                        return l;
                    }),
                ),
                t = new Set(d.filter((e) => e.appChannels.length > 0).map((e) => e.view)),
                n = e.filter((e) => {
                    let { view: l } = e;
                    return !t.has(l);
                }).length;
            if (d.reduce((e, l) => e + l.appChannels.length, 0) + n >= 5) return e2;
            let r = d.filter((e) => !e.missing && 0 === e.channels.length && !l.has(e.view)).map((e) => e.view);
            return r.length > 0 ? new Set(r) : e2;
        }, [p, d, a])),
        { viewRows: d ?? [], includes: m, addableAppChannelViews: h }),
        w = j.length > 0 || y.length > 0;
    return w || null != f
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
                  null != f ? (0, n.jsx)("div", { className: i()(U.Ge, w && U.$p), children: f }) : null,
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
    e8 = {
        project: "project",
        permissions: "permissions",
        app: "app",
        secrets: "app",
        linked: "linked",
        database: "project",
    },
    e4 = [],
    e7 = new Set();
function e9(e) {
    let { message: l, announce: t } = e,
        [a] = r.useState(t);
    return (0, n.jsx)(u.E, {
        variant: "body-sm/normal",
        color: "text-feedback-critical",
        role: a ? "alert" : void 0,
        children: l,
    });
}
function le(e) {
    let { errors: l, failureKey: t } = e,
        a = l.map((e) => `${t}:${e}`),
        i = a.join("\n"),
        [s, o] = r.useState({ keyList: "", keys: e4, seen: e7 });
    return (s.keyList !== i && o({ keyList: i, keys: a, seen: new Set([...s.seen, ...s.keys]) }), 0 === l.length)
        ? null
        : (0, n.jsx)("div", {
              className: e5.jc,
              children: l.map((e, l) => (0, n.jsx)(e9, { message: e, announce: !s.seen.has(a[l]) }, a[l])),
          });
}
function ll(e, l) {
    if (null == l) return;
    let t = e.getBoundingClientRect(),
        n = l.getBoundingClientRect(),
        r = e.offsetWidth > 0 ? t.width / e.offsetWidth : 1,
        a = Number.parseFloat(getComputedStyle(e).scrollPaddingInlineStart),
        i = (Number.isNaN(a) ? 0 : a) * r;
    n.left < t.left + i
        ? (e.scrollLeft -= (t.left + i - n.left) / r)
        : n.right > t.right - i && (e.scrollLeft += (n.right - (t.right - i)) / r);
}
function lt(e) {
    let { selectedTab: l, children: t } = e,
        a = r.useRef(null);
    return (
        r.useEffect(() => {
            let e = a.current;
            null != e && ll(e, e.querySelector('[role="tab"][aria-selected="true"]'));
        }, [l]),
        (0, n.jsx)("div", { ref: a, className: e5.OW, onFocus: (e) => ll(e.currentTarget, e.target), children: t })
    );
}
function ln(e) {
    let {
            projectId: l,
            guildId: t,
            initialTab: a,
            scopeKeys: _,
            note: R,
            notifyAgent: F,
            isPreview: z,
            onSaved: B,
            onOpenChat: $,
            onOpenDatabaseHistory: D,
            onSubmittingChange: M,
            transitionState: L,
            onClose: O,
        } = e,
        K = (0, s.bG)([k.Ay], () => k.Ay.getProject(l), [l]),
        V = (0, s.bG)([g.Ay], () => "open" === g.Ay.getConnState(l), [l]),
        q = null != K && (0, k.PV)(K),
        Q = null != K && (0, k.jf)(K),
        Y = (0, X.A)(K ?? null),
        [eu, ed] = r.useState(!1),
        [ec, em] = r.useState(0);
    r.useEffect(() => {
        M?.(eu);
    }, [M, eu]);
    let eh = r.useCallback(async () => {
            eu || (await O());
        }, [O, eu]),
        ep = r.useRef(!1),
        ev = r.useCallback((e) => {
            ep.current
                ? (0, o.A)({
                      title: b.intl.string(b.t.pvRCSu),
                      subtitle: b.intl.string(b.t.DRi46S),
                      confirmText: b.intl.string(b.t["6GQDFu"]),
                      cancelText: b.intl.string(b.t.DmDzZB),
                      variant: "critical",
                      onConfirm: e,
                  })
                : e();
        }, []),
        ej = r.useCallback(
            (e) => {
                ev(() => {
                    var t;
                    ((t = e.name),
                        (0, g.ensureConnection)(l),
                        (0, g.dv)(l, b.intl.formatToPlainString(x.default.Qzbwab, { view: t })),
                        null != $ ? $() : (0, Z.A)(l),
                        O());
                });
            },
            [ev, O, $, l],
        ),
        eC = r.useCallback(() => {
            ev(() => {
                ((0, j.MP)(l, b.intl.string(x.default.Lzc5tO)), null != $ ? $() : (0, Z.A)(l), O());
            });
        }, [ev, O, $, l]),
        ew = r.useCallback(() => {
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
        eS = (function (e, l) {
            let {
                    readOnly: t = !1,
                    locked: a = !1,
                    onAddAppChannel: i,
                } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
                {
                    iconURL: o,
                    coverURL: d,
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
                    supportsVisibility: w,
                    saving: S,
                    saveError: A,
                    canSave: N,
                    handleIconChange: P,
                    handleIconRemove: E,
                    handleCoverChange: _,
                    handleScreenshotCoverChange: R,
                    handleCoverRemove: F,
                    handleNameChange: z,
                    handleDescriptionChange: B,
                    handleSharingModeChange: $,
                    handleLiveReloadChange: D,
                    submit: M,
                } = (0, eU.A)(e, l, "without_collaboration", { saveTimeoutMs: 15e3 }),
                L = S || t || a,
                O = (0, eD.AJ)(e),
                K = (function (e) {
                    let l = (0, eD.GB)(e),
                        [t, n] = r.useState(null),
                        [a, i] = r.useState(!1),
                        [s, o] = r.useState(!1);
                    null == t || null == l || l.pending || t !== l.enabled || (n(null), o(!1));
                    let u = null != l && null != t && t !== l.enabled,
                        d = s || l?.error != null,
                        [c, m] = r.useState(0),
                        h = l?.error != null,
                        [p, f] = r.useState(h);
                    p !== h && (f(h), !h || a || s || m((e) => e + 1));
                    let [g, v] = r.useState(null),
                        j = r.useCallback((e) => {
                            (n(e), o(!1));
                        }, []),
                        x = r.useCallback(async () => {
                            if (!u || null == t) return !0;
                            (i(!0), o(!1));
                            let l = await (0, e$.C$)(e, t);
                            return (i(!1), l ? n(null) : (o(!0), m((e) => e + 1)), l);
                        }, [t, u, e]);
                    return {
                        checked: null == l ? null : u ? t : l.enabled,
                        busy: l?.pending === !0,
                        failed: d,
                        saveFailed: s,
                        failureKey: d ? c : null,
                        shownFailureKey: g,
                        markFailureShown: v,
                        hasEdit: u,
                        saving: a,
                        setChecked: j,
                        submit: x,
                    };
                })(e),
                V = (0, s.bG)([k.Ay], () => k.Ay.getProject(e), [e]),
                q = (0, s.bG)([k.Ay], () => k.Ay.getIntegrationStatus(e)?.has_activity === !0, [e]),
                Q = r.useCallback(() => (0, ey.A)(e), [e]),
                H = w && !O,
                Y = H || null != K.checked,
                Z = j.find((e) => e.value === v),
                X = (0, n.jsx)(T.F, {
                    forceLevel: 2,
                    children: (0, n.jsxs)("div", {
                        className: U.Mf,
                        children: [
                            t
                                ? (0, n.jsx)(u.E, {
                                      variant: "body-sm/normal",
                                      color: "text-muted",
                                      children: b.intl.string(x.default.s7VnVF),
                                  })
                                : null,
                            O ? (0, n.jsx)(eG.A, { projectId: e }) : null,
                            (0, n.jsx)(I.B, {
                                gap: 16,
                                children: (0, n.jsx)(eB, {
                                    iconURL: o,
                                    onIconChange: P,
                                    onIconRemove: E,
                                    coverURL: d,
                                    coverFromScreenshot: c,
                                    onCoverChange: _,
                                    onScreenshotCover: q ? R : void 0,
                                    onCaptureCover: q ? Q : void 0,
                                    onCoverRemove: F,
                                    name: p,
                                    nameError: f,
                                    onNameChange: z,
                                    description: m,
                                    onDescriptionChange: B,
                                    disabled: L,
                                }),
                            }),
                            (0, n.jsx)(e3, { project: V, onAddAppChannel: t ? void 0 : i, addAppChannelDisabled: L }),
                            Y
                                ? (0, n.jsxs)(W, {
                                      label: b.intl.string(x.default.Rdc7MC),
                                      children: [
                                          H
                                              ? (0, n.jsx)(eO.A, {
                                                    options: j,
                                                    value: v,
                                                    loading: y,
                                                    disabled: L || !C,
                                                    helperText: Z?.description,
                                                    onChange: $,
                                                })
                                              : null,
                                          (0, n.jsx)(eL, { edit: K, disabled: t || a }),
                                      ],
                                  })
                                : null,
                            h.available
                                ? (0, n.jsx)(W, {
                                      label: b.intl.string(x.default["+HIVFh"]),
                                      children: (0, n.jsx)(G.d, {
                                          label: b.intl.string(x.default.JhM1yt),
                                          description: b.intl.string(x.default["1nbSIA"]),
                                          checked: h.checked,
                                          disabled: L,
                                          onChange: D,
                                      }),
                                  })
                                : null,
                        ],
                    }),
                }),
                J = K.saveFailed ? b.intl.string(x.default["9JPr8h"]) : null,
                ee = r.useMemo(() => [...new Set([A, J].filter((e) => null != e))], [J, A]),
                el = K.submit,
                et = r.useCallback(async () => {
                    let [e, l] = await Promise.all([M(), el()]);
                    return e ?? (l ? null : "project");
                }, [M, el]);
            return {
                fields: X,
                canSave: N || (!t && K.hasEdit),
                saving: S || K.saving,
                nameChanged: g,
                saveErrors: ee,
                submit: et,
            };
        })(l, K?.guild_id ?? t ?? void 0, { readOnly: !q, locked: eu, onAddAppChannel: ej }),
        ek = (function (e, l) {
            let [t, n] = r.useState(e),
                [a, i] = r.useState(N),
                [o, u] = r.useState(P),
                [d, c] = r.useState(E),
                [m, h] = r.useState(!1),
                [p, f] = r.useState(!1);
            t !== e && (n(e), i(N), u(P), c(E), h(!1), f(!1));
            let g = (0, s.bG)([k.Ay], () => k.Ay.getProject(e)?.guild_id ?? null, [e]);
            r.useEffect(() => {
                l && null != g && "unattempted" === k.Ay.getGuildProjectsFetchState(g) && (0, S.EY)(g);
            }, [l, g]);
            let v = r.useRef(e);
            r.useEffect(() => {
                v.current = e;
            }, [e]);
            let j = (0, s.yK)(
                [k.Ay],
                () =>
                    [
                        ...new Set(
                            [
                                ...k.Ay.getOwnedProjects(),
                                ...k.Ay.getSharedWithMeProjects(),
                                ...k.Ay.getRailProjects(),
                            ].map((e) => e.id),
                        ),
                    ]
                        .filter((l) => l !== e)
                        .sort(),
                [e],
            );
            (r.useEffect(() => {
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
                r.useEffect(() => {
                    if (!l || 0 === j.length) return;
                    let t = !0;
                    return (
                        !(async function () {
                            try {
                                let l = await (0, A.n9)(e, j);
                                t && u(l.targets);
                            } catch {}
                        })(),
                        () => {
                            t = !1;
                        }
                    );
                }, [e, l, j]));
            let y = (0, s.bG)([k.Ay], () => k.Ay.getProject(e), [e]),
                C = (0, s.cf)(
                    [k.Ay],
                    () =>
                        Object.fromEntries(
                            [...a, ...o].map((e) => {
                                let { project_id: l } = e;
                                return [l, k.Ay.getProject(l)];
                            }),
                        ),
                    [a, o],
                ),
                w = r.useMemo(
                    () =>
                        Object.fromEntries(
                            [...a, ...o].map((e) => {
                                let { project_id: l } = e;
                                return [
                                    l,
                                    C[l]?.name ?? b.intl.formatToPlainString(x.default.HHCa93, { projectId: l }),
                                ];
                            }),
                        ),
                    [a, C, o],
                ),
                T = r.useCallback(
                    async (l, t) => {
                        (h(!1), f(!1));
                        try {
                            await (0, A.Ol)(e, l, { build: t });
                        } catch {
                            return (v.current === e && h(!0), !1);
                        }
                        return (
                            v.current !== e ||
                            (f(!0), i((e) => e.map((e) => (e.project_id === l ? { ...e, build: t } : e))), !0)
                        );
                    },
                    [e],
                ),
                I = r.useCallback(
                    async (l) => {
                        (h(!1), f(!1));
                        try {
                            await (0, A.pc)(e, l);
                        } catch {
                            return (v.current === e && h(!0), !1);
                        }
                        return v.current !== e || (f(!0), i((e) => e.filter((e) => e.project_id !== l)), !0);
                    },
                    [e],
                ),
                _ = r.useCallback(
                    async (l, t) => {
                        (h(!1), f(!1));
                        try {
                            await (0, A.Ol)(l, e, { build: t });
                        } catch {
                            return (v.current === e && h(!0), !1);
                        }
                        return (
                            v.current !== e ||
                            (f(!0), u((e) => e.map((e) => (e.project_id === l ? { ...e, build: t } : e))), !0)
                        );
                    },
                    [e],
                ),
                R = r.useCallback(
                    async (l) => {
                        (h(!1), f(!1));
                        try {
                            await (0, A.pc)(l, e);
                        } catch {
                            return (v.current === e && h(!0), !1);
                        }
                        return v.current !== e || (f(!0), u((e) => e.filter((e) => e.project_id !== l)), !0);
                    },
                    [e],
                );
            return {
                name: y?.name ?? b.intl.formatToPlainString(x.default.HHCa93, { projectId: e }),
                project: y ?? null,
                live: d.live,
                hasPreview: d.hasPreview,
                callers: a,
                targets: o,
                projects: C,
                names: w,
                failed: m,
                saved: p,
                setBuild: T,
                remove: I,
                setTargetBuild: _,
                removeTarget: R,
            };
        })(l, Q),
        eA = (function (e, l) {
            let [t, n] = r.useState({}),
                [a, i] = r.useState({}),
                [s, o] = r.useState(C),
                [u, d] = r.useState(C),
                [c, m] = r.useState(!1),
                [h, p] = r.useState({}),
                { callers: f, targets: g, setBuild: v, remove: j, setTargetBuild: x, removeTarget: b } = e,
                S = f.flatMap((e) => {
                    let { project_id: l, build: n } = e,
                        r = t[l];
                    return s.has(l) || null == r || r === n ? [] : [{ key: `c:${l}`, id: l, side: "caller", edit: r }];
                }),
                k = f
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
                        n = a[l];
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
                P = [...S, ...k, ...A, ...N],
                E = l && P.length > 0,
                T = Object.fromEntries(
                    P.map((e) => {
                        let { key: l, edit: t } = e;
                        return [l, t];
                    }),
                ),
                I = Object.entries(h).some((e) => {
                    let [l, t] = e;
                    return T[l] === t;
                }),
                _ = r.useMemo(
                    () => ({
                        ...e,
                        failed: I,
                        callers: f.map((e) => {
                            let l = t[e.project_id];
                            return null == l ? e : { ...e, build: l };
                        }),
                        targets: g.map((e) => {
                            let l = a[e.project_id];
                            return null == l ? e : { ...e, build: l };
                        }),
                        setBuild: (e, l) => {
                            let t = f.find((l) => l.project_id === e)?.build;
                            return (
                                n((n) => {
                                    let { [e]: r, ...a } = n;
                                    return l === t ? a : { ...a, [e]: l };
                                }),
                                p((l) => w(l, `c:${e}`)),
                                Promise.resolve(!0)
                            );
                        },
                        remove: (e) => (o((l) => new Set(l).add(e)), p((l) => w(l, `c:${e}`)), Promise.resolve(!0)),
                        ...(null != x
                            ? {
                                  setTargetBuild: (e, l) => {
                                      let t = g.find((l) => l.project_id === e)?.build;
                                      return (
                                          i((n) => {
                                              let { [e]: r, ...a } = n;
                                              return l === t ? a : { ...a, [e]: l };
                                          }),
                                          p((l) => w(l, `t:${e}`)),
                                          Promise.resolve(!0)
                                      );
                                  },
                              }
                            : {}),
                        ...(null != b
                            ? {
                                  removeTarget: (e) => (
                                      d((l) => new Set(l).add(e)),
                                      p((l) => w(l, `t:${e}`)),
                                      Promise.resolve(!0)
                                  ),
                              }
                            : {}),
                    }),
                    [t, f, I, e, b, x, a, g],
                ),
                R = r.useCallback((e) => {
                    (o((l) => {
                        let t = new Set(l);
                        return (t.delete(e), t);
                    }),
                        p((l) => w(l, `c:${e}`)));
                }, []);
            return {
                view: _,
                removals: s,
                undoRemove: R,
                targetRemovals: u,
                undoRemoveTarget: r.useCallback((e) => {
                    (d((l) => {
                        let t = new Set(l);
                        return (t.delete(e), t);
                    }),
                        p((l) => w(l, `t:${e}`)));
                }, []),
                hasEdits: E,
                saving: c,
                submit: async function () {
                    if (!E) return !0;
                    function e(e) {
                        let { key: l, id: t, side: r, edit: a } = e;
                        ("caller" === r
                            ? "remove" === a
                                ? o((e) => new Set([...e].filter((e) => e !== t)))
                                : n((e) => (e[t] === a ? w(e, t) : e))
                            : "remove" === a
                              ? d((e) => new Set([...e].filter((e) => e !== t)))
                              : i((e) => (e[t] === a ? w(e, t) : e)),
                            p((e) => (e[l] === a ? w(e, l) : e)));
                    }
                    (m(!0), p({}));
                    try {
                        let l = await Promise.all(
                            P.map(async function (l) {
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
        })(ek, Q),
        eN = (function (e) {
            let {
                    guildId: l,
                    requested: t,
                    approved: n,
                    unread: a,
                } = (0, s.cf)(
                    [k.Ay],
                    () => {
                        let l = k.Ay.getProject(e),
                            t = k.Ay.getIntegrationStatus(e);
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
                    canChange: o,
                    heldFlags: u,
                    everyoneFlags: d,
                } = (0, s.cf)(
                    [k.Ay, en.A, et.A, er.A],
                    () => {
                        let t = null == l ? null : en.A.getGuild(l),
                            n = k.Ay.getProject(e);
                        return {
                            serverName: t?.name ?? "",
                            canChange: null != t && null != n && er.A.can(es.xBc.MANAGE_GUILD, t) && (0, ea.k5)(n, t),
                            heldFlags: null == t ? null : er.A.getGuildPermissions(t),
                            everyoneFlags: null == t ? null : (et.A.getRole(t.id, (0, el.af)(t))?.permissions ?? null),
                        };
                    },
                    [l, e],
                );
            r.useEffect(() => {
                a &&
                    (async function () {
                        try {
                            await (0, S.U1)(e);
                        } catch {}
                    })();
            }, [e, a]);
            let c = r.useMemo(() => {
                    if (null == t || null == n) return null;
                    let e = ee.iu(t),
                        l = ee.iu(n),
                        r = ee.kg(e, l).toString();
                    return (0, ei.V6)(r).map((t) => {
                        let { permission: n, name: r } = t,
                            a = ee.iu(n);
                        return {
                            permission: n,
                            name: r,
                            allowed: ee.zy(l, a),
                            requested: ee.zy(e, a),
                            held: null != u && ee.zy(u, a),
                            everyoneHas: null != d && (ee.zy(d, a) || ee.zy(d, es.xBc.ADMINISTRATOR)),
                        };
                    });
                }, [t, n, u, d]),
                [m, h] = r.useState(null),
                [p, f] = r.useState(!1),
                g = r.useCallback(
                    async (l, t) => {
                        (h(l), f(!1));
                        try {
                            await (0, S.tp)(e, t ? { allow: l } : { deny: l });
                        } catch {
                            f(!0);
                        } finally {
                            h(null);
                        }
                    },
                    [e],
                );
            return (0, s.bG)([k.Ay], () => null != k.Ay.getProject(e), [e]) && null != l && null != c
                ? { settings: c, serverName: i, canChange: o, changing: m, failed: p, setAllowed: g }
                : null;
        })(l),
        eP = (function (e, l) {
            let t = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
                [n, a] = r.useState({}),
                [i, s] = r.useState(!1),
                [o, u] = r.useState(!1),
                d = r.useRef(0),
                c = r.useMemo(
                    () =>
                        null != l && l.canChange
                            ? l.settings.flatMap((e) => {
                                  let { permission: l, allowed: t, held: r } = e,
                                      a = n[l];
                                  return r && null != a && a !== t ? [{ permission: l, allowed: a }] : [];
                              })
                            : [],
                    [n, l],
                ),
                m = l?.settings,
                h = r.useCallback(
                    (e, l) => {
                        let t = m?.find((l) => l.permission === e)?.allowed;
                        (a((n) => {
                            let { [e]: r, ...a } = n;
                            return l === t ? a : { ...a, [e]: l };
                        }),
                            u(!1));
                    },
                    [m],
                ),
                p = r.useMemo(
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
                                  failed: o || l.failed,
                                  setAllowed: h,
                              },
                    [c, n, o, t, l, i, h],
                ),
                f = r.useCallback(async () => {
                    if (0 === c.length) return !0;
                    let l = (e) =>
                        c
                            .filter((l) => l.allowed === e)
                            .reduce((e, l) => ee.WQ(e, ee.iu(l.permission)), ee.BY)
                            .toString();
                    (s(!0), u(!1));
                    let t = ++d.current,
                        r = (0, S.tp)(e, { allow: l(!0), deny: l(!1) });
                    try {
                        if (!(await (0, y.W)(r)).answered)
                            return (
                                (0, y.a)(r, () => {
                                    d.current === t && (a((e) => (e === n ? {} : e)), u(!1));
                                }),
                                u(!0),
                                !1
                            );
                        return (a({}), !0);
                    } catch {
                        return (u(!0), !1);
                    } finally {
                        s(!1);
                    }
                }, [c, n, e]);
            return { view: p, hasEdits: c.length > 0, saving: i, submit: f };
        })(l, eN, eu),
        eE = eP.view,
        [eT, eI] = r.useState(null);
    return (0, n.jsx)(eg.A, {
        projectId: l,
        scopeKeys: _,
        note: R,
        notifyAgent: F,
        isPreview: z,
        onSaved: B,
        locked: eu,
        saveTimeoutMs: 15e3,
        children: (e) => {
            let t,
                r = [];
            (null != K && r.push("project"),
                null != eE && eE.settings.length > 0 && r.push("permissions"),
                e.loaded && e.valueCount > 0 && r.push("app"),
                e.secretCount > 0 && r.push("secrets"),
                (Q || ek.callers.length > 0 || ek.targets.length > 0) && r.push("linked"),
                Q && r.push("database"));
            let s = [eT, a].find((e) => null != e && r.includes(e)) ?? r[0],
                o = e.isScoped,
                g = eu || (q && eS.saving) || e.saving || eP.saving || eA.saving,
                v = {
                    appCanSave: e.canSave,
                    projectCanSave: !o && q && eS.canSave,
                    permissionsCanSave: !o && eP.hasEdits,
                    linkedCanSave: !o && eA.hasEdits,
                },
                j = (function (e) {
                    let {
                        appCanSave: l,
                        appInvalid: t,
                        projectCanSave: n,
                        permissionsCanSave: r = !1,
                        linkedCanSave: a = !1,
                    } = e;
                    return !t && (l || n || r || a);
                })({ ...v, appInvalid: e.invalid });
            ep.current = Object.values(v).some(Boolean);
            let y = {
                    project: !o && q ? eS.saveErrors : e4,
                    permissions: o || eE?.failed !== !0 ? e4 : [b.intl.string(x.default["e/Ront"])],
                    app: null != e.saveError ? [e.saveError] : e4,
                    linked: !o && eA.view.failed ? [b.intl.string(x.default.dIEOrl)] : e4,
                },
                C = o ? "app" : null != s ? e8[s] : null;
            function w(t) {
                switch (t) {
                    case "project":
                        return eS.fields;
                    case "permissions":
                        return null != eE ? (0, n.jsx)(eo, { permissions: eE }) : null;
                    case "app":
                        return e.fields;
                    case "secrets":
                        return e.secretFields;
                    case "linked":
                        return (0, n.jsx)(H, {
                            linkedApps: eA.view,
                            removals: eA.removals,
                            onUndoRemove: eA.undoRemove,
                            targetRemovals: eA.targetRemovals,
                            onUndoRemoveTarget: eA.undoRemoveTarget,
                            disabled: g,
                            onConnectApp: Q ? eC : void 0,
                            onOpenSettings: (e) =>
                                ev(() => {
                                    (O(), (0, eb.A)(e, { initialTab: "linked" }));
                                }),
                        });
                    case "database":
                        return (0, n.jsx)(ef, {
                            projectId: l,
                            hasPreview: ek.hasPreview,
                            isLive: Y || ek.live,
                            hasConnectedApps: ek.callers.length > 0 || ek.targets.length > 0,
                            disabled: g,
                            onManageBackups: ew,
                            onOpenConnectedApps: () => eI("linked"),
                        });
                }
            }
            let S = o ? (0, J.OF)(K?.name) : b.intl.string(x.default.I2XSKe);
            return (
                (t = o
                    ? e.fields
                    : null == s
                      ? V
                          ? (0, n.jsx)(u.E, {
                                variant: "body-sm/normal",
                                color: "text-muted",
                                children: b.intl.string(x.default.lJJayk),
                            })
                          : (0, n.jsx)("div", { className: e5.Lq, children: (0, n.jsx)(d.y, {}) })
                      : r.length < 2
                        ? w(s)
                        : (0, n.jsx)(c.V.Panel, {
                              id: s,
                              className: e5.SZ,
                              "aria-label": b.intl.string(e6[s]),
                              children: w(s),
                          })),
                (0, n.jsx)("form", {
                    onSubmit: async function (l) {
                        let t;
                        if ((l.preventDefault(), !j || g)) {
                            e.invalid && r.includes("app") && eI("app");
                            return;
                        }
                        (ed(!0), em((e) => e + 1));
                        try {
                            t = await (async function (e) {
                                let {
                                    appInvalid: l,
                                    submitApp: t,
                                    submitProject: n,
                                    submitPermissions: r = null,
                                    submitLinked: a = null,
                                } = e;
                                if (l) return { saved: !1, failedTab: "app" };
                                let [i, s, o, u] = await Promise.all([n?.() ?? null, r?.() ?? !0, t(), a?.() ?? !0]);
                                return null != i
                                    ? { saved: !1, failedTab: i }
                                    : s
                                      ? o
                                          ? u
                                              ? { saved: !0 }
                                              : { saved: !1, failedTab: "linked" }
                                          : { saved: !1, failedTab: "app" }
                                      : { saved: !1, failedTab: "permissions" };
                            })({
                                appInvalid: e.invalid,
                                submitApp: e.submit,
                                submitProject: o || !q ? null : eS.submit,
                                submitPermissions: o ? null : eP.submit,
                                submitLinked: o ? null : eA.submit,
                            });
                        } catch (e) {
                            throw (ed(!1), e);
                        }
                        if (t.saved) return void (await O());
                        ed(!1);
                        let n = t.failedTab;
                        "app" === n
                            ? "secrets" !== s && eI(r.includes("app") ? "app" : "secrets")
                            : eI("permissions" === n || "linked" === n ? n : "project");
                    },
                    noValidate: o,
                    children: (0, n.jsx)(m.d, {
                        transitionState: L,
                        onClose: eh,
                        "aria-label": S,
                        size: "lg",
                        children: (0, n.jsx)("div", {
                            className: i()(e5.Zp, { [e5.Kb]: !o }),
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
                                                        children: S,
                                                    }),
                                                    null != e.progress
                                                        ? (0, n.jsx)(u.E, {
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
                                    !o && null != s && r.length >= 2
                                        ? (0, n.jsx)(lt, {
                                              selectedTab: s,
                                              children: (0, n.jsx)(c.V, {
                                                  className: e5.$H,
                                                  selectedItem: s,
                                                  type: "top",
                                                  onItemSelect: eI,
                                                  "aria-label": b.intl.string(x.default["2dtUiI"]),
                                                  children: r.map((e) =>
                                                      (0, n.jsx)(
                                                          c.V.Item,
                                                          { id: e, children: b.intl.string(e6[e]) },
                                                          e,
                                                      ),
                                                  ),
                                              }),
                                          })
                                        : null,
                                    (0, n.jsx)(ex, { className: e5.rf, children: t }, o ? "scoped" : s),
                                    (0, n.jsxs)("footer", {
                                        className: e5.qr,
                                        children: [
                                            (0, n.jsx)(le, { errors: null != C ? y[C] : e4, failureKey: `${ec}:${C}` }),
                                            o
                                                ? (0, n.jsx)(u.E, {
                                                      variant: "body-sm/normal",
                                                      color: e.statusIsError ? "text-feedback-critical" : "text-muted",
                                                      role: "status",
                                                      lineClamp: 2,
                                                      children: e.status,
                                                  })
                                                : null,
                                            (0, n.jsxs)("div", {
                                                className: o ? e5.o1 : e5.Xu,
                                                children: [
                                                    (0, n.jsx)(f.$, {
                                                        text: b.intl.string(o ? b.t["ETE/oC"] : b.t.cpT0Cq),
                                                        variant: "secondary",
                                                        onClick: O,
                                                        disabled: g,
                                                        fullWidth: !o,
                                                    }),
                                                    (0, n.jsx)(f.$, {
                                                        text: b.intl.string(o ? x.default.A7dQd9 : b.t["R3BPH+"]),
                                                        variant: "primary",
                                                        type: "submit",
                                                        loading: g,
                                                        disabled: !j,
                                                        fullWidth: !o,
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
