l.d(n, { default: () => e6 });
var a = l(477900),
    i = l(582128),
    t = l(503698),
    s = l.n(t),
    r = l(855986),
    c = l(331322),
    o = l(834730),
    u = l(234103),
    d = l(696208),
    p = l(231723),
    h = l(858899),
    m = l(866665),
    g = l(408278),
    v = l(972213),
    f = l(430690),
    x = l(43990),
    j = l(123292),
    b = l(596556),
    C = l(258576),
    y = l(146587);
function N(e) {
    return (0, b.dv)(e, y.intl.string(C.default.tMXUiV));
}
function A(e) {
    return (0, b.dv)(e, y.intl.string(C.default["hOg/Uu"]));
}
var w = l(260498),
    E = l(959508),
    I = l(73153),
    P = l(722701),
    S = l(811587),
    k = l(505807),
    L = l(868193),
    R = l(738604),
    T = l(495273),
    _ = l(317525),
    G = l(71393),
    U = l(576705),
    D = l(287809),
    F = l(961553),
    M = l(838117),
    z = l(233470),
    V = l(426035),
    W = l(277085),
    q = l(29790),
    O = l(734057);
function Y(e, n, l) {
    return { ...e, appChannels: e.appChannels.flatMap((e) => (e.key === n ? (l(e) ?? []) : e)) };
}
l(647193);
var $ = l(814662),
    B = l(984782);
let Q = [];
var X = l(641655),
    K = l(652215),
    Z = l(156150),
    H = l(140735),
    J = l(534514),
    ee = l(844222),
    en = l(717421),
    el = l(765178),
    ea = l(34011),
    ei = l(631030),
    et = l(827656),
    es = l(635100),
    er = l(407431);
l(951178);
var ec = l(104299),
    eo = l(289873),
    eu = l(939249),
    ed = l(750943),
    ep = l(307301),
    eh = l(515718),
    em = l(688954),
    eg = l(463660),
    ev = l(265872),
    ef = l(165862),
    ex = l(477782),
    ej = l(95635),
    eb = l(152367),
    eC = l(191023),
    ey = l(946274),
    eN = l(535466),
    eA = l(502914);
function ew(e) {
    let {
            navId: n,
            label: t,
            onUpload: s,
            onConjure: r,
            onScreenshot: c,
            targetClassName: o,
            align: u = "left",
            children: d,
        } = e,
        [p, m] = i.useState(!1),
        g = i.useRef(null),
        v = i.useRef(null),
        f = i.useCallback(() => m(!1), []);
    return (0, a.jsxs)(a.Fragment, {
        children: [
            (0, a.jsx)(ev.Y, {
                targetElementRef: g,
                shouldShow: p,
                onRequestClose: f,
                position: "bottom",
                align: u,
                animation: ev.Y.Animation.NONE,
                renderPopout: (e) => {
                    let { closePopout: l } = e;
                    return (0, a.jsxs)(ef.W, {
                        navId: n,
                        "aria-label": t,
                        onClose: l,
                        onSelect: l,
                        children: [
                            (0, a.jsx)(ex.Dr, {
                                id: `${n}-upload`,
                                label: y.intl.string(y.t["MsUY/S"]),
                                iconLeft: ej.UploadIcon,
                                leadingAccessory: { type: "icon", icon: ej.UploadIcon },
                                action: () => {
                                    (f(), v.current?.activateUploadDialogue());
                                },
                            }),
                            (0, a.jsx)(ex.Dr, {
                                id: `${n}-conjure`,
                                label: y.intl.string(C.default.vrKnie),
                                iconLeft: eb.MagicWandIcon,
                                leadingAccessory: { type: "icon", icon: eb.MagicWandIcon },
                                action: () => {
                                    (f(), r());
                                },
                            }),
                            null != c
                                ? (0, a.jsx)(ex.Dr, {
                                      id: `${n}-screenshot`,
                                      label: y.intl.string(C.default.oNaz83),
                                      iconLeft: eC.ImageIcon,
                                      leadingAccessory: { type: "icon", icon: eC.ImageIcon },
                                      action: () => {
                                          (f(), c());
                                      },
                                  })
                                : null,
                        ],
                    });
                },
                children: () => (0, a.jsx)("div", { ref: g, className: o, children: d(() => m((e) => !e)) }),
            }),
            (0, a.jsx)(ey.Ay, {
                ref: v,
                className: eA.Fg,
                multiple: !1,
                filters: [{ name: y.intl.string(y.t["Sp2NF+"]), extensions: eN.En }],
                maxFileSizeBytes: eN.Q0,
                onChange: (e, n) => {
                    eN.tr.has(n.type)
                        ? s(e)
                        : (async function () {
                              let { openUploadError: e } = await Promise.resolve().then(l.bind(l, 16407));
                              e({ title: y.intl.string(y.t["0egKg3"]), help: y.intl.string(C.default.TWrjpi) });
                          })();
                },
                onFileSizeError: () => (0, h.P0)({ text: y.intl.string(C.default.ZTAAMc), variant: "critical" }),
                "aria-hidden": !0,
            }),
        ],
    });
}
function eE(e) {
    let { projectId: n, coverURL: l, className: t, onUpload: c, onConjure: u, onScreenshot: d } = e,
        p = (0, r.bG)([w.Ay], () => {
            let e = w.Ay.getProject(n);
            return null != e && (0, w.jf)(e) && w.Ay.getIntegrationStatus(n)?.has_activity === !0;
        }),
        [m, g] = i.useState(!1),
        v = i.useCallback(async () => {
            g(!0);
            try {
                let e = await (async function (e) {
                    let n = await (0, eg.jb)(e),
                        l = await (0, em.h)(e, "/agent/cover-screenshot", null == n ? {} : { query: { id: n } });
                    if (404 === l.status) return null;
                    if (!l.ok) throw Error(`cover screenshot failed (${l.status})`);
                    return (0, eh.We)(await l.blob());
                })(n);
                null != e ? d(e) : (0, h.P0)({ text: y.intl.string(C.default.KW9Lbz), variant: "critical" });
            } catch {
                (0, h.P0)({ text: y.intl.string(C.default["/SoEe4"]), variant: "critical" });
            } finally {
                g(!1);
            }
        }, [n, d]),
        f = y.intl.string(null != l ? C.default.hWGi2y : C.default.HX14dX),
        x = m
            ? (0, a.jsx)("span", {
                  className: eA.FG,
                  children: (0, a.jsx)(eo.y, { type: eo.t.SPINNING_CIRCLE_SIMPLE }),
              })
            : null;
    return (0, a.jsx)(ew, {
        navId: "conjure-app-cover",
        label: f,
        onUpload: c,
        onConjure: u,
        onScreenshot: p ? v : void 0,
        targetClassName: eA.zt,
        align: "right",
        children: (e) =>
            null != l
                ? (0, a.jsxs)(eu.D, {
                      className: s()(t, eA.cV),
                      "aria-label": f,
                      "aria-haspopup": "menu",
                      "aria-busy": m,
                      onClick: m ? void 0 : e,
                      children: [
                          (0, a.jsx)("img", { className: eA.N4, src: l, alt: "" }),
                          (0, a.jsx)("span", {
                              className: eA.E7,
                              "aria-hidden": !0,
                              children: (0, a.jsx)(ed.ImagePlusIcon, { size: "md", color: "currentColor" }),
                          }),
                          x,
                      ],
                  })
                : (0, a.jsx)(eu.D, {
                      className: s()(t, eA.cV, eA.bl),
                      "aria-haspopup": "menu",
                      "aria-busy": m,
                      onClick: m ? void 0 : e,
                      children: m
                          ? x
                          : (0, a.jsxs)("span", {
                                className: eA.HF,
                                children: [
                                    (0, a.jsx)(ep.PlusSmallIcon, {
                                        size: "sm",
                                        color: "currentColor",
                                        "aria-hidden": !0,
                                    }),
                                    (0, a.jsx)(o.E, {
                                        tag: "span",
                                        variant: "body-md/medium",
                                        color: "none",
                                        children: f,
                                    }),
                                ],
                            }),
                  }),
    });
}
function eI(e) {
    let { iconURL: n, onUpload: l, onConjure: i, fill: t = !1 } = e;
    return (0, a.jsx)("div", {
        className: s()(eA.My, { [eA.GS]: t }),
        children: (0, a.jsx)(ew, {
            navId: "conjure-app-icon",
            label: y.intl.string(y.t["6yrpFR"]),
            onUpload: l,
            onConjure: i,
            targetClassName: eA.aC,
            children: (e) => (0, a.jsx)(eP, { iconURL: n, onClick: e }),
        }),
    });
}
function eP(e) {
    let { iconURL: n, onClick: l } = e;
    return null != n
        ? (0, a.jsxs)(eu.D, {
              className: eA.gb,
              "aria-label": y.intl.string(y.t["6yrpFR"]),
              "aria-haspopup": "menu",
              onClick: l,
              children: [
                  (0, a.jsx)("img", { className: eA.Dp, src: n, alt: "" }),
                  (0, a.jsx)("span", {
                      className: eA.E7,
                      "aria-hidden": !0,
                      children: (0, a.jsx)(ed.ImagePlusIcon, { size: "xs", color: "currentColor" }),
                  }),
              ],
          })
        : (0, a.jsx)(eu.D, {
              className: s()(eA.gb, eA.YX),
              "aria-label": y.intl.string(y.t["MsUY/S"]),
              "aria-haspopup": "menu",
              onClick: l,
              children: (0, a.jsx)(ed.ImagePlusIcon, { size: "md", color: "currentColor" }),
          });
}
var eS = l(31300),
    ek = l(983851),
    eL = l(901117),
    eR = l(231483),
    eT = l(143129),
    e_ = l(150934),
    eG = l(323384),
    eU = l(805251),
    eD = l(559106),
    eF = l(885574),
    eM = l(981161);
function ez(e) {
    let { label: n, info: l, children: i } = e;
    return (0, a.jsxs)("div", {
        className: eM.nM,
        children: [
            (0, a.jsxs)("div", {
                className: eM.Pf,
                children: [
                    (0, a.jsx)(o.E, {
                        variant: "body-sm/medium",
                        color: "text-subtle",
                        "aria-hidden": !0,
                        children: n,
                    }),
                    null != l
                        ? (0, a.jsx)(m.m, {
                              text: l,
                              asContainer: !0,
                              ariaHidden: !0,
                              children: (0, a.jsx)(eD.vN, {
                                  children: (0, a.jsx)("span", {
                                      className: eM.pq,
                                      role: "img",
                                      "aria-label": l,
                                      tabIndex: 0,
                                      children: (0, a.jsx)(eF.CircleInformationIcon, {
                                          size: "xxs",
                                          color: "currentColor",
                                      }),
                                  }),
                              }),
                          })
                        : null,
                ],
            }),
            i,
        ],
    });
}
function eV(e) {
    let { remix: n, disabled: l } = e,
        { value: i, setValue: t, canChange: s } = n;
    if (null == i) return null;
    let r = y.intl.string(C.default.ZwhEmP);
    return (0, a.jsx)(ez, {
        label: r,
        info: y.intl.string(C.default.llZUpk),
        children: (0, a.jsx)(eT.d, {
            label: r,
            hideLabel: !0,
            checked: "public" === i,
            disabled: !s || l,
            onChange: (e) => t(e ? "public" : "collaborators"),
        }),
    });
}
var eW = l(78921),
    eq = l(229171);
let eO = { screen_capture: eS.ScreenIcon, connect_user_to_voice: ek.VoiceNormalIcon };
function eY(e) {
    let { review: n } = e,
        { appChannelsPrivate: l, placedChannelsPrivate: i, placement: t } = n,
        s = t?.rows ?? [],
        r = s.filter((e) => e.missing),
        c = null == t ? n.includes.filter((e) => e.creates).length : 0,
        u = l?.shared ?? (n.appChannelsPrivateDenied && c > 1);
    function d(e) {
        return e.creates
            ? null != i
                ? {
                      checked:
                          i.channels.find((n) => {
                              let { key: l } = n;
                              return l === e.key;
                          })?.isPrivate ?? !1,
                      onChange: (n) => i.setPrivate(e.key, n),
                      disabled: n.saving,
                  }
                : n.appChannelsPrivateDenied
                  ? { checked: !1, disabled: !0 }
                  : null
            : null;
    }
    return (0, a.jsxs)(a.Fragment, {
        children: [
            s.length > 0 || n.includes.length > 0
                ? (0, a.jsxs)("section", {
                      className: eq.uW,
                      children: [
                          (0, a.jsx)(o.E, {
                              variant: "body-sm/medium",
                              color: "text-subtle",
                              children: y.intl.string(n.personal ? C.default.BqNMms : C.default.URZXGf),
                          }),
                          (0, a.jsxs)("ul", {
                              className: eq.Ge,
                              children: [
                                  s.map((e) =>
                                      (0, a.jsx)(
                                          eQ,
                                          {
                                              row: e,
                                              privateChoice: d,
                                              onAddAppChannel:
                                                  null == t ||
                                                  t.personal ||
                                                  !t.canAddAppChannel ||
                                                  e.missing ||
                                                  0 !== e.appChannels.length ||
                                                  "cant_add" === e.status
                                                      ? void 0
                                                      : () => t.addAppChannelForView(e.view),
                                              disabled: n.saving,
                                          },
                                          `view:${e.view}`,
                                      ),
                                  ),
                                  n.includes.map((e) => {
                                      let i =
                                          !e.creates || null != t || u
                                              ? null
                                              : null != l
                                                ? { checked: l.isPrivate, onChange: l.setPrivate, disabled: n.saving }
                                                : n.appChannelsPrivateDenied
                                                  ? { checked: !1, disabled: !0 }
                                                  : null;
                                      return (0, a.jsx)(
                                          eX,
                                          {
                                              icon:
                                                  "app_channel" === e.icon && e.creates && l?.isPrivate
                                                      ? eL.AppsLockIcon
                                                      : eW.P[e.icon],
                                              label: e.label,
                                              isNew: e.isNew,
                                              trailing: null != i ? (0, a.jsx)(eB, { ...i }) : null,
                                          },
                                          e.key,
                                      );
                                  }),
                              ],
                          }),
                          t?.appChannelsLimitCaption != null
                              ? (0, a.jsx)(o.E, {
                                    variant: "body-xs/normal",
                                    color: "text-feedback-warning",
                                    children: t.appChannelsLimitCaption,
                                })
                              : null,
                          r.length > 0
                              ? (0, a.jsx)(o.E, {
                                    variant: "body-sm/normal",
                                    color: "text-feedback-critical",
                                    role: "alert",
                                    children: y.intl.formatToPlainString(C.default.Z36A4Q, {
                                        views: r.map((e) => e.name).join(", "),
                                    }),
                                })
                              : null,
                      ],
                  })
                : null,
            n.botPermissions.length > 0
                ? (0, a.jsxs)("section", {
                      className: eq.uW,
                      children: [
                          (0, a.jsx)(o.E, {
                              variant: "body-sm/medium",
                              color: "text-subtle",
                              children: y.intl.string(C.default.pPFwQW),
                          }),
                          (0, a.jsx)("ul", {
                              className: eq.Ge,
                              children: n.botPermissions.map((e) =>
                                  (0, a.jsx)(eX, { icon: eR.ShieldIcon, label: e }, e),
                              ),
                          }),
                      ],
                  })
                : null,
            n.devicePermissions.length > 0
                ? (0, a.jsxs)("section", {
                      className: eq.uW,
                      children: [
                          (0, a.jsx)(o.E, {
                              variant: "body-sm/medium",
                              color: "text-subtle",
                              children: y.intl.string(C.default.LnqeFd),
                          }),
                          (0, a.jsx)("ul", {
                              className: eq.Ge,
                              children: n.devicePermissions.map((e) =>
                                  (0, a.jsx)(eX, { icon: eO[e], label: y.intl.string(B.sP[e]) }, e),
                              ),
                          }),
                      ],
                  })
                : null,
            (0, a.jsxs)("div", {
                className: eq.W0,
                children: [
                    null == t && u
                        ? (0, a.jsx)(e$, {
                              label: y.intl.string(C.default.Ibrgwj),
                              checked: l?.isPrivate === !0,
                              onChange: l?.setPrivate,
                              disabled: n.saving || null == l,
                          })
                        : null,
                    (0, a.jsx)(eV, { remix: n.remix, disabled: n.saving }),
                ],
            }),
        ],
    });
}
function e$(e) {
    let { label: n, info: l, checked: i, onChange: t, disabled: s } = e;
    return (0, a.jsx)(ez, {
        label: n,
        info: l,
        children: (0, a.jsx)(eT.d, { label: n, hideLabel: !0, checked: i, disabled: s, onChange: t }),
    });
}
function eB(e) {
    let { checked: n, onChange: l, disabled: i } = e;
    return (0, a.jsx)("div", {
        className: eq.mr,
        children: (0, a.jsx)(e_.S, {
            label: y.intl.string(C.default.RSyIc9),
            labelType: "secondary",
            checked: n,
            onChange: l,
            disabled: i,
        }),
    });
}
function eQ(e) {
    let { row: n, privateChoice: l, onAddAppChannel: i, disabled: t } = e;
    return n.missing
        ? (0, a.jsx)(eX, {
              icon: eG.AppsIcon,
              label: y.intl.formatToPlainString(C.default.qRfT8T, { view: n.name }),
              invalid: !0,
              detail: n.channels.map((e) => `#${e}`).join(", "),
          })
        : 0 === n.appChannels.length
          ? (0, a.jsx)(eX, {
                icon: eG.AppsIcon,
                label: n.name,
                status: null != i ? void 0 : n.status,
                trailing:
                    null != i
                        ? (0, a.jsx)(x.$, {
                              variant: "secondary",
                              size: "sm",
                              text: y.intl.string(C.default["3g7BVY"]),
                              "aria-label": `${y.intl.string(C.default["3g7BVY"])}: ${n.name}`,
                              disabled: t,
                              onClick: i,
                          })
                        : null,
            })
          : (0, a.jsx)(a.Fragment, {
                children: n.appChannels.map((e) => {
                    let n = l(e);
                    return (0, a.jsx)(
                        eX,
                        {
                            icon: n?.checked ? eL.AppsLockIcon : eG.AppsIcon,
                            label: e.name,
                            kind: y.intl.string(C.default.xI4N6Q),
                            isNew: e.creates,
                            trailing: null != n ? (0, a.jsx)(eB, { ...n }) : null,
                        },
                        e.key,
                    );
                }),
            });
}
function eX(e) {
    let { icon: n, label: l, isNew: i = !1, invalid: t = !1, kind: s, detail: r, status: c, trailing: u } = e;
    return (0, a.jsxs)("li", {
        className: eq.nM,
        children: [
            (0, a.jsx)(n, { size: "refresh_sm", color: "currentColor", className: eq.aL, "aria-hidden": !0 }),
            (0, a.jsx)("div", {
                className: eq.xZ,
                children: (0, a.jsx)(o.E, {
                    variant: "body-md/medium",
                    color: t ? "text-feedback-critical" : "text-default",
                    lineClamp: 1,
                    children: l,
                }),
            }),
            null != s
                ? (0, a.jsx)("div", {
                      className: eq.Ji,
                      children: (0, a.jsx)(o.E, { variant: "body-xs/normal", color: "text-subtle", children: s }),
                  })
                : null,
            null != r && "" !== r
                ? (0, a.jsx)("div", {
                      className: eq.qn,
                      children: (0, a.jsx)(o.E, {
                          variant: "body-sm/normal",
                          color: "text-subtle",
                          lineClamp: 1,
                          children: r,
                      }),
                  })
                : null,
            i || null != c || null != u
                ? (0, a.jsxs)("div", {
                      className: eq.mA,
                      children: [
                          i ? (0, a.jsx)(eU.E, { type: "new", variant: "primary" }) : null,
                          "cant_add" === c
                              ? (0, a.jsx)(o.E, {
                                    variant: "body-xs/medium",
                                    color: "text-feedback-warning",
                                    children: y.intl.string(C.default.TK2mQq),
                                })
                              : "unplaced" === c
                                ? (0, a.jsx)(o.E, {
                                      variant: "body-xs/medium",
                                      color: "text-muted",
                                      children: y.intl.string(C.default.IvElKv),
                                  })
                                : null,
                          u,
                      ],
                  })
                : null,
        ],
    });
}
var eK = l(701750);
let eZ = ["profile", "settings"];
function eH(e) {
    return 1 - (1 - e) ** 3;
}
function eJ(e, n) {
    return "settings" === e ? y.intl.string(C.default.Ob7znG) : y.intl.string(n ? C.default.Jozt2g : C.default.bf78Om);
}
function e0(e) {
    let { step: n, personal: l } = e,
        t = i.useRef(null),
        s = eZ.indexOf(n);
    return (
        i.useLayoutEffect(() => {
            t.current?.focus();
        }, []),
        i.useEffect(() => {
            "settings" === n && t.current?.focus();
        }, [n]),
        (0, a.jsxs)("div", {
            className: eK.wx,
            children: [
                (0, a.jsx)("div", {
                    className: eK.Ci,
                    "aria-hidden": !0,
                    children: eZ.map((e, n) => (0, a.jsx)("span", { className: n === s ? eK.eY : eK.PM }, e)),
                }),
                (0, a.jsxs)("div", {
                    ref: t,
                    className: eK.Lv,
                    tabIndex: -1,
                    children: [
                        (0, a.jsx)(H.A, {
                            children: y.intl.formatToPlainString(C.default.rkQv0y, { step: s + 1, count: eZ.length }),
                        }),
                        (0, a.jsx)("div", {
                            className: eK.YC,
                            children: eZ.map((e) =>
                                (0, a.jsxs)(
                                    "div",
                                    {
                                        className: e === n ? eK.DD : eK.pu,
                                        children: [
                                            (0, a.jsx)(J.D, {
                                                variant: "heading-lg/medium",
                                                color: "text-strong",
                                                children: eJ(e, l),
                                            }),
                                            (0, a.jsx)(o.E, {
                                                variant: "body-sm/normal",
                                                color: "text-subtle",
                                                children:
                                                    "profile" === e
                                                        ? y.intl.string(C.default.YvPWQN)
                                                        : y.intl.string(l ? C.default.VML2cf : C.default.g5df3h),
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
function e1(e) {
    let { review: n, project: l, revealCard: t, onConjureIcon: s, onConjureCover: r } = e,
        { identity: c } = n,
        { reducedMotion: u } = i.useContext(ee.C),
        d = t || u.enabled,
        [p, h] = i.useState(d),
        { spin: m } = (0, en.z)(
            {
                spin: +!!d,
                delay: 150,
                config: { duration: 800, easing: eH },
                onRest: (e) => {
                    1 === e.value.spin && h(!0);
                },
            },
            "respect-motion-settings",
        ),
        { fade: g } = (0, en.z)({ fade: +!!d, delay: 150, config: { duration: 300 } }, "respect-motion-settings"),
        { owner: v } = (0, ei.A)(l, !0),
        { setScreenshotCover: f } = c,
        x = i.useCallback(
            (e) => {
                (f(e), el.O.announce(y.intl.string(C.default.eQFG7M), "polite"));
            },
            [f],
        ),
        j = y.intl.string(C.default.knevPu),
        b = y.intl.string(C.default.ynaGa1),
        N = n.editable
            ? (0, a.jsx)(eI, { fill: !0, iconURL: c.iconURL, onUpload: c.setIcon, onConjure: s })
            : null != c.iconURL
              ? (0, a.jsx)("img", { alt: "", src: c.iconURL, className: eK.Kk })
              : (0, a.jsx)(ec.A, {
                    applicationId: l.preview_application_id ?? l.application_id,
                    name: n.name,
                    glyphSize: 20,
                    className: eK.oL,
                }),
        A = n.editable
            ? (0, a.jsx)("div", {
                  className: eK.uE,
                  children: (0, a.jsx)(ea.w, {
                      label: j,
                      hideLabel: !0,
                      value: n.name,
                      onChange: n.setName,
                      placeholder: y.intl.string(C.default["BC/eIO"]),
                      error: n.nameError ?? void 0,
                      maxLength: 128,
                      disabled: n.saving,
                      autoComplete: "off",
                      paddingBlock: "md",
                      paddingInline: "sm",
                      textVariant: "heading-lg/medium",
                      preview: (e) =>
                          "" !== e
                              ? (0, a.jsx)(o.E, {
                                    tag: "span",
                                    variant: "heading-lg/medium",
                                    color: "text-strong",
                                    children: e,
                                })
                              : null,
                  }),
              })
            : (0, a.jsx)(J.D, { variant: "heading-lg/medium", color: "text-strong", lineClamp: 1, children: n.name }),
        w = n.editable
            ? (0, a.jsx)("div", {
                  className: eK.uE,
                  children: (0, a.jsx)(ea.w, {
                      label: b,
                      hideLabel: !0,
                      multiline: !0,
                      value: c.description,
                      onChange: c.setDescription,
                      placeholder: y.intl.string(C.default["I+3UTL"]),
                      maxLength: 400,
                      disabled: n.saving,
                      paddingBlock: "md",
                      paddingInline: "sm",
                      textVariant: "body-sm/normal",
                      preview: (e) =>
                          "" !== e
                              ? (0, a.jsx)(o.E, {
                                    tag: "span",
                                    variant: "body-sm/normal",
                                    color: "text-subtle",
                                    children: e,
                                })
                              : null,
                  }),
              })
            : "" !== c.description
              ? (0, a.jsx)(o.E, {
                    className: eK.h_,
                    variant: "body-sm/normal",
                    color: "text-subtle",
                    children: c.description,
                })
              : null;
    return (0, a.jsxs)("div", {
        className: eK.Du,
        children: [
            n.managedCopy ? (0, a.jsx)(er.A, { projectId: n.projectId }) : null,
            (0, a.jsx)("div", {
                className: eK.cW,
                children: (0, a.jsx)(Z.animated.div, {
                    className: eK.zW,
                    inert: !p,
                    style: {
                        opacity: g,
                        transform: m.to((e) => `rotateY(${(e - 1) * 360}deg) scale(${0.9 + 0.1 * e})`),
                    },
                    children: (0, a.jsx)(es.A, {
                        projectId: l.id,
                        coverURL: c.coverURL,
                        renderCover: n.editable
                            ? (e) =>
                                  (0, a.jsx)(eE, {
                                      projectId: l.id,
                                      coverURL: c.coverURL,
                                      className: e,
                                      onUpload: c.setCover,
                                      onConjure: r,
                                      onScreenshot: x,
                                  })
                            : void 0,
                        previewTags: !0,
                        icon: N,
                        name: A,
                        description: w,
                        footer: null != v ? (0, a.jsx)(et.A, { creator: v, guildId: l.guild_id ?? null }) : null,
                    }),
                }),
            }),
            c.coverFromScreenshot
                ? (0, a.jsx)(o.E, {
                      className: eK.UX,
                      variant: "body-sm/normal",
                      color: "text-subtle",
                      children: y.intl.string(C.default.eQFG7M),
                  })
                : null,
        ],
    });
}
function e5(e) {
    let { review: n } = e;
    return (0, a.jsx)("div", { className: eK.Du, children: (0, a.jsx)(eY, { review: n }) });
}
var e3 = l(315629),
    e2 = l(516521),
    e7 = l(99235);
function e8(e) {
    let { handleRef: n, children: l } = e,
        t = i.useRef(null);
    i.useImperativeHandle(n, () => ({ scrollToTop: () => t.current?.scrollToTop() }), []);
    let r = i.useRef(null),
        c = i.useRef(null),
        [o, u] = i.useState(!1);
    return (
        i.useEffect(() => {
            let e = t.current?.getScrollerNode(),
                n = r.current;
            if (null == e || null == n) return;
            let l = new IntersectionObserver(
                (e) => {
                    let [n] = e;
                    return u(n?.isIntersecting === !1);
                },
                { root: e },
            );
            return (l.observe(n), () => l.disconnect());
        }, []),
        i.useEffect(() => {
            let e = t.current?.getScrollerNode(),
                n = c.current;
            if (null == e || null == n) return;
            let l = () => {
                n.style.transform = `translateY(${-e.scrollTop}px)`;
            };
            return (e.addEventListener("scroll", l, { passive: !0 }), () => e.removeEventListener("scroll", l));
        }, []),
        (0, a.jsxs)(a.Fragment, {
            children: [
                (0, a.jsxs)("div", {
                    className: e7.Bi,
                    children: [
                        (0, a.jsx)("div", {
                            className: e7.Ob,
                            "aria-hidden": !0,
                            children: (0, a.jsx)(e3.h, { ref: c, color: "blue", className: e7.ys }),
                        }),
                        (0, a.jsx)(e2.Ch, {
                            ref: t,
                            className: e7.XG,
                            disableFocusRingScope: !0,
                            children: (0, a.jsxs)("div", {
                                className: e7.Qs,
                                children: [l, (0, a.jsx)("div", { ref: r })],
                            }),
                        }),
                    ],
                }),
                (0, a.jsx)("div", { className: s()(e7.Rv, { [e7.a0]: o }), "aria-hidden": !0 }),
            ],
        })
    );
}
var e4 = l(787032);
function e6(e) {
    let { projectId: n, publishOptions: l, entryPoint: t, savingRef: s, transitionState: c, onClose: o } = e,
        u = (0, R.Ay)(n, l),
        d = (0, r.bG)([w.Ay], () => w.Ay.getProject(n), [n]);
    return (i.useEffect(() => {
        (null == d || null == u) && o();
    }, [d, u, o]),
    null == d || null == u)
        ? null
        : (0, a.jsx)(e9, { project: d, publish: u, entryPoint: t, savingRef: s, transitionState: c, onClose: o });
}
function e9(e) {
    let { project: n, publish: l, entryPoint: t, savingRef: b, transitionState: R, onClose: Z } = e,
        H = (function (e, n) {
            var l;
            let a = (0, F.A)(e.id),
                t = (0, M.AJ)(e.id),
                s = ((l = e.id), (0, r.bG)([P.A], () => P.A.getPublishStatus(l)?.previewDevicePermissions ?? Q)),
                c = (function (e) {
                    let n = (0, X.A)(e, { loadShareLinks: !1 }),
                        [l, a] = i.useState(null),
                        { access: t, canChange: s, changeMode: r } = n,
                        c = i.useCallback(() => (null != l && l !== t && s ? r(l) : Promise.resolve(!0)), [l, t, s, r]);
                    return { value: l ?? t, setValue: a, canChange: s && !n.changing, save: c };
                })(e.id),
                o = (0, r.bG)([P.A], () => P.A.getPublishStatus(e.id), [e.id]),
                [u, d] = i.useState(e.name),
                [p, h] = i.useState(!1),
                [m, g] = i.useState(!1),
                v = (0, w.PV)(e),
                f = u.trim(),
                x = v ? (0, W.p)(f) : null,
                j = "guild" === e.install_scope,
                b = (0, r.bG)([w.Ay], () => w.Ay.getIntegrationStatus(e.id), [e.id]),
                N = (0, $.Zu)(b),
                A = (0, r.bG)(
                    [G.A, _.A, U.A],
                    () => {
                        let l = j && null != n ? G.A.getGuild(n) : null;
                        return null != l && null != N && U.A.can(K.xBc.MANAGE_GUILD, l) ? (0, V.sD)(e, l, N) : null;
                    },
                    [j, n, N, e],
                ),
                I = i.useMemo(() => (null == A ? [] : (0, $.PR)(A)), [A]),
                k = (0, B.a1)(e, o, A),
                L = (0, r.bG)([E.A], () => E.A.getPending(e.id), [e.id]),
                R = (function (e, n) {
                    let l = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
                        a = n?.views ?? null,
                        t = "user" === e.install_scope,
                        s = null != n && (0, S.lE)(n.publishState),
                        c = a?.mounts.appChannels,
                        o = (0, r.cf)(
                            [O.A],
                            () =>
                                Object.fromEntries(
                                    (c ?? []).map((e) => {
                                        let { id: n } = e;
                                        return [n, O.A.getChannel(n)?.name];
                                    }),
                                ),
                            [c],
                        );
                    function u(e) {
                        let l = (0, q.$0)(e, {
                            personal: t,
                            live: s,
                            channelName: (e) => o[e],
                            buildAppChannels: n?.previewAppChannels,
                        });
                        return t ? l : (0, q.mT)(l, e);
                    }
                    function d(e) {
                        return null == l ? e : { ...e, activity: l.activity, voiceChannel: t ? null : l.voiceChannel };
                    }
                    let [p, h] = i.useState(() => (null == a ? null : u(a))),
                        [m, g] = i.useState(() => (null == p ? null : d(p)));
                    if (null == m && null != a) {
                        let e = u(a);
                        (h(e), g(d(e)));
                    }
                    let v = a?.views,
                        f = i.useMemo(() => (null == m || null == v ? null : (0, q.RX)(m, v)), [m, v]),
                        x = i.useCallback((e) => g((n) => (null == n ? n : e(n))), []);
                    if (null == m || null == p || null == a || null == v || null == f) return null;
                    let j = (e) => null != e && f.missingViews.includes(e),
                        b = (e) => [
                            ...(null != e && j(e)
                                ? [
                                      {
                                          value: e,
                                          label: y.intl.formatToPlainString(C.default.qRfT8T, { view: e }),
                                          missing: !0,
                                      },
                                  ]
                                : []),
                            ...v.map((e) => ({ value: e.id, label: e.name, missing: !1 })),
                        ],
                        N = f.channelErrors,
                        A = new Set(a.viewsWithoutAppChannel ?? []),
                        w = p.appChannels.filter((e) => {
                            let { existing: n } = e;
                            return null == n;
                        }).length,
                        E = m.appChannels.filter((e) => {
                            let { existing: n } = e;
                            return null == n;
                        }).length,
                        I = A.size > 0 ? 5 - w + E : m.appChannels.length,
                        P = I >= 5 ? A : new Set(),
                        k = v.filter((e) => P.has(e.id) && !m.appChannels.some((n) => n.view === e.id));
                    return {
                        views: v,
                        personal: t,
                        draft: m,
                        rows: (0, q.zw)(m, v, c ?? [], P),
                        setLaunchable: (e) => x((n) => ({ ...n, activity: e ? (0, q.k5)("activity", p, v) : null })),
                        setPinnableInVoice: (e) =>
                            x((n) => ({ ...n, voiceChannel: e && !t ? (0, q.k5)("voice_channel", p, v) : null })),
                        surfaceChoices: (e) => [
                            { value: null, label: y.intl.string(C.default.tkc5qm), missing: !1 },
                            ...b(e),
                        ],
                        channelChoices: (e) => b(e),
                        setActivity: (e) => x((n) => ({ ...n, activity: e })),
                        setVoiceChannel: (e) => x((n) => ({ ...n, voiceChannel: e })),
                        addAppChannel: () => x((e) => (0, q.fG)(e, v)),
                        addAppChannelForView: (e) => x((n) => (0, q.vI)(n, v, e)),
                        removeAppChannel: (e) => x((n) => Y(n, e, () => null)),
                        renameAppChannel: (e, n) => x((l) => Y(l, e, (e) => ({ ...e, name: n }))),
                        setAppChannelView: (e, n) => x((l) => Y(l, e, (e) => ({ ...e, view: n }))),
                        createdAppChannels: (0, q.aN)(m, c ?? []),
                        setAppChannelPrivate: (e, n) => x((l) => Y(l, e, (e) => ({ ...e, private: n }))),
                        canAddAppChannel: !t && v.length > 0 && I < 5,
                        hasExistingAppChannel: m.appChannels.some((e) => {
                            let { existing: n } = e;
                            return null != n;
                        }),
                        appChannelLimitHint: y.intl.formatToPlainString(C.default.K90CLK, { count: 5 }),
                        channelError: (e) => {
                            switch (N.get(e)) {
                                case "empty":
                                    return y.intl.string(C.default["6Eeo8t"]);
                                case "too_long":
                                    return y.intl.formatToPlainString(C.default["4dSq3U"], { max: 100 });
                                case "unusable":
                                    return y.intl.string(C.default.CUlTpp);
                                case "duplicate":
                                    return y.intl.string(C.default.k4F0ZO);
                                default:
                                    return null;
                            }
                        },
                        missingNotice:
                            0 === f.missingViews.length
                                ? null
                                : y.intl.formatToPlainString(C.default["4k/FdZ"], {
                                      views: f.missingViews.map((e) => v.find((n) => n.id === e)?.name ?? e).join(", "),
                                  }),
                        appChannelsLimitCaption:
                            0 === k.length ? null : y.intl.formatToPlainString(C.default.ksmlIO, { used: 5, limit: 5 }),
                        isMissing: j,
                        blocked: f.blocked,
                        wire: (0, q.OT)(m, p, { live: s, placed: a.placed, mounted: c ?? [] }),
                    };
                })(e, o, L),
                Z = null != R,
                H = i.useMemo(() => {
                    let n = (0, B.Dy)(e, o, k);
                    return Z ? (0, B.Ig)(n) : n;
                }, [e, o, k, Z]),
                J = o?.views?.mounts.appChannels,
                ee = null == R ? H.filter((e) => e.creates).length : (0, q.F7)(R.draft, J ?? []),
                en = ee > 0 && "guild" === e.install_scope && e.guild_id === n,
                el = v && en ? n : null,
                ea = (0, r.bG)(
                    [G.A, U.A],
                    () => {
                        let e = null == el ? null : G.A.getGuild(el);
                        return (
                            null != e &&
                            U.A.can(K.xBc.MANAGE_CHANNELS, e) &&
                            (0, T.n0)(K.rbe.GUILD_APP, U.A.can(K.xBc.VIEW_CHANNEL, e), U.A.can(K.xBc.CONNECT, e))
                        );
                    },
                    [el],
                ),
                ei = (0, r.bG)([G.A], () => (null == n ? null : G.A.getGuild(n)), [n]),
                et = (0, r.bG)([D.default], () => D.default.getCurrentUser());
            return {
                projectId: e.id,
                reason: k,
                personal: "user" === e.install_scope,
                editable: v,
                managedCopy: t,
                identity: a,
                name: u,
                setName: d,
                nameError: x,
                includes: H,
                placement: R,
                appChannelsPrivate: ea && null == R ? { isPrivate: m, setPrivate: g, shared: ee > 1 } : null,
                placedChannelsPrivate:
                    ea && null != R && R.createdAppChannels.length > 0
                        ? { channels: R.createdAppChannels, setPrivate: R.setAppChannelPrivate }
                        : null,
                appChannelsPrivateDenied: en && !ea,
                devicePermissions: s,
                botPermissions: I,
                remix: c,
                destination:
                    "user" === e.install_scope
                        ? null != et
                            ? { type: "account", user: et }
                            : null
                        : null != ei
                          ? { type: "server", guild: ei }
                          : null,
                saving: p,
                save: async function (n) {
                    let { publishing: l, skipInvalidName: i = !1 } = n;
                    if (p || (null != x && !i)) return !1;
                    let t = null == x;
                    h(!0);
                    try {
                        if (
                            (v &&
                                ((t && f !== e.name) || a.changed) &&
                                (await (0, z.CW)(e.id, { ...a.changes, ...(t ? { name: f } : {}) })),
                            !(await c.save()))
                        )
                            throw Error("Saving who can make a copy failed");
                        return (l && null != A && (await (0, z.rj)(e.id, A)), !0);
                    } finally {
                        h(!1);
                    }
                },
            };
        })(n, l.guildId),
        [J, ee] = i.useState("profile"),
        [en, el] = i.useState("profile"),
        ea = i.useRef(null),
        [ei, et] = i.useState(!1);
    i.useEffect(() => {
        R === p.ip.ENTERED && et(!0);
    }, [R]);
    let [es, er] = i.useState(null);
    async function ec(e) {
        if (b.current) return null;
        (er(null), (b.current = !0));
        try {
            return await H.save({ publishing: e, skipInvalidName: !e });
        } catch (n) {
            return (
                e ? er((0, L.E)(n)) : (0, h.P0)({ text: y.intl.string(C.default.Fi7boI), variant: "critical" }), !1
            );
        } finally {
            b.current = !1;
        }
    }
    async function eo(e) {
        (await ec(!1)) != null && (Z(), e(n.id));
    }
    function eu(e) {
        (ee(e), el(null), ea.current?.scrollToTop());
    }
    i.useEffect(() => {
        er(null);
    }, [H.name, H.identity?.iconURL, H.identity?.description, H.identity?.coverURL, H.remix?.value]);
    let ed = es ?? l.failure,
        ep =
            null != ed
                ? (0, a.jsx)(c.B, {
                      fullWidth: !1,
                      padding: { top: 8, right: 24, bottom: 0, left: 24 },
                      children: (0, a.jsx)(o.E, {
                          variant: "body-sm/normal",
                          color: "text-feedback-critical",
                          role: "alert",
                          children: ed,
                      }),
                  })
                : null,
        eh = l.disabled || null != H.nameError || H.placement?.blocked === !0;
    return (0, a.jsx)(u.d, {
        transitionState: R,
        onClose: Z,
        dismissable: !H.saving,
        size: "md",
        "aria-label": eJ(J, H.personal),
        children: (0, a.jsxs)("div", {
            className: e4.gY,
            children: [
                (0, a.jsx)("div", {
                    className: e4.AS,
                    children: (0, a.jsx)(m.m, {
                        text: y.intl.string(y.t.cpT0Cq),
                        children: (0, a.jsx)(g.K, {
                            icon: v.XLargeIcon,
                            variant: "icon-only",
                            size: "sm",
                            "aria-label": y.intl.string(y.t.cpT0Cq),
                            disabled: H.saving,
                            onClick: Z,
                        }),
                    }),
                }),
                (0, a.jsx)(e8, {
                    handleRef: ea,
                    children: (0, a.jsxs)("div", {
                        className: e4.S8,
                        children: [
                            (0, a.jsx)(e0, { step: J, personal: H.personal }),
                            (0, a.jsx)("div", {
                                className: e4.hP,
                                children: (0, a.jsxs)(f.t, {
                                    activeSlide: J,
                                    width: "100%",
                                    centered: !1,
                                    shouldUseMediaQueriesForSizing: !0,
                                    slideWrapperClassName: e4.M6,
                                    onSlideReady: el,
                                    children: [
                                        (0, a.jsx)(f.q, {
                                            id: "profile",
                                            children: (0, a.jsx)(e1, {
                                                review: H,
                                                project: n,
                                                revealCard: ei,
                                                onConjureIcon: () => eo(A),
                                                onConjureCover: () => eo(N),
                                            }),
                                        }),
                                        (0, a.jsx)(f.q, { id: "settings", children: (0, a.jsx)(e5, { review: H }) }),
                                    ],
                                }),
                            }),
                        ],
                    }),
                }),
                ep,
                (0, a.jsx)(d.H, {
                    leading: (0, a.jsxs)("div", {
                        className: s()(e4.wu, { [e4.JY]: "settings" === J }),
                        children: [
                            (0, a.jsx)("div", {
                                className: e4.G4,
                                children: (0, a.jsx)(x.$, {
                                    variant: "secondary",
                                    text: y.intl.string(y.t["ETE/oC"]),
                                    disabled: H.saving,
                                    onClick: Z,
                                }),
                            }),
                            "settings" === J
                                ? (0, a.jsx)(j.Q, {
                                      variant: "secondary",
                                      text: y.intl.string(y.t["13/7kX"]),
                                      disabled: H.saving,
                                      onClick: () => eu("profile"),
                                  })
                                : null,
                        ],
                    }),
                    actions: [
                        "profile" === J
                            ? {
                                  variant: "primary",
                                  text: y.intl.string(y.t.PDTjLN),
                                  disabled: null != H.nameError || H.saving,
                                  autoFocus: !1,
                                  onClick: () => eu("settings"),
                              }
                            : {
                                  variant: "primary",
                                  text: l.label,
                                  loading: H.saving,
                                  disabled: eh,
                                  autoFocus: !1,
                                  onClick: async function (e) {
                                      e.detail > 1 ||
                                          "settings" !== en ||
                                          (await (async function () {
                                              var e, a;
                                              let i, s;
                                              if ((await ec(!0)) !== !0) return;
                                              let { placement: r } = H;
                                              (null != r &&
                                                  null != E.A.getPending(n.id) &&
                                                  ((e = n.id),
                                                  (a = r.draft),
                                                  (s =
                                                      null != (i = P.A.getPublishStatus(e)) &&
                                                      (0, S.lE)(i.publishState) &&
                                                      null != i.views &&
                                                      !(0, k.T)(i.views, a)),
                                                  I.h.dispatch({
                                                      type: "CONJURE_PENDING_VIEW_PLACEMENT_SET",
                                                      projectId: e,
                                                      placement: s
                                                          ? null
                                                          : { activity: a.activity, voiceChannel: a.voiceChannel },
                                                  })),
                                                  l.run(
                                                      t,
                                                      (function (e) {
                                                          let { appChannelsPrivate: n, placement: l } = e,
                                                              a = l?.wire ?? null,
                                                              i = a?.app_channels.some((e) => e.private) ?? !1;
                                                          return {
                                                              appChannelsPrivate: n?.isPrivate || i,
                                                              ...(null != a ? { viewMounts: a } : {}),
                                                          };
                                                      })(H),
                                                  ),
                                                  Z());
                                          })());
                                  },
                              },
                    ],
                }),
            ],
        }),
    });
}
