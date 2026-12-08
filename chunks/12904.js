l.d(n, { default: () => e5 });
var i = l(477900),
    a = l(582128),
    t = l(503698),
    s = l.n(t),
    r = l(156150),
    o = l(855986),
    c = l(331322),
    u = l(834730),
    d = l(234103),
    m = l(696208),
    p = l(717421),
    h = l(231723),
    g = l(858899),
    f = l(866665),
    v = l(408278),
    x = l(972213),
    j = l(43990),
    b = l(123292),
    C = l(765671),
    N = l(540665),
    y = l(258576),
    w = l(792996);
function A(e) {
    return (0, N.dv)(e, w.intl.string(y.default.tMXUiV));
}
function I(e) {
    return (0, N.dv)(e, w.intl.string(y.default["hOg/Uu"]));
}
var E = l(260498),
    S = l(868193),
    P = l(738604),
    k = l(495273),
    L = l(317525),
    R = l(71393),
    T = l(576705),
    U = l(287809),
    _ = l(961553),
    D = l(838117),
    G = l(233470),
    F = l(951178),
    V = l(426035),
    z = l(277085),
    M = l(29790),
    W = l(734057),
    $ = l(811587);
function O(e, n, l) {
    return { ...e, appChannels: e.appChannels.flatMap((e) => (e.key === n ? (l(e) ?? []) : e)) };
}
l(647193);
var Y = l(722701),
    q = l(814662),
    B = l(984782);
let X = [];
var H = l(621709),
    Q = l(652215);
let Z = new Set(["app_channel", F.q7.ACTIVITY, F.q7.VOICE_CHANNEL]);
var K = l(140735),
    J = l(534514),
    ee = l(844222),
    en = l(34011),
    el = l(631030),
    ei = l(827656),
    ea = l(635100),
    et = l(407431),
    es = l(104299),
    er = l(939249),
    eo = l(750943),
    ec = l(307301),
    eu = l(265872),
    ed = l(165862),
    em = l(477782),
    ep = l(95635),
    eh = l(152367),
    eg = l(946274),
    ef = l(535466),
    ev = l(502914);
function ex(e) {
    let { navId: n, label: t, onUpload: s, onConjure: r, targetClassName: o, align: c = "left", children: u } = e,
        [d, m] = a.useState(!1),
        p = a.useRef(null),
        h = a.useRef(null),
        f = a.useCallback(() => m(!1), []);
    return (0, i.jsxs)(i.Fragment, {
        children: [
            (0, i.jsx)(eu.Y, {
                targetElementRef: p,
                shouldShow: d,
                onRequestClose: f,
                position: "bottom",
                align: c,
                animation: eu.Y.Animation.NONE,
                renderPopout: (e) => {
                    let { closePopout: l } = e;
                    return (0, i.jsxs)(ed.W, {
                        navId: n,
                        "aria-label": t,
                        onClose: l,
                        onSelect: l,
                        children: [
                            (0, i.jsx)(em.Dr, {
                                id: `${n}-upload`,
                                label: w.intl.string(w.t["MsUY/S"]),
                                iconLeft: ep.UploadIcon,
                                leadingAccessory: { type: "icon", icon: ep.UploadIcon },
                                action: () => {
                                    (f(), h.current?.activateUploadDialogue());
                                },
                            }),
                            (0, i.jsx)(em.Dr, {
                                id: `${n}-conjure`,
                                label: w.intl.string(y.default.vrKnie),
                                iconLeft: eh.MagicWandIcon,
                                leadingAccessory: { type: "icon", icon: eh.MagicWandIcon },
                                action: () => {
                                    (f(), r());
                                },
                            }),
                        ],
                    });
                },
                children: () => (0, i.jsx)("div", { ref: p, className: o, children: u(() => m((e) => !e)) }),
            }),
            (0, i.jsx)(eg.Ay, {
                ref: h,
                className: ev.Fg,
                multiple: !1,
                filters: [{ name: w.intl.string(w.t["Sp2NF+"]), extensions: ef.En }],
                maxFileSizeBytes: ef.Q0,
                onChange: (e, n) => {
                    ef.tr.has(n.type)
                        ? s(e)
                        : (async function () {
                              let { openUploadError: e } = await Promise.resolve().then(l.bind(l, 23658));
                              e({ title: w.intl.string(w.t["0egKg3"]), help: w.intl.string(y.default.TWrjpi) });
                          })();
                },
                onFileSizeError: () => (0, g.P0)({ text: w.intl.string(y.default.ZTAAMc), variant: "critical" }),
                "aria-hidden": !0,
            }),
        ],
    });
}
function ej(e) {
    let { coverURL: n, className: l, onUpload: a, onConjure: t } = e,
        r = w.intl.string(null != n ? y.default.hWGi2y : y.default.HX14dX);
    return (0, i.jsx)(ex, {
        navId: "conjure-app-cover",
        label: r,
        onUpload: a,
        onConjure: t,
        targetClassName: ev.zt,
        align: "right",
        children: (e) =>
            null != n
                ? (0, i.jsxs)(er.D, {
                      className: s()(l, ev.cV),
                      "aria-label": r,
                      "aria-haspopup": "menu",
                      onClick: e,
                      children: [
                          (0, i.jsx)("img", { className: ev.N4, src: n, alt: "" }),
                          (0, i.jsx)("span", {
                              className: ev.E7,
                              "aria-hidden": !0,
                              children: (0, i.jsx)(eo.ImagePlusIcon, { size: "md", color: "currentColor" }),
                          }),
                      ],
                  })
                : (0, i.jsx)(er.D, {
                      className: s()(l, ev.cV, ev.bl),
                      "aria-haspopup": "menu",
                      onClick: e,
                      children: (0, i.jsxs)("span", {
                          className: ev.HF,
                          children: [
                              (0, i.jsx)(ec.PlusSmallIcon, { size: "sm", color: "currentColor", "aria-hidden": !0 }),
                              (0, i.jsx)(u.E, { tag: "span", variant: "body-md/medium", color: "none", children: r }),
                          ],
                      }),
                  }),
    });
}
function eb(e) {
    let { iconURL: n, onUpload: l, onConjure: a, fill: t = !1 } = e;
    return (0, i.jsx)("div", {
        className: s()(ev.My, { [ev.GS]: t }),
        children: (0, i.jsx)(ex, {
            navId: "conjure-app-icon",
            label: w.intl.string(w.t["6yrpFR"]),
            onUpload: l,
            onConjure: a,
            targetClassName: ev.aC,
            children: (e) => (0, i.jsx)(eC, { iconURL: n, onClick: e }),
        }),
    });
}
function eC(e) {
    let { iconURL: n, onClick: l } = e;
    return null != n
        ? (0, i.jsxs)(er.D, {
              className: ev.gb,
              "aria-label": w.intl.string(w.t["6yrpFR"]),
              "aria-haspopup": "menu",
              onClick: l,
              children: [
                  (0, i.jsx)("img", { className: ev.Dp, src: n, alt: "" }),
                  (0, i.jsx)("span", {
                      className: ev.E7,
                      "aria-hidden": !0,
                      children: (0, i.jsx)(eo.ImagePlusIcon, { size: "xs", color: "currentColor" }),
                  }),
              ],
          })
        : (0, i.jsx)(er.D, {
              className: s()(ev.gb, ev.YX),
              "aria-label": w.intl.string(w.t["MsUY/S"]),
              "aria-haspopup": "menu",
              onClick: l,
              children: (0, i.jsx)(eo.ImagePlusIcon, { size: "md", color: "currentColor" }),
          });
}
var eN = l(31300),
    ey = l(983851),
    ew = l(901117),
    eA = l(231483),
    eI = l(143129),
    eE = l(323384),
    eS = l(805251),
    eP = l(559106),
    ek = l(715482),
    eL = l(885574),
    eR = l(981161);
function eT(e) {
    let { label: n, labelId: l, info: a, children: t } = e;
    return (0, i.jsxs)("div", {
        className: eR.nM,
        children: [
            (0, i.jsxs)("div", {
                className: eR.Pf,
                children: [
                    (0, i.jsx)(u.E, {
                        id: l,
                        variant: "body-sm/medium",
                        color: "text-subtle",
                        "aria-hidden": null == l,
                        children: n,
                    }),
                    null != a
                        ? (0, i.jsx)(f.m, {
                              text: a,
                              asContainer: !0,
                              ariaHidden: !0,
                              children: (0, i.jsx)(eP.vN, {
                                  children: (0, i.jsx)("span", {
                                      className: eR.pq,
                                      role: "img",
                                      "aria-label": a,
                                      tabIndex: 0,
                                      children: (0, i.jsx)(eL.CircleInformationIcon, {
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
function eU(e) {
    let {
            navId: n,
            label: l,
            info: t,
            options: s,
            value: r,
            onChange: o,
            readOnly: c = !1,
            valueUnknown: d = !1,
            disabled: m,
        } = e,
        [p, h] = a.useState(!1),
        g = a.useRef(null);
    function f() {
        (p && g.current?.focus({ preventScroll: !0 }), h(!1));
    }
    let v = a.useId(),
        x = a.useId(),
        j = s.find((e) => e.value === r);
    if (null == j && !d) return null;
    let b = c || m;
    return (0, i.jsx)(eT, {
        label: l,
        labelId: v,
        info: t,
        children: (0, i.jsx)(eu.Y, {
            targetElementRef: g,
            shouldShow: p && !b,
            onRequestClose: f,
            position: "bottom",
            align: "right",
            animation: eu.Y.Animation.NONE,
            renderPopout: (e) => {
                let { closePopout: a } = e;
                return (0, i.jsx)(ed.W, {
                    navId: n,
                    "aria-label": l,
                    onClose: a,
                    onSelect: a,
                    children: s.map((e) =>
                        (0, i.jsx)(
                            em.iD,
                            {
                                id: `${n}-${e.id}`,
                                group: n,
                                label: e.label,
                                checked: e.value === r,
                                action: () => {
                                    (f(), o(e.value));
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
                return (0, i.jsx)(eP.vN, {
                    children: (0, i.jsxs)("button", {
                        ...a,
                        ref: g,
                        type: "button",
                        className: eR.hZ,
                        "aria-labelledby": `${v} ${x}`,
                        "aria-haspopup": "menu",
                        "aria-expanded": t,
                        disabled: b,
                        onClick: () => h((e) => !e),
                        children: [
                            (0, i.jsx)(u.E, {
                                id: x,
                                tag: "span",
                                variant: "body-sm/medium",
                                color: "none",
                                lineClamp: 1,
                                children: j?.label,
                            }),
                            c
                                ? null
                                : (0, i.jsx)(ek.ChevronLargeDownIcon, {
                                      size: "xs",
                                      color: "currentColor",
                                      className: eR.ai,
                                  }),
                        ],
                    }),
                });
            },
        }),
    });
}
function e_(e) {
    let { remix: n, disabled: l } = e,
        { options: t, value: s, setValue: r, canChange: o, loading: d, loadFailed: m, reload: p } = n,
        h = a.useMemo(() => t.map((e) => ({ id: e.value, label: e.label, value: e.value })), [t]);
    return null != s || d || m
        ? (0, i.jsxs)(i.Fragment, {
              children: [
                  (0, i.jsx)(eU, {
                      navId: "conjure-publish-remix",
                      label: w.intl.string(y.default["Z/NFcQ"]),
                      info: w.intl.string(y.default["PuID+v"]),
                      options: h,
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
                                (0, i.jsx)(u.E, {
                                    variant: "body-sm/normal",
                                    color: "text-feedback-critical",
                                    children: w.intl.string(y.default["0e9nOP"]),
                                }),
                                (0, i.jsx)(j.$, {
                                    variant: "secondary",
                                    size: "sm",
                                    text: w.intl.string(w.t["5911Lb"]),
                                    disabled: l,
                                    onClick: p,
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
let eF = { screen_capture: eN.ScreenIcon, connect_user_to_voice: ey.VoiceNormalIcon };
function eV(e) {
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
                          (0, i.jsx)(u.E, {
                              variant: "body-sm/medium",
                              color: "text-subtle",
                              children: w.intl.string(n.personal ? y.default.BqNMms : y.default.URZXGf),
                          }),
                          (0, i.jsxs)("ul", {
                              className: eG.Ge,
                              children: [
                                  t.map((e) => (0, i.jsx)(eW, { row: e }, `view:${e.view}`)),
                                  n.includes.map((e) =>
                                      (0, i.jsx)(
                                          e$,
                                          {
                                              icon:
                                                  "app_channel" === e.icon && e.creates && l?.isPrivate === !0
                                                      ? ew.AppsLockIcon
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
                              ? (0, i.jsx)(u.E, {
                                    variant: "body-sm/normal",
                                    color: "text-feedback-critical",
                                    role: "alert",
                                    children: w.intl.formatToPlainString(y.default.Z36A4Q, {
                                        views: s.map((e) => e.name).join(", "),
                                    }),
                                })
                              : null,
                          a?.unplacedNotice != null
                              ? (0, i.jsx)(u.E, {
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
                          (0, i.jsx)(u.E, {
                              variant: "body-sm/medium",
                              color: "text-subtle",
                              children: w.intl.string(y.default.pPFwQW),
                          }),
                          (0, i.jsx)("ul", {
                              className: eG.Ge,
                              children: n.botPermissions.map((e) =>
                                  (0, i.jsx)(e$, { icon: eA.ShieldIcon, label: e }, e),
                              ),
                          }),
                      ],
                  })
                : null,
            n.devicePermissions.length > 0
                ? (0, i.jsxs)("section", {
                      className: eG.uW,
                      children: [
                          (0, i.jsx)(u.E, {
                              variant: "body-sm/medium",
                              color: "text-subtle",
                              children: w.intl.string(y.default.LnqeFd),
                          }),
                          (0, i.jsx)("ul", {
                              className: eG.Ge,
                              children: n.devicePermissions.map((e) =>
                                  (0, i.jsx)(e$, { icon: eF[e], label: w.intl.string(B.sP[e]) }, e),
                              ),
                          }),
                      ],
                  })
                : null,
            (0, i.jsxs)("div", {
                className: eG.W0,
                children: [
                    null != l || n.appChannelsPrivateDenied
                        ? (0, i.jsx)(eM, {
                              label: w.intl.string(y.default.Ibrgwj),
                              checked: l?.isPrivate === !0,
                              onChange: l?.setPrivate,
                              disabled: n.saving || null == l,
                          })
                        : null,
                    null != a
                        ? (0, i.jsx)(ez, {
                              navId: "conjure-publish-launchable",
                              label: w.intl.string(y.default["v/8/7j"]),
                              info: w.intl.string(y.default.HueT9h),
                              placement: a,
                              view: a.draft.activity,
                              onView: a.setActivity,
                              onSwitch: a.setLaunchable,
                              disabled: n.saving,
                          })
                        : null,
                    null == a || a.personal
                        ? null
                        : (0, i.jsx)(ez, {
                              navId: "conjure-publish-pinnable",
                              label: w.intl.string(y.default.N2EkbR),
                              info: w.intl.string(y.default["7emJXn"]),
                              placement: a,
                              view: a.draft.voiceChannel,
                              onView: a.setVoiceChannel,
                              onSwitch: a.setPinnableInVoice,
                              disabled: n.saving,
                          }),
                    (0, i.jsx)(e_, { remix: n.remix, disabled: n.saving }),
                ],
            }),
        ],
    });
}
function ez(e) {
    let { navId: n, label: l, info: a, placement: t, view: s, onView: r, onSwitch: o, disabled: c } = e;
    if (t.views.length < 2) return (0, i.jsx)(eM, { label: l, info: a, checked: null != s, onChange: o, disabled: c });
    let u = [
        ...t
            .surfaceChoices(s)
            .filter((e) => null != e.value)
            .map((e) => ({ id: `view-${e.value}`, label: e.label, value: e.value })),
        { id: "off", label: w.intl.string(y.default.bcboiR), value: null },
    ];
    return (0, i.jsx)(eU, { navId: n, label: l, info: a, options: u, value: s, onChange: r, disabled: c });
}
function eM(e) {
    let { label: n, info: l, checked: a, onChange: t, disabled: s } = e;
    return (0, i.jsx)(eT, {
        label: n,
        info: l,
        children: (0, i.jsx)(eI.d, { label: n, hideLabel: !0, checked: a, disabled: s, onChange: t }),
    });
}
function eW(e) {
    let { row: n } = e;
    return n.missing
        ? (0, i.jsx)(e$, {
              icon: eE.AppsIcon,
              label: w.intl.formatToPlainString(y.default.qRfT8T, { view: n.name }),
              invalid: !0,
              detail: n.channels.map((e) => `#${e}`).join(", "),
          })
        : 0 === n.channels.length
          ? (0, i.jsx)(e$, { icon: eE.AppsIcon, label: n.name })
          : (0, i.jsx)(e$, {
                icon: eE.AppsIcon,
                label: n.channels.join(", "),
                kind: w.intl.string(y.default.xI4N6Q),
                isNew: n.createsChannel,
            });
}
function e$(e) {
    let { icon: n, label: l, isNew: a = !1, invalid: t = !1, kind: s, detail: r } = e;
    return (0, i.jsxs)("li", {
        className: eG.nM,
        children: [
            (0, i.jsx)(n, { size: "refresh_sm", color: "currentColor", className: eG.aL, "aria-hidden": !0 }),
            (0, i.jsx)("div", {
                className: eG.xZ,
                children: (0, i.jsx)(u.E, {
                    variant: "body-md/medium",
                    color: t ? "text-feedback-critical" : "text-default",
                    lineClamp: 1,
                    children: l,
                }),
            }),
            null != s
                ? (0, i.jsx)("div", {
                      className: eG.Ji,
                      children: (0, i.jsx)(u.E, { variant: "body-xs/normal", color: "text-subtle", children: s }),
                  })
                : null,
            null != r && "" !== r
                ? (0, i.jsx)("div", {
                      className: eG.qn,
                      children: (0, i.jsx)(u.E, {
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
                      children: (0, i.jsx)(eS.E, { type: "new", variant: "primary" }),
                  })
                : null,
        ],
    });
}
var eO = l(701750);
let eY = ["profile", "settings"];
function eq(e) {
    return 1 - (1 - e) ** 3;
}
function eB(e, n) {
    return "settings" === e ? w.intl.string(y.default.Ob7znG) : w.intl.string(n ? y.default.Jozt2g : y.default.bf78Om);
}
function eX(e) {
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
            className: eO.wx,
            children: [
                (0, i.jsx)("div", {
                    className: eO.Ci,
                    "aria-hidden": !0,
                    children: eY.map((e, n) => (0, i.jsx)("span", { className: n === s ? eO.eY : eO.PM }, e)),
                }),
                (0, i.jsxs)("div", {
                    ref: t,
                    className: eO.Lv,
                    tabIndex: -1,
                    children: [
                        (0, i.jsx)(K.A, {
                            children: w.intl.formatToPlainString(y.default.rkQv0y, { step: s + 1, count: eY.length }),
                        }),
                        (0, i.jsx)("div", {
                            className: eO.YC,
                            children: eY.map((e) =>
                                (0, i.jsxs)(
                                    "div",
                                    {
                                        className: e === n ? eO.DD : eO.pu,
                                        children: [
                                            (0, i.jsx)(J.D, {
                                                variant: "heading-lg/medium",
                                                color: "text-strong",
                                                children: eB(e, l),
                                            }),
                                            (0, i.jsx)(u.E, {
                                                variant: "body-sm/normal",
                                                color: "text-subtle",
                                                children:
                                                    "profile" === e
                                                        ? w.intl.string(y.default.YvPWQN)
                                                        : w.intl.string(l ? y.default.VML2cf : y.default.g5df3h),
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
function eH(e) {
    let { review: n, project: l, revealCard: t, onConjureIcon: s, onConjureCover: o } = e,
        { identity: c } = n,
        { reducedMotion: d } = a.useContext(ee.C),
        m = t || d.enabled,
        [h, g] = a.useState(m),
        { spin: f } = (0, p.z)(
            {
                spin: +!!m,
                delay: 150,
                config: { duration: 800, easing: eq },
                onRest: (e) => {
                    1 === e.value.spin && g(!0);
                },
            },
            "respect-motion-settings",
        ),
        { fade: v } = (0, p.z)({ fade: +!!m, delay: 150, config: { duration: 300 } }, "respect-motion-settings"),
        { owner: x } = (0, el.A)(l, !0),
        j = w.intl.string(y.default.knevPu),
        b = w.intl.string(y.default.ynaGa1),
        C = n.editable
            ? (0, i.jsx)(eb, { fill: !0, iconURL: c.iconURL, onUpload: c.setIcon, onConjure: s })
            : null != c.iconURL
              ? (0, i.jsx)("img", { alt: "", src: c.iconURL, className: eO.Kk })
              : (0, i.jsx)(es.A, {
                    applicationId: l.preview_application_id ?? l.application_id,
                    name: n.name,
                    glyphSize: 20,
                    className: eO.oL,
                }),
        N = n.editable
            ? (0, i.jsx)("div", {
                  className: eO.uE,
                  children: (0, i.jsx)(en.w, {
                      label: j,
                      hideLabel: !0,
                      value: n.name,
                      onChange: n.setName,
                      placeholder: w.intl.string(y.default["BC/eIO"]),
                      error: n.nameError ?? void 0,
                      maxLength: 128,
                      disabled: n.saving,
                      autoComplete: "off",
                      paddingBlock: "md",
                      paddingInline: "sm",
                      textVariant: "heading-lg/medium",
                      preview: (e) =>
                          "" !== e
                              ? (0, i.jsx)(u.E, {
                                    tag: "span",
                                    variant: "heading-lg/medium",
                                    color: "text-strong",
                                    children: e,
                                })
                              : null,
                  }),
              })
            : (0, i.jsx)(J.D, { variant: "heading-lg/medium", color: "text-strong", lineClamp: 1, children: n.name }),
        A = n.editable
            ? (0, i.jsx)("div", {
                  className: eO.uE,
                  children: (0, i.jsx)(en.w, {
                      label: b,
                      hideLabel: !0,
                      multiline: !0,
                      value: c.description,
                      onChange: c.setDescription,
                      placeholder: w.intl.string(y.default["I+3UTL"]),
                      maxLength: 400,
                      disabled: n.saving,
                      paddingBlock: "md",
                      paddingInline: "sm",
                      textVariant: "body-sm/normal",
                      preview: (e) =>
                          "" !== e
                              ? (0, i.jsx)(u.E, {
                                    tag: "span",
                                    variant: "body-sm/normal",
                                    color: "text-subtle",
                                    children: e,
                                })
                              : null,
                  }),
              })
            : "" !== c.description
              ? (0, i.jsx)(u.E, {
                    className: eO.h_,
                    variant: "body-sm/normal",
                    color: "text-subtle",
                    children: c.description,
                })
              : null;
    return (0, i.jsxs)("div", {
        className: eO.Du,
        children: [
            n.managedCopy ? (0, i.jsx)(et.A, { projectId: n.projectId }) : null,
            (0, i.jsx)("div", {
                className: eO.cW,
                children: (0, i.jsx)(r.animated.div, {
                    className: eO.zW,
                    inert: !h,
                    style: {
                        opacity: v,
                        transform: f.to((e) => `rotateY(${(e - 1) * 360}deg) scale(${0.9 + 0.1 * e})`),
                    },
                    children: (0, i.jsx)(ea.A, {
                        projectId: l.id,
                        coverURL: c.coverURL,
                        renderCover: n.editable
                            ? (e) =>
                                  (0, i.jsx)(ej, {
                                      coverURL: c.coverURL,
                                      className: e,
                                      onUpload: c.setCover,
                                      onConjure: o,
                                  })
                            : void 0,
                        previewTags: !0,
                        icon: C,
                        name: N,
                        description: A,
                        footer: null != x ? (0, i.jsx)(ei.A, { creator: x, guildId: l.guild_id ?? null }) : null,
                    }),
                }),
            }),
        ],
    });
}
function eQ(e) {
    let { review: n } = e;
    return (0, i.jsx)("div", { className: eO.Du, children: (0, i.jsx)(eV, { review: n }) });
}
var eZ = l(315629),
    eK = l(516521),
    eJ = l(99235);
function e0(e) {
    let { handleRef: n, children: l } = e,
        t = a.useRef(null);
    a.useImperativeHandle(n, () => ({ scrollToTop: () => t.current?.scrollToTop() }), []);
    let r = a.useRef(null),
        o = a.useRef(null),
        [c, u] = a.useState(!1);
    return (
        a.useEffect(() => {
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
                    className: eJ.Bi,
                    children: [
                        (0, i.jsx)("div", {
                            className: eJ.Ob,
                            "aria-hidden": !0,
                            children: (0, i.jsx)(eZ.h, { ref: o, color: "blue", className: eJ.ys }),
                        }),
                        (0, i.jsx)(eK.Ch, {
                            ref: t,
                            className: eJ.XG,
                            disableFocusRingScope: !0,
                            children: (0, i.jsxs)("div", {
                                className: eJ.Qs,
                                children: [l, (0, i.jsx)("div", { ref: r })],
                            }),
                        }),
                    ],
                }),
                (0, i.jsx)("div", { className: s()(eJ.Rv, { [eJ.a0]: c }), "aria-hidden": !0 }),
            ],
        })
    );
}
var e1 = l(787032);
let e2 = { mass: 1, tension: 300, friction: 28, clamp: !0 };
function e5(e) {
    let { projectId: n, publishOptions: l, entryPoint: t, savingRef: s, transitionState: r, onClose: c } = e,
        u = (0, P.Ay)(n, l),
        d = (0, o.bG)([E.Ay], () => E.Ay.getProject(n), [n]);
    return (a.useEffect(() => {
        (null == d || null == u) && c();
    }, [d, u, c]),
    null == d || null == u)
        ? null
        : (0, i.jsx)(e7, { project: d, publish: u, entryPoint: t, savingRef: s, transitionState: r, onClose: c });
}
function e7(e) {
    let { project: n, publish: l, entryPoint: t, savingRef: N, transitionState: P, onClose: F } = e,
        K = (function (e, n) {
            var l;
            let i = (0, _.A)(e.id),
                t = (0, D.AJ)(e.id),
                s = ((l = e.id), (0, o.bG)([Y.A], () => Y.A.getPublishStatus(l)?.previewDevicePermissions ?? X)),
                r = (function (e) {
                    let n = (0, H.A)(e),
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
                [u, d] = a.useState(e.name),
                [m, p] = a.useState(!1),
                [h, g] = a.useState(!1),
                f = (0, E.PV)(e),
                v = u.trim(),
                x = f ? (0, z.p)(v) : null,
                j = "guild" === e.install_scope,
                b = (0, o.bG)([E.Ay], () => E.Ay.getIntegrationStatus(e.id), [e.id]),
                C = (0, q.Zu)(b),
                N = (0, o.bG)(
                    [R.A, L.A, T.A],
                    () => {
                        let l = j && null != n ? R.A.getGuild(n) : null;
                        return null != l && null != C && T.A.can(Q.xBc.MANAGE_GUILD, l) ? (0, V.sD)(e, l, C) : null;
                    },
                    [j, n, C, e],
                ),
                A = a.useMemo(() => (null == N ? [] : (0, q.PR)(N)), [N]),
                I = (0, B.a1)(e, c, N),
                S = (function (e, n) {
                    let l = n?.views ?? null,
                        i = "user" === e.install_scope,
                        t = null != n && (0, $.l)(n.publishState),
                        s = l?.mounts.appChannels,
                        r = (0, o.cf)(
                            [W.A],
                            () =>
                                Object.fromEntries(
                                    (s ?? []).map((e) => {
                                        let { id: n } = e;
                                        return [n, W.A.getChannel(n)?.name];
                                    }),
                                ),
                            [s],
                        );
                    function c(e) {
                        return (0, M.$0)(e, {
                            personal: i,
                            live: t,
                            channelName: (e) => r[e],
                            buildAppChannels: n?.previewAppChannels,
                        });
                    }
                    let [u, d] = a.useState(() => (null == l ? null : c(l))),
                        [m, p] = a.useState(u);
                    if (null == u && null != l) {
                        let e = c(l);
                        (d(e), p(e));
                    }
                    let h = l?.views,
                        g = a.useMemo(() => (null == u || null == h ? null : (0, M.RX)(u, h)), [u, h]),
                        f = a.useCallback((e) => d((n) => (null == n ? n : e(n))), []);
                    if (null == u || null == m || null == l || null == h || null == g) return null;
                    let v = (e) => null != e && g.missingViews.includes(e),
                        x = (e) => [
                            ...(null != e && v(e)
                                ? [
                                      {
                                          value: e,
                                          label: w.intl.formatToPlainString(y.default.qRfT8T, { view: e }),
                                          missing: !0,
                                      },
                                  ]
                                : []),
                            ...h.map((e) => ({ value: e.id, label: e.name, missing: !1 })),
                        ],
                        j = g.channelErrors;
                    return {
                        views: h,
                        personal: i,
                        draft: u,
                        rows: (0, M.zw)(u, h, s ?? []),
                        setLaunchable: (e) => f((n) => ({ ...n, activity: e ? (0, M.k5)("activity", m, h) : null })),
                        setPinnableInVoice: (e) =>
                            f((n) => ({ ...n, voiceChannel: e && !i ? (0, M.k5)("voice_channel", m, h) : null })),
                        surfaceChoices: (e) => [
                            { value: null, label: w.intl.string(y.default.tkc5qm), missing: !1 },
                            ...x(e),
                        ],
                        channelChoices: (e) => x(e),
                        setActivity: (e) => f((n) => ({ ...n, activity: e })),
                        setVoiceChannel: (e) => f((n) => ({ ...n, voiceChannel: e })),
                        addAppChannel: () => f((e) => (0, M.fG)(e, h)),
                        removeAppChannel: (e) => f((n) => O(n, e, () => null)),
                        renameAppChannel: (e, n) => f((l) => O(l, e, (e) => ({ ...e, name: n }))),
                        setAppChannelView: (e, n) => f((l) => O(l, e, (e) => ({ ...e, view: n }))),
                        canAddAppChannel: !i && h.length > 0 && u.appChannels.length < 5,
                        hasExistingAppChannel: u.appChannels.some((e) => {
                            let { existing: n } = e;
                            return null != n;
                        }),
                        appChannelLimitHint: w.intl.formatToPlainString(y.default.K90CLK, { count: 5 }),
                        channelError: (e) => {
                            switch (j.get(e)) {
                                case "empty":
                                    return w.intl.string(y.default["6Eeo8t"]);
                                case "too_long":
                                    return w.intl.formatToPlainString(y.default["4dSq3U"], { max: 100 });
                                case "unusable":
                                    return w.intl.string(y.default.CUlTpp);
                                case "duplicate":
                                    return w.intl.string(y.default.k4F0ZO);
                                default:
                                    return null;
                            }
                        },
                        missingNotice:
                            0 === g.missingViews.length
                                ? null
                                : w.intl.formatToPlainString(y.default["4k/FdZ"], {
                                      views: g.missingViews.map((e) => h.find((n) => n.id === e)?.name ?? e).join(", "),
                                  }),
                        unplacedNotice:
                            0 === g.unplacedViews.length
                                ? null
                                : w.intl.formatToPlainString(y.default["9G0FW8"], {
                                      views: g.unplacedViews.map((e) => e.name).join(", "),
                                  }),
                        isMissing: v,
                        blocked: g.blocked,
                        wire: (0, M.OT)(u, m, { live: t, placed: l.placed }),
                    };
                })(e, c),
                P = null != S,
                F = a.useMemo(() => {
                    let n = (0, B.Dy)(e, c, I);
                    return P ? n.filter((e) => !Z.has(e.icon)) : n;
                }, [e, c, I, P]),
                K = c?.views?.mounts.appChannels,
                J = null == S ? F.filter((e) => e.creates).length : (0, M.F7)(S.draft, K ?? []),
                ee = J > 0 && "guild" === e.install_scope && e.guild_id === n,
                en = f && ee ? n : null,
                el = (0, o.bG)(
                    [R.A, T.A],
                    () => {
                        let e = null == en ? null : R.A.getGuild(en);
                        return (
                            null != e &&
                            T.A.can(Q.xBc.MANAGE_CHANNELS, e) &&
                            (0, k.n0)(Q.rbe.GUILD_APP, T.A.can(Q.xBc.VIEW_CHANNEL, e), T.A.can(Q.xBc.CONNECT, e))
                        );
                    },
                    [en],
                ),
                ei = (0, o.bG)([R.A], () => (null == n ? null : R.A.getGuild(n)), [n]),
                ea = (0, o.bG)([U.default], () => U.default.getCurrentUser());
            return {
                projectId: e.id,
                reason: I,
                personal: "user" === e.install_scope,
                editable: f,
                managedCopy: t,
                identity: i,
                name: u,
                setName: d,
                nameError: x,
                includes: F,
                placement: S,
                appChannelsPrivate: el ? { isPrivate: h, setPrivate: g, shared: null != S || J > 1 } : null,
                appChannelsPrivateDenied: ee && !el,
                devicePermissions: s,
                botPermissions: A,
                remix: r,
                destination:
                    "user" === e.install_scope
                        ? null != ea
                            ? { type: "account", user: ea }
                            : null
                        : null != ei
                          ? { type: "server", guild: ei }
                          : null,
                saving: m,
                save: async function (n) {
                    let { publishing: l, skipInvalidName: a = !1 } = n;
                    if (m || (null != x && !a)) return !1;
                    let t = null == x;
                    p(!0);
                    try {
                        if (
                            (f &&
                                ((t && v !== e.name) || i.changed) &&
                                (await (0, G.CW)(e.id, { ...i.changes, ...(t ? { name: v } : {}) })),
                            !(await r.save()))
                        )
                            throw Error("Saving who can make a copy failed");
                        return (l && null != N && (await (0, G.rj)(e.id, N)), !0);
                    } finally {
                        p(!1);
                    }
                },
            };
        })(n, l.guildId),
        [J, ee] = a.useState("profile"),
        { position: en } = (0, p.z)({ position: +("settings" === J), config: e2 }, "respect-motion-settings"),
        { ref: el, height: ei } = (0, C.Ay)(),
        { ref: ea, height: et } = (0, C.Ay)(),
        es = a.useRef(null),
        [er, eo] = a.useState(!1);
    a.useEffect(() => {
        P === h.ip.ENTERED && eo(!0);
    }, [P]);
    let [ec, eu] = a.useState(null);
    async function ed(e) {
        if (N.current) return null;
        (eu(null), (N.current = !0));
        try {
            return await K.save({ publishing: e, skipInvalidName: !e });
        } catch (n) {
            return (
                e ? eu((0, S.E)(n)) : (0, g.P0)({ text: w.intl.string(y.default.Fi7boI), variant: "critical" }), !1
            );
        } finally {
            N.current = !1;
        }
    }
    async function em(e) {
        (await ed(!1)) != null && (F(), e(n.id));
    }
    function ep(e) {
        (ee(e), es.current?.scrollToTop());
    }
    a.useEffect(() => {
        eu(null);
    }, [K.name, K.identity?.iconURL, K.identity?.description, K.identity?.coverURL, K.remix?.value]);
    let eh = ec ?? l.failure,
        eg =
            null != eh
                ? (0, i.jsx)(c.B, {
                      fullWidth: !1,
                      padding: { top: 8, right: 24, bottom: 0, left: 24 },
                      children: (0, i.jsx)(u.E, {
                          variant: "body-sm/normal",
                          color: "text-feedback-critical",
                          role: "alert",
                          children: eh,
                      }),
                  })
                : null,
        ef = l.disabled || null != K.nameError || K.placement?.blocked === !0;
    return (0, i.jsx)(d.d, {
        transitionState: P,
        onClose: F,
        dismissable: !K.saving,
        size: "md",
        "aria-label": eB(J, K.personal),
        children: (0, i.jsxs)("div", {
            className: e1.gY,
            children: [
                (0, i.jsx)("div", {
                    className: e1.AS,
                    children: (0, i.jsx)(f.m, {
                        text: w.intl.string(w.t.cpT0Cq),
                        children: (0, i.jsx)(v.K, {
                            icon: x.XLargeIcon,
                            variant: "icon-only",
                            size: "sm",
                            "aria-label": w.intl.string(w.t.cpT0Cq),
                            disabled: K.saving,
                            onClick: F,
                        }),
                    }),
                }),
                (0, i.jsx)(e0, {
                    handleRef: es,
                    children: (0, i.jsxs)("div", {
                        className: e1.S8,
                        children: [
                            (0, i.jsx)(eX, { step: J, personal: K.personal }),
                            (0, i.jsxs)(r.animated.div, {
                                className: e1.hP,
                                style: null != ei && null != et ? { height: en.to((e) => ei + (et - ei) * e) } : void 0,
                                children: [
                                    (0, i.jsx)(r.animated.div, {
                                        ref: el,
                                        className: e1.M6,
                                        inert: "profile" !== J,
                                        style: {
                                            transform: en.to((e) => `translateX(${-(100 * e)}%)`),
                                            visibility: en.to((e) => (e < 1 ? "visible" : "hidden")),
                                        },
                                        children: (0, i.jsx)(eH, {
                                            review: K,
                                            project: n,
                                            revealCard: er,
                                            onConjureIcon: () => em(I),
                                            onConjureCover: () => em(A),
                                        }),
                                    }),
                                    (0, i.jsx)(r.animated.div, {
                                        ref: ea,
                                        className: e1.M6,
                                        inert: "settings" !== J,
                                        style: {
                                            transform: en.to((e) => `translateX(${(1 - e) * 100}%)`),
                                            visibility: en.to((e) => (e > 0 ? "visible" : "hidden")),
                                        },
                                        children: (0, i.jsx)(eQ, { review: K }),
                                    }),
                                ],
                            }),
                        ],
                    }),
                }),
                eg,
                (0, i.jsx)(m.H, {
                    leading: (0, i.jsxs)("div", {
                        className: s()(e1.wu, { [e1.JY]: "settings" === J }),
                        children: [
                            (0, i.jsx)("div", {
                                className: e1.G4,
                                children: (0, i.jsx)(j.$, {
                                    variant: "secondary",
                                    text: w.intl.string(w.t["ETE/oC"]),
                                    disabled: K.saving,
                                    onClick: F,
                                }),
                            }),
                            "settings" === J
                                ? (0, i.jsx)(b.Q, {
                                      variant: "secondary",
                                      text: w.intl.string(w.t["13/7kX"]),
                                      disabled: K.saving,
                                      onClick: () => ep("profile"),
                                  })
                                : null,
                        ],
                    }),
                    actions: [
                        "profile" === J
                            ? {
                                  variant: "primary",
                                  text: w.intl.string(w.t.PDTjLN),
                                  disabled: null != K.nameError || K.saving,
                                  autoFocus: !1,
                                  onClick: () => ep("settings"),
                              }
                            : {
                                  variant: "primary",
                                  text: w.intl.string(y.default["120EFN"]),
                                  loading: K.saving,
                                  disabled: ef,
                                  autoFocus: !1,
                                  onClick: async function (e) {
                                      e.detail > 1 ||
                                          1 > en.get() ||
                                          (await (async function () {
                                              (await ed(!0)) === !0 &&
                                                  (l.run(
                                                      t,
                                                      (function (e) {
                                                          let { appChannelsPrivate: n, placement: l } = e;
                                                          return {
                                                              appChannelsPrivate: n?.isPrivate === !0,
                                                              ...(l?.wire != null ? { viewMounts: l.wire } : {}),
                                                          };
                                                      })(K),
                                                  ),
                                                  F());
                                          })());
                                  },
                              },
                    ],
                }),
            ],
        }),
    });
}
