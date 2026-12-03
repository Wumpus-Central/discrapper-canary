l.d(n, { default: () => eL });
var i = l(477900),
    a = l(582128),
    t = l(855986),
    s = l(234103),
    r = l(696208),
    o = l(858899),
    c = l(540665),
    u = l(258576),
    d = l(792996),
    m = l(260498),
    h = l(738604),
    p = l(495273),
    g = l(317525),
    v = l(71393),
    b = l(576705),
    f = l(287809),
    x = l(961553),
    j = l(838117),
    C = l(233470),
    N = l(951178),
    A = l(426035),
    I = l(277085),
    y = l(29790),
    w = l(734057),
    E = l(811587);
function P(e, n, l) {
    return { ...e, appChannels: e.appChannels.flatMap((e) => (e.key === n ? (l(e) ?? []) : e)) };
}
l(647193);
var S = l(722701),
    k = l(814662),
    L = l(984782);
let R = [];
var T = l(621709),
    _ = l(652215);
let G = new Set(["app_channel", N.q7.ACTIVITY, N.q7.VOICE_CHANNEL]);
var V = l(503698),
    F = l.n(V),
    D = l(31300),
    U = l(983851),
    q = l(323384),
    M = l(430392),
    O = l(794083),
    W = l(715641),
    Z = l(231483),
    z = l(757789),
    Y = l(534514),
    B = l(834730),
    H = l(95477),
    X = l(103557),
    $ = l(901117),
    Q = l(143129),
    J = l(939249),
    K = l(750943),
    ee = l(265872),
    en = l(165862),
    el = l(477782),
    ei = l(95635),
    ea = l(152367),
    et = l(805251),
    es = l(946274),
    er = l(535466),
    eo = l(407431),
    ec = l(559106),
    eu = l(715482),
    ed = l(866665),
    em = l(885574),
    eh = l(981161);
function ep(e) {
    let { label: n, labelId: l, info: a, children: t } = e;
    return (0, i.jsxs)("div", {
        className: eh.nM,
        children: [
            (0, i.jsxs)("div", {
                className: eh.Pf,
                children: [
                    (0, i.jsx)(B.E, {
                        id: l,
                        variant: "body-sm/medium",
                        color: "text-subtle",
                        "aria-hidden": null == l,
                        children: n,
                    }),
                    null != a
                        ? (0, i.jsx)(ed.m, {
                              text: a,
                              asContainer: !0,
                              ariaHidden: !0,
                              children: (0, i.jsx)(ec.vN, {
                                  children: (0, i.jsx)("span", {
                                      className: eh.pq,
                                      role: "img",
                                      "aria-label": a,
                                      tabIndex: 0,
                                      children: (0, i.jsx)(em.CircleInformationIcon, {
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
function eg(e) {
    let { navId: n, label: l, info: t, options: s, value: r, onChange: o, readOnly: c = !1, disabled: u } = e,
        [d, m] = a.useState(!1),
        h = a.useRef(null);
    function p() {
        (d && h.current?.focus({ preventScroll: !0 }), m(!1));
    }
    let g = a.useId(),
        v = a.useId(),
        b = s.find((e) => e.value === r);
    if (null == b) return null;
    let f = c || u;
    return (0, i.jsx)(ep, {
        label: l,
        labelId: g,
        info: t,
        children: (0, i.jsx)(ee.Y, {
            targetElementRef: h,
            shouldShow: d && !f,
            onRequestClose: p,
            position: "bottom",
            align: "right",
            animation: ee.Y.Animation.NONE,
            renderPopout: (e) => {
                let { closePopout: a } = e;
                return (0, i.jsx)(en.W, {
                    navId: n,
                    "aria-label": l,
                    onClose: a,
                    onSelect: a,
                    children: s.map((e) =>
                        (0, i.jsx)(
                            el.iD,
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
                return (0, i.jsx)(ec.vN, {
                    children: (0, i.jsxs)("button", {
                        ...a,
                        ref: h,
                        type: "button",
                        className: eh.hZ,
                        "aria-labelledby": `${g} ${v}`,
                        "aria-haspopup": "menu",
                        "aria-expanded": t,
                        disabled: f,
                        onClick: () => m((e) => !e),
                        children: [
                            (0, i.jsx)(B.E, {
                                id: v,
                                tag: "span",
                                variant: "body-sm/medium",
                                color: "none",
                                lineClamp: 1,
                                children: b.label,
                            }),
                            c
                                ? null
                                : (0, i.jsx)(eu.ChevronLargeDownIcon, {
                                      size: "xs",
                                      color: "currentColor",
                                      className: eh.ai,
                                  }),
                        ],
                    }),
                });
            },
        }),
    });
}
function ev(e) {
    let { remix: n, disabled: l } = e,
        { options: t, value: s, setValue: r, canChange: o } = n,
        c = a.useMemo(() => t.map((e) => ({ id: e.value, label: e.label, value: e.value })), [t]);
    return null == s
        ? null
        : (0, i.jsx)(eg, {
              navId: "conjure-publish-remix",
              label: d.intl.string(u.default["Z/NFcQ"]),
              info: d.intl.string(u.default["PuID+v"]),
              options: c,
              value: s,
              onChange: r,
              readOnly: !o,
              disabled: l,
          });
}
var eb = l(229171);
let ef = { screen_capture: D.ScreenIcon, connect_user_to_voice: U.VoiceNormalIcon },
    ex = {
        app_channel: q.AppsIcon,
        [N.q7.BOT]: M.RobotIcon,
        [N.q7.ACTIVITY]: O.ActivitiesIcon,
        [N.q7.VOICE_CHANNEL]: U.VoiceNormalIcon,
        [N.q7.PROFILE_WIDGET]: W.BadgeIcon,
        [N.q7.AUTOMOD]: Z.ShieldIcon,
        [N.q7.OVERLAY]: z.WindowTopIcon,
    };
function ej(e) {
    let { review: n, onConjureIcon: l } = e,
        { identity: a, appChannelsPrivate: t, placement: s } = n,
        r = s?.rows ?? [],
        o = r.filter((e) => e.missing),
        c = d.intl.string(n.personal ? u.default.Jozt2g : u.default.FXaXce);
    return (0, i.jsxs)("div", {
        className: eb.zH,
        children: [
            (0, i.jsxs)("div", {
                className: eb.Lv,
                children: [
                    (0, i.jsx)(Y.D, { variant: "heading-lg/medium", color: "text-strong", children: c }),
                    (0, i.jsx)(B.E, {
                        variant: "body-sm/normal",
                        color: "text-subtle",
                        children: d.intl.string(u.default["hPCH/D"]),
                    }),
                ],
            }),
            n.managedCopy ? (0, i.jsx)(eo.A, { projectId: n.projectId }) : null,
            (0, i.jsx)(eA, { review: n, onConjureIcon: l }),
            n.editable
                ? (0, i.jsxs)(i.Fragment, {
                      children: [
                          (0, i.jsxs)("div", {
                              className: eb.ZZ,
                              children: [
                                  (0, i.jsx)(B.E, {
                                      variant: "body-sm/medium",
                                      color: "text-subtle",
                                      "aria-hidden": !0,
                                      children: d.intl.string(u.default.knevPu),
                                  }),
                                  (0, i.jsx)(H.k, {
                                      label: d.intl.string(u.default.knevPu),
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
                              className: eb.ZZ,
                              children: [
                                  (0, i.jsx)(B.E, {
                                      variant: "body-sm/medium",
                                      color: "text-subtle",
                                      "aria-hidden": !0,
                                      children: d.intl.string(u.default.ynaGa1),
                                  }),
                                  (0, i.jsx)(X.f, {
                                      label: d.intl.string(u.default.ynaGa1),
                                      hideLabel: !0,
                                      placeholder: d.intl.string(u.default["I+3UTL"]),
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
                      className: eb.ZZ,
                      children: [
                          (0, i.jsx)(B.E, {
                              variant: "body-md/semibold",
                              color: "text-strong",
                              lineClamp: 1,
                              children: n.name,
                          }),
                          "" !== a.description
                              ? (0, i.jsx)(B.E, {
                                    variant: "body-sm/normal",
                                    color: "text-subtle",
                                    lineClamp: 3,
                                    children: a.description,
                                })
                              : null,
                      ],
                  }),
            r.length > 0 || n.includes.length > 0
                ? (0, i.jsxs)("section", {
                      className: eb.uW,
                      children: [
                          (0, i.jsx)(B.E, {
                              variant: "body-sm/medium",
                              color: "text-subtle",
                              children: d.intl.string(u.default.BqNMms),
                          }),
                          (0, i.jsxs)("ul", {
                              className: eb.Ge,
                              children: [
                                  r.map((e) => (0, i.jsx)(ew, { row: e }, `view:${e.view}`)),
                                  n.includes.map((e) =>
                                      (0, i.jsx)(
                                          eE,
                                          {
                                              icon:
                                                  "app_channel" === e.icon && e.creates && t?.isPrivate === !0
                                                      ? $.AppsLockIcon
                                                      : ex[e.icon],
                                              label: e.label,
                                              isNew: e.isNew,
                                          },
                                          e.key,
                                      ),
                                  ),
                              ],
                          }),
                          o.length > 0
                              ? (0, i.jsx)(B.E, {
                                    variant: "body-sm/normal",
                                    color: "text-feedback-critical",
                                    role: "alert",
                                    children: d.intl.formatToPlainString(u.default.Z36A4Q, {
                                        views: o.map((e) => e.name).join(", "),
                                    }),
                                })
                              : null,
                          s?.unplacedNotice != null
                              ? (0, i.jsx)(B.E, {
                                    variant: "body-sm/normal",
                                    color: "text-feedback-warning",
                                    children: s.unplacedNotice,
                                })
                              : null,
                      ],
                  })
                : null,
            n.botPermissions.length > 0
                ? (0, i.jsxs)("section", {
                      className: eb.uW,
                      children: [
                          (0, i.jsx)(B.E, {
                              variant: "body-sm/medium",
                              color: "text-subtle",
                              children: d.intl.string(u.default.BQlj3j),
                          }),
                          (0, i.jsx)("ul", {
                              className: eb.Ge,
                              children: n.botPermissions.map((e) =>
                                  (0, i.jsx)(eE, { icon: Z.ShieldIcon, label: e }, e),
                              ),
                          }),
                      ],
                  })
                : null,
            n.devicePermissions.length > 0
                ? (0, i.jsxs)("section", {
                      className: eb.uW,
                      children: [
                          (0, i.jsx)(B.E, {
                              variant: "body-sm/medium",
                              color: "text-subtle",
                              children: d.intl.string(u.default.LnqeFd),
                          }),
                          (0, i.jsx)("ul", {
                              className: eb.Ge,
                              children: n.devicePermissions.map((e) =>
                                  (0, i.jsx)(eE, { icon: ef[e], label: d.intl.string(L.sP[e]) }, e),
                              ),
                          }),
                      ],
                  })
                : null,
            (0, i.jsxs)("div", {
                className: eb.W0,
                children: [
                    (0, i.jsx)(ev, { remix: n.remix, disabled: n.saving }),
                    null != t || n.appChannelsPrivateDenied
                        ? (0, i.jsx)(eN, {
                              label: d.intl.string(u.default.Ibrgwj),
                              checked: t?.isPrivate === !0,
                              onChange: t?.setPrivate,
                              disabled: n.saving || null == t,
                          })
                        : null,
                    null != s
                        ? (0, i.jsx)(eC, {
                              navId: "conjure-publish-launchable",
                              label: d.intl.string(u.default["v/8/7j"]),
                              info: d.intl.string(u.default.HueT9h),
                              placement: s,
                              view: s.draft.activity,
                              onView: s.setActivity,
                              onSwitch: s.setLaunchable,
                              disabled: n.saving,
                          })
                        : null,
                    null == s || s.personal
                        ? null
                        : (0, i.jsx)(eC, {
                              navId: "conjure-publish-pinnable",
                              label: d.intl.string(u.default.N2EkbR),
                              info: d.intl.string(u.default["7emJXn"]),
                              placement: s,
                              view: s.draft.voiceChannel,
                              onView: s.setVoiceChannel,
                              onSwitch: s.setPinnableInVoice,
                              disabled: n.saving,
                          }),
                ],
            }),
        ],
    });
}
function eC(e) {
    let { navId: n, label: l, info: a, placement: t, view: s, onView: r, onSwitch: o, disabled: c } = e;
    if (t.views.length < 2) return (0, i.jsx)(eN, { label: l, info: a, checked: null != s, onChange: o, disabled: c });
    let m = [
        ...t
            .surfaceChoices(s)
            .filter((e) => null != e.value)
            .map((e) => ({ id: `view-${e.value}`, label: e.label, value: e.value })),
        { id: "off", label: d.intl.string(u.default.bcboiR), value: null },
    ];
    return (0, i.jsx)(eg, { navId: n, label: l, info: a, options: m, value: s, onChange: r, disabled: c });
}
function eN(e) {
    let { label: n, info: l, checked: a, onChange: t, disabled: s } = e;
    return (0, i.jsx)(ep, {
        label: n,
        info: l,
        children: (0, i.jsx)(Q.d, { label: n, hideLabel: !0, checked: a, disabled: s, onChange: t }),
    });
}
function eA(e) {
    let { review: n, onConjureIcon: l } = e,
        { identity: t } = n,
        s = a.useRef(null),
        r = a.useCallback(() => s.current?.activateUploadDialogue(), []);
    return n.editable
        ? (0, i.jsxs)("div", {
              className: eb.My,
              children: [
                  (0, i.jsx)(ey, {
                      onUpload: r,
                      onConjure: l,
                      children: (e) => (0, i.jsx)(eI, { iconURL: t.iconURL, onClick: e }),
                  }),
                  (0, i.jsx)(es.Ay, {
                      ref: s,
                      className: eb.Fg,
                      multiple: !1,
                      filters: [{ name: d.intl.string(d.t["Sp2NF+"]), extensions: er.En }],
                      maxFileSizeBytes: er.Q0,
                      onChange: t.setIcon,
                      onFileSizeError: () => (0, o.P0)({ text: d.intl.string(u.default.ZTAAMc), variant: "critical" }),
                      "aria-hidden": !0,
                  }),
              ],
          })
        : null != t.iconURL
          ? (0, i.jsx)("img", { className: eb.Ug, src: t.iconURL, alt: "" })
          : null;
}
function eI(e) {
    let { iconURL: n, onClick: l } = e;
    return null != n
        ? (0, i.jsxs)(J.D, {
              className: eb.gb,
              "aria-label": d.intl.string(d.t["6yrpFR"]),
              onClick: l,
              children: [
                  (0, i.jsx)("img", { className: eb.Dp, src: n, alt: "" }),
                  (0, i.jsx)("span", {
                      className: eb.E7,
                      "aria-hidden": !0,
                      children: (0, i.jsx)(K.ImagePlusIcon, { size: "xs", color: "currentColor" }),
                  }),
              ],
          })
        : (0, i.jsx)(J.D, {
              className: F()(eb.gb, eb.YX),
              "aria-label": d.intl.string(d.t["MsUY/S"]),
              onClick: l,
              children: (0, i.jsx)(K.ImagePlusIcon, { size: "md", color: "currentColor" }),
          });
}
function ey(e) {
    let { onUpload: n, onConjure: l, children: t } = e,
        [s, r] = a.useState(!1),
        o = a.useRef(null),
        c = a.useCallback(() => r(!1), []);
    return (0, i.jsx)(ee.Y, {
        targetElementRef: o,
        shouldShow: s,
        onRequestClose: c,
        position: "bottom",
        align: "left",
        animation: ee.Y.Animation.NONE,
        renderPopout: (e) => {
            let { closePopout: a } = e;
            return (0, i.jsxs)(en.W, {
                navId: "conjure-app-icon",
                "aria-label": d.intl.string(d.t["6yrpFR"]),
                onClose: a,
                onSelect: a,
                children: [
                    (0, i.jsx)(el.Dr, {
                        id: "conjure-app-icon-upload",
                        label: d.intl.string(d.t["MsUY/S"]),
                        iconLeft: ei.UploadIcon,
                        leadingAccessory: { type: "icon", icon: ei.UploadIcon },
                        action: () => {
                            (c(), n());
                        },
                    }),
                    (0, i.jsx)(el.Dr, {
                        id: "conjure-app-icon-conjure",
                        label: d.intl.string(u.default["oAG/BY"]),
                        iconLeft: ea.MagicWandIcon,
                        leadingAccessory: { type: "icon", icon: ea.MagicWandIcon },
                        action: () => {
                            (c(), l());
                        },
                    }),
                ],
            });
        },
        children: () => (0, i.jsx)("div", { ref: o, children: t(() => r((e) => !e)) }),
    });
}
function ew(e) {
    let { row: n } = e;
    return n.missing
        ? (0, i.jsx)(eE, {
              icon: q.AppsIcon,
              label: d.intl.formatToPlainString(u.default.qRfT8T, { view: n.name }),
              invalid: !0,
              detail: n.channels.map((e) => `#${e}`).join(", "),
          })
        : 0 === n.channels.length
          ? (0, i.jsx)(eE, { icon: q.AppsIcon, label: n.name })
          : (0, i.jsx)(eE, {
                icon: q.AppsIcon,
                label: n.channels.join(", "),
                kind: d.intl.string(u.default.xI4N6Q),
                isNew: n.createsChannel,
            });
}
function eE(e) {
    let { icon: n, label: l, isNew: a = !1, invalid: t = !1, kind: s, detail: r } = e;
    return (0, i.jsxs)("li", {
        className: eb.nM,
        children: [
            (0, i.jsx)(n, { size: "refresh_sm", color: "currentColor", className: eb.aL, "aria-hidden": !0 }),
            (0, i.jsx)("div", {
                className: eb.xZ,
                children: (0, i.jsx)(B.E, {
                    variant: "body-md/medium",
                    color: t ? "text-feedback-critical" : "text-default",
                    lineClamp: 1,
                    children: l,
                }),
            }),
            null != s
                ? (0, i.jsx)("div", {
                      className: eb.Ji,
                      children: (0, i.jsx)(B.E, { variant: "body-xs/normal", color: "text-subtle", children: s }),
                  })
                : null,
            null != r && "" !== r
                ? (0, i.jsx)("div", {
                      className: eb.qn,
                      children: (0, i.jsx)(B.E, {
                          variant: "body-sm/normal",
                          color: "text-subtle",
                          lineClamp: 1,
                          children: r,
                      }),
                  })
                : null,
            a
                ? (0, i.jsx)("div", {
                      className: eb._V,
                      children: (0, i.jsx)(et.E, { type: "new", variant: "primary" }),
                  })
                : null,
        ],
    });
}
var eP = l(516521),
    eS = l(99235);
function ek(e) {
    let { children: n } = e,
        l = a.useRef(null),
        t = a.useRef(null),
        [s, r] = a.useState(!1);
    return (
        a.useEffect(() => {
            let e = l.current?.getScrollerNode(),
                n = t.current;
            if (null == e || null == n) return;
            let i = new IntersectionObserver(
                (e) => {
                    let [n] = e;
                    return r(n?.isIntersecting === !1);
                },
                { root: e },
            );
            return (i.observe(n), () => i.disconnect());
        }, []),
        (0, i.jsxs)(i.Fragment, {
            children: [
                (0, i.jsx)(eP.Ch, {
                    ref: l,
                    className: eS.XG,
                    disableFocusRingScope: !0,
                    children: (0, i.jsxs)("div", { className: eS.Qs, children: [n, (0, i.jsx)("div", { ref: t })] }),
                }),
                (0, i.jsx)("div", { className: F()(eS.Rv, { [eS.a0]: s }), "aria-hidden": !0 }),
            ],
        })
    );
}
function eL(e) {
    let { projectId: n, publishOptions: l, entryPoint: s, savingRef: r, transitionState: o, onClose: c } = e,
        u = (0, h.Ay)(n, l),
        d = (0, t.bG)([m.Ay], () => m.Ay.getProject(n), [n]);
    return (a.useEffect(() => {
        (null == d || null == u) && c();
    }, [d, u, c]),
    null == d || null == u)
        ? null
        : (0, i.jsx)(eR, { project: d, publish: u, entryPoint: s, savingRef: r, transitionState: o, onClose: c });
}
function eR(e) {
    let { project: n, publish: l, entryPoint: h, savingRef: N, transitionState: V, onClose: F } = e,
        D = (function (e, n) {
            var l;
            let i = (0, x.A)(e.id),
                s = (0, j.AJ)(e.id),
                r = ((l = e.id), (0, t.bG)([S.A], () => S.A.getPublishStatus(l)?.previewDevicePermissions ?? R)),
                o = (function (e) {
                    let n = (0, T.A)(e),
                        [l, i] = a.useState(null),
                        { mode: t, canChange: s, changeMode: r } = n,
                        o = a.useCallback(() => (null != l && l !== t && s ? r(l) : Promise.resolve(!0)), [l, t, s, r]);
                    return { options: n.options, value: l ?? t, setValue: i, canChange: s && !n.changing, save: o };
                })(e.id),
                c = (0, t.bG)([S.A], () => S.A.getPublishStatus(e.id), [e.id]),
                [h, N] = a.useState(e.name),
                [V, F] = a.useState(!1),
                [D, U] = a.useState(!1),
                q = (0, m.PV)(e),
                M = h.trim(),
                O = q ? (0, I.p)(M) : null,
                W = "guild" === e.install_scope,
                Z = (0, t.bG)([m.Ay], () => m.Ay.getIntegrationStatus(e.id), [e.id]),
                z = (0, k.Zu)(Z),
                Y = (0, t.bG)(
                    [v.A, g.A, b.A],
                    () => {
                        let l = W && null != n ? v.A.getGuild(n) : null;
                        return null != l && null != z && b.A.can(_.xBc.MANAGE_GUILD, l) ? (0, A.sD)(e, l, z) : null;
                    },
                    [W, n, z, e],
                ),
                B = a.useMemo(() => (null == Y ? [] : (0, k.PR)(Y)), [Y]),
                H = (0, L.a1)(e, c, Y),
                X = (function (e, n) {
                    let l = n?.views ?? null,
                        i = "user" === e.install_scope,
                        s = null != n && (0, E.l)(n.publishState),
                        r = l?.mounts.appChannels,
                        o = (0, t.cf)(
                            [w.A],
                            () =>
                                Object.fromEntries(
                                    (r ?? []).map((e) => {
                                        let { id: n } = e;
                                        return [n, w.A.getChannel(n)?.name];
                                    }),
                                ),
                            [r],
                        );
                    function c(e) {
                        return (0, y.$0)(e, {
                            personal: i,
                            live: s,
                            channelName: (e) => o[e],
                            buildAppChannels: n?.previewAppChannels,
                        });
                    }
                    let [m, h] = a.useState(() => (null == l ? null : c(l))),
                        [p, g] = a.useState(m);
                    if (null == m && null != l) {
                        let e = c(l);
                        (h(e), g(e));
                    }
                    let v = l?.views,
                        b = a.useMemo(() => (null == m || null == v ? null : (0, y.RX)(m, v)), [m, v]),
                        f = a.useCallback((e) => h((n) => (null == n ? n : e(n))), []);
                    if (null == m || null == p || null == l || null == v || null == b) return null;
                    let x = (e) => null != e && b.missingViews.includes(e),
                        j = (e) => [
                            ...(null != e && x(e)
                                ? [
                                      {
                                          value: e,
                                          label: d.intl.formatToPlainString(u.default.qRfT8T, { view: e }),
                                          missing: !0,
                                      },
                                  ]
                                : []),
                            ...v.map((e) => ({ value: e.id, label: e.name, missing: !1 })),
                        ],
                        C = b.channelErrors;
                    return {
                        views: v,
                        personal: i,
                        draft: m,
                        rows: (0, y.zw)(m, v, r ?? []),
                        setLaunchable: (e) => f((n) => ({ ...n, activity: e ? (0, y.k5)("activity", p, v) : null })),
                        setPinnableInVoice: (e) =>
                            f((n) => ({ ...n, voiceChannel: e && !i ? (0, y.k5)("voice_channel", p, v) : null })),
                        surfaceChoices: (e) => [
                            { value: null, label: d.intl.string(u.default.tkc5qm), missing: !1 },
                            ...j(e),
                        ],
                        channelChoices: (e) => j(e),
                        setActivity: (e) => f((n) => ({ ...n, activity: e })),
                        setVoiceChannel: (e) => f((n) => ({ ...n, voiceChannel: e })),
                        addAppChannel: () => f((e) => (0, y.fG)(e, v)),
                        removeAppChannel: (e) => f((n) => P(n, e, () => null)),
                        renameAppChannel: (e, n) => f((l) => P(l, e, (e) => ({ ...e, name: n }))),
                        setAppChannelView: (e, n) => f((l) => P(l, e, (e) => ({ ...e, view: n }))),
                        canAddAppChannel: !i && v.length > 0 && m.appChannels.length < 5,
                        hasExistingAppChannel: m.appChannels.some((e) => {
                            let { existing: n } = e;
                            return null != n;
                        }),
                        appChannelLimitHint: d.intl.formatToPlainString(u.default.K90CLK, { count: 5 }),
                        channelError: (e) => {
                            switch (C.get(e)) {
                                case "empty":
                                    return d.intl.string(u.default["6Eeo8t"]);
                                case "too_long":
                                    return d.intl.formatToPlainString(u.default["4dSq3U"], { max: 100 });
                                case "unusable":
                                    return d.intl.string(u.default.CUlTpp);
                                case "duplicate":
                                    return d.intl.string(u.default.k4F0ZO);
                                default:
                                    return null;
                            }
                        },
                        missingNotice:
                            0 === b.missingViews.length
                                ? null
                                : d.intl.formatToPlainString(u.default["4k/FdZ"], {
                                      views: b.missingViews.map((e) => v.find((n) => n.id === e)?.name ?? e).join(", "),
                                  }),
                        unplacedNotice:
                            0 === b.unplacedViews.length
                                ? null
                                : d.intl.formatToPlainString(u.default["9G0FW8"], {
                                      views: b.unplacedViews.map((e) => e.name).join(", "),
                                  }),
                        isMissing: x,
                        blocked: b.blocked,
                        wire: (0, y.OT)(m, p, { live: s, placed: l.placed }),
                    };
                })(e, c),
                $ = null != X,
                Q = a.useMemo(() => {
                    let n = (0, L.Dy)(e, c, H);
                    return $ ? n.filter((e) => !G.has(e.icon)) : n;
                }, [e, c, H, $]),
                J = c?.views?.mounts.appChannels,
                K = null == X ? Q.filter((e) => e.creates).length : (0, y.F7)(X.draft, J ?? []),
                ee = K > 0 && "guild" === e.install_scope && e.guild_id === n,
                en = q && ee ? n : null,
                el = (0, t.bG)(
                    [v.A, b.A],
                    () => {
                        let e = null == en ? null : v.A.getGuild(en);
                        return (
                            null != e &&
                            b.A.can(_.xBc.MANAGE_CHANNELS, e) &&
                            (0, p.n0)(_.rbe.GUILD_APP, b.A.can(_.xBc.VIEW_CHANNEL, e), b.A.can(_.xBc.CONNECT, e))
                        );
                    },
                    [en],
                ),
                ei = (0, t.bG)([v.A], () => (null == n ? null : v.A.getGuild(n)), [n]),
                ea = (0, t.bG)([f.default], () => f.default.getCurrentUser());
            return {
                projectId: e.id,
                reason: H,
                personal: "user" === e.install_scope,
                editable: q,
                managedCopy: s,
                identity: i,
                name: h,
                setName: N,
                nameError: O,
                includes: Q,
                placement: X,
                appChannelsPrivate: el ? { isPrivate: D, setPrivate: U, shared: null != X || K > 1 } : null,
                appChannelsPrivateDenied: ee && !el,
                devicePermissions: r,
                botPermissions: B,
                remix: o,
                destination:
                    "user" === e.install_scope
                        ? null != ea
                            ? { type: "account", user: ea }
                            : null
                        : null != ei
                          ? { type: "server", guild: ei }
                          : null,
                saving: V,
                save: async function (n) {
                    let { publishing: l } = n;
                    if (V || null != O) return !1;
                    F(!0);
                    try {
                        if (
                            (q && (M !== e.name || i.changed) && (await (0, C.CW)(e.id, { ...i.changes, name: M })),
                            !(await o.save()))
                        )
                            throw Error("Saving who can make a copy failed");
                        return (l && null != Y && (await (0, C.rj)(e.id, Y)), !0);
                    } finally {
                        F(!1);
                    }
                },
            };
        })(n, l.guildId);
    async function U(e) {
        N.current = !0;
        try {
            return await D.save({ publishing: e });
        } catch {
            return ((0, o.P0)({ text: d.intl.string(u.default.Fi7boI), variant: "critical" }), !1);
        } finally {
            N.current = !1;
        }
    }
    return (0, i.jsxs)(s.d, {
        transitionState: V,
        onClose: F,
        dismissable: !D.saving,
        size: "md",
        "aria-label": d.intl.string(D.personal ? u.default.Jozt2g : u.default.FXaXce),
        children: [
            (0, i.jsx)(ek, {
                children: (0, i.jsx)(ej, {
                    review: D,
                    onConjureIcon: async function () {
                        if (await U(!1)) {
                            var e;
                            (F(), (e = n.id), (0, c.dv)(e, d.intl.string(u.default["hOg/Uu"])));
                        }
                    },
                }),
            }),
            (0, i.jsx)(r.H, {
                actionsFullWidth: !0,
                actions: [
                    { variant: "secondary", text: d.intl.string(d.t["ETE/oC"]), disabled: D.saving, onClick: F },
                    {
                        variant: "primary",
                        text: d.intl.string(u.default["120EFN"]),
                        loading: D.saving,
                        disabled: l.disabled || null != D.nameError || D.placement?.blocked === !0,
                        autoFocus: !1,
                        onClick: async function () {
                            (await U(!0)) &&
                                (l.run(
                                    h,
                                    (function (e) {
                                        let { appChannelsPrivate: n, placement: l } = e;
                                        return {
                                            appChannelsPrivate: n?.isPrivate === !0,
                                            ...(l?.wire != null ? { viewMounts: l.wire } : {}),
                                        };
                                    })(D),
                                ),
                                F());
                        },
                    },
                ],
            }),
        ],
    });
}
