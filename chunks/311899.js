(l.d(t, { default: () => e7 }), l(321073));
var n = l(477900),
    r = l(582128),
    a = l(503698),
    i = l.n(a),
    s = l(855986),
    o = l(314116),
    u = l(834730),
    d = l(289873),
    c = l(761508),
    m = l(234103),
    p = l(534514),
    h = l(20742),
    f = l(43990),
    g = l(596556),
    v = l(380682),
    j = l(536608),
    x = l(258576),
    b = l(146587),
    y = l(536593);
let w = new Set();
function S(e, t) {
    if (!(t in e)) return e;
    let { [t]: l, ...n } = e;
    return n;
}
var C = l(233470),
    k = l(260498),
    A = l(360047);
let P = [],
    E = [],
    N = { live: !1, hasPreview: !0 };
var T = l(707554),
    _ = l(331322),
    R = l(323384),
    I = l(646514),
    $ = l(265872),
    B = l(165862),
    D = l(477782),
    M = l(866665),
    z = l(408278),
    F = l(365199),
    L = l(404778),
    O = l(143129),
    G = l(845079),
    U = l(60597);
function W(e) {
    let { label: t, children: l } = e,
        a = r.useId();
    return (0, n.jsxs)("div", {
        role: "group",
        "aria-labelledby": a,
        className: U.uW,
        children: [(0, n.jsx)(p.D, { id: a, variant: "body-sm/medium", color: "text-subtle", children: t }), l],
    });
}
var V = l(762026),
    q = l(985965),
    H = l(843313);
let K = new Set();
function Q(e) {
    let {
            linkedApps: t,
            onOpenSettings: l,
            onConnectApp: r,
            removals: a,
            onUndoRemove: i,
            targetRemovals: s = K,
            onUndoRemoveTarget: o,
            disabled: d,
        } = e,
        {
            callers: c,
            targets: m,
            projects: p,
            names: h,
            saved: g,
            setBuild: v,
            remove: j,
            setTargetBuild: y,
            removeTarget: w,
        } = t;
    return 0 === c.length && 0 === m.length
        ? (0, n.jsxs)("div", {
              className: H.nN,
              children: [
                  (0, n.jsx)(u.E, {
                      variant: "body-sm/normal",
                      color: "text-subtle",
                      children: b.intl.string(x.default.HLPZMu),
                  }),
                  (0, n.jsxs)("ul", {
                      className: H.Ge,
                      children: [
                          (0, n.jsxs)("li", {
                              className: H.KG,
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
                              className: H.KG,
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
                          className: H.Mf,
                          children: [
                              c.length > 0
                                  ? (0, n.jsx)(W, {
                                        label: b.intl.string(x.default.uLPdNT),
                                        children: (0, n.jsx)(_.B, {
                                            gap: 12,
                                            children: c.map((e) =>
                                                (0, n.jsx)(
                                                    Y,
                                                    {
                                                        navId: `conjure-linked-caller-${e.project_id}`,
                                                        otherName: h[e.project_id],
                                                        otherProject: p[e.project_id] ?? null,
                                                        sides: (0, V.cL)(t, e),
                                                        build: e.build,
                                                        purpose: e.purpose,
                                                        editable: !0,
                                                        removing: a.has(e.project_id),
                                                        disabled: d,
                                                        onBuildChange: (t) => v(e.project_id, t),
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
                                        children: (0, n.jsx)(_.B, {
                                            gap: 12,
                                            children: m.map((e) => {
                                                let r = p[e.project_id] ?? null,
                                                    a = null != r && (0, k.jf)(r) && null != y && null != w;
                                                return (0, n.jsx)(
                                                    Y,
                                                    {
                                                        navId: `conjure-linked-target-${e.project_id}`,
                                                        otherName: h[e.project_id],
                                                        otherProject: r,
                                                        sides: (0, V.cs)(t, e),
                                                        build: e.build,
                                                        purpose: e.purpose,
                                                        editable: a,
                                                        removing: s.has(e.project_id),
                                                        disabled: d,
                                                        onBuildChange: (t) => y?.(e.project_id, t),
                                                        onRemove: () => w?.(e.project_id),
                                                        onUndoRemove: () => o?.(e.project_id),
                                                        onOpenTargetSettings:
                                                            null != r && (0, k.jf)(r) ? () => l(e.project_id) : void 0,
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
                          className: H.h5,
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
            navId: t,
            otherName: l,
            otherProject: a,
            sides: i,
            build: s,
            purpose: o,
            editable: d,
            removing: c,
            disabled: m,
            onBuildChange: p,
            onRemove: h,
            onUndoRemove: g,
            onOpenTargetSettings: v,
        } = e,
        j = r.useRef(null),
        y = b.intl.formatToPlainString(x.default.bzMlmh, { name: l }),
        w = d ? (0, V.Sj)(i, s) : null,
        S = d ? null : (0, V.ft)(i, s),
        C = (0, V.xP)(o);
    return (0, n.jsxs)("div", {
        className: H.nf,
        children: [
            (0, n.jsxs)("div", {
                className: H.nM,
                children: [
                    (0, n.jsxs)("div", {
                        className: H.yA,
                        children: [
                            null != a
                                ? (0, n.jsx)(G.A, { project: a, size: "header" })
                                : (0, n.jsx)("div", {
                                      className: H.Pz,
                                      children: (0, n.jsx)(R.AppsIcon, {
                                          size: "xxs",
                                          color: I.A.colors.INTERACTIVE_ICON_DEFAULT,
                                      }),
                                  }),
                            (0, n.jsx)(u.E, {
                                variant: "body-md/semibold",
                                color: "text-strong",
                                lineClamp: 1,
                                children: l,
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
                            : (0, n.jsx)($.Y, {
                                  targetElementRef: j,
                                  position: "bottom",
                                  align: "right",
                                  animation: $.Y.Animation.NONE,
                                  renderPopout: (e) => {
                                      let { closePopout: l } = e;
                                      return (0, n.jsx)(B.W, {
                                          "data-menu-migrated": !0,
                                          navId: t,
                                          "aria-label": y,
                                          onClose: l,
                                          onSelect: l,
                                          children: (0, n.jsxs)(D.rX, {
                                              children: [
                                                  null != v
                                                      ? (0, n.jsx)(D.Dr, {
                                                            id: "open-target",
                                                            label: b.intl.formatToPlainString(x.default.DfBXSF, {
                                                                target: i.target,
                                                            }),
                                                            action: v,
                                                        })
                                                      : null,
                                                  (0, n.jsx)(D.Dr, {
                                                      id: "remove",
                                                      color: "danger",
                                                      label: b.intl.string(x.default.bN1S9T),
                                                      action: h,
                                                  }),
                                              ],
                                          }),
                                      });
                                  },
                                  children: (e, t) => {
                                      let { onClick: l } = e,
                                          { isShown: r } = t;
                                      return (0, n.jsx)("div", {
                                          ref: j,
                                          className: H.hZ,
                                          children: (0, n.jsx)(M.m, {
                                              text: y,
                                              children: (0, n.jsx)(z.K, {
                                                  icon: F.MoreHorizontalIcon,
                                                  size: "sm",
                                                  variant: "icon-only",
                                                  "aria-label": y,
                                                  "aria-haspopup": "menu",
                                                  "aria-expanded": r,
                                                  disabled: m,
                                                  onClick: l,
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
            null != C ? (0, n.jsx)("div", { className: H.T4, children: (0, n.jsx)(q.A, { purpose: C }) }) : null,
            c
                ? (0, n.jsx)(u.E, {
                      variant: "body-sm/normal",
                      color: "text-feedback-critical",
                      children: b.intl.formatToPlainString(x.default.KdWkms, { name: l }),
                  })
                : d && null != w
                  ? (0, n.jsxs)(n.Fragment, {
                        children: [
                            null != w.testDataToggle
                                ? (0, n.jsxs)(n.Fragment, {
                                      children: [
                                          (0, n.jsx)(L.c, {}),
                                          (0, n.jsx)(O.d, {
                                              label: w.testDataToggle.label,
                                              description: w.testDataToggle.description,
                                              checked: w.testDataToggle.checked,
                                              disabled: m,
                                              onChange: (e) => p(w.testDataToggle.buildFor(e)),
                                          }),
                                      ],
                                  })
                                : null,
                            null != w.note
                                ? (0, n.jsx)(u.E, { variant: "body-sm/normal", color: "text-muted", children: w.note })
                                : null,
                            w.legacyLiveUsesPreview
                                ? (0, n.jsx)("div", {
                                      children: (0, n.jsx)(f.$, {
                                          size: "sm",
                                          variant: "secondary",
                                          text: b.intl.string(x.default.oLIrTG),
                                          disabled: m,
                                          onClick: () => p(w.fixLiveBuild),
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
var Z = l(381991),
    J = l(533835),
    X = l(44252),
    ee = l(136722),
    et = l(260509),
    el = l(317525),
    en = l(71393),
    er = l(576705),
    ea = l(426035),
    ei = l(814662),
    es = l(652215);
function eo(e) {
    let {
        permissions: { settings: t, canChange: l, changing: a, setAllowed: i },
    } = e;
    return (0, n.jsx)(_.B, {
        gap: 16,
        children: (0, n.jsx)(_.B, {
            gap: 12,
            children: t.map((e, t) =>
                (0, n.jsxs)(
                    r.Fragment,
                    {
                        children: [
                            t > 0 ? (0, n.jsx)(L.c, {}) : null,
                            (0, n.jsx)(O.d, {
                                label: e.name,
                                description:
                                    l && !e.held
                                        ? b.intl.string(b.t.nOtPMM)
                                        : !e.allowed && e.everyoneHas
                                          ? b.intl.string(x.default["qJ/3eC"])
                                          : e.requested
                                            ? void 0
                                            : b.intl.string(x.default["Y1cUP+"]),
                                checked: e.allowed,
                                disabled: !l || !e.held || null != a,
                                onChange: (t) => i(e.permission, t),
                            }),
                        ],
                    },
                    e.permission,
                ),
            ),
        }),
    });
}
var eu = l(128761),
    ed = l(517222);
let ec = { preview: null, live: null };
async function em(e, t) {
    try {
        return (function (e) {
            let t = -1 / 0,
                l = null;
            for (let n of e) {
                if (n.expired) continue;
                let e = (0, eu.YD)(n.createdAt);
                null != e && e > t && ((t = e), (l = n.createdAt));
            }
            if (null == l) return null;
            let n = (0, eu.lG)(l);
            return null == n.relative ? null : { relative: n.relative, absolute: n.absolute };
        })(await (0, ed.DM)(e, t));
    } catch {
        return null;
    }
}
var ep = l(822116);
function eh(e) {
    let { title: t, description: l, lastBackup: r } = e;
    return (0, n.jsxs)("li", {
        className: ep.nM,
        children: [
            (0, n.jsxs)("div", {
                className: ep.uV,
                children: [
                    (0, n.jsx)(u.E, { variant: "body-md/semibold", color: "text-strong", children: t }),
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
            (0, n.jsx)(u.E, { variant: "body-sm/normal", color: "text-subtle", children: l }),
        ],
    });
}
function ef(e) {
    let {
            projectId: t,
            hasPreview: l,
            isLive: a,
            hasConnectedApps: i,
            disabled: s,
            onManageBackups: o,
            onOpenConnectedApps: d,
        } = e,
        c = (function (e, t, l) {
            let [n, a] = r.useState({ projectId: e, backups: ec });
            return (
                r.useEffect(() => {
                    let n = !0;
                    return (
                        !(async function () {
                            let [r, i] = await Promise.all([
                                t ? em(e, "preview") : Promise.resolve(null),
                                !t || l ? em(e, "stable") : Promise.resolve(null),
                            ]);
                            n && a({ projectId: e, backups: { preview: r, live: i } });
                        })(),
                        () => {
                            n = !1;
                        }
                    );
                }, [e, t, l]),
                n.projectId === e ? n.backups : ec
            );
        })(t, l, a);
    return (0, n.jsxs)("div", {
        className: ep.Mf,
        children: [
            (0, n.jsx)(u.E, {
                variant: "body-sm/normal",
                color: "text-subtle",
                children: b.intl.string(l ? x.default.rOjt5M : x.default.wRcCY8),
            }),
            (0, n.jsx)("ul", {
                className: ep.Ge,
                children: l
                    ? (0, n.jsxs)(n.Fragment, {
                          children: [
                              (0, n.jsx)(eh, {
                                  title: b.intl.string(x.default.cjJdqL),
                                  description: b.intl.string(x.default.NBIzSZ),
                                  lastBackup: c.preview,
                              }),
                              a
                                  ? (0, n.jsx)(eh, {
                                        title: b.intl.string(x.default.yLsAhA),
                                        description: b.intl.string(x.default.zhnA45),
                                        lastBackup: c.live,
                                    })
                                  : null,
                          ],
                      })
                    : (0, n.jsx)(eh, {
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
            (0, n.jsxs)(_.B, {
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
var eg = l(290713),
    ev = l(516521),
    ej = l(132581);
function ex(e) {
    let { children: t, className: l } = e,
        a = r.useRef(null),
        s = r.useRef(null),
        [o, u] = r.useState(!1);
    return (
        r.useEffect(() => {
            let e = a.current?.getScrollerNode(),
                t = s.current;
            if (null == e || null == t) return;
            let l = new IntersectionObserver(
                (e) => {
                    let [t] = e;
                    return u(t?.isIntersecting === !1);
                },
                { root: e },
            );
            return (l.observe(t), () => l.disconnect());
        }, []),
        (0, n.jsxs)(n.Fragment, {
            children: [
                (0, n.jsxs)(ev.Ch, {
                    ref: a,
                    className: i()(ej.XG, l),
                    disableFocusRingScope: !0,
                    children: [(0, n.jsx)("div", { className: ej.Qs, children: t }), (0, n.jsx)("div", { ref: s })],
                }),
                (0, n.jsx)("div", { className: i()(ej.Rv, { [ej.a0]: o }), "aria-hidden": !0 }),
            ],
        })
    );
}
var eb = l(616334),
    ey = l(691885),
    ew = l(750943),
    eS = l(22231),
    eC = l(95477),
    ek = l(103557),
    eA = l(946274);
l(951178);
var eP = l(535466),
    eE = l(154600);
function eN(e) {
    let { iconURL: t, disabled: l, onChange: a, onError: s } = e,
        o = r.useRef(null),
        u = null == t;
    return (0, n.jsxs)("div", {
        className: eE.iA,
        children: [
            (0, n.jsx)("button", {
                type: "button",
                className: i()(eE.Vs, { [eE.A6]: u }),
                "aria-label": b.intl.string(u ? b.t["MsUY/S"] : b.t["6yrpFR"]),
                disabled: l,
                onClick: () => o.current?.activateUploadDialogue(),
                children: u
                    ? (0, n.jsx)(ew.ImagePlusIcon, { size: "md", color: "currentColor" })
                    : (0, n.jsxs)(n.Fragment, {
                          children: [
                              (0, n.jsx)("img", { className: eE.uP, src: t, alt: "" }),
                              (0, n.jsx)("span", {
                                  className: eE.Jx,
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
            (0, n.jsx)(eA.Ay, {
                ref: o,
                className: eE.Fg,
                multiple: !1,
                filters: [{ name: b.intl.string(b.t["Sp2NF+"]), extensions: eP.En }],
                maxFileSizeBytes: eP.Q0,
                onChange: (e) => {
                    (s(null), a(e));
                },
                onFileSizeError: () => s(b.intl.string(x.default.ZTAAMc)),
                "aria-hidden": !0,
            }),
        ],
    });
}
function eT(e, t, l) {
    e.style.setProperty(
        "--custom-app-icon-size",
        `${(function (e, t) {
            let l = t.offsetHeight;
            for (let n = t; null != n && n !== e; n = n.offsetParent) l += n.offsetTop;
            return l;
        })(t, l)}px`,
    );
}
function e_(e) {
    let t,
        l,
        {
            iconURL: a,
            onIconChange: i,
            name: s,
            nameError: o,
            onNameChange: d,
            description: c,
            onDescriptionChange: m,
            disabled: p = !1,
        } = e,
        [h, f] = r.useState(null),
        { rowRef: g, fieldRef: v } =
            ((t = r.useRef(null)),
            (l = r.useRef(null)),
            r.useLayoutEffect(() => {
                let e = t.current,
                    n = l.current,
                    r = n?.querySelector("input")?.parentElement;
                if (null == e || null == n || null == r) return;
                eT(e, n, r);
                let a = new ResizeObserver(() => eT(e, n, r));
                return (a.observe(n), a.observe(r), () => a.disconnect());
            }, []),
            { rowRef: t, fieldRef: l });
    return (0, n.jsxs)(n.Fragment, {
        children: [
            (0, n.jsxs)(_.B, {
                gap: 8,
                children: [
                    (0, n.jsxs)("div", {
                        ref: g,
                        className: eE.S7,
                        children: [
                            (0, n.jsx)(eN, { iconURL: a, disabled: p, onChange: i, onError: f }),
                            (0, n.jsx)("div", {
                                ref: v,
                                className: eE.yD,
                                children: (0, n.jsx)(eC.k, {
                                    label: b.intl.string(x.default.GWBCF9),
                                    value: s,
                                    onChange: d,
                                    error: o,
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
            (0, n.jsx)(ek.f, {
                label: b.intl.string(x.default.ynaGa1),
                placeholder: b.intl.string(x.default["I+3UTL"]),
                value: c,
                onChange: m,
                maxLength: 400,
                disabled: p,
            }),
        ],
    });
}
var eR = l(821759),
    eI = l(838117);
function e$(e) {
    let { announce: t, onShown: l } = e,
        [a] = r.useState(t);
    return (
        r.useEffect(l, [l]),
        (0, n.jsx)(u.E, {
            variant: "body-sm/normal",
            color: "text-feedback-critical",
            role: a ? "alert" : void 0,
            children: b.intl.string(x.default["UU+oef"]),
        })
    );
}
function eB(e) {
    let { edit: t, disabled: l = !1 } = e,
        { failureKey: a, shownFailureKey: i, markFailureShown: s } = t,
        o = r.useCallback(() => {
            null != a && s(a);
        }, [a, s]);
    return null == t.checked
        ? null
        : (0, n.jsxs)(_.B, {
              gap: 8,
              children: [
                  (0, n.jsx)(O.d, {
                      label: b.intl.string(x.default.S6LZWc),
                      description: b.intl.string(x.default["rA1uk/"]),
                      checked: t.checked,
                      disabled: l || t.busy || t.saving,
                      onChange: t.setChecked,
                  }),
                  null != a ? (0, n.jsx)(e$, { announce: a !== i, onShown: o }, a) : null,
              ],
          });
}
var eD = l(407431),
    eM = l(87594),
    ez = l(805251),
    eF = l(78921),
    eL = l(689140);
function eO(e) {
    let { viewRows: t, includes: l, addableAppChannelViews: r, onAddAppChannel: a, addAppChannelDisabled: i = !1 } = e;
    if (0 === t.length && 0 === l.length) return null;
    let s = t.filter((e) => e.missing);
    return (0, n.jsxs)(n.Fragment, {
        children: [
            (0, n.jsxs)(eG, {
                children: [
                    t.map((e) =>
                        (0, n.jsx)(
                            eU,
                            {
                                row: e,
                                onAddAppChannel: null != a && r?.has(e.view) ? a : void 0,
                                addAppChannelDisabled: i,
                            },
                            `view:${e.view}`,
                        ),
                    ),
                    l.map((e) => (0, n.jsx)(eW, { icon: eF.P[e.icon], label: e.label, isNew: e.isNew }, e.key)),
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
function eG(e) {
    let { children: t } = e;
    return (0, n.jsx)("ul", { className: eL.Ge, children: t });
}
function eU(e) {
    let { row: t, onAddAppChannel: l, addAppChannelDisabled: r } = e;
    return t.missing
        ? (0, n.jsx)(eW, {
              icon: R.AppsIcon,
              label: b.intl.formatToPlainString(x.default.qRfT8T, { view: t.name }),
              invalid: !0,
              detail: t.channels.map((e) => `#${e}`).join(", "),
          })
        : 0 === t.channels.length
          ? (0, n.jsx)(eW, {
                icon: R.AppsIcon,
                label: t.name,
                action:
                    null != l
                        ? (0, n.jsx)(f.$, {
                              type: "button",
                              variant: "secondary",
                              size: "sm",
                              text: b.intl.string(x.default["3g7BVY"]),
                              "aria-label": b.intl.formatToPlainString(x.default.hO48cB, { view: t.name }),
                              disabled: r,
                              onClick: () => l(t),
                          })
                        : void 0,
            })
          : (0, n.jsx)(eW, {
                icon: R.AppsIcon,
                label: t.channels.join(", "),
                kind: b.intl.string(x.default.xI4N6Q),
                isNew: t.createsChannel,
            });
}
function eW(e) {
    let { icon: t, label: l, isNew: r = !1, invalid: a = !1, kind: i, detail: s, action: o } = e;
    return (0, n.jsxs)("li", {
        className: eL.nM,
        children: [
            (0, n.jsx)(t, { size: "refresh_sm", color: "currentColor", className: eL.aL, "aria-hidden": !0 }),
            (0, n.jsx)("div", {
                className: eL.xZ,
                children: (0, n.jsx)(u.E, {
                    variant: "body-md/medium",
                    color: a ? "text-feedback-critical" : "text-default",
                    lineClamp: 1,
                    children: l,
                }),
            }),
            null != i
                ? (0, n.jsx)("div", {
                      className: eL.Ji,
                      children: (0, n.jsx)(u.E, { variant: "body-xs/normal", color: "text-subtle", children: i }),
                  })
                : null,
            null != s && "" !== s
                ? (0, n.jsx)("div", {
                      className: eL.qn,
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
                      className: eL._V,
                      children: (0, n.jsx)(ez.E, { type: "new", variant: "primary" }),
                  })
                : null,
            null != o ? (0, n.jsx)("div", { className: eL.vX, children: o }) : null,
        ],
    });
}
var eV = l(734057),
    eq = l(722701),
    eH = l(811587),
    eK = l(984782);
l(647193);
var eQ = l(29790);
let eY = new Set();
function eZ(e) {
    let t,
        l,
        a,
        o,
        u,
        d,
        c,
        m,
        p,
        { project: h, rows: f, onAddAppChannel: g, addAppChannelDisabled: v } = e,
        {
            viewRows: j,
            includes: y,
            addableAppChannelViews: w,
        } = ((t = h?.id),
        (l = (0, s.bG)([eq.A], () => (null != t ? eq.A.getPublishStatus(t) : null), [t])),
        (a = l?.views ?? null),
        (o = a?.mounts.appChannels),
        (u = (0, s.cf)(
            [eV.A],
            () =>
                Object.fromEntries(
                    (o ?? []).map((e) => {
                        let { id: t } = e;
                        return [t, eV.A.getChannel(t)?.name];
                    }),
                ),
            [o],
        )),
        (c =
            null !=
            (d = r.useMemo(() => {
                if (null == h || null == l || null == a) return null;
                let e = (0, eQ.$0)(a, {
                    personal: "user" === h.install_scope,
                    live: (0, eH.lE)(l.publishState),
                    channelName: (e) => u[e],
                    buildAppChannels: l.previewAppChannels,
                });
                return (0, eQ.zw)(e, a.views, a.mounts.appChannels).map((e) => ({
                    ...e,
                    createsChannel: !1,
                    appChannels: e.appChannels.map((e) => ({ ...e, creates: !1 })),
                }));
            }, [h, l, a, u]))),
        (m = r.useMemo(() => {
            if (null == h) return [];
            let e = (0, eK.Dy)(h, l, null);
            return c ? (0, eK.Ig)(e) : e;
        }, [h, l, c])),
        (p = r.useMemo(() => {
            if (null == h || "user" === h.install_scope || null == d) return eY;
            let e = a?.newViewChannels ?? [],
                t = new Set(
                    e.map((e) => {
                        let { view: t } = e;
                        return t;
                    }),
                ),
                l = new Set(d.filter((e) => e.appChannels.length > 0).map((e) => e.view)),
                n = e.filter((e) => {
                    let { view: t } = e;
                    return !l.has(t);
                }).length;
            if (d.reduce((e, t) => e + t.appChannels.length, 0) + n >= 5) return eY;
            let r = d.filter((e) => !e.missing && 0 === e.channels.length && !t.has(e.view)).map((e) => e.view);
            return r.length > 0 ? new Set(r) : eY;
        }, [h, d, a])),
        { viewRows: d ?? [], includes: m, addableAppChannelViews: p }),
        S = j.length > 0 || y.length > 0;
    return S || null != f
        ? (0, n.jsxs)(W, {
              label: b.intl.string(x.default.UnSVli),
              children: [
                  (0, n.jsx)(eO, {
                      viewRows: j,
                      includes: y,
                      addableAppChannelViews: w,
                      onAddAppChannel: g,
                      addAppChannelDisabled: v,
                  }),
                  null != f ? (0, n.jsx)("div", { className: i()(U.Ge, S && U.$p), children: f }) : null,
              ],
          })
        : null;
}
var eJ = l(453430);
let eX = {
        project: x.default.W0eQfN,
        permissions: x.default.mfJiDj,
        app: x.default.vPbIHe,
        secrets: x.default.vDpCPU,
        linked: x.default.fBEHdq,
        database: x.default["8sBs86"],
    },
    e0 = {
        project: "project",
        permissions: "permissions",
        app: "app",
        secrets: "app",
        linked: "linked",
        database: "project",
    },
    e1 = [],
    e2 = new Set();
function e5(e) {
    let { message: t, announce: l } = e,
        [a] = r.useState(l);
    return (0, n.jsx)(u.E, {
        variant: "body-sm/normal",
        color: "text-feedback-critical",
        role: a ? "alert" : void 0,
        children: t,
    });
}
function e3(e) {
    let { errors: t, failureKey: l } = e,
        a = t.map((e) => `${l}:${e}`),
        i = a.join("\n"),
        [s, o] = r.useState({ keyList: "", keys: e1, seen: e2 });
    return (s.keyList !== i && o({ keyList: i, keys: a, seen: new Set([...s.seen, ...s.keys]) }), 0 === t.length)
        ? null
        : (0, n.jsx)("div", {
              className: eJ.jc,
              children: t.map((e, t) => (0, n.jsx)(e5, { message: e, announce: !s.seen.has(a[t]) }, a[t])),
          });
}
function e6(e, t) {
    if (null == t) return;
    let l = e.getBoundingClientRect(),
        n = t.getBoundingClientRect(),
        r = e.offsetWidth > 0 ? l.width / e.offsetWidth : 1,
        a = Number.parseFloat(getComputedStyle(e).scrollPaddingInlineStart),
        i = (Number.isNaN(a) ? 0 : a) * r;
    n.left < l.left + i
        ? (e.scrollLeft -= (l.left + i - n.left) / r)
        : n.right > l.right - i && (e.scrollLeft += (n.right - (l.right - i)) / r);
}
function e8(e) {
    let { selectedTab: t, children: l } = e,
        a = r.useRef(null);
    return (
        r.useEffect(() => {
            let e = a.current;
            null != e && e6(e, e.querySelector('[role="tab"][aria-selected="true"]'));
        }, [t]),
        (0, n.jsx)("div", { ref: a, className: eJ.OW, onFocus: (e) => e6(e.currentTarget, e.target), children: l })
    );
}
function e7(e) {
    let {
            projectId: t,
            guildId: l,
            initialTab: a,
            scopeKeys: R,
            note: I,
            notifyAgent: $,
            isPreview: B,
            onSaved: D,
            onOpenChat: M,
            onOpenDatabaseHistory: z,
            onSubmittingChange: F,
            transitionState: L,
            onClose: G,
        } = e,
        V = (0, s.bG)([k.Ay], () => k.Ay.getProject(t), [t]),
        q = (0, s.bG)([g.Ay], () => "open" === g.Ay.getConnState(t), [t]),
        H = null != V && (0, k.PV)(V),
        K = null != V && (0, k.jf)(V),
        Y = (0, J.A)(V ?? null),
        [eu, ed] = r.useState(!1),
        [ec, em] = r.useState(0);
    r.useEffect(() => {
        F?.(eu);
    }, [F, eu]);
    let ep = r.useCallback(async () => {
            eu || (await G());
        }, [G, eu]),
        eh = r.useRef(!1),
        ev = r.useCallback((e) => {
            eh.current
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
                    var l;
                    ((l = e.name),
                        (0, g.ensureConnection)(t),
                        (0, g.dv)(t, b.intl.formatToPlainString(x.default.Qzbwab, { view: l })),
                        null != M ? M() : (0, Z.A)(t),
                        G());
                });
            },
            [ev, G, M, t],
        ),
        ew = r.useCallback(() => {
            ev(() => {
                ((0, j.MP)(t, b.intl.string(x.default.Lzc5tO)), null != M ? M() : (0, Z.A)(t), G());
            });
        }, [ev, G, M, t]),
        eS = r.useCallback(() => {
            ev(() => {
                (G(),
                    null != z
                        ? z()
                        : (0, v.A)({
                              projectId: t,
                              initialTab: "database",
                              restoreDisabled: !0,
                              onRestoreVersion: () => {},
                          }));
            });
        }, [ev, G, z, t]),
        eC = (function (e, t) {
            let {
                    readOnly: l = !1,
                    locked: a = !1,
                    onAddAppChannel: i,
                } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
                {
                    iconURL: o,
                    description: d,
                    liveReload: c,
                    name: m,
                    nameError: p,
                    nameChanged: h,
                    sharingMode: f,
                    sharingOptions: g,
                    canChangeSharing: v,
                    supportsVisibility: j,
                    saving: y,
                    saveError: w,
                    canSave: S,
                    handleIconChange: C,
                    handleNameChange: A,
                    handleDescriptionChange: P,
                    handleSharingModeChange: E,
                    handleLiveReloadChange: N,
                    submit: R,
                } = (0, eM.A)(e, t, "without_collaboration", { saveTimeoutMs: 15e3 }),
                I = y || l || a,
                $ = (0, eI.AJ)(e),
                B = (function (e) {
                    let t = (0, eI.GB)(e),
                        [l, n] = r.useState(null),
                        [a, i] = r.useState(!1),
                        [s, o] = r.useState(!1);
                    null == l || null == t || t.pending || l !== t.enabled || (n(null), o(!1));
                    let u = null != t && null != l && l !== t.enabled,
                        d = s || t?.error != null,
                        [c, m] = r.useState(0),
                        p = t?.error != null,
                        [h, f] = r.useState(p);
                    h !== p && (f(p), !p || a || s || m((e) => e + 1));
                    let [g, v] = r.useState(null),
                        j = r.useCallback((e) => {
                            (n(e), o(!1));
                        }, []),
                        x = r.useCallback(async () => {
                            if (!u || null == l) return !0;
                            (i(!0), o(!1));
                            let t = await (0, eR.C$)(e, l);
                            return (i(!1), t ? n(null) : (o(!0), m((e) => e + 1)), t);
                        }, [l, u, e]);
                    return {
                        checked: null == t ? null : u ? l : t.enabled,
                        busy: t?.pending === !0,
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
                D = (0, s.bG)([k.Ay], () => k.Ay.getProject(e), [e]),
                M = r.useMemo(
                    () =>
                        g.map((e) => {
                            let { value: t, label: l } = e;
                            return { id: t, value: t, label: l };
                        }),
                    [g],
                ),
                z = j && !$,
                F = z || null != B.checked,
                L = (0, n.jsx)(T.F, {
                    forceLevel: 2,
                    children: (0, n.jsxs)("div", {
                        className: U.Mf,
                        children: [
                            l
                                ? (0, n.jsx)(u.E, {
                                      variant: "body-sm/normal",
                                      color: "text-muted",
                                      children: b.intl.string(x.default.s7VnVF),
                                  })
                                : null,
                            $ ? (0, n.jsx)(eD.A, { projectId: e }) : null,
                            (0, n.jsx)(_.B, {
                                gap: 16,
                                children: (0, n.jsx)(e_, {
                                    iconURL: o,
                                    onIconChange: C,
                                    name: m,
                                    nameError: p,
                                    onNameChange: A,
                                    description: d,
                                    onDescriptionChange: P,
                                    disabled: I,
                                }),
                            }),
                            (0, n.jsx)(eZ, { project: D, onAddAppChannel: l ? void 0 : i, addAppChannelDisabled: I }),
                            F
                                ? (0, n.jsxs)(W, {
                                      label: b.intl.string(x.default.Rdc7MC),
                                      children: [
                                          z
                                              ? (0, n.jsx)(ey.l, {
                                                    selectionMode: "single",
                                                    label: b.intl.string(x.default.jDBYrs),
                                                    options: M,
                                                    value: f ?? void 0,
                                                    disabled: I || !v,
                                                    onSelectionChange: E,
                                                    layout: "horizontal-responsive",
                                                    fullWidth: !0,
                                                    fitContent: !0,
                                                })
                                              : null,
                                          (0, n.jsx)(eB, { edit: B, disabled: l || a }),
                                      ],
                                  })
                                : null,
                            c.available
                                ? (0, n.jsx)(W, {
                                      label: b.intl.string(x.default["+HIVFh"]),
                                      children: (0, n.jsx)(O.d, {
                                          label: b.intl.string(x.default.JhM1yt),
                                          description: b.intl.string(x.default["1nbSIA"]),
                                          checked: c.checked,
                                          disabled: I,
                                          onChange: N,
                                      }),
                                  })
                                : null,
                        ],
                    }),
                }),
                G = B.saveFailed ? b.intl.string(x.default["9JPr8h"]) : null,
                V = r.useMemo(() => [...new Set([w, G].filter((e) => null != e))], [G, w]),
                q = B.submit,
                H = r.useCallback(async () => {
                    let [e, t] = await Promise.all([R(), q()]);
                    return e ?? (t ? null : "project");
                }, [R, q]);
            return {
                fields: L,
                canSave: S || (!l && B.hasEdit),
                saving: y || B.saving,
                nameChanged: h,
                saveErrors: V,
                submit: H,
            };
        })(t, V?.guild_id ?? l ?? void 0, { readOnly: !H, locked: eu, onAddAppChannel: ej }),
        ek = (function (e, t) {
            let [l, n] = r.useState(e),
                [a, i] = r.useState(P),
                [o, u] = r.useState(E),
                [d, c] = r.useState(N),
                [m, p] = r.useState(!1),
                [h, f] = r.useState(!1);
            l !== e && (n(e), i(P), u(E), c(N), p(!1), f(!1));
            let g = (0, s.bG)([k.Ay], () => k.Ay.getProject(e)?.guild_id ?? null, [e]);
            r.useEffect(() => {
                t && null != g && "unattempted" === k.Ay.getGuildProjectsFetchState(g) && (0, C.EY)(g);
            }, [t, g]);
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
                        .filter((t) => t !== e)
                        .sort(),
                [e],
            );
            (r.useEffect(() => {
                if (!t) return;
                let l = !0;
                return (
                    !(async function () {
                        try {
                            let t = await (0, A.k_)(e);
                            if (!l) return;
                            (i(t.callers), c({ live: !0 === t.live, hasPreview: t.has_preview }));
                        } catch {}
                    })(),
                    () => {
                        l = !1;
                    }
                );
            }, [e, t]),
                r.useEffect(() => {
                    if (!t || 0 === j.length) return;
                    let l = !0;
                    return (
                        !(async function () {
                            try {
                                let t = await (0, A.n9)(e, j);
                                l && u(t.targets);
                            } catch {}
                        })(),
                        () => {
                            l = !1;
                        }
                    );
                }, [e, t, j]));
            let y = (0, s.bG)([k.Ay], () => k.Ay.getProject(e), [e]),
                w = (0, s.cf)(
                    [k.Ay],
                    () =>
                        Object.fromEntries(
                            [...a, ...o].map((e) => {
                                let { project_id: t } = e;
                                return [t, k.Ay.getProject(t)];
                            }),
                        ),
                    [a, o],
                ),
                S = r.useMemo(
                    () =>
                        Object.fromEntries(
                            [...a, ...o].map((e) => {
                                let { project_id: t } = e;
                                return [
                                    t,
                                    w[t]?.name ?? b.intl.formatToPlainString(x.default.HHCa93, { projectId: t }),
                                ];
                            }),
                        ),
                    [a, w, o],
                ),
                T = r.useCallback(
                    async (t, l) => {
                        (p(!1), f(!1));
                        try {
                            await (0, A.Ol)(e, t, { build: l });
                        } catch {
                            return (v.current === e && p(!0), !1);
                        }
                        return (
                            v.current !== e ||
                            (f(!0), i((e) => e.map((e) => (e.project_id === t ? { ...e, build: l } : e))), !0)
                        );
                    },
                    [e],
                ),
                _ = r.useCallback(
                    async (t) => {
                        (p(!1), f(!1));
                        try {
                            await (0, A.pc)(e, t);
                        } catch {
                            return (v.current === e && p(!0), !1);
                        }
                        return v.current !== e || (f(!0), i((e) => e.filter((e) => e.project_id !== t)), !0);
                    },
                    [e],
                ),
                R = r.useCallback(
                    async (t, l) => {
                        (p(!1), f(!1));
                        try {
                            await (0, A.Ol)(t, e, { build: l });
                        } catch {
                            return (v.current === e && p(!0), !1);
                        }
                        return (
                            v.current !== e ||
                            (f(!0), u((e) => e.map((e) => (e.project_id === t ? { ...e, build: l } : e))), !0)
                        );
                    },
                    [e],
                ),
                I = r.useCallback(
                    async (t) => {
                        (p(!1), f(!1));
                        try {
                            await (0, A.pc)(t, e);
                        } catch {
                            return (v.current === e && p(!0), !1);
                        }
                        return v.current !== e || (f(!0), u((e) => e.filter((e) => e.project_id !== t)), !0);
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
                projects: w,
                names: S,
                failed: m,
                saved: h,
                setBuild: T,
                remove: _,
                setTargetBuild: R,
                removeTarget: I,
            };
        })(t, K),
        eA = (function (e, t) {
            let [l, n] = r.useState({}),
                [a, i] = r.useState({}),
                [s, o] = r.useState(w),
                [u, d] = r.useState(w),
                [c, m] = r.useState(!1),
                [p, h] = r.useState({}),
                { callers: f, targets: g, setBuild: v, remove: j, setTargetBuild: x, removeTarget: b } = e,
                C = f.flatMap((e) => {
                    let { project_id: t, build: n } = e,
                        r = l[t];
                    return s.has(t) || null == r || r === n ? [] : [{ key: `c:${t}`, id: t, side: "caller", edit: r }];
                }),
                k = f
                    .filter((e) => {
                        let { project_id: t } = e;
                        return s.has(t);
                    })
                    .map((e) => {
                        let { project_id: t } = e;
                        return { key: `c:${t}`, id: t, side: "caller", edit: "remove" };
                    }),
                A = g.flatMap((e) => {
                    let { project_id: t, build: l } = e,
                        n = a[t];
                    return u.has(t) || null == n || n === l ? [] : [{ key: `t:${t}`, id: t, side: "target", edit: n }];
                }),
                P = g
                    .filter((e) => {
                        let { project_id: t } = e;
                        return u.has(t);
                    })
                    .map((e) => {
                        let { project_id: t } = e;
                        return { key: `t:${t}`, id: t, side: "target", edit: "remove" };
                    }),
                E = [...C, ...k, ...A, ...P],
                N = t && E.length > 0,
                T = Object.fromEntries(
                    E.map((e) => {
                        let { key: t, edit: l } = e;
                        return [t, l];
                    }),
                ),
                _ = Object.entries(p).some((e) => {
                    let [t, l] = e;
                    return T[t] === l;
                }),
                R = r.useMemo(
                    () => ({
                        ...e,
                        failed: _,
                        callers: f.map((e) => {
                            let t = l[e.project_id];
                            return null == t ? e : { ...e, build: t };
                        }),
                        targets: g.map((e) => {
                            let t = a[e.project_id];
                            return null == t ? e : { ...e, build: t };
                        }),
                        setBuild: (e, t) => {
                            let l = f.find((t) => t.project_id === e)?.build;
                            return (
                                n((n) => {
                                    let { [e]: r, ...a } = n;
                                    return t === l ? a : { ...a, [e]: t };
                                }),
                                h((t) => S(t, `c:${e}`)),
                                Promise.resolve(!0)
                            );
                        },
                        remove: (e) => (o((t) => new Set(t).add(e)), h((t) => S(t, `c:${e}`)), Promise.resolve(!0)),
                        ...(null != x
                            ? {
                                  setTargetBuild: (e, t) => {
                                      let l = g.find((t) => t.project_id === e)?.build;
                                      return (
                                          i((n) => {
                                              let { [e]: r, ...a } = n;
                                              return t === l ? a : { ...a, [e]: t };
                                          }),
                                          h((t) => S(t, `t:${e}`)),
                                          Promise.resolve(!0)
                                      );
                                  },
                              }
                            : {}),
                        ...(null != b
                            ? {
                                  removeTarget: (e) => (
                                      d((t) => new Set(t).add(e)),
                                      h((t) => S(t, `t:${e}`)),
                                      Promise.resolve(!0)
                                  ),
                              }
                            : {}),
                    }),
                    [l, f, _, e, b, x, a, g],
                ),
                I = r.useCallback((e) => {
                    (o((t) => {
                        let l = new Set(t);
                        return (l.delete(e), l);
                    }),
                        h((t) => S(t, `c:${e}`)));
                }, []);
            return {
                view: R,
                removals: s,
                undoRemove: I,
                targetRemovals: u,
                undoRemoveTarget: r.useCallback((e) => {
                    (d((t) => {
                        let l = new Set(t);
                        return (l.delete(e), l);
                    }),
                        h((t) => S(t, `t:${e}`)));
                }, []),
                hasEdits: N,
                saving: c,
                submit: async function () {
                    if (!N) return !0;
                    function e(e) {
                        let { key: t, id: l, side: r, edit: a } = e;
                        ("caller" === r
                            ? "remove" === a
                                ? o((e) => new Set([...e].filter((e) => e !== l)))
                                : n((e) => (e[l] === a ? S(e, l) : e))
                            : "remove" === a
                              ? d((e) => new Set([...e].filter((e) => e !== l)))
                              : i((e) => (e[l] === a ? S(e, l) : e)),
                            h((e) => (e[t] === a ? S(e, t) : e)));
                    }
                    (m(!0), h({}));
                    try {
                        let t = await Promise.all(
                            E.map(async function (t) {
                                let l =
                                        "caller" === t.side
                                            ? "remove" === t.edit
                                                ? j(t.id)
                                                : v(t.id, t.edit)
                                            : "remove" === t.edit
                                              ? (b?.(t.id) ?? Promise.resolve(!1))
                                              : (x?.(t.id, t.edit) ?? Promise.resolve(!1)),
                                    n = await (0, y.W)(l);
                                return n.answered
                                    ? (n.value && e(t), n.value)
                                    : ((0, y.a)(l, (l) => {
                                          l && e(t);
                                      }),
                                      !1);
                            }),
                        );
                        return (
                            h(
                                Object.fromEntries(
                                    E.filter((e, l) => !t[l]).map((e) => {
                                        let { key: t, edit: l } = e;
                                        return [t, l];
                                    }),
                                ),
                            ),
                            t.every(Boolean)
                        );
                    } finally {
                        m(!1);
                    }
                },
            };
        })(ek, K),
        eP = (function (e) {
            let {
                    guildId: t,
                    requested: l,
                    approved: n,
                    unread: a,
                } = (0, s.cf)(
                    [k.Ay],
                    () => {
                        let t = k.Ay.getProject(e),
                            l = k.Ay.getIntegrationStatus(e);
                        return {
                            guildId: t?.install_scope === "guild" ? (t.guild_id ?? null) : null,
                            requested: l?.approvable_bot_permissions ?? null,
                            approved: l?.approved_bot_permissions ?? null,
                            unread: null != t && null == l,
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
                    [k.Ay, en.A, el.A, er.A],
                    () => {
                        let l = null == t ? null : en.A.getGuild(t),
                            n = k.Ay.getProject(e);
                        return {
                            serverName: l?.name ?? "",
                            canChange: null != l && null != n && er.A.can(es.xBc.MANAGE_GUILD, l) && (0, ea.k5)(n, l),
                            heldFlags: null == l ? null : er.A.getGuildPermissions(l),
                            everyoneFlags: null == l ? null : (el.A.getRole(l.id, (0, et.af)(l))?.permissions ?? null),
                        };
                    },
                    [t, e],
                );
            r.useEffect(() => {
                a &&
                    (async function () {
                        try {
                            await (0, C.U1)(e);
                        } catch {}
                    })();
            }, [e, a]);
            let c = r.useMemo(() => {
                    if (null == l || null == n) return null;
                    let e = ee.iu(l),
                        t = ee.iu(n),
                        r = ee.kg(e, t).toString();
                    return (0, ei.V6)(r).map((l) => {
                        let { permission: n, name: r } = l,
                            a = ee.iu(n);
                        return {
                            permission: n,
                            name: r,
                            allowed: ee.zy(t, a),
                            requested: ee.zy(e, a),
                            held: null != u && ee.zy(u, a),
                            everyoneHas: null != d && (ee.zy(d, a) || ee.zy(d, es.xBc.ADMINISTRATOR)),
                        };
                    });
                }, [l, n, u, d]),
                [m, p] = r.useState(null),
                [h, f] = r.useState(!1),
                g = r.useCallback(
                    async (t, l) => {
                        (p(t), f(!1));
                        try {
                            await (0, C.tp)(e, l ? { allow: t } : { deny: t });
                        } catch {
                            f(!0);
                        } finally {
                            p(null);
                        }
                    },
                    [e],
                );
            return (0, s.bG)([k.Ay], () => null != k.Ay.getProject(e), [e]) && null != t && null != c
                ? { settings: c, serverName: i, canChange: o, changing: m, failed: h, setAllowed: g }
                : null;
        })(t),
        eE = (function (e, t) {
            let l = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
                [n, a] = r.useState({}),
                [i, s] = r.useState(!1),
                [o, u] = r.useState(!1),
                d = r.useRef(0),
                c = r.useMemo(
                    () =>
                        null != t && t.canChange
                            ? t.settings.flatMap((e) => {
                                  let { permission: t, allowed: l, held: r } = e,
                                      a = n[t];
                                  return r && null != a && a !== l ? [{ permission: t, allowed: a }] : [];
                              })
                            : [],
                    [n, t],
                ),
                m = t?.settings,
                p = r.useCallback(
                    (e, t) => {
                        let l = m?.find((t) => t.permission === e)?.allowed;
                        (a((n) => {
                            let { [e]: r, ...a } = n;
                            return t === l ? a : { ...a, [e]: t };
                        }),
                            u(!1));
                    },
                    [m],
                ),
                h = r.useMemo(
                    () =>
                        null == t
                            ? null
                            : {
                                  ...t,
                                  settings: t.settings.map((e) => {
                                      let t = n[e.permission];
                                      return null == t || t === e.allowed ? e : { ...e, allowed: t };
                                  }),
                                  changing: i || l ? (c[0]?.permission ?? "saving") : t.changing,
                                  failed: o || t.failed,
                                  setAllowed: p,
                              },
                    [c, n, o, l, t, i, p],
                ),
                f = r.useCallback(async () => {
                    if (0 === c.length) return !0;
                    let t = (e) =>
                        c
                            .filter((t) => t.allowed === e)
                            .reduce((e, t) => ee.WQ(e, ee.iu(t.permission)), ee.BY)
                            .toString();
                    (s(!0), u(!1));
                    let l = ++d.current,
                        r = (0, C.tp)(e, { allow: t(!0), deny: t(!1) });
                    try {
                        if (!(await (0, y.W)(r)).answered)
                            return (
                                (0, y.a)(r, () => {
                                    d.current === l && (a((e) => (e === n ? {} : e)), u(!1));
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
            return { view: h, hasEdits: c.length > 0, saving: i, submit: f };
        })(t, eP, eu),
        eN = eE.view,
        [eT, e$] = r.useState(null);
    return (0, n.jsx)(eg.A, {
        projectId: t,
        scopeKeys: R,
        note: I,
        notifyAgent: $,
        isPreview: B,
        onSaved: D,
        locked: eu,
        saveTimeoutMs: 15e3,
        children: (e) => {
            let l,
                r = [];
            (null != V && r.push("project"),
                null != eN && eN.settings.length > 0 && r.push("permissions"),
                e.loaded && e.valueCount > 0 && r.push("app"),
                e.secretCount > 0 && r.push("secrets"),
                (K || ek.callers.length > 0 || ek.targets.length > 0) && r.push("linked"),
                K && r.push("database"));
            let s = [eT, a].find((e) => null != e && r.includes(e)) ?? r[0],
                o = e.isScoped,
                g = eu || (H && eC.saving) || e.saving || eE.saving || eA.saving,
                v = {
                    appCanSave: e.canSave,
                    projectCanSave: !o && H && eC.canSave,
                    permissionsCanSave: !o && eE.hasEdits,
                    linkedCanSave: !o && eA.hasEdits,
                },
                j = (function (e) {
                    let {
                        appCanSave: t,
                        appInvalid: l,
                        projectCanSave: n,
                        permissionsCanSave: r = !1,
                        linkedCanSave: a = !1,
                    } = e;
                    return !l && (t || n || r || a);
                })({ ...v, appInvalid: e.invalid });
            eh.current = Object.values(v).some(Boolean);
            let y = {
                    project: !o && H ? eC.saveErrors : e1,
                    permissions: o || eN?.failed !== !0 ? e1 : [b.intl.string(x.default["e/Ront"])],
                    app: null != e.saveError ? [e.saveError] : e1,
                    linked: !o && eA.view.failed ? [b.intl.string(x.default.dIEOrl)] : e1,
                },
                w = o ? "app" : null != s ? e0[s] : null;
            function S(l) {
                switch (l) {
                    case "project":
                        return eC.fields;
                    case "permissions":
                        return null != eN ? (0, n.jsx)(eo, { permissions: eN }) : null;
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
                            onConnectApp: K ? ew : void 0,
                            onOpenSettings: (e) =>
                                ev(() => {
                                    (G(), (0, eb.A)(e, { initialTab: "linked" }));
                                }),
                        });
                    case "database":
                        return (0, n.jsx)(ef, {
                            projectId: t,
                            hasPreview: ek.hasPreview,
                            isLive: Y || ek.live,
                            hasConnectedApps: ek.callers.length > 0 || ek.targets.length > 0,
                            disabled: g,
                            onManageBackups: eS,
                            onOpenConnectedApps: () => e$("linked"),
                        });
                }
            }
            let C = o ? (0, X.OF)(V?.name) : b.intl.string(x.default.I2XSKe);
            return (
                (l = o
                    ? e.fields
                    : null == s
                      ? q
                          ? (0, n.jsx)(u.E, {
                                variant: "body-sm/normal",
                                color: "text-muted",
                                children: b.intl.string(x.default.lJJayk),
                            })
                          : (0, n.jsx)("div", { className: eJ.Lq, children: (0, n.jsx)(d.y, {}) })
                      : r.length < 2
                        ? S(s)
                        : (0, n.jsx)(c.V.Panel, {
                              id: s,
                              className: eJ.SZ,
                              "aria-label": b.intl.string(eX[s]),
                              children: S(s),
                          })),
                (0, n.jsx)("form", {
                    onSubmit: async function (t) {
                        let l;
                        if ((t.preventDefault(), !j || g)) {
                            e.invalid && r.includes("app") && e$("app");
                            return;
                        }
                        (ed(!0), em((e) => e + 1));
                        try {
                            l = await (async function (e) {
                                let {
                                    appInvalid: t,
                                    submitApp: l,
                                    submitProject: n,
                                    submitPermissions: r = null,
                                    submitLinked: a = null,
                                } = e;
                                if (t) return { saved: !1, failedTab: "app" };
                                let [i, s, o, u] = await Promise.all([n?.() ?? null, r?.() ?? !0, l(), a?.() ?? !0]);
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
                                submitProject: o || !H ? null : eC.submit,
                                submitPermissions: o ? null : eE.submit,
                                submitLinked: o ? null : eA.submit,
                            });
                        } catch (e) {
                            throw (ed(!1), e);
                        }
                        if (l.saved) return void (await G());
                        ed(!1);
                        let n = l.failedTab;
                        "app" === n
                            ? "secrets" !== s && e$(r.includes("app") ? "app" : "secrets")
                            : e$("permissions" === n || "linked" === n ? n : "project");
                    },
                    noValidate: o,
                    children: (0, n.jsx)(m.d, {
                        transitionState: L,
                        onClose: ep,
                        "aria-label": C,
                        size: "lg",
                        children: (0, n.jsx)("div", {
                            className: i()(eJ.Zp, { [eJ.Kb]: !o }),
                            children: (0, n.jsxs)("div", {
                                className: eJ.iW,
                                children: [
                                    (0, n.jsxs)("div", {
                                        className: eJ.wx,
                                        children: [
                                            (0, n.jsxs)("div", {
                                                className: eJ.DD,
                                                children: [
                                                    (0, n.jsx)(p.D, {
                                                        variant: "heading-lg/medium",
                                                        color: "text-strong",
                                                        children: C,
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
                                            (0, n.jsx)(h.s_, {}),
                                        ],
                                    }),
                                    !o && null != s && r.length >= 2
                                        ? (0, n.jsx)(e8, {
                                              selectedTab: s,
                                              children: (0, n.jsx)(c.V, {
                                                  className: eJ.$H,
                                                  selectedItem: s,
                                                  type: "top",
                                                  onItemSelect: e$,
                                                  "aria-label": b.intl.string(x.default["2dtUiI"]),
                                                  children: r.map((e) =>
                                                      (0, n.jsx)(
                                                          c.V.Item,
                                                          { id: e, children: b.intl.string(eX[e]) },
                                                          e,
                                                      ),
                                                  ),
                                              }),
                                          })
                                        : null,
                                    (0, n.jsx)(ex, { className: eJ.rf, children: l }, o ? "scoped" : s),
                                    (0, n.jsxs)("footer", {
                                        className: eJ.qr,
                                        children: [
                                            (0, n.jsx)(e3, { errors: null != w ? y[w] : e1, failureKey: `${ec}:${w}` }),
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
                                                className: o ? eJ.o1 : eJ.Xu,
                                                children: [
                                                    (0, n.jsx)(f.$, {
                                                        text: b.intl.string(o ? b.t["ETE/oC"] : b.t.cpT0Cq),
                                                        variant: "secondary",
                                                        onClick: G,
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
