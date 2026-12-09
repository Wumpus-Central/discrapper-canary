l.d(n, { default: () => e0 });
var i = l(477900),
    a = l(582128),
    t = l(503698),
    s = l.n(t),
    r = l(855986),
    o = l(331322),
    c = l(834730),
    d = l(234103),
    u = l(696208),
    m = l(231723),
    h = l(858899),
    x = l(866665),
    p = l(408278),
    g = l(972213),
    v = l(430690),
    f = l(43990),
    j = l(123292),
    b = l(540665),
    N = l(258576),
    C = l(792996);
function y(e) {
    return (0, b.dv)(e, C.intl.string(N.default.tMXUiV));
}
function I(e) {
    return (0, b.dv)(e, C.intl.string(N.default["hOg/Uu"]));
}
var A = l(260498),
    w = l(959508),
    E = l(912561),
    P = l(868193),
    S = l(738604),
    k = l(495273),
    L = l(317525),
    R = l(71393),
    U = l(576705),
    D = l(287809),
    G = l(961553),
    F = l(838117),
    T = l(233470),
    _ = l(426035),
    z = l(277085),
    M = l(29790),
    W = l(782909),
    V = l(722701),
    Y = l(814662),
    $ = l(984782);
let O = [];
var B = l(621709),
    q = l(652215),
    Q = l(156150),
    X = l(140735),
    H = l(534514),
    Z = l(844222),
    J = l(717421),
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
    ex = l(535466),
    ep = l(502914);
function eg(e) {
    let { navId: n, label: t, onUpload: s, onConjure: r, targetClassName: o, align: c = "left", children: d } = e,
        [u, m] = a.useState(!1),
        x = a.useRef(null),
        p = a.useRef(null),
        g = a.useCallback(() => m(!1), []);
    return (0, i.jsxs)(i.Fragment, {
        children: [
            (0, i.jsx)(eo.Y, {
                targetElementRef: x,
                shouldShow: u,
                onRequestClose: g,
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
                                label: C.intl.string(C.t["MsUY/S"]),
                                iconLeft: eu.UploadIcon,
                                leadingAccessory: { type: "icon", icon: eu.UploadIcon },
                                action: () => {
                                    (g(), p.current?.activateUploadDialogue());
                                },
                            }),
                            (0, i.jsx)(ed.Dr, {
                                id: `${n}-conjure`,
                                label: C.intl.string(N.default.vrKnie),
                                iconLeft: em.MagicWandIcon,
                                leadingAccessory: { type: "icon", icon: em.MagicWandIcon },
                                action: () => {
                                    (g(), r());
                                },
                            }),
                        ],
                    });
                },
                children: () => (0, i.jsx)("div", { ref: x, className: o, children: d(() => m((e) => !e)) }),
            }),
            (0, i.jsx)(eh.Ay, {
                ref: p,
                className: ep.Fg,
                multiple: !1,
                filters: [{ name: C.intl.string(C.t["Sp2NF+"]), extensions: ex.En }],
                maxFileSizeBytes: ex.Q0,
                onChange: (e, n) => {
                    ex.tr.has(n.type)
                        ? s(e)
                        : (async function () {
                              let { openUploadError: e } = await Promise.resolve().then(l.bind(l, 23658));
                              e({ title: C.intl.string(C.t["0egKg3"]), help: C.intl.string(N.default.TWrjpi) });
                          })();
                },
                onFileSizeError: () => (0, h.P0)({ text: C.intl.string(N.default.ZTAAMc), variant: "critical" }),
                "aria-hidden": !0,
            }),
        ],
    });
}
function ev(e) {
    let { coverURL: n, className: l, onUpload: a, onConjure: t } = e,
        r = C.intl.string(null != n ? N.default.hWGi2y : N.default.HX14dX);
    return (0, i.jsx)(eg, {
        navId: "conjure-app-cover",
        label: r,
        onUpload: a,
        onConjure: t,
        targetClassName: ep.zt,
        align: "right",
        children: (e) =>
            null != n
                ? (0, i.jsxs)(et.D, {
                      className: s()(l, ep.cV),
                      "aria-label": r,
                      "aria-haspopup": "menu",
                      onClick: e,
                      children: [
                          (0, i.jsx)("img", { className: ep.N4, src: n, alt: "" }),
                          (0, i.jsx)("span", {
                              className: ep.E7,
                              "aria-hidden": !0,
                              children: (0, i.jsx)(es.ImagePlusIcon, { size: "md", color: "currentColor" }),
                          }),
                      ],
                  })
                : (0, i.jsx)(et.D, {
                      className: s()(l, ep.cV, ep.bl),
                      "aria-haspopup": "menu",
                      onClick: e,
                      children: (0, i.jsxs)("span", {
                          className: ep.HF,
                          children: [
                              (0, i.jsx)(er.PlusSmallIcon, { size: "sm", color: "currentColor", "aria-hidden": !0 }),
                              (0, i.jsx)(c.E, { tag: "span", variant: "body-md/medium", color: "none", children: r }),
                          ],
                      }),
                  }),
    });
}
function ef(e) {
    let { iconURL: n, onUpload: l, onConjure: a, fill: t = !1 } = e;
    return (0, i.jsx)("div", {
        className: s()(ep.My, { [ep.GS]: t }),
        children: (0, i.jsx)(eg, {
            navId: "conjure-app-icon",
            label: C.intl.string(C.t["6yrpFR"]),
            onUpload: l,
            onConjure: a,
            targetClassName: ep.aC,
            children: (e) => (0, i.jsx)(ej, { iconURL: n, onClick: e }),
        }),
    });
}
function ej(e) {
    let { iconURL: n, onClick: l } = e;
    return null != n
        ? (0, i.jsxs)(et.D, {
              className: ep.gb,
              "aria-label": C.intl.string(C.t["6yrpFR"]),
              "aria-haspopup": "menu",
              onClick: l,
              children: [
                  (0, i.jsx)("img", { className: ep.Dp, src: n, alt: "" }),
                  (0, i.jsx)("span", {
                      className: ep.E7,
                      "aria-hidden": !0,
                      children: (0, i.jsx)(es.ImagePlusIcon, { size: "xs", color: "currentColor" }),
                  }),
              ],
          })
        : (0, i.jsx)(et.D, {
              className: s()(ep.gb, ep.YX),
              "aria-label": C.intl.string(C.t["MsUY/S"]),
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
    ew = l(805251),
    eE = l(559106),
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
                    (0, i.jsx)(c.E, {
                        id: l,
                        variant: "body-sm/medium",
                        color: "text-subtle",
                        "aria-hidden": null == l,
                        children: n,
                    }),
                    null != a
                        ? (0, i.jsx)(x.m, {
                              text: a,
                              asContainer: !0,
                              ariaHidden: !0,
                              children: (0, i.jsx)(eE.vN, {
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
            readOnly: d = !1,
            valueUnknown: u = !1,
            disabled: m,
        } = e,
        [h, x] = a.useState(!1),
        p = a.useRef(null);
    function g() {
        (h && p.current?.focus({ preventScroll: !0 }), x(!1));
    }
    let v = a.useId(),
        f = a.useId(),
        j = s.find((e) => e.value === r);
    if (null == j && !u) return null;
    let b = d || m;
    return (0, i.jsx)(eL, {
        label: l,
        labelId: v,
        info: t,
        children: (0, i.jsx)(eo.Y, {
            targetElementRef: p,
            shouldShow: h && !b,
            onRequestClose: g,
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
                                    (g(), o(e.value));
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
                return (0, i.jsx)(eE.vN, {
                    children: (0, i.jsxs)("button", {
                        ...a,
                        ref: p,
                        type: "button",
                        className: ek.hZ,
                        "aria-labelledby": `${v} ${f}`,
                        "aria-haspopup": "menu",
                        "aria-expanded": t,
                        disabled: b,
                        onClick: () => x((e) => !e),
                        children: [
                            (0, i.jsx)(c.E, {
                                id: f,
                                tag: "span",
                                variant: "body-sm/medium",
                                color: "none",
                                lineClamp: 1,
                                children: j?.label,
                            }),
                            d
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
        { options: t, value: s, setValue: r, canChange: d, loading: u, loadFailed: m, reload: h } = n,
        x = a.useMemo(() => t.map((e) => ({ id: e.value, label: e.label, value: e.value })), [t]);
    return null != s || u || m
        ? (0, i.jsxs)(i.Fragment, {
              children: [
                  (0, i.jsx)(eR, {
                      navId: "conjure-publish-remix",
                      label: C.intl.string(N.default["Z/NFcQ"]),
                      info: C.intl.string(N.default["PuID+v"]),
                      options: x,
                      value: s,
                      valueUnknown: null == s,
                      onChange: r,
                      readOnly: !d,
                      disabled: l,
                  }),
                  m
                      ? (0, i.jsxs)(o.B, {
                            direction: "horizontal",
                            gap: 8,
                            align: "center",
                            children: [
                                (0, i.jsx)(c.E, {
                                    variant: "body-sm/normal",
                                    color: "text-feedback-critical",
                                    children: C.intl.string(N.default["0e9nOP"]),
                                }),
                                (0, i.jsx)(f.$, {
                                    variant: "secondary",
                                    size: "sm",
                                    text: C.intl.string(C.t["5911Lb"]),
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
                          (0, i.jsx)(c.E, {
                              variant: "body-sm/medium",
                              color: "text-subtle",
                              children: C.intl.string(n.personal ? N.default.BqNMms : N.default.URZXGf),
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
                              ? (0, i.jsx)(c.E, {
                                    variant: "body-sm/normal",
                                    color: "text-feedback-critical",
                                    role: "alert",
                                    children: C.intl.formatToPlainString(N.default.Z36A4Q, {
                                        views: s.map((e) => e.name).join(", "),
                                    }),
                                })
                              : null,
                          a?.unplacedNotice != null
                              ? (0, i.jsx)(c.E, {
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
                          (0, i.jsx)(c.E, {
                              variant: "body-sm/medium",
                              color: "text-subtle",
                              children: C.intl.string(N.default.pPFwQW),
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
                          (0, i.jsx)(c.E, {
                              variant: "body-sm/medium",
                              color: "text-subtle",
                              children: C.intl.string(N.default.LnqeFd),
                          }),
                          (0, i.jsx)("ul", {
                              className: eG.Ge,
                              children: n.devicePermissions.map((e) =>
                                  (0, i.jsx)(eW, { icon: eF[e], label: C.intl.string($.sP[e]) }, e),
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
                              label: C.intl.string(N.default.Ibrgwj),
                              checked: l?.isPrivate === !0,
                              onChange: l?.setPrivate,
                              disabled: n.saving || null == l,
                          })
                        : null,
                    null != a
                        ? (0, i.jsx)(e_, {
                              navId: "conjure-publish-launchable",
                              label: C.intl.string(N.default["v/8/7j"]),
                              info: C.intl.string(N.default.HueT9h),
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
                              label: C.intl.string(N.default.N2EkbR),
                              info: C.intl.string(N.default["7emJXn"]),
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
        { id: "off", label: C.intl.string(N.default.bcboiR), value: null },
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
              label: C.intl.formatToPlainString(N.default.qRfT8T, { view: n.name }),
              invalid: !0,
              detail: n.channels.map((e) => `#${e}`).join(", "),
          })
        : 0 === n.channels.length
          ? (0, i.jsx)(eW, { icon: eA.AppsIcon, label: n.name })
          : (0, i.jsx)(eW, {
                icon: eA.AppsIcon,
                label: n.channels.join(", "),
                kind: C.intl.string(N.default.xI4N6Q),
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
                children: (0, i.jsx)(c.E, {
                    variant: "body-md/medium",
                    color: t ? "text-feedback-critical" : "text-default",
                    lineClamp: 1,
                    children: l,
                }),
            }),
            null != s
                ? (0, i.jsx)("div", {
                      className: eG.Ji,
                      children: (0, i.jsx)(c.E, { variant: "body-xs/normal", color: "text-subtle", children: s }),
                  })
                : null,
            null != r && "" !== r
                ? (0, i.jsx)("div", {
                      className: eG.qn,
                      children: (0, i.jsx)(c.E, {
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
                      children: (0, i.jsx)(ew.E, { type: "new", variant: "primary" }),
                  })
                : null,
        ],
    });
}
var eV = l(701750);
let eY = ["profile", "settings"];
function e$(e) {
    return 1 - (1 - e) ** 3;
}
function eO(e, n) {
    return "settings" === e ? C.intl.string(N.default.Ob7znG) : C.intl.string(n ? N.default.Jozt2g : N.default.bf78Om);
}
function eB(e) {
    let { step: n, personal: l } = e,
        t = a.useRef(null),
        s = eY.indexOf(n);
    return (
        a.useLayoutEffect(() => {
            t.current?.focus();
        }, []),
        a.useEffect(() => {
            "settings" === n && t.current?.focus();
        }, [n]),
        (0, i.jsxs)("div", {
            className: eV.wx,
            children: [
                (0, i.jsx)("div", {
                    className: eV.Ci,
                    "aria-hidden": !0,
                    children: eY.map((e, n) => (0, i.jsx)("span", { className: n === s ? eV.eY : eV.PM }, e)),
                }),
                (0, i.jsxs)("div", {
                    ref: t,
                    className: eV.Lv,
                    tabIndex: -1,
                    children: [
                        (0, i.jsx)(X.A, {
                            children: C.intl.formatToPlainString(N.default.rkQv0y, { step: s + 1, count: eY.length }),
                        }),
                        (0, i.jsx)("div", {
                            className: eV.YC,
                            children: eY.map((e) =>
                                (0, i.jsxs)(
                                    "div",
                                    {
                                        className: e === n ? eV.DD : eV.pu,
                                        children: [
                                            (0, i.jsx)(H.D, {
                                                variant: "heading-lg/medium",
                                                color: "text-strong",
                                                children: eO(e, l),
                                            }),
                                            (0, i.jsx)(c.E, {
                                                variant: "body-sm/normal",
                                                color: "text-subtle",
                                                children:
                                                    "profile" === e
                                                        ? C.intl.string(N.default.YvPWQN)
                                                        : C.intl.string(l ? N.default.VML2cf : N.default.g5df3h),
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
function eq(e) {
    let { review: n, project: l, revealCard: t, onConjureIcon: s, onConjureCover: r } = e,
        { identity: o } = n,
        { reducedMotion: d } = a.useContext(Z.C),
        u = t || d.enabled,
        [m, h] = a.useState(u),
        { spin: x } = (0, J.z)(
            {
                spin: +!!u,
                delay: 150,
                config: { duration: 800, easing: e$ },
                onRest: (e) => {
                    1 === e.value.spin && h(!0);
                },
            },
            "respect-motion-settings",
        ),
        { fade: p } = (0, J.z)({ fade: +!!u, delay: 150, config: { duration: 300 } }, "respect-motion-settings"),
        { owner: g } = (0, ee.A)(l, !0),
        v = C.intl.string(N.default.knevPu),
        f = C.intl.string(N.default.ynaGa1),
        j = n.editable
            ? (0, i.jsx)(ef, { fill: !0, iconURL: o.iconURL, onUpload: o.setIcon, onConjure: s })
            : null != o.iconURL
              ? (0, i.jsx)("img", { alt: "", src: o.iconURL, className: eV.Kk })
              : (0, i.jsx)(ea.A, {
                    applicationId: l.preview_application_id ?? l.application_id,
                    name: n.name,
                    glyphSize: 20,
                    className: eV.oL,
                }),
        b = n.editable
            ? (0, i.jsx)("div", {
                  className: eV.uE,
                  children: (0, i.jsx)(K.w, {
                      label: v,
                      hideLabel: !0,
                      value: n.name,
                      onChange: n.setName,
                      placeholder: C.intl.string(N.default["BC/eIO"]),
                      error: n.nameError ?? void 0,
                      maxLength: 128,
                      disabled: n.saving,
                      autoComplete: "off",
                      paddingBlock: "md",
                      paddingInline: "sm",
                      textVariant: "heading-lg/medium",
                      preview: (e) =>
                          "" !== e
                              ? (0, i.jsx)(c.E, {
                                    tag: "span",
                                    variant: "heading-lg/medium",
                                    color: "text-strong",
                                    children: e,
                                })
                              : null,
                  }),
              })
            : (0, i.jsx)(H.D, { variant: "heading-lg/medium", color: "text-strong", lineClamp: 1, children: n.name }),
        y = n.editable
            ? (0, i.jsx)("div", {
                  className: eV.uE,
                  children: (0, i.jsx)(K.w, {
                      label: f,
                      hideLabel: !0,
                      multiline: !0,
                      value: o.description,
                      onChange: o.setDescription,
                      placeholder: C.intl.string(N.default["I+3UTL"]),
                      maxLength: 400,
                      disabled: n.saving,
                      paddingBlock: "md",
                      paddingInline: "sm",
                      textVariant: "body-sm/normal",
                      preview: (e) =>
                          "" !== e
                              ? (0, i.jsx)(c.E, {
                                    tag: "span",
                                    variant: "body-sm/normal",
                                    color: "text-subtle",
                                    children: e,
                                })
                              : null,
                  }),
              })
            : "" !== o.description
              ? (0, i.jsx)(c.E, {
                    className: eV.h_,
                    variant: "body-sm/normal",
                    color: "text-subtle",
                    children: o.description,
                })
              : null;
    return (0, i.jsxs)("div", {
        className: eV.Du,
        children: [
            n.managedCopy ? (0, i.jsx)(ei.A, { projectId: n.projectId }) : null,
            (0, i.jsx)("div", {
                className: eV.cW,
                children: (0, i.jsx)(Q.animated.div, {
                    className: eV.zW,
                    inert: !m,
                    style: {
                        opacity: p,
                        transform: x.to((e) => `rotateY(${(e - 1) * 360}deg) scale(${0.9 + 0.1 * e})`),
                    },
                    children: (0, i.jsx)(el.A, {
                        projectId: l.id,
                        coverURL: o.coverURL,
                        renderCover: n.editable
                            ? (e) =>
                                  (0, i.jsx)(ev, {
                                      coverURL: o.coverURL,
                                      className: e,
                                      onUpload: o.setCover,
                                      onConjure: r,
                                  })
                            : void 0,
                        previewTags: !0,
                        icon: j,
                        name: b,
                        description: y,
                        footer: null != g ? (0, i.jsx)(en.A, { creator: g, guildId: l.guild_id ?? null }) : null,
                    }),
                }),
            }),
        ],
    });
}
function eQ(e) {
    let { review: n } = e;
    return (0, i.jsx)("div", { className: eV.Du, children: (0, i.jsx)(eT, { review: n }) });
}
var eX = l(315629),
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
                            children: (0, i.jsx)(eX.h, { ref: o, color: "blue", className: eZ.ys }),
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
function e0(e) {
    let { projectId: n, publishOptions: l, entryPoint: t, savingRef: s, transitionState: o, onClose: c } = e,
        d = (0, S.Ay)(n, l),
        u = (0, r.bG)([A.Ay], () => A.Ay.getProject(n), [n]);
    return (a.useEffect(() => {
        (null == u || null == d) && c();
    }, [u, d, c]),
    null == u || null == d)
        ? null
        : (0, i.jsx)(e1, { project: u, publish: d, entryPoint: t, savingRef: s, transitionState: o, onClose: c });
}
function e1(e) {
    let { project: n, publish: l, entryPoint: t, savingRef: b, transitionState: S, onClose: Q } = e,
        X = (function (e, n) {
            var l;
            let i = (0, G.A)(e.id),
                t = (0, F.AJ)(e.id),
                s = ((l = e.id), (0, r.bG)([V.A], () => V.A.getPublishStatus(l)?.previewDevicePermissions ?? O)),
                o = (function (e) {
                    let n = (0, B.A)(e),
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
                c = (0, r.bG)([V.A], () => V.A.getPublishStatus(e.id), [e.id]),
                [d, u] = a.useState(e.name),
                [m, h] = a.useState(!1),
                [x, p] = a.useState(!1),
                g = (0, A.PV)(e),
                v = d.trim(),
                f = g ? (0, z.p)(v) : null,
                j = "guild" === e.install_scope,
                b = (0, r.bG)([A.Ay], () => A.Ay.getIntegrationStatus(e.id), [e.id]),
                N = (0, Y.Zu)(b),
                C = (0, r.bG)(
                    [R.A, L.A, U.A],
                    () => {
                        let l = j && null != n ? R.A.getGuild(n) : null;
                        return null != l && null != N && U.A.can(q.xBc.MANAGE_GUILD, l) ? (0, _.sD)(e, l, N) : null;
                    },
                    [j, n, N, e],
                ),
                y = a.useMemo(() => (null == C ? [] : (0, Y.PR)(C)), [C]),
                I = (0, $.a1)(e, c, C),
                E = (0, r.bG)([w.A], () => w.A.getPending(e.id), [e.id]),
                P = (0, W.A)(e, c, E),
                S = null != P,
                Q = a.useMemo(() => {
                    let n = (0, $.Dy)(e, c, I);
                    return S ? (0, $.Ig)(n) : n;
                }, [e, c, I, S]),
                X = c?.views?.mounts.appChannels,
                H = null == P ? Q.filter((e) => e.creates).length : (0, M.F7)(P.draft, X ?? []),
                Z = H > 0 && "guild" === e.install_scope && e.guild_id === n,
                J = g && Z ? n : null,
                K = (0, r.bG)(
                    [R.A, U.A],
                    () => {
                        let e = null == J ? null : R.A.getGuild(J);
                        return (
                            null != e &&
                            U.A.can(q.xBc.MANAGE_CHANNELS, e) &&
                            (0, k.n0)(q.rbe.GUILD_APP, U.A.can(q.xBc.VIEW_CHANNEL, e), U.A.can(q.xBc.CONNECT, e))
                        );
                    },
                    [J],
                ),
                ee = (0, r.bG)([R.A], () => (null == n ? null : R.A.getGuild(n)), [n]),
                en = (0, r.bG)([D.default], () => D.default.getCurrentUser());
            return {
                projectId: e.id,
                reason: I,
                personal: "user" === e.install_scope,
                editable: g,
                managedCopy: t,
                identity: i,
                name: d,
                setName: u,
                nameError: f,
                includes: Q,
                placement: P,
                appChannelsPrivate: K ? { isPrivate: x, setPrivate: p, shared: null != P || H > 1 } : null,
                appChannelsPrivateDenied: Z && !K,
                devicePermissions: s,
                botPermissions: y,
                remix: o,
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
                            (g &&
                                ((t && v !== e.name) || i.changed) &&
                                (await (0, T.CW)(e.id, { ...i.changes, ...(t ? { name: v } : {}) })),
                            !(await o.save()))
                        )
                            throw Error("Saving who can make a copy failed");
                        return (l && null != C && (await (0, T.rj)(e.id, C)), !0);
                    } finally {
                        h(!1);
                    }
                },
            };
        })(n, l.guildId),
        [H, Z] = a.useState("profile"),
        [J, K] = a.useState("profile"),
        ee = a.useRef(null),
        [en, el] = a.useState(!1);
    a.useEffect(() => {
        S === m.ip.ENTERED && el(!0);
    }, [S]);
    let [ei, ea] = a.useState(null);
    async function et(e) {
        if (b.current) return null;
        (ea(null), (b.current = !0));
        try {
            return await X.save({ publishing: e, skipInvalidName: !e });
        } catch (n) {
            return (
                e ? ea((0, P.E)(n)) : (0, h.P0)({ text: C.intl.string(N.default.Fi7boI), variant: "critical" }), !1
            );
        } finally {
            b.current = !1;
        }
    }
    async function es(e) {
        (await et(!1)) != null && (Q(), e(n.id));
    }
    function er(e) {
        (Z(e), K(null), ee.current?.scrollToTop());
    }
    a.useEffect(() => {
        ea(null);
    }, [X.name, X.identity?.iconURL, X.identity?.description, X.identity?.coverURL, X.remix?.value]);
    let eo = ei ?? l.failure,
        ec =
            null != eo
                ? (0, i.jsx)(o.B, {
                      fullWidth: !1,
                      padding: { top: 8, right: 24, bottom: 0, left: 24 },
                      children: (0, i.jsx)(c.E, {
                          variant: "body-sm/normal",
                          color: "text-feedback-critical",
                          role: "alert",
                          children: eo,
                      }),
                  })
                : null,
        ed = l.disabled || null != X.nameError || X.placement?.blocked === !0;
    return (0, i.jsx)(d.d, {
        transitionState: S,
        onClose: Q,
        dismissable: !X.saving,
        size: "md",
        "aria-label": eO(H, X.personal),
        children: (0, i.jsxs)("div", {
            className: eK.gY,
            children: [
                (0, i.jsx)("div", {
                    className: eK.AS,
                    children: (0, i.jsx)(x.m, {
                        text: C.intl.string(C.t.cpT0Cq),
                        children: (0, i.jsx)(p.K, {
                            icon: g.XLargeIcon,
                            variant: "icon-only",
                            size: "sm",
                            "aria-label": C.intl.string(C.t.cpT0Cq),
                            disabled: X.saving,
                            onClick: Q,
                        }),
                    }),
                }),
                (0, i.jsx)(eJ, {
                    handleRef: ee,
                    children: (0, i.jsxs)("div", {
                        className: eK.S8,
                        children: [
                            (0, i.jsx)(eB, { step: H, personal: X.personal }),
                            (0, i.jsx)("div", {
                                className: eK.hP,
                                children: (0, i.jsxs)(v.t, {
                                    activeSlide: H,
                                    width: "100%",
                                    centered: !1,
                                    shouldUseMediaQueriesForSizing: !0,
                                    slideWrapperClassName: eK.M6,
                                    onSlideReady: K,
                                    children: [
                                        (0, i.jsx)(v.q, {
                                            id: "profile",
                                            children: (0, i.jsx)(eq, {
                                                review: X,
                                                project: n,
                                                revealCard: en,
                                                onConjureIcon: () => es(I),
                                                onConjureCover: () => es(y),
                                            }),
                                        }),
                                        (0, i.jsx)(v.q, { id: "settings", children: (0, i.jsx)(eQ, { review: X }) }),
                                    ],
                                }),
                            }),
                        ],
                    }),
                }),
                ec,
                (0, i.jsx)(u.H, {
                    leading: (0, i.jsxs)("div", {
                        className: s()(eK.wu, { [eK.JY]: "settings" === H }),
                        children: [
                            (0, i.jsx)("div", {
                                className: eK.G4,
                                children: (0, i.jsx)(f.$, {
                                    variant: "secondary",
                                    text: C.intl.string(C.t["ETE/oC"]),
                                    disabled: X.saving,
                                    onClick: Q,
                                }),
                            }),
                            "settings" === H
                                ? (0, i.jsx)(j.Q, {
                                      variant: "secondary",
                                      text: C.intl.string(C.t["13/7kX"]),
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
                                  text: C.intl.string(C.t.PDTjLN),
                                  disabled: null != X.nameError || X.saving,
                                  autoFocus: !1,
                                  onClick: () => er("settings"),
                              }
                            : {
                                  variant: "primary",
                                  text: C.intl.string(N.default["120EFN"]),
                                  loading: X.saving,
                                  disabled: ed,
                                  autoFocus: !1,
                                  onClick: async function (e) {
                                      e.detail > 1 ||
                                          "settings" !== J ||
                                          (await (async function () {
                                              if ((await et(!0)) !== !0) return;
                                              let { placement: e } = X;
                                              (null != e && null != w.A.getPending(n.id) && (0, E.O)(n.id, e.draft),
                                                  l.run(
                                                      t,
                                                      (function (e) {
                                                          let { appChannelsPrivate: n, placement: l } = e;
                                                          return {
                                                              appChannelsPrivate: n?.isPrivate === !0,
                                                              ...(l?.wire != null ? { viewMounts: l.wire } : {}),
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
