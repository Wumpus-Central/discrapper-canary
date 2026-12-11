l.d(n, { default: () => ne });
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
    m = l(858899),
    h = l(866665),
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
var I = l(260498),
    w = l(959508),
    E = l(73153),
    P = l(722701),
    S = l(811587),
    k = l(505807),
    L = l(868193),
    R = l(738604),
    T = l(495273),
    _ = l(317525),
    G = l(71393),
    U = l(576705),
    F = l(287809),
    D = l(961553),
    z = l(838117),
    M = l(233470),
    W = l(426035),
    V = l(277085),
    $ = l(29790),
    O = l(734057);
function q(e, n, l) {
    return { ...e, appChannels: e.appChannels.flatMap((e) => (e.key === n ? (l(e) ?? []) : e)) };
}
l(647193);
var Y = l(814662),
    B = l(984782);
let Q = [];
var X = l(621709),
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
    em = l(515718),
    eh = l(688954),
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
function eI(e) {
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
        [p, h] = i.useState(!1),
        g = i.useRef(null),
        v = i.useRef(null),
        x = i.useCallback(() => h(!1), []);
    return (0, a.jsxs)(a.Fragment, {
        children: [
            (0, a.jsx)(ev.Y, {
                targetElementRef: g,
                shouldShow: p,
                onRequestClose: x,
                position: "bottom",
                align: u,
                animation: ev.Y.Animation.NONE,
                renderPopout: (e) => {
                    let { closePopout: l } = e;
                    return (0, a.jsxs)(ex.W, {
                        navId: n,
                        "aria-label": t,
                        onClose: l,
                        onSelect: l,
                        children: [
                            (0, a.jsx)(ef.Dr, {
                                id: `${n}-upload`,
                                label: y.intl.string(y.t["MsUY/S"]),
                                iconLeft: ej.UploadIcon,
                                leadingAccessory: { type: "icon", icon: ej.UploadIcon },
                                action: () => {
                                    (x(), v.current?.activateUploadDialogue());
                                },
                            }),
                            (0, a.jsx)(ef.Dr, {
                                id: `${n}-conjure`,
                                label: y.intl.string(C.default.vrKnie),
                                iconLeft: eb.MagicWandIcon,
                                leadingAccessory: { type: "icon", icon: eb.MagicWandIcon },
                                action: () => {
                                    (x(), r());
                                },
                            }),
                            null != c
                                ? (0, a.jsx)(ef.Dr, {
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
                children: () => (0, a.jsx)("div", { ref: g, className: o, children: d(() => h((e) => !e)) }),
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
                onFileSizeError: () => (0, m.P0)({ text: y.intl.string(C.default.ZTAAMc), variant: "critical" }),
                "aria-hidden": !0,
            }),
        ],
    });
}
function ew(e) {
    let { projectId: n, coverURL: l, className: t, onUpload: c, onConjure: u, onScreenshot: d } = e,
        p = (0, r.bG)([I.Ay], () => {
            let e = I.Ay.getProject(n);
            return null != e && (0, I.jf)(e) && I.Ay.getIntegrationStatus(n)?.has_activity === !0;
        }),
        [h, g] = i.useState(!1),
        v = i.useCallback(async () => {
            g(!0);
            try {
                let e = await (async function (e) {
                    let n = await (0, eg.jb)(e),
                        l = await (0, eh.h)(e, "/agent/cover-screenshot", null == n ? {} : { query: { id: n } });
                    if (404 === l.status) return null;
                    if (!l.ok) throw Error(`cover screenshot failed (${l.status})`);
                    return (0, em.We)(await l.blob());
                })(n);
                null != e ? d(e) : (0, m.P0)({ text: y.intl.string(C.default.KW9Lbz), variant: "critical" });
            } catch {
                (0, m.P0)({ text: y.intl.string(C.default["/SoEe4"]), variant: "critical" });
            } finally {
                g(!1);
            }
        }, [n, d]),
        x = y.intl.string(null != l ? C.default.hWGi2y : C.default.HX14dX),
        f = h
            ? (0, a.jsx)("span", {
                  className: eA.FG,
                  children: (0, a.jsx)(eo.y, { type: eo.t.SPINNING_CIRCLE_SIMPLE }),
              })
            : null;
    return (0, a.jsx)(eI, {
        navId: "conjure-app-cover",
        label: x,
        onUpload: c,
        onConjure: u,
        onScreenshot: p ? v : void 0,
        targetClassName: eA.zt,
        align: "right",
        children: (e) =>
            null != l
                ? (0, a.jsxs)(eu.D, {
                      className: s()(t, eA.cV),
                      "aria-label": x,
                      "aria-haspopup": "menu",
                      "aria-busy": h,
                      onClick: h ? void 0 : e,
                      children: [
                          (0, a.jsx)("img", { className: eA.N4, src: l, alt: "" }),
                          (0, a.jsx)("span", {
                              className: eA.E7,
                              "aria-hidden": !0,
                              children: (0, a.jsx)(ed.ImagePlusIcon, { size: "md", color: "currentColor" }),
                          }),
                          f,
                      ],
                  })
                : (0, a.jsx)(eu.D, {
                      className: s()(t, eA.cV, eA.bl),
                      "aria-haspopup": "menu",
                      "aria-busy": h,
                      onClick: h ? void 0 : e,
                      children: h
                          ? f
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
                                        children: x,
                                    }),
                                ],
                            }),
                  }),
    });
}
function eE(e) {
    let { iconURL: n, onUpload: l, onConjure: i, fill: t = !1 } = e;
    return (0, a.jsx)("div", {
        className: s()(eA.My, { [eA.GS]: t }),
        children: (0, a.jsx)(eI, {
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
    eF = l(559106),
    eD = l(715482),
    ez = l(885574),
    eM = l(981161);
function eW(e) {
    let { label: n, labelId: l, info: i, children: t } = e;
    return (0, a.jsxs)("div", {
        className: eM.nM,
        children: [
            (0, a.jsxs)("div", {
                className: eM.Pf,
                children: [
                    (0, a.jsx)(o.E, {
                        id: l,
                        variant: "body-sm/medium",
                        color: "text-subtle",
                        "aria-hidden": null == l,
                        children: n,
                    }),
                    null != i
                        ? (0, a.jsx)(h.m, {
                              text: i,
                              asContainer: !0,
                              ariaHidden: !0,
                              children: (0, a.jsx)(eF.vN, {
                                  children: (0, a.jsx)("span", {
                                      className: eM.pq,
                                      role: "img",
                                      "aria-label": i,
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
            t,
        ],
    });
}
function eV(e) {
    let {
            navId: n,
            label: l,
            info: t,
            options: s,
            value: r,
            onChange: c,
            readOnly: u = !1,
            valueUnknown: d = !1,
            disabled: p,
        } = e,
        [m, h] = i.useState(!1),
        g = i.useRef(null);
    function v() {
        (m && g.current?.focus({ preventScroll: !0 }), h(!1));
    }
    let x = i.useId(),
        f = i.useId(),
        j = s.find((e) => e.value === r);
    if (null == j && !d) return null;
    let b = u || p;
    return (0, a.jsx)(eW, {
        label: l,
        labelId: x,
        info: t,
        children: (0, a.jsx)(ev.Y, {
            targetElementRef: g,
            shouldShow: m && !b,
            onRequestClose: v,
            position: "bottom",
            align: "right",
            animation: ev.Y.Animation.NONE,
            renderPopout: (e) => {
                let { closePopout: i } = e;
                return (0, a.jsx)(ex.W, {
                    navId: n,
                    "aria-label": l,
                    onClose: i,
                    onSelect: i,
                    children: s.map((e) =>
                        (0, a.jsx)(
                            ef.iD,
                            {
                                id: `${n}-${e.id}`,
                                group: n,
                                label: e.label,
                                checked: e.value === r,
                                action: () => {
                                    (v(), c(e.value));
                                },
                            },
                            e.id,
                        ),
                    ),
                });
            },
            children: (e, n) => {
                let { onClick: l, ...i } = e,
                    { isShown: t } = n;
                return (0, a.jsx)(eF.vN, {
                    children: (0, a.jsxs)("button", {
                        ...i,
                        ref: g,
                        type: "button",
                        className: eM.hZ,
                        "aria-labelledby": `${x} ${f}`,
                        "aria-haspopup": "menu",
                        "aria-expanded": t,
                        disabled: b,
                        onClick: () => h((e) => !e),
                        children: [
                            (0, a.jsx)(o.E, {
                                id: f,
                                tag: "span",
                                variant: "body-sm/medium",
                                color: "none",
                                lineClamp: 1,
                                children: j?.label,
                            }),
                            u
                                ? null
                                : (0, a.jsx)(eD.ChevronLargeDownIcon, {
                                      size: "xs",
                                      color: "currentColor",
                                      className: eM.ai,
                                  }),
                        ],
                    }),
                });
            },
        }),
    });
}
function e$(e) {
    let { remix: n, disabled: l } = e,
        { options: t, value: s, setValue: r, canChange: u, loading: d, loadFailed: p, reload: m } = n,
        h = i.useMemo(() => t.map((e) => ({ id: e.value, label: e.label, value: e.value })), [t]);
    return null != s || d || p
        ? (0, a.jsxs)(a.Fragment, {
              children: [
                  (0, a.jsx)(eV, {
                      navId: "conjure-publish-remix",
                      label: y.intl.string(C.default["Z/NFcQ"]),
                      info: y.intl.string(C.default["PuID+v"]),
                      options: h,
                      value: s,
                      valueUnknown: null == s,
                      onChange: r,
                      readOnly: !u,
                      disabled: l,
                  }),
                  p
                      ? (0, a.jsxs)(c.B, {
                            direction: "horizontal",
                            gap: 8,
                            align: "center",
                            children: [
                                (0, a.jsx)(o.E, {
                                    variant: "body-sm/normal",
                                    color: "text-feedback-critical",
                                    children: y.intl.string(C.default["0e9nOP"]),
                                }),
                                (0, a.jsx)(f.$, {
                                    variant: "secondary",
                                    size: "sm",
                                    text: y.intl.string(y.t["5911Lb"]),
                                    disabled: l,
                                    onClick: m,
                                }),
                            ],
                        })
                      : null,
              ],
          })
        : null;
}
var eO = l(78921),
    eq = l(229171);
let eY = { screen_capture: eS.ScreenIcon, connect_user_to_voice: ek.VoiceNormalIcon };
function eB(e) {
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
                                          eK,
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
                                          eZ,
                                          {
                                              icon:
                                                  "app_channel" === e.icon && e.creates && l?.isPrivate
                                                      ? eL.AppsLockIcon
                                                      : eO.P[e.icon],
                                              label: e.label,
                                              isNew: e.isNew,
                                              trailing: null != i ? (0, a.jsx)(eX, { ...i }) : null,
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
                                  (0, a.jsx)(eZ, { icon: eR.ShieldIcon, label: e }, e),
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
                                  (0, a.jsx)(eZ, { icon: eY[e], label: y.intl.string(B.sP[e]) }, e),
                              ),
                          }),
                      ],
                  })
                : null,
            (0, a.jsxs)("div", {
                className: eq.W0,
                children: [
                    null == t && u
                        ? (0, a.jsx)(eQ, {
                              label: y.intl.string(C.default.Ibrgwj),
                              checked: l?.isPrivate === !0,
                              onChange: l?.setPrivate,
                              disabled: n.saving || null == l,
                          })
                        : null,
                    (0, a.jsx)(e$, { remix: n.remix, disabled: n.saving }),
                ],
            }),
        ],
    });
}
function eQ(e) {
    let { label: n, info: l, checked: i, onChange: t, disabled: s } = e;
    return (0, a.jsx)(eW, {
        label: n,
        info: l,
        children: (0, a.jsx)(eT.d, { label: n, hideLabel: !0, checked: i, disabled: s, onChange: t }),
    });
}
function eX(e) {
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
function eK(e) {
    let { row: n, privateChoice: l, onAddAppChannel: i, disabled: t } = e;
    return n.missing
        ? (0, a.jsx)(eZ, {
              icon: eG.AppsIcon,
              label: y.intl.formatToPlainString(C.default.qRfT8T, { view: n.name }),
              invalid: !0,
              detail: n.channels.map((e) => `#${e}`).join(", "),
          })
        : 0 === n.appChannels.length
          ? (0, a.jsx)(eZ, {
                icon: eG.AppsIcon,
                label: n.name,
                status: null != i ? void 0 : n.status,
                trailing:
                    null != i
                        ? (0, a.jsx)(f.$, {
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
                        eZ,
                        {
                            icon: n?.checked ? eL.AppsLockIcon : eG.AppsIcon,
                            label: e.name,
                            kind: y.intl.string(C.default.xI4N6Q),
                            isNew: e.creates,
                            trailing: null != n ? (0, a.jsx)(eX, { ...n }) : null,
                        },
                        e.key,
                    );
                }),
            });
}
function eZ(e) {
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
var eH = l(701750);
let eJ = ["profile", "settings"];
function e0(e) {
    return 1 - (1 - e) ** 3;
}
function e1(e, n) {
    return "settings" === e ? y.intl.string(C.default.Ob7znG) : y.intl.string(n ? C.default.Jozt2g : C.default.bf78Om);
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
            className: eH.wx,
            children: [
                (0, a.jsx)("div", {
                    className: eH.Ci,
                    "aria-hidden": !0,
                    children: eJ.map((e, n) => (0, a.jsx)("span", { className: n === s ? eH.eY : eH.PM }, e)),
                }),
                (0, a.jsxs)("div", {
                    ref: t,
                    className: eH.Lv,
                    tabIndex: -1,
                    children: [
                        (0, a.jsx)(H.A, {
                            children: y.intl.formatToPlainString(C.default.rkQv0y, { step: s + 1, count: eJ.length }),
                        }),
                        (0, a.jsx)("div", {
                            className: eH.YC,
                            children: eJ.map((e) =>
                                (0, a.jsxs)(
                                    "div",
                                    {
                                        className: e === n ? eH.DD : eH.pu,
                                        children: [
                                            (0, a.jsx)(J.D, {
                                                variant: "heading-lg/medium",
                                                color: "text-strong",
                                                children: e1(e, l),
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
function e2(e) {
    let { review: n, project: l, revealCard: t, onConjureIcon: s, onConjureCover: r } = e,
        { identity: c } = n,
        { reducedMotion: u } = i.useContext(ee.C),
        d = t || u.enabled,
        [p, m] = i.useState(d),
        { spin: h } = (0, en.z)(
            {
                spin: +!!d,
                delay: 150,
                config: { duration: 800, easing: e0 },
                onRest: (e) => {
                    1 === e.value.spin && m(!0);
                },
            },
            "respect-motion-settings",
        ),
        { fade: g } = (0, en.z)({ fade: +!!d, delay: 150, config: { duration: 300 } }, "respect-motion-settings"),
        { owner: v } = (0, ei.A)(l, !0),
        { setScreenshotCover: x } = c,
        f = i.useCallback(
            (e) => {
                (x(e), el.O.announce(y.intl.string(C.default.eQFG7M), "polite"));
            },
            [x],
        ),
        j = y.intl.string(C.default.knevPu),
        b = y.intl.string(C.default.ynaGa1),
        N = n.editable
            ? (0, a.jsx)(eE, { fill: !0, iconURL: c.iconURL, onUpload: c.setIcon, onConjure: s })
            : null != c.iconURL
              ? (0, a.jsx)("img", { alt: "", src: c.iconURL, className: eH.Kk })
              : (0, a.jsx)(ec.A, {
                    applicationId: l.preview_application_id ?? l.application_id,
                    name: n.name,
                    glyphSize: 20,
                    className: eH.oL,
                }),
        A = n.editable
            ? (0, a.jsx)("div", {
                  className: eH.uE,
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
        I = n.editable
            ? (0, a.jsx)("div", {
                  className: eH.uE,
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
                    className: eH.h_,
                    variant: "body-sm/normal",
                    color: "text-subtle",
                    children: c.description,
                })
              : null;
    return (0, a.jsxs)("div", {
        className: eH.Du,
        children: [
            n.managedCopy ? (0, a.jsx)(er.A, { projectId: n.projectId }) : null,
            (0, a.jsx)("div", {
                className: eH.cW,
                children: (0, a.jsx)(Z.animated.div, {
                    className: eH.zW,
                    inert: !p,
                    style: {
                        opacity: g,
                        transform: h.to((e) => `rotateY(${(e - 1) * 360}deg) scale(${0.9 + 0.1 * e})`),
                    },
                    children: (0, a.jsx)(es.A, {
                        projectId: l.id,
                        coverURL: c.coverURL,
                        renderCover: n.editable
                            ? (e) =>
                                  (0, a.jsx)(ew, {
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
                        footer: null != v ? (0, a.jsx)(et.A, { creator: v, guildId: l.guild_id ?? null }) : null,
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
    let { review: n } = e;
    return (0, a.jsx)("div", { className: eH.Du, children: (0, a.jsx)(eB, { review: n }) });
}
var e7 = l(315629),
    e8 = l(516521),
    e4 = l(99235);
function e9(e) {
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
                    className: e4.Bi,
                    children: [
                        (0, a.jsx)("div", {
                            className: e4.Ob,
                            "aria-hidden": !0,
                            children: (0, a.jsx)(e7.h, { ref: c, color: "blue", className: e4.ys }),
                        }),
                        (0, a.jsx)(e8.Ch, {
                            ref: t,
                            className: e4.XG,
                            disableFocusRingScope: !0,
                            children: (0, a.jsxs)("div", {
                                className: e4.Qs,
                                children: [l, (0, a.jsx)("div", { ref: r })],
                            }),
                        }),
                    ],
                }),
                (0, a.jsx)("div", { className: s()(e4.Rv, { [e4.a0]: o }), "aria-hidden": !0 }),
            ],
        })
    );
}
var e6 = l(787032);
function ne(e) {
    let { projectId: n, publishOptions: l, entryPoint: t, savingRef: s, transitionState: c, onClose: o } = e,
        u = (0, R.Ay)(n, l),
        d = (0, r.bG)([I.Ay], () => I.Ay.getProject(n), [n]);
    return (i.useEffect(() => {
        (null == d || null == u) && o();
    }, [d, u, o]),
    null == d || null == u)
        ? null
        : (0, a.jsx)(nn, { project: d, publish: u, entryPoint: t, savingRef: s, transitionState: c, onClose: o });
}
function nn(e) {
    let { project: n, publish: l, entryPoint: t, savingRef: b, transitionState: R, onClose: Z } = e,
        H = (function (e, n) {
            var l;
            let a = (0, D.A)(e.id),
                t = (0, z.AJ)(e.id),
                s = ((l = e.id), (0, r.bG)([P.A], () => P.A.getPublishStatus(l)?.previewDevicePermissions ?? Q)),
                c = (function (e) {
                    let n = (0, X.A)(e),
                        [l, a] = i.useState(null),
                        { project: t, mode: s, canChange: r, changeMode: c } = n,
                        o = i.useCallback(() => (null != l && l !== s && r ? c(l) : Promise.resolve(!0)), [l, s, r, c]);
                    return {
                        options: n.options,
                        value: l ?? s,
                        setValue: a,
                        canChange: r && !n.changing,
                        loading: null != t && null == s && !n.loadFailed,
                        loadFailed: n.loadFailed && null == s,
                        reload: n.reload,
                        save: o,
                    };
                })(e.id),
                o = (0, r.bG)([P.A], () => P.A.getPublishStatus(e.id), [e.id]),
                [u, d] = i.useState(e.name),
                [p, m] = i.useState(!1),
                [h, g] = i.useState(!1),
                v = (0, I.PV)(e),
                x = u.trim(),
                f = v ? (0, V.p)(x) : null,
                j = "guild" === e.install_scope,
                b = (0, r.bG)([I.Ay], () => I.Ay.getIntegrationStatus(e.id), [e.id]),
                N = (0, Y.Zu)(b),
                A = (0, r.bG)(
                    [G.A, _.A, U.A],
                    () => {
                        let l = j && null != n ? G.A.getGuild(n) : null;
                        return null != l && null != N && U.A.can(K.xBc.MANAGE_GUILD, l) ? (0, W.sD)(e, l, N) : null;
                    },
                    [j, n, N, e],
                ),
                E = i.useMemo(() => (null == A ? [] : (0, Y.PR)(A)), [A]),
                k = (0, B.a1)(e, o, A),
                L = (0, r.bG)([w.A], () => w.A.getPending(e.id), [e.id]),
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
                        let l = (0, $.$0)(e, {
                            personal: t,
                            live: s,
                            channelName: (e) => o[e],
                            buildAppChannels: n?.previewAppChannels,
                        });
                        return t ? l : (0, $.mT)(l, e);
                    }
                    function d(e) {
                        return null == l ? e : { ...e, activity: l.activity, voiceChannel: t ? null : l.voiceChannel };
                    }
                    let [p, m] = i.useState(() => (null == a ? null : u(a))),
                        [h, g] = i.useState(() => (null == p ? null : d(p)));
                    if (null == h && null != a) {
                        let e = u(a);
                        (m(e), g(d(e)));
                    }
                    let v = a?.views,
                        x = i.useMemo(() => (null == h || null == v ? null : (0, $.RX)(h, v)), [h, v]),
                        f = i.useCallback((e) => g((n) => (null == n ? n : e(n))), []);
                    if (null == h || null == p || null == a || null == v || null == x) return null;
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
                        A = new Set(a.viewsWithoutAppChannel ?? []),
                        I = p.appChannels.filter((e) => {
                            let { existing: n } = e;
                            return null == n;
                        }).length,
                        w = h.appChannels.filter((e) => {
                            let { existing: n } = e;
                            return null == n;
                        }).length,
                        E = A.size > 0 ? 5 - I + w : h.appChannels.length,
                        P = E >= 5 ? A : new Set(),
                        k = v.filter((e) => P.has(e.id) && !h.appChannels.some((n) => n.view === e.id));
                    return {
                        views: v,
                        personal: t,
                        draft: h,
                        rows: (0, $.zw)(h, v, c ?? [], P),
                        setLaunchable: (e) => f((n) => ({ ...n, activity: e ? (0, $.k5)("activity", p, v) : null })),
                        setPinnableInVoice: (e) =>
                            f((n) => ({ ...n, voiceChannel: e && !t ? (0, $.k5)("voice_channel", p, v) : null })),
                        surfaceChoices: (e) => [
                            { value: null, label: y.intl.string(C.default.tkc5qm), missing: !1 },
                            ...b(e),
                        ],
                        channelChoices: (e) => b(e),
                        setActivity: (e) => f((n) => ({ ...n, activity: e })),
                        setVoiceChannel: (e) => f((n) => ({ ...n, voiceChannel: e })),
                        addAppChannel: () => f((e) => (0, $.fG)(e, v)),
                        addAppChannelForView: (e) => f((n) => (0, $.vI)(n, v, e)),
                        removeAppChannel: (e) => f((n) => q(n, e, () => null)),
                        renameAppChannel: (e, n) => f((l) => q(l, e, (e) => ({ ...e, name: n }))),
                        setAppChannelView: (e, n) => f((l) => q(l, e, (e) => ({ ...e, view: n }))),
                        createdAppChannels: (0, $.aN)(h, c ?? []),
                        setAppChannelPrivate: (e, n) => f((l) => q(l, e, (e) => ({ ...e, private: n }))),
                        canAddAppChannel: !t && v.length > 0 && E < 5,
                        hasExistingAppChannel: h.appChannels.some((e) => {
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
                        wire: (0, $.OT)(h, p, { live: s, placed: a.placed, mounted: c ?? [] }),
                    };
                })(e, o, L),
                Z = null != R,
                H = i.useMemo(() => {
                    let n = (0, B.Dy)(e, o, k);
                    return Z ? (0, B.Ig)(n) : n;
                }, [e, o, k, Z]),
                J = o?.views?.mounts.appChannels,
                ee = null == R ? H.filter((e) => e.creates).length : (0, $.F7)(R.draft, J ?? []),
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
                et = (0, r.bG)([F.default], () => F.default.getCurrentUser());
            return {
                projectId: e.id,
                reason: k,
                personal: "user" === e.install_scope,
                editable: v,
                managedCopy: t,
                identity: a,
                name: u,
                setName: d,
                nameError: f,
                includes: H,
                placement: R,
                appChannelsPrivate: ea && null == R ? { isPrivate: h, setPrivate: g, shared: ee > 1 } : null,
                placedChannelsPrivate:
                    ea && null != R && R.createdAppChannels.length > 0
                        ? { channels: R.createdAppChannels, setPrivate: R.setAppChannelPrivate }
                        : null,
                appChannelsPrivateDenied: en && !ea,
                devicePermissions: s,
                botPermissions: E,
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
                    if (p || (null != f && !i)) return !1;
                    let t = null == f;
                    m(!0);
                    try {
                        if (
                            (v &&
                                ((t && x !== e.name) || a.changed) &&
                                (await (0, M.CW)(e.id, { ...a.changes, ...(t ? { name: x } : {}) })),
                            !(await c.save()))
                        )
                            throw Error("Saving who can make a copy failed");
                        return (l && null != A && (await (0, M.rj)(e.id, A)), !0);
                    } finally {
                        m(!1);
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
                e ? er((0, L.E)(n)) : (0, m.P0)({ text: y.intl.string(C.default.Fi7boI), variant: "critical" }), !1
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
        em = l.disabled || null != H.nameError || H.placement?.blocked === !0;
    return (0, a.jsx)(u.d, {
        transitionState: R,
        onClose: Z,
        dismissable: !H.saving,
        size: "md",
        "aria-label": e1(J, H.personal),
        children: (0, a.jsxs)("div", {
            className: e6.gY,
            children: [
                (0, a.jsx)("div", {
                    className: e6.AS,
                    children: (0, a.jsx)(h.m, {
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
                (0, a.jsx)(e9, {
                    handleRef: ea,
                    children: (0, a.jsxs)("div", {
                        className: e6.S8,
                        children: [
                            (0, a.jsx)(e5, { step: J, personal: H.personal }),
                            (0, a.jsx)("div", {
                                className: e6.hP,
                                children: (0, a.jsxs)(x.t, {
                                    activeSlide: J,
                                    width: "100%",
                                    centered: !1,
                                    shouldUseMediaQueriesForSizing: !0,
                                    slideWrapperClassName: e6.M6,
                                    onSlideReady: el,
                                    children: [
                                        (0, a.jsx)(x.q, {
                                            id: "profile",
                                            children: (0, a.jsx)(e2, {
                                                review: H,
                                                project: n,
                                                revealCard: ei,
                                                onConjureIcon: () => eo(A),
                                                onConjureCover: () => eo(N),
                                            }),
                                        }),
                                        (0, a.jsx)(x.q, { id: "settings", children: (0, a.jsx)(e3, { review: H }) }),
                                    ],
                                }),
                            }),
                        ],
                    }),
                }),
                ep,
                (0, a.jsx)(d.H, {
                    leading: (0, a.jsxs)("div", {
                        className: s()(e6.wu, { [e6.JY]: "settings" === J }),
                        children: [
                            (0, a.jsx)("div", {
                                className: e6.G4,
                                children: (0, a.jsx)(f.$, {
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
                                  disabled: em,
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
                                                  null != w.A.getPending(n.id) &&
                                                  ((e = n.id),
                                                  (a = r.draft),
                                                  (s =
                                                      null != (i = P.A.getPublishStatus(e)) &&
                                                      (0, S.lE)(i.publishState) &&
                                                      null != i.views &&
                                                      !(0, k.T)(i.views, a)),
                                                  E.h.dispatch({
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
