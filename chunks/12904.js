l.d(n, { default: () => nn });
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
    p = l(231723),
    g = l(858899),
    v = l(866665),
    x = l(408278),
    f = l(972213),
    j = l(43990),
    b = l(123292),
    C = l(765671),
    N = l(540665),
    y = l(258576),
    I = l(792996);
function w(e) {
    return (0, N.dv)(e, I.intl.string(y.default.tMXUiV));
}
function A(e) {
    return (0, N.dv)(e, I.intl.string(y.default["hOg/Uu"]));
}
var E = l(260498),
    L = l(868193),
    S = l(738604),
    P = l(495273),
    k = l(317525),
    R = l(71393),
    T = l(576705),
    U = l(287809),
    D = l(961553),
    _ = l(838117),
    F = l(233470),
    G = l(951178),
    V = l(426035),
    z = l(277085),
    M = l(29790),
    O = l(734057),
    W = l(811587);
function q(e, n, l) {
    return { ...e, appChannels: e.appChannels.flatMap((e) => (e.key === n ? (l(e) ?? []) : e)) };
}
l(647193);
var Y = l(722701),
    $ = l(814662),
    X = l(984782);
let B = [];
var Z = l(621709),
    H = l(652215);
let Q = new Set(["app_channel", G.q7.ACTIVITY, G.q7.VOICE_CHANNEL]);
var J = l(140735),
    K = l(534514),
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
    ed = l(265872),
    eu = l(165862),
    em = l(477782),
    eh = l(95635),
    ep = l(152367),
    eg = l(946274),
    ev = l(535466),
    ex = l(502914);
function ef(e) {
    let { navId: n, label: t, onUpload: s, onConjure: r, targetClassName: o, align: c = "left", children: d } = e,
        [u, m] = a.useState(!1),
        h = a.useRef(null),
        p = a.useRef(null),
        v = a.useCallback(() => m(!1), []);
    return (0, i.jsxs)(i.Fragment, {
        children: [
            (0, i.jsx)(ed.Y, {
                targetElementRef: h,
                shouldShow: u,
                onRequestClose: v,
                position: "bottom",
                align: c,
                animation: ed.Y.Animation.NONE,
                renderPopout: (e) => {
                    let { closePopout: l } = e;
                    return (0, i.jsxs)(eu.W, {
                        navId: n,
                        "aria-label": t,
                        onClose: l,
                        onSelect: l,
                        children: [
                            (0, i.jsx)(em.Dr, {
                                id: `${n}-upload`,
                                label: I.intl.string(I.t["MsUY/S"]),
                                iconLeft: eh.UploadIcon,
                                leadingAccessory: { type: "icon", icon: eh.UploadIcon },
                                action: () => {
                                    (v(), p.current?.activateUploadDialogue());
                                },
                            }),
                            (0, i.jsx)(em.Dr, {
                                id: `${n}-conjure`,
                                label: I.intl.string(y.default.vrKnie),
                                iconLeft: ep.MagicWandIcon,
                                leadingAccessory: { type: "icon", icon: ep.MagicWandIcon },
                                action: () => {
                                    (v(), r());
                                },
                            }),
                        ],
                    });
                },
                children: () => (0, i.jsx)("div", { ref: h, className: o, children: d(() => m((e) => !e)) }),
            }),
            (0, i.jsx)(eg.Ay, {
                ref: p,
                className: ex.Fg,
                multiple: !1,
                filters: [{ name: I.intl.string(I.t["Sp2NF+"]), extensions: ev.En }],
                maxFileSizeBytes: ev.Q0,
                onChange: (e, n) => {
                    ev.tr.has(n.type)
                        ? s(e)
                        : (async function () {
                              let { openUploadError: e } = await Promise.resolve().then(l.bind(l, 23658));
                              e({ title: I.intl.string(I.t["0egKg3"]), help: I.intl.string(y.default.TWrjpi) });
                          })();
                },
                onFileSizeError: () => (0, g.P0)({ text: I.intl.string(y.default.ZTAAMc), variant: "critical" }),
                "aria-hidden": !0,
            }),
        ],
    });
}
function ej(e) {
    let { coverURL: n, className: l, onUpload: a, onConjure: t } = e,
        r = I.intl.string(null != n ? y.default.hWGi2y : y.default.HX14dX);
    return (0, i.jsx)(ef, {
        navId: "conjure-app-cover",
        label: r,
        onUpload: a,
        onConjure: t,
        targetClassName: ex.zt,
        align: "right",
        children: (e) =>
            null != n
                ? (0, i.jsxs)(er.D, {
                      className: s()(l, ex.cV),
                      "aria-label": r,
                      "aria-haspopup": "menu",
                      onClick: e,
                      children: [
                          (0, i.jsx)("img", { className: ex.N4, src: n, alt: "" }),
                          (0, i.jsx)("span", {
                              className: ex.E7,
                              "aria-hidden": !0,
                              children: (0, i.jsx)(eo.ImagePlusIcon, { size: "md", color: "currentColor" }),
                          }),
                      ],
                  })
                : (0, i.jsx)(er.D, {
                      className: s()(l, ex.cV, ex.bl),
                      "aria-haspopup": "menu",
                      onClick: e,
                      children: (0, i.jsxs)("span", {
                          className: ex.HF,
                          children: [
                              (0, i.jsx)(ec.PlusSmallIcon, { size: "sm", color: "currentColor", "aria-hidden": !0 }),
                              (0, i.jsx)(d.E, { tag: "span", variant: "body-md/medium", color: "none", children: r }),
                          ],
                      }),
                  }),
    });
}
function eb(e) {
    let { iconURL: n, onUpload: l, onConjure: a, fill: t = !1 } = e;
    return (0, i.jsx)("div", {
        className: s()(ex.My, { [ex.GS]: t }),
        children: (0, i.jsx)(ef, {
            navId: "conjure-app-icon",
            label: I.intl.string(I.t["6yrpFR"]),
            onUpload: l,
            onConjure: a,
            targetClassName: ex.aC,
            children: (e) => (0, i.jsx)(eC, { iconURL: n, onClick: e }),
        }),
    });
}
function eC(e) {
    let { iconURL: n, onClick: l } = e;
    return null != n
        ? (0, i.jsxs)(er.D, {
              className: ex.gb,
              "aria-label": I.intl.string(I.t["6yrpFR"]),
              "aria-haspopup": "menu",
              onClick: l,
              children: [
                  (0, i.jsx)("img", { className: ex.Dp, src: n, alt: "" }),
                  (0, i.jsx)("span", {
                      className: ex.E7,
                      "aria-hidden": !0,
                      children: (0, i.jsx)(eo.ImagePlusIcon, { size: "xs", color: "currentColor" }),
                  }),
              ],
          })
        : (0, i.jsx)(er.D, {
              className: s()(ex.gb, ex.YX),
              "aria-label": I.intl.string(I.t["MsUY/S"]),
              "aria-haspopup": "menu",
              onClick: l,
              children: (0, i.jsx)(eo.ImagePlusIcon, { size: "md", color: "currentColor" }),
          });
}
var eN = l(31300),
    ey = l(983851),
    eI = l(323384),
    ew = l(430392),
    eA = l(794083),
    eE = l(715641),
    eL = l(231483),
    eS = l(757789),
    eP = l(95477),
    ek = l(103557),
    eR = l(901117),
    eT = l(143129),
    eU = l(805251),
    eD = l(559106),
    e_ = l(715482),
    eF = l(885574),
    eG = l(981161);
function eV(e) {
    let { label: n, labelId: l, info: a, children: t } = e;
    return (0, i.jsxs)("div", {
        className: eG.nM,
        children: [
            (0, i.jsxs)("div", {
                className: eG.Pf,
                children: [
                    (0, i.jsx)(d.E, {
                        id: l,
                        variant: "body-sm/medium",
                        color: "text-subtle",
                        "aria-hidden": null == l,
                        children: n,
                    }),
                    null != a
                        ? (0, i.jsx)(v.m, {
                              text: a,
                              asContainer: !0,
                              ariaHidden: !0,
                              children: (0, i.jsx)(eD.vN, {
                                  children: (0, i.jsx)("span", {
                                      className: eG.pq,
                                      role: "img",
                                      "aria-label": a,
                                      tabIndex: 0,
                                      children: (0, i.jsx)(eF.CircleInformationIcon, {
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
            onChange: o,
            readOnly: c = !1,
            valueUnknown: u = !1,
            disabled: m,
        } = e,
        [h, p] = a.useState(!1),
        g = a.useRef(null);
    function v() {
        (h && g.current?.focus({ preventScroll: !0 }), p(!1));
    }
    let x = a.useId(),
        f = a.useId(),
        j = s.find((e) => e.value === r);
    if (null == j && !u) return null;
    let b = c || m;
    return (0, i.jsx)(eV, {
        label: l,
        labelId: x,
        info: t,
        children: (0, i.jsx)(ed.Y, {
            targetElementRef: g,
            shouldShow: h && !b,
            onRequestClose: v,
            position: "bottom",
            align: "right",
            animation: ed.Y.Animation.NONE,
            renderPopout: (e) => {
                let { closePopout: a } = e;
                return (0, i.jsx)(eu.W, {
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
                                    (v(), o(e.value));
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
                return (0, i.jsx)(eD.vN, {
                    children: (0, i.jsxs)("button", {
                        ...a,
                        ref: g,
                        type: "button",
                        className: eG.hZ,
                        "aria-labelledby": `${x} ${f}`,
                        "aria-haspopup": "menu",
                        "aria-expanded": t,
                        disabled: b,
                        onClick: () => p((e) => !e),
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
                                : (0, i.jsx)(e_.ChevronLargeDownIcon, {
                                      size: "xs",
                                      color: "currentColor",
                                      className: eG.ai,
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
        { options: t, value: s, setValue: r, canChange: o, loading: u, loadFailed: m, reload: h } = n,
        p = a.useMemo(() => t.map((e) => ({ id: e.value, label: e.label, value: e.value })), [t]);
    return null != s || u || m
        ? (0, i.jsxs)(i.Fragment, {
              children: [
                  (0, i.jsx)(ez, {
                      navId: "conjure-publish-remix",
                      label: I.intl.string(y.default["Z/NFcQ"]),
                      info: I.intl.string(y.default["PuID+v"]),
                      options: p,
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
var eO = l(229171);
let eW = { screen_capture: eN.ScreenIcon, connect_user_to_voice: ey.VoiceNormalIcon },
    eq = {
        app_channel: eI.AppsIcon,
        [G.q7.BOT]: ew.RobotIcon,
        [G.q7.ACTIVITY]: eA.ActivitiesIcon,
        [G.q7.VOICE_CHANNEL]: ey.VoiceNormalIcon,
        [G.q7.PROFILE_WIDGET]: eE.BadgeIcon,
        [G.q7.AUTOMOD]: eL.ShieldIcon,
        [G.q7.OVERLAY]: eS.WindowTopIcon,
    };
function eY(e) {
    let { review: n, onConjureIcon: l } = e,
        { identity: a } = n,
        t = I.intl.string(n.personal ? y.default.Jozt2g : y.default.FXaXce);
    return (0, i.jsxs)("div", {
        className: eO.zH,
        children: [
            (0, i.jsxs)("div", {
                className: eO.Lv,
                children: [
                    (0, i.jsx)(K.D, { variant: "heading-lg/medium", color: "text-strong", children: t }),
                    (0, i.jsx)(d.E, {
                        variant: "body-sm/normal",
                        color: "text-subtle",
                        children: I.intl.string(y.default["hPCH/D"]),
                    }),
                ],
            }),
            n.managedCopy ? (0, i.jsx)(et.A, { projectId: n.projectId }) : null,
            (0, i.jsx)(eZ, { review: n, onConjureIcon: l }),
            n.editable
                ? (0, i.jsxs)(i.Fragment, {
                      children: [
                          (0, i.jsxs)("div", {
                              className: eO.ZZ,
                              children: [
                                  (0, i.jsx)(d.E, {
                                      variant: "body-sm/medium",
                                      color: "text-subtle",
                                      "aria-hidden": !0,
                                      children: I.intl.string(y.default.knevPu),
                                  }),
                                  (0, i.jsx)(eP.k, {
                                      label: I.intl.string(y.default.knevPu),
                                      hideLabel: !0,
                                      value: n.name,
                                      onChange: n.setName,
                                      error: n.nameError,
                                      maxLength: 128,
                                      disabled: n.saving,
                                      fullWidth: !0,
                                  }),
                              ],
                          }),
                          (0, i.jsxs)("div", {
                              className: eO.ZZ,
                              children: [
                                  (0, i.jsx)(d.E, {
                                      variant: "body-sm/medium",
                                      color: "text-subtle",
                                      "aria-hidden": !0,
                                      children: I.intl.string(y.default.ynaGa1),
                                  }),
                                  (0, i.jsx)(ek.f, {
                                      label: I.intl.string(y.default.ynaGa1),
                                      hideLabel: !0,
                                      placeholder: I.intl.string(y.default["I+3UTL"]),
                                      value: a.description,
                                      onChange: a.setDescription,
                                      maxLength: 400,
                                      disabled: n.saving,
                                      rows: 5,
                                  }),
                              ],
                          }),
                      ],
                  })
                : (0, i.jsxs)("div", {
                      className: eO.ZZ,
                      children: [
                          (0, i.jsx)(d.E, {
                              variant: "body-md/semibold",
                              color: "text-strong",
                              lineClamp: 1,
                              children: n.name,
                          }),
                          "" !== a.description
                              ? (0, i.jsx)(d.E, {
                                    variant: "body-sm/normal",
                                    color: "text-subtle",
                                    lineClamp: 3,
                                    children: a.description,
                                })
                              : null,
                      ],
                  }),
            (0, i.jsx)(e$, { review: n }),
        ],
    });
}
function e$(e) {
    let {
            review: n,
            includesLabel: l = I.intl.string(y.default.BqNMms),
            botPermissionsLabel: a = I.intl.string(y.default.BQlj3j),
            copySettingLast: t = !1,
        } = e,
        { appChannelsPrivate: s, placement: r } = n,
        o = (0, i.jsx)(eM, { remix: n.remix, disabled: n.saving }),
        c = r?.rows ?? [],
        u = c.filter((e) => e.missing);
    return (0, i.jsxs)(i.Fragment, {
        children: [
            c.length > 0 || n.includes.length > 0
                ? (0, i.jsxs)("section", {
                      className: eO.uW,
                      children: [
                          (0, i.jsx)(d.E, { variant: "body-sm/medium", color: "text-subtle", children: l }),
                          (0, i.jsxs)("ul", {
                              className: eO.Ge,
                              children: [
                                  c.map((e) => (0, i.jsx)(eH, { row: e }, `view:${e.view}`)),
                                  n.includes.map((e) =>
                                      (0, i.jsx)(
                                          eQ,
                                          {
                                              icon:
                                                  "app_channel" === e.icon && e.creates && s?.isPrivate === !0
                                                      ? eR.AppsLockIcon
                                                      : eq[e.icon],
                                              label: e.label,
                                              isNew: e.isNew,
                                          },
                                          e.key,
                                      ),
                                  ),
                              ],
                          }),
                          u.length > 0
                              ? (0, i.jsx)(d.E, {
                                    variant: "body-sm/normal",
                                    color: "text-feedback-critical",
                                    role: "alert",
                                    children: I.intl.formatToPlainString(y.default.Z36A4Q, {
                                        views: u.map((e) => e.name).join(", "),
                                    }),
                                })
                              : null,
                          r?.unplacedNotice != null
                              ? (0, i.jsx)(d.E, {
                                    variant: "body-sm/normal",
                                    color: "text-feedback-warning",
                                    children: r.unplacedNotice,
                                })
                              : null,
                      ],
                  })
                : null,
            n.botPermissions.length > 0
                ? (0, i.jsxs)("section", {
                      className: eO.uW,
                      children: [
                          (0, i.jsx)(d.E, { variant: "body-sm/medium", color: "text-subtle", children: a }),
                          (0, i.jsx)("ul", {
                              className: eO.Ge,
                              children: n.botPermissions.map((e) =>
                                  (0, i.jsx)(eQ, { icon: eL.ShieldIcon, label: e }, e),
                              ),
                          }),
                      ],
                  })
                : null,
            n.devicePermissions.length > 0
                ? (0, i.jsxs)("section", {
                      className: eO.uW,
                      children: [
                          (0, i.jsx)(d.E, {
                              variant: "body-sm/medium",
                              color: "text-subtle",
                              children: I.intl.string(y.default.LnqeFd),
                          }),
                          (0, i.jsx)("ul", {
                              className: eO.Ge,
                              children: n.devicePermissions.map((e) =>
                                  (0, i.jsx)(eQ, { icon: eW[e], label: I.intl.string(X.sP[e]) }, e),
                              ),
                          }),
                      ],
                  })
                : null,
            (0, i.jsxs)("div", {
                className: eO.W0,
                children: [
                    t ? null : o,
                    null != s || n.appChannelsPrivateDenied
                        ? (0, i.jsx)(eB, {
                              label: I.intl.string(y.default.Ibrgwj),
                              checked: s?.isPrivate === !0,
                              onChange: s?.setPrivate,
                              disabled: n.saving || null == s,
                          })
                        : null,
                    null != r
                        ? (0, i.jsx)(eX, {
                              navId: "conjure-publish-launchable",
                              label: I.intl.string(y.default["v/8/7j"]),
                              info: I.intl.string(y.default.HueT9h),
                              placement: r,
                              view: r.draft.activity,
                              onView: r.setActivity,
                              onSwitch: r.setLaunchable,
                              disabled: n.saving,
                          })
                        : null,
                    null == r || r.personal
                        ? null
                        : (0, i.jsx)(eX, {
                              navId: "conjure-publish-pinnable",
                              label: I.intl.string(y.default.N2EkbR),
                              info: I.intl.string(y.default["7emJXn"]),
                              placement: r,
                              view: r.draft.voiceChannel,
                              onView: r.setVoiceChannel,
                              onSwitch: r.setPinnableInVoice,
                              disabled: n.saving,
                          }),
                    t ? o : null,
                ],
            }),
        ],
    });
}
function eX(e) {
    let { navId: n, label: l, info: a, placement: t, view: s, onView: r, onSwitch: o, disabled: c } = e;
    if (t.views.length < 2) return (0, i.jsx)(eB, { label: l, info: a, checked: null != s, onChange: o, disabled: c });
    let d = [
        ...t
            .surfaceChoices(s)
            .filter((e) => null != e.value)
            .map((e) => ({ id: `view-${e.value}`, label: e.label, value: e.value })),
        { id: "off", label: I.intl.string(y.default.bcboiR), value: null },
    ];
    return (0, i.jsx)(ez, { navId: n, label: l, info: a, options: d, value: s, onChange: r, disabled: c });
}
function eB(e) {
    let { label: n, info: l, checked: a, onChange: t, disabled: s } = e;
    return (0, i.jsx)(eV, {
        label: n,
        info: l,
        children: (0, i.jsx)(eT.d, { label: n, hideLabel: !0, checked: a, disabled: s, onChange: t }),
    });
}
function eZ(e) {
    let { review: n, onConjureIcon: l } = e,
        { identity: a } = n;
    return n.editable
        ? (0, i.jsx)(eb, { iconURL: a.iconURL, onUpload: a.setIcon, onConjure: l })
        : null != a.iconURL
          ? (0, i.jsx)("img", { className: eO.Ug, src: a.iconURL, alt: "" })
          : null;
}
function eH(e) {
    let { row: n } = e;
    return n.missing
        ? (0, i.jsx)(eQ, {
              icon: eI.AppsIcon,
              label: I.intl.formatToPlainString(y.default.qRfT8T, { view: n.name }),
              invalid: !0,
              detail: n.channels.map((e) => `#${e}`).join(", "),
          })
        : 0 === n.channels.length
          ? (0, i.jsx)(eQ, { icon: eI.AppsIcon, label: n.name })
          : (0, i.jsx)(eQ, {
                icon: eI.AppsIcon,
                label: n.channels.join(", "),
                kind: I.intl.string(y.default.xI4N6Q),
                isNew: n.createsChannel,
            });
}
function eQ(e) {
    let { icon: n, label: l, isNew: a = !1, invalid: t = !1, kind: s, detail: r } = e;
    return (0, i.jsxs)("li", {
        className: eO.nM,
        children: [
            (0, i.jsx)(n, { size: "refresh_sm", color: "currentColor", className: eO.aL, "aria-hidden": !0 }),
            (0, i.jsx)("div", {
                className: eO.xZ,
                children: (0, i.jsx)(d.E, {
                    variant: "body-md/medium",
                    color: t ? "text-feedback-critical" : "text-default",
                    lineClamp: 1,
                    children: l,
                }),
            }),
            null != s
                ? (0, i.jsx)("div", {
                      className: eO.Ji,
                      children: (0, i.jsx)(d.E, { variant: "body-xs/normal", color: "text-subtle", children: s }),
                  })
                : null,
            null != r && "" !== r
                ? (0, i.jsx)("div", {
                      className: eO.qn,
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
                      className: eO._V,
                      children: (0, i.jsx)(eU.E, { type: "new", variant: "primary" }),
                  })
                : null,
        ],
    });
}
var eJ = l(701750);
let eK = ["profile", "settings"];
function e0(e) {
    return 1 - (1 - e) ** 3;
}
function e1(e, n) {
    return "settings" === e ? I.intl.string(y.default.Ob7znG) : I.intl.string(n ? y.default.Jozt2g : y.default.bf78Om);
}
function e7(e) {
    let { step: n, personal: l } = e,
        t = a.useRef(null),
        s = eK.indexOf(n);
    return (
        a.useLayoutEffect(() => {
            t.current?.focus();
        }, []),
        a.useEffect(() => {
            "settings" === n && t.current?.focus();
        }, [n]),
        (0, i.jsxs)("div", {
            className: eJ.wx,
            children: [
                (0, i.jsx)("div", {
                    className: eJ.Ci,
                    "aria-hidden": !0,
                    children: eK.map((e, n) => (0, i.jsx)("span", { className: n === s ? eJ.eY : eJ.PM }, e)),
                }),
                (0, i.jsxs)("div", {
                    ref: t,
                    className: eJ.Lv,
                    tabIndex: -1,
                    children: [
                        (0, i.jsx)(J.A, {
                            children: I.intl.formatToPlainString(y.default.rkQv0y, { step: s + 1, count: eK.length }),
                        }),
                        (0, i.jsx)("div", {
                            className: eJ.YC,
                            children: eK.map((e) =>
                                (0, i.jsxs)(
                                    "div",
                                    {
                                        className: e === n ? eJ.DD : eJ.pu,
                                        children: [
                                            (0, i.jsx)(K.D, {
                                                variant: "heading-lg/medium",
                                                color: "text-strong",
                                                children: e1(e, l),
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
function e2(e) {
    let { review: n, project: l, revealCard: t, onConjureIcon: s, onConjureCover: o } = e,
        { identity: c } = n,
        { reducedMotion: u } = a.useContext(ee.C),
        m = t || u.enabled,
        [p, g] = a.useState(m),
        { spin: v } = (0, h.z)(
            {
                spin: +!!m,
                delay: 150,
                config: { duration: 800, easing: e0 },
                onRest: (e) => {
                    1 === e.value.spin && g(!0);
                },
            },
            "respect-motion-settings",
        ),
        { fade: x } = (0, h.z)({ fade: +!!m, delay: 150, config: { duration: 300 } }, "respect-motion-settings"),
        { owner: f } = (0, el.A)(l, !0),
        j = I.intl.string(y.default.knevPu),
        b = I.intl.string(y.default.ynaGa1),
        C = n.editable
            ? (0, i.jsx)(eb, { fill: !0, iconURL: c.iconURL, onUpload: c.setIcon, onConjure: s })
            : null != c.iconURL
              ? (0, i.jsx)("img", { alt: "", src: c.iconURL, className: eJ.Kk })
              : (0, i.jsx)(es.A, {
                    applicationId: l.preview_application_id ?? l.application_id,
                    name: n.name,
                    glyphSize: 20,
                    className: eJ.oL,
                }),
        N = n.editable
            ? (0, i.jsx)("div", {
                  className: eJ.uE,
                  children: (0, i.jsx)(en.w, {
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
            : (0, i.jsx)(K.D, { variant: "heading-lg/medium", color: "text-strong", lineClamp: 1, children: n.name }),
        w = n.editable
            ? (0, i.jsx)("div", {
                  className: eJ.uE,
                  children: (0, i.jsx)(en.w, {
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
                    className: eJ.h_,
                    variant: "body-sm/normal",
                    color: "text-subtle",
                    children: c.description,
                })
              : null;
    return (0, i.jsxs)("div", {
        className: eJ.Du,
        children: [
            n.managedCopy ? (0, i.jsx)(et.A, { projectId: n.projectId }) : null,
            (0, i.jsx)("div", {
                className: eJ.cW,
                children: (0, i.jsx)(r.animated.div, {
                    className: eJ.zW,
                    inert: !p,
                    style: {
                        opacity: x,
                        transform: v.to((e) => `rotateY(${(e - 1) * 360}deg) scale(${0.9 + 0.1 * e})`),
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
                        description: w,
                        footer: null != f ? (0, i.jsx)(ei.A, { creator: f, guildId: l.guild_id ?? null }) : null,
                    }),
                }),
            }),
        ],
    });
}
function e5(e) {
    let { review: n } = e;
    return (0, i.jsx)("div", {
        className: eJ.Du,
        children: (0, i.jsx)(e$, {
            review: n,
            includesLabel: n.personal ? void 0 : I.intl.string(y.default.URZXGf),
            botPermissionsLabel: I.intl.string(y.default.pPFwQW),
            copySettingLast: !0,
        }),
    });
}
var e3 = l(516521),
    e8 = l(315629),
    e4 = l(99235);
function e9(e) {
    let { glow: n = !1, handleRef: l, children: t } = e,
        r = a.useRef(null);
    a.useImperativeHandle(l, () => ({ scrollToTop: () => r.current?.scrollToTop() }), []);
    let o = a.useRef(null),
        c = a.useRef(null),
        [d, u] = a.useState(!1);
    (a.useEffect(() => {
        let e = r.current?.getScrollerNode(),
            n = o.current;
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
            let e = r.current?.getScrollerNode(),
                n = c.current;
            if (null == e || null == n) return;
            let l = () => {
                n.style.transform = `translateY(${-e.scrollTop}px)`;
            };
            return (e.addEventListener("scroll", l, { passive: !0 }), () => e.removeEventListener("scroll", l));
        }, []));
    let m = (0, i.jsx)(e3.Ch, {
        ref: r,
        className: e4.XG,
        disableFocusRingScope: !0,
        children: (0, i.jsxs)("div", { className: e4.Qs, children: [t, (0, i.jsx)("div", { ref: o })] }),
    });
    return (0, i.jsxs)(i.Fragment, {
        children: [
            n
                ? (0, i.jsxs)("div", {
                      className: e4.Bi,
                      children: [
                          (0, i.jsx)("div", {
                              className: e4.Ob,
                              "aria-hidden": !0,
                              children: (0, i.jsx)(e8.h, { ref: c, color: "blue", className: e4.ys }),
                          }),
                          m,
                      ],
                  })
                : m,
            (0, i.jsx)("div", { className: s()(e4.Rv, { [e4.a0]: d }), "aria-hidden": !0 }),
        ],
    });
}
var e6 = l(787032);
let ne = { mass: 1, tension: 300, friction: 28, clamp: !0 };
function nn(e) {
    let { projectId: n, publishOptions: l, entryPoint: t, savingRef: s, transitionState: r, onClose: c } = e,
        d = (0, S.Ay)(n, l),
        u = (0, o.bG)([E.Ay], () => E.Ay.getProject(n), [n]);
    return (a.useEffect(() => {
        (null == u || null == d) && c();
    }, [u, d, c]),
    null == u || null == d)
        ? null
        : (0, i.jsx)(nl, { project: u, publish: d, entryPoint: t, savingRef: s, transitionState: r, onClose: c });
}
function nl(e) {
    let { project: n, publish: l, entryPoint: t, savingRef: N, transitionState: S, onClose: G } = e,
        J = (function (e, n) {
            var l;
            let i = (0, D.A)(e.id),
                t = (0, _.AJ)(e.id),
                s = ((l = e.id), (0, o.bG)([Y.A], () => Y.A.getPublishStatus(l)?.previewDevicePermissions ?? B)),
                r = (function (e) {
                    let n = (0, Z.A)(e),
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
                [p, g] = a.useState(!1),
                v = (0, E.PV)(e),
                x = d.trim(),
                f = v ? (0, z.p)(x) : null,
                j = "guild" === e.install_scope,
                b = (0, o.bG)([E.Ay], () => E.Ay.getIntegrationStatus(e.id), [e.id]),
                C = (0, $.Zu)(b),
                N = (0, o.bG)(
                    [R.A, k.A, T.A],
                    () => {
                        let l = j && null != n ? R.A.getGuild(n) : null;
                        return null != l && null != C && T.A.can(H.xBc.MANAGE_GUILD, l) ? (0, V.sD)(e, l, C) : null;
                    },
                    [j, n, C, e],
                ),
                w = a.useMemo(() => (null == N ? [] : (0, $.PR)(N)), [N]),
                A = (0, X.a1)(e, c, N),
                L = (function (e, n) {
                    let l = n?.views ?? null,
                        i = "user" === e.install_scope,
                        t = null != n && (0, W.l)(n.publishState),
                        s = l?.mounts.appChannels,
                        r = (0, o.cf)(
                            [O.A],
                            () =>
                                Object.fromEntries(
                                    (s ?? []).map((e) => {
                                        let { id: n } = e;
                                        return [n, O.A.getChannel(n)?.name];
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
                    let [d, u] = a.useState(() => (null == l ? null : c(l))),
                        [m, h] = a.useState(d);
                    if (null == d && null != l) {
                        let e = c(l);
                        (u(e), h(e));
                    }
                    let p = l?.views,
                        g = a.useMemo(() => (null == d || null == p ? null : (0, M.RX)(d, p)), [d, p]),
                        v = a.useCallback((e) => u((n) => (null == n ? n : e(n))), []);
                    if (null == d || null == m || null == l || null == p || null == g) return null;
                    let x = (e) => null != e && g.missingViews.includes(e),
                        f = (e) => [
                            ...(null != e && x(e)
                                ? [
                                      {
                                          value: e,
                                          label: I.intl.formatToPlainString(y.default.qRfT8T, { view: e }),
                                          missing: !0,
                                      },
                                  ]
                                : []),
                            ...p.map((e) => ({ value: e.id, label: e.name, missing: !1 })),
                        ],
                        j = g.channelErrors;
                    return {
                        views: p,
                        personal: i,
                        draft: d,
                        rows: (0, M.zw)(d, p, s ?? []),
                        setLaunchable: (e) => v((n) => ({ ...n, activity: e ? (0, M.k5)("activity", m, p) : null })),
                        setPinnableInVoice: (e) =>
                            v((n) => ({ ...n, voiceChannel: e && !i ? (0, M.k5)("voice_channel", m, p) : null })),
                        surfaceChoices: (e) => [
                            { value: null, label: I.intl.string(y.default.tkc5qm), missing: !1 },
                            ...f(e),
                        ],
                        channelChoices: (e) => f(e),
                        setActivity: (e) => v((n) => ({ ...n, activity: e })),
                        setVoiceChannel: (e) => v((n) => ({ ...n, voiceChannel: e })),
                        addAppChannel: () => v((e) => (0, M.fG)(e, p)),
                        removeAppChannel: (e) => v((n) => q(n, e, () => null)),
                        renameAppChannel: (e, n) => v((l) => q(l, e, (e) => ({ ...e, name: n }))),
                        setAppChannelView: (e, n) => v((l) => q(l, e, (e) => ({ ...e, view: n }))),
                        canAddAppChannel: !i && p.length > 0 && d.appChannels.length < 5,
                        hasExistingAppChannel: d.appChannels.some((e) => {
                            let { existing: n } = e;
                            return null != n;
                        }),
                        appChannelLimitHint: I.intl.formatToPlainString(y.default.K90CLK, { count: 5 }),
                        channelError: (e) => {
                            switch (j.get(e)) {
                                case "empty":
                                    return I.intl.string(y.default["6Eeo8t"]);
                                case "too_long":
                                    return I.intl.formatToPlainString(y.default["4dSq3U"], { max: 100 });
                                case "unusable":
                                    return I.intl.string(y.default.CUlTpp);
                                case "duplicate":
                                    return I.intl.string(y.default.k4F0ZO);
                                default:
                                    return null;
                            }
                        },
                        missingNotice:
                            0 === g.missingViews.length
                                ? null
                                : I.intl.formatToPlainString(y.default["4k/FdZ"], {
                                      views: g.missingViews.map((e) => p.find((n) => n.id === e)?.name ?? e).join(", "),
                                  }),
                        unplacedNotice:
                            0 === g.unplacedViews.length
                                ? null
                                : I.intl.formatToPlainString(y.default["9G0FW8"], {
                                      views: g.unplacedViews.map((e) => e.name).join(", "),
                                  }),
                        isMissing: x,
                        blocked: g.blocked,
                        wire: (0, M.OT)(d, m, { live: t, placed: l.placed }),
                    };
                })(e, c),
                S = null != L,
                G = a.useMemo(() => {
                    let n = (0, X.Dy)(e, c, A);
                    return S ? n.filter((e) => !Q.has(e.icon)) : n;
                }, [e, c, A, S]),
                J = c?.views?.mounts.appChannels,
                K = null == L ? G.filter((e) => e.creates).length : (0, M.F7)(L.draft, J ?? []),
                ee = K > 0 && "guild" === e.install_scope && e.guild_id === n,
                en = v && ee ? n : null,
                el = (0, o.bG)(
                    [R.A, T.A],
                    () => {
                        let e = null == en ? null : R.A.getGuild(en);
                        return (
                            null != e &&
                            T.A.can(H.xBc.MANAGE_CHANNELS, e) &&
                            (0, P.n0)(H.rbe.GUILD_APP, T.A.can(H.xBc.VIEW_CHANNEL, e), T.A.can(H.xBc.CONNECT, e))
                        );
                    },
                    [en],
                ),
                ei = (0, o.bG)([R.A], () => (null == n ? null : R.A.getGuild(n)), [n]),
                ea = (0, o.bG)([U.default], () => U.default.getCurrentUser());
            return {
                projectId: e.id,
                reason: A,
                personal: "user" === e.install_scope,
                editable: v,
                managedCopy: t,
                identity: i,
                name: d,
                setName: u,
                nameError: f,
                includes: G,
                placement: L,
                appChannelsPrivate: el ? { isPrivate: p, setPrivate: g, shared: null != L || K > 1 } : null,
                appChannelsPrivateDenied: ee && !el,
                devicePermissions: s,
                botPermissions: w,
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
                    if (m || (null != f && !a)) return !1;
                    let t = null == f;
                    h(!0);
                    try {
                        if (
                            (v &&
                                ((t && x !== e.name) || i.changed) &&
                                (await (0, F.CW)(e.id, { ...i.changes, ...(t ? { name: x } : {}) })),
                            !(await r.save()))
                        )
                            throw Error("Saving who can make a copy failed");
                        return (l && null != N && (await (0, F.rj)(e.id, N)), !0);
                    } finally {
                        h(!1);
                    }
                },
            };
        })(n, l.guildId),
        [K] = a.useState(() => "first_publish" === J.reason),
        [ee, en] = a.useState("profile"),
        { position: el } = (0, h.z)({ position: +("settings" === ee), config: ne }, "respect-motion-settings"),
        { ref: ei, height: ea } = (0, C.Ay)(),
        { ref: et, height: es } = (0, C.Ay)(),
        er = a.useRef(null),
        [eo, ec] = a.useState(!1);
    a.useEffect(() => {
        S === p.ip.ENTERED && ec(!0);
    }, [S]);
    let [ed, eu] = a.useState(null);
    async function em(e) {
        if (N.current) return null;
        (eu(null), (N.current = !0));
        try {
            return await J.save({ publishing: e, skipInvalidName: !e });
        } catch (n) {
            return (
                e ? eu((0, L.E)(n)) : (0, g.P0)({ text: I.intl.string(y.default.Fi7boI), variant: "critical" }), !1
            );
        } finally {
            N.current = !1;
        }
    }
    async function eh(e) {
        (await em(!1)) != null && (G(), e(n.id));
    }
    async function ep() {
        (await em(!0)) === !0 &&
            (l.run(
                t,
                (function (e) {
                    let { appChannelsPrivate: n, placement: l } = e;
                    return {
                        appChannelsPrivate: n?.isPrivate === !0,
                        ...(l?.wire != null ? { viewMounts: l.wire } : {}),
                    };
                })(J),
            ),
            G());
    }
    function eg(e) {
        (en(e), er.current?.scrollToTop());
    }
    a.useEffect(() => {
        eu(null);
    }, [J.name, J.identity?.iconURL, J.identity?.description, J.identity?.coverURL, J.remix?.value]);
    let ev = ed ?? l.failure,
        ex =
            null != ev
                ? (0, i.jsx)(c.B, {
                      fullWidth: !1,
                      padding: { top: 8, right: 24, bottom: 0, left: 24 },
                      children: (0, i.jsx)(d.E, {
                          variant: "body-sm/normal",
                          color: "text-feedback-critical",
                          role: "alert",
                          children: ev,
                      }),
                  })
                : null,
        ef = l.disabled || null != J.nameError || J.placement?.blocked === !0,
        ej = { variant: "secondary", text: I.intl.string(I.t["ETE/oC"]), disabled: J.saving, onClick: G },
        eb = {
            variant: "primary",
            text: I.intl.string(y.default["120EFN"]),
            loading: J.saving,
            disabled: ef,
            autoFocus: !1,
            onClick: ep,
        };
    return K
        ? (0, i.jsx)(u.d, {
              transitionState: S,
              onClose: G,
              dismissable: !J.saving,
              size: "md",
              "aria-label": e1(ee, J.personal),
              children: (0, i.jsxs)("div", {
                  className: e6.gY,
                  children: [
                      (0, i.jsx)("div", {
                          className: e6.AS,
                          children: (0, i.jsx)(v.m, {
                              text: I.intl.string(I.t.cpT0Cq),
                              children: (0, i.jsx)(x.K, {
                                  icon: f.XLargeIcon,
                                  variant: "icon-only",
                                  size: "sm",
                                  "aria-label": I.intl.string(I.t.cpT0Cq),
                                  disabled: J.saving,
                                  onClick: G,
                              }),
                          }),
                      }),
                      (0, i.jsx)(e9, {
                          glow: !0,
                          handleRef: er,
                          children: (0, i.jsxs)("div", {
                              className: e6.S8,
                              children: [
                                  (0, i.jsx)(e7, { step: ee, personal: J.personal }),
                                  (0, i.jsxs)(r.animated.div, {
                                      className: e6.hP,
                                      style:
                                          null != ea && null != es
                                              ? { height: el.to((e) => ea + (es - ea) * e) }
                                              : void 0,
                                      children: [
                                          (0, i.jsx)(r.animated.div, {
                                              ref: ei,
                                              className: e6.M6,
                                              inert: "profile" !== ee,
                                              style: {
                                                  transform: el.to((e) => `translateX(${-(100 * e)}%)`),
                                                  visibility: el.to((e) => (e < 1 ? "visible" : "hidden")),
                                              },
                                              children: (0, i.jsx)(e2, {
                                                  review: J,
                                                  project: n,
                                                  revealCard: eo,
                                                  onConjureIcon: () => eh(A),
                                                  onConjureCover: () => eh(w),
                                              }),
                                          }),
                                          (0, i.jsx)(r.animated.div, {
                                              ref: et,
                                              className: e6.M6,
                                              inert: "settings" !== ee,
                                              style: {
                                                  transform: el.to((e) => `translateX(${(1 - e) * 100}%)`),
                                                  visibility: el.to((e) => (e > 0 ? "visible" : "hidden")),
                                              },
                                              children: (0, i.jsx)(e5, { review: J }),
                                          }),
                                      ],
                                  }),
                              ],
                          }),
                      }),
                      ex,
                      (0, i.jsx)(m.H, {
                          leading: (0, i.jsxs)("div", {
                              className: s()(e6.wu, { [e6.JY]: "settings" === ee }),
                              children: [
                                  (0, i.jsx)("div", { className: e6.G4, children: (0, i.jsx)(j.$, { ...ej }) }),
                                  "settings" === ee
                                      ? (0, i.jsx)(b.Q, {
                                            variant: "secondary",
                                            text: I.intl.string(I.t["13/7kX"]),
                                            disabled: J.saving,
                                            onClick: () => eg("profile"),
                                        })
                                      : null,
                              ],
                          }),
                          actions: [
                              "profile" === ee
                                  ? {
                                        variant: "primary",
                                        text: I.intl.string(I.t.PDTjLN),
                                        disabled: null != J.nameError || J.saving,
                                        autoFocus: !1,
                                        onClick: () => eg("settings"),
                                    }
                                  : {
                                        ...eb,
                                        onClick: async function (e) {
                                            e.detail > 1 || 1 > el.get() || (await ep());
                                        },
                                    },
                          ],
                      }),
                  ],
              }),
          })
        : (0, i.jsxs)(u.d, {
              transitionState: S,
              onClose: G,
              dismissable: !J.saving,
              size: "md",
              "aria-label": I.intl.string(J.personal ? y.default.Jozt2g : y.default.FXaXce),
              children: [
                  (0, i.jsx)(e9, { children: (0, i.jsx)(eY, { review: J, onConjureIcon: () => eh(A) }) }),
                  ex,
                  (0, i.jsx)(m.H, { actionsFullWidth: !0, actions: [ej, eb] }),
              ],
          });
}
