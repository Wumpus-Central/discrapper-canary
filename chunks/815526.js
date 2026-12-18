l.d(n, { default: () => ne });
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
    b = l(587895),
    C = l(851767),
    y = l(596556),
    N = l(258576),
    A = l(146587);
function I(e) {
    return (0, y.dv)(e, A.intl.string(N.default.tMXUiV));
}
function P(e) {
    return (0, y.dv)(e, A.intl.string(N.default["hOg/Uu"]));
}
var E = l(260498),
    S = l(426035),
    w = l(959508),
    k = l(73153),
    L = l(722701),
    R = l(811587),
    _ = l(505807),
    G = l(868193),
    U = l(984782),
    T = l(738604),
    F = l(495273),
    D = l(317525),
    M = l(71393),
    z = l(576705),
    W = l(287809),
    V = l(961553),
    Y = l(838117),
    B = l(233470),
    Q = l(277085),
    $ = l(29790),
    q = l(782909),
    O = l(814662);
let X = [];
var H = l(641655),
    Z = l(652215),
    K = l(156150),
    J = l(140735),
    ee = l(534514),
    en = l(844222),
    el = l(717421),
    ea = l(765178),
    ei = l(34011),
    et = l(631030),
    es = l(827656),
    er = l(261493),
    ec = l(407431);
l(951178);
var eo = l(104299),
    ed = l(289873),
    eu = l(939249),
    em = l(750943),
    ep = l(307301),
    eh = l(515718),
    ex = l(688954),
    eg = l(463660),
    ev = l(265872),
    ef = l(165862),
    ej = l(477782),
    eb = l(95635),
    eC = l(152367),
    ey = l(191023),
    eN = l(946274),
    eA = l(535466),
    eI = l(502914);
function eP(e) {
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
            (0, a.jsx)(ev.Y, {
                targetElementRef: x,
                shouldShow: m,
                onRequestClose: v,
                position: "bottom",
                align: d,
                animation: ev.Y.Animation.NONE,
                renderPopout: (e) => {
                    let { closePopout: l } = e;
                    return (0, a.jsxs)(ef.W, {
                        navId: n,
                        "aria-label": t,
                        onClose: l,
                        onSelect: l,
                        children: [
                            (0, a.jsx)(ej.Dr, {
                                id: `${n}-upload`,
                                label: A.intl.string(A.t["MsUY/S"]),
                                iconLeft: eb.UploadIcon,
                                leadingAccessory: { type: "icon", icon: eb.UploadIcon },
                                action: () => {
                                    (v(), g.current?.activateUploadDialogue());
                                },
                            }),
                            (0, a.jsx)(ej.Dr, {
                                id: `${n}-conjure`,
                                label: A.intl.string(N.default.vrKnie),
                                iconLeft: eC.MagicWandIcon,
                                leadingAccessory: { type: "icon", icon: eC.MagicWandIcon },
                                action: () => {
                                    (v(), r());
                                },
                            }),
                            null != c
                                ? (0, a.jsx)(ej.Dr, {
                                      id: `${n}-screenshot`,
                                      label: A.intl.string(N.default.oNaz83),
                                      iconLeft: ey.ImageIcon,
                                      leadingAccessory: { type: "icon", icon: ey.ImageIcon },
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
            (0, a.jsx)(eN.Ay, {
                ref: g,
                className: eI.Fg,
                multiple: !1,
                filters: [{ name: A.intl.string(A.t["Sp2NF+"]), extensions: eA.En }],
                maxFileSizeBytes: eA.Q0,
                onChange: (e, n) => {
                    eA.tr.has(n.type)
                        ? s(e)
                        : (async function () {
                              let { openUploadError: e } = await Promise.resolve().then(l.bind(l, 16407));
                              e({ title: A.intl.string(A.t["0egKg3"]), help: A.intl.string(N.default.TWrjpi) });
                          })();
                },
                onFileSizeError: () => (0, p.P0)({ text: A.intl.string(N.default.ZTAAMc), variant: "critical" }),
                "aria-hidden": !0,
            }),
        ],
    });
}
function eE(e) {
    let { projectId: n, coverURL: l, className: t, onUpload: c, onConjure: d, onScreenshot: u } = e,
        m = (0, r.bG)([E.Ay], () => {
            let e = E.Ay.getProject(n);
            return null != e && (0, E.jf)(e) && E.Ay.getIntegrationStatus(n)?.has_activity === !0;
        }),
        [h, x] = i.useState(!1),
        g = i.useCallback(async () => {
            x(!0);
            try {
                let e = await (async function (e) {
                    let n = await (0, eg.jb)(e),
                        l = await (0, ex.h)(e, "/agent/cover-screenshot", null == n ? {} : { query: { id: n } });
                    if (404 === l.status) return null;
                    if (!l.ok) throw Error(`cover screenshot failed (${l.status})`);
                    return (0, eh.We)(await l.blob());
                })(n);
                null != e ? u(e) : (0, p.P0)({ text: A.intl.string(N.default.KW9Lbz), variant: "critical" });
            } catch {
                (0, p.P0)({ text: A.intl.string(N.default["/SoEe4"]), variant: "critical" });
            } finally {
                x(!1);
            }
        }, [n, u]),
        v = A.intl.string(null != l ? N.default.hWGi2y : N.default.HX14dX),
        f = h
            ? (0, a.jsx)("span", {
                  className: eI.FG,
                  children: (0, a.jsx)(ed.y, { type: ed.t.SPINNING_CIRCLE_SIMPLE }),
              })
            : null;
    return (0, a.jsx)(eP, {
        navId: "conjure-app-cover",
        label: v,
        onUpload: c,
        onConjure: d,
        onScreenshot: m ? g : void 0,
        targetClassName: eI.zt,
        align: "right",
        children: (e) =>
            null != l
                ? (0, a.jsxs)(eu.D, {
                      className: s()(t, eI.cV),
                      "aria-label": v,
                      "aria-haspopup": "menu",
                      "aria-busy": h,
                      onClick: h ? void 0 : e,
                      children: [
                          (0, a.jsx)("img", { className: eI.N4, src: l, alt: "" }),
                          (0, a.jsx)("span", {
                              className: eI.E7,
                              "aria-hidden": !0,
                              children: (0, a.jsx)(em.ImagePlusIcon, { size: "md", color: "currentColor" }),
                          }),
                          f,
                      ],
                  })
                : (0, a.jsx)(eu.D, {
                      className: s()(t, eI.cV, eI.bl),
                      "aria-haspopup": "menu",
                      "aria-busy": h,
                      onClick: h ? void 0 : e,
                      children: h
                          ? f
                          : (0, a.jsxs)("span", {
                                className: eI.HF,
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
                                        children: v,
                                    }),
                                ],
                            }),
                  }),
    });
}
function eS(e) {
    let { iconURL: n, onUpload: l, onConjure: i, fill: t = !1 } = e;
    return (0, a.jsx)("div", {
        className: s()(eI.My, { [eI.GS]: t }),
        children: (0, a.jsx)(eP, {
            navId: "conjure-app-icon",
            label: A.intl.string(A.t["6yrpFR"]),
            onUpload: l,
            onConjure: i,
            targetClassName: eI.aC,
            children: (e) => (0, a.jsx)(ew, { iconURL: n, onClick: e }),
        }),
    });
}
function ew(e) {
    let { iconURL: n, onClick: l } = e;
    return null != n
        ? (0, a.jsxs)(eu.D, {
              className: eI.gb,
              "aria-label": A.intl.string(A.t["6yrpFR"]),
              "aria-haspopup": "menu",
              onClick: l,
              children: [
                  (0, a.jsx)("img", { className: eI.Dp, src: n, alt: "" }),
                  (0, a.jsx)("span", {
                      className: eI.E7,
                      "aria-hidden": !0,
                      children: (0, a.jsx)(em.ImagePlusIcon, { size: "xs", color: "currentColor" }),
                  }),
              ],
          })
        : (0, a.jsx)(eu.D, {
              className: s()(eI.gb, eI.YX),
              "aria-label": A.intl.string(A.t["MsUY/S"]),
              "aria-haspopup": "menu",
              onClick: l,
              children: (0, a.jsx)(em.ImagePlusIcon, { size: "md", color: "currentColor" }),
          });
}
var ek = l(31300),
    eL = l(983851),
    eR = l(901117),
    e_ = l(231483),
    eG = l(143129),
    eU = l(150934),
    eT = l(323384),
    eF = l(559106),
    eD = l(805251),
    eM = l(47031),
    ez = l(885574),
    eW = l(981161);
function eV(e) {
    let { label: n, info: l, children: i } = e;
    return (0, a.jsxs)("div", {
        className: eW.nM,
        children: [
            (0, a.jsxs)("div", {
                className: eW.Pf,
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
                              children: (0, a.jsx)(eF.vN, {
                                  children: (0, a.jsx)("span", {
                                      className: eW.pq,
                                      role: "img",
                                      "aria-label": l,
                                      tabIndex: 0,
                                      children: (0, a.jsx)(ez.CircleInformationIcon, {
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
function eY(e) {
    let { remix: n, disabled: l } = e,
        { value: i, setValue: t, canChange: s } = n;
    if (null == i) return null;
    let r = A.intl.string(N.default.ZwhEmP);
    return (0, a.jsx)(eV, {
        label: r,
        info: A.intl.string(N.default.llZUpk),
        children: (0, a.jsx)(eG.d, {
            label: r,
            hideLabel: !0,
            checked: "public" === i,
            disabled: !s || l,
            onChange: (e) => t(e ? "public" : "collaborators"),
        }),
    });
}
var eB = l(78921),
    eQ = l(229171);
let e$ = { screen_capture: ek.ScreenIcon, connect_user_to_voice: eL.VoiceNormalIcon };
function eq(e) {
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
                      className: eQ.uW,
                      children: [
                          (0, a.jsx)(o.E, {
                              variant: "body-sm/medium",
                              color: "text-subtle",
                              children: A.intl.string(n.personal ? N.default.BqNMms : N.default.URZXGf),
                          }),
                          (0, a.jsxs)("ul", {
                              className: eQ.Ge,
                              children: [
                                  r.map((e) =>
                                      (0, a.jsx)(
                                          eH,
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
                                          eZ,
                                          {
                                              icon:
                                                  "app_channel" === e.icon && e.creates && i?.isPrivate
                                                      ? eR.AppsLockIcon
                                                      : eB.P[e.icon],
                                              label: e.label,
                                              appChannelLabel: l && "app_channel" === e.icon ? "tooltip" : void 0,
                                              isNew: !l && e.isNew,
                                              trailing: null != t ? (0, a.jsx)(eX, { ...t }) : null,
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
                                    children: A.intl.formatToPlainString(N.default.Z36A4Q, {
                                        views: c.map((e) => e.name).join(", "),
                                    }),
                                })
                              : null,
                      ],
                  })
                : null,
            n.botPermissions.length > 0
                ? (0, a.jsxs)("section", {
                      className: eQ.uW,
                      children: [
                          (0, a.jsx)(o.E, {
                              variant: "body-sm/medium",
                              color: "text-subtle",
                              children: A.intl.string(N.default.pPFwQW),
                          }),
                          (0, a.jsx)("ul", {
                              className: eQ.Ge,
                              children: n.botPermissions.map((e) =>
                                  (0, a.jsx)(eZ, { icon: e_.ShieldIcon, label: e }, e),
                              ),
                          }),
                      ],
                  })
                : null,
            n.devicePermissions.length > 0
                ? (0, a.jsxs)("section", {
                      className: eQ.uW,
                      children: [
                          (0, a.jsx)(o.E, {
                              variant: "body-sm/medium",
                              color: "text-subtle",
                              children: A.intl.string(N.default.LnqeFd),
                          }),
                          (0, a.jsx)("ul", {
                              className: eQ.Ge,
                              children: n.devicePermissions.map((e) =>
                                  (0, a.jsx)(eZ, { icon: e$[e], label: A.intl.string(U.sP[e]) }, e),
                              ),
                          }),
                      ],
                  })
                : null,
            (0, a.jsxs)("div", {
                className: eQ.W0,
                children: [
                    null == s && u
                        ? (0, a.jsx)(eO, {
                              label: A.intl.string(N.default.Ibrgwj),
                              checked: i?.isPrivate === !0,
                              onChange: i?.setPrivate,
                              disabled: n.saving || null == i,
                          })
                        : null,
                    (0, a.jsx)(eY, { remix: n.remix, disabled: n.saving }),
                ],
            }),
        ],
    });
}
function eO(e) {
    let { label: n, info: l, checked: i, onChange: t, disabled: s } = e;
    return (0, a.jsx)(eV, {
        label: n,
        info: l,
        children: (0, a.jsx)(eG.d, { label: n, hideLabel: !0, checked: i, disabled: s, onChange: t }),
    });
}
function eX(e) {
    let { checked: n, onChange: l, disabled: i } = e;
    return (0, a.jsx)("div", {
        className: eQ.mr,
        children: (0, a.jsx)(eU.S, {
            label: A.intl.string(N.default.RSyIc9),
            labelType: "secondary",
            checked: n,
            onChange: l,
            disabled: i,
        }),
    });
}
function eH(e) {
    let { row: n, addingToServer: l, editablePlacement: i, privateChoice: t, onAddAppChannel: s, disabled: r } = e;
    return n.missing
        ? (0, a.jsx)(eZ, {
              icon: eT.AppsIcon,
              label: A.intl.formatToPlainString(N.default.qRfT8T, { view: n.name }),
              invalid: !0,
              detail: n.channels.map((e) => `#${e}`).join(", "),
          })
        : 0 === n.appChannels.length
          ? (0, a.jsx)(eZ, {
                icon: eT.AppsIcon,
                label: n.name,
                status: null != s ? void 0 : n.status,
                trailing:
                    null != s
                        ? (0, a.jsx)(f.$, {
                              variant: "secondary",
                              size: "sm",
                              text: A.intl.string(N.default["3g7BVY"]),
                              "aria-label": `${A.intl.string(N.default["3g7BVY"])}: ${n.name}`,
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
                                  className: eQ.nM,
                                  children: [
                                      (0, a.jsx)(eM.A, {
                                          value: s.name,
                                          onChange: (n) => i.renameAppChannel(e.key, n, { rememberName: !0 }),
                                          error: i.channelError(e.key),
                                          isPrivate: n?.checked,
                                          disabled: r,
                                      }),
                                      null != n
                                          ? (0, a.jsx)("div", { className: eQ.mA, children: (0, a.jsx)(eX, { ...n }) })
                                          : null,
                                  ],
                              },
                              e.key,
                          )
                        : (0, a.jsx)(
                              eZ,
                              {
                                  icon: n?.checked ? eR.AppsLockIcon : eT.AppsIcon,
                                  label: e.name,
                                  appChannelLabel: l ? "tooltip" : "inline",
                                  isNew: !l && e.creates,
                                  trailing: null != n ? (0, a.jsx)(eX, { ...n }) : null,
                              },
                              e.key,
                          );
                }),
            });
}
function eZ(e) {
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
        u = null != s ? A.intl.string(N.default.xI4N6Q) : null,
        m = (0, a.jsxs)(a.Fragment, {
            children: [
                (0, a.jsx)(n, { size: "refresh_sm", color: "currentColor", className: eQ.aL, "aria-hidden": !0 }),
                (0, a.jsx)("div", {
                    className: eQ.xZ,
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
        className: eQ.nM,
        children: [
            "tooltip" === s && l !== u
                ? (0, a.jsx)(eF.vN, {
                      within: !0,
                      children: (0, a.jsx)("div", {
                          className: eQ.xZ,
                          children: (0, a.jsx)(h.m, {
                              text: u,
                              children: (0, a.jsx)("div", {
                                  className: eQ.HA,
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
                      className: eQ.Ji,
                      children: (0, a.jsx)(o.E, { variant: "body-xs/normal", color: "text-subtle", children: u }),
                  })
                : null,
            null != r && "" !== r
                ? (0, a.jsx)("div", {
                      className: eQ.qn,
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
                      className: eQ.mA,
                      children: [
                          i ? (0, a.jsx)(eD.E, { type: "new", variant: "primary" }) : null,
                          "cant_add" === c
                              ? (0, a.jsx)(o.E, {
                                    variant: "body-xs/medium",
                                    color: "text-feedback-warning",
                                    children: A.intl.string(N.default.TK2mQq),
                                })
                              : "unplaced" === c
                                ? (0, a.jsx)(o.E, {
                                      variant: "body-xs/medium",
                                      color: "text-muted",
                                      children: A.intl.string(N.default.IvElKv),
                                  })
                                : null,
                          d,
                      ],
                  })
                : null,
        ],
    });
}
var eK = l(701750);
let eJ = ["profile", "settings"];
function e0(e) {
    return 1 - (1 - e) ** 3;
}
function e1(e, n) {
    return "settings" === e ? A.intl.string(N.default.Ob7znG) : A.intl.string(n ? N.default.Jozt2g : N.default.bf78Om);
}
function e5(e) {
    let { step: n, personal: l } = e,
        t = i.useRef(null),
        s = eJ.indexOf(n);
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
                    children: eJ.map((e, n) => (0, a.jsx)("span", { className: n === s ? eK.eY : eK.PM }, e)),
                }),
                (0, a.jsxs)("div", {
                    ref: t,
                    className: eK.Lv,
                    tabIndex: -1,
                    children: [
                        (0, a.jsx)(J.A, {
                            children: A.intl.formatToPlainString(N.default.rkQv0y, { step: s + 1, count: eJ.length }),
                        }),
                        (0, a.jsx)("div", {
                            className: eK.YC,
                            children: eJ.map((e) =>
                                (0, a.jsxs)(
                                    "div",
                                    {
                                        className: e === n ? eK.DD : eK.pu,
                                        children: [
                                            (0, a.jsx)(ee.D, {
                                                variant: "heading-lg/medium",
                                                color: "text-strong",
                                                children: e1(e, l),
                                            }),
                                            (0, a.jsx)(o.E, {
                                                variant: "body-sm/normal",
                                                color: "text-subtle",
                                                children:
                                                    "profile" === e
                                                        ? A.intl.string(N.default.YvPWQN)
                                                        : A.intl.string(l ? N.default.VML2cf : N.default.g5df3h),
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
function e3(e) {
    let { review: n, project: l, revealCard: t, onConjureIcon: s, onConjureCover: r } = e,
        { identity: c } = n,
        { reducedMotion: d } = i.useContext(en.C),
        u = t || d.enabled,
        [m, p] = i.useState(u),
        { spin: h } = (0, el.z)(
            {
                spin: +!!u,
                delay: 150,
                config: { duration: 800, easing: e0 },
                onRest: (e) => {
                    1 === e.value.spin && p(!0);
                },
            },
            "respect-motion-settings",
        ),
        { fade: x } = (0, el.z)({ fade: +!!u, delay: 150, config: { duration: 300 } }, "respect-motion-settings"),
        { owner: g } = (0, et.A)(l, !0),
        { setScreenshotCover: v } = c,
        f = i.useCallback(
            (e) => {
                (v(e), ea.O.announce(A.intl.string(N.default.eQFG7M), "polite"));
            },
            [v],
        ),
        j = A.intl.string(N.default.knevPu),
        b = A.intl.string(N.default.ynaGa1),
        C = n.editable
            ? (0, a.jsx)(eS, { fill: !0, iconURL: c.iconURL, onUpload: c.setIcon, onConjure: s })
            : null != c.iconURL
              ? (0, a.jsx)("img", { alt: "", src: c.iconURL, className: eK.Kk })
              : (0, a.jsx)(eo.A, {
                    applicationId: l.preview_application_id ?? l.application_id,
                    name: n.name,
                    glyphSize: 20,
                    className: eK.oL,
                }),
        y = n.editable
            ? (0, a.jsx)("div", {
                  className: eK.uE,
                  children: (0, a.jsx)(ei.w, {
                      label: j,
                      hideLabel: !0,
                      value: n.name,
                      onChange: n.setName,
                      placeholder: A.intl.string(N.default["BC/eIO"]),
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
                  className: eK.uE,
                  children: (0, a.jsx)(ei.w, {
                      label: b,
                      hideLabel: !0,
                      multiline: !0,
                      value: c.description,
                      onChange: c.setDescription,
                      placeholder: A.intl.string(N.default["I+3UTL"]),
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
                    className: eK.h_,
                    variant: "body-xs/normal",
                    color: "text-subtle",
                    lineClamp: 3,
                    children: c.description,
                })
              : null;
    return (0, a.jsxs)("div", {
        className: eK.Du,
        children: [
            n.managedCopy ? (0, a.jsx)(ec.A, { projectId: n.projectId }) : null,
            (0, a.jsx)("div", {
                className: eK.cW,
                children: (0, a.jsx)(K.animated.div, {
                    className: eK.zW,
                    inert: !m,
                    style: {
                        opacity: x,
                        transform: h.to((e) => `rotateY(${(e - 1) * 360}deg) scale(${0.9 + 0.1 * e})`),
                    },
                    children: (0, a.jsx)(er.A, {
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
                                      onScreenshot: f,
                                  })
                            : void 0,
                        previewTags: !0,
                        icon: C,
                        name: y,
                        description: I,
                        footer: null != g ? (0, a.jsx)(es.A, { creator: g, guildId: l.guild_id ?? null }) : null,
                    }),
                }),
            }),
            c.coverFromScreenshot
                ? (0, a.jsx)(o.E, {
                      className: eK.UX,
                      variant: "body-sm/normal",
                      color: "text-subtle",
                      children: A.intl.string(N.default.eQFG7M),
                  })
                : null,
        ],
    });
}
function e2(e) {
    let { review: n } = e,
        l = !n.personal && ("first_publish" === n.reason || !0 === n.placesViewsAsFirstPublish);
    return (0, a.jsx)("div", {
        className: n.personal ? eK.Du : eK.dI,
        children: (0, a.jsx)(eq, { review: n, addingToServer: l }),
    });
}
var e7 = l(315629),
    e8 = l(516521),
    e6 = l(99235);
function e9(e) {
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
                    className: e6.Bi,
                    children: [
                        (0, a.jsx)("div", {
                            className: e6.Ob,
                            "aria-hidden": !0,
                            children: (0, a.jsx)(e7.h, { ref: c, color: "blue", className: e6.ys }),
                        }),
                        (0, a.jsx)(e8.Ch, {
                            ref: t,
                            className: e6.XG,
                            disableFocusRingScope: !0,
                            children: (0, a.jsxs)("div", {
                                className: e6.Qs,
                                children: [l, (0, a.jsx)("div", { ref: r })],
                            }),
                        }),
                    ],
                }),
                (0, a.jsx)("div", { className: s()(e6.Rv, { [e6.a0]: o }), "aria-hidden": !0 }),
            ],
        })
    );
}
var e4 = l(787032);
function ne(e) {
    let { projectId: n, publishOptions: l, entryPoint: t, savingRef: s, transitionState: c, onClose: o } = e,
        d = (0, T.Ay)(n, l),
        u = (0, r.bG)([E.Ay], () => E.Ay.getProject(n), [n]);
    return (i.useEffect(() => {
        (null == u || null == d) && o();
    }, [u, d, o]),
    null == u || null == d)
        ? null
        : (0, a.jsx)(nn, { project: u, publish: d, entryPoint: t, savingRef: s, transitionState: c, onClose: o });
}
function nn(e) {
    let { project: n, publish: l, entryPoint: t, savingRef: y, transitionState: T, onClose: K } = e,
        J = (0, r.bG)([b.A, C.A], () => (0, S.AS)(n, l.guildId), [n, l.guildId]),
        ee = (function (e, n) {
            var l;
            let { placesViewsAsFirstPublish: a = !1 } =
                    arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
                t = (0, V.A)(e.id),
                s = (0, Y.AJ)(e.id),
                c = ((l = e.id), (0, r.bG)([L.A], () => L.A.getPublishStatus(l)?.previewDevicePermissions ?? X)),
                o = (function (e) {
                    let n = (0, H.A)(e, { loadShareLinks: !1 }),
                        [l, a] = i.useState(null),
                        { access: t, canChange: s, changeMode: r } = n,
                        c = i.useCallback(() => (null != l && l !== t && s ? r(l) : Promise.resolve(!0)), [l, t, s, r]);
                    return { value: l ?? t, setValue: a, canChange: s && !n.changing, save: c };
                })(e.id),
                d = (0, r.bG)([L.A], () => L.A.getPublishStatus(e.id), [e.id]),
                [u, m] = i.useState(e.name),
                [p, h] = i.useState(!1),
                [x, g] = i.useState(!1),
                v = (0, E.PV)(e),
                f = u.trim(),
                j = v ? (0, Q.p)(f) : null,
                b = "guild" === e.install_scope,
                C = (0, r.bG)([E.Ay], () => E.Ay.getIntegrationStatus(e.id), [e.id]),
                y = (0, O.Zu)(C),
                N = (0, r.bG)(
                    [M.A, D.A, z.A],
                    () => {
                        let l = b && null != n ? M.A.getGuild(n) : null;
                        return null != l && null != y && z.A.can(Z.xBc.MANAGE_GUILD, l) ? (0, S.sD)(e, l, y) : null;
                    },
                    [b, n, y, e],
                ),
                A = i.useMemo(() => (null == N ? [] : (0, O.PR)(N)), [N]),
                I = (0, U.a1)(e, d, N),
                P = (0, r.bG)([w.A], () => w.A.getPending(e.id), [e.id]),
                k = (0, q.Ay)(e, d, P, { asFirstPublish: a }),
                R = null != k,
                _ = i.useMemo(() => {
                    let n = (0, U.Dy)(e, d, I);
                    return R ? (0, U.Ig)(n) : n;
                }, [e, d, I, R]),
                G = d?.views?.mounts.appChannels,
                T = null == k ? _.filter((e) => e.creates).length : (0, $.F7)(k.draft, G ?? []),
                K = T > 0 && "guild" === e.install_scope && e.guild_id === n,
                J = v && K ? n : null,
                { canNameAppChannels: ee, canCreatePrivate: en } = (0, r.cf)(
                    [M.A, z.A],
                    () => {
                        let e = null == J ? null : M.A.getGuild(J),
                            n = null != e && z.A.can(Z.xBc.MANAGE_CHANNELS, e);
                        return {
                            canNameAppChannels: n,
                            canCreatePrivate:
                                n &&
                                (0, F.n0)(Z.rbe.GUILD_APP, z.A.can(Z.xBc.VIEW_CHANNEL, e), z.A.can(Z.xBc.CONNECT, e)),
                        };
                    },
                    [J],
                ),
                el = (0, r.bG)([M.A], () => (null == n ? null : M.A.getGuild(n)), [n]),
                ea = (0, r.bG)([W.default], () => W.default.getCurrentUser());
            return {
                projectId: e.id,
                reason: I,
                placesViewsAsFirstPublish: a,
                personal: "user" === e.install_scope,
                editable: v,
                managedCopy: s,
                identity: t,
                name: u,
                setName: m,
                nameError: j,
                includes: _,
                placement: k,
                appChannelsPrivate: en && null == k ? { isPrivate: x, setPrivate: g, shared: T > 1 } : null,
                placedChannelsPrivate:
                    en && null != k && k.createdAppChannels.length > 0
                        ? { channels: k.createdAppChannels, setPrivate: k.setAppChannelPrivate }
                        : null,
                canNameAppChannels: ee,
                appChannelsPrivateDenied: K && !en,
                devicePermissions: c,
                botPermissions: A,
                remix: o,
                destination:
                    "user" === e.install_scope
                        ? null != ea
                            ? { type: "account", user: ea }
                            : null
                        : null != el
                          ? { type: "server", guild: el }
                          : null,
                saving: p,
                save: async function (n) {
                    let { publishing: l, skipInvalidName: a = !1 } = n;
                    if (p || (null != j && !a)) return !1;
                    let i = null == j;
                    h(!0);
                    try {
                        if (
                            (v &&
                                ((i && f !== e.name) || t.changed) &&
                                (await (0, B.CW)(e.id, { ...t.changes, ...(i ? { name: f } : {}) })),
                            !(await o.save()))
                        )
                            throw Error("Saving who can make a copy failed");
                        return (l && null != N && (await (0, B.rj)(e.id, N)), !0);
                    } finally {
                        h(!1);
                    }
                },
            };
        })(n, l.guildId, { placesViewsAsFirstPublish: (0, U.Qg)(n.install_scope, l.status, J) }),
        [en, el] = i.useState("profile"),
        [ea, ei] = i.useState("profile"),
        et = i.useRef(null),
        [es, er] = i.useState(!1);
    i.useEffect(() => {
        T === m.ip.ENTERED && er(!0);
    }, [T]);
    let [ec, eo] = i.useState(null);
    async function ed(e) {
        if (y.current) return null;
        (eo(null), (y.current = !0));
        try {
            return await ee.save({ publishing: e, skipInvalidName: !e });
        } catch (n) {
            return (
                e ? eo((0, G.E)(n)) : (0, p.P0)({ text: A.intl.string(N.default.Fi7boI), variant: "critical" }), !1
            );
        } finally {
            y.current = !1;
        }
    }
    async function eu(e) {
        (await ed(!1)) != null && (K(), e(n.id));
    }
    function em(e) {
        (el(e), ei(null), et.current?.scrollToTop());
    }
    i.useEffect(() => {
        eo(null);
    }, [ee.name, ee.identity?.iconURL, ee.identity?.description, ee.identity?.coverURL, ee.remix?.value]);
    let ep = ec ?? l.failure,
        eh =
            null != ep
                ? (0, a.jsx)(c.B, {
                      fullWidth: !1,
                      padding: { top: 8, right: 24, bottom: 0, left: 24 },
                      children: (0, a.jsx)(o.E, {
                          variant: "body-sm/normal",
                          color: "text-feedback-critical",
                          role: "alert",
                          children: ep,
                      }),
                  })
                : null,
        ex = l.disabled || null != ee.nameError || ee.placement?.blocked === !0;
    return (0, a.jsx)(d.d, {
        transitionState: T,
        onClose: K,
        dismissable: !ee.saving,
        size: "md",
        "aria-label": e1(en, ee.personal),
        children: (0, a.jsxs)("div", {
            className: e4.gY,
            children: [
                (0, a.jsx)("div", {
                    className: e4.AS,
                    children: (0, a.jsx)(h.m, {
                        text: A.intl.string(A.t.cpT0Cq),
                        children: (0, a.jsx)(x.K, {
                            icon: g.XLargeIcon,
                            variant: "icon-only",
                            size: "sm",
                            "aria-label": A.intl.string(A.t.cpT0Cq),
                            disabled: ee.saving,
                            onClick: K,
                        }),
                    }),
                }),
                (0, a.jsx)(e9, {
                    handleRef: et,
                    children: (0, a.jsxs)("div", {
                        className: e4.S8,
                        children: [
                            (0, a.jsx)(e5, { step: en, personal: ee.personal }),
                            (0, a.jsx)("div", {
                                className: e4.hP,
                                children: (0, a.jsxs)(v.t, {
                                    activeSlide: en,
                                    width: "100%",
                                    centered: !1,
                                    shouldUseMediaQueriesForSizing: !0,
                                    slideWrapperClassName: e4.M6,
                                    onSlideReady: ei,
                                    children: [
                                        (0, a.jsx)(v.q, {
                                            id: "profile",
                                            children: (0, a.jsx)(e3, {
                                                review: ee,
                                                project: n,
                                                revealCard: es,
                                                onConjureIcon: () => eu(P),
                                                onConjureCover: () => eu(I),
                                            }),
                                        }),
                                        (0, a.jsx)(v.q, { id: "settings", children: (0, a.jsx)(e2, { review: ee }) }),
                                    ],
                                }),
                            }),
                        ],
                    }),
                }),
                eh,
                (0, a.jsx)(u.H, {
                    leading: (0, a.jsxs)("div", {
                        className: s()(e4.wu, { [e4.JY]: "settings" === en }),
                        children: [
                            (0, a.jsx)("div", {
                                className: e4.G4,
                                children: (0, a.jsx)(f.$, {
                                    variant: "secondary",
                                    text: A.intl.string(A.t["ETE/oC"]),
                                    disabled: ee.saving,
                                    onClick: K,
                                }),
                            }),
                            "settings" === en
                                ? (0, a.jsx)(j.Q, {
                                      variant: "secondary",
                                      text: A.intl.string(A.t["13/7kX"]),
                                      disabled: ee.saving,
                                      onClick: () => em("profile"),
                                  })
                                : null,
                        ],
                    }),
                    actions: [
                        "profile" === en
                            ? {
                                  variant: "primary",
                                  text: A.intl.string(A.t.PDTjLN),
                                  disabled: null != ee.nameError || ee.saving,
                                  autoFocus: !1,
                                  onClick: () => em("settings"),
                              }
                            : {
                                  variant: "primary",
                                  text: l.label,
                                  loading: ee.saving,
                                  disabled: ex,
                                  autoFocus: !1,
                                  onClick: async function (e) {
                                      e.detail > 1 ||
                                          "settings" !== ea ||
                                          (await (async function () {
                                              var e, a;
                                              let i, s;
                                              if ((await ed(!0)) !== !0) return;
                                              let { placement: r } = ee;
                                              (null != r &&
                                                  null != w.A.getPending(n.id) &&
                                                  ((e = n.id),
                                                  (a = r.draft),
                                                  (s =
                                                      null != (i = L.A.getPublishStatus(e)) &&
                                                      (0, R.lE)(i.publishState) &&
                                                      null != i.views &&
                                                      !(0, _.T)(i.views, a)),
                                                  k.h.dispatch({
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
                                                      })(ee),
                                                  ),
                                                  K());
                                          })());
                                  },
                              },
                    ],
                }),
            ],
        }),
    });
}
