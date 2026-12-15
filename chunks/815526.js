l.d(n, { default: () => e4 });
var a = l(477900),
    i = l(582128),
    t = l(503698),
    s = l.n(t),
    r = l(855986),
    c = l(331322),
    o = l(834730),
    d = l(234103),
    u = l(696208),
    m = l(231723),
    p = l(858899),
    h = l(866665),
    x = l(408278),
    g = l(972213),
    v = l(430690),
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
var I = l(260498),
    E = l(959508),
    P = l(73153),
    S = l(722701),
    k = l(811587),
    w = l(505807),
    L = l(868193),
    R = l(738604),
    _ = l(495273),
    G = l(317525),
    U = l(71393),
    T = l(576705),
    D = l(287809),
    F = l(961553),
    M = l(838117),
    z = l(233470),
    W = l(426035),
    V = l(277085),
    Y = l(29790),
    B = l(782909),
    $ = l(814662),
    q = l(984782);
let Q = [];
var O = l(641655),
    X = l(652215),
    H = l(156150),
    Z = l(140735),
    K = l(534514),
    J = l(844222),
    ee = l(717421),
    en = l(765178),
    el = l(34011),
    ea = l(631030),
    ei = l(827656),
    et = l(464680),
    es = l(407431);
l(951178);
var er = l(104299),
    ec = l(289873),
    eo = l(939249),
    ed = l(750943),
    eu = l(307301),
    em = l(515718),
    ep = l(688954),
    eh = l(463660),
    ex = l(265872),
    eg = l(165862),
    ev = l(477782),
    ef = l(95635),
    ej = l(152367),
    eb = l(191023),
    eC = l(946274),
    ey = l(535466),
    eN = l(502914);
function eA(e) {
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
        [m, h] = i.useState(!1),
        x = i.useRef(null),
        g = i.useRef(null),
        v = i.useCallback(() => h(!1), []);
    return (0, a.jsxs)(a.Fragment, {
        children: [
            (0, a.jsx)(ex.Y, {
                targetElementRef: x,
                shouldShow: m,
                onRequestClose: v,
                position: "bottom",
                align: d,
                animation: ex.Y.Animation.NONE,
                renderPopout: (e) => {
                    let { closePopout: l } = e;
                    return (0, a.jsxs)(eg.W, {
                        navId: n,
                        "aria-label": t,
                        onClose: l,
                        onSelect: l,
                        children: [
                            (0, a.jsx)(ev.Dr, {
                                id: `${n}-upload`,
                                label: y.intl.string(y.t["MsUY/S"]),
                                iconLeft: ef.UploadIcon,
                                leadingAccessory: { type: "icon", icon: ef.UploadIcon },
                                action: () => {
                                    (v(), g.current?.activateUploadDialogue());
                                },
                            }),
                            (0, a.jsx)(ev.Dr, {
                                id: `${n}-conjure`,
                                label: y.intl.string(C.default.vrKnie),
                                iconLeft: ej.MagicWandIcon,
                                leadingAccessory: { type: "icon", icon: ej.MagicWandIcon },
                                action: () => {
                                    (v(), r());
                                },
                            }),
                            null != c
                                ? (0, a.jsx)(ev.Dr, {
                                      id: `${n}-screenshot`,
                                      label: y.intl.string(C.default.oNaz83),
                                      iconLeft: eb.ImageIcon,
                                      leadingAccessory: { type: "icon", icon: eb.ImageIcon },
                                      action: () => {
                                          (v(), c());
                                      },
                                  })
                                : null,
                        ],
                    });
                },
                children: () => (0, a.jsx)("div", { ref: x, className: o, children: u(() => h((e) => !e)) }),
            }),
            (0, a.jsx)(eC.Ay, {
                ref: g,
                className: eN.Fg,
                multiple: !1,
                filters: [{ name: y.intl.string(y.t["Sp2NF+"]), extensions: ey.En }],
                maxFileSizeBytes: ey.Q0,
                onChange: (e, n) => {
                    ey.tr.has(n.type)
                        ? s(e)
                        : (async function () {
                              let { openUploadError: e } = await Promise.resolve().then(l.bind(l, 16407));
                              e({ title: y.intl.string(y.t["0egKg3"]), help: y.intl.string(C.default.TWrjpi) });
                          })();
                },
                onFileSizeError: () => (0, p.P0)({ text: y.intl.string(C.default.ZTAAMc), variant: "critical" }),
                "aria-hidden": !0,
            }),
        ],
    });
}
function eI(e) {
    let { projectId: n, coverURL: l, className: t, onUpload: c, onConjure: d, onScreenshot: u } = e,
        m = (0, r.bG)([I.Ay], () => {
            let e = I.Ay.getProject(n);
            return null != e && (0, I.jf)(e) && I.Ay.getIntegrationStatus(n)?.has_activity === !0;
        }),
        [h, x] = i.useState(!1),
        g = i.useCallback(async () => {
            x(!0);
            try {
                let e = await (async function (e) {
                    let n = await (0, eh.jb)(e),
                        l = await (0, ep.h)(e, "/agent/cover-screenshot", null == n ? {} : { query: { id: n } });
                    if (404 === l.status) return null;
                    if (!l.ok) throw Error(`cover screenshot failed (${l.status})`);
                    return (0, em.We)(await l.blob());
                })(n);
                null != e ? u(e) : (0, p.P0)({ text: y.intl.string(C.default.KW9Lbz), variant: "critical" });
            } catch {
                (0, p.P0)({ text: y.intl.string(C.default["/SoEe4"]), variant: "critical" });
            } finally {
                x(!1);
            }
        }, [n, u]),
        v = y.intl.string(null != l ? C.default.hWGi2y : C.default.HX14dX),
        f = h
            ? (0, a.jsx)("span", {
                  className: eN.FG,
                  children: (0, a.jsx)(ec.y, { type: ec.t.SPINNING_CIRCLE_SIMPLE }),
              })
            : null;
    return (0, a.jsx)(eA, {
        navId: "conjure-app-cover",
        label: v,
        onUpload: c,
        onConjure: d,
        onScreenshot: m ? g : void 0,
        targetClassName: eN.zt,
        align: "right",
        children: (e) =>
            null != l
                ? (0, a.jsxs)(eo.D, {
                      className: s()(t, eN.cV),
                      "aria-label": v,
                      "aria-haspopup": "menu",
                      "aria-busy": h,
                      onClick: h ? void 0 : e,
                      children: [
                          (0, a.jsx)("img", { className: eN.N4, src: l, alt: "" }),
                          (0, a.jsx)("span", {
                              className: eN.E7,
                              "aria-hidden": !0,
                              children: (0, a.jsx)(ed.ImagePlusIcon, { size: "md", color: "currentColor" }),
                          }),
                          f,
                      ],
                  })
                : (0, a.jsx)(eo.D, {
                      className: s()(t, eN.cV, eN.bl),
                      "aria-haspopup": "menu",
                      "aria-busy": h,
                      onClick: h ? void 0 : e,
                      children: h
                          ? f
                          : (0, a.jsxs)("span", {
                                className: eN.HF,
                                children: [
                                    (0, a.jsx)(eu.PlusSmallIcon, {
                                        size: "sm",
                                        color: "currentColor",
                                        "aria-hidden": !0,
                                    }),
                                    (0, a.jsx)(o.E, {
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
function eE(e) {
    let { iconURL: n, onUpload: l, onConjure: i, fill: t = !1 } = e;
    return (0, a.jsx)("div", {
        className: s()(eN.My, { [eN.GS]: t }),
        children: (0, a.jsx)(eA, {
            navId: "conjure-app-icon",
            label: y.intl.string(y.t["6yrpFR"]),
            onUpload: l,
            onConjure: i,
            targetClassName: eN.aC,
            children: (e) => (0, a.jsx)(eP, { iconURL: n, onClick: e }),
        }),
    });
}
function eP(e) {
    let { iconURL: n, onClick: l } = e;
    return null != n
        ? (0, a.jsxs)(eo.D, {
              className: eN.gb,
              "aria-label": y.intl.string(y.t["6yrpFR"]),
              "aria-haspopup": "menu",
              onClick: l,
              children: [
                  (0, a.jsx)("img", { className: eN.Dp, src: n, alt: "" }),
                  (0, a.jsx)("span", {
                      className: eN.E7,
                      "aria-hidden": !0,
                      children: (0, a.jsx)(ed.ImagePlusIcon, { size: "xs", color: "currentColor" }),
                  }),
              ],
          })
        : (0, a.jsx)(eo.D, {
              className: s()(eN.gb, eN.YX),
              "aria-label": y.intl.string(y.t["MsUY/S"]),
              "aria-haspopup": "menu",
              onClick: l,
              children: (0, a.jsx)(ed.ImagePlusIcon, { size: "md", color: "currentColor" }),
          });
}
var eS = l(31300),
    ek = l(983851),
    ew = l(901117),
    eL = l(231483),
    eR = l(143129),
    e_ = l(150934),
    eG = l(323384),
    eU = l(559106),
    eT = l(805251),
    eD = l(47031),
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
                        ? (0, a.jsx)(h.m, {
                              text: l,
                              asContainer: !0,
                              ariaHidden: !0,
                              children: (0, a.jsx)(eU.vN, {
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
function eW(e) {
    let { remix: n, disabled: l } = e,
        { value: i, setValue: t, canChange: s } = n;
    if (null == i) return null;
    let r = y.intl.string(C.default.ZwhEmP);
    return (0, a.jsx)(ez, {
        label: r,
        info: y.intl.string(C.default.llZUpk),
        children: (0, a.jsx)(eR.d, {
            label: r,
            hideLabel: !0,
            checked: "public" === i,
            disabled: !s || l,
            onChange: (e) => t(e ? "public" : "collaborators"),
        }),
    });
}
var eV = l(78921),
    eY = l(229171);
let eB = { screen_capture: eS.ScreenIcon, connect_user_to_voice: ek.VoiceNormalIcon };
function e$(e) {
    let { review: n, addingToServer: l } = e,
        { appChannelsPrivate: i, placedChannelsPrivate: t, placement: s } = n,
        r = s?.rows ?? [],
        c = r.filter((e) => e.missing),
        d = null == s ? n.includes.filter((e) => e.creates).length : 0,
        u = i?.shared ?? (n.appChannelsPrivateDenied && d > 1);
    function m(e) {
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
    return (0, a.jsxs)(a.Fragment, {
        children: [
            r.length > 0 || n.includes.length > 0
                ? (0, a.jsxs)("section", {
                      className: eY.uW,
                      children: [
                          (0, a.jsx)(o.E, {
                              variant: "body-sm/medium",
                              color: "text-subtle",
                              children: y.intl.string(n.personal ? C.default.BqNMms : C.default.URZXGf),
                          }),
                          (0, a.jsxs)("ul", {
                              className: eY.Ge,
                              children: [
                                  r.map((e) =>
                                      (0, a.jsx)(
                                          eO,
                                          {
                                              row: e,
                                              addingToServer: l,
                                              editablePlacement: l && n.canNameAppChannels ? s : null,
                                              privateChoice: m,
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
                                              : null != i
                                                ? { checked: i.isPrivate, onChange: i.setPrivate, disabled: n.saving }
                                                : n.appChannelsPrivateDenied
                                                  ? { checked: !1, disabled: !0 }
                                                  : null;
                                      return (0, a.jsx)(
                                          eX,
                                          {
                                              icon:
                                                  "app_channel" === e.icon && e.creates && i?.isPrivate
                                                      ? ew.AppsLockIcon
                                                      : eV.P[e.icon],
                                              label: e.label,
                                              appChannelLabel: l && "app_channel" === e.icon ? "tooltip" : void 0,
                                              isNew: !l && e.isNew,
                                              trailing: null != t ? (0, a.jsx)(eQ, { ...t }) : null,
                                          },
                                          e.key,
                                      );
                                  }),
                              ],
                          }),
                          s?.appChannelsLimitCaption != null
                              ? (0, a.jsx)(o.E, {
                                    variant: "body-xs/normal",
                                    color: "text-feedback-warning",
                                    children: s.appChannelsLimitCaption,
                                })
                              : null,
                          c.length > 0
                              ? (0, a.jsx)(o.E, {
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
                ? (0, a.jsxs)("section", {
                      className: eY.uW,
                      children: [
                          (0, a.jsx)(o.E, {
                              variant: "body-sm/medium",
                              color: "text-subtle",
                              children: y.intl.string(C.default.pPFwQW),
                          }),
                          (0, a.jsx)("ul", {
                              className: eY.Ge,
                              children: n.botPermissions.map((e) =>
                                  (0, a.jsx)(eX, { icon: eL.ShieldIcon, label: e }, e),
                              ),
                          }),
                      ],
                  })
                : null,
            n.devicePermissions.length > 0
                ? (0, a.jsxs)("section", {
                      className: eY.uW,
                      children: [
                          (0, a.jsx)(o.E, {
                              variant: "body-sm/medium",
                              color: "text-subtle",
                              children: y.intl.string(C.default.LnqeFd),
                          }),
                          (0, a.jsx)("ul", {
                              className: eY.Ge,
                              children: n.devicePermissions.map((e) =>
                                  (0, a.jsx)(eX, { icon: eB[e], label: y.intl.string(q.sP[e]) }, e),
                              ),
                          }),
                      ],
                  })
                : null,
            (0, a.jsxs)("div", {
                className: eY.W0,
                children: [
                    null == s && u
                        ? (0, a.jsx)(eq, {
                              label: y.intl.string(C.default.Ibrgwj),
                              checked: i?.isPrivate === !0,
                              onChange: i?.setPrivate,
                              disabled: n.saving || null == i,
                          })
                        : null,
                    (0, a.jsx)(eW, { remix: n.remix, disabled: n.saving }),
                ],
            }),
        ],
    });
}
function eq(e) {
    let { label: n, info: l, checked: i, onChange: t, disabled: s } = e;
    return (0, a.jsx)(ez, {
        label: n,
        info: l,
        children: (0, a.jsx)(eR.d, { label: n, hideLabel: !0, checked: i, disabled: s, onChange: t }),
    });
}
function eQ(e) {
    let { checked: n, onChange: l, disabled: i } = e;
    return (0, a.jsx)("div", {
        className: eY.mr,
        children: (0, a.jsx)(e_.S, {
            label: y.intl.string(C.default.RSyIc9),
            labelType: "secondary",
            checked: n,
            onChange: l,
            disabled: i,
        }),
    });
}
function eO(e) {
    let { row: n, addingToServer: l, editablePlacement: i, privateChoice: t, onAddAppChannel: s, disabled: r } = e;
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
                status: null != s ? void 0 : n.status,
                trailing:
                    null != s
                        ? (0, a.jsx)(f.$, {
                              variant: "secondary",
                              size: "sm",
                              text: y.intl.string(C.default["3g7BVY"]),
                              "aria-label": `${y.intl.string(C.default["3g7BVY"])}: ${n.name}`,
                              disabled: r,
                              onClick: s,
                          })
                        : null,
            })
          : (0, a.jsx)(a.Fragment, {
                children: n.appChannels.map((e) => {
                    let n = t(e),
                        s = i?.draft.appChannels.find((n) => {
                            let { key: l } = n;
                            return l === e.key;
                        });
                    return null != i && null != s && null == s.existing && e.creates
                        ? (0, a.jsxs)(
                              "li",
                              {
                                  className: eY.nM,
                                  children: [
                                      (0, a.jsx)(eD.A, {
                                          value: s.name,
                                          onChange: (n) => i.renameAppChannel(e.key, n, { rememberName: !0 }),
                                          error: i.channelError(e.key),
                                          isPrivate: n?.checked,
                                          disabled: r,
                                      }),
                                      null != n
                                          ? (0, a.jsx)("div", { className: eY.mA, children: (0, a.jsx)(eQ, { ...n }) })
                                          : null,
                                  ],
                              },
                              e.key,
                          )
                        : (0, a.jsx)(
                              eX,
                              {
                                  icon: n?.checked ? ew.AppsLockIcon : eG.AppsIcon,
                                  label: e.name,
                                  appChannelLabel: l ? "tooltip" : "inline",
                                  isNew: !l && e.creates,
                                  trailing: null != n ? (0, a.jsx)(eQ, { ...n }) : null,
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
            isNew: i = !1,
            invalid: t = !1,
            appChannelLabel: s,
            detail: r,
            status: c,
            trailing: d,
        } = e,
        u = null != s ? y.intl.string(C.default.xI4N6Q) : null,
        m = (0, a.jsxs)(a.Fragment, {
            children: [
                (0, a.jsx)(n, { size: "refresh_sm", color: "currentColor", className: eY.aL, "aria-hidden": !0 }),
                (0, a.jsx)("div", {
                    className: eY.xZ,
                    children: (0, a.jsx)(o.E, {
                        variant: "body-md/medium",
                        color: t ? "text-feedback-critical" : "text-default",
                        lineClamp: 1,
                        children: l,
                    }),
                }),
            ],
        });
    return (0, a.jsxs)("li", {
        className: eY.nM,
        children: [
            "tooltip" === s && l !== u
                ? (0, a.jsx)(eU.vN, {
                      within: !0,
                      children: (0, a.jsx)("div", {
                          className: eY.xZ,
                          children: (0, a.jsx)(h.m, {
                              text: u,
                              children: (0, a.jsx)("div", {
                                  className: eY.HA,
                                  role: "img",
                                  "aria-label": l,
                                  tabIndex: 0,
                                  children: m,
                              }),
                          }),
                      }),
                  })
                : m,
            "inline" === s
                ? (0, a.jsx)("div", {
                      className: eY.Ji,
                      children: (0, a.jsx)(o.E, { variant: "body-xs/normal", color: "text-subtle", children: u }),
                  })
                : null,
            null != r && "" !== r
                ? (0, a.jsx)("div", {
                      className: eY.qn,
                      children: (0, a.jsx)(o.E, {
                          variant: "body-sm/normal",
                          color: "text-subtle",
                          lineClamp: 1,
                          children: r,
                      }),
                  })
                : null,
            i || null != c || null != d
                ? (0, a.jsxs)("div", {
                      className: eY.mA,
                      children: [
                          i ? (0, a.jsx)(eT.E, { type: "new", variant: "primary" }) : null,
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
                          d,
                      ],
                  })
                : null,
        ],
    });
}
var eH = l(701750);
let eZ = ["profile", "settings"];
function eK(e) {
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
            className: eH.wx,
            children: [
                (0, a.jsx)("div", {
                    className: eH.Ci,
                    "aria-hidden": !0,
                    children: eZ.map((e, n) => (0, a.jsx)("span", { className: n === s ? eH.eY : eH.PM }, e)),
                }),
                (0, a.jsxs)("div", {
                    ref: t,
                    className: eH.Lv,
                    tabIndex: -1,
                    children: [
                        (0, a.jsx)(Z.A, {
                            children: y.intl.formatToPlainString(C.default.rkQv0y, { step: s + 1, count: eZ.length }),
                        }),
                        (0, a.jsx)("div", {
                            className: eH.YC,
                            children: eZ.map((e) =>
                                (0, a.jsxs)(
                                    "div",
                                    {
                                        className: e === n ? eH.DD : eH.pu,
                                        children: [
                                            (0, a.jsx)(K.D, {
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
        { reducedMotion: d } = i.useContext(J.C),
        u = t || d.enabled,
        [m, p] = i.useState(u),
        { spin: h } = (0, ee.z)(
            {
                spin: +!!u,
                delay: 150,
                config: { duration: 800, easing: eK },
                onRest: (e) => {
                    1 === e.value.spin && p(!0);
                },
            },
            "respect-motion-settings",
        ),
        { fade: x } = (0, ee.z)({ fade: +!!u, delay: 150, config: { duration: 300 } }, "respect-motion-settings"),
        { owner: g } = (0, ea.A)(l, !0),
        { setScreenshotCover: v } = c,
        f = i.useCallback(
            (e) => {
                (v(e), en.O.announce(y.intl.string(C.default.eQFG7M), "polite"));
            },
            [v],
        ),
        j = y.intl.string(C.default.knevPu),
        b = y.intl.string(C.default.ynaGa1),
        N = n.editable
            ? (0, a.jsx)(eE, { fill: !0, iconURL: c.iconURL, onUpload: c.setIcon, onConjure: s })
            : null != c.iconURL
              ? (0, a.jsx)("img", { alt: "", src: c.iconURL, className: eH.Kk })
              : (0, a.jsx)(er.A, {
                    applicationId: l.preview_application_id ?? l.application_id,
                    name: n.name,
                    glyphSize: 20,
                    className: eH.oL,
                }),
        A = n.editable
            ? (0, a.jsx)("div", {
                  className: eH.uE,
                  children: (0, a.jsx)(el.w, {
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
                              ? (0, a.jsx)(o.E, {
                                    tag: "span",
                                    variant: "body-md/medium",
                                    color: "text-strong",
                                    children: e,
                                })
                              : null,
                  }),
              })
            : (0, a.jsx)(o.E, { variant: "body-md/medium", color: "text-strong", lineClamp: 1, children: n.name }),
        I = n.editable
            ? (0, a.jsx)("div", {
                  className: eH.uE,
                  children: (0, a.jsx)(el.w, {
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
                              ? (0, a.jsx)(o.E, {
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
              ? (0, a.jsx)(o.E, {
                    className: eH.h_,
                    variant: "body-xs/normal",
                    color: "text-subtle",
                    lineClamp: 3,
                    children: c.description,
                })
              : null;
    return (0, a.jsxs)("div", {
        className: eH.Du,
        children: [
            n.managedCopy ? (0, a.jsx)(es.A, { projectId: n.projectId }) : null,
            (0, a.jsx)("div", {
                className: eH.cW,
                children: (0, a.jsx)(H.animated.div, {
                    className: eH.zW,
                    inert: !m,
                    style: {
                        opacity: x,
                        transform: h.to((e) => `rotateY(${(e - 1) * 360}deg) scale(${0.9 + 0.1 * e})`),
                    },
                    children: (0, a.jsx)(et.A, {
                        projectId: l.id,
                        coverURL: c.coverURL,
                        renderCover: n.editable
                            ? (e) =>
                                  (0, a.jsx)(eI, {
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
                        description: I,
                        footer: null != g ? (0, a.jsx)(ei.A, { creator: g, guildId: l.guild_id ?? null }) : null,
                    }),
                }),
            }),
            c.coverFromScreenshot
                ? (0, a.jsx)(o.E, {
                      className: eH.UX,
                      variant: "body-sm/normal",
                      color: "text-subtle",
                      children: y.intl.string(C.default.eQFG7M),
                  })
                : null,
        ],
    });
}
function e3(e) {
    let { review: n } = e,
        l = !n.personal && "first_publish" === n.reason;
    return (0, a.jsx)("div", {
        className: n.personal ? eH.Du : eH.dI,
        children: (0, a.jsx)(e$, { review: n, addingToServer: l }),
    });
}
var e5 = l(315629),
    e2 = l(516521),
    e7 = l(99235);
function e8(e) {
    let { handleRef: n, children: l } = e,
        t = i.useRef(null);
    i.useImperativeHandle(n, () => ({ scrollToTop: () => t.current?.scrollToTop() }), []);
    let r = i.useRef(null),
        c = i.useRef(null),
        [o, d] = i.useState(!1);
    return (
        i.useEffect(() => {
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
                            children: (0, a.jsx)(e5.h, { ref: c, color: "blue", className: e7.ys }),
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
var e6 = l(787032);
function e4(e) {
    let { projectId: n, publishOptions: l, entryPoint: t, savingRef: s, transitionState: c, onClose: o } = e,
        d = (0, R.Ay)(n, l),
        u = (0, r.bG)([I.Ay], () => I.Ay.getProject(n), [n]);
    return (i.useEffect(() => {
        (null == u || null == d) && o();
    }, [u, d, o]),
    null == u || null == d)
        ? null
        : (0, a.jsx)(e9, { project: u, publish: d, entryPoint: t, savingRef: s, transitionState: c, onClose: o });
}
function e9(e) {
    let { project: n, publish: l, entryPoint: t, savingRef: b, transitionState: R, onClose: H } = e,
        Z = (function (e, n) {
            var l;
            let a = (0, F.A)(e.id),
                t = (0, M.AJ)(e.id),
                s = ((l = e.id), (0, r.bG)([S.A], () => S.A.getPublishStatus(l)?.previewDevicePermissions ?? Q)),
                c = (function (e) {
                    let n = (0, O.A)(e, { loadShareLinks: !1 }),
                        [l, a] = i.useState(null),
                        { access: t, canChange: s, changeMode: r } = n,
                        c = i.useCallback(() => (null != l && l !== t && s ? r(l) : Promise.resolve(!0)), [l, t, s, r]);
                    return { value: l ?? t, setValue: a, canChange: s && !n.changing, save: c };
                })(e.id),
                o = (0, r.bG)([S.A], () => S.A.getPublishStatus(e.id), [e.id]),
                [d, u] = i.useState(e.name),
                [m, p] = i.useState(!1),
                [h, x] = i.useState(!1),
                g = (0, I.PV)(e),
                v = d.trim(),
                f = g ? (0, V.p)(v) : null,
                j = "guild" === e.install_scope,
                b = (0, r.bG)([I.Ay], () => I.Ay.getIntegrationStatus(e.id), [e.id]),
                C = (0, $.Zu)(b),
                y = (0, r.bG)(
                    [U.A, G.A, T.A],
                    () => {
                        let l = j && null != n ? U.A.getGuild(n) : null;
                        return null != l && null != C && T.A.can(X.xBc.MANAGE_GUILD, l) ? (0, W.sD)(e, l, C) : null;
                    },
                    [j, n, C, e],
                ),
                N = i.useMemo(() => (null == y ? [] : (0, $.PR)(y)), [y]),
                A = (0, q.a1)(e, o, y),
                P = (0, r.bG)([E.A], () => E.A.getPending(e.id), [e.id]),
                k = (0, B.Ay)(e, o, P),
                w = null != k,
                L = i.useMemo(() => {
                    let n = (0, q.Dy)(e, o, A);
                    return w ? (0, q.Ig)(n) : n;
                }, [e, o, A, w]),
                R = o?.views?.mounts.appChannels,
                H = null == k ? L.filter((e) => e.creates).length : (0, Y.F7)(k.draft, R ?? []),
                Z = H > 0 && "guild" === e.install_scope && e.guild_id === n,
                K = g && Z ? n : null,
                { canNameAppChannels: J, canCreatePrivate: ee } = (0, r.cf)(
                    [U.A, T.A],
                    () => {
                        let e = null == K ? null : U.A.getGuild(K),
                            n = null != e && T.A.can(X.xBc.MANAGE_CHANNELS, e);
                        return {
                            canNameAppChannels: n,
                            canCreatePrivate:
                                n &&
                                (0, _.n0)(X.rbe.GUILD_APP, T.A.can(X.xBc.VIEW_CHANNEL, e), T.A.can(X.xBc.CONNECT, e)),
                        };
                    },
                    [K],
                ),
                en = (0, r.bG)([U.A], () => (null == n ? null : U.A.getGuild(n)), [n]),
                el = (0, r.bG)([D.default], () => D.default.getCurrentUser());
            return {
                projectId: e.id,
                reason: A,
                personal: "user" === e.install_scope,
                editable: g,
                managedCopy: t,
                identity: a,
                name: d,
                setName: u,
                nameError: f,
                includes: L,
                placement: k,
                appChannelsPrivate: ee && null == k ? { isPrivate: h, setPrivate: x, shared: H > 1 } : null,
                placedChannelsPrivate:
                    ee && null != k && k.createdAppChannels.length > 0
                        ? { channels: k.createdAppChannels, setPrivate: k.setAppChannelPrivate }
                        : null,
                canNameAppChannels: J,
                appChannelsPrivateDenied: Z && !ee,
                devicePermissions: s,
                botPermissions: N,
                remix: c,
                destination:
                    "user" === e.install_scope
                        ? null != el
                            ? { type: "account", user: el }
                            : null
                        : null != en
                          ? { type: "server", guild: en }
                          : null,
                saving: m,
                save: async function (n) {
                    let { publishing: l, skipInvalidName: i = !1 } = n;
                    if (m || (null != f && !i)) return !1;
                    let t = null == f;
                    p(!0);
                    try {
                        if (
                            (g &&
                                ((t && v !== e.name) || a.changed) &&
                                (await (0, z.CW)(e.id, { ...a.changes, ...(t ? { name: v } : {}) })),
                            !(await c.save()))
                        )
                            throw Error("Saving who can make a copy failed");
                        return (l && null != y && (await (0, z.rj)(e.id, y)), !0);
                    } finally {
                        p(!1);
                    }
                },
            };
        })(n, l.guildId),
        [K, J] = i.useState("profile"),
        [ee, en] = i.useState("profile"),
        el = i.useRef(null),
        [ea, ei] = i.useState(!1);
    i.useEffect(() => {
        R === m.ip.ENTERED && ei(!0);
    }, [R]);
    let [et, es] = i.useState(null);
    async function er(e) {
        if (b.current) return null;
        (es(null), (b.current = !0));
        try {
            return await Z.save({ publishing: e, skipInvalidName: !e });
        } catch (n) {
            return (
                e ? es((0, L.E)(n)) : (0, p.P0)({ text: y.intl.string(C.default.Fi7boI), variant: "critical" }), !1
            );
        } finally {
            b.current = !1;
        }
    }
    async function ec(e) {
        (await er(!1)) != null && (H(), e(n.id));
    }
    function eo(e) {
        (J(e), en(null), el.current?.scrollToTop());
    }
    i.useEffect(() => {
        es(null);
    }, [Z.name, Z.identity?.iconURL, Z.identity?.description, Z.identity?.coverURL, Z.remix?.value]);
    let ed = et ?? l.failure,
        eu =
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
        em = l.disabled || null != Z.nameError || Z.placement?.blocked === !0;
    return (0, a.jsx)(d.d, {
        transitionState: R,
        onClose: H,
        dismissable: !Z.saving,
        size: "md",
        "aria-label": eJ(K, Z.personal),
        children: (0, a.jsxs)("div", {
            className: e6.gY,
            children: [
                (0, a.jsx)("div", {
                    className: e6.AS,
                    children: (0, a.jsx)(h.m, {
                        text: y.intl.string(y.t.cpT0Cq),
                        children: (0, a.jsx)(x.K, {
                            icon: g.XLargeIcon,
                            variant: "icon-only",
                            size: "sm",
                            "aria-label": y.intl.string(y.t.cpT0Cq),
                            disabled: Z.saving,
                            onClick: H,
                        }),
                    }),
                }),
                (0, a.jsx)(e8, {
                    handleRef: el,
                    children: (0, a.jsxs)("div", {
                        className: e6.S8,
                        children: [
                            (0, a.jsx)(e0, { step: K, personal: Z.personal }),
                            (0, a.jsx)("div", {
                                className: e6.hP,
                                children: (0, a.jsxs)(v.t, {
                                    activeSlide: K,
                                    width: "100%",
                                    centered: !1,
                                    shouldUseMediaQueriesForSizing: !0,
                                    slideWrapperClassName: e6.M6,
                                    onSlideReady: en,
                                    children: [
                                        (0, a.jsx)(v.q, {
                                            id: "profile",
                                            children: (0, a.jsx)(e1, {
                                                review: Z,
                                                project: n,
                                                revealCard: ea,
                                                onConjureIcon: () => ec(A),
                                                onConjureCover: () => ec(N),
                                            }),
                                        }),
                                        (0, a.jsx)(v.q, { id: "settings", children: (0, a.jsx)(e3, { review: Z }) }),
                                    ],
                                }),
                            }),
                        ],
                    }),
                }),
                eu,
                (0, a.jsx)(u.H, {
                    leading: (0, a.jsxs)("div", {
                        className: s()(e6.wu, { [e6.JY]: "settings" === K }),
                        children: [
                            (0, a.jsx)("div", {
                                className: e6.G4,
                                children: (0, a.jsx)(f.$, {
                                    variant: "secondary",
                                    text: y.intl.string(y.t["ETE/oC"]),
                                    disabled: Z.saving,
                                    onClick: H,
                                }),
                            }),
                            "settings" === K
                                ? (0, a.jsx)(j.Q, {
                                      variant: "secondary",
                                      text: y.intl.string(y.t["13/7kX"]),
                                      disabled: Z.saving,
                                      onClick: () => eo("profile"),
                                  })
                                : null,
                        ],
                    }),
                    actions: [
                        "profile" === K
                            ? {
                                  variant: "primary",
                                  text: y.intl.string(y.t.PDTjLN),
                                  disabled: null != Z.nameError || Z.saving,
                                  autoFocus: !1,
                                  onClick: () => eo("settings"),
                              }
                            : {
                                  variant: "primary",
                                  text: l.label,
                                  loading: Z.saving,
                                  disabled: em,
                                  autoFocus: !1,
                                  onClick: async function (e) {
                                      e.detail > 1 ||
                                          "settings" !== ee ||
                                          (await (async function () {
                                              var e, a;
                                              let i, s;
                                              if ((await er(!0)) !== !0) return;
                                              let { placement: r } = Z;
                                              (null != r &&
                                                  null != E.A.getPending(n.id) &&
                                                  ((e = n.id),
                                                  (a = r.draft),
                                                  (s =
                                                      null != (i = S.A.getPublishStatus(e)) &&
                                                      (0, k.lE)(i.publishState) &&
                                                      null != i.views &&
                                                      !(0, w.T)(i.views, a)),
                                                  P.h.dispatch({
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
                                                      })(Z),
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
