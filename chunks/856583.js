l.d(n, { default: () => e1 });
var i = l(477900),
    a = l(582128),
    t = l(503698),
    s = l.n(t),
    r = l(156150),
    o = l(855986),
    c = l(331322),
    d = l(834730),
    u = l(234103),
    m = l(696208),
    h = l(717421),
    g = l(231723),
    x = l(858899),
    p = l(866665),
    v = l(408278),
    f = l(972213),
    j = l(43990),
    b = l(123292),
    N = l(765671),
    C = l(540665),
    y = l(258576),
    I = l(792996);
function A(e) {
    return (0, C.dv)(e, I.intl.string(y.default.tMXUiV));
}
function E(e) {
    return (0, C.dv)(e, I.intl.string(y.default["hOg/Uu"]));
}
var w = l(260498),
    P = l(959508),
    S = l(912561),
    k = l(868193),
    L = l(738604),
    R = l(495273),
    U = l(317525),
    D = l(71393),
    G = l(576705),
    F = l(287809),
    T = l(961553),
    _ = l(838117),
    z = l(233470),
    M = l(426035),
    W = l(277085),
    $ = l(29790),
    V = l(782909),
    Y = l(722701),
    O = l(814662),
    B = l(984782);
let X = [];
var q = l(621709),
    Q = l(652215),
    H = l(140735),
    Z = l(534514),
    J = l(844222),
    K = l(34011),
    ee = l(631030),
    en = l(827656),
    el = l(635100),
    ei = l(407431);
l(951178);
var ea = l(104299),
    et = l(939249),
    es = l(750943),
    er = l(307301),
    eo = l(265872),
    ec = l(165862),
    ed = l(477782),
    eu = l(95635),
    em = l(152367),
    eh = l(946274),
    eg = l(535466),
    ex = l(502914);
function ep(e) {
    let { navId: n, label: t, onUpload: s, onConjure: r, targetClassName: o, align: c = "left", children: d } = e,
        [u, m] = a.useState(!1),
        h = a.useRef(null),
        g = a.useRef(null),
        p = a.useCallback(() => m(!1), []);
    return (0, i.jsxs)(i.Fragment, {
        children: [
            (0, i.jsx)(eo.Y, {
                targetElementRef: h,
                shouldShow: u,
                onRequestClose: p,
                position: "bottom",
                align: c,
                animation: eo.Y.Animation.NONE,
                renderPopout: (e) => {
                    let { closePopout: l } = e;
                    return (0, i.jsxs)(ec.W, {
                        navId: n,
                        "aria-label": t,
                        onClose: l,
                        onSelect: l,
                        children: [
                            (0, i.jsx)(ed.Dr, {
                                id: `${n}-upload`,
                                label: I.intl.string(I.t["MsUY/S"]),
                                iconLeft: eu.UploadIcon,
                                leadingAccessory: { type: "icon", icon: eu.UploadIcon },
                                action: () => {
                                    (p(), g.current?.activateUploadDialogue());
                                },
                            }),
                            (0, i.jsx)(ed.Dr, {
                                id: `${n}-conjure`,
                                label: I.intl.string(y.default.vrKnie),
                                iconLeft: em.MagicWandIcon,
                                leadingAccessory: { type: "icon", icon: em.MagicWandIcon },
                                action: () => {
                                    (p(), r());
                                },
                            }),
                        ],
                    });
                },
                children: () => (0, i.jsx)("div", { ref: h, className: o, children: d(() => m((e) => !e)) }),
            }),
            (0, i.jsx)(eh.Ay, {
                ref: g,
                className: ex.Fg,
                multiple: !1,
                filters: [{ name: I.intl.string(I.t["Sp2NF+"]), extensions: eg.En }],
                maxFileSizeBytes: eg.Q0,
                onChange: (e, n) => {
                    eg.tr.has(n.type)
                        ? s(e)
                        : (async function () {
                              let { openUploadError: e } = await Promise.resolve().then(l.bind(l, 23658));
                              e({ title: I.intl.string(I.t["0egKg3"]), help: I.intl.string(y.default.TWrjpi) });
                          })();
                },
                onFileSizeError: () => (0, x.P0)({ text: I.intl.string(y.default.ZTAAMc), variant: "critical" }),
                "aria-hidden": !0,
            }),
        ],
    });
}
function ev(e) {
    let { coverURL: n, className: l, onUpload: a, onConjure: t } = e,
        r = I.intl.string(null != n ? y.default.hWGi2y : y.default.HX14dX);
    return (0, i.jsx)(ep, {
        navId: "conjure-app-cover",
        label: r,
        onUpload: a,
        onConjure: t,
        targetClassName: ex.zt,
        align: "right",
        children: (e) =>
            null != n
                ? (0, i.jsxs)(et.D, {
                      className: s()(l, ex.cV),
                      "aria-label": r,
                      "aria-haspopup": "menu",
                      onClick: e,
                      children: [
                          (0, i.jsx)("img", { className: ex.N4, src: n, alt: "" }),
                          (0, i.jsx)("span", {
                              className: ex.E7,
                              "aria-hidden": !0,
                              children: (0, i.jsx)(es.ImagePlusIcon, { size: "md", color: "currentColor" }),
                          }),
                      ],
                  })
                : (0, i.jsx)(et.D, {
                      className: s()(l, ex.cV, ex.bl),
                      "aria-haspopup": "menu",
                      onClick: e,
                      children: (0, i.jsxs)("span", {
                          className: ex.HF,
                          children: [
                              (0, i.jsx)(er.PlusSmallIcon, { size: "sm", color: "currentColor", "aria-hidden": !0 }),
                              (0, i.jsx)(d.E, { tag: "span", variant: "body-md/medium", color: "none", children: r }),
                          ],
                      }),
                  }),
    });
}
function ef(e) {
    let { iconURL: n, onUpload: l, onConjure: a, fill: t = !1 } = e;
    return (0, i.jsx)("div", {
        className: s()(ex.My, { [ex.GS]: t }),
        children: (0, i.jsx)(ep, {
            navId: "conjure-app-icon",
            label: I.intl.string(I.t["6yrpFR"]),
            onUpload: l,
            onConjure: a,
            targetClassName: ex.aC,
            children: (e) => (0, i.jsx)(ej, { iconURL: n, onClick: e }),
        }),
    });
}
function ej(e) {
    let { iconURL: n, onClick: l } = e;
    return null != n
        ? (0, i.jsxs)(et.D, {
              className: ex.gb,
              "aria-label": I.intl.string(I.t["6yrpFR"]),
              "aria-haspopup": "menu",
              onClick: l,
              children: [
                  (0, i.jsx)("img", { className: ex.Dp, src: n, alt: "" }),
                  (0, i.jsx)("span", {
                      className: ex.E7,
                      "aria-hidden": !0,
                      children: (0, i.jsx)(es.ImagePlusIcon, { size: "xs", color: "currentColor" }),
                  }),
              ],
          })
        : (0, i.jsx)(et.D, {
              className: s()(ex.gb, ex.YX),
              "aria-label": I.intl.string(I.t["MsUY/S"]),
              "aria-haspopup": "menu",
              onClick: l,
              children: (0, i.jsx)(es.ImagePlusIcon, { size: "md", color: "currentColor" }),
          });
}
var eb = l(31300),
    eN = l(983851),
    eC = l(901117),
    ey = l(231483),
    eI = l(143129),
    eA = l(323384),
    eE = l(805251),
    ew = l(559106),
    eP = l(715482),
    eS = l(885574),
    ek = l(981161);
function eL(e) {
    let { label: n, labelId: l, info: a, children: t } = e;
    return (0, i.jsxs)("div", {
        className: ek.nM,
        children: [
            (0, i.jsxs)("div", {
                className: ek.Pf,
                children: [
                    (0, i.jsx)(d.E, {
                        id: l,
                        variant: "body-sm/medium",
                        color: "text-subtle",
                        "aria-hidden": null == l,
                        children: n,
                    }),
                    null != a
                        ? (0, i.jsx)(p.m, {
                              text: a,
                              asContainer: !0,
                              ariaHidden: !0,
                              children: (0, i.jsx)(ew.vN, {
                                  children: (0, i.jsx)("span", {
                                      className: ek.pq,
                                      role: "img",
                                      "aria-label": a,
                                      tabIndex: 0,
                                      children: (0, i.jsx)(eS.CircleInformationIcon, {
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
function eR(e) {
    let {
            navId: n,
            label: l,
            info: t,
            options: s,
            value: r,
            onChange: o,
            readOnly: c = !1,
            valueUnknown: u = !1,
            disabled: m,
        } = e,
        [h, g] = a.useState(!1),
        x = a.useRef(null);
    function p() {
        (h && x.current?.focus({ preventScroll: !0 }), g(!1));
    }
    let v = a.useId(),
        f = a.useId(),
        j = s.find((e) => e.value === r);
    if (null == j && !u) return null;
    let b = c || m;
    return (0, i.jsx)(eL, {
        label: l,
        labelId: v,
        info: t,
        children: (0, i.jsx)(eo.Y, {
            targetElementRef: x,
            shouldShow: h && !b,
            onRequestClose: p,
            position: "bottom",
            align: "right",
            animation: eo.Y.Animation.NONE,
            renderPopout: (e) => {
                let { closePopout: a } = e;
                return (0, i.jsx)(ec.W, {
                    navId: n,
                    "aria-label": l,
                    onClose: a,
                    onSelect: a,
                    children: s.map((e) =>
                        (0, i.jsx)(
                            ed.iD,
                            {
                                id: `${n}-${e.id}`,
                                group: n,
                                label: e.label,
                                checked: e.value === r,
                                action: () => {
                                    (p(), o(e.value));
                                },
                            },
                            e.id,
                        ),
                    ),
                });
            },
            children: (e, n) => {
                let { onClick: l, ...a } = e,
                    { isShown: t } = n;
                return (0, i.jsx)(ew.vN, {
                    children: (0, i.jsxs)("button", {
                        ...a,
                        ref: x,
                        type: "button",
                        className: ek.hZ,
                        "aria-labelledby": `${v} ${f}`,
                        "aria-haspopup": "menu",
                        "aria-expanded": t,
                        disabled: b,
                        onClick: () => g((e) => !e),
                        children: [
                            (0, i.jsx)(d.E, {
                                id: f,
                                tag: "span",
                                variant: "body-sm/medium",
                                color: "none",
                                lineClamp: 1,
                                children: j?.label,
                            }),
                            c
                                ? null
                                : (0, i.jsx)(eP.ChevronLargeDownIcon, {
                                      size: "xs",
                                      color: "currentColor",
                                      className: ek.ai,
                                  }),
                        ],
                    }),
                });
            },
        }),
    });
}
function eU(e) {
    let { remix: n, disabled: l } = e,
        { options: t, value: s, setValue: r, canChange: o, loading: u, loadFailed: m, reload: h } = n,
        g = a.useMemo(() => t.map((e) => ({ id: e.value, label: e.label, value: e.value })), [t]);
    return null != s || u || m
        ? (0, i.jsxs)(i.Fragment, {
              children: [
                  (0, i.jsx)(eR, {
                      navId: "conjure-publish-remix",
                      label: I.intl.string(y.default["Z/NFcQ"]),
                      info: I.intl.string(y.default["PuID+v"]),
                      options: g,
                      value: s,
                      valueUnknown: null == s,
                      onChange: r,
                      readOnly: !o,
                      disabled: l,
                  }),
                  m
                      ? (0, i.jsxs)(c.B, {
                            direction: "horizontal",
                            gap: 8,
                            align: "center",
                            children: [
                                (0, i.jsx)(d.E, {
                                    variant: "body-sm/normal",
                                    color: "text-feedback-critical",
                                    children: I.intl.string(y.default["0e9nOP"]),
                                }),
                                (0, i.jsx)(j.$, {
                                    variant: "secondary",
                                    size: "sm",
                                    text: I.intl.string(I.t["5911Lb"]),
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
var eD = l(78921),
    eG = l(229171);
let eF = { screen_capture: eb.ScreenIcon, connect_user_to_voice: eN.VoiceNormalIcon };
function eT(e) {
    let { review: n } = e,
        { appChannelsPrivate: l, placement: a } = n,
        t = a?.rows ?? [],
        s = t.filter((e) => e.missing);
    return (0, i.jsxs)(i.Fragment, {
        children: [
            t.length > 0 || n.includes.length > 0
                ? (0, i.jsxs)("section", {
                      className: eG.uW,
                      children: [
                          (0, i.jsx)(d.E, {
                              variant: "body-sm/medium",
                              color: "text-subtle",
                              children: I.intl.string(n.personal ? y.default.BqNMms : y.default.URZXGf),
                          }),
                          (0, i.jsxs)("ul", {
                              className: eG.Ge,
                              children: [
                                  t.map((e) => (0, i.jsx)(eM, { row: e }, `view:${e.view}`)),
                                  n.includes.map((e) =>
                                      (0, i.jsx)(
                                          eW,
                                          {
                                              icon:
                                                  "app_channel" === e.icon && e.creates && l?.isPrivate === !0
                                                      ? eC.AppsLockIcon
                                                      : eD.P[e.icon],
                                              label: e.label,
                                              isNew: e.isNew,
                                          },
                                          e.key,
                                      ),
                                  ),
                              ],
                          }),
                          s.length > 0
                              ? (0, i.jsx)(d.E, {
                                    variant: "body-sm/normal",
                                    color: "text-feedback-critical",
                                    role: "alert",
                                    children: I.intl.formatToPlainString(y.default.Z36A4Q, {
                                        views: s.map((e) => e.name).join(", "),
                                    }),
                                })
                              : null,
                          a?.unplacedNotice != null
                              ? (0, i.jsx)(d.E, {
                                    variant: "body-sm/normal",
                                    color: "text-feedback-warning",
                                    children: a.unplacedNotice,
                                })
                              : null,
                      ],
                  })
                : null,
            n.botPermissions.length > 0
                ? (0, i.jsxs)("section", {
                      className: eG.uW,
                      children: [
                          (0, i.jsx)(d.E, {
                              variant: "body-sm/medium",
                              color: "text-subtle",
                              children: I.intl.string(y.default.pPFwQW),
                          }),
                          (0, i.jsx)("ul", {
                              className: eG.Ge,
                              children: n.botPermissions.map((e) =>
                                  (0, i.jsx)(eW, { icon: ey.ShieldIcon, label: e }, e),
                              ),
                          }),
                      ],
                  })
                : null,
            n.devicePermissions.length > 0
                ? (0, i.jsxs)("section", {
                      className: eG.uW,
                      children: [
                          (0, i.jsx)(d.E, {
                              variant: "body-sm/medium",
                              color: "text-subtle",
                              children: I.intl.string(y.default.LnqeFd),
                          }),
                          (0, i.jsx)("ul", {
                              className: eG.Ge,
                              children: n.devicePermissions.map((e) =>
                                  (0, i.jsx)(eW, { icon: eF[e], label: I.intl.string(B.sP[e]) }, e),
                              ),
                          }),
                      ],
                  })
                : null,
            (0, i.jsxs)("div", {
                className: eG.W0,
                children: [
                    null != l || n.appChannelsPrivateDenied
                        ? (0, i.jsx)(ez, {
                              label: I.intl.string(y.default.Ibrgwj),
                              checked: l?.isPrivate === !0,
                              onChange: l?.setPrivate,
                              disabled: n.saving || null == l,
                          })
                        : null,
                    null != a
                        ? (0, i.jsx)(e_, {
                              navId: "conjure-publish-launchable",
                              label: I.intl.string(y.default["v/8/7j"]),
                              info: I.intl.string(y.default.HueT9h),
                              placement: a,
                              view: a.draft.activity,
                              onView: a.setActivity,
                              onSwitch: a.setLaunchable,
                              disabled: n.saving,
                          })
                        : null,
                    null == a || a.personal
                        ? null
                        : (0, i.jsx)(e_, {
                              navId: "conjure-publish-pinnable",
                              label: I.intl.string(y.default.N2EkbR),
                              info: I.intl.string(y.default["7emJXn"]),
                              placement: a,
                              view: a.draft.voiceChannel,
                              onView: a.setVoiceChannel,
                              onSwitch: a.setPinnableInVoice,
                              disabled: n.saving,
                          }),
                    (0, i.jsx)(eU, { remix: n.remix, disabled: n.saving }),
                ],
            }),
        ],
    });
}
function e_(e) {
    let { navId: n, label: l, info: a, placement: t, view: s, onView: r, onSwitch: o, disabled: c } = e;
    if (t.views.length < 2) return (0, i.jsx)(ez, { label: l, info: a, checked: null != s, onChange: o, disabled: c });
    let d = [
        ...t
            .surfaceChoices(s)
            .filter((e) => null != e.value)
            .map((e) => ({ id: `view-${e.value}`, label: e.label, value: e.value })),
        { id: "off", label: I.intl.string(y.default.bcboiR), value: null },
    ];
    return (0, i.jsx)(eR, { navId: n, label: l, info: a, options: d, value: s, onChange: r, disabled: c });
}
function ez(e) {
    let { label: n, info: l, checked: a, onChange: t, disabled: s } = e;
    return (0, i.jsx)(eL, {
        label: n,
        info: l,
        children: (0, i.jsx)(eI.d, { label: n, hideLabel: !0, checked: a, disabled: s, onChange: t }),
    });
}
function eM(e) {
    let { row: n } = e;
    return n.missing
        ? (0, i.jsx)(eW, {
              icon: eA.AppsIcon,
              label: I.intl.formatToPlainString(y.default.qRfT8T, { view: n.name }),
              invalid: !0,
              detail: n.channels.map((e) => `#${e}`).join(", "),
          })
        : 0 === n.channels.length
          ? (0, i.jsx)(eW, { icon: eA.AppsIcon, label: n.name })
          : (0, i.jsx)(eW, {
                icon: eA.AppsIcon,
                label: n.channels.join(", "),
                kind: I.intl.string(y.default.xI4N6Q),
                isNew: n.createsChannel,
            });
}
function eW(e) {
    let { icon: n, label: l, isNew: a = !1, invalid: t = !1, kind: s, detail: r } = e;
    return (0, i.jsxs)("li", {
        className: eG.nM,
        children: [
            (0, i.jsx)(n, { size: "refresh_sm", color: "currentColor", className: eG.aL, "aria-hidden": !0 }),
            (0, i.jsx)("div", {
                className: eG.xZ,
                children: (0, i.jsx)(d.E, {
                    variant: "body-md/medium",
                    color: t ? "text-feedback-critical" : "text-default",
                    lineClamp: 1,
                    children: l,
                }),
            }),
            null != s
                ? (0, i.jsx)("div", {
                      className: eG.Ji,
                      children: (0, i.jsx)(d.E, { variant: "body-xs/normal", color: "text-subtle", children: s }),
                  })
                : null,
            null != r && "" !== r
                ? (0, i.jsx)("div", {
                      className: eG.qn,
                      children: (0, i.jsx)(d.E, {
                          variant: "body-sm/normal",
                          color: "text-subtle",
                          lineClamp: 1,
                          children: r,
                      }),
                  })
                : null,
            a
                ? (0, i.jsx)("div", {
                      className: eG._V,
                      children: (0, i.jsx)(eE.E, { type: "new", variant: "primary" }),
                  })
                : null,
        ],
    });
}
var e$ = l(701750);
let eV = ["profile", "settings"];
function eY(e) {
    return 1 - (1 - e) ** 3;
}
function eO(e, n) {
    return "settings" === e ? I.intl.string(y.default.Ob7znG) : I.intl.string(n ? y.default.Jozt2g : y.default.bf78Om);
}
function eB(e) {
    let { step: n, personal: l } = e,
        t = a.useRef(null),
        s = eV.indexOf(n);
    return (
        a.useLayoutEffect(() => {
            t.current?.focus();
        }, []),
        a.useEffect(() => {
            "settings" === n && t.current?.focus();
        }, [n]),
        (0, i.jsxs)("div", {
            className: e$.wx,
            children: [
                (0, i.jsx)("div", {
                    className: e$.Ci,
                    "aria-hidden": !0,
                    children: eV.map((e, n) => (0, i.jsx)("span", { className: n === s ? e$.eY : e$.PM }, e)),
                }),
                (0, i.jsxs)("div", {
                    ref: t,
                    className: e$.Lv,
                    tabIndex: -1,
                    children: [
                        (0, i.jsx)(H.A, {
                            children: I.intl.formatToPlainString(y.default.rkQv0y, { step: s + 1, count: eV.length }),
                        }),
                        (0, i.jsx)("div", {
                            className: e$.YC,
                            children: eV.map((e) =>
                                (0, i.jsxs)(
                                    "div",
                                    {
                                        className: e === n ? e$.DD : e$.pu,
                                        children: [
                                            (0, i.jsx)(Z.D, {
                                                variant: "heading-lg/medium",
                                                color: "text-strong",
                                                children: eO(e, l),
                                            }),
                                            (0, i.jsx)(d.E, {
                                                variant: "body-sm/normal",
                                                color: "text-subtle",
                                                children:
                                                    "profile" === e
                                                        ? I.intl.string(y.default.YvPWQN)
                                                        : I.intl.string(l ? y.default.VML2cf : y.default.g5df3h),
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
function eX(e) {
    let { review: n, project: l, revealCard: t, onConjureIcon: s, onConjureCover: o } = e,
        { identity: c } = n,
        { reducedMotion: u } = a.useContext(J.C),
        m = t || u.enabled,
        [g, x] = a.useState(m),
        { spin: p } = (0, h.z)(
            {
                spin: +!!m,
                delay: 150,
                config: { duration: 800, easing: eY },
                onRest: (e) => {
                    1 === e.value.spin && x(!0);
                },
            },
            "respect-motion-settings",
        ),
        { fade: v } = (0, h.z)({ fade: +!!m, delay: 150, config: { duration: 300 } }, "respect-motion-settings"),
        { owner: f } = (0, ee.A)(l, !0),
        j = I.intl.string(y.default.knevPu),
        b = I.intl.string(y.default.ynaGa1),
        N = n.editable
            ? (0, i.jsx)(ef, { fill: !0, iconURL: c.iconURL, onUpload: c.setIcon, onConjure: s })
            : null != c.iconURL
              ? (0, i.jsx)("img", { alt: "", src: c.iconURL, className: e$.Kk })
              : (0, i.jsx)(ea.A, {
                    applicationId: l.preview_application_id ?? l.application_id,
                    name: n.name,
                    glyphSize: 20,
                    className: e$.oL,
                }),
        C = n.editable
            ? (0, i.jsx)("div", {
                  className: e$.uE,
                  children: (0, i.jsx)(K.w, {
                      label: j,
                      hideLabel: !0,
                      value: n.name,
                      onChange: n.setName,
                      placeholder: I.intl.string(y.default["BC/eIO"]),
                      error: n.nameError ?? void 0,
                      maxLength: 128,
                      disabled: n.saving,
                      autoComplete: "off",
                      paddingBlock: "md",
                      paddingInline: "sm",
                      textVariant: "heading-lg/medium",
                      preview: (e) =>
                          "" !== e
                              ? (0, i.jsx)(d.E, {
                                    tag: "span",
                                    variant: "heading-lg/medium",
                                    color: "text-strong",
                                    children: e,
                                })
                              : null,
                  }),
              })
            : (0, i.jsx)(Z.D, { variant: "heading-lg/medium", color: "text-strong", lineClamp: 1, children: n.name }),
        A = n.editable
            ? (0, i.jsx)("div", {
                  className: e$.uE,
                  children: (0, i.jsx)(K.w, {
                      label: b,
                      hideLabel: !0,
                      multiline: !0,
                      value: c.description,
                      onChange: c.setDescription,
                      placeholder: I.intl.string(y.default["I+3UTL"]),
                      maxLength: 400,
                      disabled: n.saving,
                      paddingBlock: "md",
                      paddingInline: "sm",
                      textVariant: "body-sm/normal",
                      preview: (e) =>
                          "" !== e
                              ? (0, i.jsx)(d.E, {
                                    tag: "span",
                                    variant: "body-sm/normal",
                                    color: "text-subtle",
                                    children: e,
                                })
                              : null,
                  }),
              })
            : "" !== c.description
              ? (0, i.jsx)(d.E, {
                    className: e$.h_,
                    variant: "body-sm/normal",
                    color: "text-subtle",
                    children: c.description,
                })
              : null;
    return (0, i.jsxs)("div", {
        className: e$.Du,
        children: [
            n.managedCopy ? (0, i.jsx)(ei.A, { projectId: n.projectId }) : null,
            (0, i.jsx)("div", {
                className: e$.cW,
                children: (0, i.jsx)(r.animated.div, {
                    className: e$.zW,
                    inert: !g,
                    style: {
                        opacity: v,
                        transform: p.to((e) => `rotateY(${(e - 1) * 360}deg) scale(${0.9 + 0.1 * e})`),
                    },
                    children: (0, i.jsx)(el.A, {
                        projectId: l.id,
                        coverURL: c.coverURL,
                        renderCover: n.editable
                            ? (e) =>
                                  (0, i.jsx)(ev, {
                                      coverURL: c.coverURL,
                                      className: e,
                                      onUpload: c.setCover,
                                      onConjure: o,
                                  })
                            : void 0,
                        previewTags: !0,
                        icon: N,
                        name: C,
                        description: A,
                        footer: null != f ? (0, i.jsx)(en.A, { creator: f, guildId: l.guild_id ?? null }) : null,
                    }),
                }),
            }),
        ],
    });
}
function eq(e) {
    let { review: n } = e;
    return (0, i.jsx)("div", { className: e$.Du, children: (0, i.jsx)(eT, { review: n }) });
}
var eQ = l(315629),
    eH = l(516521),
    eZ = l(99235);
function eJ(e) {
    let { handleRef: n, children: l } = e,
        t = a.useRef(null);
    a.useImperativeHandle(n, () => ({ scrollToTop: () => t.current?.scrollToTop() }), []);
    let r = a.useRef(null),
        o = a.useRef(null),
        [c, d] = a.useState(!1);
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
                n = o.current;
            if (null == e || null == n) return;
            let l = () => {
                n.style.transform = `translateY(${-e.scrollTop}px)`;
            };
            return (e.addEventListener("scroll", l, { passive: !0 }), () => e.removeEventListener("scroll", l));
        }, []),
        (0, i.jsxs)(i.Fragment, {
            children: [
                (0, i.jsxs)("div", {
                    className: eZ.Bi,
                    children: [
                        (0, i.jsx)("div", {
                            className: eZ.Ob,
                            "aria-hidden": !0,
                            children: (0, i.jsx)(eQ.h, { ref: o, color: "blue", className: eZ.ys }),
                        }),
                        (0, i.jsx)(eH.Ch, {
                            ref: t,
                            className: eZ.XG,
                            disableFocusRingScope: !0,
                            children: (0, i.jsxs)("div", {
                                className: eZ.Qs,
                                children: [l, (0, i.jsx)("div", { ref: r })],
                            }),
                        }),
                    ],
                }),
                (0, i.jsx)("div", { className: s()(eZ.Rv, { [eZ.a0]: c }), "aria-hidden": !0 }),
            ],
        })
    );
}
var eK = l(787032);
let e0 = { mass: 1, tension: 300, friction: 28, clamp: !0 };
function e1(e) {
    let { projectId: n, publishOptions: l, entryPoint: t, savingRef: s, transitionState: r, onClose: c } = e,
        d = (0, L.Ay)(n, l),
        u = (0, o.bG)([w.Ay], () => w.Ay.getProject(n), [n]);
    return (a.useEffect(() => {
        (null == u || null == d) && c();
    }, [u, d, c]),
    null == u || null == d)
        ? null
        : (0, i.jsx)(e2, { project: u, publish: d, entryPoint: t, savingRef: s, transitionState: r, onClose: c });
}
function e2(e) {
    let { project: n, publish: l, entryPoint: t, savingRef: C, transitionState: L, onClose: H } = e,
        Z = (function (e, n) {
            var l;
            let i = (0, T.A)(e.id),
                t = (0, _.AJ)(e.id),
                s = ((l = e.id), (0, o.bG)([Y.A], () => Y.A.getPublishStatus(l)?.previewDevicePermissions ?? X)),
                r = (function (e) {
                    let n = (0, q.A)(e),
                        [l, i] = a.useState(null),
                        { project: t, mode: s, canChange: r, changeMode: o } = n,
                        c = a.useCallback(() => (null != l && l !== s && r ? o(l) : Promise.resolve(!0)), [l, s, r, o]);
                    return {
                        options: n.options,
                        value: l ?? s,
                        setValue: i,
                        canChange: r && !n.changing,
                        loading: null != t && null == s && !n.loadFailed,
                        loadFailed: n.loadFailed && null == s,
                        reload: n.reload,
                        save: c,
                    };
                })(e.id),
                c = (0, o.bG)([Y.A], () => Y.A.getPublishStatus(e.id), [e.id]),
                [d, u] = a.useState(e.name),
                [m, h] = a.useState(!1),
                [g, x] = a.useState(!1),
                p = (0, w.PV)(e),
                v = d.trim(),
                f = p ? (0, W.p)(v) : null,
                j = "guild" === e.install_scope,
                b = (0, o.bG)([w.Ay], () => w.Ay.getIntegrationStatus(e.id), [e.id]),
                N = (0, O.Zu)(b),
                C = (0, o.bG)(
                    [D.A, U.A, G.A],
                    () => {
                        let l = j && null != n ? D.A.getGuild(n) : null;
                        return null != l && null != N && G.A.can(Q.xBc.MANAGE_GUILD, l) ? (0, M.sD)(e, l, N) : null;
                    },
                    [j, n, N, e],
                ),
                y = a.useMemo(() => (null == C ? [] : (0, O.PR)(C)), [C]),
                I = (0, B.a1)(e, c, C),
                A = (0, o.bG)([P.A], () => P.A.getPending(e.id), [e.id]),
                E = (0, V.A)(e, c, A),
                S = null != E,
                k = a.useMemo(() => {
                    let n = (0, B.Dy)(e, c, I);
                    return S ? (0, B.Ig)(n) : n;
                }, [e, c, I, S]),
                L = c?.views?.mounts.appChannels,
                H = null == E ? k.filter((e) => e.creates).length : (0, $.F7)(E.draft, L ?? []),
                Z = H > 0 && "guild" === e.install_scope && e.guild_id === n,
                J = p && Z ? n : null,
                K = (0, o.bG)(
                    [D.A, G.A],
                    () => {
                        let e = null == J ? null : D.A.getGuild(J);
                        return (
                            null != e &&
                            G.A.can(Q.xBc.MANAGE_CHANNELS, e) &&
                            (0, R.n0)(Q.rbe.GUILD_APP, G.A.can(Q.xBc.VIEW_CHANNEL, e), G.A.can(Q.xBc.CONNECT, e))
                        );
                    },
                    [J],
                ),
                ee = (0, o.bG)([D.A], () => (null == n ? null : D.A.getGuild(n)), [n]),
                en = (0, o.bG)([F.default], () => F.default.getCurrentUser());
            return {
                projectId: e.id,
                reason: I,
                personal: "user" === e.install_scope,
                editable: p,
                managedCopy: t,
                identity: i,
                name: d,
                setName: u,
                nameError: f,
                includes: k,
                placement: E,
                appChannelsPrivate: K ? { isPrivate: g, setPrivate: x, shared: null != E || H > 1 } : null,
                appChannelsPrivateDenied: Z && !K,
                devicePermissions: s,
                botPermissions: y,
                remix: r,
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
                    let { publishing: l, skipInvalidName: a = !1 } = n;
                    if (m || (null != f && !a)) return !1;
                    let t = null == f;
                    h(!0);
                    try {
                        if (
                            (p &&
                                ((t && v !== e.name) || i.changed) &&
                                (await (0, z.CW)(e.id, { ...i.changes, ...(t ? { name: v } : {}) })),
                            !(await r.save()))
                        )
                            throw Error("Saving who can make a copy failed");
                        return (l && null != C && (await (0, z.rj)(e.id, C)), !0);
                    } finally {
                        h(!1);
                    }
                },
            };
        })(n, l.guildId),
        [J, K] = a.useState("profile"),
        { position: ee } = (0, h.z)({ position: +("settings" === J), config: e0 }, "respect-motion-settings"),
        { ref: en, height: el } = (0, N.Ay)(),
        { ref: ei, height: ea } = (0, N.Ay)(),
        et = a.useRef(null),
        [es, er] = a.useState(!1);
    a.useEffect(() => {
        L === g.ip.ENTERED && er(!0);
    }, [L]);
    let [eo, ec] = a.useState(null);
    async function ed(e) {
        if (C.current) return null;
        (ec(null), (C.current = !0));
        try {
            return await Z.save({ publishing: e, skipInvalidName: !e });
        } catch (n) {
            return (
                e ? ec((0, k.E)(n)) : (0, x.P0)({ text: I.intl.string(y.default.Fi7boI), variant: "critical" }), !1
            );
        } finally {
            C.current = !1;
        }
    }
    async function eu(e) {
        (await ed(!1)) != null && (H(), e(n.id));
    }
    function em(e) {
        (K(e), et.current?.scrollToTop());
    }
    a.useEffect(() => {
        ec(null);
    }, [Z.name, Z.identity?.iconURL, Z.identity?.description, Z.identity?.coverURL, Z.remix?.value]);
    let eh = eo ?? l.failure,
        eg =
            null != eh
                ? (0, i.jsx)(c.B, {
                      fullWidth: !1,
                      padding: { top: 8, right: 24, bottom: 0, left: 24 },
                      children: (0, i.jsx)(d.E, {
                          variant: "body-sm/normal",
                          color: "text-feedback-critical",
                          role: "alert",
                          children: eh,
                      }),
                  })
                : null,
        ex = l.disabled || null != Z.nameError || Z.placement?.blocked === !0;
    return (0, i.jsx)(u.d, {
        transitionState: L,
        onClose: H,
        dismissable: !Z.saving,
        size: "md",
        "aria-label": eO(J, Z.personal),
        children: (0, i.jsxs)("div", {
            className: eK.gY,
            children: [
                (0, i.jsx)("div", {
                    className: eK.AS,
                    children: (0, i.jsx)(p.m, {
                        text: I.intl.string(I.t.cpT0Cq),
                        children: (0, i.jsx)(v.K, {
                            icon: f.XLargeIcon,
                            variant: "icon-only",
                            size: "sm",
                            "aria-label": I.intl.string(I.t.cpT0Cq),
                            disabled: Z.saving,
                            onClick: H,
                        }),
                    }),
                }),
                (0, i.jsx)(eJ, {
                    handleRef: et,
                    children: (0, i.jsxs)("div", {
                        className: eK.S8,
                        children: [
                            (0, i.jsx)(eB, { step: J, personal: Z.personal }),
                            (0, i.jsxs)(r.animated.div, {
                                className: eK.hP,
                                style: null != el && null != ea ? { height: ee.to((e) => el + (ea - el) * e) } : void 0,
                                children: [
                                    (0, i.jsx)(r.animated.div, {
                                        ref: en,
                                        className: eK.M6,
                                        inert: "profile" !== J,
                                        style: {
                                            transform: ee.to((e) => `translateX(${-(100 * e)}%)`),
                                            visibility: ee.to((e) => (e < 1 ? "visible" : "hidden")),
                                        },
                                        children: (0, i.jsx)(eX, {
                                            review: Z,
                                            project: n,
                                            revealCard: es,
                                            onConjureIcon: () => eu(E),
                                            onConjureCover: () => eu(A),
                                        }),
                                    }),
                                    (0, i.jsx)(r.animated.div, {
                                        ref: ei,
                                        className: eK.M6,
                                        inert: "settings" !== J,
                                        style: {
                                            transform: ee.to((e) => `translateX(${(1 - e) * 100}%)`),
                                            visibility: ee.to((e) => (e > 0 ? "visible" : "hidden")),
                                        },
                                        children: (0, i.jsx)(eq, { review: Z }),
                                    }),
                                ],
                            }),
                        ],
                    }),
                }),
                eg,
                (0, i.jsx)(m.H, {
                    leading: (0, i.jsxs)("div", {
                        className: s()(eK.wu, { [eK.JY]: "settings" === J }),
                        children: [
                            (0, i.jsx)("div", {
                                className: eK.G4,
                                children: (0, i.jsx)(j.$, {
                                    variant: "secondary",
                                    text: I.intl.string(I.t["ETE/oC"]),
                                    disabled: Z.saving,
                                    onClick: H,
                                }),
                            }),
                            "settings" === J
                                ? (0, i.jsx)(b.Q, {
                                      variant: "secondary",
                                      text: I.intl.string(I.t["13/7kX"]),
                                      disabled: Z.saving,
                                      onClick: () => em("profile"),
                                  })
                                : null,
                        ],
                    }),
                    actions: [
                        "profile" === J
                            ? {
                                  variant: "primary",
                                  text: I.intl.string(I.t.PDTjLN),
                                  disabled: null != Z.nameError || Z.saving,
                                  autoFocus: !1,
                                  onClick: () => em("settings"),
                              }
                            : {
                                  variant: "primary",
                                  text: I.intl.string(y.default["120EFN"]),
                                  loading: Z.saving,
                                  disabled: ex,
                                  autoFocus: !1,
                                  onClick: async function (e) {
                                      e.detail > 1 ||
                                          1 > ee.get() ||
                                          (await (async function () {
                                              if ((await ed(!0)) !== !0) return;
                                              let { placement: e } = Z;
                                              (null != e && null != P.A.getPending(n.id) && (0, S.O)(n.id, e.draft),
                                                  l.run(
                                                      t,
                                                      (function (e) {
                                                          let { appChannelsPrivate: n, placement: l } = e;
                                                          return {
                                                              appChannelsPrivate: n?.isPrivate === !0,
                                                              ...(l?.wire != null ? { viewMounts: l.wire } : {}),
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
