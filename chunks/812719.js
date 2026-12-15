l.d(n, { default: () => e6 });
var i = l(477900),
    a = l(582128),
    t = l(503698),
    s = l.n(t),
    r = l(855986),
    c = l(331322),
    o = l(834730),
    d = l(234103),
    u = l(696208),
    p = l(231723),
    h = l(858899),
    m = l(866665),
    g = l(408278),
    v = l(972213),
    x = l(430690),
    f = l(43990),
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
    T = l(738604),
    R = l(495273),
    _ = l(317525),
    G = l(71393),
    U = l(576705),
    F = l(287809),
    D = l(961553),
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
    Z = l(652215),
    H = l(156150),
    K = l(140735),
    J = l(534514),
    ee = l(844222),
    en = l(717421),
    el = l(765178),
    ei = l(34011),
    ea = l(631030),
    et = l(827656),
    es = l(464680),
    er = l(407431);
l(951178);
var ec = l(104299),
    eo = l(289873),
    ed = l(939249),
    eu = l(750943),
    ep = l(307301),
    eh = l(515718),
    em = l(688954),
    eg = l(463660),
    ev = l(265872),
    ex = l(165862),
    ef = l(477782),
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
            align: d = "left",
            children: u,
        } = e,
        [p, m] = a.useState(!1),
        g = a.useRef(null),
        v = a.useRef(null),
        x = a.useCallback(() => m(!1), []);
    return (0, i.jsxs)(i.Fragment, {
        children: [
            (0, i.jsx)(ev.Y, {
                targetElementRef: g,
                shouldShow: p,
                onRequestClose: x,
                position: "bottom",
                align: d,
                animation: ev.Y.Animation.NONE,
                renderPopout: (e) => {
                    let { closePopout: l } = e;
                    return (0, i.jsxs)(ex.W, {
                        navId: n,
                        "aria-label": t,
                        onClose: l,
                        onSelect: l,
                        children: [
                            (0, i.jsx)(ef.Dr, {
                                id: `${n}-upload`,
                                label: y.intl.string(y.t["MsUY/S"]),
                                iconLeft: ej.UploadIcon,
                                leadingAccessory: { type: "icon", icon: ej.UploadIcon },
                                action: () => {
                                    (x(), v.current?.activateUploadDialogue());
                                },
                            }),
                            (0, i.jsx)(ef.Dr, {
                                id: `${n}-conjure`,
                                label: y.intl.string(C.default.vrKnie),
                                iconLeft: eb.MagicWandIcon,
                                leadingAccessory: { type: "icon", icon: eb.MagicWandIcon },
                                action: () => {
                                    (x(), r());
                                },
                            }),
                            null != c
                                ? (0, i.jsx)(ef.Dr, {
                                      id: `${n}-screenshot`,
                                      label: y.intl.string(C.default.oNaz83),
                                      iconLeft: eC.ImageIcon,
                                      leadingAccessory: { type: "icon", icon: eC.ImageIcon },
                                      action: () => {
                                          (x(), c());
                                      },
                                  })
                                : null,
                        ],
                    });
                },
                children: () => (0, i.jsx)("div", { ref: g, className: o, children: u(() => m((e) => !e)) }),
            }),
            (0, i.jsx)(ey.Ay, {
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
    let { projectId: n, coverURL: l, className: t, onUpload: c, onConjure: d, onScreenshot: u } = e,
        p = (0, r.bG)([w.Ay], () => {
            let e = w.Ay.getProject(n);
            return null != e && (0, w.jf)(e) && w.Ay.getIntegrationStatus(n)?.has_activity === !0;
        }),
        [m, g] = a.useState(!1),
        v = a.useCallback(async () => {
            g(!0);
            try {
                let e = await (async function (e) {
                    let n = await (0, eg.jb)(e),
                        l = await (0, em.h)(e, "/agent/cover-screenshot", null == n ? {} : { query: { id: n } });
                    if (404 === l.status) return null;
                    if (!l.ok) throw Error(`cover screenshot failed (${l.status})`);
                    return (0, eh.We)(await l.blob());
                })(n);
                null != e ? u(e) : (0, h.P0)({ text: y.intl.string(C.default.KW9Lbz), variant: "critical" });
            } catch {
                (0, h.P0)({ text: y.intl.string(C.default["/SoEe4"]), variant: "critical" });
            } finally {
                g(!1);
            }
        }, [n, u]),
        x = y.intl.string(null != l ? C.default.hWGi2y : C.default.HX14dX),
        f = m
            ? (0, i.jsx)("span", {
                  className: eA.FG,
                  children: (0, i.jsx)(eo.y, { type: eo.t.SPINNING_CIRCLE_SIMPLE }),
              })
            : null;
    return (0, i.jsx)(ew, {
        navId: "conjure-app-cover",
        label: x,
        onUpload: c,
        onConjure: d,
        onScreenshot: p ? v : void 0,
        targetClassName: eA.zt,
        align: "right",
        children: (e) =>
            null != l
                ? (0, i.jsxs)(ed.D, {
                      className: s()(t, eA.cV),
                      "aria-label": x,
                      "aria-haspopup": "menu",
                      "aria-busy": m,
                      onClick: m ? void 0 : e,
                      children: [
                          (0, i.jsx)("img", { className: eA.N4, src: l, alt: "" }),
                          (0, i.jsx)("span", {
                              className: eA.E7,
                              "aria-hidden": !0,
                              children: (0, i.jsx)(eu.ImagePlusIcon, { size: "md", color: "currentColor" }),
                          }),
                          f,
                      ],
                  })
                : (0, i.jsx)(ed.D, {
                      className: s()(t, eA.cV, eA.bl),
                      "aria-haspopup": "menu",
                      "aria-busy": m,
                      onClick: m ? void 0 : e,
                      children: m
                          ? f
                          : (0, i.jsxs)("span", {
                                className: eA.HF,
                                children: [
                                    (0, i.jsx)(ep.PlusSmallIcon, {
                                        size: "sm",
                                        color: "currentColor",
                                        "aria-hidden": !0,
                                    }),
                                    (0, i.jsx)(o.E, {
                                        tag: "span",
                                        variant: "body-md/medium",
                                        color: "none",
                                        children: x,
                                    }),
                                ],
                            }),
                  }),
    });
}
function eI(e) {
    let { iconURL: n, onUpload: l, onConjure: a, fill: t = !1 } = e;
    return (0, i.jsx)("div", {
        className: s()(eA.My, { [eA.GS]: t }),
        children: (0, i.jsx)(ew, {
            navId: "conjure-app-icon",
            label: y.intl.string(y.t["6yrpFR"]),
            onUpload: l,
            onConjure: a,
            targetClassName: eA.aC,
            children: (e) => (0, i.jsx)(eP, { iconURL: n, onClick: e }),
        }),
    });
}
function eP(e) {
    let { iconURL: n, onClick: l } = e;
    return null != n
        ? (0, i.jsxs)(ed.D, {
              className: eA.gb,
              "aria-label": y.intl.string(y.t["6yrpFR"]),
              "aria-haspopup": "menu",
              onClick: l,
              children: [
                  (0, i.jsx)("img", { className: eA.Dp, src: n, alt: "" }),
                  (0, i.jsx)("span", {
                      className: eA.E7,
                      "aria-hidden": !0,
                      children: (0, i.jsx)(eu.ImagePlusIcon, { size: "xs", color: "currentColor" }),
                  }),
              ],
          })
        : (0, i.jsx)(ed.D, {
              className: s()(eA.gb, eA.YX),
              "aria-label": y.intl.string(y.t["MsUY/S"]),
              "aria-haspopup": "menu",
              onClick: l,
              children: (0, i.jsx)(eu.ImagePlusIcon, { size: "md", color: "currentColor" }),
          });
}
var eS = l(31300),
    ek = l(983851),
    eL = l(901117),
    eT = l(231483),
    eR = l(143129),
    e_ = l(150934),
    eG = l(323384),
    eU = l(559106),
    eF = l(805251),
    eD = l(885574),
    eM = l(981161);
function ez(e) {
    let { label: n, info: l, children: a } = e;
    return (0, i.jsxs)("div", {
        className: eM.nM,
        children: [
            (0, i.jsxs)("div", {
                className: eM.Pf,
                children: [
                    (0, i.jsx)(o.E, {
                        variant: "body-sm/medium",
                        color: "text-subtle",
                        "aria-hidden": !0,
                        children: n,
                    }),
                    null != l
                        ? (0, i.jsx)(m.m, {
                              text: l,
                              asContainer: !0,
                              ariaHidden: !0,
                              children: (0, i.jsx)(eU.vN, {
                                  children: (0, i.jsx)("span", {
                                      className: eM.pq,
                                      role: "img",
                                      "aria-label": l,
                                      tabIndex: 0,
                                      children: (0, i.jsx)(eD.CircleInformationIcon, {
                                          size: "xxs",
                                          color: "currentColor",
                                      }),
                                  }),
                              }),
                          })
                        : null,
                ],
            }),
            a,
        ],
    });
}
function eV(e) {
    let { remix: n, disabled: l } = e,
        { value: a, setValue: t, canChange: s } = n;
    if (null == a) return null;
    let r = y.intl.string(C.default.ZwhEmP);
    return (0, i.jsx)(ez, {
        label: r,
        info: y.intl.string(C.default.llZUpk),
        children: (0, i.jsx)(eR.d, {
            label: r,
            hideLabel: !0,
            checked: "public" === a,
            disabled: !s || l,
            onChange: (e) => t(e ? "public" : "collaborators"),
        }),
    });
}
var eW = l(78921),
    eq = l(229171);
let eO = { screen_capture: eS.ScreenIcon, connect_user_to_voice: ek.VoiceNormalIcon };
function eY(e) {
    let { review: n, addingToServer: l } = e,
        { appChannelsPrivate: a, placedChannelsPrivate: t, placement: s } = n,
        r = s?.rows ?? [],
        c = r.filter((e) => e.missing),
        d = null == s ? n.includes.filter((e) => e.creates).length : 0,
        u = a?.shared ?? (n.appChannelsPrivateDenied && d > 1);
    function p(e) {
        return e.creates
            ? null != t
                ? {
                      checked:
                          t.channels.find((n) => {
                              let { key: l } = n;
                              return l === e.key;
                          })?.isPrivate ?? !1,
                      onChange: (n) => t.setPrivate(e.key, n),
                      disabled: n.saving,
                  }
                : n.appChannelsPrivateDenied
                  ? { checked: !1, disabled: !0 }
                  : null
            : null;
    }
    return (0, i.jsxs)(i.Fragment, {
        children: [
            r.length > 0 || n.includes.length > 0
                ? (0, i.jsxs)("section", {
                      className: eq.uW,
                      children: [
                          (0, i.jsx)(o.E, {
                              variant: "body-sm/medium",
                              color: "text-subtle",
                              children: y.intl.string(n.personal ? C.default.BqNMms : C.default.URZXGf),
                          }),
                          (0, i.jsxs)("ul", {
                              className: eq.Ge,
                              children: [
                                  r.map((e) =>
                                      (0, i.jsx)(
                                          eQ,
                                          {
                                              row: e,
                                              addingToServer: l,
                                              privateChoice: p,
                                              onAddAppChannel:
                                                  null == s ||
                                                  s.personal ||
                                                  !s.canAddAppChannel ||
                                                  e.missing ||
                                                  0 !== e.appChannels.length ||
                                                  "cant_add" === e.status
                                                      ? void 0
                                                      : () => s.addAppChannelForView(e.view),
                                              disabled: n.saving,
                                          },
                                          `view:${e.view}`,
                                      ),
                                  ),
                                  n.includes.map((e) => {
                                      let t =
                                          !e.creates || null != s || u
                                              ? null
                                              : null != a
                                                ? { checked: a.isPrivate, onChange: a.setPrivate, disabled: n.saving }
                                                : n.appChannelsPrivateDenied
                                                  ? { checked: !1, disabled: !0 }
                                                  : null;
                                      return (0, i.jsx)(
                                          eX,
                                          {
                                              icon:
                                                  "app_channel" === e.icon && e.creates && a?.isPrivate
                                                      ? eL.AppsLockIcon
                                                      : eW.P[e.icon],
                                              label: e.label,
                                              appChannelLabel: l && "app_channel" === e.icon ? "tooltip" : void 0,
                                              isNew: !l && e.isNew,
                                              trailing: null != t ? (0, i.jsx)(eB, { ...t }) : null,
                                          },
                                          e.key,
                                      );
                                  }),
                              ],
                          }),
                          s?.appChannelsLimitCaption != null
                              ? (0, i.jsx)(o.E, {
                                    variant: "body-xs/normal",
                                    color: "text-feedback-warning",
                                    children: s.appChannelsLimitCaption,
                                })
                              : null,
                          c.length > 0
                              ? (0, i.jsx)(o.E, {
                                    variant: "body-sm/normal",
                                    color: "text-feedback-critical",
                                    role: "alert",
                                    children: y.intl.formatToPlainString(C.default.Z36A4Q, {
                                        views: c.map((e) => e.name).join(", "),
                                    }),
                                })
                              : null,
                      ],
                  })
                : null,
            n.botPermissions.length > 0
                ? (0, i.jsxs)("section", {
                      className: eq.uW,
                      children: [
                          (0, i.jsx)(o.E, {
                              variant: "body-sm/medium",
                              color: "text-subtle",
                              children: y.intl.string(C.default.pPFwQW),
                          }),
                          (0, i.jsx)("ul", {
                              className: eq.Ge,
                              children: n.botPermissions.map((e) =>
                                  (0, i.jsx)(eX, { icon: eT.ShieldIcon, label: e }, e),
                              ),
                          }),
                      ],
                  })
                : null,
            n.devicePermissions.length > 0
                ? (0, i.jsxs)("section", {
                      className: eq.uW,
                      children: [
                          (0, i.jsx)(o.E, {
                              variant: "body-sm/medium",
                              color: "text-subtle",
                              children: y.intl.string(C.default.LnqeFd),
                          }),
                          (0, i.jsx)("ul", {
                              className: eq.Ge,
                              children: n.devicePermissions.map((e) =>
                                  (0, i.jsx)(eX, { icon: eO[e], label: y.intl.string(B.sP[e]) }, e),
                              ),
                          }),
                      ],
                  })
                : null,
            (0, i.jsxs)("div", {
                className: eq.W0,
                children: [
                    null == s && u
                        ? (0, i.jsx)(e$, {
                              label: y.intl.string(C.default.Ibrgwj),
                              checked: a?.isPrivate === !0,
                              onChange: a?.setPrivate,
                              disabled: n.saving || null == a,
                          })
                        : null,
                    (0, i.jsx)(eV, { remix: n.remix, disabled: n.saving }),
                ],
            }),
        ],
    });
}
function e$(e) {
    let { label: n, info: l, checked: a, onChange: t, disabled: s } = e;
    return (0, i.jsx)(ez, {
        label: n,
        info: l,
        children: (0, i.jsx)(eR.d, { label: n, hideLabel: !0, checked: a, disabled: s, onChange: t }),
    });
}
function eB(e) {
    let { checked: n, onChange: l, disabled: a } = e;
    return (0, i.jsx)("div", {
        className: eq.mr,
        children: (0, i.jsx)(e_.S, {
            label: y.intl.string(C.default.RSyIc9),
            labelType: "secondary",
            checked: n,
            onChange: l,
            disabled: a,
        }),
    });
}
function eQ(e) {
    let { row: n, addingToServer: l, privateChoice: a, onAddAppChannel: t, disabled: s } = e;
    return n.missing
        ? (0, i.jsx)(eX, {
              icon: eG.AppsIcon,
              label: y.intl.formatToPlainString(C.default.qRfT8T, { view: n.name }),
              invalid: !0,
              detail: n.channels.map((e) => `#${e}`).join(", "),
          })
        : 0 === n.appChannels.length
          ? (0, i.jsx)(eX, {
                icon: eG.AppsIcon,
                label: n.name,
                status: null != t ? void 0 : n.status,
                trailing:
                    null != t
                        ? (0, i.jsx)(f.$, {
                              variant: "secondary",
                              size: "sm",
                              text: y.intl.string(C.default["3g7BVY"]),
                              "aria-label": `${y.intl.string(C.default["3g7BVY"])}: ${n.name}`,
                              disabled: s,
                              onClick: t,
                          })
                        : null,
            })
          : (0, i.jsx)(i.Fragment, {
                children: n.appChannels.map((e) => {
                    let n = a(e);
                    return (0, i.jsx)(
                        eX,
                        {
                            icon: n?.checked ? eL.AppsLockIcon : eG.AppsIcon,
                            label: e.name,
                            appChannelLabel: l ? "tooltip" : "inline",
                            isNew: !l && e.creates,
                            trailing: null != n ? (0, i.jsx)(eB, { ...n }) : null,
                        },
                        e.key,
                    );
                }),
            });
}
function eX(e) {
    let {
            icon: n,
            label: l,
            isNew: a = !1,
            invalid: t = !1,
            appChannelLabel: s,
            detail: r,
            status: c,
            trailing: d,
        } = e,
        u = null != s ? y.intl.string(C.default.xI4N6Q) : null,
        p = (0, i.jsxs)(i.Fragment, {
            children: [
                (0, i.jsx)(n, { size: "refresh_sm", color: "currentColor", className: eq.aL, "aria-hidden": !0 }),
                (0, i.jsx)("div", {
                    className: eq.xZ,
                    children: (0, i.jsx)(o.E, {
                        variant: "body-md/medium",
                        color: t ? "text-feedback-critical" : "text-default",
                        lineClamp: 1,
                        children: l,
                    }),
                }),
            ],
        });
    return (0, i.jsxs)("li", {
        className: eq.nM,
        children: [
            "tooltip" === s && l !== u
                ? (0, i.jsx)(eU.vN, {
                      within: !0,
                      children: (0, i.jsx)("div", {
                          className: eq.xZ,
                          children: (0, i.jsx)(m.m, {
                              text: u,
                              children: (0, i.jsx)("div", {
                                  className: eq.HA,
                                  role: "img",
                                  "aria-label": l,
                                  tabIndex: 0,
                                  children: p,
                              }),
                          }),
                      }),
                  })
                : p,
            "inline" === s
                ? (0, i.jsx)("div", {
                      className: eq.Ji,
                      children: (0, i.jsx)(o.E, { variant: "body-xs/normal", color: "text-subtle", children: u }),
                  })
                : null,
            null != r && "" !== r
                ? (0, i.jsx)("div", {
                      className: eq.qn,
                      children: (0, i.jsx)(o.E, {
                          variant: "body-sm/normal",
                          color: "text-subtle",
                          lineClamp: 1,
                          children: r,
                      }),
                  })
                : null,
            a || null != c || null != d
                ? (0, i.jsxs)("div", {
                      className: eq.mA,
                      children: [
                          a ? (0, i.jsx)(eF.E, { type: "new", variant: "primary" }) : null,
                          "cant_add" === c
                              ? (0, i.jsx)(o.E, {
                                    variant: "body-xs/medium",
                                    color: "text-feedback-warning",
                                    children: y.intl.string(C.default.TK2mQq),
                                })
                              : "unplaced" === c
                                ? (0, i.jsx)(o.E, {
                                      variant: "body-xs/medium",
                                      color: "text-muted",
                                      children: y.intl.string(C.default.IvElKv),
                                  })
                                : null,
                          d,
                      ],
                  })
                : null,
        ],
    });
}
var eZ = l(701750);
let eH = ["profile", "settings"];
function eK(e) {
    return 1 - (1 - e) ** 3;
}
function eJ(e, n) {
    return "settings" === e ? y.intl.string(C.default.Ob7znG) : y.intl.string(n ? C.default.Jozt2g : C.default.bf78Om);
}
function e0(e) {
    let { step: n, personal: l } = e,
        t = a.useRef(null),
        s = eH.indexOf(n);
    return (
        a.useLayoutEffect(() => {
            t.current?.focus();
        }, []),
        a.useEffect(() => {
            "settings" === n && t.current?.focus();
        }, [n]),
        (0, i.jsxs)("div", {
            className: eZ.wx,
            children: [
                (0, i.jsx)("div", {
                    className: eZ.Ci,
                    "aria-hidden": !0,
                    children: eH.map((e, n) => (0, i.jsx)("span", { className: n === s ? eZ.eY : eZ.PM }, e)),
                }),
                (0, i.jsxs)("div", {
                    ref: t,
                    className: eZ.Lv,
                    tabIndex: -1,
                    children: [
                        (0, i.jsx)(K.A, {
                            children: y.intl.formatToPlainString(C.default.rkQv0y, { step: s + 1, count: eH.length }),
                        }),
                        (0, i.jsx)("div", {
                            className: eZ.YC,
                            children: eH.map((e) =>
                                (0, i.jsxs)(
                                    "div",
                                    {
                                        className: e === n ? eZ.DD : eZ.pu,
                                        children: [
                                            (0, i.jsx)(J.D, {
                                                variant: "heading-lg/medium",
                                                color: "text-strong",
                                                children: eJ(e, l),
                                            }),
                                            (0, i.jsx)(o.E, {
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
        { reducedMotion: d } = a.useContext(ee.C),
        u = t || d.enabled,
        [p, h] = a.useState(u),
        { spin: m } = (0, en.z)(
            {
                spin: +!!u,
                delay: 150,
                config: { duration: 800, easing: eK },
                onRest: (e) => {
                    1 === e.value.spin && h(!0);
                },
            },
            "respect-motion-settings",
        ),
        { fade: g } = (0, en.z)({ fade: +!!u, delay: 150, config: { duration: 300 } }, "respect-motion-settings"),
        { owner: v } = (0, ea.A)(l, !0),
        { setScreenshotCover: x } = c,
        f = a.useCallback(
            (e) => {
                (x(e), el.O.announce(y.intl.string(C.default.eQFG7M), "polite"));
            },
            [x],
        ),
        j = y.intl.string(C.default.knevPu),
        b = y.intl.string(C.default.ynaGa1),
        N = n.editable
            ? (0, i.jsx)(eI, { fill: !0, iconURL: c.iconURL, onUpload: c.setIcon, onConjure: s })
            : null != c.iconURL
              ? (0, i.jsx)("img", { alt: "", src: c.iconURL, className: eZ.Kk })
              : (0, i.jsx)(ec.A, {
                    applicationId: l.preview_application_id ?? l.application_id,
                    name: n.name,
                    glyphSize: 20,
                    className: eZ.oL,
                }),
        A = n.editable
            ? (0, i.jsx)("div", {
                  className: eZ.uE,
                  children: (0, i.jsx)(ei.w, {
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
                      textVariant: "body-md/medium",
                      preview: (e) =>
                          "" !== e
                              ? (0, i.jsx)(o.E, {
                                    tag: "span",
                                    variant: "body-md/medium",
                                    color: "text-strong",
                                    children: e,
                                })
                              : null,
                  }),
              })
            : (0, i.jsx)(o.E, { variant: "body-md/medium", color: "text-strong", lineClamp: 1, children: n.name }),
        w = n.editable
            ? (0, i.jsx)("div", {
                  className: eZ.uE,
                  children: (0, i.jsx)(ei.w, {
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
                      textVariant: "body-xs/normal",
                      preview: (e, n) => {
                          let { focused: l } = n;
                          return "" !== e
                              ? (0, i.jsx)(o.E, {
                                    tag: "span",
                                    variant: "body-xs/normal",
                                    color: "text-subtle",
                                    lineClamp: l ? void 0 : 3,
                                    children: e,
                                })
                              : null;
                      },
                  }),
              })
            : "" !== c.description
              ? (0, i.jsx)(o.E, {
                    className: eZ.h_,
                    variant: "body-xs/normal",
                    color: "text-subtle",
                    lineClamp: 3,
                    children: c.description,
                })
              : null;
    return (0, i.jsxs)("div", {
        className: eZ.Du,
        children: [
            n.managedCopy ? (0, i.jsx)(er.A, { projectId: n.projectId }) : null,
            (0, i.jsx)("div", {
                className: eZ.cW,
                children: (0, i.jsx)(H.animated.div, {
                    className: eZ.zW,
                    inert: !p,
                    style: {
                        opacity: g,
                        transform: m.to((e) => `rotateY(${(e - 1) * 360}deg) scale(${0.9 + 0.1 * e})`),
                    },
                    children: (0, i.jsx)(es.A, {
                        projectId: l.id,
                        coverURL: c.coverURL,
                        renderCover: n.editable
                            ? (e) =>
                                  (0, i.jsx)(eE, {
                                      projectId: l.id,
                                      coverURL: c.coverURL,
                                      className: e,
                                      onUpload: c.setCover,
                                      onConjure: r,
                                      onScreenshot: f,
                                  })
                            : void 0,
                        previewTags: !0,
                        icon: N,
                        name: A,
                        description: w,
                        footer: null != v ? (0, i.jsx)(et.A, { creator: v, guildId: l.guild_id ?? null }) : null,
                    }),
                }),
            }),
            c.coverFromScreenshot
                ? (0, i.jsx)(o.E, {
                      className: eZ.UX,
                      variant: "body-sm/normal",
                      color: "text-subtle",
                      children: y.intl.string(C.default.eQFG7M),
                  })
                : null,
        ],
    });
}
function e5(e) {
    let { review: n } = e,
        l = !n.personal && "first_publish" === n.reason;
    return (0, i.jsx)("div", {
        className: n.personal ? eZ.Du : eZ.dI,
        children: (0, i.jsx)(eY, { review: n, addingToServer: l }),
    });
}
var e3 = l(315629),
    e2 = l(516521),
    e7 = l(99235);
function e8(e) {
    let { handleRef: n, children: l } = e,
        t = a.useRef(null);
    a.useImperativeHandle(n, () => ({ scrollToTop: () => t.current?.scrollToTop() }), []);
    let r = a.useRef(null),
        c = a.useRef(null),
        [o, d] = a.useState(!1);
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
                n = c.current;
            if (null == e || null == n) return;
            let l = () => {
                n.style.transform = `translateY(${-e.scrollTop}px)`;
            };
            return (e.addEventListener("scroll", l, { passive: !0 }), () => e.removeEventListener("scroll", l));
        }, []),
        (0, i.jsxs)(i.Fragment, {
            children: [
                (0, i.jsxs)("div", {
                    className: e7.Bi,
                    children: [
                        (0, i.jsx)("div", {
                            className: e7.Ob,
                            "aria-hidden": !0,
                            children: (0, i.jsx)(e3.h, { ref: c, color: "blue", className: e7.ys }),
                        }),
                        (0, i.jsx)(e2.Ch, {
                            ref: t,
                            className: e7.XG,
                            disableFocusRingScope: !0,
                            children: (0, i.jsxs)("div", {
                                className: e7.Qs,
                                children: [l, (0, i.jsx)("div", { ref: r })],
                            }),
                        }),
                    ],
                }),
                (0, i.jsx)("div", { className: s()(e7.Rv, { [e7.a0]: o }), "aria-hidden": !0 }),
            ],
        })
    );
}
var e4 = l(787032);
function e6(e) {
    let { projectId: n, publishOptions: l, entryPoint: t, savingRef: s, transitionState: c, onClose: o } = e,
        d = (0, T.Ay)(n, l),
        u = (0, r.bG)([w.Ay], () => w.Ay.getProject(n), [n]);
    return (a.useEffect(() => {
        (null == u || null == d) && o();
    }, [u, d, o]),
    null == u || null == d)
        ? null
        : (0, i.jsx)(e9, { project: u, publish: d, entryPoint: t, savingRef: s, transitionState: c, onClose: o });
}
function e9(e) {
    let { project: n, publish: l, entryPoint: t, savingRef: b, transitionState: T, onClose: H } = e,
        K = (function (e, n) {
            var l;
            let i = (0, D.A)(e.id),
                t = (0, M.AJ)(e.id),
                s = ((l = e.id), (0, r.bG)([P.A], () => P.A.getPublishStatus(l)?.previewDevicePermissions ?? Q)),
                c = (function (e) {
                    let n = (0, X.A)(e, { loadShareLinks: !1 }),
                        [l, i] = a.useState(null),
                        { access: t, canChange: s, changeMode: r } = n,
                        c = a.useCallback(() => (null != l && l !== t && s ? r(l) : Promise.resolve(!0)), [l, t, s, r]);
                    return { value: l ?? t, setValue: i, canChange: s && !n.changing, save: c };
                })(e.id),
                o = (0, r.bG)([P.A], () => P.A.getPublishStatus(e.id), [e.id]),
                [d, u] = a.useState(e.name),
                [p, h] = a.useState(!1),
                [m, g] = a.useState(!1),
                v = (0, w.PV)(e),
                x = d.trim(),
                f = v ? (0, W.p)(x) : null,
                j = "guild" === e.install_scope,
                b = (0, r.bG)([w.Ay], () => w.Ay.getIntegrationStatus(e.id), [e.id]),
                N = (0, $.Zu)(b),
                A = (0, r.bG)(
                    [G.A, _.A, U.A],
                    () => {
                        let l = j && null != n ? G.A.getGuild(n) : null;
                        return null != l && null != N && U.A.can(Z.xBc.MANAGE_GUILD, l) ? (0, V.sD)(e, l, N) : null;
                    },
                    [j, n, N, e],
                ),
                I = a.useMemo(() => (null == A ? [] : (0, $.PR)(A)), [A]),
                k = (0, B.a1)(e, o, A),
                L = (0, r.bG)([E.A], () => E.A.getPending(e.id), [e.id]),
                T = (function (e, n) {
                    let l = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
                        i = n?.views ?? null,
                        t = "user" === e.install_scope,
                        s = null != n && (0, S.lE)(n.publishState),
                        c = i?.mounts.appChannels,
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
                    function d(e) {
                        let l = (0, q.$0)(e, {
                            personal: t,
                            live: s,
                            channelName: (e) => o[e],
                            buildAppChannels: n?.previewAppChannels,
                        });
                        return t ? l : (0, q.mT)(l, e);
                    }
                    function u(e) {
                        return null == l ? e : { ...e, activity: l.activity, voiceChannel: t ? null : l.voiceChannel };
                    }
                    let [p, h] = a.useState(() => (null == i ? null : d(i))),
                        [m, g] = a.useState(() => (null == p ? null : u(p)));
                    if (null == m && null != i) {
                        let e = d(i);
                        (h(e), g(u(e)));
                    }
                    let v = i?.views,
                        x = a.useMemo(() => (null == m || null == v ? null : (0, q.RX)(m, v)), [m, v]),
                        f = a.useCallback((e) => g((n) => (null == n ? n : e(n))), []);
                    if (null == m || null == p || null == i || null == v || null == x) return null;
                    let j = (e) => null != e && x.missingViews.includes(e),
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
                        N = x.channelErrors,
                        A = new Set(i.viewsWithoutAppChannel ?? []),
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
                        setLaunchable: (e) => f((n) => ({ ...n, activity: e ? (0, q.k5)("activity", p, v) : null })),
                        setPinnableInVoice: (e) =>
                            f((n) => ({ ...n, voiceChannel: e && !t ? (0, q.k5)("voice_channel", p, v) : null })),
                        surfaceChoices: (e) => [
                            { value: null, label: y.intl.string(C.default.tkc5qm), missing: !1 },
                            ...b(e),
                        ],
                        channelChoices: (e) => b(e),
                        setActivity: (e) => f((n) => ({ ...n, activity: e })),
                        setVoiceChannel: (e) => f((n) => ({ ...n, voiceChannel: e })),
                        addAppChannel: () => f((e) => (0, q.fG)(e, v)),
                        addAppChannelForView: (e) => f((n) => (0, q.vI)(n, v, e)),
                        removeAppChannel: (e) => f((n) => Y(n, e, () => null)),
                        renameAppChannel: (e, n) => f((l) => Y(l, e, (e) => ({ ...e, name: n }))),
                        setAppChannelView: (e, n) => f((l) => Y(l, e, (e) => ({ ...e, view: n }))),
                        createdAppChannels: (0, q.aN)(m, c ?? []),
                        setAppChannelPrivate: (e, n) => f((l) => Y(l, e, (e) => ({ ...e, private: n }))),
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
                            0 === x.missingViews.length
                                ? null
                                : y.intl.formatToPlainString(C.default["4k/FdZ"], {
                                      views: x.missingViews.map((e) => v.find((n) => n.id === e)?.name ?? e).join(", "),
                                  }),
                        appChannelsLimitCaption:
                            0 === k.length ? null : y.intl.formatToPlainString(C.default.ksmlIO, { used: 5, limit: 5 }),
                        isMissing: j,
                        blocked: x.blocked,
                        wire: (0, q.OT)(m, p, { live: s, placed: i.placed, mounted: c ?? [] }),
                    };
                })(e, o, L),
                H = null != T,
                K = a.useMemo(() => {
                    let n = (0, B.Dy)(e, o, k);
                    return H ? (0, B.Ig)(n) : n;
                }, [e, o, k, H]),
                J = o?.views?.mounts.appChannels,
                ee = null == T ? K.filter((e) => e.creates).length : (0, q.F7)(T.draft, J ?? []),
                en = ee > 0 && "guild" === e.install_scope && e.guild_id === n,
                el = v && en ? n : null,
                ei = (0, r.bG)(
                    [G.A, U.A],
                    () => {
                        let e = null == el ? null : G.A.getGuild(el);
                        return (
                            null != e &&
                            U.A.can(Z.xBc.MANAGE_CHANNELS, e) &&
                            (0, R.n0)(Z.rbe.GUILD_APP, U.A.can(Z.xBc.VIEW_CHANNEL, e), U.A.can(Z.xBc.CONNECT, e))
                        );
                    },
                    [el],
                ),
                ea = (0, r.bG)([G.A], () => (null == n ? null : G.A.getGuild(n)), [n]),
                et = (0, r.bG)([F.default], () => F.default.getCurrentUser());
            return {
                projectId: e.id,
                reason: k,
                personal: "user" === e.install_scope,
                editable: v,
                managedCopy: t,
                identity: i,
                name: d,
                setName: u,
                nameError: f,
                includes: K,
                placement: T,
                appChannelsPrivate: ei && null == T ? { isPrivate: m, setPrivate: g, shared: ee > 1 } : null,
                placedChannelsPrivate:
                    ei && null != T && T.createdAppChannels.length > 0
                        ? { channels: T.createdAppChannels, setPrivate: T.setAppChannelPrivate }
                        : null,
                appChannelsPrivateDenied: en && !ei,
                devicePermissions: s,
                botPermissions: I,
                remix: c,
                destination:
                    "user" === e.install_scope
                        ? null != et
                            ? { type: "account", user: et }
                            : null
                        : null != ea
                          ? { type: "server", guild: ea }
                          : null,
                saving: p,
                save: async function (n) {
                    let { publishing: l, skipInvalidName: a = !1 } = n;
                    if (p || (null != f && !a)) return !1;
                    let t = null == f;
                    h(!0);
                    try {
                        if (
                            (v &&
                                ((t && x !== e.name) || i.changed) &&
                                (await (0, z.CW)(e.id, { ...i.changes, ...(t ? { name: x } : {}) })),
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
        [J, ee] = a.useState("profile"),
        [en, el] = a.useState("profile"),
        ei = a.useRef(null),
        [ea, et] = a.useState(!1);
    a.useEffect(() => {
        T === p.ip.ENTERED && et(!0);
    }, [T]);
    let [es, er] = a.useState(null);
    async function ec(e) {
        if (b.current) return null;
        (er(null), (b.current = !0));
        try {
            return await K.save({ publishing: e, skipInvalidName: !e });
        } catch (n) {
            return (
                e ? er((0, L.E)(n)) : (0, h.P0)({ text: y.intl.string(C.default.Fi7boI), variant: "critical" }), !1
            );
        } finally {
            b.current = !1;
        }
    }
    async function eo(e) {
        (await ec(!1)) != null && (H(), e(n.id));
    }
    function ed(e) {
        (ee(e), el(null), ei.current?.scrollToTop());
    }
    a.useEffect(() => {
        er(null);
    }, [K.name, K.identity?.iconURL, K.identity?.description, K.identity?.coverURL, K.remix?.value]);
    let eu = es ?? l.failure,
        ep =
            null != eu
                ? (0, i.jsx)(c.B, {
                      fullWidth: !1,
                      padding: { top: 8, right: 24, bottom: 0, left: 24 },
                      children: (0, i.jsx)(o.E, {
                          variant: "body-sm/normal",
                          color: "text-feedback-critical",
                          role: "alert",
                          children: eu,
                      }),
                  })
                : null,
        eh = l.disabled || null != K.nameError || K.placement?.blocked === !0;
    return (0, i.jsx)(d.d, {
        transitionState: T,
        onClose: H,
        dismissable: !K.saving,
        size: "md",
        "aria-label": eJ(J, K.personal),
        children: (0, i.jsxs)("div", {
            className: e4.gY,
            children: [
                (0, i.jsx)("div", {
                    className: e4.AS,
                    children: (0, i.jsx)(m.m, {
                        text: y.intl.string(y.t.cpT0Cq),
                        children: (0, i.jsx)(g.K, {
                            icon: v.XLargeIcon,
                            variant: "icon-only",
                            size: "sm",
                            "aria-label": y.intl.string(y.t.cpT0Cq),
                            disabled: K.saving,
                            onClick: H,
                        }),
                    }),
                }),
                (0, i.jsx)(e8, {
                    handleRef: ei,
                    children: (0, i.jsxs)("div", {
                        className: e4.S8,
                        children: [
                            (0, i.jsx)(e0, { step: J, personal: K.personal }),
                            (0, i.jsx)("div", {
                                className: e4.hP,
                                children: (0, i.jsxs)(x.t, {
                                    activeSlide: J,
                                    width: "100%",
                                    centered: !1,
                                    shouldUseMediaQueriesForSizing: !0,
                                    slideWrapperClassName: e4.M6,
                                    onSlideReady: el,
                                    children: [
                                        (0, i.jsx)(x.q, {
                                            id: "profile",
                                            children: (0, i.jsx)(e1, {
                                                review: K,
                                                project: n,
                                                revealCard: ea,
                                                onConjureIcon: () => eo(A),
                                                onConjureCover: () => eo(N),
                                            }),
                                        }),
                                        (0, i.jsx)(x.q, { id: "settings", children: (0, i.jsx)(e5, { review: K }) }),
                                    ],
                                }),
                            }),
                        ],
                    }),
                }),
                ep,
                (0, i.jsx)(u.H, {
                    leading: (0, i.jsxs)("div", {
                        className: s()(e4.wu, { [e4.JY]: "settings" === J }),
                        children: [
                            (0, i.jsx)("div", {
                                className: e4.G4,
                                children: (0, i.jsx)(f.$, {
                                    variant: "secondary",
                                    text: y.intl.string(y.t["ETE/oC"]),
                                    disabled: K.saving,
                                    onClick: H,
                                }),
                            }),
                            "settings" === J
                                ? (0, i.jsx)(j.Q, {
                                      variant: "secondary",
                                      text: y.intl.string(y.t["13/7kX"]),
                                      disabled: K.saving,
                                      onClick: () => ed("profile"),
                                  })
                                : null,
                        ],
                    }),
                    actions: [
                        "profile" === J
                            ? {
                                  variant: "primary",
                                  text: y.intl.string(y.t.PDTjLN),
                                  disabled: null != K.nameError || K.saving,
                                  autoFocus: !1,
                                  onClick: () => ed("settings"),
                              }
                            : {
                                  variant: "primary",
                                  text: l.label,
                                  loading: K.saving,
                                  disabled: eh,
                                  autoFocus: !1,
                                  onClick: async function (e) {
                                      e.detail > 1 ||
                                          "settings" !== en ||
                                          (await (async function () {
                                              var e, i;
                                              let a, s;
                                              if ((await ec(!0)) !== !0) return;
                                              let { placement: r } = K;
                                              (null != r &&
                                                  null != E.A.getPending(n.id) &&
                                                  ((e = n.id),
                                                  (i = r.draft),
                                                  (s =
                                                      null != (a = P.A.getPublishStatus(e)) &&
                                                      (0, S.lE)(a.publishState) &&
                                                      null != a.views &&
                                                      !(0, k.T)(a.views, i)),
                                                  I.h.dispatch({
                                                      type: "CONJURE_PENDING_VIEW_PLACEMENT_SET",
                                                      projectId: e,
                                                      placement: s
                                                          ? null
                                                          : { activity: i.activity, voiceChannel: i.voiceChannel },
                                                  })),
                                                  l.run(
                                                      t,
                                                      (function (e) {
                                                          let { appChannelsPrivate: n, placement: l } = e,
                                                              i = l?.wire ?? null,
                                                              a = i?.app_channels.some((e) => e.private) ?? !1;
                                                          return {
                                                              appChannelsPrivate: n?.isPrivate || a,
                                                              ...(null != i ? { viewMounts: i } : {}),
                                                          };
                                                      })(K),
                                                  ),
                                                  H());
                                          })());
                                  },
                              },
                    ],
                }),
            ],
        }),
    });
}
