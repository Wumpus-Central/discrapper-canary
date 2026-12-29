l.d(n, { default: () => e4 });
var i = l(477900),
    a = l(582128),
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
    y = l(596556),
    N = l(215380),
    A = l(146587);
function I(e) {
    return (0, y.dv)(e, A.intl.string(N.default.tMXUiV));
}
function P(e) {
    return (0, y.dv)(e, A.intl.string(N.default["hOg/Uu"]));
}
var E = l(260498),
    S = l(426035),
    k = l(959508),
    w = l(73153),
    L = l(722701),
    _ = l(811587),
    R = l(505807),
    G = l(868193),
    U = l(984782),
    F = l(738604),
    T = l(495273),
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
    K = l(575675),
    J = l(140735),
    ee = l(534514),
    en = l(844222),
    el = l(717421),
    ei = l(765178),
    ea = l(34011),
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
    ex = l(954040),
    eg = l(165862),
    ev = l(477782),
    ej = l(95635),
    ef = l(152367),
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
            targetClassName: d,
            align: o = "left",
            children: u,
        } = e,
        [m, h] = a.useState(!1),
        x = a.useRef(null),
        g = a.useRef(null),
        v = a.useCallback(() => h(!1), []);
    return (0, i.jsxs)(i.Fragment, {
        children: [
            (0, i.jsx)(ex.Y, {
                targetElementRef: x,
                shouldShow: m,
                onRequestClose: v,
                position: "bottom",
                align: o,
                animation: ex.Y.Animation.NONE,
                renderPopout: (e) => {
                    let { closePopout: l } = e;
                    return (0, i.jsxs)(eg.W, {
                        navId: n,
                        "aria-label": t,
                        onClose: l,
                        onSelect: l,
                        children: [
                            (0, i.jsx)(ev.Dr, {
                                id: `${n}-upload`,
                                label: A.intl.string(A.t["MsUY/S"]),
                                iconLeft: ej.UploadIcon,
                                leadingAccessory: { type: "icon", icon: ej.UploadIcon },
                                action: () => {
                                    (v(), g.current?.activateUploadDialogue());
                                },
                            }),
                            (0, i.jsx)(ev.Dr, {
                                id: `${n}-conjure`,
                                label: A.intl.string(N.default.vrKnie),
                                iconLeft: ef.MagicWandIcon,
                                leadingAccessory: { type: "icon", icon: ef.MagicWandIcon },
                                action: () => {
                                    (v(), r());
                                },
                            }),
                            null != c
                                ? (0, i.jsx)(ev.Dr, {
                                      id: `${n}-screenshot`,
                                      label: A.intl.string(N.default.oNaz83),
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
                children: () => (0, i.jsx)("div", { ref: x, className: d, children: u(() => h((e) => !e)) }),
            }),
            (0, i.jsx)(eC.Ay, {
                ref: g,
                className: eN.Fg,
                multiple: !1,
                filters: [{ name: A.intl.string(A.t["Sp2NF+"]), extensions: ey.En }],
                maxFileSizeBytes: ey.Q0,
                onChange: (e, n) => {
                    ey.tr.has(n.type)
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
function eI(e) {
    let { projectId: n, coverURL: l, className: t, onUpload: c, onConjure: o, onScreenshot: u } = e,
        m = (0, r.bG)([E.Ay], () => {
            let e = E.Ay.getProject(n);
            return null != e && (0, E.jf)(e) && E.Ay.getIntegrationStatus(n)?.has_activity === !0;
        }),
        [h, x] = a.useState(!1),
        g = a.useCallback(async () => {
            x(!0);
            try {
                let e = await (0, eh.A)(n);
                null != e ? u(e) : (0, p.P0)({ text: A.intl.string(N.default.KW9Lbz), variant: "critical" });
            } catch {
                (0, p.P0)({ text: A.intl.string(N.default["/SoEe4"]), variant: "critical" });
            } finally {
                x(!1);
            }
        }, [n, u]),
        v = A.intl.string(null != l ? N.default.hWGi2y : N.default.HX14dX),
        j = h
            ? (0, i.jsx)("span", {
                  className: eN.FG,
                  children: (0, i.jsx)(eo.y, { type: eo.t.SPINNING_CIRCLE_SIMPLE }),
              })
            : null;
    return (0, i.jsx)(eA, {
        navId: "conjure-app-cover",
        label: v,
        onUpload: c,
        onConjure: o,
        onScreenshot: m ? g : void 0,
        targetClassName: eN.zt,
        align: "right",
        children: (e) =>
            null != l
                ? (0, i.jsxs)(eu.D, {
                      className: s()(t, eN.cV),
                      "aria-label": v,
                      "aria-haspopup": "menu",
                      "aria-busy": h,
                      onClick: h ? void 0 : e,
                      children: [
                          (0, i.jsx)("img", { className: eN.N4, src: l, alt: "" }),
                          (0, i.jsx)("span", {
                              className: eN.E7,
                              "aria-hidden": !0,
                              children: (0, i.jsx)(em.ImagePlusIcon, { size: "md", color: "currentColor" }),
                          }),
                          j,
                      ],
                  })
                : (0, i.jsx)(eu.D, {
                      className: s()(t, eN.cV, eN.bl),
                      "aria-haspopup": "menu",
                      "aria-busy": h,
                      onClick: h ? void 0 : e,
                      children: h
                          ? j
                          : (0, i.jsxs)("span", {
                                className: eN.HF,
                                children: [
                                    (0, i.jsx)(ep.PlusSmallIcon, {
                                        size: "sm",
                                        color: "currentColor",
                                        "aria-hidden": !0,
                                    }),
                                    (0, i.jsx)(d.E, {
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
    let { iconURL: n, onUpload: l, onConjure: a, fill: t = !1 } = e;
    return (0, i.jsx)("div", {
        className: s()(eN.My, { [eN.GS]: t }),
        children: (0, i.jsx)(eA, {
            navId: "conjure-app-icon",
            label: A.intl.string(A.t["6yrpFR"]),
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
        ? (0, i.jsxs)(eu.D, {
              className: eN.gb,
              "aria-label": A.intl.string(A.t["6yrpFR"]),
              "aria-haspopup": "menu",
              onClick: l,
              children: [
                  (0, i.jsx)("img", { className: eN.Dp, src: n, alt: "" }),
                  (0, i.jsx)("span", {
                      className: eN.E7,
                      "aria-hidden": !0,
                      children: (0, i.jsx)(em.ImagePlusIcon, { size: "xs", color: "currentColor" }),
                  }),
              ],
          })
        : (0, i.jsx)(eu.D, {
              className: s()(eN.gb, eN.YX),
              "aria-label": A.intl.string(A.t["MsUY/S"]),
              "aria-haspopup": "menu",
              onClick: l,
              children: (0, i.jsx)(em.ImagePlusIcon, { size: "md", color: "currentColor" }),
          });
}
var eS = l(31300),
    ek = l(983851),
    ew = l(901117),
    eL = l(231483),
    e_ = l(143129),
    eR = l(150934),
    eG = l(323384),
    eU = l(559106),
    eF = l(805251),
    eT = l(47031),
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
                    (0, i.jsx)(d.E, {
                        variant: "body-sm/medium",
                        color: "text-subtle",
                        "aria-hidden": !0,
                        children: n,
                    }),
                    null != l
                        ? (0, i.jsx)(h.m, {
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
function eW(e) {
    let { remix: n, disabled: l } = e,
        { value: a, setValue: t, canChange: s } = n;
    if (null == a) return null;
    let r = A.intl.string(N.default.ZwhEmP);
    return (0, i.jsx)(ez, {
        label: r,
        info: A.intl.string(N.default.llZUpk),
        children: (0, i.jsx)(e_.d, {
            label: r,
            hideLabel: !0,
            checked: "public" === a,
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
        { appChannelsPrivate: a, placedChannelsPrivate: t, placement: s } = n,
        r = s?.rows ?? [],
        c = r.filter((e) => e.missing),
        o = null == s ? n.includes.filter((e) => e.creates).length : 0,
        u = a?.shared ?? (n.appChannelsPrivateDenied && o > 1);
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
    return (0, i.jsxs)(i.Fragment, {
        children: [
            r.length > 0 || n.includes.length > 0
                ? (0, i.jsxs)("section", {
                      className: eY.uW,
                      children: [
                          (0, i.jsx)(d.E, {
                              variant: "body-sm/medium",
                              color: "text-subtle",
                              children: A.intl.string(n.personal ? N.default.BqNMms : N.default.URZXGf),
                          }),
                          (0, i.jsxs)("ul", {
                              className: eY.Ge,
                              children: [
                                  r.map((e) =>
                                      (0, i.jsx)(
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
                                                      ? ew.AppsLockIcon
                                                      : eV.P[e.icon],
                                              label: e.label,
                                              appChannelLabel: l && "app_channel" === e.icon ? "tooltip" : void 0,
                                              isNew: !l && e.isNew,
                                              trailing: null != t ? (0, i.jsx)(eq, { ...t }) : null,
                                          },
                                          e.key,
                                      );
                                  }),
                              ],
                          }),
                          s?.appChannelsLimitCaption != null
                              ? (0, i.jsx)(d.E, {
                                    variant: "body-xs/normal",
                                    color: "text-feedback-warning",
                                    children: s.appChannelsLimitCaption,
                                })
                              : null,
                          c.length > 0
                              ? (0, i.jsx)(d.E, {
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
                ? (0, i.jsxs)("section", {
                      className: eY.uW,
                      children: [
                          (0, i.jsx)(d.E, {
                              variant: "body-sm/medium",
                              color: "text-subtle",
                              children: A.intl.string(N.default.pPFwQW),
                          }),
                          (0, i.jsx)("ul", {
                              className: eY.Ge,
                              children: n.botPermissions.map((e) =>
                                  (0, i.jsx)(eX, { icon: eL.ShieldIcon, label: e }, e),
                              ),
                          }),
                      ],
                  })
                : null,
            n.devicePermissions.length > 0
                ? (0, i.jsxs)("section", {
                      className: eY.uW,
                      children: [
                          (0, i.jsx)(d.E, {
                              variant: "body-sm/medium",
                              color: "text-subtle",
                              children: A.intl.string(N.default.LnqeFd),
                          }),
                          (0, i.jsx)("ul", {
                              className: eY.Ge,
                              children: n.devicePermissions.map((e) =>
                                  (0, i.jsx)(eX, { icon: eB[e], label: A.intl.string(U.sP[e]) }, e),
                              ),
                          }),
                      ],
                  })
                : null,
            (0, i.jsxs)("div", {
                className: eY.W0,
                children: [
                    null == s && u
                        ? (0, i.jsx)(e$, {
                              label: A.intl.string(N.default.Ibrgwj),
                              checked: a?.isPrivate === !0,
                              onChange: a?.setPrivate,
                              disabled: n.saving || null == a,
                          })
                        : null,
                    (0, i.jsx)(eW, { remix: n.remix, disabled: n.saving }),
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
        children: (0, i.jsx)(e_.d, { label: n, hideLabel: !0, checked: a, disabled: s, onChange: t }),
    });
}
function eq(e) {
    let { checked: n, onChange: l, disabled: a } = e;
    return (0, i.jsx)("div", {
        className: eY.mr,
        children: (0, i.jsx)(eR.S, {
            label: A.intl.string(N.default.RSyIc9),
            labelType: "secondary",
            checked: n,
            onChange: l,
            disabled: a,
        }),
    });
}
function eO(e) {
    let { row: n, addingToServer: l, editablePlacement: a, privateChoice: t, onAddAppChannel: s, disabled: r } = e;
    return n.missing
        ? (0, i.jsx)(eX, {
              icon: eG.AppsIcon,
              label: A.intl.formatToPlainString(N.default.qRfT8T, { view: n.name }),
              invalid: !0,
              detail: n.channels.map((e) => `#${e}`).join(", "),
          })
        : 0 === n.appChannels.length
          ? (0, i.jsx)(eX, {
                icon: eG.AppsIcon,
                label: n.name,
                status: null != s ? void 0 : n.status,
                trailing:
                    null != s
                        ? (0, i.jsx)(j.$, {
                              variant: "secondary",
                              size: "sm",
                              text: A.intl.string(N.default["3g7BVY"]),
                              "aria-label": `${A.intl.string(N.default["3g7BVY"])}: ${n.name}`,
                              disabled: r,
                              onClick: s,
                          })
                        : null,
            })
          : (0, i.jsx)(i.Fragment, {
                children: n.appChannels.map((e) => {
                    let n = t(e),
                        s = a?.draft.appChannels.find((n) => {
                            let { key: l } = n;
                            return l === e.key;
                        });
                    return null != a && null != s && null == s.existing && e.creates
                        ? (0, i.jsxs)(
                              "li",
                              {
                                  className: eY.nM,
                                  children: [
                                      (0, i.jsx)(eT.A, {
                                          value: s.name,
                                          onChange: (n) => a.renameAppChannel(e.key, n, { rememberName: !0 }),
                                          error: a.channelError(e.key),
                                          isPrivate: n?.checked,
                                          disabled: r,
                                      }),
                                      null != n
                                          ? (0, i.jsx)("div", { className: eY.mA, children: (0, i.jsx)(eq, { ...n }) })
                                          : null,
                                  ],
                              },
                              e.key,
                          )
                        : (0, i.jsx)(
                              eX,
                              {
                                  icon: n?.checked ? ew.AppsLockIcon : eG.AppsIcon,
                                  label: e.name,
                                  appChannelLabel: l ? "tooltip" : "inline",
                                  isNew: !l && e.creates,
                                  trailing: null != n ? (0, i.jsx)(eq, { ...n }) : null,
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
            trailing: o,
        } = e,
        u = null != s ? A.intl.string(N.default.xI4N6Q) : null,
        m = (0, i.jsxs)(i.Fragment, {
            children: [
                (0, i.jsx)(n, { size: "refresh_sm", color: "currentColor", className: eY.aL, "aria-hidden": !0 }),
                (0, i.jsx)("div", {
                    className: eY.xZ,
                    children: (0, i.jsx)(d.E, {
                        variant: "body-md/medium",
                        color: t ? "text-feedback-critical" : "text-default",
                        lineClamp: 1,
                        children: l,
                    }),
                }),
            ],
        });
    return (0, i.jsxs)("li", {
        className: eY.nM,
        children: [
            "tooltip" === s && l !== u
                ? (0, i.jsx)(eU.vN, {
                      within: !0,
                      children: (0, i.jsx)("div", {
                          className: eY.xZ,
                          children: (0, i.jsx)(h.m, {
                              text: u,
                              children: (0, i.jsx)("div", {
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
                ? (0, i.jsx)("div", {
                      className: eY.Ji,
                      children: (0, i.jsx)(d.E, { variant: "body-xs/normal", color: "text-subtle", children: u }),
                  })
                : null,
            null != r && "" !== r
                ? (0, i.jsx)("div", {
                      className: eY.qn,
                      children: (0, i.jsx)(d.E, {
                          variant: "body-sm/normal",
                          color: "text-subtle",
                          lineClamp: 1,
                          children: r,
                      }),
                  })
                : null,
            a || null != c || null != o
                ? (0, i.jsxs)("div", {
                      className: eY.mA,
                      children: [
                          a ? (0, i.jsx)(eF.E, { type: "new", variant: "primary" }) : null,
                          "cant_add" === c
                              ? (0, i.jsx)(d.E, {
                                    variant: "body-xs/medium",
                                    color: "text-feedback-warning",
                                    children: A.intl.string(N.default.TK2mQq),
                                })
                              : "unplaced" === c
                                ? (0, i.jsx)(d.E, {
                                      variant: "body-xs/medium",
                                      color: "text-muted",
                                      children: A.intl.string(N.default.IvElKv),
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
    return "settings" === e ? A.intl.string(N.default.Ob7znG) : A.intl.string(n ? N.default.Jozt2g : N.default.bf78Om);
}
function e0(e) {
    let { step: n, personal: l } = e,
        t = a.useRef(null),
        s = eZ.indexOf(n);
    return (
        a.useLayoutEffect(() => {
            t.current?.focus();
        }, []),
        a.useEffect(() => {
            "settings" === n && t.current?.focus();
        }, [n]),
        (0, i.jsxs)("div", {
            className: eH.wx,
            children: [
                (0, i.jsx)("div", {
                    className: eH.Ci,
                    "aria-hidden": !0,
                    children: eZ.map((e, n) => (0, i.jsx)("span", { className: n === s ? eH.eY : eH.PM }, e)),
                }),
                (0, i.jsxs)("div", {
                    ref: t,
                    className: eH.Lv,
                    tabIndex: -1,
                    children: [
                        (0, i.jsx)(J.A, {
                            children: A.intl.formatToPlainString(N.default.rkQv0y, { step: s + 1, count: eZ.length }),
                        }),
                        (0, i.jsx)("div", {
                            className: eH.YC,
                            children: eZ.map((e) =>
                                (0, i.jsxs)(
                                    "div",
                                    {
                                        className: e === n ? eH.DD : eH.pu,
                                        children: [
                                            (0, i.jsx)(ee.D, {
                                                variant: "heading-lg/medium",
                                                color: "text-strong",
                                                children: eJ(e, l),
                                            }),
                                            (0, i.jsx)(d.E, {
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
function e1(e) {
    let { review: n, project: l, revealCard: t, onConjureIcon: s, onConjureCover: r } = e,
        { identity: c } = n,
        { reducedMotion: o } = a.useContext(en.C),
        u = t || o.enabled,
        [m, p] = a.useState(u),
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
        { owner: g, originalOwner: v = null } = (0, et.A)(l, !0),
        { setScreenshotCover: j } = c,
        f = a.useCallback(
            (e) => {
                (j(e), ei.O.announce(A.intl.string(N.default.eQFG7M), "polite"));
            },
            [j],
        ),
        b = A.intl.string(N.default.knevPu),
        C = A.intl.string(N.default.ynaGa1),
        y = n.editable
            ? (0, i.jsx)(eP, { fill: !0, iconURL: c.iconURL, onUpload: c.setIcon, onConjure: s })
            : null != c.iconURL
              ? (0, i.jsx)("img", { alt: "", src: c.iconURL, className: eH.Kk })
              : (0, i.jsx)(ed.A, {
                    applicationId: l.preview_application_id ?? l.application_id,
                    name: n.name,
                    glyphSize: 20,
                    className: eH.oL,
                }),
        I = n.editable
            ? (0, i.jsx)("div", {
                  className: eH.uE,
                  children: (0, i.jsx)(ea.w, {
                      label: b,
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
                              ? (0, i.jsx)(d.E, {
                                    tag: "span",
                                    variant: "body-md/medium",
                                    color: "text-strong",
                                    children: e,
                                })
                              : null,
                  }),
              })
            : (0, i.jsx)(d.E, { variant: "body-md/medium", color: "text-strong", lineClamp: 1, children: n.name }),
        P = n.editable
            ? (0, i.jsx)("div", {
                  className: eH.uE,
                  children: (0, i.jsx)(ea.w, {
                      label: C,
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
                              ? (0, i.jsx)(d.E, {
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
              ? (0, i.jsx)(d.E, {
                    className: eH.h_,
                    variant: "body-xs/normal",
                    color: "text-subtle",
                    lineClamp: 3,
                    children: c.description,
                })
              : null;
    return (0, i.jsxs)("div", {
        className: eH.Du,
        children: [
            n.managedCopy ? (0, i.jsx)(ec.A, { projectId: n.projectId }) : null,
            (0, i.jsx)("div", {
                className: eH.cW,
                children: (0, i.jsx)(K.animated.div, {
                    className: eH.zW,
                    inert: !m,
                    style: {
                        opacity: x,
                        transform: h.to((e) => `rotateY(${(e - 1) * 360}deg) scale(${0.9 + 0.1 * e})`),
                    },
                    children: (0, i.jsx)(er.A, {
                        projectId: l.id,
                        coverURL: c.coverURL,
                        renderCover: n.editable
                            ? (e) =>
                                  (0, i.jsx)(eI, {
                                      projectId: l.id,
                                      coverURL: c.coverURL,
                                      className: e,
                                      onUpload: c.setCover,
                                      onConjure: r,
                                      onScreenshot: f,
                                  })
                            : void 0,
                        previewTags: !0,
                        icon: y,
                        name: I,
                        description:
                            null != P || null != v
                                ? (0, i.jsxs)(i.Fragment, {
                                      children: [
                                          P,
                                          null != v
                                              ? (0, i.jsx)(es.h, { originalCreator: v, guildId: l.guild_id ?? null })
                                              : null,
                                      ],
                                  })
                                : null,
                        footer:
                            null != g
                                ? (0, i.jsx)(es.A, { creator: g, isCopy: null != v, guildId: l.guild_id ?? null })
                                : null,
                    }),
                }),
            }),
            c.coverFromScreenshot
                ? (0, i.jsx)(d.E, {
                      className: eH.UX,
                      variant: "body-sm/normal",
                      color: "text-subtle",
                      children: A.intl.string(N.default.eQFG7M),
                  })
                : null,
        ],
    });
}
function e3(e) {
    let { review: n } = e,
        l = !n.personal && ("first_publish" === n.reason || !0 === n.placesViewsAsFirstPublish);
    return (0, i.jsx)("div", {
        className: n.personal ? eH.Du : eH.dI,
        children: (0, i.jsx)(eQ, { review: n, addingToServer: l }),
    });
}
var e2 = l(315629),
    e5 = l(516521),
    e7 = l(99235);
function e8(e) {
    let { handleRef: n, children: l } = e,
        t = a.useRef(null);
    a.useImperativeHandle(n, () => ({ scrollToTop: () => t.current?.scrollToTop() }), []);
    let r = a.useRef(null),
        c = a.useRef(null),
        [d, o] = a.useState(!1);
    return (
        a.useEffect(() => {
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
                            children: (0, i.jsx)(e2.h, { ref: c, color: "blue", className: e7.ys }),
                        }),
                        (0, i.jsx)(e5.Ch, {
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
                (0, i.jsx)("div", { className: s()(e7.Rv, { [e7.a0]: d }), "aria-hidden": !0 }),
            ],
        })
    );
}
var e9 = l(787032);
function e4(e) {
    let { projectId: n, publishOptions: l, entryPoint: t, savingRef: s, transitionState: c, onClose: d } = e,
        o = (0, F.Ay)(n, l),
        u = (0, r.bG)([E.Ay], () => E.Ay.getProject(n), [n]);
    return (a.useEffect(() => {
        (null == u || null == o) && d();
    }, [u, o, d]),
    null == u || null == o)
        ? null
        : (0, i.jsx)(e6, { project: u, publish: o, entryPoint: t, savingRef: s, transitionState: c, onClose: d });
}
function e6(e) {
    let { project: n, publish: l, entryPoint: t, savingRef: y, transitionState: F, onClose: K } = e,
        J = (0, r.bG)([b.A, C.A], () => (0, S.AS)(n, l.guildId), [n, l.guildId]),
        ee = (function (e, n) {
            var l;
            let { placesViewsAsFirstPublish: i = !1 } =
                    arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
                t = (0, V.A)(e.id),
                s = (0, Y.AJ)(e.id),
                c = ((l = e.id), (0, r.bG)([L.A], () => L.A.getPublishStatus(l)?.previewDevicePermissions ?? X)),
                d = (function (e) {
                    let n = (0, H.A)(e, { loadShareLinks: !1 }),
                        [l, i] = a.useState(null),
                        { access: t, canChange: s, changeMode: r } = n,
                        c = a.useCallback(() => (null != l && l !== t && s ? r(l) : Promise.resolve(!0)), [l, t, s, r]);
                    return { value: l ?? t, setValue: i, canChange: s && !n.changing, save: c };
                })(e.id),
                o = (0, r.bG)([L.A], () => L.A.getPublishStatus(e.id), [e.id]),
                [u, m] = a.useState(e.name),
                [p, h] = a.useState(!1),
                [x, g] = a.useState(!1),
                v = (0, E.PV)(e),
                j = u.trim(),
                f = v ? (0, Q.p)(j) : null,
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
                A = a.useMemo(() => (null == N ? [] : (0, O.PR)(N)), [N]),
                I = (0, U.a1)(e, o, N),
                P = (0, r.bG)([k.A], () => k.A.getPending(e.id), [e.id]),
                w = (0, q.Ay)(e, o, P, { asFirstPublish: i }),
                _ = null != w,
                R = a.useMemo(() => {
                    let n = (0, U.Dy)(e, o, I);
                    return _ ? (0, U.Ig)(n) : n;
                }, [e, o, I, _]),
                G = o?.views?.mounts.appChannels,
                F = null == w ? R.filter((e) => e.creates).length : (0, $.F7)(w.draft, G ?? []),
                K = F > 0 && "guild" === e.install_scope && e.guild_id === n,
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
                                (0, T.n0)(Z.rbe.GUILD_APP, z.A.can(Z.xBc.VIEW_CHANNEL, e), z.A.can(Z.xBc.CONNECT, e)),
                        };
                    },
                    [J],
                ),
                el = (0, r.bG)([M.A], () => (null == n ? null : M.A.getGuild(n)), [n]),
                ei = (0, r.bG)([W.default], () => W.default.getCurrentUser());
            return {
                projectId: e.id,
                reason: I,
                placesViewsAsFirstPublish: i,
                personal: "user" === e.install_scope,
                editable: v,
                managedCopy: s,
                identity: t,
                name: u,
                setName: m,
                nameError: f,
                includes: R,
                placement: w,
                appChannelsPrivate: en && null == w ? { isPrivate: x, setPrivate: g, shared: F > 1 } : null,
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
                        ? null != ei
                            ? { type: "account", user: ei }
                            : null
                        : null != el
                          ? { type: "server", guild: el }
                          : null,
                saving: p,
                save: async function (n) {
                    let { publishing: l, skipInvalidName: i = !1 } = n;
                    if (p || (null != f && !i)) return !1;
                    let a = null == f;
                    h(!0);
                    try {
                        if (
                            (v &&
                                ((a && j !== e.name) || t.changed) &&
                                (await (0, B.CW)(e.id, { ...t.changes, ...(a ? { name: j } : {}) })),
                            !(await d.save()))
                        )
                            throw Error("Saving who can make a copy failed");
                        return (l && null != N && (await (0, B.rj)(e.id, N)), !0);
                    } finally {
                        h(!1);
                    }
                },
            };
        })(n, l.guildId, { placesViewsAsFirstPublish: (0, U.Qg)(n.install_scope, l.status, J) }),
        [en, el] = a.useState("profile"),
        [ei, ea] = a.useState("profile"),
        et = a.useRef(null),
        [es, er] = a.useState(!1);
    a.useEffect(() => {
        F === m.ip.ENTERED && er(!0);
    }, [F]);
    let [ec, ed] = a.useState(null);
    async function eo(e) {
        if (y.current) return null;
        (ed(null), (y.current = !0));
        try {
            return await ee.save({ publishing: e, skipInvalidName: !e });
        } catch (n) {
            return (
                e ? ed((0, G.E)(n)) : (0, p.P0)({ text: A.intl.string(N.default.Fi7boI), variant: "critical" }), !1
            );
        } finally {
            y.current = !1;
        }
    }
    async function eu(e) {
        (await eo(!1)) != null && (K(), e(n.id));
    }
    function em(e) {
        (el(e), ea(null), et.current?.scrollToTop());
    }
    a.useEffect(() => {
        ed(null);
    }, [ee.name, ee.identity?.iconURL, ee.identity?.description, ee.identity?.coverURL, ee.remix?.value]);
    let ep = ec ?? l.failure,
        eh =
            null != ep
                ? (0, i.jsx)(c.B, {
                      fullWidth: !1,
                      padding: { top: 8, right: 24, bottom: 0, left: 24 },
                      children: (0, i.jsx)(d.E, {
                          variant: "body-sm/normal",
                          color: "text-feedback-critical",
                          role: "alert",
                          children: ep,
                      }),
                  })
                : null,
        ex = l.disabled || null != ee.nameError || ee.placement?.blocked === !0;
    return (0, i.jsx)(o.d, {
        transitionState: F,
        onClose: K,
        dismissable: !ee.saving,
        size: "md",
        "aria-label": eJ(en, ee.personal),
        children: (0, i.jsxs)("div", {
            className: e9.gY,
            children: [
                (0, i.jsx)("div", {
                    className: e9.AS,
                    children: (0, i.jsx)(h.m, {
                        text: A.intl.string(A.t.cpT0Cq),
                        children: (0, i.jsx)(x.K, {
                            icon: g.XLargeIcon,
                            variant: "icon-only",
                            size: "sm",
                            "aria-label": A.intl.string(A.t.cpT0Cq),
                            disabled: ee.saving,
                            onClick: K,
                        }),
                    }),
                }),
                (0, i.jsx)(e8, {
                    handleRef: et,
                    children: (0, i.jsxs)("div", {
                        className: e9.S8,
                        children: [
                            (0, i.jsx)(e0, { step: en, personal: ee.personal }),
                            (0, i.jsx)("div", {
                                className: e9.hP,
                                children: (0, i.jsxs)(v.t, {
                                    activeSlide: en,
                                    width: "100%",
                                    centered: !1,
                                    shouldUseMediaQueriesForSizing: !0,
                                    slideWrapperClassName: e9.M6,
                                    onSlideReady: ea,
                                    children: [
                                        (0, i.jsx)(v.q, {
                                            id: "profile",
                                            children: (0, i.jsx)(e1, {
                                                review: ee,
                                                project: n,
                                                revealCard: es,
                                                onConjureIcon: () => eu(P),
                                                onConjureCover: () => eu(I),
                                            }),
                                        }),
                                        (0, i.jsx)(v.q, { id: "settings", children: (0, i.jsx)(e3, { review: ee }) }),
                                    ],
                                }),
                            }),
                        ],
                    }),
                }),
                eh,
                (0, i.jsx)(u.H, {
                    leading: (0, i.jsxs)("div", {
                        className: s()(e9.wu, { [e9.JY]: "settings" === en }),
                        children: [
                            (0, i.jsx)("div", {
                                className: e9.G4,
                                children: (0, i.jsx)(j.$, {
                                    variant: "secondary",
                                    text: A.intl.string(A.t["ETE/oC"]),
                                    disabled: ee.saving,
                                    onClick: K,
                                }),
                            }),
                            "settings" === en
                                ? (0, i.jsx)(f.Q, {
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
                                          "settings" !== ei ||
                                          (await (async function () {
                                              var e, i;
                                              let a, s;
                                              if ((await eo(!0)) !== !0) return;
                                              let { placement: r } = ee;
                                              (null != r &&
                                                  null != k.A.getPending(n.id) &&
                                                  ((e = n.id),
                                                  (i = r.draft),
                                                  (s =
                                                      null != (a = L.A.getPublishStatus(e)) &&
                                                      (0, _.lE)(a.publishState) &&
                                                      null != a.views &&
                                                      !(0, R.T)(a.views, i)),
                                                  w.h.dispatch({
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
