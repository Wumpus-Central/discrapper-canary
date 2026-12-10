l.d(n, { default: () => e8 });
var i = l(477900),
    a = l(582128),
    t = l(503698),
    s = l.n(t),
    r = l(855986),
    o = l(331322),
    c = l(834730),
    d = l(234103),
    u = l(696208),
    m = l(231723),
    h = l(858899),
    x = l(866665),
    g = l(408278),
    p = l(972213),
    v = l(430690),
    f = l(43990),
    j = l(123292),
    b = l(596556),
    N = l(258576),
    y = l(792996);
function C(e) {
    return (0, b.dv)(e, y.intl.string(N.default.tMXUiV));
}
function I(e) {
    return (0, b.dv)(e, y.intl.string(N.default["hOg/Uu"]));
}
var E = l(260498),
    w = l(959508),
    A = l(912561),
    S = l(868193),
    P = l(738604),
    k = l(495273),
    L = l(317525),
    R = l(71393),
    G = l(576705),
    U = l(287809),
    _ = l(961553),
    D = l(838117),
    F = l(233470),
    T = l(426035),
    z = l(277085),
    M = l(29790),
    W = l(782909),
    V = l(722701),
    $ = l(814662),
    O = l(984782);
let Y = [];
var q = l(621709),
    Q = l(652215),
    B = l(156150),
    X = l(140735),
    H = l(534514),
    K = l(844222),
    Z = l(717421),
    J = l(765178),
    ee = l(34011),
    en = l(631030),
    el = l(827656),
    ei = l(635100),
    ea = l(407431);
l(951178);
var et = l(104299),
    es = l(289873),
    er = l(939249),
    eo = l(750943),
    ec = l(307301),
    ed = l(515718),
    eu = l(688954),
    em = l(463660),
    eh = l(265872),
    ex = l(165862),
    eg = l(477782),
    ep = l(95635),
    ev = l(152367),
    ef = l(191023),
    ej = l(946274),
    eb = l(535466),
    eN = l(502914);
function ey(e) {
    let {
            navId: n,
            label: t,
            onUpload: s,
            onConjure: r,
            onScreenshot: o,
            targetClassName: c,
            align: d = "left",
            children: u,
        } = e,
        [m, x] = a.useState(!1),
        g = a.useRef(null),
        p = a.useRef(null),
        v = a.useCallback(() => x(!1), []);
    return (0, i.jsxs)(i.Fragment, {
        children: [
            (0, i.jsx)(eh.Y, {
                targetElementRef: g,
                shouldShow: m,
                onRequestClose: v,
                position: "bottom",
                align: d,
                animation: eh.Y.Animation.NONE,
                renderPopout: (e) => {
                    let { closePopout: l } = e;
                    return (0, i.jsxs)(ex.W, {
                        navId: n,
                        "aria-label": t,
                        onClose: l,
                        onSelect: l,
                        children: [
                            (0, i.jsx)(eg.Dr, {
                                id: `${n}-upload`,
                                label: y.intl.string(y.t["MsUY/S"]),
                                iconLeft: ep.UploadIcon,
                                leadingAccessory: { type: "icon", icon: ep.UploadIcon },
                                action: () => {
                                    (v(), p.current?.activateUploadDialogue());
                                },
                            }),
                            (0, i.jsx)(eg.Dr, {
                                id: `${n}-conjure`,
                                label: y.intl.string(N.default.vrKnie),
                                iconLeft: ev.MagicWandIcon,
                                leadingAccessory: { type: "icon", icon: ev.MagicWandIcon },
                                action: () => {
                                    (v(), r());
                                },
                            }),
                            null != o
                                ? (0, i.jsx)(eg.Dr, {
                                      id: `${n}-screenshot`,
                                      label: y.intl.string(N.default.oNaz83),
                                      iconLeft: ef.ImageIcon,
                                      leadingAccessory: { type: "icon", icon: ef.ImageIcon },
                                      action: () => {
                                          (v(), o());
                                      },
                                  })
                                : null,
                        ],
                    });
                },
                children: () => (0, i.jsx)("div", { ref: g, className: c, children: u(() => x((e) => !e)) }),
            }),
            (0, i.jsx)(ej.Ay, {
                ref: p,
                className: eN.Fg,
                multiple: !1,
                filters: [{ name: y.intl.string(y.t["Sp2NF+"]), extensions: eb.En }],
                maxFileSizeBytes: eb.Q0,
                onChange: (e, n) => {
                    eb.tr.has(n.type)
                        ? s(e)
                        : (async function () {
                              let { openUploadError: e } = await Promise.resolve().then(l.bind(l, 23658));
                              e({ title: y.intl.string(y.t["0egKg3"]), help: y.intl.string(N.default.TWrjpi) });
                          })();
                },
                onFileSizeError: () => (0, h.P0)({ text: y.intl.string(N.default.ZTAAMc), variant: "critical" }),
                "aria-hidden": !0,
            }),
        ],
    });
}
function eC(e) {
    let { projectId: n, coverURL: l, className: t, onUpload: o, onConjure: d, onScreenshot: u } = e,
        m = (0, r.bG)([E.Ay], () => {
            let e = E.Ay.getProject(n);
            return null != e && (0, E.jf)(e) && E.Ay.getIntegrationStatus(n)?.has_activity === !0;
        }),
        [x, g] = a.useState(!1),
        p = a.useCallback(async () => {
            g(!0);
            try {
                let e = await (async function (e) {
                    let n = await (0, em.jb)(e),
                        l = await (0, eu.h)(e, "/agent/cover-screenshot", null == n ? {} : { query: { id: n } });
                    if (404 === l.status) return null;
                    if (!l.ok) throw Error(`cover screenshot failed (${l.status})`);
                    return (0, ed.We)(await l.blob());
                })(n);
                null != e ? u(e) : (0, h.P0)({ text: y.intl.string(N.default.KW9Lbz), variant: "critical" });
            } catch {
                (0, h.P0)({ text: y.intl.string(N.default["/SoEe4"]), variant: "critical" });
            } finally {
                g(!1);
            }
        }, [n, u]),
        v = y.intl.string(null != l ? N.default.hWGi2y : N.default.HX14dX),
        f = x
            ? (0, i.jsx)("span", {
                  className: eN.FG,
                  children: (0, i.jsx)(es.y, { type: es.t.SPINNING_CIRCLE_SIMPLE }),
              })
            : null;
    return (0, i.jsx)(ey, {
        navId: "conjure-app-cover",
        label: v,
        onUpload: o,
        onConjure: d,
        onScreenshot: m ? p : void 0,
        targetClassName: eN.zt,
        align: "right",
        children: (e) =>
            null != l
                ? (0, i.jsxs)(er.D, {
                      className: s()(t, eN.cV),
                      "aria-label": v,
                      "aria-haspopup": "menu",
                      "aria-busy": x,
                      onClick: x ? void 0 : e,
                      children: [
                          (0, i.jsx)("img", { className: eN.N4, src: l, alt: "" }),
                          (0, i.jsx)("span", {
                              className: eN.E7,
                              "aria-hidden": !0,
                              children: (0, i.jsx)(eo.ImagePlusIcon, { size: "md", color: "currentColor" }),
                          }),
                          f,
                      ],
                  })
                : (0, i.jsx)(er.D, {
                      className: s()(t, eN.cV, eN.bl),
                      "aria-haspopup": "menu",
                      "aria-busy": x,
                      onClick: x ? void 0 : e,
                      children: x
                          ? f
                          : (0, i.jsxs)("span", {
                                className: eN.HF,
                                children: [
                                    (0, i.jsx)(ec.PlusSmallIcon, {
                                        size: "sm",
                                        color: "currentColor",
                                        "aria-hidden": !0,
                                    }),
                                    (0, i.jsx)(c.E, {
                                        tag: "span",
                                        variant: "body-md/medium",
                                        color: "none",
                                        children: v,
                                    }),
                                ],
                            }),
                  }),
    });
}
function eI(e) {
    let { iconURL: n, onUpload: l, onConjure: a, fill: t = !1 } = e;
    return (0, i.jsx)("div", {
        className: s()(eN.My, { [eN.GS]: t }),
        children: (0, i.jsx)(ey, {
            navId: "conjure-app-icon",
            label: y.intl.string(y.t["6yrpFR"]),
            onUpload: l,
            onConjure: a,
            targetClassName: eN.aC,
            children: (e) => (0, i.jsx)(eE, { iconURL: n, onClick: e }),
        }),
    });
}
function eE(e) {
    let { iconURL: n, onClick: l } = e;
    return null != n
        ? (0, i.jsxs)(er.D, {
              className: eN.gb,
              "aria-label": y.intl.string(y.t["6yrpFR"]),
              "aria-haspopup": "menu",
              onClick: l,
              children: [
                  (0, i.jsx)("img", { className: eN.Dp, src: n, alt: "" }),
                  (0, i.jsx)("span", {
                      className: eN.E7,
                      "aria-hidden": !0,
                      children: (0, i.jsx)(eo.ImagePlusIcon, { size: "xs", color: "currentColor" }),
                  }),
              ],
          })
        : (0, i.jsx)(er.D, {
              className: s()(eN.gb, eN.YX),
              "aria-label": y.intl.string(y.t["MsUY/S"]),
              "aria-haspopup": "menu",
              onClick: l,
              children: (0, i.jsx)(eo.ImagePlusIcon, { size: "md", color: "currentColor" }),
          });
}
var ew = l(31300),
    eA = l(983851),
    eS = l(901117),
    eP = l(231483),
    ek = l(143129),
    eL = l(323384),
    eR = l(805251),
    eG = l(559106),
    eU = l(715482),
    e_ = l(885574),
    eD = l(981161);
function eF(e) {
    let { label: n, labelId: l, info: a, children: t } = e;
    return (0, i.jsxs)("div", {
        className: eD.nM,
        children: [
            (0, i.jsxs)("div", {
                className: eD.Pf,
                children: [
                    (0, i.jsx)(c.E, {
                        id: l,
                        variant: "body-sm/medium",
                        color: "text-subtle",
                        "aria-hidden": null == l,
                        children: n,
                    }),
                    null != a
                        ? (0, i.jsx)(x.m, {
                              text: a,
                              asContainer: !0,
                              ariaHidden: !0,
                              children: (0, i.jsx)(eG.vN, {
                                  children: (0, i.jsx)("span", {
                                      className: eD.pq,
                                      role: "img",
                                      "aria-label": a,
                                      tabIndex: 0,
                                      children: (0, i.jsx)(e_.CircleInformationIcon, {
                                          size: "xxs",
                                          color: "currentColor",
                                      }),
                                  }),
                              }),
                          })
                        : null,
                ],
            }),
            t,
        ],
    });
}
function eT(e) {
    let {
            navId: n,
            label: l,
            info: t,
            options: s,
            value: r,
            onChange: o,
            readOnly: d = !1,
            valueUnknown: u = !1,
            disabled: m,
        } = e,
        [h, x] = a.useState(!1),
        g = a.useRef(null);
    function p() {
        (h && g.current?.focus({ preventScroll: !0 }), x(!1));
    }
    let v = a.useId(),
        f = a.useId(),
        j = s.find((e) => e.value === r);
    if (null == j && !u) return null;
    let b = d || m;
    return (0, i.jsx)(eF, {
        label: l,
        labelId: v,
        info: t,
        children: (0, i.jsx)(eh.Y, {
            targetElementRef: g,
            shouldShow: h && !b,
            onRequestClose: p,
            position: "bottom",
            align: "right",
            animation: eh.Y.Animation.NONE,
            renderPopout: (e) => {
                let { closePopout: a } = e;
                return (0, i.jsx)(ex.W, {
                    navId: n,
                    "aria-label": l,
                    onClose: a,
                    onSelect: a,
                    children: s.map((e) =>
                        (0, i.jsx)(
                            eg.iD,
                            {
                                id: `${n}-${e.id}`,
                                group: n,
                                label: e.label,
                                checked: e.value === r,
                                action: () => {
                                    (p(), o(e.value));
                                },
                            },
                            e.id,
                        ),
                    ),
                });
            },
            children: (e, n) => {
                let { onClick: l, ...a } = e,
                    { isShown: t } = n;
                return (0, i.jsx)(eG.vN, {
                    children: (0, i.jsxs)("button", {
                        ...a,
                        ref: g,
                        type: "button",
                        className: eD.hZ,
                        "aria-labelledby": `${v} ${f}`,
                        "aria-haspopup": "menu",
                        "aria-expanded": t,
                        disabled: b,
                        onClick: () => x((e) => !e),
                        children: [
                            (0, i.jsx)(c.E, {
                                id: f,
                                tag: "span",
                                variant: "body-sm/medium",
                                color: "none",
                                lineClamp: 1,
                                children: j?.label,
                            }),
                            d
                                ? null
                                : (0, i.jsx)(eU.ChevronLargeDownIcon, {
                                      size: "xs",
                                      color: "currentColor",
                                      className: eD.ai,
                                  }),
                        ],
                    }),
                });
            },
        }),
    });
}
function ez(e) {
    let { remix: n, disabled: l } = e,
        { options: t, value: s, setValue: r, canChange: d, loading: u, loadFailed: m, reload: h } = n,
        x = a.useMemo(() => t.map((e) => ({ id: e.value, label: e.label, value: e.value })), [t]);
    return null != s || u || m
        ? (0, i.jsxs)(i.Fragment, {
              children: [
                  (0, i.jsx)(eT, {
                      navId: "conjure-publish-remix",
                      label: y.intl.string(N.default["Z/NFcQ"]),
                      info: y.intl.string(N.default["PuID+v"]),
                      options: x,
                      value: s,
                      valueUnknown: null == s,
                      onChange: r,
                      readOnly: !d,
                      disabled: l,
                  }),
                  m
                      ? (0, i.jsxs)(o.B, {
                            direction: "horizontal",
                            gap: 8,
                            align: "center",
                            children: [
                                (0, i.jsx)(c.E, {
                                    variant: "body-sm/normal",
                                    color: "text-feedback-critical",
                                    children: y.intl.string(N.default["0e9nOP"]),
                                }),
                                (0, i.jsx)(f.$, {
                                    variant: "secondary",
                                    size: "sm",
                                    text: y.intl.string(y.t["5911Lb"]),
                                    disabled: l,
                                    onClick: h,
                                }),
                            ],
                        })
                      : null,
              ],
          })
        : null;
}
var eM = l(78921),
    eW = l(229171);
let eV = { screen_capture: ew.ScreenIcon, connect_user_to_voice: eA.VoiceNormalIcon };
function e$(e) {
    let { review: n } = e,
        { appChannelsPrivate: l, placement: a } = n,
        t = a?.rows ?? [],
        s = t.filter((e) => e.missing);
    return (0, i.jsxs)(i.Fragment, {
        children: [
            t.length > 0 || n.includes.length > 0
                ? (0, i.jsxs)("section", {
                      className: eW.uW,
                      children: [
                          (0, i.jsx)(c.E, {
                              variant: "body-sm/medium",
                              color: "text-subtle",
                              children: y.intl.string(n.personal ? N.default.BqNMms : N.default.URZXGf),
                          }),
                          (0, i.jsxs)("ul", {
                              className: eW.Ge,
                              children: [
                                  t.map((e) => (0, i.jsx)(eq, { row: e }, `view:${e.view}`)),
                                  n.includes.map((e) =>
                                      (0, i.jsx)(
                                          eQ,
                                          {
                                              icon:
                                                  "app_channel" === e.icon && e.creates && l?.isPrivate === !0
                                                      ? eS.AppsLockIcon
                                                      : eM.P[e.icon],
                                              label: e.label,
                                              isNew: e.isNew,
                                          },
                                          e.key,
                                      ),
                                  ),
                              ],
                          }),
                          a?.appChannelsLimitCaption != null
                              ? (0, i.jsx)(c.E, {
                                    variant: "body-xs/normal",
                                    color: "text-feedback-warning",
                                    children: a.appChannelsLimitCaption,
                                })
                              : null,
                          s.length > 0
                              ? (0, i.jsx)(c.E, {
                                    variant: "body-sm/normal",
                                    color: "text-feedback-critical",
                                    role: "alert",
                                    children: y.intl.formatToPlainString(N.default.Z36A4Q, {
                                        views: s.map((e) => e.name).join(", "),
                                    }),
                                })
                              : null,
                      ],
                  })
                : null,
            n.botPermissions.length > 0
                ? (0, i.jsxs)("section", {
                      className: eW.uW,
                      children: [
                          (0, i.jsx)(c.E, {
                              variant: "body-sm/medium",
                              color: "text-subtle",
                              children: y.intl.string(N.default.pPFwQW),
                          }),
                          (0, i.jsx)("ul", {
                              className: eW.Ge,
                              children: n.botPermissions.map((e) =>
                                  (0, i.jsx)(eQ, { icon: eP.ShieldIcon, label: e }, e),
                              ),
                          }),
                      ],
                  })
                : null,
            n.devicePermissions.length > 0
                ? (0, i.jsxs)("section", {
                      className: eW.uW,
                      children: [
                          (0, i.jsx)(c.E, {
                              variant: "body-sm/medium",
                              color: "text-subtle",
                              children: y.intl.string(N.default.LnqeFd),
                          }),
                          (0, i.jsx)("ul", {
                              className: eW.Ge,
                              children: n.devicePermissions.map((e) =>
                                  (0, i.jsx)(eQ, { icon: eV[e], label: y.intl.string(O.sP[e]) }, e),
                              ),
                          }),
                      ],
                  })
                : null,
            (0, i.jsxs)("div", {
                className: eW.W0,
                children: [
                    null != l || n.appChannelsPrivateDenied
                        ? (0, i.jsx)(eY, {
                              label: y.intl.string(N.default.Ibrgwj),
                              checked: l?.isPrivate === !0,
                              onChange: l?.setPrivate,
                              disabled: n.saving || null == l,
                          })
                        : null,
                    null != a
                        ? (0, i.jsx)(eO, {
                              navId: "conjure-publish-launchable",
                              label: y.intl.string(N.default["v/8/7j"]),
                              info: y.intl.string(N.default.HueT9h),
                              placement: a,
                              view: a.draft.activity,
                              onView: a.setActivity,
                              onSwitch: a.setLaunchable,
                              disabled: n.saving,
                          })
                        : null,
                    null == a || a.personal
                        ? null
                        : (0, i.jsx)(eO, {
                              navId: "conjure-publish-pinnable",
                              label: y.intl.string(N.default.N2EkbR),
                              info: y.intl.string(N.default["7emJXn"]),
                              placement: a,
                              view: a.draft.voiceChannel,
                              onView: a.setVoiceChannel,
                              onSwitch: a.setPinnableInVoice,
                              disabled: n.saving,
                          }),
                    (0, i.jsx)(ez, { remix: n.remix, disabled: n.saving }),
                ],
            }),
        ],
    });
}
function eO(e) {
    let { navId: n, label: l, info: a, placement: t, view: s, onView: r, onSwitch: o, disabled: c } = e;
    if (t.views.length < 2) return (0, i.jsx)(eY, { label: l, info: a, checked: null != s, onChange: o, disabled: c });
    let d = [
        ...t
            .surfaceChoices(s)
            .filter((e) => null != e.value)
            .map((e) => ({ id: `view-${e.value}`, label: e.label, value: e.value })),
        { id: "off", label: y.intl.string(N.default.bcboiR), value: null },
    ];
    return (0, i.jsx)(eT, { navId: n, label: l, info: a, options: d, value: s, onChange: r, disabled: c });
}
function eY(e) {
    let { label: n, info: l, checked: a, onChange: t, disabled: s } = e;
    return (0, i.jsx)(eF, {
        label: n,
        info: l,
        children: (0, i.jsx)(ek.d, { label: n, hideLabel: !0, checked: a, disabled: s, onChange: t }),
    });
}
function eq(e) {
    let { row: n } = e;
    return n.missing
        ? (0, i.jsx)(eQ, {
              icon: eL.AppsIcon,
              label: y.intl.formatToPlainString(N.default.qRfT8T, { view: n.name }),
              invalid: !0,
              detail: n.channels.map((e) => `#${e}`).join(", "),
          })
        : 0 === n.channels.length
          ? (0, i.jsx)(eQ, { icon: eL.AppsIcon, label: n.name, status: n.status })
          : (0, i.jsx)(eQ, {
                icon: eL.AppsIcon,
                label: n.channels.join(", "),
                kind: y.intl.string(N.default.xI4N6Q),
                isNew: n.createsChannel,
            });
}
function eQ(e) {
    let { icon: n, label: l, isNew: a = !1, invalid: t = !1, kind: s, detail: r, status: o } = e;
    return (0, i.jsxs)("li", {
        className: eW.nM,
        children: [
            (0, i.jsx)(n, { size: "refresh_sm", color: "currentColor", className: eW.aL, "aria-hidden": !0 }),
            (0, i.jsx)("div", {
                className: eW.xZ,
                children: (0, i.jsx)(c.E, {
                    variant: "body-md/medium",
                    color: t ? "text-feedback-critical" : "text-default",
                    lineClamp: 1,
                    children: l,
                }),
            }),
            null != s
                ? (0, i.jsx)("div", {
                      className: eW.Ji,
                      children: (0, i.jsx)(c.E, { variant: "body-xs/normal", color: "text-subtle", children: s }),
                  })
                : null,
            null != r && "" !== r
                ? (0, i.jsx)("div", {
                      className: eW.qn,
                      children: (0, i.jsx)(c.E, {
                          variant: "body-sm/normal",
                          color: "text-subtle",
                          lineClamp: 1,
                          children: r,
                      }),
                  })
                : null,
            a
                ? (0, i.jsx)("div", {
                      className: eW._V,
                      children: (0, i.jsx)(eR.E, { type: "new", variant: "primary" }),
                  })
                : null,
            "cant_add" === o
                ? (0, i.jsx)("div", {
                      className: eW._V,
                      children: (0, i.jsx)(c.E, {
                          variant: "body-xs/medium",
                          color: "text-feedback-warning",
                          children: y.intl.string(N.default.TK2mQq),
                      }),
                  })
                : "unplaced" === o
                  ? (0, i.jsx)("div", {
                        className: eW._V,
                        children: (0, i.jsx)(c.E, {
                            variant: "body-xs/medium",
                            color: "text-muted",
                            children: y.intl.string(N.default.IvElKv),
                        }),
                    })
                  : null,
        ],
    });
}
var eB = l(701750);
let eX = ["profile", "settings"];
function eH(e) {
    return 1 - (1 - e) ** 3;
}
function eK(e, n) {
    return "settings" === e ? y.intl.string(N.default.Ob7znG) : y.intl.string(n ? N.default.Jozt2g : N.default.bf78Om);
}
function eZ(e) {
    let { step: n, personal: l } = e,
        t = a.useRef(null),
        s = eX.indexOf(n);
    return (
        a.useLayoutEffect(() => {
            t.current?.focus();
        }, []),
        a.useEffect(() => {
            "settings" === n && t.current?.focus();
        }, [n]),
        (0, i.jsxs)("div", {
            className: eB.wx,
            children: [
                (0, i.jsx)("div", {
                    className: eB.Ci,
                    "aria-hidden": !0,
                    children: eX.map((e, n) => (0, i.jsx)("span", { className: n === s ? eB.eY : eB.PM }, e)),
                }),
                (0, i.jsxs)("div", {
                    ref: t,
                    className: eB.Lv,
                    tabIndex: -1,
                    children: [
                        (0, i.jsx)(X.A, {
                            children: y.intl.formatToPlainString(N.default.rkQv0y, { step: s + 1, count: eX.length }),
                        }),
                        (0, i.jsx)("div", {
                            className: eB.YC,
                            children: eX.map((e) =>
                                (0, i.jsxs)(
                                    "div",
                                    {
                                        className: e === n ? eB.DD : eB.pu,
                                        children: [
                                            (0, i.jsx)(H.D, {
                                                variant: "heading-lg/medium",
                                                color: "text-strong",
                                                children: eK(e, l),
                                            }),
                                            (0, i.jsx)(c.E, {
                                                variant: "body-sm/normal",
                                                color: "text-subtle",
                                                children:
                                                    "profile" === e
                                                        ? y.intl.string(N.default.YvPWQN)
                                                        : y.intl.string(l ? N.default.VML2cf : N.default.g5df3h),
                                            }),
                                        ],
                                    },
                                    e,
                                ),
                            ),
                        }),
                    ],
                }),
            ],
        })
    );
}
function eJ(e) {
    let { review: n, project: l, revealCard: t, onConjureIcon: s, onConjureCover: r } = e,
        { identity: o } = n,
        { reducedMotion: d } = a.useContext(K.C),
        u = t || d.enabled,
        [m, h] = a.useState(u),
        { spin: x } = (0, Z.z)(
            {
                spin: +!!u,
                delay: 150,
                config: { duration: 800, easing: eH },
                onRest: (e) => {
                    1 === e.value.spin && h(!0);
                },
            },
            "respect-motion-settings",
        ),
        { fade: g } = (0, Z.z)({ fade: +!!u, delay: 150, config: { duration: 300 } }, "respect-motion-settings"),
        { owner: p } = (0, en.A)(l, !0),
        { setScreenshotCover: v } = o,
        f = a.useCallback(
            (e) => {
                (v(e), J.O.announce(y.intl.string(N.default.eQFG7M), "polite"));
            },
            [v],
        ),
        j = y.intl.string(N.default.knevPu),
        b = y.intl.string(N.default.ynaGa1),
        C = n.editable
            ? (0, i.jsx)(eI, { fill: !0, iconURL: o.iconURL, onUpload: o.setIcon, onConjure: s })
            : null != o.iconURL
              ? (0, i.jsx)("img", { alt: "", src: o.iconURL, className: eB.Kk })
              : (0, i.jsx)(et.A, {
                    applicationId: l.preview_application_id ?? l.application_id,
                    name: n.name,
                    glyphSize: 20,
                    className: eB.oL,
                }),
        I = n.editable
            ? (0, i.jsx)("div", {
                  className: eB.uE,
                  children: (0, i.jsx)(ee.w, {
                      label: j,
                      hideLabel: !0,
                      value: n.name,
                      onChange: n.setName,
                      placeholder: y.intl.string(N.default["BC/eIO"]),
                      error: n.nameError ?? void 0,
                      maxLength: 128,
                      disabled: n.saving,
                      autoComplete: "off",
                      paddingBlock: "md",
                      paddingInline: "sm",
                      textVariant: "heading-lg/medium",
                      preview: (e) =>
                          "" !== e
                              ? (0, i.jsx)(c.E, {
                                    tag: "span",
                                    variant: "heading-lg/medium",
                                    color: "text-strong",
                                    children: e,
                                })
                              : null,
                  }),
              })
            : (0, i.jsx)(H.D, { variant: "heading-lg/medium", color: "text-strong", lineClamp: 1, children: n.name }),
        E = n.editable
            ? (0, i.jsx)("div", {
                  className: eB.uE,
                  children: (0, i.jsx)(ee.w, {
                      label: b,
                      hideLabel: !0,
                      multiline: !0,
                      value: o.description,
                      onChange: o.setDescription,
                      placeholder: y.intl.string(N.default["I+3UTL"]),
                      maxLength: 400,
                      disabled: n.saving,
                      paddingBlock: "md",
                      paddingInline: "sm",
                      textVariant: "body-sm/normal",
                      preview: (e) =>
                          "" !== e
                              ? (0, i.jsx)(c.E, {
                                    tag: "span",
                                    variant: "body-sm/normal",
                                    color: "text-subtle",
                                    children: e,
                                })
                              : null,
                  }),
              })
            : "" !== o.description
              ? (0, i.jsx)(c.E, {
                    className: eB.h_,
                    variant: "body-sm/normal",
                    color: "text-subtle",
                    children: o.description,
                })
              : null;
    return (0, i.jsxs)("div", {
        className: eB.Du,
        children: [
            n.managedCopy ? (0, i.jsx)(ea.A, { projectId: n.projectId }) : null,
            (0, i.jsx)("div", {
                className: eB.cW,
                children: (0, i.jsx)(B.animated.div, {
                    className: eB.zW,
                    inert: !m,
                    style: {
                        opacity: g,
                        transform: x.to((e) => `rotateY(${(e - 1) * 360}deg) scale(${0.9 + 0.1 * e})`),
                    },
                    children: (0, i.jsx)(ei.A, {
                        projectId: l.id,
                        coverURL: o.coverURL,
                        renderCover: n.editable
                            ? (e) =>
                                  (0, i.jsx)(eC, {
                                      projectId: l.id,
                                      coverURL: o.coverURL,
                                      className: e,
                                      onUpload: o.setCover,
                                      onConjure: r,
                                      onScreenshot: f,
                                  })
                            : void 0,
                        previewTags: !0,
                        icon: C,
                        name: I,
                        description: E,
                        footer: null != p ? (0, i.jsx)(el.A, { creator: p, guildId: l.guild_id ?? null }) : null,
                    }),
                }),
            }),
            o.coverFromScreenshot
                ? (0, i.jsx)(c.E, {
                      className: eB.UX,
                      variant: "body-sm/normal",
                      color: "text-subtle",
                      children: y.intl.string(N.default.eQFG7M),
                  })
                : null,
        ],
    });
}
function e0(e) {
    let { review: n } = e;
    return (0, i.jsx)("div", { className: eB.Du, children: (0, i.jsx)(e$, { review: n }) });
}
var e1 = l(315629),
    e2 = l(516521),
    e3 = l(99235);
function e5(e) {
    let { handleRef: n, children: l } = e,
        t = a.useRef(null);
    a.useImperativeHandle(n, () => ({ scrollToTop: () => t.current?.scrollToTop() }), []);
    let r = a.useRef(null),
        o = a.useRef(null),
        [c, d] = a.useState(!1);
    return (
        a.useEffect(() => {
            let e = t.current?.getScrollerNode(),
                n = r.current;
            if (null == e || null == n) return;
            let l = new IntersectionObserver(
                (e) => {
                    let [n] = e;
                    return d(n?.isIntersecting === !1);
                },
                { root: e },
            );
            return (l.observe(n), () => l.disconnect());
        }, []),
        a.useEffect(() => {
            let e = t.current?.getScrollerNode(),
                n = o.current;
            if (null == e || null == n) return;
            let l = () => {
                n.style.transform = `translateY(${-e.scrollTop}px)`;
            };
            return (e.addEventListener("scroll", l, { passive: !0 }), () => e.removeEventListener("scroll", l));
        }, []),
        (0, i.jsxs)(i.Fragment, {
            children: [
                (0, i.jsxs)("div", {
                    className: e3.Bi,
                    children: [
                        (0, i.jsx)("div", {
                            className: e3.Ob,
                            "aria-hidden": !0,
                            children: (0, i.jsx)(e1.h, { ref: o, color: "blue", className: e3.ys }),
                        }),
                        (0, i.jsx)(e2.Ch, {
                            ref: t,
                            className: e3.XG,
                            disableFocusRingScope: !0,
                            children: (0, i.jsxs)("div", {
                                className: e3.Qs,
                                children: [l, (0, i.jsx)("div", { ref: r })],
                            }),
                        }),
                    ],
                }),
                (0, i.jsx)("div", { className: s()(e3.Rv, { [e3.a0]: c }), "aria-hidden": !0 }),
            ],
        })
    );
}
var e7 = l(787032);
function e8(e) {
    let { projectId: n, publishOptions: l, entryPoint: t, savingRef: s, transitionState: o, onClose: c } = e,
        d = (0, P.Ay)(n, l),
        u = (0, r.bG)([E.Ay], () => E.Ay.getProject(n), [n]);
    return (a.useEffect(() => {
        (null == u || null == d) && c();
    }, [u, d, c]),
    null == u || null == d)
        ? null
        : (0, i.jsx)(e9, { project: u, publish: d, entryPoint: t, savingRef: s, transitionState: o, onClose: c });
}
function e9(e) {
    let { project: n, publish: l, entryPoint: t, savingRef: b, transitionState: P, onClose: B } = e,
        X = (function (e, n) {
            var l;
            let i = (0, _.A)(e.id),
                t = (0, D.AJ)(e.id),
                s = ((l = e.id), (0, r.bG)([V.A], () => V.A.getPublishStatus(l)?.previewDevicePermissions ?? Y)),
                o = (function (e) {
                    let n = (0, q.A)(e),
                        [l, i] = a.useState(null),
                        { project: t, mode: s, canChange: r, changeMode: o } = n,
                        c = a.useCallback(() => (null != l && l !== s && r ? o(l) : Promise.resolve(!0)), [l, s, r, o]);
                    return {
                        options: n.options,
                        value: l ?? s,
                        setValue: i,
                        canChange: r && !n.changing,
                        loading: null != t && null == s && !n.loadFailed,
                        loadFailed: n.loadFailed && null == s,
                        reload: n.reload,
                        save: c,
                    };
                })(e.id),
                c = (0, r.bG)([V.A], () => V.A.getPublishStatus(e.id), [e.id]),
                [d, u] = a.useState(e.name),
                [m, h] = a.useState(!1),
                [x, g] = a.useState(!1),
                p = (0, E.PV)(e),
                v = d.trim(),
                f = p ? (0, z.p)(v) : null,
                j = "guild" === e.install_scope,
                b = (0, r.bG)([E.Ay], () => E.Ay.getIntegrationStatus(e.id), [e.id]),
                N = (0, $.Zu)(b),
                y = (0, r.bG)(
                    [R.A, L.A, G.A],
                    () => {
                        let l = j && null != n ? R.A.getGuild(n) : null;
                        return null != l && null != N && G.A.can(Q.xBc.MANAGE_GUILD, l) ? (0, T.sD)(e, l, N) : null;
                    },
                    [j, n, N, e],
                ),
                C = a.useMemo(() => (null == y ? [] : (0, $.PR)(y)), [y]),
                I = (0, O.a1)(e, c, y),
                A = (0, r.bG)([w.A], () => w.A.getPending(e.id), [e.id]),
                S = (0, W.A)(e, c, A),
                P = null != S,
                B = a.useMemo(() => {
                    let n = (0, O.Dy)(e, c, I);
                    return P ? (0, O.Ig)(n) : n;
                }, [e, c, I, P]),
                X = c?.views?.mounts.appChannels,
                H = null == S ? B.filter((e) => e.creates).length : (0, M.F7)(S.draft, X ?? []),
                K = H > 0 && "guild" === e.install_scope && e.guild_id === n,
                Z = p && K ? n : null,
                J = (0, r.bG)(
                    [R.A, G.A],
                    () => {
                        let e = null == Z ? null : R.A.getGuild(Z);
                        return (
                            null != e &&
                            G.A.can(Q.xBc.MANAGE_CHANNELS, e) &&
                            (0, k.n0)(Q.rbe.GUILD_APP, G.A.can(Q.xBc.VIEW_CHANNEL, e), G.A.can(Q.xBc.CONNECT, e))
                        );
                    },
                    [Z],
                ),
                ee = (0, r.bG)([R.A], () => (null == n ? null : R.A.getGuild(n)), [n]),
                en = (0, r.bG)([U.default], () => U.default.getCurrentUser());
            return {
                projectId: e.id,
                reason: I,
                personal: "user" === e.install_scope,
                editable: p,
                managedCopy: t,
                identity: i,
                name: d,
                setName: u,
                nameError: f,
                includes: B,
                placement: S,
                appChannelsPrivate: J ? { isPrivate: x, setPrivate: g, shared: null != S || H > 1 } : null,
                appChannelsPrivateDenied: K && !J,
                devicePermissions: s,
                botPermissions: C,
                remix: o,
                destination:
                    "user" === e.install_scope
                        ? null != en
                            ? { type: "account", user: en }
                            : null
                        : null != ee
                          ? { type: "server", guild: ee }
                          : null,
                saving: m,
                save: async function (n) {
                    let { publishing: l, skipInvalidName: a = !1 } = n;
                    if (m || (null != f && !a)) return !1;
                    let t = null == f;
                    h(!0);
                    try {
                        if (
                            (p &&
                                ((t && v !== e.name) || i.changed) &&
                                (await (0, F.CW)(e.id, { ...i.changes, ...(t ? { name: v } : {}) })),
                            !(await o.save()))
                        )
                            throw Error("Saving who can make a copy failed");
                        return (l && null != y && (await (0, F.rj)(e.id, y)), !0);
                    } finally {
                        h(!1);
                    }
                },
            };
        })(n, l.guildId),
        [H, K] = a.useState("profile"),
        [Z, J] = a.useState("profile"),
        ee = a.useRef(null),
        [en, el] = a.useState(!1);
    a.useEffect(() => {
        P === m.ip.ENTERED && el(!0);
    }, [P]);
    let [ei, ea] = a.useState(null);
    async function et(e) {
        if (b.current) return null;
        (ea(null), (b.current = !0));
        try {
            return await X.save({ publishing: e, skipInvalidName: !e });
        } catch (n) {
            return (
                e ? ea((0, S.E)(n)) : (0, h.P0)({ text: y.intl.string(N.default.Fi7boI), variant: "critical" }), !1
            );
        } finally {
            b.current = !1;
        }
    }
    async function es(e) {
        (await et(!1)) != null && (B(), e(n.id));
    }
    function er(e) {
        (K(e), J(null), ee.current?.scrollToTop());
    }
    a.useEffect(() => {
        ea(null);
    }, [X.name, X.identity?.iconURL, X.identity?.description, X.identity?.coverURL, X.remix?.value]);
    let eo = ei ?? l.failure,
        ec =
            null != eo
                ? (0, i.jsx)(o.B, {
                      fullWidth: !1,
                      padding: { top: 8, right: 24, bottom: 0, left: 24 },
                      children: (0, i.jsx)(c.E, {
                          variant: "body-sm/normal",
                          color: "text-feedback-critical",
                          role: "alert",
                          children: eo,
                      }),
                  })
                : null,
        ed = l.disabled || null != X.nameError || X.placement?.blocked === !0;
    return (0, i.jsx)(d.d, {
        transitionState: P,
        onClose: B,
        dismissable: !X.saving,
        size: "md",
        "aria-label": eK(H, X.personal),
        children: (0, i.jsxs)("div", {
            className: e7.gY,
            children: [
                (0, i.jsx)("div", {
                    className: e7.AS,
                    children: (0, i.jsx)(x.m, {
                        text: y.intl.string(y.t.cpT0Cq),
                        children: (0, i.jsx)(g.K, {
                            icon: p.XLargeIcon,
                            variant: "icon-only",
                            size: "sm",
                            "aria-label": y.intl.string(y.t.cpT0Cq),
                            disabled: X.saving,
                            onClick: B,
                        }),
                    }),
                }),
                (0, i.jsx)(e5, {
                    handleRef: ee,
                    children: (0, i.jsxs)("div", {
                        className: e7.S8,
                        children: [
                            (0, i.jsx)(eZ, { step: H, personal: X.personal }),
                            (0, i.jsx)("div", {
                                className: e7.hP,
                                children: (0, i.jsxs)(v.t, {
                                    activeSlide: H,
                                    width: "100%",
                                    centered: !1,
                                    shouldUseMediaQueriesForSizing: !0,
                                    slideWrapperClassName: e7.M6,
                                    onSlideReady: J,
                                    children: [
                                        (0, i.jsx)(v.q, {
                                            id: "profile",
                                            children: (0, i.jsx)(eJ, {
                                                review: X,
                                                project: n,
                                                revealCard: en,
                                                onConjureIcon: () => es(I),
                                                onConjureCover: () => es(C),
                                            }),
                                        }),
                                        (0, i.jsx)(v.q, { id: "settings", children: (0, i.jsx)(e0, { review: X }) }),
                                    ],
                                }),
                            }),
                        ],
                    }),
                }),
                ec,
                (0, i.jsx)(u.H, {
                    leading: (0, i.jsxs)("div", {
                        className: s()(e7.wu, { [e7.JY]: "settings" === H }),
                        children: [
                            (0, i.jsx)("div", {
                                className: e7.G4,
                                children: (0, i.jsx)(f.$, {
                                    variant: "secondary",
                                    text: y.intl.string(y.t["ETE/oC"]),
                                    disabled: X.saving,
                                    onClick: B,
                                }),
                            }),
                            "settings" === H
                                ? (0, i.jsx)(j.Q, {
                                      variant: "secondary",
                                      text: y.intl.string(y.t["13/7kX"]),
                                      disabled: X.saving,
                                      onClick: () => er("profile"),
                                  })
                                : null,
                        ],
                    }),
                    actions: [
                        "profile" === H
                            ? {
                                  variant: "primary",
                                  text: y.intl.string(y.t.PDTjLN),
                                  disabled: null != X.nameError || X.saving,
                                  autoFocus: !1,
                                  onClick: () => er("settings"),
                              }
                            : {
                                  variant: "primary",
                                  text: y.intl.string(N.default["120EFN"]),
                                  loading: X.saving,
                                  disabled: ed,
                                  autoFocus: !1,
                                  onClick: async function (e) {
                                      e.detail > 1 ||
                                          "settings" !== Z ||
                                          (await (async function () {
                                              if ((await et(!0)) !== !0) return;
                                              let { placement: e } = X;
                                              (null != e && null != w.A.getPending(n.id) && (0, A.O)(n.id, e.draft),
                                                  l.run(
                                                      t,
                                                      (function (e) {
                                                          let { appChannelsPrivate: n, placement: l } = e;
                                                          return {
                                                              appChannelsPrivate: n?.isPrivate === !0,
                                                              ...(l?.wire != null ? { viewMounts: l.wire } : {}),
                                                          };
                                                      })(X),
                                                  ),
                                                  B());
                                          })());
                                  },
                              },
                    ],
                }),
            ],
        }),
    });
}
