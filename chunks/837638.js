l.d(n, { default: () => e6 });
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
    h = l(858899),
    p = l(866665),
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
function I(e) {
    return (0, b.dv)(e, y.intl.string(C.default["hOg/Uu"]));
}
var A = l(260498),
    E = l(959508),
    w = l(912561),
    P = l(868193),
    k = l(738604),
    S = l(495273),
    L = l(317525),
    R = l(71393),
    G = l(576705),
    D = l(287809),
    F = l(961553),
    U = l(838117),
    _ = l(233470),
    T = l(426035),
    z = l(277085),
    M = l(29790),
    W = l(782909),
    $ = l(722701),
    V = l(814662),
    Y = l(984782);
let B = [];
var O = l(621709),
    q = l(652215),
    Q = l(156150),
    X = l(140735),
    H = l(534514),
    K = l(844222),
    Z = l(717421),
    J = l(765178),
    ee = l(34011),
    en = l(631030),
    el = l(827656),
    ea = l(635100),
    ei = l(407431);
l(951178);
var et = l(104299),
    es = l(289873),
    er = l(939249),
    ec = l(750943),
    eo = l(307301),
    ed = l(515718),
    eu = l(688954),
    em = l(463660),
    eh = l(265872),
    ep = l(165862),
    eg = l(477782),
    ev = l(95635),
    ex = l(152367),
    ef = l(191023),
    ej = l(946274),
    eb = l(535466),
    eC = l(502914);
function ey(e) {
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
        [m, p] = i.useState(!1),
        g = i.useRef(null),
        v = i.useRef(null),
        x = i.useCallback(() => p(!1), []);
    return (0, a.jsxs)(a.Fragment, {
        children: [
            (0, a.jsx)(eh.Y, {
                targetElementRef: g,
                shouldShow: m,
                onRequestClose: x,
                position: "bottom",
                align: d,
                animation: eh.Y.Animation.NONE,
                renderPopout: (e) => {
                    let { closePopout: l } = e;
                    return (0, a.jsxs)(ep.W, {
                        navId: n,
                        "aria-label": t,
                        onClose: l,
                        onSelect: l,
                        children: [
                            (0, a.jsx)(eg.Dr, {
                                id: `${n}-upload`,
                                label: y.intl.string(y.t["MsUY/S"]),
                                iconLeft: ev.UploadIcon,
                                leadingAccessory: { type: "icon", icon: ev.UploadIcon },
                                action: () => {
                                    (x(), v.current?.activateUploadDialogue());
                                },
                            }),
                            (0, a.jsx)(eg.Dr, {
                                id: `${n}-conjure`,
                                label: y.intl.string(C.default.vrKnie),
                                iconLeft: ex.MagicWandIcon,
                                leadingAccessory: { type: "icon", icon: ex.MagicWandIcon },
                                action: () => {
                                    (x(), r());
                                },
                            }),
                            null != c
                                ? (0, a.jsx)(eg.Dr, {
                                      id: `${n}-screenshot`,
                                      label: y.intl.string(C.default.oNaz83),
                                      iconLeft: ef.ImageIcon,
                                      leadingAccessory: { type: "icon", icon: ef.ImageIcon },
                                      action: () => {
                                          (x(), c());
                                      },
                                  })
                                : null,
                        ],
                    });
                },
                children: () => (0, a.jsx)("div", { ref: g, className: o, children: u(() => p((e) => !e)) }),
            }),
            (0, a.jsx)(ej.Ay, {
                ref: v,
                className: eC.Fg,
                multiple: !1,
                filters: [{ name: y.intl.string(y.t["Sp2NF+"]), extensions: eb.En }],
                maxFileSizeBytes: eb.Q0,
                onChange: (e, n) => {
                    eb.tr.has(n.type)
                        ? s(e)
                        : (async function () {
                              let { openUploadError: e } = await Promise.resolve().then(l.bind(l, 23658));
                              e({ title: y.intl.string(y.t["0egKg3"]), help: y.intl.string(C.default.TWrjpi) });
                          })();
                },
                onFileSizeError: () => (0, h.P0)({ text: y.intl.string(C.default.ZTAAMc), variant: "critical" }),
                "aria-hidden": !0,
            }),
        ],
    });
}
function eN(e) {
    let { projectId: n, coverURL: l, className: t, onUpload: c, onConjure: d, onScreenshot: u } = e,
        m = (0, r.bG)([A.Ay], () => {
            let e = A.Ay.getProject(n);
            return null != e && (0, A.jf)(e) && A.Ay.getIntegrationStatus(n)?.has_activity === !0;
        }),
        [p, g] = i.useState(!1),
        v = i.useCallback(async () => {
            g(!0);
            try {
                let e = await (async function (e) {
                    let n = await (0, em.jb)(e),
                        l = await (0, eu.h)(e, "/agent/cover-screenshot", null == n ? {} : { query: { id: n } });
                    if (404 === l.status) return null;
                    if (!l.ok) throw Error(`cover screenshot failed (${l.status})`);
                    return (0, ed.We)(await l.blob());
                })(n);
                null != e ? u(e) : (0, h.P0)({ text: y.intl.string(C.default.KW9Lbz), variant: "critical" });
            } catch {
                (0, h.P0)({ text: y.intl.string(C.default["/SoEe4"]), variant: "critical" });
            } finally {
                g(!1);
            }
        }, [n, u]),
        x = y.intl.string(null != l ? C.default.hWGi2y : C.default.HX14dX),
        f = p
            ? (0, a.jsx)("span", {
                  className: eC.FG,
                  children: (0, a.jsx)(es.y, { type: es.t.SPINNING_CIRCLE_SIMPLE }),
              })
            : null;
    return (0, a.jsx)(ey, {
        navId: "conjure-app-cover",
        label: x,
        onUpload: c,
        onConjure: d,
        onScreenshot: m ? v : void 0,
        targetClassName: eC.zt,
        align: "right",
        children: (e) =>
            null != l
                ? (0, a.jsxs)(er.D, {
                      className: s()(t, eC.cV),
                      "aria-label": x,
                      "aria-haspopup": "menu",
                      "aria-busy": p,
                      onClick: p ? void 0 : e,
                      children: [
                          (0, a.jsx)("img", { className: eC.N4, src: l, alt: "" }),
                          (0, a.jsx)("span", {
                              className: eC.E7,
                              "aria-hidden": !0,
                              children: (0, a.jsx)(ec.ImagePlusIcon, { size: "md", color: "currentColor" }),
                          }),
                          f,
                      ],
                  })
                : (0, a.jsx)(er.D, {
                      className: s()(t, eC.cV, eC.bl),
                      "aria-haspopup": "menu",
                      "aria-busy": p,
                      onClick: p ? void 0 : e,
                      children: p
                          ? f
                          : (0, a.jsxs)("span", {
                                className: eC.HF,
                                children: [
                                    (0, a.jsx)(eo.PlusSmallIcon, {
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
function eI(e) {
    let { iconURL: n, onUpload: l, onConjure: i, fill: t = !1 } = e;
    return (0, a.jsx)("div", {
        className: s()(eC.My, { [eC.GS]: t }),
        children: (0, a.jsx)(ey, {
            navId: "conjure-app-icon",
            label: y.intl.string(y.t["6yrpFR"]),
            onUpload: l,
            onConjure: i,
            targetClassName: eC.aC,
            children: (e) => (0, a.jsx)(eA, { iconURL: n, onClick: e }),
        }),
    });
}
function eA(e) {
    let { iconURL: n, onClick: l } = e;
    return null != n
        ? (0, a.jsxs)(er.D, {
              className: eC.gb,
              "aria-label": y.intl.string(y.t["6yrpFR"]),
              "aria-haspopup": "menu",
              onClick: l,
              children: [
                  (0, a.jsx)("img", { className: eC.Dp, src: n, alt: "" }),
                  (0, a.jsx)("span", {
                      className: eC.E7,
                      "aria-hidden": !0,
                      children: (0, a.jsx)(ec.ImagePlusIcon, { size: "xs", color: "currentColor" }),
                  }),
              ],
          })
        : (0, a.jsx)(er.D, {
              className: s()(eC.gb, eC.YX),
              "aria-label": y.intl.string(y.t["MsUY/S"]),
              "aria-haspopup": "menu",
              onClick: l,
              children: (0, a.jsx)(ec.ImagePlusIcon, { size: "md", color: "currentColor" }),
          });
}
var eE = l(31300),
    ew = l(983851),
    eP = l(901117),
    ek = l(231483),
    eS = l(143129),
    eL = l(150934),
    eR = l(323384),
    eG = l(805251),
    eD = l(559106),
    eF = l(715482),
    eU = l(885574),
    e_ = l(981161);
function eT(e) {
    let { label: n, labelId: l, info: i, children: t } = e;
    return (0, a.jsxs)("div", {
        className: e_.nM,
        children: [
            (0, a.jsxs)("div", {
                className: e_.Pf,
                children: [
                    (0, a.jsx)(o.E, {
                        id: l,
                        variant: "body-sm/medium",
                        color: "text-subtle",
                        "aria-hidden": null == l,
                        children: n,
                    }),
                    null != i
                        ? (0, a.jsx)(p.m, {
                              text: i,
                              asContainer: !0,
                              ariaHidden: !0,
                              children: (0, a.jsx)(eD.vN, {
                                  children: (0, a.jsx)("span", {
                                      className: e_.pq,
                                      role: "img",
                                      "aria-label": i,
                                      tabIndex: 0,
                                      children: (0, a.jsx)(eU.CircleInformationIcon, {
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
function ez(e) {
    let {
            navId: n,
            label: l,
            info: t,
            options: s,
            value: r,
            onChange: c,
            readOnly: d = !1,
            valueUnknown: u = !1,
            disabled: m,
        } = e,
        [h, p] = i.useState(!1),
        g = i.useRef(null);
    function v() {
        (h && g.current?.focus({ preventScroll: !0 }), p(!1));
    }
    let x = i.useId(),
        f = i.useId(),
        j = s.find((e) => e.value === r);
    if (null == j && !u) return null;
    let b = d || m;
    return (0, a.jsx)(eT, {
        label: l,
        labelId: x,
        info: t,
        children: (0, a.jsx)(eh.Y, {
            targetElementRef: g,
            shouldShow: h && !b,
            onRequestClose: v,
            position: "bottom",
            align: "right",
            animation: eh.Y.Animation.NONE,
            renderPopout: (e) => {
                let { closePopout: i } = e;
                return (0, a.jsx)(ep.W, {
                    navId: n,
                    "aria-label": l,
                    onClose: i,
                    onSelect: i,
                    children: s.map((e) =>
                        (0, a.jsx)(
                            eg.iD,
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
                return (0, a.jsx)(eD.vN, {
                    children: (0, a.jsxs)("button", {
                        ...i,
                        ref: g,
                        type: "button",
                        className: e_.hZ,
                        "aria-labelledby": `${x} ${f}`,
                        "aria-haspopup": "menu",
                        "aria-expanded": t,
                        disabled: b,
                        onClick: () => p((e) => !e),
                        children: [
                            (0, a.jsx)(o.E, {
                                id: f,
                                tag: "span",
                                variant: "body-sm/medium",
                                color: "none",
                                lineClamp: 1,
                                children: j?.label,
                            }),
                            d
                                ? null
                                : (0, a.jsx)(eF.ChevronLargeDownIcon, {
                                      size: "xs",
                                      color: "currentColor",
                                      className: e_.ai,
                                  }),
                        ],
                    }),
                });
            },
        }),
    });
}
function eM(e) {
    let { remix: n, disabled: l } = e,
        { options: t, value: s, setValue: r, canChange: d, loading: u, loadFailed: m, reload: h } = n,
        p = i.useMemo(() => t.map((e) => ({ id: e.value, label: e.label, value: e.value })), [t]);
    return null != s || u || m
        ? (0, a.jsxs)(a.Fragment, {
              children: [
                  (0, a.jsx)(ez, {
                      navId: "conjure-publish-remix",
                      label: y.intl.string(C.default["Z/NFcQ"]),
                      info: y.intl.string(C.default["PuID+v"]),
                      options: p,
                      value: s,
                      valueUnknown: null == s,
                      onChange: r,
                      readOnly: !d,
                      disabled: l,
                  }),
                  m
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
                                    onClick: h,
                                }),
                            ],
                        })
                      : null,
              ],
          })
        : null;
}
var eW = l(78921),
    e$ = l(229171);
let eV = { screen_capture: eE.ScreenIcon, connect_user_to_voice: ew.VoiceNormalIcon };
function eY(e) {
    let { review: n } = e,
        { appChannelsPrivate: l, placedChannelsPrivate: i, placement: t } = n,
        s = t?.rows ?? [],
        r = s.filter((e) => e.missing),
        c = null == t ? n.includes.filter((e) => e.creates).length : 0,
        d = l?.shared ?? (n.appChannelsPrivateDenied && c > 1);
    function u(e) {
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
                      className: e$.uW,
                      children: [
                          (0, a.jsx)(o.E, {
                              variant: "body-sm/medium",
                              color: "text-subtle",
                              children: y.intl.string(n.personal ? C.default.BqNMms : C.default.URZXGf),
                          }),
                          (0, a.jsxs)("ul", {
                              className: e$.Ge,
                              children: [
                                  s.map((e) =>
                                      (0, a.jsx)(
                                          eQ,
                                          {
                                              row: e,
                                              privateChoice: u,
                                              onAddAppChannel:
                                                  null != t &&
                                                  !t.personal &&
                                                  t.canAddAppChannel &&
                                                  "unplaced" === e.status
                                                      ? () => t.addAppChannelForView(e.view)
                                                      : void 0,
                                              disabled: n.saving,
                                          },
                                          `view:${e.view}`,
                                      ),
                                  ),
                                  n.includes.map((e) => {
                                      let i =
                                          !e.creates || null != t || d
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
                                                      ? eP.AppsLockIcon
                                                      : eW.P[e.icon],
                                              label: e.label,
                                              isNew: e.isNew,
                                              trailing: null != i ? (0, a.jsx)(eq, { ...i }) : null,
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
                      className: e$.uW,
                      children: [
                          (0, a.jsx)(o.E, {
                              variant: "body-sm/medium",
                              color: "text-subtle",
                              children: y.intl.string(C.default.pPFwQW),
                          }),
                          (0, a.jsx)("ul", {
                              className: e$.Ge,
                              children: n.botPermissions.map((e) =>
                                  (0, a.jsx)(eX, { icon: ek.ShieldIcon, label: e }, e),
                              ),
                          }),
                      ],
                  })
                : null,
            n.devicePermissions.length > 0
                ? (0, a.jsxs)("section", {
                      className: e$.uW,
                      children: [
                          (0, a.jsx)(o.E, {
                              variant: "body-sm/medium",
                              color: "text-subtle",
                              children: y.intl.string(C.default.LnqeFd),
                          }),
                          (0, a.jsx)("ul", {
                              className: e$.Ge,
                              children: n.devicePermissions.map((e) =>
                                  (0, a.jsx)(eX, { icon: eV[e], label: y.intl.string(Y.sP[e]) }, e),
                              ),
                          }),
                      ],
                  })
                : null,
            (0, a.jsxs)("div", {
                className: e$.W0,
                children: [
                    null == t && d
                        ? (0, a.jsx)(eO, {
                              label: y.intl.string(C.default.Ibrgwj),
                              checked: l?.isPrivate === !0,
                              onChange: l?.setPrivate,
                              disabled: n.saving || null == l,
                          })
                        : null,
                    null != t
                        ? (0, a.jsx)(eB, {
                              navId: "conjure-publish-launchable",
                              label: y.intl.string(C.default["v/8/7j"]),
                              info: y.intl.string(C.default.HueT9h),
                              placement: t,
                              view: t.draft.activity,
                              onView: t.setActivity,
                              onSwitch: t.setLaunchable,
                              disabled: n.saving,
                          })
                        : null,
                    null == t || t.personal
                        ? null
                        : (0, a.jsx)(eB, {
                              navId: "conjure-publish-pinnable",
                              label: y.intl.string(C.default.N2EkbR),
                              info: y.intl.string(C.default["7emJXn"]),
                              placement: t,
                              view: t.draft.voiceChannel,
                              onView: t.setVoiceChannel,
                              onSwitch: t.setPinnableInVoice,
                              disabled: n.saving,
                          }),
                    (0, a.jsx)(eM, { remix: n.remix, disabled: n.saving }),
                ],
            }),
        ],
    });
}
function eB(e) {
    let { navId: n, label: l, info: i, placement: t, view: s, onView: r, onSwitch: c, disabled: o } = e;
    if (t.views.length < 2) return (0, a.jsx)(eO, { label: l, info: i, checked: null != s, onChange: c, disabled: o });
    let d = [
        ...t
            .surfaceChoices(s)
            .filter((e) => null != e.value)
            .map((e) => ({ id: `view-${e.value}`, label: e.label, value: e.value })),
        { id: "off", label: y.intl.string(C.default.bcboiR), value: null },
    ];
    return (0, a.jsx)(ez, { navId: n, label: l, info: i, options: d, value: s, onChange: r, disabled: o });
}
function eO(e) {
    let { label: n, info: l, checked: i, onChange: t, disabled: s } = e;
    return (0, a.jsx)(eT, {
        label: n,
        info: l,
        children: (0, a.jsx)(eS.d, { label: n, hideLabel: !0, checked: i, disabled: s, onChange: t }),
    });
}
function eq(e) {
    let { checked: n, onChange: l, disabled: i } = e;
    return (0, a.jsx)("div", {
        className: e$.mr,
        children: (0, a.jsx)(eL.S, {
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
              icon: eR.AppsIcon,
              label: y.intl.formatToPlainString(C.default.qRfT8T, { view: n.name }),
              invalid: !0,
              detail: n.channels.map((e) => `#${e}`).join(", "),
          })
        : 0 === n.appChannels.length
          ? (0, a.jsx)(eX, {
                icon: eR.AppsIcon,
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
                        eX,
                        {
                            icon: n?.checked ? eP.AppsLockIcon : eR.AppsIcon,
                            label: e.name,
                            kind: y.intl.string(C.default.xI4N6Q),
                            isNew: e.creates,
                            trailing: null != n ? (0, a.jsx)(eq, { ...n }) : null,
                        },
                        e.key,
                    );
                }),
            });
}
function eX(e) {
    let { icon: n, label: l, isNew: i = !1, invalid: t = !1, kind: s, detail: r, status: c, trailing: d } = e;
    return (0, a.jsxs)("li", {
        className: e$.nM,
        children: [
            (0, a.jsx)(n, { size: "refresh_sm", color: "currentColor", className: e$.aL, "aria-hidden": !0 }),
            (0, a.jsx)("div", {
                className: e$.xZ,
                children: (0, a.jsx)(o.E, {
                    variant: "body-md/medium",
                    color: t ? "text-feedback-critical" : "text-default",
                    lineClamp: 1,
                    children: l,
                }),
            }),
            null != s
                ? (0, a.jsx)("div", {
                      className: e$.Ji,
                      children: (0, a.jsx)(o.E, { variant: "body-xs/normal", color: "text-subtle", children: s }),
                  })
                : null,
            null != r && "" !== r
                ? (0, a.jsx)("div", {
                      className: e$.qn,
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
                      className: e$.mA,
                      children: [
                          i ? (0, a.jsx)(eG.E, { type: "new", variant: "primary" }) : null,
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
let eK = ["profile", "settings"];
function eZ(e) {
    return 1 - (1 - e) ** 3;
}
function eJ(e, n) {
    return "settings" === e ? y.intl.string(C.default.Ob7znG) : y.intl.string(n ? C.default.Jozt2g : C.default.bf78Om);
}
function e0(e) {
    let { step: n, personal: l } = e,
        t = i.useRef(null),
        s = eK.indexOf(n);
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
                    children: eK.map((e, n) => (0, a.jsx)("span", { className: n === s ? eH.eY : eH.PM }, e)),
                }),
                (0, a.jsxs)("div", {
                    ref: t,
                    className: eH.Lv,
                    tabIndex: -1,
                    children: [
                        (0, a.jsx)(X.A, {
                            children: y.intl.formatToPlainString(C.default.rkQv0y, { step: s + 1, count: eK.length }),
                        }),
                        (0, a.jsx)("div", {
                            className: eH.YC,
                            children: eK.map((e) =>
                                (0, a.jsxs)(
                                    "div",
                                    {
                                        className: e === n ? eH.DD : eH.pu,
                                        children: [
                                            (0, a.jsx)(H.D, {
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
        { reducedMotion: d } = i.useContext(K.C),
        u = t || d.enabled,
        [m, h] = i.useState(u),
        { spin: p } = (0, Z.z)(
            {
                spin: +!!u,
                delay: 150,
                config: { duration: 800, easing: eZ },
                onRest: (e) => {
                    1 === e.value.spin && h(!0);
                },
            },
            "respect-motion-settings",
        ),
        { fade: g } = (0, Z.z)({ fade: +!!u, delay: 150, config: { duration: 300 } }, "respect-motion-settings"),
        { owner: v } = (0, en.A)(l, !0),
        { setScreenshotCover: x } = c,
        f = i.useCallback(
            (e) => {
                (x(e), J.O.announce(y.intl.string(C.default.eQFG7M), "polite"));
            },
            [x],
        ),
        j = y.intl.string(C.default.knevPu),
        b = y.intl.string(C.default.ynaGa1),
        N = n.editable
            ? (0, a.jsx)(eI, { fill: !0, iconURL: c.iconURL, onUpload: c.setIcon, onConjure: s })
            : null != c.iconURL
              ? (0, a.jsx)("img", { alt: "", src: c.iconURL, className: eH.Kk })
              : (0, a.jsx)(et.A, {
                    applicationId: l.preview_application_id ?? l.application_id,
                    name: n.name,
                    glyphSize: 20,
                    className: eH.oL,
                }),
        I = n.editable
            ? (0, a.jsx)("div", {
                  className: eH.uE,
                  children: (0, a.jsx)(ee.w, {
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
            : (0, a.jsx)(H.D, { variant: "heading-lg/medium", color: "text-strong", lineClamp: 1, children: n.name }),
        A = n.editable
            ? (0, a.jsx)("div", {
                  className: eH.uE,
                  children: (0, a.jsx)(ee.w, {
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
            n.managedCopy ? (0, a.jsx)(ei.A, { projectId: n.projectId }) : null,
            (0, a.jsx)("div", {
                className: eH.cW,
                children: (0, a.jsx)(Q.animated.div, {
                    className: eH.zW,
                    inert: !m,
                    style: {
                        opacity: g,
                        transform: p.to((e) => `rotateY(${(e - 1) * 360}deg) scale(${0.9 + 0.1 * e})`),
                    },
                    children: (0, a.jsx)(ea.A, {
                        projectId: l.id,
                        coverURL: c.coverURL,
                        renderCover: n.editable
                            ? (e) =>
                                  (0, a.jsx)(eN, {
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
                        name: I,
                        description: A,
                        footer: null != v ? (0, a.jsx)(el.A, { creator: v, guildId: l.guild_id ?? null }) : null,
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
function e2(e) {
    let { review: n } = e;
    return (0, a.jsx)("div", { className: eH.Du, children: (0, a.jsx)(eY, { review: n }) });
}
var e3 = l(315629),
    e5 = l(516521),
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
                            children: (0, a.jsx)(e3.h, { ref: c, color: "blue", className: e7.ys }),
                        }),
                        (0, a.jsx)(e5.Ch, {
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
var e9 = l(787032);
function e6(e) {
    let { projectId: n, publishOptions: l, entryPoint: t, savingRef: s, transitionState: c, onClose: o } = e,
        d = (0, k.Ay)(n, l),
        u = (0, r.bG)([A.Ay], () => A.Ay.getProject(n), [n]);
    return (i.useEffect(() => {
        (null == u || null == d) && o();
    }, [u, d, o]),
    null == u || null == d)
        ? null
        : (0, a.jsx)(e4, { project: u, publish: d, entryPoint: t, savingRef: s, transitionState: c, onClose: o });
}
function e4(e) {
    let { project: n, publish: l, entryPoint: t, savingRef: b, transitionState: k, onClose: Q } = e,
        X = (function (e, n) {
            var l;
            let a = (0, F.A)(e.id),
                t = (0, U.AJ)(e.id),
                s = ((l = e.id), (0, r.bG)([$.A], () => $.A.getPublishStatus(l)?.previewDevicePermissions ?? B)),
                c = (function (e) {
                    let n = (0, O.A)(e),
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
                o = (0, r.bG)([$.A], () => $.A.getPublishStatus(e.id), [e.id]),
                [d, u] = i.useState(e.name),
                [m, h] = i.useState(!1),
                [p, g] = i.useState(!1),
                v = (0, A.PV)(e),
                x = d.trim(),
                f = v ? (0, z.p)(x) : null,
                j = "guild" === e.install_scope,
                b = (0, r.bG)([A.Ay], () => A.Ay.getIntegrationStatus(e.id), [e.id]),
                C = (0, V.Zu)(b),
                y = (0, r.bG)(
                    [R.A, L.A, G.A],
                    () => {
                        let l = j && null != n ? R.A.getGuild(n) : null;
                        return null != l && null != C && G.A.can(q.xBc.MANAGE_GUILD, l) ? (0, T.sD)(e, l, C) : null;
                    },
                    [j, n, C, e],
                ),
                N = i.useMemo(() => (null == y ? [] : (0, V.PR)(y)), [y]),
                I = (0, Y.a1)(e, o, y),
                w = (0, r.bG)([E.A], () => E.A.getPending(e.id), [e.id]),
                P = (0, W.A)(e, o, w),
                k = null != P,
                Q = i.useMemo(() => {
                    let n = (0, Y.Dy)(e, o, I);
                    return k ? (0, Y.Ig)(n) : n;
                }, [e, o, I, k]),
                X = o?.views?.mounts.appChannels,
                H = null == P ? Q.filter((e) => e.creates).length : (0, M.F7)(P.draft, X ?? []),
                K = H > 0 && "guild" === e.install_scope && e.guild_id === n,
                Z = v && K ? n : null,
                J = (0, r.bG)(
                    [R.A, G.A],
                    () => {
                        let e = null == Z ? null : R.A.getGuild(Z);
                        return (
                            null != e &&
                            G.A.can(q.xBc.MANAGE_CHANNELS, e) &&
                            (0, S.n0)(q.rbe.GUILD_APP, G.A.can(q.xBc.VIEW_CHANNEL, e), G.A.can(q.xBc.CONNECT, e))
                        );
                    },
                    [Z],
                ),
                ee = (0, r.bG)([R.A], () => (null == n ? null : R.A.getGuild(n)), [n]),
                en = (0, r.bG)([D.default], () => D.default.getCurrentUser());
            return {
                projectId: e.id,
                reason: I,
                personal: "user" === e.install_scope,
                editable: v,
                managedCopy: t,
                identity: a,
                name: d,
                setName: u,
                nameError: f,
                includes: Q,
                placement: P,
                appChannelsPrivate: J && null == P ? { isPrivate: p, setPrivate: g, shared: H > 1 } : null,
                placedChannelsPrivate:
                    J && null != P && P.createdAppChannels.length > 0
                        ? { channels: P.createdAppChannels, setPrivate: P.setAppChannelPrivate }
                        : null,
                appChannelsPrivateDenied: K && !J,
                devicePermissions: s,
                botPermissions: N,
                remix: c,
                destination:
                    "user" === e.install_scope
                        ? null != en
                            ? { type: "account", user: en }
                            : null
                        : null != ee
                          ? { type: "server", guild: ee }
                          : null,
                saving: m,
                save: async function (n) {
                    let { publishing: l, skipInvalidName: i = !1 } = n;
                    if (m || (null != f && !i)) return !1;
                    let t = null == f;
                    h(!0);
                    try {
                        if (
                            (v &&
                                ((t && x !== e.name) || a.changed) &&
                                (await (0, _.CW)(e.id, { ...a.changes, ...(t ? { name: x } : {}) })),
                            !(await c.save()))
                        )
                            throw Error("Saving who can make a copy failed");
                        return (l && null != y && (await (0, _.rj)(e.id, y)), !0);
                    } finally {
                        h(!1);
                    }
                },
            };
        })(n, l.guildId),
        [H, K] = i.useState("profile"),
        [Z, J] = i.useState("profile"),
        ee = i.useRef(null),
        [en, el] = i.useState(!1);
    i.useEffect(() => {
        k === m.ip.ENTERED && el(!0);
    }, [k]);
    let [ea, ei] = i.useState(null);
    async function et(e) {
        if (b.current) return null;
        (ei(null), (b.current = !0));
        try {
            return await X.save({ publishing: e, skipInvalidName: !e });
        } catch (n) {
            return (
                e ? ei((0, P.E)(n)) : (0, h.P0)({ text: y.intl.string(C.default.Fi7boI), variant: "critical" }), !1
            );
        } finally {
            b.current = !1;
        }
    }
    async function es(e) {
        (await et(!1)) != null && (Q(), e(n.id));
    }
    function er(e) {
        (K(e), J(null), ee.current?.scrollToTop());
    }
    i.useEffect(() => {
        ei(null);
    }, [X.name, X.identity?.iconURL, X.identity?.description, X.identity?.coverURL, X.remix?.value]);
    let ec = ea ?? l.failure,
        eo =
            null != ec
                ? (0, a.jsx)(c.B, {
                      fullWidth: !1,
                      padding: { top: 8, right: 24, bottom: 0, left: 24 },
                      children: (0, a.jsx)(o.E, {
                          variant: "body-sm/normal",
                          color: "text-feedback-critical",
                          role: "alert",
                          children: ec,
                      }),
                  })
                : null,
        ed = l.disabled || null != X.nameError || X.placement?.blocked === !0;
    return (0, a.jsx)(d.d, {
        transitionState: k,
        onClose: Q,
        dismissable: !X.saving,
        size: "md",
        "aria-label": eJ(H, X.personal),
        children: (0, a.jsxs)("div", {
            className: e9.gY,
            children: [
                (0, a.jsx)("div", {
                    className: e9.AS,
                    children: (0, a.jsx)(p.m, {
                        text: y.intl.string(y.t.cpT0Cq),
                        children: (0, a.jsx)(g.K, {
                            icon: v.XLargeIcon,
                            variant: "icon-only",
                            size: "sm",
                            "aria-label": y.intl.string(y.t.cpT0Cq),
                            disabled: X.saving,
                            onClick: Q,
                        }),
                    }),
                }),
                (0, a.jsx)(e8, {
                    handleRef: ee,
                    children: (0, a.jsxs)("div", {
                        className: e9.S8,
                        children: [
                            (0, a.jsx)(e0, { step: H, personal: X.personal }),
                            (0, a.jsx)("div", {
                                className: e9.hP,
                                children: (0, a.jsxs)(x.t, {
                                    activeSlide: H,
                                    width: "100%",
                                    centered: !1,
                                    shouldUseMediaQueriesForSizing: !0,
                                    slideWrapperClassName: e9.M6,
                                    onSlideReady: J,
                                    children: [
                                        (0, a.jsx)(x.q, {
                                            id: "profile",
                                            children: (0, a.jsx)(e1, {
                                                review: X,
                                                project: n,
                                                revealCard: en,
                                                onConjureIcon: () => es(I),
                                                onConjureCover: () => es(N),
                                            }),
                                        }),
                                        (0, a.jsx)(x.q, { id: "settings", children: (0, a.jsx)(e2, { review: X }) }),
                                    ],
                                }),
                            }),
                        ],
                    }),
                }),
                eo,
                (0, a.jsx)(u.H, {
                    leading: (0, a.jsxs)("div", {
                        className: s()(e9.wu, { [e9.JY]: "settings" === H }),
                        children: [
                            (0, a.jsx)("div", {
                                className: e9.G4,
                                children: (0, a.jsx)(f.$, {
                                    variant: "secondary",
                                    text: y.intl.string(y.t["ETE/oC"]),
                                    disabled: X.saving,
                                    onClick: Q,
                                }),
                            }),
                            "settings" === H
                                ? (0, a.jsx)(j.Q, {
                                      variant: "secondary",
                                      text: y.intl.string(y.t["13/7kX"]),
                                      disabled: X.saving,
                                      onClick: () => er("profile"),
                                  })
                                : null,
                        ],
                    }),
                    actions: [
                        "profile" === H
                            ? {
                                  variant: "primary",
                                  text: y.intl.string(y.t.PDTjLN),
                                  disabled: null != X.nameError || X.saving,
                                  autoFocus: !1,
                                  onClick: () => er("settings"),
                              }
                            : {
                                  variant: "primary",
                                  text: y.intl.string(C.default["120EFN"]),
                                  loading: X.saving,
                                  disabled: ed,
                                  autoFocus: !1,
                                  onClick: async function (e) {
                                      e.detail > 1 ||
                                          "settings" !== Z ||
                                          (await (async function () {
                                              if ((await et(!0)) !== !0) return;
                                              let { placement: e } = X;
                                              (null != e && null != E.A.getPending(n.id) && (0, w.O)(n.id, e.draft),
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
                                                      })(X),
                                                  ),
                                                  Q());
                                          })());
                                  },
                              },
                    ],
                }),
            ],
        }),
    });
}
