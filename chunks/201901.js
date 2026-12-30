(t.d(l, { default: () => li }), t(321073));
var n = t(477900),
    a = t(582128),
    i = t(503698),
    r = t.n(i),
    s = t(855986),
    u = t(314116),
    o = t(834730),
    d = t(289873),
    c = t(761508),
    m = t(234103),
    h = t(534514),
    p = t(20742),
    v = t(43990),
    f = t(596556),
    g = t(380682),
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
    P = [],
    E = { live: !1, hasPreview: !0 };
var I = t(707554),
    T = t(331322),
    _ = t(323384),
    R = t(646514),
    F = t(954040),
    z = t(165862),
    M = t(477782),
    B = t(866665),
    L = t(408278),
    G = t(365199),
    D = t(404778),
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
    q = t(985965),
    V = t(843313);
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
            disabled: d,
        } = e,
        {
            callers: c,
            targets: m,
            projects: h,
            names: p,
            saved: f,
            setBuild: g,
            remove: j,
            setTargetBuild: y,
            removeTarget: C,
        } = l;
    return 0 === c.length && 0 === m.length
        ? (0, n.jsxs)("div", {
              className: V.nN,
              children: [
                  (0, n.jsx)(o.E, {
                      variant: "body-sm/normal",
                      color: "text-subtle",
                      children: b.intl.string(x.default.HLPZMu),
                  }),
                  (0, n.jsxs)("ul", {
                      className: V.Ge,
                      children: [
                          (0, n.jsxs)("li", {
                              className: V.KG,
                              children: [
                                  (0, n.jsx)(o.E, {
                                      variant: "body-md/semibold",
                                      color: "text-strong",
                                      children: b.intl.string(x.default.fRTWn2),
                                  }),
                                  (0, n.jsx)(o.E, {
                                      variant: "body-sm/normal",
                                      color: "text-subtle",
                                      children: b.intl.string(x.default.p7G7PQ),
                                  }),
                              ],
                          }),
                          (0, n.jsxs)("li", {
                              className: V.KG,
                              children: [
                                  (0, n.jsx)(o.E, {
                                      variant: "body-md/semibold",
                                      color: "text-strong",
                                      children: b.intl.string(x.default["5/XYee"]),
                                  }),
                                  (0, n.jsx)(o.E, {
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
                            children: (0, n.jsx)(v.$, {
                                size: "sm",
                                variant: "primary",
                                text: b.intl.string(x.default["6ZzPbr"]),
                                disabled: d,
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
                          className: V.Mf,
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
                                                        disabled: d,
                                                        onBuildChange: (l) => g(e.project_id, l),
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
                                                        disabled: d,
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
                                        children: (0, n.jsx)(v.$, {
                                            size: "sm",
                                            variant: "secondary",
                                            text: b.intl.string(x.default.v3ACTL),
                                            disabled: d,
                                            onClick: a,
                                        }),
                                    })
                                  : null,
                          ],
                      }),
                      (0, n.jsx)("div", {
                          role: "status",
                          className: V.h5,
                          children: f
                              ? (0, n.jsx)(o.E, {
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
            editable: d,
            removing: c,
            disabled: m,
            onBuildChange: h,
            onRemove: p,
            onUndoRemove: f,
            onOpenTargetSettings: g,
        } = e,
        j = a.useRef(null),
        y = b.intl.formatToPlainString(x.default.bzMlmh, { name: t }),
        C = d ? (0, K.Sj)(r, s) : null,
        S = d ? null : (0, K.ft)(r, s),
        k = (0, K.xP)(u);
    return (0, n.jsxs)("div", {
        className: V.nf,
        children: [
            (0, n.jsxs)("div", {
                className: V.nM,
                children: [
                    (0, n.jsxs)("div", {
                        className: V.yA,
                        children: [
                            null != i
                                ? (0, n.jsx)(O.A, { project: i, size: "header" })
                                : (0, n.jsx)("div", {
                                      className: V.Pz,
                                      children: (0, n.jsx)(_.AppsIcon, {
                                          size: "xxs",
                                          color: R.A.colors.INTERACTIVE_ICON_DEFAULT,
                                      }),
                                  }),
                            (0, n.jsx)(o.E, {
                                variant: "body-md/semibold",
                                color: "text-strong",
                                lineClamp: 1,
                                children: t,
                            }),
                        ],
                    }),
                    d
                        ? c
                            ? (0, n.jsx)(v.$, {
                                  size: "sm",
                                  variant: "secondary",
                                  text: b.intl.string(b.t.KyUKhT),
                                  disabled: m,
                                  onClick: f,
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
                                          children: (0, n.jsxs)(M.rX, {
                                              children: [
                                                  null != g
                                                      ? (0, n.jsx)(M.Dr, {
                                                            id: "open-target",
                                                            label: b.intl.formatToPlainString(x.default.DfBXSF, {
                                                                target: r.target,
                                                            }),
                                                            action: g,
                                                        })
                                                      : null,
                                                  (0, n.jsx)(M.Dr, {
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
                                          className: V.hZ,
                                          children: (0, n.jsx)(B.m, {
                                              text: y,
                                              children: (0, n.jsx)(L.K, {
                                                  icon: G.MoreHorizontalIcon,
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
                        : null != g
                          ? (0, n.jsx)(v.$, {
                                size: "sm",
                                variant: "secondary",
                                text: b.intl.formatToPlainString(x.default.DfBXSF, { target: r.target }),
                                disabled: m,
                                onClick: g,
                            })
                          : null,
                ],
            }),
            null != k ? (0, n.jsx)("div", { className: V.T4, children: (0, n.jsx)(q.A, { purpose: k }) }) : null,
            c
                ? (0, n.jsx)(o.E, {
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
                                          (0, n.jsx)(D.c, {}),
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
                                ? (0, n.jsx)(o.E, { variant: "body-sm/normal", color: "text-muted", children: C.note })
                                : null,
                            C.legacyLiveUsesPreview
                                ? (0, n.jsx)("div", {
                                      children: (0, n.jsx)(v.$, {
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
                    ? (0, n.jsx)(o.E, { variant: "body-sm/normal", color: "text-subtle", children: S })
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
                            l > 0 ? (0, n.jsx)(D.c, {}) : null,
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
var eo = t(128761),
    ed = t(503922);
let ec = { preview: null, live: null };
async function em(e, l) {
    try {
        return (function (e) {
            let l = -1 / 0,
                t = null;
            for (let n of e) {
                if (n.expired) continue;
                let e = (0, eo.YD)(n.createdAt);
                null != e && e > l && ((l = e), (t = n.createdAt));
            }
            if (null == t) return null;
            let n = (0, eo.lG)(t);
            return null == n.relative ? null : { relative: n.relative, absolute: n.absolute };
        })(await (0, ed.DM)(e, l));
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
                    (0, n.jsx)(o.E, { variant: "body-md/semibold", color: "text-strong", children: l }),
                    null != a
                        ? (0, n.jsx)(o.E, {
                              variant: "body-xs/normal",
                              color: "text-muted",
                              title: a.absolute ?? void 0,
                              children: b.intl.formatToPlainString(x.default.YQtn5L, { time: a.relative }),
                          })
                        : null,
                ],
            }),
            (0, n.jsx)(o.E, { variant: "body-sm/normal", color: "text-subtle", children: t }),
        ],
    });
}
function ev(e) {
    let {
            projectId: l,
            hasPreview: t,
            isLive: i,
            hasConnectedApps: r,
            disabled: s,
            onManageBackups: u,
            onOpenConnectedApps: d,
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
            (0, n.jsx)(o.E, {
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
                ? (0, n.jsx)(o.E, {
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
                        ? (0, n.jsx)(v.$, {
                              size: "sm",
                              variant: "secondary",
                              text: b.intl.string(x.default.DwC4Rm),
                              disabled: s,
                              onClick: u,
                          })
                        : null,
                    r && null != d
                        ? (0, n.jsx)(v.$, {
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
var ef = t(811359),
    eg = t(516521),
    ej = t(132581);
function ex(e) {
    let { children: l, className: t } = e,
        i = a.useRef(null),
        s = a.useRef(null),
        [u, o] = a.useState(!1);
    return (
        a.useEffect(() => {
            let e = i.current?.getScrollerNode(),
                l = s.current;
            if (null == e || null == l) return;
            let t = new IntersectionObserver(
                (e) => {
                    let [l] = e;
                    return o(l?.isIntersecting === !1);
                },
                { root: e },
            );
            return (t.observe(l), () => t.disconnect());
        }, []),
        (0, n.jsxs)(n.Fragment, {
            children: [
                (0, n.jsxs)(eg.Ch, {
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
    eP = t(95635),
    eE = t(95477),
    eI = t(103557),
    eT = t(946274);
t(951178);
var e_ = t(535466),
    eR = t(154600);
function eF(e) {
    let { iconURL: l, disabled: t, onChange: i, onRemove: s, onError: u } = e,
        o = a.useRef(null),
        d = null == l,
        c = a.useCallback(() => {
            (u(null), s?.());
        }, [u, s]);
    return (0, n.jsxs)("div", {
        className: eR.iA,
        children: [
            (0, n.jsx)(eC.vN, {
                children: (0, n.jsx)("button", {
                    type: "button",
                    className: r()(eR.Vs, { [eR.A6]: d }),
                    "aria-label": b.intl.string(d ? b.t["MsUY/S"] : x.default.iwCCor),
                    disabled: t,
                    onClick: () => o.current?.activateUploadDialogue(),
                    children: d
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
            d || t || null == s
                ? null
                : (0, n.jsx)("div", {
                      className: eR.mI,
                      children: (0, n.jsx)(B.m, {
                          text: b.intl.string(x.default.gqtFOS),
                          children: (0, n.jsx)(L.K, {
                              icon: ew.TrashIcon,
                              variant: "critical-primary",
                              size: "sm",
                              "aria-label": b.intl.string(x.default.gqtFOS),
                              onClick: c,
                          }),
                      }),
                  }),
            (0, n.jsx)(eT.Ay, {
                ref: o,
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
function ez(e) {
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
        f = a.useId(),
        g = a.useRef(null),
        [j, y] = a.useState(null),
        [C, S] = a.useState(!1),
        k = null == r,
        w = a.useCallback(() => {
            g.current?.activateUploadDialogue();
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
        "aria-labelledby": f,
        className: eR.nL,
        children: [
            (0, n.jsx)(o.E, {
                id: f,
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
                                          (0, n.jsx)(o.E, {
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
                                      (0, n.jsx)(v.$, {
                                          variant: "secondary",
                                          size: "sm",
                                          icon: eS.ImagePlusIcon,
                                          text: b.intl.string(x.default.HX14dX),
                                          disabled: C,
                                          onClick: w,
                                      }),
                                      (0, n.jsx)(v.$, {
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
                                                (0, n.jsx)(B.m, {
                                                    text: b.intl.string(x.default.hWGi2y),
                                                    children: (0, n.jsx)(L.K, {
                                                        icon: eP.UploadIcon,
                                                        variant: "overlay-secondary",
                                                        size: "md",
                                                        "aria-label": b.intl.string(x.default.hWGi2y),
                                                        disabled: C,
                                                        onClick: w,
                                                    }),
                                                }),
                                                null != h && null != m
                                                    ? (0, n.jsx)(B.m, {
                                                          text: b.intl.string(x.default.oNaz83),
                                                          children: (0, n.jsx)(L.K, {
                                                              icon: eN.ImageIcon,
                                                              variant: "overlay-secondary",
                                                              size: "md",
                                                              "aria-label": b.intl.string(x.default.oNaz83),
                                                              loading: C,
                                                              onClick: N,
                                                          }),
                                                      })
                                                    : null,
                                                (0, n.jsx)(B.m, {
                                                    text: b.intl.string(x.default.GY3j4h),
                                                    children: (0, n.jsx)(L.K, {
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
                                            children: (0, n.jsx)(d.y, { type: d.t.SPINNING_CIRCLE_SIMPLE }),
                                        })
                                      : null,
                              ],
                          }),
                    (0, n.jsxs)("div", {
                        className: eR._e,
                        children: [
                            (0, n.jsx)(eF, { iconURL: l, disabled: u, onChange: t, onRemove: i, onError: y }),
                            (0, n.jsx)(o.E, {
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
                ? (0, n.jsx)(o.E, {
                      variant: "body-xs/normal",
                      color: "text-subtle",
                      children: b.intl.string(x.default.eQFG7M),
                  })
                : null,
            null != j
                ? (0, n.jsx)(o.E, {
                      variant: "body-xs/normal",
                      color: "text-feedback-critical",
                      role: "alert",
                      children: j,
                  })
                : null,
            (0, n.jsx)(eT.Ay, {
                ref: g,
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
function eM(e) {
    let {
        iconURL: l,
        onIconChange: t,
        onIconRemove: a,
        coverURL: i,
        coverFromScreenshot: r = !1,
        onCoverChange: s,
        onScreenshotCover: u,
        onCaptureCover: o,
        onCoverRemove: d,
        name: c,
        nameError: m,
        onNameChange: h,
        description: p,
        onDescriptionChange: v,
        disabled: f = !1,
    } = e;
    return (0, n.jsxs)("div", {
        className: eR.D_,
        children: [
            (0, n.jsx)(ez, {
                iconURL: l,
                onIconChange: t,
                onIconRemove: a,
                coverURL: i,
                coverFromScreenshot: r,
                disabled: f,
                onCoverChange: s,
                onScreenshotCover: u,
                onCaptureCover: o,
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
                        disabled: f,
                        fullWidth: !0,
                    }),
                    (0, n.jsx)(eI.f, {
                        label: b.intl.string(x.default.ynaGa1),
                        placeholder: b.intl.string(x.default["I+3UTL"]),
                        value: p,
                        onChange: v,
                        maxLength: 400,
                        disabled: f,
                    }),
                ],
            }),
        ],
    });
}
var eB = t(821759),
    eL = t(60498);
function eG(e) {
    let { announce: l, onShown: t } = e,
        [i] = a.useState(l);
    return (
        a.useEffect(t, [t]),
        (0, n.jsx)(o.E, {
            variant: "body-sm/normal",
            color: "text-feedback-critical",
            role: i ? "alert" : void 0,
            children: b.intl.string(x.default["UU+oef"]),
        })
    );
}
function eD(e) {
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
                  null != i ? (0, n.jsx)(eG, { announce: i !== r, onShown: u }, i) : null,
              ],
          });
}
var e$ = t(407431),
    eO = t(352631),
    eU = t(722701),
    eW = t(811587),
    eK = t(959508),
    eq = t(912561),
    eV = t(29790),
    eH = t(87594),
    eQ = t(805251),
    eX = t(78921),
    eY = t(689140);
function eZ(e) {
    let { viewRows: l, includes: t, addableAppChannelViews: a, onAddAppChannel: i, addAppChannelDisabled: r = !1 } = e;
    if (0 === l.length && 0 === t.length) return null;
    let s = l.filter((e) => e.missing);
    return (0, n.jsxs)(n.Fragment, {
        children: [
            (0, n.jsxs)(eJ, {
                children: [
                    l.map((e) =>
                        (0, n.jsx)(
                            e0,
                            {
                                row: e,
                                onAddAppChannel: null != i && a?.has(e.view) ? i : void 0,
                                addAppChannelDisabled: r,
                            },
                            `view:${e.view}`,
                        ),
                    ),
                    t.map((e) => (0, n.jsx)(e1, { icon: eX.P[e.icon], label: e.label, isNew: e.isNew }, e.key)),
                ],
            }),
            s.length > 0
                ? (0, n.jsx)(o.E, {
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
function eJ(e) {
    let { children: l } = e;
    return (0, n.jsx)("ul", { className: eY.Ge, children: l });
}
function e0(e) {
    let { row: l, onAddAppChannel: t, addAppChannelDisabled: a } = e;
    return l.missing
        ? (0, n.jsx)(e1, {
              icon: _.AppsIcon,
              label: b.intl.formatToPlainString(x.default.qRfT8T, { view: l.name }),
              invalid: !0,
              detail: l.channels.map((e) => `#${e}`).join(", "),
          })
        : 0 === l.channels.length
          ? (0, n.jsx)(e1, {
                icon: _.AppsIcon,
                label: l.name,
                action:
                    null != t
                        ? (0, n.jsx)(v.$, {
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
          : (0, n.jsx)(e1, {
                icon: _.AppsIcon,
                label: l.channels.join(", "),
                kind: b.intl.string(x.default.xI4N6Q),
                isNew: l.createsChannel,
            });
}
function e1(e) {
    let { icon: l, label: t, isNew: a = !1, invalid: i = !1, kind: r, detail: s, action: u } = e;
    return (0, n.jsxs)("li", {
        className: eY.nM,
        children: [
            (0, n.jsx)(l, { size: "refresh_sm", color: "currentColor", className: eY.aL, "aria-hidden": !0 }),
            (0, n.jsx)("div", {
                className: eY.xZ,
                children: (0, n.jsx)(o.E, {
                    variant: "body-md/medium",
                    color: i ? "text-feedback-critical" : "text-default",
                    lineClamp: 1,
                    children: t,
                }),
            }),
            null != r
                ? (0, n.jsx)("div", {
                      className: eY.Ji,
                      children: (0, n.jsx)(o.E, { variant: "body-xs/normal", color: "text-subtle", children: r }),
                  })
                : null,
            null != s && "" !== s
                ? (0, n.jsx)("div", {
                      className: eY.qn,
                      children: (0, n.jsx)(o.E, {
                          variant: "body-sm/normal",
                          color: "text-subtle",
                          lineClamp: 1,
                          children: s,
                      }),
                  })
                : null,
            a
                ? (0, n.jsx)("div", {
                      className: eY._V,
                      children: (0, n.jsx)(eQ.E, { type: "new", variant: "primary" }),
                  })
                : null,
            null != u ? (0, n.jsx)("div", { className: eY.vX, children: u }) : null,
        ],
    });
}
var e2 = t(734057),
    e5 = t(984782);
t(647193);
let e3 = new Set();
function e6(e) {
    let l,
        t,
        i,
        u,
        o,
        d,
        c,
        m,
        h,
        { project: p, rows: v, onAddAppChannel: f, addAppChannelDisabled: g } = e,
        {
            viewRows: j,
            includes: y,
            addableAppChannelViews: C,
        } = ((l = p?.id),
        (t = (0, s.bG)([eU.A], () => (null != l ? eU.A.getPublishStatus(l) : null), [l])),
        (i = t?.views ?? null),
        (u = i?.mounts.appChannels),
        (o = (0, s.cf)(
            [e2.A],
            () =>
                Object.fromEntries(
                    (u ?? []).map((e) => {
                        let { id: l } = e;
                        return [l, e2.A.getChannel(l)?.name];
                    }),
                ),
            [u],
        )),
        (c =
            null !=
            (d = a.useMemo(() => {
                if (null == p || null == t || null == i) return null;
                let e = (0, eV.$0)(i, {
                    personal: "user" === p.install_scope,
                    live: (0, eW.lE)(t.publishState),
                    channelName: (e) => o[e],
                    buildAppChannels: t.previewAppChannels,
                });
                return (0, eV.zw)(e, i.views, i.mounts.appChannels).map((e) => ({
                    ...e,
                    createsChannel: !1,
                    appChannels: e.appChannels.map((e) => ({ ...e, creates: !1 })),
                }));
            }, [p, t, i, o]))),
        (m = a.useMemo(() => {
            if (null == p) return [];
            let e = (0, e5.Dy)(p, t, null);
            return c ? (0, e5.Ig)(e) : e;
        }, [p, t, c])),
        (h = a.useMemo(() => {
            if (null == p || "user" === p.install_scope || null == d) return e3;
            let e = i?.newViewChannels ?? [],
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
            if (d.reduce((e, l) => e + l.appChannels.length, 0) + n >= 5) return e3;
            let a = d.filter((e) => !e.missing && 0 === e.channels.length && !l.has(e.view)).map((e) => e.view);
            return a.length > 0 ? new Set(a) : e3;
        }, [p, d, i])),
        { viewRows: d ?? [], includes: m, addableAppChannelViews: h }),
        S = j.length > 0 || y.length > 0;
    return S || null != v
        ? (0, n.jsxs)(W, {
              label: b.intl.string(x.default.UnSVli),
              children: [
                  (0, n.jsx)(eZ, {
                      viewRows: j,
                      includes: y,
                      addableAppChannelViews: C,
                      onAddAppChannel: f,
                      addAppChannelDisabled: g,
                  }),
                  null != v ? (0, n.jsx)("div", { className: r()(U.Ge, S && U.$p), children: v }) : null,
              ],
          })
        : null;
}
var e4 = t(453430);
let e8 = {
        project: x.default.W0eQfN,
        permissions: x.default.mfJiDj,
        app: x.default.lFaJYF,
        secrets: x.default.vDpCPU,
        linked: x.default.fBEHdq,
        database: x.default["8sBs86"],
    },
    e7 = {
        project: "project",
        permissions: "permissions",
        app: "app",
        secrets: "app",
        linked: "linked",
        database: "project",
    },
    e9 = [],
    le = new Set();
function ll(e) {
    let { message: l, announce: t } = e,
        [i] = a.useState(t);
    return (0, n.jsx)(o.E, {
        variant: "body-sm/normal",
        color: "text-feedback-critical",
        role: i ? "alert" : void 0,
        children: l,
    });
}
function lt(e) {
    let { errors: l, failureKey: t } = e,
        i = l.map((e) => `${t}:${e}`),
        r = i.join("\n"),
        [s, u] = a.useState({ keyList: "", keys: e9, seen: le });
    return (s.keyList !== r && u({ keyList: r, keys: i, seen: new Set([...s.seen, ...s.keys]) }), 0 === l.length)
        ? null
        : (0, n.jsx)("div", {
              className: e4.jc,
              children: l.map((e, l) => (0, n.jsx)(ll, { message: e, announce: !s.seen.has(i[l]) }, i[l])),
          });
}
function ln(e, l) {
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
function la(e) {
    let { selectedTab: l, children: t } = e,
        i = a.useRef(null);
    return (
        a.useEffect(() => {
            let e = i.current;
            null != e && ln(e, e.querySelector('[role="tab"][aria-selected="true"]'));
        }, [l]),
        (0, n.jsx)("div", { ref: i, className: e4.OW, onFocus: (e) => ln(e.currentTarget, e.target), children: t })
    );
}
function li(e) {
    let {
            projectId: l,
            guildId: t,
            initialTab: i,
            scopeKeys: _,
            note: R,
            notifyAgent: F,
            isPreview: z,
            onSaved: M,
            onOpenChat: B,
            onOpenDatabaseHistory: L,
            onSubmittingChange: G,
            transitionState: D,
            onClose: O,
        } = e,
        K = (0, s.bG)([w.Ay], () => w.Ay.getProject(l), [l]),
        q = (0, s.bG)([f.Ay], () => "open" === f.Ay.getConnState(l), [l]),
        V = null != K && (0, w.PV)(K),
        H = null != K && (0, w.jf)(K),
        X = (0, Z.A)(K ?? null),
        [eo, ed] = a.useState(!1),
        [ec, em] = a.useState(0);
    a.useEffect(() => {
        G?.(eo);
    }, [G, eo]);
    let eh = a.useCallback(async () => {
            eo || (await O());
        }, [O, eo]),
        ep = a.useRef(!1),
        eg = a.useCallback((e) => {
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
                eg(() => {
                    var t;
                    ((t = e.name),
                        (0, f.ensureConnection)(l),
                        (0, f.dv)(l, b.intl.formatToPlainString(x.default.Qzbwab, { view: t })),
                        null != B ? B() : (0, Y.A)(l),
                        O());
                });
            },
            [eg, O, B, l],
        ),
        eC = a.useCallback(() => {
            eg(() => {
                ((0, j.MP)(l, b.intl.string(x.default.Lzc5tO)), null != B ? B() : (0, Y.A)(l), O());
            });
        }, [eg, O, B, l]),
        eS = a.useCallback(() => {
            eg(() => {
                (O(),
                    null != L
                        ? L()
                        : (0, g.A)({
                              projectId: l,
                              initialTab: "database",
                              restoreDisabled: !0,
                              onRestoreVersion: () => {},
                          }));
            });
        }, [eg, O, L, l]),
        ek = (function (e, l) {
            let {
                    readOnly: t = !1,
                    locked: i = !1,
                    onAddAppChannel: r,
                } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
                {
                    iconURL: u,
                    coverURL: d,
                    coverFromScreenshot: c,
                    description: m,
                    liveReload: h,
                    name: p,
                    nameError: v,
                    nameChanged: f,
                    sharingMode: g,
                    sharingOptions: j,
                    sharingLoading: y,
                    canChangeSharing: C,
                    supportsVisibility: S,
                    saving: k,
                    saveError: A,
                    canSave: N,
                    handleIconChange: P,
                    handleIconRemove: E,
                    handleCoverChange: _,
                    handleScreenshotCoverChange: R,
                    handleCoverRemove: F,
                    handleNameChange: z,
                    handleDescriptionChange: M,
                    handleSharingModeChange: B,
                    handleLiveReloadChange: L,
                    submit: G,
                } = (0, eH.A)(e, l, "without_collaboration", { saveTimeoutMs: 15e3 }),
                D = k || t || i,
                O = (0, eL.AJ)(e),
                K = (function (e) {
                    let l = (0, eL.GB)(e),
                        [t, n] = a.useState(null),
                        [i, r] = a.useState(!1),
                        [s, u] = a.useState(!1);
                    null == t || null == l || l.pending || t !== l.enabled || (n(null), u(!1));
                    let o = null != l && null != t && t !== l.enabled,
                        d = s || l?.error != null,
                        [c, m] = a.useState(0),
                        h = l?.error != null,
                        [p, v] = a.useState(h);
                    p !== h && (v(h), !h || i || s || m((e) => e + 1));
                    let [f, g] = a.useState(null),
                        j = a.useCallback((e) => {
                            (n(e), u(!1));
                        }, []),
                        x = a.useCallback(async () => {
                            if (!o || null == t) return !0;
                            (r(!0), u(!1));
                            let l = await (0, eB.C$)(e, t);
                            return (r(!1), l ? n(null) : (u(!0), m((e) => e + 1)), l);
                        }, [t, o, e]);
                    return {
                        checked: null == l ? null : o ? t : l.enabled,
                        busy: l?.pending === !0,
                        failed: d,
                        saveFailed: s,
                        failureKey: d ? c : null,
                        shownFailureKey: f,
                        markFailureShown: g,
                        hasEdit: o,
                        saving: i,
                        setChecked: j,
                        submit: x,
                    };
                })(e),
                q = (function (e) {
                    let l = (0, s.bG)([w.Ay], () => w.Ay.getProject(e)?.install_scope, [e]),
                        t = (0, s.bG)([eU.A], () => eU.A.getPublishStatus(e), [e]),
                        n = (0, s.bG)([eK.A], () => eK.A.getPending(e), [e]),
                        i = "user" === l,
                        r = t?.views ?? null,
                        u = r?.views ?? null,
                        o = null != t && (0, eW.lE)(t.publishState),
                        d = a.useMemo(() => {
                            if (null == r || null == t) return null;
                            let e = (0, eV.$0)(r, { personal: i, live: o, buildAppChannels: t.previewAppChannels });
                            return i ? e : (0, eV.mT)(e, r);
                        }, [o, i, t, r]),
                        c = !i && null != d && null != u && u.length > 0 && d.appChannels.length > 0,
                        m =
                            null != n
                                ? null != n.activity || null != n.voiceChannel
                                : i || r?.requestedAppLauncher == null
                                  ? o && null != r
                                      ? null != r.mounts.activity || null != r.mounts.voiceChannel
                                      : null != d && (null != d.activity || null != d.voiceChannel)
                                  : r.requestedAppLauncher,
                        [h, p] = a.useState(void 0),
                        v = h ?? m,
                        f = c && void 0 !== h && h !== m,
                        g = a.useCallback((e) => p(e === m ? void 0 : e), [m]),
                        j = a.useCallback(() => {
                            if (!f || null == d || null == u) return;
                            let l = v
                                ? {
                                      activity: (0, eV.k5)("activity", d, u),
                                      voiceChannel: (0, eV.k5)("voice_channel", d, u),
                                  }
                                : { activity: null, voiceChannel: null };
                            ((0, eq.O)(e, l), p(void 0));
                        }, [v, f, d, e, u]);
                    return { available: c, checked: v, hasEdit: f, onChange: g, submit: j };
                })(e),
                V = (0, s.bG)([w.Ay], () => w.Ay.getProject(e), [e]),
                H = a.useCallback(() => (0, ey.A)(e, { refresh: !0 }), [e]),
                Q = S && !O,
                X = Q || null != K.checked,
                Y = j.find((e) => e.value === g),
                Z = (0, n.jsx)(I.F, {
                    forceLevel: 2,
                    children: (0, n.jsxs)("div", {
                        className: U.Mf,
                        children: [
                            t
                                ? (0, n.jsx)(o.E, {
                                      variant: "body-sm/normal",
                                      color: "text-muted",
                                      children: b.intl.string(x.default.s7VnVF),
                                  })
                                : null,
                            O ? (0, n.jsx)(e$.A, { projectId: e }) : null,
                            (0, n.jsx)(T.B, {
                                gap: 16,
                                children: (0, n.jsx)(eM, {
                                    iconURL: u,
                                    onIconChange: P,
                                    onIconRemove: E,
                                    coverURL: d,
                                    coverFromScreenshot: c,
                                    onCoverChange: _,
                                    onScreenshotCover: R,
                                    onCaptureCover: H,
                                    onCoverRemove: F,
                                    name: p,
                                    nameError: v,
                                    onNameChange: z,
                                    description: m,
                                    onDescriptionChange: M,
                                    disabled: D,
                                }),
                            }),
                            (0, n.jsx)(e6, {
                                project: V,
                                rows: q.available
                                    ? (0, n.jsx)($.d, {
                                          label: b.intl.string(x.default.g3wbSF),
                                          description: b.intl.string(x.default.Ptow8q),
                                          checked: q.checked,
                                          disabled: D,
                                          onChange: q.onChange,
                                      })
                                    : void 0,
                                onAddAppChannel: t ? void 0 : r,
                                addAppChannelDisabled: D,
                            }),
                            X
                                ? (0, n.jsxs)(W, {
                                      label: b.intl.string(x.default.Rdc7MC),
                                      children: [
                                          Q
                                              ? (0, n.jsx)(eO.A, {
                                                    options: j,
                                                    value: g,
                                                    loading: y,
                                                    disabled: D || !C,
                                                    helperText: Y?.description,
                                                    onChange: B,
                                                })
                                              : null,
                                          (0, n.jsx)(eD, { edit: K, disabled: t || i }),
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
                                          disabled: D,
                                          onChange: L,
                                      }),
                                  })
                                : null,
                        ],
                    }),
                }),
                J = K.saveFailed ? b.intl.string(x.default["9JPr8h"]) : null,
                ee = a.useMemo(() => [...new Set([A, J].filter((e) => null != e))], [J, A]),
                el = K.submit,
                et = q.submit,
                en = a.useCallback(async () => {
                    et();
                    let [e, l] = await Promise.all([G(), el()]);
                    return e ?? (l ? null : "project");
                }, [G, et, el]);
            return {
                fields: Z,
                canSave: N || (!t && (K.hasEdit || q.hasEdit)),
                saving: k || K.saving,
                nameChanged: f,
                saveErrors: ee,
                submit: en,
            };
        })(l, K?.guild_id ?? t ?? void 0, { readOnly: !V, locked: eo, onAddAppChannel: ej }),
        ew = (function (e, l) {
            let [t, n] = a.useState(e),
                [i, r] = a.useState(N),
                [u, o] = a.useState(P),
                [d, c] = a.useState(E),
                [m, h] = a.useState(!1),
                [p, v] = a.useState(!1);
            t !== e && (n(e), r(N), o(P), c(E), h(!1), v(!1));
            let f = (0, s.bG)([w.Ay], () => w.Ay.getProject(e)?.guild_id ?? null, [e]);
            a.useEffect(() => {
                l && null != f && "unattempted" === w.Ay.getGuildProjectsFetchState(f) && (0, k.EY)(f);
            }, [l, f]);
            let g = a.useRef(e);
            a.useEffect(() => {
                g.current = e;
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
                                t && o(l.targets);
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
                        (h(!1), v(!1));
                        try {
                            await (0, A.Ol)(e, l, { build: t });
                        } catch {
                            return (g.current === e && h(!0), !1);
                        }
                        return (
                            g.current !== e ||
                            (v(!0), r((e) => e.map((e) => (e.project_id === l ? { ...e, build: t } : e))), !0)
                        );
                    },
                    [e],
                ),
                T = a.useCallback(
                    async (l) => {
                        (h(!1), v(!1));
                        try {
                            await (0, A.pc)(e, l);
                        } catch {
                            return (g.current === e && h(!0), !1);
                        }
                        return g.current !== e || (v(!0), r((e) => e.filter((e) => e.project_id !== l)), !0);
                    },
                    [e],
                ),
                _ = a.useCallback(
                    async (l, t) => {
                        (h(!1), v(!1));
                        try {
                            await (0, A.Ol)(l, e, { build: t });
                        } catch {
                            return (g.current === e && h(!0), !1);
                        }
                        return (
                            g.current !== e ||
                            (v(!0), o((e) => e.map((e) => (e.project_id === l ? { ...e, build: t } : e))), !0)
                        );
                    },
                    [e],
                ),
                R = a.useCallback(
                    async (l) => {
                        (h(!1), v(!1));
                        try {
                            await (0, A.pc)(l, e);
                        } catch {
                            return (g.current === e && h(!0), !1);
                        }
                        return g.current !== e || (v(!0), o((e) => e.filter((e) => e.project_id !== l)), !0);
                    },
                    [e],
                );
            return {
                name: y?.name ?? b.intl.formatToPlainString(x.default.HHCa93, { projectId: e }),
                project: y ?? null,
                live: d.live,
                hasPreview: d.hasPreview,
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
                [o, d] = a.useState(C),
                [c, m] = a.useState(!1),
                [h, p] = a.useState({}),
                { callers: v, targets: f, setBuild: g, remove: j, setTargetBuild: x, removeTarget: b } = e,
                k = v.flatMap((e) => {
                    let { project_id: l, build: n } = e,
                        a = t[l];
                    return s.has(l) || null == a || a === n ? [] : [{ key: `c:${l}`, id: l, side: "caller", edit: a }];
                }),
                w = v
                    .filter((e) => {
                        let { project_id: l } = e;
                        return s.has(l);
                    })
                    .map((e) => {
                        let { project_id: l } = e;
                        return { key: `c:${l}`, id: l, side: "caller", edit: "remove" };
                    }),
                A = f.flatMap((e) => {
                    let { project_id: l, build: t } = e,
                        n = i[l];
                    return o.has(l) || null == n || n === t ? [] : [{ key: `t:${l}`, id: l, side: "target", edit: n }];
                }),
                N = f
                    .filter((e) => {
                        let { project_id: l } = e;
                        return o.has(l);
                    })
                    .map((e) => {
                        let { project_id: l } = e;
                        return { key: `t:${l}`, id: l, side: "target", edit: "remove" };
                    }),
                P = [...k, ...w, ...A, ...N],
                E = l && P.length > 0,
                I = Object.fromEntries(
                    P.map((e) => {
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
                        callers: v.map((e) => {
                            let l = t[e.project_id];
                            return null == l ? e : { ...e, build: l };
                        }),
                        targets: f.map((e) => {
                            let l = i[e.project_id];
                            return null == l ? e : { ...e, build: l };
                        }),
                        setBuild: (e, l) => {
                            let t = v.find((l) => l.project_id === e)?.build;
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
                                      let t = f.find((l) => l.project_id === e)?.build;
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
                                      d((l) => new Set(l).add(e)),
                                      p((l) => S(l, `t:${e}`)),
                                      Promise.resolve(!0)
                                  ),
                              }
                            : {}),
                    }),
                    [t, v, T, e, b, x, i, f],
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
                targetRemovals: o,
                undoRemoveTarget: a.useCallback((e) => {
                    (d((l) => {
                        let t = new Set(l);
                        return (t.delete(e), t);
                    }),
                        p((l) => S(l, `t:${e}`)));
                }, []),
                hasEdits: E,
                saving: c,
                submit: async function () {
                    if (!E) return !0;
                    function e(e) {
                        let { key: l, id: t, side: a, edit: i } = e;
                        ("caller" === a
                            ? "remove" === i
                                ? u((e) => new Set([...e].filter((e) => e !== t)))
                                : n((e) => (e[t] === i ? S(e, t) : e))
                            : "remove" === i
                              ? d((e) => new Set([...e].filter((e) => e !== t)))
                              : r((e) => (e[t] === i ? S(e, t) : e)),
                            p((e) => (e[l] === i ? S(e, l) : e)));
                    }
                    (m(!0), p({}));
                    try {
                        let l = await Promise.all(
                            P.map(async function (l) {
                                let t =
                                        "caller" === l.side
                                            ? "remove" === l.edit
                                                ? j(l.id)
                                                : g(l.id, l.edit)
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
                    heldFlags: o,
                    everyoneFlags: d,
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
                            held: null != o && ee.zy(o, i),
                            everyoneHas: null != d && (ee.zy(d, i) || ee.zy(d, es.xBc.ADMINISTRATOR)),
                        };
                    });
                }, [t, n, o, d]),
                [m, h] = a.useState(null),
                [p, v] = a.useState(!1),
                f = a.useCallback(
                    async (l, t) => {
                        (h(l), v(!1));
                        try {
                            await (0, k.tp)(e, t ? { allow: l } : { deny: l });
                        } catch {
                            v(!0);
                        } finally {
                            h(null);
                        }
                    },
                    [e],
                );
            return (0, s.bG)([w.Ay], () => null != w.Ay.getProject(e), [e]) && null != l && null != c
                ? { settings: c, serverName: r, canChange: u, changing: m, failed: p, setAllowed: f }
                : null;
        })(l),
        eP = (function (e, l) {
            let t = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
                [n, i] = a.useState({}),
                [r, s] = a.useState(!1),
                [u, o] = a.useState(!1),
                d = a.useRef(0),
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
                                      let l = n[e.permission];
                                      return null == l || l === e.allowed ? e : { ...e, allowed: l };
                                  }),
                                  changing: r || t ? (c[0]?.permission ?? "saving") : l.changing,
                                  failed: u || l.failed,
                                  setAllowed: h,
                              },
                    [c, n, u, t, l, r, h],
                ),
                v = a.useCallback(async () => {
                    if (0 === c.length) return !0;
                    let l = (e) =>
                        c
                            .filter((l) => l.allowed === e)
                            .reduce((e, l) => ee.WQ(e, ee.iu(l.permission)), ee.BY)
                            .toString();
                    (s(!0), o(!1));
                    let t = ++d.current,
                        a = (0, k.tp)(e, { allow: l(!0), deny: l(!1) });
                    try {
                        if (!(await (0, y.W)(a)).answered)
                            return (
                                (0, y.a)(a, () => {
                                    d.current === t && (i((e) => (e === n ? {} : e)), o(!1));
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
                }, [c, n, e]);
            return { view: p, hasEdits: c.length > 0, saving: r, submit: v };
        })(l, eN, eo),
        eE = eP.view,
        [eI, eT] = a.useState(null);
    return (0, n.jsx)(ef.A, {
        projectId: l,
        scopeKeys: _,
        note: R,
        notifyAgent: F,
        isPreview: z,
        onSaved: M,
        locked: eo,
        saveTimeoutMs: 15e3,
        children: (e) => {
            let t,
                a = [];
            (null != K && a.push("project"),
                null != eE && eE.settings.length > 0 && a.push("permissions"),
                e.loaded && e.valueCount > 0 && a.push("app"),
                e.secretCount > 0 && a.push("secrets"),
                (H || ew.callers.length > 0 || ew.targets.length > 0) && a.push("linked"),
                H && a.push("database"));
            let s = [eI, i].find((e) => null != e && a.includes(e)) ?? a[0],
                u = e.isScoped,
                f = eo || (V && ek.saving) || e.saving || eP.saving || eA.saving,
                g = {
                    appCanSave: e.canSave,
                    projectCanSave: !u && V && ek.canSave,
                    permissionsCanSave: !u && eP.hasEdits,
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
                })({ ...g, appInvalid: e.invalid });
            ep.current = Object.values(g).some(Boolean);
            let y = {
                    project: !u && V ? ek.saveErrors : e9,
                    permissions: u || eE?.failed !== !0 ? e9 : [b.intl.string(x.default["e/Ront"])],
                    app: null != e.saveError ? [e.saveError] : e9,
                    linked: !u && eA.view.failed ? [b.intl.string(x.default.dIEOrl)] : e9,
                },
                C = u ? "app" : null != s ? e7[s] : null;
            function S(t) {
                switch (t) {
                    case "project":
                        return ek.fields;
                    case "permissions":
                        return null != eE ? (0, n.jsx)(eu, { permissions: eE }) : null;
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
                            disabled: f,
                            onConnectApp: H ? eC : void 0,
                            onOpenSettings: (e) =>
                                eg(() => {
                                    (O(), (0, eb.A)(e, { initialTab: "linked" }));
                                }),
                        });
                    case "database":
                        return (0, n.jsx)(ev, {
                            projectId: l,
                            hasPreview: ew.hasPreview,
                            isLive: X || ew.live,
                            hasConnectedApps: ew.callers.length > 0 || ew.targets.length > 0,
                            disabled: f,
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
                      ? q
                          ? (0, n.jsx)(o.E, {
                                variant: "body-sm/normal",
                                color: "text-muted",
                                children: b.intl.string(x.default.lJJayk),
                            })
                          : (0, n.jsx)("div", { className: e4.Lq, children: (0, n.jsx)(d.y, {}) })
                      : a.length < 2
                        ? S(s)
                        : (0, n.jsx)(c.V.Panel, {
                              id: s,
                              className: e4.SZ,
                              "aria-label": b.intl.string(e8[s]),
                              children: S(s),
                          })),
                (0, n.jsx)("form", {
                    onSubmit: async function (l) {
                        let t;
                        if ((l.preventDefault(), !j || f)) {
                            e.invalid && a.includes("app") && eT("app");
                            return;
                        }
                        (ed(!0), em((e) => e + 1));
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
                                let [r, s, u, o] = await Promise.all([n?.() ?? null, a?.() ?? !0, t(), i?.() ?? !0]);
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
                                submitProject: u || !V ? null : ek.submit,
                                submitPermissions: u ? null : eP.submit,
                                submitLinked: u ? null : eA.submit,
                            });
                        } catch (e) {
                            throw (ed(!1), e);
                        }
                        if (t.saved) return void (await O());
                        ed(!1);
                        let n = t.failedTab;
                        "app" === n
                            ? "secrets" !== s && eT(a.includes("app") ? "app" : "secrets")
                            : eT("permissions" === n || "linked" === n ? n : "project");
                    },
                    noValidate: u,
                    children: (0, n.jsx)(m.d, {
                        transitionState: D,
                        onClose: eh,
                        "aria-label": k,
                        size: "lg",
                        children: (0, n.jsx)("div", {
                            className: r()(e4.Zp, { [e4.Kb]: !u }),
                            children: (0, n.jsxs)("div", {
                                className: e4.iW,
                                children: [
                                    (0, n.jsxs)("div", {
                                        className: e4.wx,
                                        children: [
                                            (0, n.jsxs)("div", {
                                                className: e4.DD,
                                                children: [
                                                    (0, n.jsx)(h.D, {
                                                        variant: "heading-lg/medium",
                                                        color: "text-strong",
                                                        children: k,
                                                    }),
                                                    null != e.progress
                                                        ? (0, n.jsx)(o.E, {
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
                                        ? (0, n.jsx)(la, {
                                              selectedTab: s,
                                              children: (0, n.jsx)(c.V, {
                                                  className: e4.$H,
                                                  selectedItem: s,
                                                  type: "top",
                                                  onItemSelect: eT,
                                                  "aria-label": b.intl.string(x.default["2dtUiI"]),
                                                  children: a.map((e) =>
                                                      (0, n.jsx)(
                                                          c.V.Item,
                                                          { id: e, children: b.intl.string(e8[e]) },
                                                          e,
                                                      ),
                                                  ),
                                              }),
                                          })
                                        : null,
                                    (0, n.jsx)(ex, { className: e4.rf, children: t }, u ? "scoped" : s),
                                    (0, n.jsxs)("footer", {
                                        className: e4.qr,
                                        children: [
                                            (0, n.jsx)(lt, { errors: null != C ? y[C] : e9, failureKey: `${ec}:${C}` }),
                                            u
                                                ? (0, n.jsx)(o.E, {
                                                      variant: "body-sm/normal",
                                                      color: e.statusIsError ? "text-feedback-critical" : "text-muted",
                                                      role: "status",
                                                      lineClamp: 2,
                                                      children: e.status,
                                                  })
                                                : null,
                                            (0, n.jsxs)("div", {
                                                className: u ? e4.o1 : e4.Xu,
                                                children: [
                                                    (0, n.jsx)(v.$, {
                                                        text: b.intl.string(u ? b.t["ETE/oC"] : b.t.cpT0Cq),
                                                        variant: "secondary",
                                                        onClick: O,
                                                        disabled: f,
                                                        fullWidth: !u,
                                                    }),
                                                    (0, n.jsx)(v.$, {
                                                        text: b.intl.string(u ? x.default.A7dQd9 : b.t["R3BPH+"]),
                                                        variant: "primary",
                                                        type: "submit",
                                                        loading: f,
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
