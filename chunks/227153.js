l.d(n, { default: () => e4 });
var a = l(477900),
    i = l(582128),
    t = l(503698),
    s = l.n(t),
    r = l(855986),
    c = l(331322),
    d = l(834730),
    o = l(234103),
    u = l(696208),
    m = l(231723),
    p = l(858899),
    h = l(866665),
    x = l(408278),
    g = l(972213),
    v = l(430690),
    j = l(43990),
    f = l(123292),
    b = l(587895),
    C = l(851767),
    N = l(596556),
    y = l(334414),
    A = l(146587);
function I(e) {
    return (0, N.dv)(e, A.intl.string(y.default.tMXUiV));
}
function P(e) {
    return (0, N.dv)(e, A.intl.string(y.default["hOg/Uu"]));
}
var E = l(260498),
    S = l(426035),
    k = l(959508),
    w = l(73153),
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
    Y = l(60498),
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
var ed = l(104299),
    eo = l(289873),
    eu = l(939249),
    em = l(750943),
    ep = l(307301),
    eh = l(638882),
    ex = l(265872),
    eg = l(165862),
    ev = l(477782),
    ej = l(95635),
    ef = l(152367),
    eb = l(191023),
    eC = l(946274),
    eN = l(535466),
    ey = l(502914);
function eA(e) {
    let {
            navId: n,
            label: t,
            onUpload: s,
            onConjure: r,
            onScreenshot: c,
            targetClassName: d,
            align: o = "left",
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
                align: o,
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
                                label: A.intl.string(A.t["MsUY/S"]),
                                iconLeft: ej.UploadIcon,
                                leadingAccessory: { type: "icon", icon: ej.UploadIcon },
                                action: () => {
                                    (v(), g.current?.activateUploadDialogue());
                                },
                            }),
                            (0, a.jsx)(ev.Dr, {
                                id: `${n}-conjure`,
                                label: A.intl.string(y.default.vrKnie),
                                iconLeft: ef.MagicWandIcon,
                                leadingAccessory: { type: "icon", icon: ef.MagicWandIcon },
                                action: () => {
                                    (v(), r());
                                },
                            }),
                            null != c
                                ? (0, a.jsx)(ev.Dr, {
                                      id: `${n}-screenshot`,
                                      label: A.intl.string(y.default.oNaz83),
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
                children: () => (0, a.jsx)("div", { ref: x, className: d, children: u(() => h((e) => !e)) }),
            }),
            (0, a.jsx)(eC.Ay, {
                ref: g,
                className: ey.Fg,
                multiple: !1,
                filters: [{ name: A.intl.string(A.t["Sp2NF+"]), extensions: eN.En }],
                maxFileSizeBytes: eN.Q0,
                onChange: (e, n) => {
                    eN.tr.has(n.type)
                        ? s(e)
                        : (async function () {
                              let { openUploadError: e } = await Promise.resolve().then(l.bind(l, 16407));
                              e({ title: A.intl.string(A.t["0egKg3"]), help: A.intl.string(y.default.TWrjpi) });
                          })();
                },
                onFileSizeError: () => (0, p.P0)({ text: A.intl.string(y.default.ZTAAMc), variant: "critical" }),
                "aria-hidden": !0,
            }),
        ],
    });
}
function eI(e) {
    let { projectId: n, coverURL: l, className: t, onUpload: c, onConjure: o, onScreenshot: u } = e,
        m = (0, r.bG)([E.Ay], () => {
            let e = E.Ay.getProject(n);
            return null != e && (0, E.jf)(e) && E.Ay.getIntegrationStatus(n)?.has_activity === !0;
        }),
        [h, x] = i.useState(!1),
        g = i.useCallback(async () => {
            x(!0);
            try {
                let e = await (0, eh.A)(n);
                null != e ? u(e) : (0, p.P0)({ text: A.intl.string(y.default.KW9Lbz), variant: "critical" });
            } catch {
                (0, p.P0)({ text: A.intl.string(y.default["/SoEe4"]), variant: "critical" });
            } finally {
                x(!1);
            }
        }, [n, u]),
        v = A.intl.string(null != l ? y.default.hWGi2y : y.default.HX14dX),
        j = h
            ? (0, a.jsx)("span", {
                  className: ey.FG,
                  children: (0, a.jsx)(eo.y, { type: eo.t.SPINNING_CIRCLE_SIMPLE }),
              })
            : null;
    return (0, a.jsx)(eA, {
        navId: "conjure-app-cover",
        label: v,
        onUpload: c,
        onConjure: o,
        onScreenshot: m ? g : void 0,
        targetClassName: ey.zt,
        align: "right",
        children: (e) =>
            null != l
                ? (0, a.jsxs)(eu.D, {
                      className: s()(t, ey.cV),
                      "aria-label": v,
                      "aria-haspopup": "menu",
                      "aria-busy": h,
                      onClick: h ? void 0 : e,
                      children: [
                          (0, a.jsx)("img", { className: ey.N4, src: l, alt: "" }),
                          (0, a.jsx)("span", {
                              className: ey.E7,
                              "aria-hidden": !0,
                              children: (0, a.jsx)(em.ImagePlusIcon, { size: "md", color: "currentColor" }),
                          }),
                          j,
                      ],
                  })
                : (0, a.jsx)(eu.D, {
                      className: s()(t, ey.cV, ey.bl),
                      "aria-haspopup": "menu",
                      "aria-busy": h,
                      onClick: h ? void 0 : e,
                      children: h
                          ? j
                          : (0, a.jsxs)("span", {
                                className: ey.HF,
                                children: [
                                    (0, a.jsx)(ep.PlusSmallIcon, {
                                        size: "sm",
                                        color: "currentColor",
                                        "aria-hidden": !0,
                                    }),
                                    (0, a.jsx)(d.E, {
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
function eP(e) {
    let { iconURL: n, onUpload: l, onConjure: i, fill: t = !1 } = e;
    return (0, a.jsx)("div", {
        className: s()(ey.My, { [ey.GS]: t }),
        children: (0, a.jsx)(eA, {
            navId: "conjure-app-icon",
            label: A.intl.string(A.t["6yrpFR"]),
            onUpload: l,
            onConjure: i,
            targetClassName: ey.aC,
            children: (e) => (0, a.jsx)(eE, { iconURL: n, onClick: e }),
        }),
    });
}
function eE(e) {
    let { iconURL: n, onClick: l } = e;
    return null != n
        ? (0, a.jsxs)(eu.D, {
              className: ey.gb,
              "aria-label": A.intl.string(A.t["6yrpFR"]),
              "aria-haspopup": "menu",
              onClick: l,
              children: [
                  (0, a.jsx)("img", { className: ey.Dp, src: n, alt: "" }),
                  (0, a.jsx)("span", {
                      className: ey.E7,
                      "aria-hidden": !0,
                      children: (0, a.jsx)(em.ImagePlusIcon, { size: "xs", color: "currentColor" }),
                  }),
              ],
          })
        : (0, a.jsx)(eu.D, {
              className: s()(ey.gb, ey.YX),
              "aria-label": A.intl.string(A.t["MsUY/S"]),
              "aria-haspopup": "menu",
              onClick: l,
              children: (0, a.jsx)(em.ImagePlusIcon, { size: "md", color: "currentColor" }),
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
    eF = l(47031),
    eD = l(885574),
    eM = l(981161);
function ez(e) {
    let { label: n, info: l, children: i } = e;
    return (0, a.jsxs)("div", {
        className: eM.nM,
        children: [
            (0, a.jsxs)("div", {
                className: eM.Pf,
                children: [
                    (0, a.jsx)(d.E, {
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
                                      children: (0, a.jsx)(eD.CircleInformationIcon, {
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
    let r = A.intl.string(y.default.ZwhEmP);
    return (0, a.jsx)(ez, {
        label: r,
        info: A.intl.string(y.default.llZUpk),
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
function eQ(e) {
    let { review: n, addingToServer: l } = e,
        { appChannelsPrivate: i, placedChannelsPrivate: t, placement: s } = n,
        r = s?.rows ?? [],
        c = r.filter((e) => e.missing),
        o = null == s ? n.includes.filter((e) => e.creates).length : 0,
        u = i?.shared ?? (n.appChannelsPrivateDenied && o > 1);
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
                          (0, a.jsx)(d.E, {
                              variant: "body-sm/medium",
                              color: "text-subtle",
                              children: A.intl.string(n.personal ? y.default.BqNMms : y.default.URZXGf),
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
                                              trailing: null != t ? (0, a.jsx)(eq, { ...t }) : null,
                                          },
                                          e.key,
                                      );
                                  }),
                              ],
                          }),
                          s?.appChannelsLimitCaption != null
                              ? (0, a.jsx)(d.E, {
                                    variant: "body-xs/normal",
                                    color: "text-feedback-warning",
                                    children: s.appChannelsLimitCaption,
                                })
                              : null,
                          c.length > 0
                              ? (0, a.jsx)(d.E, {
                                    variant: "body-sm/normal",
                                    color: "text-feedback-critical",
                                    role: "alert",
                                    children: A.intl.formatToPlainString(y.default.Z36A4Q, {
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
                          (0, a.jsx)(d.E, {
                              variant: "body-sm/medium",
                              color: "text-subtle",
                              children: A.intl.string(y.default.pPFwQW),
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
                          (0, a.jsx)(d.E, {
                              variant: "body-sm/medium",
                              color: "text-subtle",
                              children: A.intl.string(y.default.LnqeFd),
                          }),
                          (0, a.jsx)("ul", {
                              className: eY.Ge,
                              children: n.devicePermissions.map((e) =>
                                  (0, a.jsx)(eX, { icon: eB[e], label: A.intl.string(U.sP[e]) }, e),
                              ),
                          }),
                      ],
                  })
                : null,
            (0, a.jsxs)("div", {
                className: eY.W0,
                children: [
                    null == s && u
                        ? (0, a.jsx)(e$, {
                              label: A.intl.string(y.default.Ibrgwj),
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
function e$(e) {
    let { label: n, info: l, checked: i, onChange: t, disabled: s } = e;
    return (0, a.jsx)(ez, {
        label: n,
        info: l,
        children: (0, a.jsx)(eR.d, { label: n, hideLabel: !0, checked: i, disabled: s, onChange: t }),
    });
}
function eq(e) {
    let { checked: n, onChange: l, disabled: i } = e;
    return (0, a.jsx)("div", {
        className: eY.mr,
        children: (0, a.jsx)(e_.S, {
            label: A.intl.string(y.default.RSyIc9),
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
              label: A.intl.formatToPlainString(y.default.qRfT8T, { view: n.name }),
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
                        ? (0, a.jsx)(j.$, {
                              variant: "secondary",
                              size: "sm",
                              text: A.intl.string(y.default["3g7BVY"]),
                              "aria-label": `${A.intl.string(y.default["3g7BVY"])}: ${n.name}`,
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
                                      (0, a.jsx)(eF.A, {
                                          value: s.name,
                                          onChange: (n) => i.renameAppChannel(e.key, n, { rememberName: !0 }),
                                          error: i.channelError(e.key),
                                          isPrivate: n?.checked,
                                          disabled: r,
                                      }),
                                      null != n
                                          ? (0, a.jsx)("div", { className: eY.mA, children: (0, a.jsx)(eq, { ...n }) })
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
                                  trailing: null != n ? (0, a.jsx)(eq, { ...n }) : null,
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
            trailing: o,
        } = e,
        u = null != s ? A.intl.string(y.default.xI4N6Q) : null,
        m = (0, a.jsxs)(a.Fragment, {
            children: [
                (0, a.jsx)(n, { size: "refresh_sm", color: "currentColor", className: eY.aL, "aria-hidden": !0 }),
                (0, a.jsx)("div", {
                    className: eY.xZ,
                    children: (0, a.jsx)(d.E, {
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
                      children: (0, a.jsx)(d.E, { variant: "body-xs/normal", color: "text-subtle", children: u }),
                  })
                : null,
            null != r && "" !== r
                ? (0, a.jsx)("div", {
                      className: eY.qn,
                      children: (0, a.jsx)(d.E, {
                          variant: "body-sm/normal",
                          color: "text-subtle",
                          lineClamp: 1,
                          children: r,
                      }),
                  })
                : null,
            i || null != c || null != o
                ? (0, a.jsxs)("div", {
                      className: eY.mA,
                      children: [
                          i ? (0, a.jsx)(eT.E, { type: "new", variant: "primary" }) : null,
                          "cant_add" === c
                              ? (0, a.jsx)(d.E, {
                                    variant: "body-xs/medium",
                                    color: "text-feedback-warning",
                                    children: A.intl.string(y.default.TK2mQq),
                                })
                              : "unplaced" === c
                                ? (0, a.jsx)(d.E, {
                                      variant: "body-xs/medium",
                                      color: "text-muted",
                                      children: A.intl.string(y.default.IvElKv),
                                  })
                                : null,
                          o,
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
    return "settings" === e ? A.intl.string(y.default.Ob7znG) : A.intl.string(n ? y.default.Jozt2g : y.default.bf78Om);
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
                        (0, a.jsx)(J.A, {
                            children: A.intl.formatToPlainString(y.default.rkQv0y, { step: s + 1, count: eZ.length }),
                        }),
                        (0, a.jsx)("div", {
                            className: eH.YC,
                            children: eZ.map((e) =>
                                (0, a.jsxs)(
                                    "div",
                                    {
                                        className: e === n ? eH.DD : eH.pu,
                                        children: [
                                            (0, a.jsx)(ee.D, {
                                                variant: "heading-lg/medium",
                                                color: "text-strong",
                                                children: eJ(e, l),
                                            }),
                                            (0, a.jsx)(d.E, {
                                                variant: "body-sm/normal",
                                                color: "text-subtle",
                                                children:
                                                    "profile" === e
                                                        ? A.intl.string(y.default.YvPWQN)
                                                        : A.intl.string(l ? y.default.VML2cf : y.default.g5df3h),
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
        { reducedMotion: o } = i.useContext(en.C),
        u = t || o.enabled,
        [m, p] = i.useState(u),
        { spin: h } = (0, el.z)(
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
        { fade: x } = (0, el.z)({ fade: +!!u, delay: 150, config: { duration: 300 } }, "respect-motion-settings"),
        { owner: g } = (0, et.A)(l, !0),
        { setScreenshotCover: v } = c,
        j = i.useCallback(
            (e) => {
                (v(e), ea.O.announce(A.intl.string(y.default.eQFG7M), "polite"));
            },
            [v],
        ),
        f = A.intl.string(y.default.knevPu),
        b = A.intl.string(y.default.ynaGa1),
        C = n.editable
            ? (0, a.jsx)(eP, { fill: !0, iconURL: c.iconURL, onUpload: c.setIcon, onConjure: s })
            : null != c.iconURL
              ? (0, a.jsx)("img", { alt: "", src: c.iconURL, className: eH.Kk })
              : (0, a.jsx)(ed.A, {
                    applicationId: l.preview_application_id ?? l.application_id,
                    name: n.name,
                    glyphSize: 20,
                    className: eH.oL,
                }),
        N = n.editable
            ? (0, a.jsx)("div", {
                  className: eH.uE,
                  children: (0, a.jsx)(ei.w, {
                      label: f,
                      hideLabel: !0,
                      value: n.name,
                      onChange: n.setName,
                      placeholder: A.intl.string(y.default["BC/eIO"]),
                      error: n.nameError ?? void 0,
                      maxLength: 128,
                      disabled: n.saving,
                      autoComplete: "off",
                      paddingBlock: "md",
                      paddingInline: "sm",
                      textVariant: "body-md/medium",
                      preview: (e) =>
                          "" !== e
                              ? (0, a.jsx)(d.E, {
                                    tag: "span",
                                    variant: "body-md/medium",
                                    color: "text-strong",
                                    children: e,
                                })
                              : null,
                  }),
              })
            : (0, a.jsx)(d.E, { variant: "body-md/medium", color: "text-strong", lineClamp: 1, children: n.name }),
        I = n.editable
            ? (0, a.jsx)("div", {
                  className: eH.uE,
                  children: (0, a.jsx)(ei.w, {
                      label: b,
                      hideLabel: !0,
                      multiline: !0,
                      value: c.description,
                      onChange: c.setDescription,
                      placeholder: A.intl.string(y.default["I+3UTL"]),
                      maxLength: 400,
                      disabled: n.saving,
                      paddingBlock: "md",
                      paddingInline: "sm",
                      textVariant: "body-xs/normal",
                      preview: (e, n) => {
                          let { focused: l } = n;
                          return "" !== e
                              ? (0, a.jsx)(d.E, {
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
              ? (0, a.jsx)(d.E, {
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
            n.managedCopy ? (0, a.jsx)(ec.A, { projectId: n.projectId }) : null,
            (0, a.jsx)("div", {
                className: eH.cW,
                children: (0, a.jsx)(K.animated.div, {
                    className: eH.zW,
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
                                  (0, a.jsx)(eI, {
                                      projectId: l.id,
                                      coverURL: c.coverURL,
                                      className: e,
                                      onUpload: c.setCover,
                                      onConjure: r,
                                      onScreenshot: j,
                                  })
                            : void 0,
                        previewTags: !0,
                        icon: C,
                        name: N,
                        description: I,
                        footer: null != g ? (0, a.jsx)(es.A, { creator: g, guildId: l.guild_id ?? null }) : null,
                    }),
                }),
            }),
            c.coverFromScreenshot
                ? (0, a.jsx)(d.E, {
                      className: eH.UX,
                      variant: "body-sm/normal",
                      color: "text-subtle",
                      children: A.intl.string(y.default.eQFG7M),
                  })
                : null,
        ],
    });
}
function e3(e) {
    let { review: n } = e,
        l = !n.personal && ("first_publish" === n.reason || !0 === n.placesViewsAsFirstPublish);
    return (0, a.jsx)("div", {
        className: n.personal ? eH.Du : eH.dI,
        children: (0, a.jsx)(eQ, { review: n, addingToServer: l }),
    });
}
var e2 = l(315629),
    e7 = l(516521),
    e5 = l(99235);
function e8(e) {
    let { handleRef: n, children: l } = e,
        t = i.useRef(null);
    i.useImperativeHandle(n, () => ({ scrollToTop: () => t.current?.scrollToTop() }), []);
    let r = i.useRef(null),
        c = i.useRef(null),
        [d, o] = i.useState(!1);
    return (
        i.useEffect(() => {
            let e = t.current?.getScrollerNode(),
                n = r.current;
            if (null == e || null == n) return;
            let l = new IntersectionObserver(
                (e) => {
                    let [n] = e;
                    return o(n?.isIntersecting === !1);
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
                    className: e5.Bi,
                    children: [
                        (0, a.jsx)("div", {
                            className: e5.Ob,
                            "aria-hidden": !0,
                            children: (0, a.jsx)(e2.h, { ref: c, color: "blue", className: e5.ys }),
                        }),
                        (0, a.jsx)(e7.Ch, {
                            ref: t,
                            className: e5.XG,
                            disableFocusRingScope: !0,
                            children: (0, a.jsxs)("div", {
                                className: e5.Qs,
                                children: [l, (0, a.jsx)("div", { ref: r })],
                            }),
                        }),
                    ],
                }),
                (0, a.jsx)("div", { className: s()(e5.Rv, { [e5.a0]: d }), "aria-hidden": !0 }),
            ],
        })
    );
}
var e9 = l(787032);
function e4(e) {
    let { projectId: n, publishOptions: l, entryPoint: t, savingRef: s, transitionState: c, onClose: d } = e,
        o = (0, T.Ay)(n, l),
        u = (0, r.bG)([E.Ay], () => E.Ay.getProject(n), [n]);
    return (i.useEffect(() => {
        (null == u || null == o) && d();
    }, [u, o, d]),
    null == u || null == o)
        ? null
        : (0, a.jsx)(e6, { project: u, publish: o, entryPoint: t, savingRef: s, transitionState: c, onClose: d });
}
function e6(e) {
    let { project: n, publish: l, entryPoint: t, savingRef: N, transitionState: T, onClose: K } = e,
        J = (0, r.bG)([b.A, C.A], () => (0, S.AS)(n, l.guildId), [n, l.guildId]),
        ee = (function (e, n) {
            var l;
            let { placesViewsAsFirstPublish: a = !1 } =
                    arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
                t = (0, V.A)(e.id),
                s = (0, Y.AJ)(e.id),
                c = ((l = e.id), (0, r.bG)([L.A], () => L.A.getPublishStatus(l)?.previewDevicePermissions ?? X)),
                d = (function (e) {
                    let n = (0, H.A)(e, { loadShareLinks: !1 }),
                        [l, a] = i.useState(null),
                        { access: t, canChange: s, changeMode: r } = n,
                        c = i.useCallback(() => (null != l && l !== t && s ? r(l) : Promise.resolve(!0)), [l, t, s, r]);
                    return { value: l ?? t, setValue: a, canChange: s && !n.changing, save: c };
                })(e.id),
                o = (0, r.bG)([L.A], () => L.A.getPublishStatus(e.id), [e.id]),
                [u, m] = i.useState(e.name),
                [p, h] = i.useState(!1),
                [x, g] = i.useState(!1),
                v = (0, E.PV)(e),
                j = u.trim(),
                f = v ? (0, Q.p)(j) : null,
                b = "guild" === e.install_scope,
                C = (0, r.bG)([E.Ay], () => E.Ay.getIntegrationStatus(e.id), [e.id]),
                N = (0, O.Zu)(C),
                y = (0, r.bG)(
                    [M.A, D.A, z.A],
                    () => {
                        let l = b && null != n ? M.A.getGuild(n) : null;
                        return null != l && null != N && z.A.can(Z.xBc.MANAGE_GUILD, l) ? (0, S.sD)(e, l, N) : null;
                    },
                    [b, n, N, e],
                ),
                A = i.useMemo(() => (null == y ? [] : (0, O.PR)(y)), [y]),
                I = (0, U.a1)(e, o, y),
                P = (0, r.bG)([k.A], () => k.A.getPending(e.id), [e.id]),
                w = (0, q.Ay)(e, o, P, { asFirstPublish: a }),
                R = null != w,
                _ = i.useMemo(() => {
                    let n = (0, U.Dy)(e, o, I);
                    return R ? (0, U.Ig)(n) : n;
                }, [e, o, I, R]),
                G = o?.views?.mounts.appChannels,
                T = null == w ? _.filter((e) => e.creates).length : (0, $.F7)(w.draft, G ?? []),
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
                nameError: f,
                includes: _,
                placement: w,
                appChannelsPrivate: en && null == w ? { isPrivate: x, setPrivate: g, shared: T > 1 } : null,
                placedChannelsPrivate:
                    en && null != w && w.createdAppChannels.length > 0
                        ? { channels: w.createdAppChannels, setPrivate: w.setAppChannelPrivate }
                        : null,
                canNameAppChannels: ee,
                appChannelsPrivateDenied: K && !en,
                devicePermissions: c,
                botPermissions: A,
                remix: d,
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
                    if (p || (null != f && !a)) return !1;
                    let i = null == f;
                    h(!0);
                    try {
                        if (
                            (v &&
                                ((i && j !== e.name) || t.changed) &&
                                (await (0, B.CW)(e.id, { ...t.changes, ...(i ? { name: j } : {}) })),
                            !(await d.save()))
                        )
                            throw Error("Saving who can make a copy failed");
                        return (l && null != y && (await (0, B.rj)(e.id, y)), !0);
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
    let [ec, ed] = i.useState(null);
    async function eo(e) {
        if (N.current) return null;
        (ed(null), (N.current = !0));
        try {
            return await ee.save({ publishing: e, skipInvalidName: !e });
        } catch (n) {
            return (
                e ? ed((0, G.E)(n)) : (0, p.P0)({ text: A.intl.string(y.default.Fi7boI), variant: "critical" }), !1
            );
        } finally {
            N.current = !1;
        }
    }
    async function eu(e) {
        (await eo(!1)) != null && (K(), e(n.id));
    }
    function em(e) {
        (el(e), ei(null), et.current?.scrollToTop());
    }
    i.useEffect(() => {
        ed(null);
    }, [ee.name, ee.identity?.iconURL, ee.identity?.description, ee.identity?.coverURL, ee.remix?.value]);
    let ep = ec ?? l.failure,
        eh =
            null != ep
                ? (0, a.jsx)(c.B, {
                      fullWidth: !1,
                      padding: { top: 8, right: 24, bottom: 0, left: 24 },
                      children: (0, a.jsx)(d.E, {
                          variant: "body-sm/normal",
                          color: "text-feedback-critical",
                          role: "alert",
                          children: ep,
                      }),
                  })
                : null,
        ex = l.disabled || null != ee.nameError || ee.placement?.blocked === !0;
    return (0, a.jsx)(o.d, {
        transitionState: T,
        onClose: K,
        dismissable: !ee.saving,
        size: "md",
        "aria-label": eJ(en, ee.personal),
        children: (0, a.jsxs)("div", {
            className: e9.gY,
            children: [
                (0, a.jsx)("div", {
                    className: e9.AS,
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
                (0, a.jsx)(e8, {
                    handleRef: et,
                    children: (0, a.jsxs)("div", {
                        className: e9.S8,
                        children: [
                            (0, a.jsx)(e0, { step: en, personal: ee.personal }),
                            (0, a.jsx)("div", {
                                className: e9.hP,
                                children: (0, a.jsxs)(v.t, {
                                    activeSlide: en,
                                    width: "100%",
                                    centered: !1,
                                    shouldUseMediaQueriesForSizing: !0,
                                    slideWrapperClassName: e9.M6,
                                    onSlideReady: ei,
                                    children: [
                                        (0, a.jsx)(v.q, {
                                            id: "profile",
                                            children: (0, a.jsx)(e1, {
                                                review: ee,
                                                project: n,
                                                revealCard: es,
                                                onConjureIcon: () => eu(P),
                                                onConjureCover: () => eu(I),
                                            }),
                                        }),
                                        (0, a.jsx)(v.q, { id: "settings", children: (0, a.jsx)(e3, { review: ee }) }),
                                    ],
                                }),
                            }),
                        ],
                    }),
                }),
                eh,
                (0, a.jsx)(u.H, {
                    leading: (0, a.jsxs)("div", {
                        className: s()(e9.wu, { [e9.JY]: "settings" === en }),
                        children: [
                            (0, a.jsx)("div", {
                                className: e9.G4,
                                children: (0, a.jsx)(j.$, {
                                    variant: "secondary",
                                    text: A.intl.string(A.t["ETE/oC"]),
                                    disabled: ee.saving,
                                    onClick: K,
                                }),
                            }),
                            "settings" === en
                                ? (0, a.jsx)(f.Q, {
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
                                              if ((await eo(!0)) !== !0) return;
                                              let { placement: r } = ee;
                                              (null != r &&
                                                  null != k.A.getPending(n.id) &&
                                                  ((e = n.id),
                                                  (a = r.draft),
                                                  (s =
                                                      null != (i = L.A.getPublishStatus(e)) &&
                                                      (0, R.lE)(i.publishState) &&
                                                      null != i.views &&
                                                      !(0, _.T)(i.views, a)),
                                                  w.h.dispatch({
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
