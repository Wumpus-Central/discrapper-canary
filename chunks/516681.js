l.d(n, { default: () => eT });
var i = l(477900),
    a = l(582128),
    t = l(855986),
    s = l(234103),
    r = l(331322),
    o = l(834730),
    c = l(696208),
    u = l(540665),
    d = l(258576),
    m = l(792996),
    h = l(260498),
    p = l(868193),
    f = l(738604),
    g = l(495273),
    v = l(317525),
    b = l(71393),
    x = l(576705),
    j = l(287809),
    C = l(961553),
    N = l(838117),
    A = l(233470),
    y = l(951178),
    I = l(426035),
    w = l(277085),
    E = l(29790),
    S = l(734057),
    P = l(811587);
function k(e, n, l) {
    return { ...e, appChannels: e.appChannels.flatMap((e) => (e.key === n ? (l(e) ?? []) : e)) };
}
l(647193);
var L = l(722701),
    R = l(814662),
    T = l(984782);
let _ = [];
var G = l(621709),
    V = l(652215);
let D = new Set(["app_channel", y.q7.ACTIVITY, y.q7.VOICE_CHANNEL]);
var F = l(503698),
    U = l.n(F),
    q = l(31300),
    M = l(983851),
    O = l(323384),
    W = l(430392),
    Z = l(794083),
    z = l(715641),
    B = l(231483),
    Y = l(757789),
    H = l(534514),
    X = l(95477),
    $ = l(103557),
    Q = l(901117),
    J = l(143129),
    K = l(858899),
    ee = l(939249),
    en = l(750943),
    el = l(265872),
    ei = l(165862),
    ea = l(477782),
    et = l(95635),
    es = l(152367),
    er = l(805251),
    eo = l(946274),
    ec = l(535466),
    eu = l(407431),
    ed = l(559106),
    em = l(715482),
    eh = l(866665),
    ep = l(885574),
    ef = l(981161);
function eg(e) {
    let { label: n, labelId: l, info: a, children: t } = e;
    return (0, i.jsxs)("div", {
        className: ef.nM,
        children: [
            (0, i.jsxs)("div", {
                className: ef.Pf,
                children: [
                    (0, i.jsx)(o.E, {
                        id: l,
                        variant: "body-sm/medium",
                        color: "text-subtle",
                        "aria-hidden": null == l,
                        children: n,
                    }),
                    null != a
                        ? (0, i.jsx)(eh.m, {
                              text: a,
                              asContainer: !0,
                              ariaHidden: !0,
                              children: (0, i.jsx)(ed.vN, {
                                  children: (0, i.jsx)("span", {
                                      className: ef.pq,
                                      role: "img",
                                      "aria-label": a,
                                      tabIndex: 0,
                                      children: (0, i.jsx)(ep.CircleInformationIcon, {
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
function ev(e) {
    let { navId: n, label: l, info: t, options: s, value: r, onChange: c, readOnly: u = !1, disabled: d } = e,
        [m, h] = a.useState(!1),
        p = a.useRef(null);
    function f() {
        (m && p.current?.focus({ preventScroll: !0 }), h(!1));
    }
    let g = a.useId(),
        v = a.useId(),
        b = s.find((e) => e.value === r);
    if (null == b) return null;
    let x = u || d;
    return (0, i.jsx)(eg, {
        label: l,
        labelId: g,
        info: t,
        children: (0, i.jsx)(el.Y, {
            targetElementRef: p,
            shouldShow: m && !x,
            onRequestClose: f,
            position: "bottom",
            align: "right",
            animation: el.Y.Animation.NONE,
            renderPopout: (e) => {
                let { closePopout: a } = e;
                return (0, i.jsx)(ei.W, {
                    navId: n,
                    "aria-label": l,
                    onClose: a,
                    onSelect: a,
                    children: s.map((e) =>
                        (0, i.jsx)(
                            ea.iD,
                            {
                                id: `${n}-${e.id}`,
                                group: n,
                                label: e.label,
                                checked: e.value === r,
                                action: () => {
                                    (f(), c(e.value));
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
                return (0, i.jsx)(ed.vN, {
                    children: (0, i.jsxs)("button", {
                        ...a,
                        ref: p,
                        type: "button",
                        className: ef.hZ,
                        "aria-labelledby": `${g} ${v}`,
                        "aria-haspopup": "menu",
                        "aria-expanded": t,
                        disabled: x,
                        onClick: () => h((e) => !e),
                        children: [
                            (0, i.jsx)(o.E, {
                                id: v,
                                tag: "span",
                                variant: "body-sm/medium",
                                color: "none",
                                lineClamp: 1,
                                children: b.label,
                            }),
                            u
                                ? null
                                : (0, i.jsx)(em.ChevronLargeDownIcon, {
                                      size: "xs",
                                      color: "currentColor",
                                      className: ef.ai,
                                  }),
                        ],
                    }),
                });
            },
        }),
    });
}
function eb(e) {
    let { remix: n, disabled: l } = e,
        { options: t, value: s, setValue: r, canChange: o } = n,
        c = a.useMemo(() => t.map((e) => ({ id: e.value, label: e.label, value: e.value })), [t]);
    return null == s
        ? null
        : (0, i.jsx)(ev, {
              navId: "conjure-publish-remix",
              label: m.intl.string(d.default["Z/NFcQ"]),
              info: m.intl.string(d.default["PuID+v"]),
              options: c,
              value: s,
              onChange: r,
              readOnly: !o,
              disabled: l,
          });
}
var ex = l(229171);
let ej = { screen_capture: q.ScreenIcon, connect_user_to_voice: M.VoiceNormalIcon },
    eC = {
        app_channel: O.AppsIcon,
        [y.q7.BOT]: W.RobotIcon,
        [y.q7.ACTIVITY]: Z.ActivitiesIcon,
        [y.q7.VOICE_CHANNEL]: M.VoiceNormalIcon,
        [y.q7.PROFILE_WIDGET]: z.BadgeIcon,
        [y.q7.AUTOMOD]: B.ShieldIcon,
        [y.q7.OVERLAY]: Y.WindowTopIcon,
    };
function eN(e) {
    let { review: n, onConjureIcon: l } = e,
        { identity: a, appChannelsPrivate: t, placement: s } = n,
        r = s?.rows ?? [],
        c = r.filter((e) => e.missing),
        u = m.intl.string(n.personal ? d.default.Jozt2g : d.default.FXaXce);
    return (0, i.jsxs)("div", {
        className: ex.zH,
        children: [
            (0, i.jsxs)("div", {
                className: ex.Lv,
                children: [
                    (0, i.jsx)(H.D, { variant: "heading-lg/medium", color: "text-strong", children: u }),
                    (0, i.jsx)(o.E, {
                        variant: "body-sm/normal",
                        color: "text-subtle",
                        children: m.intl.string(d.default["hPCH/D"]),
                    }),
                ],
            }),
            n.managedCopy ? (0, i.jsx)(eu.A, { projectId: n.projectId }) : null,
            (0, i.jsx)(eI, { review: n, onConjureIcon: l }),
            n.editable
                ? (0, i.jsxs)(i.Fragment, {
                      children: [
                          (0, i.jsxs)("div", {
                              className: ex.ZZ,
                              children: [
                                  (0, i.jsx)(o.E, {
                                      variant: "body-sm/medium",
                                      color: "text-subtle",
                                      "aria-hidden": !0,
                                      children: m.intl.string(d.default.knevPu),
                                  }),
                                  (0, i.jsx)(X.k, {
                                      label: m.intl.string(d.default.knevPu),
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
                              className: ex.ZZ,
                              children: [
                                  (0, i.jsx)(o.E, {
                                      variant: "body-sm/medium",
                                      color: "text-subtle",
                                      "aria-hidden": !0,
                                      children: m.intl.string(d.default.ynaGa1),
                                  }),
                                  (0, i.jsx)($.f, {
                                      label: m.intl.string(d.default.ynaGa1),
                                      hideLabel: !0,
                                      placeholder: m.intl.string(d.default["I+3UTL"]),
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
                      className: ex.ZZ,
                      children: [
                          (0, i.jsx)(o.E, {
                              variant: "body-md/semibold",
                              color: "text-strong",
                              lineClamp: 1,
                              children: n.name,
                          }),
                          "" !== a.description
                              ? (0, i.jsx)(o.E, {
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
                      className: ex.uW,
                      children: [
                          (0, i.jsx)(o.E, {
                              variant: "body-sm/medium",
                              color: "text-subtle",
                              children: m.intl.string(d.default.BqNMms),
                          }),
                          (0, i.jsxs)("ul", {
                              className: ex.Ge,
                              children: [
                                  r.map((e) => (0, i.jsx)(eS, { row: e }, `view:${e.view}`)),
                                  n.includes.map((e) =>
                                      (0, i.jsx)(
                                          eP,
                                          {
                                              icon:
                                                  "app_channel" === e.icon && e.creates && t?.isPrivate === !0
                                                      ? Q.AppsLockIcon
                                                      : eC[e.icon],
                                              label: e.label,
                                              isNew: e.isNew,
                                          },
                                          e.key,
                                      ),
                                  ),
                              ],
                          }),
                          c.length > 0
                              ? (0, i.jsx)(o.E, {
                                    variant: "body-sm/normal",
                                    color: "text-feedback-critical",
                                    role: "alert",
                                    children: m.intl.formatToPlainString(d.default.Z36A4Q, {
                                        views: c.map((e) => e.name).join(", "),
                                    }),
                                })
                              : null,
                          s?.unplacedNotice != null
                              ? (0, i.jsx)(o.E, {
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
                      className: ex.uW,
                      children: [
                          (0, i.jsx)(o.E, {
                              variant: "body-sm/medium",
                              color: "text-subtle",
                              children: m.intl.string(d.default.BQlj3j),
                          }),
                          (0, i.jsx)("ul", {
                              className: ex.Ge,
                              children: n.botPermissions.map((e) =>
                                  (0, i.jsx)(eP, { icon: B.ShieldIcon, label: e }, e),
                              ),
                          }),
                      ],
                  })
                : null,
            n.devicePermissions.length > 0
                ? (0, i.jsxs)("section", {
                      className: ex.uW,
                      children: [
                          (0, i.jsx)(o.E, {
                              variant: "body-sm/medium",
                              color: "text-subtle",
                              children: m.intl.string(d.default.LnqeFd),
                          }),
                          (0, i.jsx)("ul", {
                              className: ex.Ge,
                              children: n.devicePermissions.map((e) =>
                                  (0, i.jsx)(eP, { icon: ej[e], label: m.intl.string(T.sP[e]) }, e),
                              ),
                          }),
                      ],
                  })
                : null,
            (0, i.jsxs)("div", {
                className: ex.W0,
                children: [
                    (0, i.jsx)(eb, { remix: n.remix, disabled: n.saving }),
                    null != t || n.appChannelsPrivateDenied
                        ? (0, i.jsx)(ey, {
                              label: m.intl.string(d.default.Ibrgwj),
                              checked: t?.isPrivate === !0,
                              onChange: t?.setPrivate,
                              disabled: n.saving || null == t,
                          })
                        : null,
                    null != s
                        ? (0, i.jsx)(eA, {
                              navId: "conjure-publish-launchable",
                              label: m.intl.string(d.default["v/8/7j"]),
                              info: m.intl.string(d.default.HueT9h),
                              placement: s,
                              view: s.draft.activity,
                              onView: s.setActivity,
                              onSwitch: s.setLaunchable,
                              disabled: n.saving,
                          })
                        : null,
                    null == s || s.personal
                        ? null
                        : (0, i.jsx)(eA, {
                              navId: "conjure-publish-pinnable",
                              label: m.intl.string(d.default.N2EkbR),
                              info: m.intl.string(d.default["7emJXn"]),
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
function eA(e) {
    let { navId: n, label: l, info: a, placement: t, view: s, onView: r, onSwitch: o, disabled: c } = e;
    if (t.views.length < 2) return (0, i.jsx)(ey, { label: l, info: a, checked: null != s, onChange: o, disabled: c });
    let u = [
        ...t
            .surfaceChoices(s)
            .filter((e) => null != e.value)
            .map((e) => ({ id: `view-${e.value}`, label: e.label, value: e.value })),
        { id: "off", label: m.intl.string(d.default.bcboiR), value: null },
    ];
    return (0, i.jsx)(ev, { navId: n, label: l, info: a, options: u, value: s, onChange: r, disabled: c });
}
function ey(e) {
    let { label: n, info: l, checked: a, onChange: t, disabled: s } = e;
    return (0, i.jsx)(eg, {
        label: n,
        info: l,
        children: (0, i.jsx)(J.d, { label: n, hideLabel: !0, checked: a, disabled: s, onChange: t }),
    });
}
function eI(e) {
    let { review: n, onConjureIcon: l } = e,
        { identity: t } = n,
        s = a.useRef(null),
        r = a.useCallback(() => s.current?.activateUploadDialogue(), []);
    return n.editable
        ? (0, i.jsxs)("div", {
              className: ex.My,
              children: [
                  (0, i.jsx)(eE, {
                      onUpload: r,
                      onConjure: l,
                      children: (e) => (0, i.jsx)(ew, { iconURL: t.iconURL, onClick: e }),
                  }),
                  (0, i.jsx)(eo.Ay, {
                      ref: s,
                      className: ex.Fg,
                      multiple: !1,
                      filters: [{ name: m.intl.string(m.t["Sp2NF+"]), extensions: ec.En }],
                      maxFileSizeBytes: ec.Q0,
                      onChange: t.setIcon,
                      onFileSizeError: () => (0, K.P0)({ text: m.intl.string(d.default.ZTAAMc), variant: "critical" }),
                      "aria-hidden": !0,
                  }),
              ],
          })
        : null != t.iconURL
          ? (0, i.jsx)("img", { className: ex.Ug, src: t.iconURL, alt: "" })
          : null;
}
function ew(e) {
    let { iconURL: n, onClick: l } = e;
    return null != n
        ? (0, i.jsxs)(ee.D, {
              className: ex.gb,
              "aria-label": m.intl.string(m.t["6yrpFR"]),
              onClick: l,
              children: [
                  (0, i.jsx)("img", { className: ex.Dp, src: n, alt: "" }),
                  (0, i.jsx)("span", {
                      className: ex.E7,
                      "aria-hidden": !0,
                      children: (0, i.jsx)(en.ImagePlusIcon, { size: "xs", color: "currentColor" }),
                  }),
              ],
          })
        : (0, i.jsx)(ee.D, {
              className: U()(ex.gb, ex.YX),
              "aria-label": m.intl.string(m.t["MsUY/S"]),
              onClick: l,
              children: (0, i.jsx)(en.ImagePlusIcon, { size: "md", color: "currentColor" }),
          });
}
function eE(e) {
    let { onUpload: n, onConjure: l, children: t } = e,
        [s, r] = a.useState(!1),
        o = a.useRef(null),
        c = a.useCallback(() => r(!1), []);
    return (0, i.jsx)(el.Y, {
        targetElementRef: o,
        shouldShow: s,
        onRequestClose: c,
        position: "bottom",
        align: "left",
        animation: el.Y.Animation.NONE,
        renderPopout: (e) => {
            let { closePopout: a } = e;
            return (0, i.jsxs)(ei.W, {
                navId: "conjure-app-icon",
                "aria-label": m.intl.string(m.t["6yrpFR"]),
                onClose: a,
                onSelect: a,
                children: [
                    (0, i.jsx)(ea.Dr, {
                        id: "conjure-app-icon-upload",
                        label: m.intl.string(m.t["MsUY/S"]),
                        iconLeft: et.UploadIcon,
                        leadingAccessory: { type: "icon", icon: et.UploadIcon },
                        action: () => {
                            (c(), n());
                        },
                    }),
                    (0, i.jsx)(ea.Dr, {
                        id: "conjure-app-icon-conjure",
                        label: m.intl.string(d.default["oAG/BY"]),
                        iconLeft: es.MagicWandIcon,
                        leadingAccessory: { type: "icon", icon: es.MagicWandIcon },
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
function eS(e) {
    let { row: n } = e;
    return n.missing
        ? (0, i.jsx)(eP, {
              icon: O.AppsIcon,
              label: m.intl.formatToPlainString(d.default.qRfT8T, { view: n.name }),
              invalid: !0,
              detail: n.channels.map((e) => `#${e}`).join(", "),
          })
        : 0 === n.channels.length
          ? (0, i.jsx)(eP, { icon: O.AppsIcon, label: n.name })
          : (0, i.jsx)(eP, {
                icon: O.AppsIcon,
                label: n.channels.join(", "),
                kind: m.intl.string(d.default.xI4N6Q),
                isNew: n.createsChannel,
            });
}
function eP(e) {
    let { icon: n, label: l, isNew: a = !1, invalid: t = !1, kind: s, detail: r } = e;
    return (0, i.jsxs)("li", {
        className: ex.nM,
        children: [
            (0, i.jsx)(n, { size: "refresh_sm", color: "currentColor", className: ex.aL, "aria-hidden": !0 }),
            (0, i.jsx)("div", {
                className: ex.xZ,
                children: (0, i.jsx)(o.E, {
                    variant: "body-md/medium",
                    color: t ? "text-feedback-critical" : "text-default",
                    lineClamp: 1,
                    children: l,
                }),
            }),
            null != s
                ? (0, i.jsx)("div", {
                      className: ex.Ji,
                      children: (0, i.jsx)(o.E, { variant: "body-xs/normal", color: "text-subtle", children: s }),
                  })
                : null,
            null != r && "" !== r
                ? (0, i.jsx)("div", {
                      className: ex.qn,
                      children: (0, i.jsx)(o.E, {
                          variant: "body-sm/normal",
                          color: "text-subtle",
                          lineClamp: 1,
                          children: r,
                      }),
                  })
                : null,
            a
                ? (0, i.jsx)("div", {
                      className: ex._V,
                      children: (0, i.jsx)(er.E, { type: "new", variant: "primary" }),
                  })
                : null,
        ],
    });
}
var ek = l(516521),
    eL = l(99235);
function eR(e) {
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
                (0, i.jsx)(ek.Ch, {
                    ref: l,
                    className: eL.XG,
                    disableFocusRingScope: !0,
                    children: (0, i.jsxs)("div", { className: eL.Qs, children: [n, (0, i.jsx)("div", { ref: t })] }),
                }),
                (0, i.jsx)("div", { className: U()(eL.Rv, { [eL.a0]: s }), "aria-hidden": !0 }),
            ],
        })
    );
}
function eT(e) {
    let { projectId: n, publishOptions: l, entryPoint: s, savingRef: r, transitionState: o, onClose: c } = e,
        u = (0, f.Ay)(n, l),
        d = (0, t.bG)([h.Ay], () => h.Ay.getProject(n), [n]);
    return (a.useEffect(() => {
        (null == d || null == u) && c();
    }, [d, u, c]),
    null == d || null == u)
        ? null
        : (0, i.jsx)(e_, { project: d, publish: u, entryPoint: s, savingRef: r, transitionState: o, onClose: c });
}
function e_(e) {
    let { project: n, publish: l, entryPoint: f, savingRef: y, transitionState: F, onClose: U } = e,
        q = (function (e, n) {
            var l;
            let i = (0, C.A)(e.id),
                s = (0, N.AJ)(e.id),
                r = ((l = e.id), (0, t.bG)([L.A], () => L.A.getPublishStatus(l)?.previewDevicePermissions ?? _)),
                o = (function (e) {
                    let n = (0, G.A)(e),
                        [l, i] = a.useState(null),
                        { mode: t, canChange: s, changeMode: r } = n,
                        o = a.useCallback(() => (null != l && l !== t && s ? r(l) : Promise.resolve(!0)), [l, t, s, r]);
                    return { options: n.options, value: l ?? t, setValue: i, canChange: s && !n.changing, save: o };
                })(e.id),
                c = (0, t.bG)([L.A], () => L.A.getPublishStatus(e.id), [e.id]),
                [u, p] = a.useState(e.name),
                [f, y] = a.useState(!1),
                [F, U] = a.useState(!1),
                q = (0, h.PV)(e),
                M = u.trim(),
                O = q ? (0, w.p)(M) : null,
                W = "guild" === e.install_scope,
                Z = (0, t.bG)([h.Ay], () => h.Ay.getIntegrationStatus(e.id), [e.id]),
                z = (0, R.Zu)(Z),
                B = (0, t.bG)(
                    [b.A, v.A, x.A],
                    () => {
                        let l = W && null != n ? b.A.getGuild(n) : null;
                        return null != l && null != z && x.A.can(V.xBc.MANAGE_GUILD, l) ? (0, I.sD)(e, l, z) : null;
                    },
                    [W, n, z, e],
                ),
                Y = a.useMemo(() => (null == B ? [] : (0, R.PR)(B)), [B]),
                H = (0, T.a1)(e, c, B),
                X = (function (e, n) {
                    let l = n?.views ?? null,
                        i = "user" === e.install_scope,
                        s = null != n && (0, P.l)(n.publishState),
                        r = l?.mounts.appChannels,
                        o = (0, t.cf)(
                            [S.A],
                            () =>
                                Object.fromEntries(
                                    (r ?? []).map((e) => {
                                        let { id: n } = e;
                                        return [n, S.A.getChannel(n)?.name];
                                    }),
                                ),
                            [r],
                        );
                    function c(e) {
                        return (0, E.$0)(e, {
                            personal: i,
                            live: s,
                            channelName: (e) => o[e],
                            buildAppChannels: n?.previewAppChannels,
                        });
                    }
                    let [u, h] = a.useState(() => (null == l ? null : c(l))),
                        [p, f] = a.useState(u);
                    if (null == u && null != l) {
                        let e = c(l);
                        (h(e), f(e));
                    }
                    let g = l?.views,
                        v = a.useMemo(() => (null == u || null == g ? null : (0, E.RX)(u, g)), [u, g]),
                        b = a.useCallback((e) => h((n) => (null == n ? n : e(n))), []);
                    if (null == u || null == p || null == l || null == g || null == v) return null;
                    let x = (e) => null != e && v.missingViews.includes(e),
                        j = (e) => [
                            ...(null != e && x(e)
                                ? [
                                      {
                                          value: e,
                                          label: m.intl.formatToPlainString(d.default.qRfT8T, { view: e }),
                                          missing: !0,
                                      },
                                  ]
                                : []),
                            ...g.map((e) => ({ value: e.id, label: e.name, missing: !1 })),
                        ],
                        C = v.channelErrors;
                    return {
                        views: g,
                        personal: i,
                        draft: u,
                        rows: (0, E.zw)(u, g, r ?? []),
                        setLaunchable: (e) => b((n) => ({ ...n, activity: e ? (0, E.k5)("activity", p, g) : null })),
                        setPinnableInVoice: (e) =>
                            b((n) => ({ ...n, voiceChannel: e && !i ? (0, E.k5)("voice_channel", p, g) : null })),
                        surfaceChoices: (e) => [
                            { value: null, label: m.intl.string(d.default.tkc5qm), missing: !1 },
                            ...j(e),
                        ],
                        channelChoices: (e) => j(e),
                        setActivity: (e) => b((n) => ({ ...n, activity: e })),
                        setVoiceChannel: (e) => b((n) => ({ ...n, voiceChannel: e })),
                        addAppChannel: () => b((e) => (0, E.fG)(e, g)),
                        removeAppChannel: (e) => b((n) => k(n, e, () => null)),
                        renameAppChannel: (e, n) => b((l) => k(l, e, (e) => ({ ...e, name: n }))),
                        setAppChannelView: (e, n) => b((l) => k(l, e, (e) => ({ ...e, view: n }))),
                        canAddAppChannel: !i && g.length > 0 && u.appChannels.length < 5,
                        hasExistingAppChannel: u.appChannels.some((e) => {
                            let { existing: n } = e;
                            return null != n;
                        }),
                        appChannelLimitHint: m.intl.formatToPlainString(d.default.K90CLK, { count: 5 }),
                        channelError: (e) => {
                            switch (C.get(e)) {
                                case "empty":
                                    return m.intl.string(d.default["6Eeo8t"]);
                                case "too_long":
                                    return m.intl.formatToPlainString(d.default["4dSq3U"], { max: 100 });
                                case "unusable":
                                    return m.intl.string(d.default.CUlTpp);
                                case "duplicate":
                                    return m.intl.string(d.default.k4F0ZO);
                                default:
                                    return null;
                            }
                        },
                        missingNotice:
                            0 === v.missingViews.length
                                ? null
                                : m.intl.formatToPlainString(d.default["4k/FdZ"], {
                                      views: v.missingViews.map((e) => g.find((n) => n.id === e)?.name ?? e).join(", "),
                                  }),
                        unplacedNotice:
                            0 === v.unplacedViews.length
                                ? null
                                : m.intl.formatToPlainString(d.default["9G0FW8"], {
                                      views: v.unplacedViews.map((e) => e.name).join(", "),
                                  }),
                        isMissing: x,
                        blocked: v.blocked,
                        wire: (0, E.OT)(u, p, { live: s, placed: l.placed }),
                    };
                })(e, c),
                $ = null != X,
                Q = a.useMemo(() => {
                    let n = (0, T.Dy)(e, c, H);
                    return $ ? n.filter((e) => !D.has(e.icon)) : n;
                }, [e, c, H, $]),
                J = c?.views?.mounts.appChannels,
                K = null == X ? Q.filter((e) => e.creates).length : (0, E.F7)(X.draft, J ?? []),
                ee = K > 0 && "guild" === e.install_scope && e.guild_id === n,
                en = q && ee ? n : null,
                el = (0, t.bG)(
                    [b.A, x.A],
                    () => {
                        let e = null == en ? null : b.A.getGuild(en);
                        return (
                            null != e &&
                            x.A.can(V.xBc.MANAGE_CHANNELS, e) &&
                            (0, g.n0)(V.rbe.GUILD_APP, x.A.can(V.xBc.VIEW_CHANNEL, e), x.A.can(V.xBc.CONNECT, e))
                        );
                    },
                    [en],
                ),
                ei = (0, t.bG)([b.A], () => (null == n ? null : b.A.getGuild(n)), [n]),
                ea = (0, t.bG)([j.default], () => j.default.getCurrentUser());
            return {
                projectId: e.id,
                reason: H,
                personal: "user" === e.install_scope,
                editable: q,
                managedCopy: s,
                identity: i,
                name: u,
                setName: p,
                nameError: O,
                includes: Q,
                placement: X,
                appChannelsPrivate: el ? { isPrivate: F, setPrivate: U, shared: null != X || K > 1 } : null,
                appChannelsPrivateDenied: ee && !el,
                devicePermissions: r,
                botPermissions: Y,
                remix: o,
                destination:
                    "user" === e.install_scope
                        ? null != ea
                            ? { type: "account", user: ea }
                            : null
                        : null != ei
                          ? { type: "server", guild: ei }
                          : null,
                saving: f,
                save: async function (n) {
                    let { publishing: l } = n;
                    if (f || null != O) return !1;
                    y(!0);
                    try {
                        if (
                            (q && (M !== e.name || i.changed) && (await (0, A.CW)(e.id, { ...i.changes, name: M })),
                            !(await o.save()))
                        )
                            throw Error("Saving who can make a copy failed");
                        return (l && null != B && (await (0, A.rj)(e.id, B)), !0);
                    } finally {
                        y(!1);
                    }
                },
            };
        })(n, l.guildId),
        [M, O] = a.useState(null);
    async function W(e) {
        (O(null), (y.current = !0));
        try {
            return await q.save({ publishing: e });
        } catch (e) {
            return (O((0, p.E)(e)), !1);
        } finally {
            y.current = !1;
        }
    }
    a.useEffect(() => {
        O(null);
    }, [q.name, q.identity?.iconURL, q.identity?.description, q.remix?.value]);
    let Z = M ?? l.failure;
    return (0, i.jsxs)(s.d, {
        transitionState: F,
        onClose: U,
        dismissable: !q.saving,
        size: "md",
        "aria-label": m.intl.string(q.personal ? d.default.Jozt2g : d.default.FXaXce),
        children: [
            (0, i.jsx)(eR, {
                children: (0, i.jsx)(eN, {
                    review: q,
                    onConjureIcon: async function () {
                        if (await W(!1)) {
                            var e;
                            (U(), (e = n.id), (0, u.dv)(e, m.intl.string(d.default["hOg/Uu"])));
                        }
                    },
                }),
            }),
            null != Z
                ? (0, i.jsx)(r.B, {
                      fullWidth: !1,
                      padding: { top: 8, right: 24, bottom: 0, left: 24 },
                      children: (0, i.jsx)(o.E, {
                          variant: "body-sm/normal",
                          color: "text-feedback-critical",
                          role: "alert",
                          children: Z,
                      }),
                  })
                : null,
            (0, i.jsx)(c.H, {
                actionsFullWidth: !0,
                actions: [
                    { variant: "secondary", text: m.intl.string(m.t["ETE/oC"]), disabled: q.saving, onClick: U },
                    {
                        variant: "primary",
                        text: m.intl.string(d.default["120EFN"]),
                        loading: q.saving,
                        disabled: l.disabled || null != q.nameError || q.placement?.blocked === !0,
                        autoFocus: !1,
                        onClick: async function () {
                            (await W(!0)) &&
                                (l.run(
                                    f,
                                    (function (e) {
                                        let { appChannelsPrivate: n, placement: l } = e;
                                        return {
                                            appChannelsPrivate: n?.isPrivate === !0,
                                            ...(l?.wire != null ? { viewMounts: l.wire } : {}),
                                        };
                                    })(q),
                                ),
                                U());
                        },
                    },
                ],
            }),
        ],
    });
}
