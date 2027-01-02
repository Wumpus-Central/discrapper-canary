n.d(l, { default: () => le });
var a = n(477900),
    i = n(582128),
    t = n(503698),
    s = n.n(t),
    r = n(855986),
    c = n(331322),
    o = n(834730),
    d = n(234103),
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
    y = n(150994),
    N = n(596556),
    A = n(215380),
    I = n(146587);
function P(e) {
    return (0, N.dv)(e, I.intl.string(A.default["hOg/Uu"]));
}
var E = n(381991),
    k = n(260498),
    S = n(426035),
    w = n(959508),
    L = n(912561),
    R = n(868193),
    _ = n(984782),
    G = n(738604),
    U = n(495273),
    T = n(317525),
    F = n(71393),
    D = n(576705),
    M = n(287809),
    z = n(638882),
    W = n(598750),
    Y = n(961553),
    B = n(60498),
    V = n(233470),
    Q = n(277085),
    $ = n(29790),
    O = n(782909),
    q = n(722701),
    H = n(814662);
let X = [];
var Z = n(641655),
    K = n(652215),
    J = n(575675),
    ee = n(140735),
    el = n(534514),
    en = n(844222),
    ea = n(717421),
    ei = n(765178),
    et = n(34011),
    es = n(631030),
    er = n(261493),
    ec = n(995377),
    eo = n(605106),
    ed = n(407431);
n(951178);
var eu = n(104299),
    em = n(289873),
    ep = n(939249),
    eh = n(750943),
    eg = n(307301),
    ex = n(954040),
    ev = n(165862),
    ef = n(477782),
    ej = n(95635),
    eb = n(152367),
    eC = n(191023),
    ey = n(241326),
    eN = n(946274),
    eA = n(535466),
    eI = n(502914);
function eP(e) {
    let {
            navId: l,
            label: t,
            onUpload: s,
            onConjure: r,
            conjureLabel: c,
            onScreenshot: o,
            onRemove: d,
            targetClassName: u,
            align: m = "left",
            children: h,
        } = e,
        [g, x] = i.useState(!1),
        v = i.useRef(null),
        f = i.useRef(null),
        j = i.useCallback(() => x(!1), []);
    return (0, a.jsxs)(a.Fragment, {
        children: [
            (0, a.jsx)(ex.Y, {
                targetElementRef: v,
                shouldShow: g,
                onRequestClose: j,
                position: "bottom",
                align: m,
                animation: ex.Y.Animation.NONE,
                renderPopout: (e) => {
                    let { closePopout: n } = e;
                    return (0, a.jsxs)(ev.W, {
                        navId: l,
                        "aria-label": t,
                        onClose: n,
                        onSelect: n,
                        children: [
                            (0, a.jsx)(ef.Dr, {
                                id: `${l}-upload`,
                                label: I.intl.string(I.t["MsUY/S"]),
                                iconLeft: ej.UploadIcon,
                                leadingAccessory: { type: "icon", icon: ej.UploadIcon },
                                action: () => {
                                    (j(), f.current?.activateUploadDialogue());
                                },
                            }),
                            null != r
                                ? (0, a.jsx)(ef.Dr, {
                                      id: `${l}-conjure`,
                                      label: c ?? I.intl.string(A.default.vrKnie),
                                      iconLeft: eb.MagicWandIcon,
                                      leadingAccessory: { type: "icon", icon: eb.MagicWandIcon },
                                      action: () => {
                                          (j(), r());
                                      },
                                  })
                                : null,
                            null != o
                                ? (0, a.jsx)(ef.Dr, {
                                      id: `${l}-screenshot`,
                                      label: I.intl.string(A.default.oNaz83),
                                      iconLeft: eC.ImageIcon,
                                      leadingAccessory: { type: "icon", icon: eC.ImageIcon },
                                      action: () => {
                                          (j(), o());
                                      },
                                  })
                                : null,
                            null != d
                                ? (0, a.jsx)(ef.Dr, {
                                      id: `${l}-remove`,
                                      label: I.intl.string(A.default.GY3j4h),
                                      iconLeft: ey.TrashIcon,
                                      leadingAccessory: { type: "icon", icon: ey.TrashIcon },
                                      color: "danger",
                                      action: () => {
                                          (j(), d());
                                      },
                                  })
                                : null,
                        ],
                    });
                },
                children: () => (0, a.jsx)("div", { ref: v, className: u, children: h(() => x((e) => !e)) }),
            }),
            (0, a.jsx)(eN.Ay, {
                ref: f,
                className: eI.Fg,
                multiple: !1,
                filters: [{ name: I.intl.string(I.t["Sp2NF+"]), extensions: eA.En }],
                maxFileSizeBytes: eA.Q0,
                onChange: (e, l) => {
                    eA.tr.has(l.type)
                        ? s(e)
                        : (async function () {
                              let { openUploadError: e } = await Promise.resolve().then(n.bind(n, 16407));
                              e({ title: I.intl.string(I.t["0egKg3"]), help: I.intl.string(A.default.TWrjpi) });
                          })();
                },
                onFileSizeError: () => (0, p.P0)({ text: I.intl.string(A.default.ZTAAMc), variant: "critical" }),
                "aria-hidden": !0,
            }),
        ],
    });
}
function eE(e) {
    let {
            projectId: l,
            coverURL: n,
            className: t,
            loading: c = !1,
            onUpload: d,
            onScreenshot: u,
            onAskConjure: m,
            onRemove: h,
        } = e,
        g = (0, r.bG)([k.Ay], () => {
            let e = k.Ay.getProject(l);
            return null != e && (0, k.jf)(e);
        }),
        [x, v] = i.useState(!1),
        f = x || c,
        j = i.useCallback(async () => {
            v(!0);
            try {
                let e = await (0, z.A)(l, { refresh: !0 });
                null != e ? u(e) : (0, p.P0)({ text: I.intl.string(A.default.KW9Lbz), variant: "critical" });
            } catch {
                (0, p.P0)({ text: I.intl.string(A.default["/SoEe4"]), variant: "critical" });
            } finally {
                v(!1);
            }
        }, [l, u]),
        b = I.intl.string(null != n ? A.default.hWGi2y : A.default.HX14dX),
        C = f
            ? (0, a.jsx)("span", {
                  className: eI.FG,
                  children: (0, a.jsx)(em.y, { type: em.t.SPINNING_CIRCLE_SIMPLE }),
              })
            : null;
    return (0, a.jsx)(eP, {
        navId: "conjure-app-cover",
        label: b,
        onUpload: d,
        onConjure: m,
        conjureLabel: I.intl.string(A.default.OmHPES),
        onScreenshot: g ? j : void 0,
        onRemove: null != n ? h : void 0,
        targetClassName: eI.zt,
        align: "right",
        children: (e) =>
            null != n
                ? (0, a.jsxs)(ep.D, {
                      className: s()(t, eI.cV),
                      "aria-label": b,
                      "aria-haspopup": "menu",
                      "aria-busy": f,
                      onClick: f ? void 0 : e,
                      children: [
                          (0, a.jsx)("img", { className: eI.N4, src: n, alt: "" }),
                          (0, a.jsx)("span", {
                              className: eI.E7,
                              "aria-hidden": !0,
                              children: (0, a.jsx)(eh.ImagePlusIcon, { size: "md", color: "currentColor" }),
                          }),
                          C,
                      ],
                  })
                : (0, a.jsx)(ep.D, {
                      className: s()(t, eI.cV, eI.bl),
                      "aria-haspopup": "menu",
                      "aria-busy": f,
                      onClick: f ? void 0 : e,
                      children: f
                          ? C
                          : (0, a.jsxs)("span", {
                                className: eI.HF,
                                children: [
                                    (0, a.jsx)(eg.PlusSmallIcon, {
                                        size: "sm",
                                        color: "currentColor",
                                        "aria-hidden": !0,
                                    }),
                                    (0, a.jsx)(o.E, {
                                        tag: "span",
                                        variant: "body-md/medium",
                                        color: "none",
                                        children: b,
                                    }),
                                ],
                            }),
                  }),
    });
}
function ek(e) {
    let { iconURL: l, onUpload: n, onConjure: i, fill: t = !1 } = e;
    return (0, a.jsx)("div", {
        className: s()(eI.My, { [eI.GS]: t }),
        children: (0, a.jsx)(eP, {
            navId: "conjure-app-icon",
            label: I.intl.string(I.t["6yrpFR"]),
            onUpload: n,
            onConjure: i,
            targetClassName: eI.aC,
            children: (e) => (0, a.jsx)(eS, { iconURL: l, onClick: e }),
        }),
    });
}
function eS(e) {
    let { iconURL: l, onClick: n } = e;
    return null != l
        ? (0, a.jsxs)(ep.D, {
              className: eI.gb,
              "aria-label": I.intl.string(I.t["6yrpFR"]),
              "aria-haspopup": "menu",
              onClick: n,
              children: [
                  (0, a.jsx)("img", { className: eI.Dp, src: l, alt: "" }),
                  (0, a.jsx)("span", {
                      className: eI.E7,
                      "aria-hidden": !0,
                      children: (0, a.jsx)(eh.ImagePlusIcon, { size: "xs", color: "currentColor" }),
                  }),
              ],
          })
        : (0, a.jsx)(ep.D, {
              className: s()(eI.gb, eI.YX),
              "aria-label": I.intl.string(I.t["MsUY/S"]),
              "aria-haspopup": "menu",
              onClick: n,
              children: (0, a.jsx)(eh.ImagePlusIcon, { size: "md", color: "currentColor" }),
          });
}
var ew = n(31300),
    eL = n(983851),
    eR = n(901117),
    e_ = n(231483),
    eG = n(143129),
    eU = n(150934),
    eT = n(323384),
    eF = n(559106),
    eD = n(805251),
    eM = n(47031),
    ez = n(885574),
    eW = n(981161);
function eY(e) {
    let { label: l, info: n, children: i } = e;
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
                        children: l,
                    }),
                    null != n
                        ? (0, a.jsx)(h.m, {
                              text: n,
                              asContainer: !0,
                              ariaHidden: !0,
                              children: (0, a.jsx)(eF.vN, {
                                  children: (0, a.jsx)("span", {
                                      className: eW.pq,
                                      role: "img",
                                      "aria-label": n,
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
function eB(e) {
    let { remix: l, disabled: n } = e,
        { value: i, setValue: t, canChange: s } = l;
    if (null == i) return null;
    let r = I.intl.string(A.default.ZwhEmP);
    return (0, a.jsx)(eY, {
        label: r,
        info: I.intl.string(A.default.llZUpk),
        children: (0, a.jsx)(eG.d, {
            label: r,
            hideLabel: !0,
            checked: "public" === i,
            disabled: !s || n,
            onChange: (e) => t(e ? "public" : "collaborators"),
        }),
    });
}
var eV = n(78921),
    eQ = n(229171);
let e$ = { screen_capture: ew.ScreenIcon, connect_user_to_voice: eL.VoiceNormalIcon };
function eO(e) {
    let { review: l, addingToServer: n } = e,
        { appChannelsPrivate: i, placedChannelsPrivate: t, placement: s } = l,
        r = s?.rows ?? [],
        c = r.filter((e) => e.missing),
        d = null == s ? l.includes.filter((e) => e.creates).length : 0,
        u = i?.shared ?? (l.appChannelsPrivateDenied && d > 1);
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
                      className: eQ.uW,
                      children: [
                          (0, a.jsx)(o.E, {
                              variant: "body-sm/medium",
                              color: "text-subtle",
                              children: I.intl.string(l.personal ? A.default.BqNMms : A.default.URZXGf),
                          }),
                          (0, a.jsxs)("ul", {
                              className: eQ.Ge,
                              children: [
                                  r.map((e) =>
                                      (0, a.jsx)(
                                          eX,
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
                                          eZ,
                                          {
                                              icon:
                                                  "app_channel" === e.icon && e.creates && i?.isPrivate
                                                      ? eR.AppsLockIcon
                                                      : eV.P[e.icon],
                                              label: e.label,
                                              appChannelLabel: n && "app_channel" === e.icon ? "tooltip" : void 0,
                                              isNew: !n && e.isNew,
                                              trailing: null != t ? (0, a.jsx)(eH, { ...t }) : null,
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
                                    children: I.intl.formatToPlainString(A.default.Z36A4Q, {
                                        views: c.map((e) => e.name).join(", "),
                                    }),
                                })
                              : null,
                      ],
                  })
                : null,
            l.botPermissions.length > 0
                ? (0, a.jsxs)("section", {
                      className: eQ.uW,
                      children: [
                          (0, a.jsx)(o.E, {
                              variant: "body-sm/medium",
                              color: "text-subtle",
                              children: I.intl.string(A.default.pPFwQW),
                          }),
                          (0, a.jsx)("ul", {
                              className: eQ.Ge,
                              children: l.botPermissions.map((e) =>
                                  (0, a.jsx)(eZ, { icon: e_.ShieldIcon, label: e }, e),
                              ),
                          }),
                      ],
                  })
                : null,
            l.devicePermissions.length > 0
                ? (0, a.jsxs)("section", {
                      className: eQ.uW,
                      children: [
                          (0, a.jsx)(o.E, {
                              variant: "body-sm/medium",
                              color: "text-subtle",
                              children: I.intl.string(A.default.LnqeFd),
                          }),
                          (0, a.jsx)("ul", {
                              className: eQ.Ge,
                              children: l.devicePermissions.map((e) =>
                                  (0, a.jsx)(eZ, { icon: e$[e], label: I.intl.string(_.sP[e]) }, e),
                              ),
                          }),
                      ],
                  })
                : null,
            (0, a.jsxs)("div", {
                className: eQ.W0,
                children: [
                    null == s && u
                        ? (0, a.jsx)(eq, {
                              label: I.intl.string(A.default.Ibrgwj),
                              checked: i?.isPrivate === !0,
                              onChange: i?.setPrivate,
                              disabled: l.saving || null == i,
                          })
                        : null,
                    (0, a.jsx)(eB, { remix: l.remix, disabled: l.saving }),
                ],
            }),
        ],
    });
}
function eq(e) {
    let { label: l, info: n, checked: i, onChange: t, disabled: s } = e;
    return (0, a.jsx)(eY, {
        label: l,
        info: n,
        children: (0, a.jsx)(eG.d, { label: l, hideLabel: !0, checked: i, disabled: s, onChange: t }),
    });
}
function eH(e) {
    let { checked: l, onChange: n, disabled: i } = e;
    return (0, a.jsx)("div", {
        className: eQ.mr,
        children: (0, a.jsx)(eU.S, {
            label: I.intl.string(A.default.RSyIc9),
            labelType: "secondary",
            checked: l,
            onChange: n,
            disabled: i,
        }),
    });
}
function eX(e) {
    let { row: l, addingToServer: n, editablePlacement: i, privateChoice: t, onAddAppChannel: s, disabled: r } = e;
    return l.missing
        ? (0, a.jsx)(eZ, {
              icon: eT.AppsIcon,
              label: I.intl.formatToPlainString(A.default.qRfT8T, { view: l.name }),
              invalid: !0,
              detail: l.channels.map((e) => `#${e}`).join(", "),
          })
        : 0 === l.appChannels.length
          ? (0, a.jsx)(eZ, {
                icon: eT.AppsIcon,
                label: l.name,
                status: null != s ? void 0 : l.status,
                trailing:
                    null != s
                        ? (0, a.jsx)(f.$, {
                              variant: "secondary",
                              size: "sm",
                              text: I.intl.string(A.default["3g7BVY"]),
                              "aria-label": `${I.intl.string(A.default["3g7BVY"])}: ${l.name}`,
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
                                  className: eQ.nM,
                                  children: [
                                      (0, a.jsx)(eM.A, {
                                          value: s.name,
                                          onChange: (l) => i.renameAppChannel(e.key, l, { rememberName: !0 }),
                                          error: i.channelError(e.key),
                                          isPrivate: l?.checked,
                                          disabled: r,
                                      }),
                                      null != l
                                          ? (0, a.jsx)("div", { className: eQ.mA, children: (0, a.jsx)(eH, { ...l }) })
                                          : null,
                                  ],
                              },
                              e.key,
                          )
                        : (0, a.jsx)(
                              eZ,
                              {
                                  icon: l?.checked ? eR.AppsLockIcon : eT.AppsIcon,
                                  label: e.name,
                                  appChannelLabel: n ? "tooltip" : "inline",
                                  isNew: !n && e.creates,
                                  trailing: null != l ? (0, a.jsx)(eH, { ...l }) : null,
                              },
                              e.key,
                          );
                }),
            });
}
function eZ(e) {
    let {
            icon: l,
            label: n,
            isNew: i = !1,
            invalid: t = !1,
            appChannelLabel: s,
            detail: r,
            status: c,
            trailing: d,
        } = e,
        u = null != s ? I.intl.string(A.default.xI4N6Q) : null,
        m = (0, a.jsxs)(a.Fragment, {
            children: [
                (0, a.jsx)(l, { size: "refresh_sm", color: "currentColor", className: eQ.aL, "aria-hidden": !0 }),
                (0, a.jsx)("div", {
                    className: eQ.xZ,
                    children: (0, a.jsx)(o.E, {
                        variant: "body-md/medium",
                        color: t ? "text-feedback-critical" : "text-default",
                        lineClamp: 1,
                        children: n,
                    }),
                }),
            ],
        });
    return (0, a.jsxs)("li", {
        className: eQ.nM,
        children: [
            "tooltip" === s && n !== u
                ? (0, a.jsx)(eF.vN, {
                      within: !0,
                      children: (0, a.jsx)("div", {
                          className: eQ.xZ,
                          children: (0, a.jsx)(h.m, {
                              text: u,
                              children: (0, a.jsx)("div", {
                                  className: eQ.HA,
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
                                    children: I.intl.string(A.default.TK2mQq),
                                })
                              : "unplaced" === c
                                ? (0, a.jsx)(o.E, {
                                      variant: "body-xs/medium",
                                      color: "text-muted",
                                      children: I.intl.string(A.default.IvElKv),
                                  })
                                : null,
                          d,
                      ],
                  })
                : null,
        ],
    });
}
var eK = n(701750);
let eJ = ["profile", "settings"];
function e0(e) {
    return 1 - (1 - e) ** 3;
}
function e1(e, l) {
    return "settings" === e ? I.intl.string(A.default.Ob7znG) : I.intl.string(l ? A.default.Jozt2g : A.default.bf78Om);
}
function e3(e) {
    let { step: l, personal: n } = e,
        t = i.useRef(null),
        s = eJ.indexOf(l);
    return (
        i.useLayoutEffect(() => {
            t.current?.focus();
        }, []),
        i.useEffect(() => {
            "settings" === l && t.current?.focus();
        }, [l]),
        (0, a.jsxs)("div", {
            className: eK.wx,
            children: [
                (0, a.jsx)("div", {
                    className: eK.Ci,
                    "aria-hidden": !0,
                    children: eJ.map((e, l) => (0, a.jsx)("span", { className: l === s ? eK.eY : eK.PM }, e)),
                }),
                (0, a.jsxs)("div", {
                    ref: t,
                    className: eK.Lv,
                    tabIndex: -1,
                    children: [
                        (0, a.jsx)(ee.A, {
                            children: I.intl.formatToPlainString(A.default.rkQv0y, { step: s + 1, count: eJ.length }),
                        }),
                        (0, a.jsx)("div", {
                            className: eK.YC,
                            children: eJ.map((e) =>
                                (0, a.jsxs)(
                                    "div",
                                    {
                                        className: e === l ? eK.DD : eK.pu,
                                        children: [
                                            (0, a.jsx)(el.D, {
                                                variant: "heading-lg/medium",
                                                color: "text-strong",
                                                children: e1(e, n),
                                            }),
                                            (0, a.jsx)(o.E, {
                                                variant: "body-sm/normal",
                                                color: "text-subtle",
                                                children:
                                                    "profile" === e
                                                        ? I.intl.string(A.default.YvPWQN)
                                                        : I.intl.string(n ? A.default.VML2cf : A.default.g5df3h),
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
function e2(e) {
    let { review: l, project: n, revealCard: t, onConjureIcon: s, onAskConjureCover: r } = e,
        { identity: c } = l,
        { reducedMotion: d } = i.useContext(en.C),
        u = t || d.enabled,
        [m, p] = i.useState(u),
        { spin: h } = (0, ea.z)(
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
        { fade: g } = (0, ea.z)({ fade: +!!u, delay: 150, config: { duration: 300 } }, "respect-motion-settings"),
        { owner: x, originalOwner: v = null } = (0, es.A)(n, !0),
        { setScreenshotCover: f } = c,
        j = i.useCallback(
            (e) => {
                (f(e), ei.O.announce(I.intl.string(A.default.eQFG7M), "polite"));
            },
            [f],
        ),
        b = I.intl.string(A.default.knevPu),
        C = I.intl.string(A.default.ynaGa1),
        y = l.editable
            ? (0, a.jsx)(ek, { fill: !0, iconURL: c.iconURL, onUpload: c.setIcon, onConjure: s })
            : null != c.iconURL
              ? (0, a.jsx)("img", { alt: "", src: c.iconURL, className: eK.Kk })
              : (0, a.jsx)(eu.A, {
                    applicationId: n.preview_application_id ?? n.application_id,
                    name: l.name,
                    glyphSize: 20,
                    className: eK.oL,
                }),
        N = l.editable
            ? (0, a.jsx)("div", {
                  className: eK.uE,
                  children: (0, a.jsx)(et.w, {
                      label: b,
                      hideLabel: !0,
                      value: l.name,
                      onChange: l.setName,
                      placeholder: I.intl.string(A.default["BC/eIO"]),
                      error: l.nameError ?? void 0,
                      maxLength: 128,
                      disabled: l.saving,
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
            : (0, a.jsx)(o.E, { variant: "body-md/medium", color: "text-strong", lineClamp: 1, children: l.name }),
        P = l.editable
            ? (0, a.jsx)("div", {
                  className: eK.uE,
                  children: (0, a.jsx)(et.w, {
                      label: C,
                      hideLabel: !0,
                      multiline: !0,
                      value: c.description,
                      onChange: c.setDescription,
                      placeholder: I.intl.string(A.default["I+3UTL"]),
                      maxLength: 400,
                      disabled: l.saving,
                      paddingBlock: "md",
                      paddingInline: "sm",
                      textVariant: "body-xs/normal",
                      preview: (e, l) => {
                          let { focused: n } = l;
                          return "" !== e
                              ? (0, a.jsx)(o.E, {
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
            l.managedCopy ? (0, a.jsx)(ed.A, { projectId: l.projectId }) : null,
            (0, a.jsx)("div", {
                className: eK.cW,
                children: (0, a.jsx)(J.animated.div, {
                    className: eK.zW,
                    inert: !m,
                    style: {
                        opacity: g,
                        transform: h.to((e) => `rotateY(${(e - 1) * 360}deg) scale(${0.9 + 0.1 * e})`),
                    },
                    children: (0, a.jsx)(er.A, {
                        projectId: n.id,
                        coverURL: c.coverURL,
                        renderCover: l.editable
                            ? (e) =>
                                  (0, a.jsx)(eE, {
                                      projectId: n.id,
                                      coverURL: c.coverURL,
                                      className: e,
                                      loading: l.autoCoverLoading,
                                      onUpload: c.setCover,
                                      onScreenshot: j,
                                      onAskConjure: r,
                                      onRemove: c.clearCover,
                                  })
                            : void 0,
                        previewTags: !0,
                        icon: y,
                        name: N,
                        description:
                            null != P || null != v
                                ? (0, a.jsxs)(a.Fragment, {
                                      children: [
                                          P,
                                          null != v
                                              ? (0, a.jsx)(ec.hx, { originalCreator: v, guildId: n.guild_id ?? null })
                                              : null,
                                      ],
                                  })
                                : null,
                        footer:
                            null != x
                                ? (0, a.jsx)(ec.Ay, {
                                      creator: x,
                                      guildId: n.guild_id ?? null,
                                      surface: (0, eo.X)(n, n.guild_id ?? null),
                                  })
                                : null,
                    }),
                }),
            }),
            c.coverFromScreenshot
                ? (0, a.jsx)(o.E, {
                      className: eK.UX,
                      variant: "body-sm/normal",
                      color: "text-subtle",
                      children: I.intl.string(A.default.eQFG7M),
                  })
                : null,
        ],
    });
}
function e5(e) {
    let { review: l } = e,
        n = !l.personal && ("first_publish" === l.reason || !0 === l.placesViewsAsFirstPublish);
    return (0, a.jsx)("div", {
        className: l.personal ? eK.Du : eK.dI,
        children: (0, a.jsx)(eO, { review: l, addingToServer: n }),
    });
}
var e7 = n(315629),
    e9 = n(516521),
    e8 = n(99235);
function e4(e) {
    let { handleRef: l, children: n } = e,
        t = i.useRef(null);
    i.useImperativeHandle(l, () => ({ scrollToTop: () => t.current?.scrollToTop() }), []);
    let r = i.useRef(null),
        c = i.useRef(null),
        [o, d] = i.useState(!1);
    return (
        i.useEffect(() => {
            let e = t.current?.getScrollerNode(),
                l = r.current;
            if (null == e || null == l) return;
            let n = new IntersectionObserver(
                (e) => {
                    let [l] = e;
                    return d(l?.isIntersecting === !1);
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
                    className: e8.Bi,
                    children: [
                        (0, a.jsx)("div", {
                            className: e8.Ob,
                            "aria-hidden": !0,
                            children: (0, a.jsx)(e7.h, { ref: c, color: "blue", className: e8.ys }),
                        }),
                        (0, a.jsx)(e9.Ch, {
                            ref: t,
                            className: e8.XG,
                            disableFocusRingScope: !0,
                            children: (0, a.jsxs)("div", {
                                className: e8.Qs,
                                children: [n, (0, a.jsx)("div", { ref: r })],
                            }),
                        }),
                    ],
                }),
                (0, a.jsx)("div", { className: s()(e8.Rv, { [e8.a0]: o }), "aria-hidden": !0 }),
            ],
        })
    );
}
var e6 = n(787032);
function le(e) {
    let { projectId: l, publishOptions: n, entryPoint: t, savingRef: s, transitionState: c, onClose: o } = e,
        d = (0, G.Ay)(l, n),
        u = (0, r.bG)([k.Ay], () => k.Ay.getProject(l), [l]);
    return (i.useEffect(() => {
        (null == u || null == d) && o();
    }, [u, d, o]),
    null == u || null == d)
        ? null
        : (0, a.jsx)(ll, { project: u, publish: d, entryPoint: t, savingRef: s, transitionState: c, onClose: o });
}
function ll(e) {
    let { project: l, publish: n, entryPoint: t, savingRef: N, transitionState: G, onClose: J } = e,
        ee = (0, r.bG)([b.A, C.A], () => (0, S.AS)(l, n.guildId), [l, n.guildId]),
        el = (function (e, l) {
            var n;
            let { placesViewsAsFirstPublish: a = !1 } =
                    arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
                t = (0, Y.A)(e.id),
                s = (0, B.AJ)(e.id),
                c = ((n = e.id), (0, r.bG)([q.A], () => q.A.getPublishStatus(n)?.previewDevicePermissions ?? X)),
                o = (function (e) {
                    let l = (0, Z.A)(e, { loadShareLinks: !1 }),
                        [n, a] = i.useState(null),
                        { access: t, canChange: s, changeMode: r } = l,
                        c = i.useCallback(() => (null != n && n !== t && s ? r(n) : Promise.resolve(!0)), [n, t, s, r]);
                    return { value: n ?? t, setValue: a, canChange: s && !l.changing, save: c };
                })(e.id),
                d = (0, r.bG)([q.A], () => q.A.getPublishStatus(e.id), [e.id]),
                [u, m] = i.useState(e.name),
                [p, h] = i.useState(!1),
                [g, x] = i.useState(!1),
                [v, f] = i.useState(!1),
                [j, b] = i.useState(!1),
                C = (0, k.PV)(e),
                y = u.trim(),
                N = C ? (0, Q.p)(y) : null,
                A = "guild" === e.install_scope,
                I = (0, r.bG)([k.Ay], () => k.Ay.getIntegrationStatus(e.id), [e.id]),
                P = i.useRef(null),
                E = i.useRef(t.coverTouched);
            E.current = t.coverTouched;
            let { setScreenshotCover: L } = t,
                R = I?.preview_cover_image != null || (I?.preview_cover_image === void 0 && I?.cover_image != null),
                G = t.loaded || null != I,
                J = C && !s && G && d?.coverCleared !== !0 && null == t.coverURL && !R && !t.coverTouched;
            i.useEffect(() => {
                if (!J || P.current === e.id) return;
                P.current = e.id;
                let l = { cancelled: !1 };
                return (
                    x(!0),
                    f(!1),
                    !(async function () {
                        try {
                            let n = await (0, z.A)(e.id, { skipClientCapture: !0 });
                            if (l.cancelled) return;
                            null == n ? f(!0) : E.current || L(n);
                        } catch {
                        } finally {
                            l.cancelled || x(!1);
                        }
                    })(),
                    () => {
                        ((l.cancelled = !0), x(!1));
                    }
                );
            }, [e.id, L, J]);
            let ee = (0, H.Zu)(I),
                el = (0, r.bG)(
                    [F.A, T.A, D.A],
                    () => {
                        let n = A && null != l ? F.A.getGuild(l) : null;
                        return null != n && null != ee && D.A.can(K.xBc.MANAGE_GUILD, n) ? (0, S.sD)(e, n, ee) : null;
                    },
                    [A, l, ee, e],
                ),
                en = i.useMemo(() => (null == el ? [] : (0, H.PR)(el)), [el]),
                ea = (0, _.a1)(e, d, el),
                ei = (0, r.bG)([w.A], () => w.A.getPending(e.id), [e.id]),
                et = (0, O.Ay)(e, d, ei, { asFirstPublish: a }),
                es = null != et,
                er = i.useMemo(() => {
                    let l = (0, _.Dy)(e, d, ea);
                    return es ? (0, _.Ig)(l) : l;
                }, [e, d, ea, es]),
                ec = d?.views?.mounts.appChannels,
                eo = null == et ? er.filter((e) => e.creates).length : (0, $.F7)(et.draft, ec ?? []),
                ed = eo > 0 && "guild" === e.install_scope && e.guild_id === l,
                eu = C && ed ? l : null,
                { canNameAppChannels: em, canCreatePrivate: ep } = (0, r.cf)(
                    [F.A, D.A],
                    () => {
                        let e = null == eu ? null : F.A.getGuild(eu),
                            l = null != e && D.A.can(K.xBc.MANAGE_CHANNELS, e);
                        return {
                            canNameAppChannels: l,
                            canCreatePrivate:
                                l &&
                                (0, U.n0)(K.rbe.GUILD_APP, D.A.can(K.xBc.VIEW_CHANNEL, e), D.A.can(K.xBc.CONNECT, e)),
                        };
                    },
                    [eu],
                ),
                eh = (0, r.bG)([F.A], () => (null == l ? null : F.A.getGuild(l)), [l]),
                eg = (0, r.bG)([M.default], () => M.default.getCurrentUser());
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
                appChannelsPrivate: ep && null == et ? { isPrivate: j, setPrivate: b, shared: eo > 1 } : null,
                placedChannelsPrivate:
                    ep && null != et && et.createdAppChannels.length > 0
                        ? { channels: et.createdAppChannels, setPrivate: et.setAppChannelPrivate }
                        : null,
                canNameAppChannels: em,
                appChannelsPrivateDenied: ed && !ep,
                devicePermissions: c,
                botPermissions: en,
                remix: o,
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
                            (await (0, V.CW)(e.id, { ...t.changes, ...(i ? { name: y } : {}) }));
                        let l = n && !s && t.loaded && !g && v && null == t.coverURL && d?.coverCleared !== !0;
                        if (C && (t.coverClearedByUser || l) && null !== t.changes.cover_image)
                            try {
                                await (0, W.A)(e.id, !0);
                            } catch {}
                        if (!(await o.save())) throw Error("Saving who can make a copy failed");
                        return (n && null != el && (await (0, V.rj)(e.id, el)), !0);
                    } finally {
                        h(!1);
                    }
                },
            };
        })(l, n.guildId, { placesViewsAsFirstPublish: (0, _.Qg)(l.install_scope, n.status, ee) }),
        [en, ea] = i.useState("profile"),
        [ei, et] = i.useState("profile"),
        es = i.useRef(null),
        [er, ec] = i.useState(!1);
    i.useEffect(() => {
        G === m.ip.ENTERED && ec(!0);
    }, [G]);
    let [eo, ed] = i.useState(null);
    async function eu(e) {
        if (N.current) return null;
        (ed(null), (N.current = !0));
        try {
            return await el.save({ publishing: e, skipInvalidName: !e });
        } catch (l) {
            return (
                e ? ed((0, R.E)(l)) : (0, p.P0)({ text: I.intl.string(A.default.Fi7boI), variant: "critical" }), !1
            );
        } finally {
            N.current = !1;
        }
    }
    async function em(e) {
        (await eu(!1)) != null && (J(), e(l.id));
    }
    function ep(e) {
        (ea(e), et(null), es.current?.scrollToTop());
    }
    i.useEffect(() => {
        ed(null);
    }, [el.name, el.identity?.iconURL, el.identity?.description, el.identity?.coverURL, el.remix?.value]);
    let eh = eo ?? n.failure,
        eg =
            null != eh
                ? (0, a.jsx)(c.B, {
                      fullWidth: !1,
                      padding: { top: 8, right: 24, bottom: 0, left: 24 },
                      children: (0, a.jsx)(o.E, {
                          variant: "body-sm/normal",
                          color: "text-feedback-critical",
                          role: "alert",
                          children: eh,
                      }),
                  })
                : null,
        ex = n.disabled || null != el.nameError || el.placement?.blocked === !0;
    return (0, a.jsx)(d.d, {
        transitionState: G,
        onClose: J,
        dismissable: !el.saving,
        size: "md",
        "aria-label": e1(en, el.personal),
        children: (0, a.jsxs)("div", {
            className: e6.gY,
            children: [
                (0, a.jsx)("div", {
                    className: e6.AS,
                    children: (0, a.jsx)(h.m, {
                        text: I.intl.string(I.t.cpT0Cq),
                        children: (0, a.jsx)(g.K, {
                            icon: x.XLargeIcon,
                            variant: "icon-only",
                            size: "sm",
                            "aria-label": I.intl.string(I.t.cpT0Cq),
                            disabled: el.saving,
                            onClick: J,
                        }),
                    }),
                }),
                (0, a.jsx)(e4, {
                    handleRef: es,
                    children: (0, a.jsxs)("div", {
                        className: e6.S8,
                        children: [
                            (0, a.jsx)(e3, { step: en, personal: el.personal }),
                            (0, a.jsx)("div", {
                                className: e6.hP,
                                children: (0, a.jsxs)(v.t, {
                                    activeSlide: en,
                                    width: "100%",
                                    centered: !1,
                                    shouldUseMediaQueriesForSizing: !0,
                                    slideWrapperClassName: e6.M6,
                                    onSlideReady: et,
                                    children: [
                                        (0, a.jsx)(v.q, {
                                            id: "profile",
                                            children: (0, a.jsx)(e2, {
                                                review: el,
                                                project: l,
                                                revealCard: er,
                                                onConjureIcon: () => em(P),
                                                onAskConjureCover: () => em((e) => ((0, y.A)(e) || (0, E.A)(e), !0)),
                                            }),
                                        }),
                                        (0, a.jsx)(v.q, { id: "settings", children: (0, a.jsx)(e5, { review: el }) }),
                                    ],
                                }),
                            }),
                        ],
                    }),
                }),
                eg,
                (0, a.jsx)(u.H, {
                    leading: (0, a.jsxs)("div", {
                        className: s()(e6.wu, { [e6.JY]: "settings" === en }),
                        children: [
                            (0, a.jsx)("div", {
                                className: e6.G4,
                                children: (0, a.jsx)(f.$, {
                                    variant: "secondary",
                                    text: I.intl.string(I.t["ETE/oC"]),
                                    disabled: el.saving,
                                    onClick: J,
                                }),
                            }),
                            "settings" === en
                                ? (0, a.jsx)(j.Q, {
                                      variant: "secondary",
                                      text: I.intl.string(I.t["13/7kX"]),
                                      disabled: el.saving,
                                      onClick: () => ep("profile"),
                                  })
                                : null,
                        ],
                    }),
                    actions: [
                        "profile" === en
                            ? {
                                  variant: "primary",
                                  text: I.intl.string(I.t.PDTjLN),
                                  disabled: null != el.nameError || el.saving,
                                  autoFocus: !1,
                                  onClick: () => ep("settings"),
                              }
                            : {
                                  variant: "primary",
                                  text: n.label,
                                  loading: el.saving,
                                  disabled: ex,
                                  autoFocus: !1,
                                  onClick: async function (e) {
                                      e.detail > 1 ||
                                          "settings" !== ei ||
                                          (await (async function () {
                                              if ((await eu(!0)) !== !0) return;
                                              let { placement: e } = el;
                                              (null != e && null != w.A.getPending(l.id) && (0, L.O)(l.id, e.draft),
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
                                                      })(el),
                                                  ),
                                                  J());
                                          })());
                                  },
                              },
                    ],
                }),
            ],
        }),
    });
}
