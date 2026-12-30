n.d(l, { default: () => e6 });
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
    h = n(858899),
    p = n(866665),
    g = n(408278),
    v = n(972213),
    x = n(430690),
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
    S = n(959508),
    w = n(73153),
    k = n(722701),
    L = n(811587),
    R = n(505807),
    _ = n(868193),
    T = n(984782),
    G = n(738604),
    U = n(495273),
    F = n(317525),
    D = n(71393),
    M = n(576705),
    z = n(287809),
    W = n(638882),
    V = n(598750),
    Y = n(961553),
    B = n(60498),
    Q = n(233470),
    $ = n(277085),
    q = n(29790),
    O = n(782909),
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
    er = n(827656),
    ec = n(261493),
    ed = n(407431);
n(951178);
var eo = n(104299),
    eu = n(289873),
    em = n(939249),
    eh = n(750943),
    ep = n(307301),
    eg = n(954040),
    ev = n(165862),
    ex = n(477782),
    ef = n(95635),
    ej = n(152367),
    eb = n(191023),
    eC = n(241326),
    ey = n(946274),
    eN = n(535466),
    eA = n(502914);
function eI(e) {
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
        [p, g] = i.useState(!1),
        v = i.useRef(null),
        x = i.useRef(null),
        f = i.useCallback(() => g(!1), []);
    return (0, a.jsxs)(a.Fragment, {
        children: [
            (0, a.jsx)(eg.Y, {
                targetElementRef: v,
                shouldShow: p,
                onRequestClose: f,
                position: "bottom",
                align: u,
                animation: eg.Y.Animation.NONE,
                renderPopout: (e) => {
                    let { closePopout: n } = e;
                    return (0, a.jsxs)(ev.W, {
                        navId: l,
                        "aria-label": t,
                        onClose: n,
                        onSelect: n,
                        children: [
                            (0, a.jsx)(ex.Dr, {
                                id: `${l}-upload`,
                                label: A.intl.string(A.t["MsUY/S"]),
                                iconLeft: ef.UploadIcon,
                                leadingAccessory: { type: "icon", icon: ef.UploadIcon },
                                action: () => {
                                    (f(), x.current?.activateUploadDialogue());
                                },
                            }),
                            null != r
                                ? (0, a.jsx)(ex.Dr, {
                                      id: `${l}-conjure`,
                                      label: A.intl.string(N.default.vrKnie),
                                      iconLeft: ej.MagicWandIcon,
                                      leadingAccessory: { type: "icon", icon: ej.MagicWandIcon },
                                      action: () => {
                                          (f(), r());
                                      },
                                  })
                                : null,
                            null != c
                                ? (0, a.jsx)(ex.Dr, {
                                      id: `${l}-screenshot`,
                                      label: A.intl.string(N.default.oNaz83),
                                      iconLeft: eb.ImageIcon,
                                      leadingAccessory: { type: "icon", icon: eb.ImageIcon },
                                      action: () => {
                                          (f(), c());
                                      },
                                  })
                                : null,
                            null != d
                                ? (0, a.jsx)(ex.Dr, {
                                      id: `${l}-remove`,
                                      label: A.intl.string(N.default.GY3j4h),
                                      iconLeft: eC.TrashIcon,
                                      leadingAccessory: { type: "icon", icon: eC.TrashIcon },
                                      color: "danger",
                                      action: () => {
                                          (f(), d());
                                      },
                                  })
                                : null,
                        ],
                    });
                },
                children: () => (0, a.jsx)("div", { ref: v, className: o, children: m(() => g((e) => !e)) }),
            }),
            (0, a.jsx)(ey.Ay, {
                ref: x,
                className: eA.Fg,
                multiple: !1,
                filters: [{ name: A.intl.string(A.t["Sp2NF+"]), extensions: eN.En }],
                maxFileSizeBytes: eN.Q0,
                onChange: (e, l) => {
                    eN.tr.has(l.type)
                        ? s(e)
                        : (async function () {
                              let { openUploadError: e } = await Promise.resolve().then(n.bind(n, 16407));
                              e({ title: A.intl.string(A.t["0egKg3"]), help: A.intl.string(N.default.TWrjpi) });
                          })();
                },
                onFileSizeError: () => (0, h.P0)({ text: A.intl.string(N.default.ZTAAMc), variant: "critical" }),
                "aria-hidden": !0,
            }),
        ],
    });
}
function eP(e) {
    let { projectId: l, coverURL: n, className: t, loading: c = !1, onUpload: o, onScreenshot: u, onRemove: m } = e,
        p = (0, r.bG)([P.Ay], () => {
            let e = P.Ay.getProject(l);
            return null != e && (0, P.jf)(e);
        }),
        [g, v] = i.useState(!1),
        x = g || c,
        f = i.useCallback(async () => {
            v(!0);
            try {
                let e = await (0, W.A)(l, { refresh: !0 });
                null != e ? u(e) : (0, h.P0)({ text: A.intl.string(N.default.KW9Lbz), variant: "critical" });
            } catch {
                (0, h.P0)({ text: A.intl.string(N.default["/SoEe4"]), variant: "critical" });
            } finally {
                v(!1);
            }
        }, [l, u]),
        j = A.intl.string(null != n ? N.default.hWGi2y : N.default.HX14dX),
        b = x
            ? (0, a.jsx)("span", {
                  className: eA.FG,
                  children: (0, a.jsx)(eu.y, { type: eu.t.SPINNING_CIRCLE_SIMPLE }),
              })
            : null;
    return (0, a.jsx)(eI, {
        navId: "conjure-app-cover",
        label: j,
        onUpload: o,
        onScreenshot: p ? f : void 0,
        onRemove: null != n ? m : void 0,
        targetClassName: eA.zt,
        align: "right",
        children: (e) =>
            null != n
                ? (0, a.jsxs)(em.D, {
                      className: s()(t, eA.cV),
                      "aria-label": j,
                      "aria-haspopup": "menu",
                      "aria-busy": x,
                      onClick: x ? void 0 : e,
                      children: [
                          (0, a.jsx)("img", { className: eA.N4, src: n, alt: "" }),
                          (0, a.jsx)("span", {
                              className: eA.E7,
                              "aria-hidden": !0,
                              children: (0, a.jsx)(eh.ImagePlusIcon, { size: "md", color: "currentColor" }),
                          }),
                          b,
                      ],
                  })
                : (0, a.jsx)(em.D, {
                      className: s()(t, eA.cV, eA.bl),
                      "aria-haspopup": "menu",
                      "aria-busy": x,
                      onClick: x ? void 0 : e,
                      children: x
                          ? b
                          : (0, a.jsxs)("span", {
                                className: eA.HF,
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
function eE(e) {
    let { iconURL: l, onUpload: n, onConjure: i, fill: t = !1 } = e;
    return (0, a.jsx)("div", {
        className: s()(eA.My, { [eA.GS]: t }),
        children: (0, a.jsx)(eI, {
            navId: "conjure-app-icon",
            label: A.intl.string(A.t["6yrpFR"]),
            onUpload: n,
            onConjure: i,
            targetClassName: eA.aC,
            children: (e) => (0, a.jsx)(eS, { iconURL: l, onClick: e }),
        }),
    });
}
function eS(e) {
    let { iconURL: l, onClick: n } = e;
    return null != l
        ? (0, a.jsxs)(em.D, {
              className: eA.gb,
              "aria-label": A.intl.string(A.t["6yrpFR"]),
              "aria-haspopup": "menu",
              onClick: n,
              children: [
                  (0, a.jsx)("img", { className: eA.Dp, src: l, alt: "" }),
                  (0, a.jsx)("span", {
                      className: eA.E7,
                      "aria-hidden": !0,
                      children: (0, a.jsx)(eh.ImagePlusIcon, { size: "xs", color: "currentColor" }),
                  }),
              ],
          })
        : (0, a.jsx)(em.D, {
              className: s()(eA.gb, eA.YX),
              "aria-label": A.intl.string(A.t["MsUY/S"]),
              "aria-haspopup": "menu",
              onClick: n,
              children: (0, a.jsx)(eh.ImagePlusIcon, { size: "md", color: "currentColor" }),
          });
}
var ew = n(31300),
    ek = n(983851),
    eL = n(901117),
    eR = n(231483),
    e_ = n(143129),
    eT = n(150934),
    eG = n(323384),
    eU = n(559106),
    eF = n(805251),
    eD = n(47031),
    eM = n(885574),
    ez = n(981161);
function eW(e) {
    let { label: l, info: n, children: i } = e;
    return (0, a.jsxs)("div", {
        className: ez.nM,
        children: [
            (0, a.jsxs)("div", {
                className: ez.Pf,
                children: [
                    (0, a.jsx)(d.E, {
                        variant: "body-sm/medium",
                        color: "text-subtle",
                        "aria-hidden": !0,
                        children: l,
                    }),
                    null != n
                        ? (0, a.jsx)(p.m, {
                              text: n,
                              asContainer: !0,
                              ariaHidden: !0,
                              children: (0, a.jsx)(eU.vN, {
                                  children: (0, a.jsx)("span", {
                                      className: ez.pq,
                                      role: "img",
                                      "aria-label": n,
                                      tabIndex: 0,
                                      children: (0, a.jsx)(eM.CircleInformationIcon, {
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
    let { remix: l, disabled: n } = e,
        { value: i, setValue: t, canChange: s } = l;
    if (null == i) return null;
    let r = A.intl.string(N.default.ZwhEmP);
    return (0, a.jsx)(eW, {
        label: r,
        info: A.intl.string(N.default.llZUpk),
        children: (0, a.jsx)(e_.d, {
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
let eQ = { screen_capture: ew.ScreenIcon, connect_user_to_voice: ek.VoiceNormalIcon };
function e$(e) {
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
                                          eH,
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
                                                      ? eL.AppsLockIcon
                                                      : eY.P[e.icon],
                                              label: e.label,
                                              appChannelLabel: n && "app_channel" === e.icon ? "tooltip" : void 0,
                                              isNew: !n && e.isNew,
                                              trailing: null != t ? (0, a.jsx)(eO, { ...t }) : null,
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
                                  (0, a.jsx)(eX, { icon: eR.ShieldIcon, label: e }, e),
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
                                  (0, a.jsx)(eX, { icon: eQ[e], label: A.intl.string(T.sP[e]) }, e),
                              ),
                          }),
                      ],
                  })
                : null,
            (0, a.jsxs)("div", {
                className: eB.W0,
                children: [
                    null == s && u
                        ? (0, a.jsx)(eq, {
                              label: A.intl.string(N.default.Ibrgwj),
                              checked: i?.isPrivate === !0,
                              onChange: i?.setPrivate,
                              disabled: l.saving || null == i,
                          })
                        : null,
                    (0, a.jsx)(eV, { remix: l.remix, disabled: l.saving }),
                ],
            }),
        ],
    });
}
function eq(e) {
    let { label: l, info: n, checked: i, onChange: t, disabled: s } = e;
    return (0, a.jsx)(eW, {
        label: l,
        info: n,
        children: (0, a.jsx)(e_.d, { label: l, hideLabel: !0, checked: i, disabled: s, onChange: t }),
    });
}
function eO(e) {
    let { checked: l, onChange: n, disabled: i } = e;
    return (0, a.jsx)("div", {
        className: eB.mr,
        children: (0, a.jsx)(eT.S, {
            label: A.intl.string(N.default.RSyIc9),
            labelType: "secondary",
            checked: l,
            onChange: n,
            disabled: i,
        }),
    });
}
function eH(e) {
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
                                      (0, a.jsx)(eD.A, {
                                          value: s.name,
                                          onChange: (l) => i.renameAppChannel(e.key, l, { rememberName: !0 }),
                                          error: i.channelError(e.key),
                                          isPrivate: l?.checked,
                                          disabled: r,
                                      }),
                                      null != l
                                          ? (0, a.jsx)("div", { className: eB.mA, children: (0, a.jsx)(eO, { ...l }) })
                                          : null,
                                  ],
                              },
                              e.key,
                          )
                        : (0, a.jsx)(
                              eX,
                              {
                                  icon: l?.checked ? eL.AppsLockIcon : eG.AppsIcon,
                                  label: e.name,
                                  appChannelLabel: n ? "tooltip" : "inline",
                                  isNew: !n && e.creates,
                                  trailing: null != l ? (0, a.jsx)(eO, { ...l }) : null,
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
                          children: (0, a.jsx)(p.m, {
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
                          i ? (0, a.jsx)(eF.E, { type: "new", variant: "primary" }) : null,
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
var eZ = n(701750);
let eK = ["profile", "settings"];
function eJ(e) {
    return 1 - (1 - e) ** 3;
}
function e0(e, l) {
    return "settings" === e ? A.intl.string(N.default.Ob7znG) : A.intl.string(l ? N.default.Jozt2g : N.default.bf78Om);
}
function e1(e) {
    let { step: l, personal: n } = e,
        t = i.useRef(null),
        s = eK.indexOf(l);
    return (
        i.useLayoutEffect(() => {
            t.current?.focus();
        }, []),
        i.useEffect(() => {
            "settings" === l && t.current?.focus();
        }, [l]),
        (0, a.jsxs)("div", {
            className: eZ.wx,
            children: [
                (0, a.jsx)("div", {
                    className: eZ.Ci,
                    "aria-hidden": !0,
                    children: eK.map((e, l) => (0, a.jsx)("span", { className: l === s ? eZ.eY : eZ.PM }, e)),
                }),
                (0, a.jsxs)("div", {
                    ref: t,
                    className: eZ.Lv,
                    tabIndex: -1,
                    children: [
                        (0, a.jsx)(ee.A, {
                            children: A.intl.formatToPlainString(N.default.rkQv0y, { step: s + 1, count: eK.length }),
                        }),
                        (0, a.jsx)("div", {
                            className: eZ.YC,
                            children: eK.map((e) =>
                                (0, a.jsxs)(
                                    "div",
                                    {
                                        className: e === l ? eZ.DD : eZ.pu,
                                        children: [
                                            (0, a.jsx)(el.D, {
                                                variant: "heading-lg/medium",
                                                color: "text-strong",
                                                children: e0(e, n),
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
function e3(e) {
    let { review: l, project: n, revealCard: t, onConjureIcon: s } = e,
        { identity: r } = l,
        { reducedMotion: c } = i.useContext(en.C),
        o = t || c.enabled,
        [u, m] = i.useState(o),
        { spin: h } = (0, ea.z)(
            {
                spin: +!!o,
                delay: 150,
                config: { duration: 800, easing: eJ },
                onRest: (e) => {
                    1 === e.value.spin && m(!0);
                },
            },
            "respect-motion-settings",
        ),
        { fade: p } = (0, ea.z)({ fade: +!!o, delay: 150, config: { duration: 300 } }, "respect-motion-settings"),
        { owner: g, originalOwner: v = null } = (0, es.A)(n, !0),
        { setScreenshotCover: x } = r,
        f = i.useCallback(
            (e) => {
                (x(e), ei.O.announce(A.intl.string(N.default.eQFG7M), "polite"));
            },
            [x],
        ),
        j = A.intl.string(N.default.knevPu),
        b = A.intl.string(N.default.ynaGa1),
        C = l.editable
            ? (0, a.jsx)(eE, { fill: !0, iconURL: r.iconURL, onUpload: r.setIcon, onConjure: s })
            : null != r.iconURL
              ? (0, a.jsx)("img", { alt: "", src: r.iconURL, className: eZ.Kk })
              : (0, a.jsx)(eo.A, {
                    applicationId: n.preview_application_id ?? n.application_id,
                    name: l.name,
                    glyphSize: 20,
                    className: eZ.oL,
                }),
        y = l.editable
            ? (0, a.jsx)("div", {
                  className: eZ.uE,
                  children: (0, a.jsx)(et.w, {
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
                  className: eZ.uE,
                  children: (0, a.jsx)(et.w, {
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
                    className: eZ.h_,
                    variant: "body-xs/normal",
                    color: "text-subtle",
                    lineClamp: 3,
                    children: r.description,
                })
              : null;
    return (0, a.jsxs)("div", {
        className: eZ.Du,
        children: [
            l.managedCopy ? (0, a.jsx)(ed.A, { projectId: l.projectId }) : null,
            (0, a.jsx)("div", {
                className: eZ.cW,
                children: (0, a.jsx)(J.animated.div, {
                    className: eZ.zW,
                    inert: !u,
                    style: {
                        opacity: p,
                        transform: h.to((e) => `rotateY(${(e - 1) * 360}deg) scale(${0.9 + 0.1 * e})`),
                    },
                    children: (0, a.jsx)(ec.A, {
                        projectId: n.id,
                        coverURL: r.coverURL,
                        renderCover: l.editable
                            ? (e) =>
                                  (0, a.jsx)(eP, {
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
                            null != I || null != v
                                ? (0, a.jsxs)(a.Fragment, {
                                      children: [
                                          I,
                                          null != v
                                              ? (0, a.jsx)(er.h, { originalCreator: v, guildId: n.guild_id ?? null })
                                              : null,
                                      ],
                                  })
                                : null,
                        footer:
                            null != g
                                ? (0, a.jsx)(er.A, { creator: g, isCopy: null != v, guildId: n.guild_id ?? null })
                                : null,
                    }),
                }),
            }),
            r.coverFromScreenshot
                ? (0, a.jsx)(d.E, {
                      className: eZ.UX,
                      variant: "body-sm/normal",
                      color: "text-subtle",
                      children: A.intl.string(N.default.eQFG7M),
                  })
                : null,
        ],
    });
}
function e5(e) {
    let { review: l } = e,
        n = !l.personal && ("first_publish" === l.reason || !0 === l.placesViewsAsFirstPublish);
    return (0, a.jsx)("div", {
        className: l.personal ? eZ.Du : eZ.dI,
        children: (0, a.jsx)(e$, { review: l, addingToServer: n }),
    });
}
var e2 = n(315629),
    e7 = n(516521),
    e8 = n(99235);
function e9(e) {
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
                    className: e8.Bi,
                    children: [
                        (0, a.jsx)("div", {
                            className: e8.Ob,
                            "aria-hidden": !0,
                            children: (0, a.jsx)(e2.h, { ref: c, color: "blue", className: e8.ys }),
                        }),
                        (0, a.jsx)(e7.Ch, {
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
                (0, a.jsx)("div", { className: s()(e8.Rv, { [e8.a0]: d }), "aria-hidden": !0 }),
            ],
        })
    );
}
var e4 = n(787032);
function e6(e) {
    let { projectId: l, publishOptions: n, entryPoint: t, savingRef: s, transitionState: c, onClose: d } = e,
        o = (0, G.Ay)(l, n),
        u = (0, r.bG)([P.Ay], () => P.Ay.getProject(l), [l]);
    return (i.useEffect(() => {
        (null == u || null == o) && d();
    }, [u, o, d]),
    null == u || null == o)
        ? null
        : (0, a.jsx)(le, { project: u, publish: o, entryPoint: t, savingRef: s, transitionState: c, onClose: d });
}
function le(e) {
    let { project: l, publish: n, entryPoint: t, savingRef: y, transitionState: G, onClose: J } = e,
        ee = (0, r.bG)([b.A, C.A], () => (0, E.AS)(l, n.guildId), [l, n.guildId]),
        el = (function (e, l) {
            var n;
            let { placesViewsAsFirstPublish: a = !1 } =
                    arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
                t = (0, Y.A)(e.id),
                s = (0, B.AJ)(e.id),
                c = ((n = e.id), (0, r.bG)([k.A], () => k.A.getPublishStatus(n)?.previewDevicePermissions ?? X)),
                d = (function (e) {
                    let l = (0, Z.A)(e, { loadShareLinks: !1 }),
                        [n, a] = i.useState(null),
                        { access: t, canChange: s, changeMode: r } = l,
                        c = i.useCallback(() => (null != n && n !== t && s ? r(n) : Promise.resolve(!0)), [n, t, s, r]);
                    return { value: n ?? t, setValue: a, canChange: s && !l.changing, save: c };
                })(e.id),
                o = (0, r.bG)([k.A], () => k.A.getPublishStatus(e.id), [e.id]),
                [u, m] = i.useState(e.name),
                [h, p] = i.useState(!1),
                [g, v] = i.useState(!1),
                [x, f] = i.useState(!1),
                [j, b] = i.useState(!1),
                C = (0, P.PV)(e),
                y = u.trim(),
                N = C ? (0, $.p)(y) : null,
                A = "guild" === e.install_scope,
                I = (0, r.bG)([P.Ay], () => P.Ay.getIntegrationStatus(e.id), [e.id]),
                w = i.useRef(null),
                L = i.useRef(t.coverTouched);
            L.current = t.coverTouched;
            let { setScreenshotCover: R } = t,
                _ = I?.preview_cover_image != null || (I?.preview_cover_image === void 0 && I?.cover_image != null),
                G = t.loaded || null != I,
                J = C && !s && G && o?.coverCleared !== !0 && null == t.coverURL && !_ && !t.coverTouched;
            i.useEffect(() => {
                if (!J || w.current === e.id) return;
                w.current = e.id;
                let l = { cancelled: !1 };
                return (
                    v(!0),
                    f(!1),
                    !(async function () {
                        try {
                            let n = await (0, W.A)(e.id, { skipClientCapture: !0 });
                            if (l.cancelled) return;
                            null == n ? f(!0) : L.current || R(n);
                        } catch {
                        } finally {
                            l.cancelled || v(!1);
                        }
                    })(),
                    () => {
                        ((l.cancelled = !0), v(!1));
                    }
                );
            }, [e.id, R, J]);
            let ee = (0, H.Zu)(I),
                el = (0, r.bG)(
                    [D.A, F.A, M.A],
                    () => {
                        let n = A && null != l ? D.A.getGuild(l) : null;
                        return null != n && null != ee && M.A.can(K.xBc.MANAGE_GUILD, n) ? (0, E.sD)(e, n, ee) : null;
                    },
                    [A, l, ee, e],
                ),
                en = i.useMemo(() => (null == el ? [] : (0, H.PR)(el)), [el]),
                ea = (0, T.a1)(e, o, el),
                ei = (0, r.bG)([S.A], () => S.A.getPending(e.id), [e.id]),
                et = (0, O.Ay)(e, o, ei, { asFirstPublish: a }),
                es = null != et,
                er = i.useMemo(() => {
                    let l = (0, T.Dy)(e, o, ea);
                    return es ? (0, T.Ig)(l) : l;
                }, [e, o, ea, es]),
                ec = o?.views?.mounts.appChannels,
                ed = null == et ? er.filter((e) => e.creates).length : (0, q.F7)(et.draft, ec ?? []),
                eo = ed > 0 && "guild" === e.install_scope && e.guild_id === l,
                eu = C && eo ? l : null,
                { canNameAppChannels: em, canCreatePrivate: eh } = (0, r.cf)(
                    [D.A, M.A],
                    () => {
                        let e = null == eu ? null : D.A.getGuild(eu),
                            l = null != e && M.A.can(K.xBc.MANAGE_CHANNELS, e);
                        return {
                            canNameAppChannels: l,
                            canCreatePrivate:
                                l &&
                                (0, U.n0)(K.rbe.GUILD_APP, M.A.can(K.xBc.VIEW_CHANNEL, e), M.A.can(K.xBc.CONNECT, e)),
                        };
                    },
                    [eu],
                ),
                ep = (0, r.bG)([D.A], () => (null == l ? null : D.A.getGuild(l)), [l]),
                eg = (0, r.bG)([z.default], () => z.default.getCurrentUser());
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
                appChannelsPrivate: eh && null == et ? { isPrivate: j, setPrivate: b, shared: ed > 1 } : null,
                placedChannelsPrivate:
                    eh && null != et && et.createdAppChannels.length > 0
                        ? { channels: et.createdAppChannels, setPrivate: et.setAppChannelPrivate }
                        : null,
                canNameAppChannels: em,
                appChannelsPrivateDenied: eo && !eh,
                devicePermissions: c,
                botPermissions: en,
                remix: d,
                destination:
                    "user" === e.install_scope
                        ? null != eg
                            ? { type: "account", user: eg }
                            : null
                        : null != ep
                          ? { type: "server", guild: ep }
                          : null,
                saving: h,
                save: async function (l) {
                    let { publishing: n, skipInvalidName: a = !1 } = l;
                    if (h || (null != N && !a)) return !1;
                    let i = null == N;
                    p(!0);
                    try {
                        C &&
                            ((i && y !== e.name) || t.changed) &&
                            (await (0, Q.CW)(e.id, { ...t.changes, ...(i ? { name: y } : {}) }));
                        let l = n && !s && t.loaded && !g && x && null == t.coverURL && o?.coverCleared !== !0;
                        if (C && (t.coverClearedByUser || l) && null !== t.changes.cover_image)
                            try {
                                await (0, V.A)(e.id, !0);
                            } catch {}
                        if (!(await d.save())) throw Error("Saving who can make a copy failed");
                        return (n && null != el && (await (0, Q.rj)(e.id, el)), !0);
                    } finally {
                        p(!1);
                    }
                },
            };
        })(l, n.guildId, { placesViewsAsFirstPublish: (0, T.Qg)(l.install_scope, n.status, ee) }),
        [en, ea] = i.useState("profile"),
        [ei, et] = i.useState("profile"),
        es = i.useRef(null),
        [er, ec] = i.useState(!1);
    i.useEffect(() => {
        G === m.ip.ENTERED && ec(!0);
    }, [G]);
    let [ed, eo] = i.useState(null);
    async function eu(e) {
        if (y.current) return null;
        (eo(null), (y.current = !0));
        try {
            return await el.save({ publishing: e, skipInvalidName: !e });
        } catch (l) {
            return (
                e ? eo((0, _.E)(l)) : (0, h.P0)({ text: A.intl.string(N.default.Fi7boI), variant: "critical" }), !1
            );
        } finally {
            y.current = !1;
        }
    }
    function em(e) {
        (ea(e), et(null), es.current?.scrollToTop());
    }
    i.useEffect(() => {
        eo(null);
    }, [el.name, el.identity?.iconURL, el.identity?.description, el.identity?.coverURL, el.remix?.value]);
    let eh = ed ?? n.failure,
        ep =
            null != eh
                ? (0, a.jsx)(c.B, {
                      fullWidth: !1,
                      padding: { top: 8, right: 24, bottom: 0, left: 24 },
                      children: (0, a.jsx)(d.E, {
                          variant: "body-sm/normal",
                          color: "text-feedback-critical",
                          role: "alert",
                          children: eh,
                      }),
                  })
                : null,
        eg = n.disabled || null != el.nameError || el.placement?.blocked === !0;
    return (0, a.jsx)(o.d, {
        transitionState: G,
        onClose: J,
        dismissable: !el.saving,
        size: "md",
        "aria-label": e0(en, el.personal),
        children: (0, a.jsxs)("div", {
            className: e4.gY,
            children: [
                (0, a.jsx)("div", {
                    className: e4.AS,
                    children: (0, a.jsx)(p.m, {
                        text: A.intl.string(A.t.cpT0Cq),
                        children: (0, a.jsx)(g.K, {
                            icon: v.XLargeIcon,
                            variant: "icon-only",
                            size: "sm",
                            "aria-label": A.intl.string(A.t.cpT0Cq),
                            disabled: el.saving,
                            onClick: J,
                        }),
                    }),
                }),
                (0, a.jsx)(e9, {
                    handleRef: es,
                    children: (0, a.jsxs)("div", {
                        className: e4.S8,
                        children: [
                            (0, a.jsx)(e1, { step: en, personal: el.personal }),
                            (0, a.jsx)("div", {
                                className: e4.hP,
                                children: (0, a.jsxs)(x.t, {
                                    activeSlide: en,
                                    width: "100%",
                                    centered: !1,
                                    shouldUseMediaQueriesForSizing: !0,
                                    slideWrapperClassName: e4.M6,
                                    onSlideReady: et,
                                    children: [
                                        (0, a.jsx)(x.q, {
                                            id: "profile",
                                            children: (0, a.jsx)(e3, {
                                                review: el,
                                                project: l,
                                                revealCard: er,
                                                onConjureIcon: () =>
                                                    (async function (e) {
                                                        (await eu(!1)) != null && (J(), e(l.id));
                                                    })(I),
                                            }),
                                        }),
                                        (0, a.jsx)(x.q, { id: "settings", children: (0, a.jsx)(e5, { review: el }) }),
                                    ],
                                }),
                            }),
                        ],
                    }),
                }),
                ep,
                (0, a.jsx)(u.H, {
                    leading: (0, a.jsxs)("div", {
                        className: s()(e4.wu, { [e4.JY]: "settings" === en }),
                        children: [
                            (0, a.jsx)("div", {
                                className: e4.G4,
                                children: (0, a.jsx)(f.$, {
                                    variant: "secondary",
                                    text: A.intl.string(A.t["ETE/oC"]),
                                    disabled: el.saving,
                                    onClick: J,
                                }),
                            }),
                            "settings" === en
                                ? (0, a.jsx)(j.Q, {
                                      variant: "secondary",
                                      text: A.intl.string(A.t["13/7kX"]),
                                      disabled: el.saving,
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
                                  disabled: null != el.nameError || el.saving,
                                  autoFocus: !1,
                                  onClick: () => em("settings"),
                              }
                            : {
                                  variant: "primary",
                                  text: n.label,
                                  loading: el.saving,
                                  disabled: eg,
                                  autoFocus: !1,
                                  onClick: async function (e) {
                                      e.detail > 1 ||
                                          "settings" !== ei ||
                                          (await (async function () {
                                              var e, a;
                                              let i, s;
                                              if ((await eu(!0)) !== !0) return;
                                              let { placement: r } = el;
                                              (null != r &&
                                                  null != S.A.getPending(l.id) &&
                                                  ((e = l.id),
                                                  (a = r.draft),
                                                  (s =
                                                      null != (i = k.A.getPublishStatus(e)) &&
                                                      (0, L.lE)(i.publishState) &&
                                                      null != i.views &&
                                                      !(0, R.T)(i.views, a)),
                                                  w.h.dispatch({
                                                      type: "CONJURE_PENDING_VIEW_PLACEMENT_SET",
                                                      projectId: e,
                                                      placement: s
                                                          ? null
                                                          : { activity: a.activity, voiceChannel: a.voiceChannel },
                                                  })),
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
