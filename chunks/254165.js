n.d(l, { default: () => e4 });
var a = n(477900),
    i = n(582128),
    t = n(503698),
    s = n.n(t),
    r = n(855986),
    c = n(331322),
    d = n(834730),
    o = n(234103),
    u = n(696208),
    m = n(231723),
    p = n(858899),
    h = n(866665),
    g = n(408278),
    x = n(972213),
    v = n(430690),
    f = n(43990),
    j = n(123292),
    b = n(587895),
    C = n(851767),
    y = n(596556),
    N = n(215380),
    A = n(146587);
function I(e) {
    return (0, y.dv)(e, A.intl.string(N.default["hOg/Uu"]));
}
var P = n(260498),
    E = n(426035),
    k = n(959508),
    S = n(912561),
    w = n(868193),
    L = n(984782),
    R = n(738604),
    _ = n(495273),
    G = n(317525),
    U = n(71393),
    T = n(576705),
    F = n(287809),
    D = n(638882),
    M = n(598750),
    z = n(961553),
    W = n(60498),
    Y = n(233470),
    B = n(277085),
    V = n(29790),
    Q = n(782909),
    $ = n(722701),
    q = n(814662);
let O = [];
var X = n(641655),
    H = n(652215),
    Z = n(575675),
    K = n(140735),
    J = n(534514),
    ee = n(844222),
    el = n(717421),
    en = n(765178),
    ea = n(34011),
    ei = n(631030),
    et = n(261493),
    es = n(995377),
    er = n(605106),
    ec = n(407431);
n(951178);
var ed = n(104299),
    eo = n(289873),
    eu = n(939249),
    em = n(750943),
    ep = n(307301),
    eh = n(954040),
    eg = n(165862),
    ex = n(477782),
    ev = n(95635),
    ef = n(152367),
    ej = n(191023),
    eb = n(241326),
    eC = n(946274),
    ey = n(535466),
    eN = n(502914);
function eA(e) {
    let {
            navId: l,
            label: t,
            onUpload: s,
            onConjure: r,
            onScreenshot: c,
            onRemove: d,
            targetClassName: o,
            align: u = "left",
            children: m,
        } = e,
        [h, g] = i.useState(!1),
        x = i.useRef(null),
        v = i.useRef(null),
        f = i.useCallback(() => g(!1), []);
    return (0, a.jsxs)(a.Fragment, {
        children: [
            (0, a.jsx)(eh.Y, {
                targetElementRef: x,
                shouldShow: h,
                onRequestClose: f,
                position: "bottom",
                align: u,
                animation: eh.Y.Animation.NONE,
                renderPopout: (e) => {
                    let { closePopout: n } = e;
                    return (0, a.jsxs)(eg.W, {
                        navId: l,
                        "aria-label": t,
                        onClose: n,
                        onSelect: n,
                        children: [
                            (0, a.jsx)(ex.Dr, {
                                id: `${l}-upload`,
                                label: A.intl.string(A.t["MsUY/S"]),
                                iconLeft: ev.UploadIcon,
                                leadingAccessory: { type: "icon", icon: ev.UploadIcon },
                                action: () => {
                                    (f(), v.current?.activateUploadDialogue());
                                },
                            }),
                            null != r
                                ? (0, a.jsx)(ex.Dr, {
                                      id: `${l}-conjure`,
                                      label: A.intl.string(N.default.vrKnie),
                                      iconLeft: ef.MagicWandIcon,
                                      leadingAccessory: { type: "icon", icon: ef.MagicWandIcon },
                                      action: () => {
                                          (f(), r());
                                      },
                                  })
                                : null,
                            null != c
                                ? (0, a.jsx)(ex.Dr, {
                                      id: `${l}-screenshot`,
                                      label: A.intl.string(N.default.oNaz83),
                                      iconLeft: ej.ImageIcon,
                                      leadingAccessory: { type: "icon", icon: ej.ImageIcon },
                                      action: () => {
                                          (f(), c());
                                      },
                                  })
                                : null,
                            null != d
                                ? (0, a.jsx)(ex.Dr, {
                                      id: `${l}-remove`,
                                      label: A.intl.string(N.default.GY3j4h),
                                      iconLeft: eb.TrashIcon,
                                      leadingAccessory: { type: "icon", icon: eb.TrashIcon },
                                      color: "danger",
                                      action: () => {
                                          (f(), d());
                                      },
                                  })
                                : null,
                        ],
                    });
                },
                children: () => (0, a.jsx)("div", { ref: x, className: o, children: m(() => g((e) => !e)) }),
            }),
            (0, a.jsx)(eC.Ay, {
                ref: v,
                className: eN.Fg,
                multiple: !1,
                filters: [{ name: A.intl.string(A.t["Sp2NF+"]), extensions: ey.En }],
                maxFileSizeBytes: ey.Q0,
                onChange: (e, l) => {
                    ey.tr.has(l.type)
                        ? s(e)
                        : (async function () {
                              let { openUploadError: e } = await Promise.resolve().then(n.bind(n, 16407));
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
    let { projectId: l, coverURL: n, className: t, loading: c = !1, onUpload: o, onScreenshot: u, onRemove: m } = e,
        h = (0, r.bG)([P.Ay], () => {
            let e = P.Ay.getProject(l);
            return null != e && (0, P.jf)(e);
        }),
        [g, x] = i.useState(!1),
        v = g || c,
        f = i.useCallback(async () => {
            x(!0);
            try {
                let e = await (0, D.A)(l, { refresh: !0 });
                null != e ? u(e) : (0, p.P0)({ text: A.intl.string(N.default.KW9Lbz), variant: "critical" });
            } catch {
                (0, p.P0)({ text: A.intl.string(N.default["/SoEe4"]), variant: "critical" });
            } finally {
                x(!1);
            }
        }, [l, u]),
        j = A.intl.string(null != n ? N.default.hWGi2y : N.default.HX14dX),
        b = v
            ? (0, a.jsx)("span", {
                  className: eN.FG,
                  children: (0, a.jsx)(eo.y, { type: eo.t.SPINNING_CIRCLE_SIMPLE }),
              })
            : null;
    return (0, a.jsx)(eA, {
        navId: "conjure-app-cover",
        label: j,
        onUpload: o,
        onScreenshot: h ? f : void 0,
        onRemove: null != n ? m : void 0,
        targetClassName: eN.zt,
        align: "right",
        children: (e) =>
            null != n
                ? (0, a.jsxs)(eu.D, {
                      className: s()(t, eN.cV),
                      "aria-label": j,
                      "aria-haspopup": "menu",
                      "aria-busy": v,
                      onClick: v ? void 0 : e,
                      children: [
                          (0, a.jsx)("img", { className: eN.N4, src: n, alt: "" }),
                          (0, a.jsx)("span", {
                              className: eN.E7,
                              "aria-hidden": !0,
                              children: (0, a.jsx)(em.ImagePlusIcon, { size: "md", color: "currentColor" }),
                          }),
                          b,
                      ],
                  })
                : (0, a.jsx)(eu.D, {
                      className: s()(t, eN.cV, eN.bl),
                      "aria-haspopup": "menu",
                      "aria-busy": v,
                      onClick: v ? void 0 : e,
                      children: v
                          ? b
                          : (0, a.jsxs)("span", {
                                className: eN.HF,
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
                                        children: j,
                                    }),
                                ],
                            }),
                  }),
    });
}
function eP(e) {
    let { iconURL: l, onUpload: n, onConjure: i, fill: t = !1 } = e;
    return (0, a.jsx)("div", {
        className: s()(eN.My, { [eN.GS]: t }),
        children: (0, a.jsx)(eA, {
            navId: "conjure-app-icon",
            label: A.intl.string(A.t["6yrpFR"]),
            onUpload: n,
            onConjure: i,
            targetClassName: eN.aC,
            children: (e) => (0, a.jsx)(eE, { iconURL: l, onClick: e }),
        }),
    });
}
function eE(e) {
    let { iconURL: l, onClick: n } = e;
    return null != l
        ? (0, a.jsxs)(eu.D, {
              className: eN.gb,
              "aria-label": A.intl.string(A.t["6yrpFR"]),
              "aria-haspopup": "menu",
              onClick: n,
              children: [
                  (0, a.jsx)("img", { className: eN.Dp, src: l, alt: "" }),
                  (0, a.jsx)("span", {
                      className: eN.E7,
                      "aria-hidden": !0,
                      children: (0, a.jsx)(em.ImagePlusIcon, { size: "xs", color: "currentColor" }),
                  }),
              ],
          })
        : (0, a.jsx)(eu.D, {
              className: s()(eN.gb, eN.YX),
              "aria-label": A.intl.string(A.t["MsUY/S"]),
              "aria-haspopup": "menu",
              onClick: n,
              children: (0, a.jsx)(em.ImagePlusIcon, { size: "md", color: "currentColor" }),
          });
}
var ek = n(31300),
    eS = n(983851),
    ew = n(901117),
    eL = n(231483),
    eR = n(143129),
    e_ = n(150934),
    eG = n(323384),
    eU = n(559106),
    eT = n(805251),
    eF = n(47031),
    eD = n(885574),
    eM = n(981161);
function ez(e) {
    let { label: l, info: n, children: i } = e;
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
                        children: l,
                    }),
                    null != n
                        ? (0, a.jsx)(h.m, {
                              text: n,
                              asContainer: !0,
                              ariaHidden: !0,
                              children: (0, a.jsx)(eU.vN, {
                                  children: (0, a.jsx)("span", {
                                      className: eM.pq,
                                      role: "img",
                                      "aria-label": n,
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
    let { remix: l, disabled: n } = e,
        { value: i, setValue: t, canChange: s } = l;
    if (null == i) return null;
    let r = A.intl.string(N.default.ZwhEmP);
    return (0, a.jsx)(ez, {
        label: r,
        info: A.intl.string(N.default.llZUpk),
        children: (0, a.jsx)(eR.d, {
            label: r,
            hideLabel: !0,
            checked: "public" === i,
            disabled: !s || n,
            onChange: (e) => t(e ? "public" : "collaborators"),
        }),
    });
}
var eY = n(78921),
    eB = n(229171);
let eV = { screen_capture: ek.ScreenIcon, connect_user_to_voice: eS.VoiceNormalIcon };
function eQ(e) {
    let { review: l, addingToServer: n } = e,
        { appChannelsPrivate: i, placedChannelsPrivate: t, placement: s } = l,
        r = s?.rows ?? [],
        c = r.filter((e) => e.missing),
        o = null == s ? l.includes.filter((e) => e.creates).length : 0,
        u = i?.shared ?? (l.appChannelsPrivateDenied && o > 1);
    function m(e) {
        return e.creates
            ? null != t
                ? {
                      checked:
                          t.channels.find((l) => {
                              let { key: n } = l;
                              return n === e.key;
                          })?.isPrivate ?? !1,
                      onChange: (l) => t.setPrivate(e.key, l),
                      disabled: l.saving,
                  }
                : l.appChannelsPrivateDenied
                  ? { checked: !1, disabled: !0 }
                  : null
            : null;
    }
    return (0, a.jsxs)(a.Fragment, {
        children: [
            r.length > 0 || l.includes.length > 0
                ? (0, a.jsxs)("section", {
                      className: eB.uW,
                      children: [
                          (0, a.jsx)(d.E, {
                              variant: "body-sm/medium",
                              color: "text-subtle",
                              children: A.intl.string(l.personal ? N.default.BqNMms : N.default.URZXGf),
                          }),
                          (0, a.jsxs)("ul", {
                              className: eB.Ge,
                              children: [
                                  r.map((e) =>
                                      (0, a.jsx)(
                                          eO,
                                          {
                                              row: e,
                                              addingToServer: n,
                                              editablePlacement: n && l.canNameAppChannels ? s : null,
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
                                              disabled: l.saving,
                                          },
                                          `view:${e.view}`,
                                      ),
                                  ),
                                  l.includes.map((e) => {
                                      let t =
                                          !e.creates || null != s || u
                                              ? null
                                              : null != i
                                                ? { checked: i.isPrivate, onChange: i.setPrivate, disabled: l.saving }
                                                : l.appChannelsPrivateDenied
                                                  ? { checked: !1, disabled: !0 }
                                                  : null;
                                      return (0, a.jsx)(
                                          eX,
                                          {
                                              icon:
                                                  "app_channel" === e.icon && e.creates && i?.isPrivate
                                                      ? ew.AppsLockIcon
                                                      : eY.P[e.icon],
                                              label: e.label,
                                              appChannelLabel: n && "app_channel" === e.icon ? "tooltip" : void 0,
                                              isNew: !n && e.isNew,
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
                                    children: A.intl.formatToPlainString(N.default.Z36A4Q, {
                                        views: c.map((e) => e.name).join(", "),
                                    }),
                                })
                              : null,
                      ],
                  })
                : null,
            l.botPermissions.length > 0
                ? (0, a.jsxs)("section", {
                      className: eB.uW,
                      children: [
                          (0, a.jsx)(d.E, {
                              variant: "body-sm/medium",
                              color: "text-subtle",
                              children: A.intl.string(N.default.pPFwQW),
                          }),
                          (0, a.jsx)("ul", {
                              className: eB.Ge,
                              children: l.botPermissions.map((e) =>
                                  (0, a.jsx)(eX, { icon: eL.ShieldIcon, label: e }, e),
                              ),
                          }),
                      ],
                  })
                : null,
            l.devicePermissions.length > 0
                ? (0, a.jsxs)("section", {
                      className: eB.uW,
                      children: [
                          (0, a.jsx)(d.E, {
                              variant: "body-sm/medium",
                              color: "text-subtle",
                              children: A.intl.string(N.default.LnqeFd),
                          }),
                          (0, a.jsx)("ul", {
                              className: eB.Ge,
                              children: l.devicePermissions.map((e) =>
                                  (0, a.jsx)(eX, { icon: eV[e], label: A.intl.string(L.sP[e]) }, e),
                              ),
                          }),
                      ],
                  })
                : null,
            (0, a.jsxs)("div", {
                className: eB.W0,
                children: [
                    null == s && u
                        ? (0, a.jsx)(e$, {
                              label: A.intl.string(N.default.Ibrgwj),
                              checked: i?.isPrivate === !0,
                              onChange: i?.setPrivate,
                              disabled: l.saving || null == i,
                          })
                        : null,
                    (0, a.jsx)(eW, { remix: l.remix, disabled: l.saving }),
                ],
            }),
        ],
    });
}
function e$(e) {
    let { label: l, info: n, checked: i, onChange: t, disabled: s } = e;
    return (0, a.jsx)(ez, {
        label: l,
        info: n,
        children: (0, a.jsx)(eR.d, { label: l, hideLabel: !0, checked: i, disabled: s, onChange: t }),
    });
}
function eq(e) {
    let { checked: l, onChange: n, disabled: i } = e;
    return (0, a.jsx)("div", {
        className: eB.mr,
        children: (0, a.jsx)(e_.S, {
            label: A.intl.string(N.default.RSyIc9),
            labelType: "secondary",
            checked: l,
            onChange: n,
            disabled: i,
        }),
    });
}
function eO(e) {
    let { row: l, addingToServer: n, editablePlacement: i, privateChoice: t, onAddAppChannel: s, disabled: r } = e;
    return l.missing
        ? (0, a.jsx)(eX, {
              icon: eG.AppsIcon,
              label: A.intl.formatToPlainString(N.default.qRfT8T, { view: l.name }),
              invalid: !0,
              detail: l.channels.map((e) => `#${e}`).join(", "),
          })
        : 0 === l.appChannels.length
          ? (0, a.jsx)(eX, {
                icon: eG.AppsIcon,
                label: l.name,
                status: null != s ? void 0 : l.status,
                trailing:
                    null != s
                        ? (0, a.jsx)(f.$, {
                              variant: "secondary",
                              size: "sm",
                              text: A.intl.string(N.default["3g7BVY"]),
                              "aria-label": `${A.intl.string(N.default["3g7BVY"])}: ${l.name}`,
                              disabled: r,
                              onClick: s,
                          })
                        : null,
            })
          : (0, a.jsx)(a.Fragment, {
                children: l.appChannels.map((e) => {
                    let l = t(e),
                        s = i?.draft.appChannels.find((l) => {
                            let { key: n } = l;
                            return n === e.key;
                        });
                    return null != i && null != s && null == s.existing && e.creates
                        ? (0, a.jsxs)(
                              "li",
                              {
                                  className: eB.nM,
                                  children: [
                                      (0, a.jsx)(eF.A, {
                                          value: s.name,
                                          onChange: (l) => i.renameAppChannel(e.key, l, { rememberName: !0 }),
                                          error: i.channelError(e.key),
                                          isPrivate: l?.checked,
                                          disabled: r,
                                      }),
                                      null != l
                                          ? (0, a.jsx)("div", { className: eB.mA, children: (0, a.jsx)(eq, { ...l }) })
                                          : null,
                                  ],
                              },
                              e.key,
                          )
                        : (0, a.jsx)(
                              eX,
                              {
                                  icon: l?.checked ? ew.AppsLockIcon : eG.AppsIcon,
                                  label: e.name,
                                  appChannelLabel: n ? "tooltip" : "inline",
                                  isNew: !n && e.creates,
                                  trailing: null != l ? (0, a.jsx)(eq, { ...l }) : null,
                              },
                              e.key,
                          );
                }),
            });
}
function eX(e) {
    let {
            icon: l,
            label: n,
            isNew: i = !1,
            invalid: t = !1,
            appChannelLabel: s,
            detail: r,
            status: c,
            trailing: o,
        } = e,
        u = null != s ? A.intl.string(N.default.xI4N6Q) : null,
        m = (0, a.jsxs)(a.Fragment, {
            children: [
                (0, a.jsx)(l, { size: "refresh_sm", color: "currentColor", className: eB.aL, "aria-hidden": !0 }),
                (0, a.jsx)("div", {
                    className: eB.xZ,
                    children: (0, a.jsx)(d.E, {
                        variant: "body-md/medium",
                        color: t ? "text-feedback-critical" : "text-default",
                        lineClamp: 1,
                        children: n,
                    }),
                }),
            ],
        });
    return (0, a.jsxs)("li", {
        className: eB.nM,
        children: [
            "tooltip" === s && n !== u
                ? (0, a.jsx)(eU.vN, {
                      within: !0,
                      children: (0, a.jsx)("div", {
                          className: eB.xZ,
                          children: (0, a.jsx)(h.m, {
                              text: u,
                              children: (0, a.jsx)("div", {
                                  className: eB.HA,
                                  role: "img",
                                  "aria-label": n,
                                  tabIndex: 0,
                                  children: m,
                              }),
                          }),
                      }),
                  })
                : m,
            "inline" === s
                ? (0, a.jsx)("div", {
                      className: eB.Ji,
                      children: (0, a.jsx)(d.E, { variant: "body-xs/normal", color: "text-subtle", children: u }),
                  })
                : null,
            null != r && "" !== r
                ? (0, a.jsx)("div", {
                      className: eB.qn,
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
                      className: eB.mA,
                      children: [
                          i ? (0, a.jsx)(eT.E, { type: "new", variant: "primary" }) : null,
                          "cant_add" === c
                              ? (0, a.jsx)(d.E, {
                                    variant: "body-xs/medium",
                                    color: "text-feedback-warning",
                                    children: A.intl.string(N.default.TK2mQq),
                                })
                              : "unplaced" === c
                                ? (0, a.jsx)(d.E, {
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
var eH = n(701750);
let eZ = ["profile", "settings"];
function eK(e) {
    return 1 - (1 - e) ** 3;
}
function eJ(e, l) {
    return "settings" === e ? A.intl.string(N.default.Ob7znG) : A.intl.string(l ? N.default.Jozt2g : N.default.bf78Om);
}
function e0(e) {
    let { step: l, personal: n } = e,
        t = i.useRef(null),
        s = eZ.indexOf(l);
    return (
        i.useLayoutEffect(() => {
            t.current?.focus();
        }, []),
        i.useEffect(() => {
            "settings" === l && t.current?.focus();
        }, [l]),
        (0, a.jsxs)("div", {
            className: eH.wx,
            children: [
                (0, a.jsx)("div", {
                    className: eH.Ci,
                    "aria-hidden": !0,
                    children: eZ.map((e, l) => (0, a.jsx)("span", { className: l === s ? eH.eY : eH.PM }, e)),
                }),
                (0, a.jsxs)("div", {
                    ref: t,
                    className: eH.Lv,
                    tabIndex: -1,
                    children: [
                        (0, a.jsx)(K.A, {
                            children: A.intl.formatToPlainString(N.default.rkQv0y, { step: s + 1, count: eZ.length }),
                        }),
                        (0, a.jsx)("div", {
                            className: eH.YC,
                            children: eZ.map((e) =>
                                (0, a.jsxs)(
                                    "div",
                                    {
                                        className: e === l ? eH.DD : eH.pu,
                                        children: [
                                            (0, a.jsx)(J.D, {
                                                variant: "heading-lg/medium",
                                                color: "text-strong",
                                                children: eJ(e, n),
                                            }),
                                            (0, a.jsx)(d.E, {
                                                variant: "body-sm/normal",
                                                color: "text-subtle",
                                                children:
                                                    "profile" === e
                                                        ? A.intl.string(N.default.YvPWQN)
                                                        : A.intl.string(n ? N.default.VML2cf : N.default.g5df3h),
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
    let { review: l, project: n, revealCard: t, onConjureIcon: s } = e,
        { identity: r } = l,
        { reducedMotion: c } = i.useContext(ee.C),
        o = t || c.enabled,
        [u, m] = i.useState(o),
        { spin: p } = (0, el.z)(
            {
                spin: +!!o,
                delay: 150,
                config: { duration: 800, easing: eK },
                onRest: (e) => {
                    1 === e.value.spin && m(!0);
                },
            },
            "respect-motion-settings",
        ),
        { fade: h } = (0, el.z)({ fade: +!!o, delay: 150, config: { duration: 300 } }, "respect-motion-settings"),
        { owner: g, originalOwner: x = null } = (0, ei.A)(n, !0),
        { setScreenshotCover: v } = r,
        f = i.useCallback(
            (e) => {
                (v(e), en.O.announce(A.intl.string(N.default.eQFG7M), "polite"));
            },
            [v],
        ),
        j = A.intl.string(N.default.knevPu),
        b = A.intl.string(N.default.ynaGa1),
        C = l.editable
            ? (0, a.jsx)(eP, { fill: !0, iconURL: r.iconURL, onUpload: r.setIcon, onConjure: s })
            : null != r.iconURL
              ? (0, a.jsx)("img", { alt: "", src: r.iconURL, className: eH.Kk })
              : (0, a.jsx)(ed.A, {
                    applicationId: n.preview_application_id ?? n.application_id,
                    name: l.name,
                    glyphSize: 20,
                    className: eH.oL,
                }),
        y = l.editable
            ? (0, a.jsx)("div", {
                  className: eH.uE,
                  children: (0, a.jsx)(ea.w, {
                      label: j,
                      hideLabel: !0,
                      value: l.name,
                      onChange: l.setName,
                      placeholder: A.intl.string(N.default["BC/eIO"]),
                      error: l.nameError ?? void 0,
                      maxLength: 128,
                      disabled: l.saving,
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
            : (0, a.jsx)(d.E, { variant: "body-md/medium", color: "text-strong", lineClamp: 1, children: l.name }),
        I = l.editable
            ? (0, a.jsx)("div", {
                  className: eH.uE,
                  children: (0, a.jsx)(ea.w, {
                      label: b,
                      hideLabel: !0,
                      multiline: !0,
                      value: r.description,
                      onChange: r.setDescription,
                      placeholder: A.intl.string(N.default["I+3UTL"]),
                      maxLength: 400,
                      disabled: l.saving,
                      paddingBlock: "md",
                      paddingInline: "sm",
                      textVariant: "body-xs/normal",
                      preview: (e, l) => {
                          let { focused: n } = l;
                          return "" !== e
                              ? (0, a.jsx)(d.E, {
                                    tag: "span",
                                    variant: "body-xs/normal",
                                    color: "text-subtle",
                                    lineClamp: n ? void 0 : 3,
                                    children: e,
                                })
                              : null;
                      },
                  }),
              })
            : "" !== r.description
              ? (0, a.jsx)(d.E, {
                    className: eH.h_,
                    variant: "body-xs/normal",
                    color: "text-subtle",
                    lineClamp: 3,
                    children: r.description,
                })
              : null;
    return (0, a.jsxs)("div", {
        className: eH.Du,
        children: [
            l.managedCopy ? (0, a.jsx)(ec.A, { projectId: l.projectId }) : null,
            (0, a.jsx)("div", {
                className: eH.cW,
                children: (0, a.jsx)(Z.animated.div, {
                    className: eH.zW,
                    inert: !u,
                    style: {
                        opacity: h,
                        transform: p.to((e) => `rotateY(${(e - 1) * 360}deg) scale(${0.9 + 0.1 * e})`),
                    },
                    children: (0, a.jsx)(et.A, {
                        projectId: n.id,
                        coverURL: r.coverURL,
                        renderCover: l.editable
                            ? (e) =>
                                  (0, a.jsx)(eI, {
                                      projectId: n.id,
                                      coverURL: r.coverURL,
                                      className: e,
                                      loading: l.autoCoverLoading,
                                      onUpload: r.setCover,
                                      onScreenshot: f,
                                      onRemove: r.clearCover,
                                  })
                            : void 0,
                        previewTags: !0,
                        icon: C,
                        name: y,
                        description:
                            null != I || null != x
                                ? (0, a.jsxs)(a.Fragment, {
                                      children: [
                                          I,
                                          null != x
                                              ? (0, a.jsx)(es.hx, { originalCreator: x, guildId: n.guild_id ?? null })
                                              : null,
                                      ],
                                  })
                                : null,
                        footer:
                            null != g
                                ? (0, a.jsx)(es.Ay, {
                                      creator: g,
                                      guildId: n.guild_id ?? null,
                                      surface: (0, er.X)(n, n.guild_id ?? null),
                                  })
                                : null,
                    }),
                }),
            }),
            r.coverFromScreenshot
                ? (0, a.jsx)(d.E, {
                      className: eH.UX,
                      variant: "body-sm/normal",
                      color: "text-subtle",
                      children: A.intl.string(N.default.eQFG7M),
                  })
                : null,
        ],
    });
}
function e2(e) {
    let { review: l } = e,
        n = !l.personal && ("first_publish" === l.reason || !0 === l.placesViewsAsFirstPublish);
    return (0, a.jsx)("div", {
        className: l.personal ? eH.Du : eH.dI,
        children: (0, a.jsx)(eQ, { review: l, addingToServer: n }),
    });
}
var e3 = n(315629),
    e5 = n(516521),
    e7 = n(99235);
function e8(e) {
    let { handleRef: l, children: n } = e,
        t = i.useRef(null);
    i.useImperativeHandle(l, () => ({ scrollToTop: () => t.current?.scrollToTop() }), []);
    let r = i.useRef(null),
        c = i.useRef(null),
        [d, o] = i.useState(!1);
    return (
        i.useEffect(() => {
            let e = t.current?.getScrollerNode(),
                l = r.current;
            if (null == e || null == l) return;
            let n = new IntersectionObserver(
                (e) => {
                    let [l] = e;
                    return o(l?.isIntersecting === !1);
                },
                { root: e },
            );
            return (n.observe(l), () => n.disconnect());
        }, []),
        i.useEffect(() => {
            let e = t.current?.getScrollerNode(),
                l = c.current;
            if (null == e || null == l) return;
            let n = () => {
                l.style.transform = `translateY(${-e.scrollTop}px)`;
            };
            return (e.addEventListener("scroll", n, { passive: !0 }), () => e.removeEventListener("scroll", n));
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
                        (0, a.jsx)(e5.Ch, {
                            ref: t,
                            className: e7.XG,
                            disableFocusRingScope: !0,
                            children: (0, a.jsxs)("div", {
                                className: e7.Qs,
                                children: [n, (0, a.jsx)("div", { ref: r })],
                            }),
                        }),
                    ],
                }),
                (0, a.jsx)("div", { className: s()(e7.Rv, { [e7.a0]: d }), "aria-hidden": !0 }),
            ],
        })
    );
}
var e9 = n(787032);
function e4(e) {
    let { projectId: l, publishOptions: n, entryPoint: t, savingRef: s, transitionState: c, onClose: d } = e,
        o = (0, R.Ay)(l, n),
        u = (0, r.bG)([P.Ay], () => P.Ay.getProject(l), [l]);
    return (i.useEffect(() => {
        (null == u || null == o) && d();
    }, [u, o, d]),
    null == u || null == o)
        ? null
        : (0, a.jsx)(e6, { project: u, publish: o, entryPoint: t, savingRef: s, transitionState: c, onClose: d });
}
function e6(e) {
    let { project: l, publish: n, entryPoint: t, savingRef: y, transitionState: R, onClose: Z } = e,
        K = (0, r.bG)([b.A, C.A], () => (0, E.AS)(l, n.guildId), [l, n.guildId]),
        J = (function (e, l) {
            var n;
            let { placesViewsAsFirstPublish: a = !1 } =
                    arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
                t = (0, z.A)(e.id),
                s = (0, W.AJ)(e.id),
                c = ((n = e.id), (0, r.bG)([$.A], () => $.A.getPublishStatus(n)?.previewDevicePermissions ?? O)),
                d = (function (e) {
                    let l = (0, X.A)(e, { loadShareLinks: !1 }),
                        [n, a] = i.useState(null),
                        { access: t, canChange: s, changeMode: r } = l,
                        c = i.useCallback(() => (null != n && n !== t && s ? r(n) : Promise.resolve(!0)), [n, t, s, r]);
                    return { value: n ?? t, setValue: a, canChange: s && !l.changing, save: c };
                })(e.id),
                o = (0, r.bG)([$.A], () => $.A.getPublishStatus(e.id), [e.id]),
                [u, m] = i.useState(e.name),
                [p, h] = i.useState(!1),
                [g, x] = i.useState(!1),
                [v, f] = i.useState(!1),
                [j, b] = i.useState(!1),
                C = (0, P.PV)(e),
                y = u.trim(),
                N = C ? (0, B.p)(y) : null,
                A = "guild" === e.install_scope,
                I = (0, r.bG)([P.Ay], () => P.Ay.getIntegrationStatus(e.id), [e.id]),
                S = i.useRef(null),
                w = i.useRef(t.coverTouched);
            w.current = t.coverTouched;
            let { setScreenshotCover: R } = t,
                Z = I?.preview_cover_image != null || (I?.preview_cover_image === void 0 && I?.cover_image != null),
                K = t.loaded || null != I,
                J = C && !s && K && o?.coverCleared !== !0 && null == t.coverURL && !Z && !t.coverTouched;
            i.useEffect(() => {
                if (!J || S.current === e.id) return;
                S.current = e.id;
                let l = { cancelled: !1 };
                return (
                    x(!0),
                    f(!1),
                    !(async function () {
                        try {
                            let n = await (0, D.A)(e.id, { skipClientCapture: !0 });
                            if (l.cancelled) return;
                            null == n ? f(!0) : w.current || R(n);
                        } catch {
                        } finally {
                            l.cancelled || x(!1);
                        }
                    })(),
                    () => {
                        ((l.cancelled = !0), x(!1));
                    }
                );
            }, [e.id, R, J]);
            let ee = (0, q.Zu)(I),
                el = (0, r.bG)(
                    [U.A, G.A, T.A],
                    () => {
                        let n = A && null != l ? U.A.getGuild(l) : null;
                        return null != n && null != ee && T.A.can(H.xBc.MANAGE_GUILD, n) ? (0, E.sD)(e, n, ee) : null;
                    },
                    [A, l, ee, e],
                ),
                en = i.useMemo(() => (null == el ? [] : (0, q.PR)(el)), [el]),
                ea = (0, L.a1)(e, o, el),
                ei = (0, r.bG)([k.A], () => k.A.getPending(e.id), [e.id]),
                et = (0, Q.Ay)(e, o, ei, { asFirstPublish: a }),
                es = null != et,
                er = i.useMemo(() => {
                    let l = (0, L.Dy)(e, o, ea);
                    return es ? (0, L.Ig)(l) : l;
                }, [e, o, ea, es]),
                ec = o?.views?.mounts.appChannels,
                ed = null == et ? er.filter((e) => e.creates).length : (0, V.F7)(et.draft, ec ?? []),
                eo = ed > 0 && "guild" === e.install_scope && e.guild_id === l,
                eu = C && eo ? l : null,
                { canNameAppChannels: em, canCreatePrivate: ep } = (0, r.cf)(
                    [U.A, T.A],
                    () => {
                        let e = null == eu ? null : U.A.getGuild(eu),
                            l = null != e && T.A.can(H.xBc.MANAGE_CHANNELS, e);
                        return {
                            canNameAppChannels: l,
                            canCreatePrivate:
                                l &&
                                (0, _.n0)(H.rbe.GUILD_APP, T.A.can(H.xBc.VIEW_CHANNEL, e), T.A.can(H.xBc.CONNECT, e)),
                        };
                    },
                    [eu],
                ),
                eh = (0, r.bG)([U.A], () => (null == l ? null : U.A.getGuild(l)), [l]),
                eg = (0, r.bG)([F.default], () => F.default.getCurrentUser());
            return {
                projectId: e.id,
                reason: ea,
                placesViewsAsFirstPublish: a,
                personal: "user" === e.install_scope,
                editable: C,
                managedCopy: s,
                identity: t,
                autoCoverLoading: g,
                name: u,
                setName: m,
                nameError: N,
                includes: er,
                placement: et,
                appChannelsPrivate: ep && null == et ? { isPrivate: j, setPrivate: b, shared: ed > 1 } : null,
                placedChannelsPrivate:
                    ep && null != et && et.createdAppChannels.length > 0
                        ? { channels: et.createdAppChannels, setPrivate: et.setAppChannelPrivate }
                        : null,
                canNameAppChannels: em,
                appChannelsPrivateDenied: eo && !ep,
                devicePermissions: c,
                botPermissions: en,
                remix: d,
                destination:
                    "user" === e.install_scope
                        ? null != eg
                            ? { type: "account", user: eg }
                            : null
                        : null != eh
                          ? { type: "server", guild: eh }
                          : null,
                saving: p,
                save: async function (l) {
                    let { publishing: n, skipInvalidName: a = !1 } = l;
                    if (p || (null != N && !a)) return !1;
                    let i = null == N;
                    h(!0);
                    try {
                        C &&
                            ((i && y !== e.name) || t.changed) &&
                            (await (0, Y.CW)(e.id, { ...t.changes, ...(i ? { name: y } : {}) }));
                        let l = n && !s && t.loaded && !g && v && null == t.coverURL && o?.coverCleared !== !0;
                        if (C && (t.coverClearedByUser || l) && null !== t.changes.cover_image)
                            try {
                                await (0, M.A)(e.id, !0);
                            } catch {}
                        if (!(await d.save())) throw Error("Saving who can make a copy failed");
                        return (n && null != el && (await (0, Y.rj)(e.id, el)), !0);
                    } finally {
                        h(!1);
                    }
                },
            };
        })(l, n.guildId, { placesViewsAsFirstPublish: (0, L.Qg)(l.install_scope, n.status, K) }),
        [ee, el] = i.useState("profile"),
        [en, ea] = i.useState("profile"),
        ei = i.useRef(null),
        [et, es] = i.useState(!1);
    i.useEffect(() => {
        R === m.ip.ENTERED && es(!0);
    }, [R]);
    let [er, ec] = i.useState(null);
    async function ed(e) {
        if (y.current) return null;
        (ec(null), (y.current = !0));
        try {
            return await J.save({ publishing: e, skipInvalidName: !e });
        } catch (l) {
            return (
                e ? ec((0, w.E)(l)) : (0, p.P0)({ text: A.intl.string(N.default.Fi7boI), variant: "critical" }), !1
            );
        } finally {
            y.current = !1;
        }
    }
    function eo(e) {
        (el(e), ea(null), ei.current?.scrollToTop());
    }
    i.useEffect(() => {
        ec(null);
    }, [J.name, J.identity?.iconURL, J.identity?.description, J.identity?.coverURL, J.remix?.value]);
    let eu = er ?? n.failure,
        em =
            null != eu
                ? (0, a.jsx)(c.B, {
                      fullWidth: !1,
                      padding: { top: 8, right: 24, bottom: 0, left: 24 },
                      children: (0, a.jsx)(d.E, {
                          variant: "body-sm/normal",
                          color: "text-feedback-critical",
                          role: "alert",
                          children: eu,
                      }),
                  })
                : null,
        ep = n.disabled || null != J.nameError || J.placement?.blocked === !0;
    return (0, a.jsx)(o.d, {
        transitionState: R,
        onClose: Z,
        dismissable: !J.saving,
        size: "md",
        "aria-label": eJ(ee, J.personal),
        children: (0, a.jsxs)("div", {
            className: e9.gY,
            children: [
                (0, a.jsx)("div", {
                    className: e9.AS,
                    children: (0, a.jsx)(h.m, {
                        text: A.intl.string(A.t.cpT0Cq),
                        children: (0, a.jsx)(g.K, {
                            icon: x.XLargeIcon,
                            variant: "icon-only",
                            size: "sm",
                            "aria-label": A.intl.string(A.t.cpT0Cq),
                            disabled: J.saving,
                            onClick: Z,
                        }),
                    }),
                }),
                (0, a.jsx)(e8, {
                    handleRef: ei,
                    children: (0, a.jsxs)("div", {
                        className: e9.S8,
                        children: [
                            (0, a.jsx)(e0, { step: ee, personal: J.personal }),
                            (0, a.jsx)("div", {
                                className: e9.hP,
                                children: (0, a.jsxs)(v.t, {
                                    activeSlide: ee,
                                    width: "100%",
                                    centered: !1,
                                    shouldUseMediaQueriesForSizing: !0,
                                    slideWrapperClassName: e9.M6,
                                    onSlideReady: ea,
                                    children: [
                                        (0, a.jsx)(v.q, {
                                            id: "profile",
                                            children: (0, a.jsx)(e1, {
                                                review: J,
                                                project: l,
                                                revealCard: et,
                                                onConjureIcon: () =>
                                                    (async function (e) {
                                                        (await ed(!1)) != null && (Z(), e(l.id));
                                                    })(I),
                                            }),
                                        }),
                                        (0, a.jsx)(v.q, { id: "settings", children: (0, a.jsx)(e2, { review: J }) }),
                                    ],
                                }),
                            }),
                        ],
                    }),
                }),
                em,
                (0, a.jsx)(u.H, {
                    leading: (0, a.jsxs)("div", {
                        className: s()(e9.wu, { [e9.JY]: "settings" === ee }),
                        children: [
                            (0, a.jsx)("div", {
                                className: e9.G4,
                                children: (0, a.jsx)(f.$, {
                                    variant: "secondary",
                                    text: A.intl.string(A.t["ETE/oC"]),
                                    disabled: J.saving,
                                    onClick: Z,
                                }),
                            }),
                            "settings" === ee
                                ? (0, a.jsx)(j.Q, {
                                      variant: "secondary",
                                      text: A.intl.string(A.t["13/7kX"]),
                                      disabled: J.saving,
                                      onClick: () => eo("profile"),
                                  })
                                : null,
                        ],
                    }),
                    actions: [
                        "profile" === ee
                            ? {
                                  variant: "primary",
                                  text: A.intl.string(A.t.PDTjLN),
                                  disabled: null != J.nameError || J.saving,
                                  autoFocus: !1,
                                  onClick: () => eo("settings"),
                              }
                            : {
                                  variant: "primary",
                                  text: n.label,
                                  loading: J.saving,
                                  disabled: ep,
                                  autoFocus: !1,
                                  onClick: async function (e) {
                                      e.detail > 1 ||
                                          "settings" !== en ||
                                          (await (async function () {
                                              if ((await ed(!0)) !== !0) return;
                                              let { placement: e } = J;
                                              (null != e && null != k.A.getPending(l.id) && (0, S.O)(l.id, e.draft),
                                                  n.run(
                                                      t,
                                                      (function (e) {
                                                          let { appChannelsPrivate: l, placement: n } = e,
                                                              a = n?.wire ?? null,
                                                              i = a?.app_channels.some((e) => e.private) ?? !1;
                                                          return {
                                                              appChannelsPrivate: l?.isPrivate || i,
                                                              ...(null != a ? { viewMounts: a } : {}),
                                                          };
                                                      })(J),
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
