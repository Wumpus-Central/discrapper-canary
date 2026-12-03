l.d(n, { default: () => eP });
var i = l(477900),
    a = l(582128),
    t = l(855986),
    s = l(234103),
    r = l(696208),
    c = l(858899),
    o = l(540665),
    u = l(258576),
    d = l(792996),
    h = l(260498),
    m = l(769732),
    p = l(495273),
    v = l(71393),
    f = l(576705),
    g = l(287809),
    b = l(961553),
    x = l(838117),
    j = l(233470),
    C = l(951178),
    N = l(277085),
    I = l(29790),
    w = l(734057),
    y = l(811587);
function A(e, n, l) {
    return { ...e, appChannels: e.appChannels.flatMap((e) => (e.key === n ? (l(e) ?? []) : e)) };
}
l(647193);
var E = l(722701),
    P = l(984782);
let S = [];
var k = l(621709),
    L = l(652215);
let R = new Set(["app_channel", C.q7.ACTIVITY, C.q7.VOICE_CHANNEL]);
var T = l(503698),
    _ = l.n(T),
    V = l(31300),
    F = l(983851),
    D = l(323384),
    G = l(430392),
    q = l(794083),
    U = l(715641),
    M = l(231483),
    O = l(757789),
    W = l(534514),
    Z = l(834730),
    z = l(95477),
    Y = l(103557),
    H = l(901117),
    B = l(143129),
    X = l(939249),
    $ = l(750943),
    J = l(265872),
    Q = l(165862),
    K = l(477782),
    ee = l(95635),
    en = l(152367),
    el = l(805251),
    ei = l(946274),
    ea = l(535466),
    et = l(407431),
    es = l(559106),
    er = l(715482),
    ec = l(866665),
    eo = l(885574),
    eu = l(981161);
function ed(e) {
    let { label: n, labelId: l, info: a, children: t } = e;
    return (0, i.jsxs)("div", {
        className: eu.nM,
        children: [
            (0, i.jsxs)("div", {
                className: eu.Pf,
                children: [
                    (0, i.jsx)(Z.E, {
                        id: l,
                        variant: "body-sm/medium",
                        color: "text-subtle",
                        "aria-hidden": null == l,
                        children: n,
                    }),
                    null != a
                        ? (0, i.jsx)(ec.m, {
                              text: a,
                              asContainer: !0,
                              ariaHidden: !0,
                              children: (0, i.jsx)(es.vN, {
                                  children: (0, i.jsx)("span", {
                                      className: eu.pq,
                                      role: "img",
                                      "aria-label": a,
                                      tabIndex: 0,
                                      children: (0, i.jsx)(eo.CircleInformationIcon, {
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
function eh(e) {
    let { navId: n, label: l, info: t, options: s, value: r, onChange: c, readOnly: o = !1, disabled: u } = e,
        [d, h] = a.useState(!1),
        m = a.useRef(null);
    function p() {
        (d && m.current?.focus({ preventScroll: !0 }), h(!1));
    }
    let v = a.useId(),
        f = a.useId(),
        g = s.find((e) => e.value === r);
    if (null == g) return null;
    let b = o || u;
    return (0, i.jsx)(ed, {
        label: l,
        labelId: v,
        info: t,
        children: (0, i.jsx)(J.Y, {
            targetElementRef: m,
            shouldShow: d && !b,
            onRequestClose: p,
            position: "bottom",
            align: "right",
            animation: J.Y.Animation.NONE,
            renderPopout: (e) => {
                let { closePopout: a } = e;
                return (0, i.jsx)(Q.W, {
                    navId: n,
                    "aria-label": l,
                    onClose: a,
                    onSelect: a,
                    children: s.map((e) =>
                        (0, i.jsx)(
                            K.iD,
                            {
                                id: `${n}-${e.id}`,
                                group: n,
                                label: e.label,
                                checked: e.value === r,
                                action: () => {
                                    (p(), c(e.value));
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
                return (0, i.jsx)(es.vN, {
                    children: (0, i.jsxs)("button", {
                        ...a,
                        ref: m,
                        type: "button",
                        className: eu.hZ,
                        "aria-labelledby": `${v} ${f}`,
                        "aria-haspopup": "menu",
                        "aria-expanded": t,
                        disabled: b,
                        onClick: () => h((e) => !e),
                        children: [
                            (0, i.jsx)(Z.E, {
                                id: f,
                                tag: "span",
                                variant: "body-sm/medium",
                                color: "none",
                                lineClamp: 1,
                                children: g.label,
                            }),
                            o
                                ? null
                                : (0, i.jsx)(er.ChevronLargeDownIcon, {
                                      size: "xs",
                                      color: "currentColor",
                                      className: eu.ai,
                                  }),
                        ],
                    }),
                });
            },
        }),
    });
}
function em(e) {
    let { remix: n, disabled: l } = e,
        { options: t, value: s, setValue: r, canChange: c } = n,
        o = a.useMemo(() => t.map((e) => ({ id: e.value, label: e.label, value: e.value })), [t]);
    return null == s
        ? null
        : (0, i.jsx)(eh, {
              navId: "conjure-publish-remix",
              label: d.intl.string(u.default["Z/NFcQ"]),
              info: d.intl.string(u.default["PuID+v"]),
              options: o,
              value: s,
              onChange: r,
              readOnly: !c,
              disabled: l,
          });
}
var ep = l(229171);
let ev = { screen_capture: V.ScreenIcon, connect_user_to_voice: F.VoiceNormalIcon },
    ef = {
        app_channel: D.AppsIcon,
        [C.q7.BOT]: G.RobotIcon,
        [C.q7.ACTIVITY]: q.ActivitiesIcon,
        [C.q7.VOICE_CHANNEL]: F.VoiceNormalIcon,
        [C.q7.PROFILE_WIDGET]: U.BadgeIcon,
        [C.q7.AUTOMOD]: M.ShieldIcon,
        [C.q7.OVERLAY]: O.WindowTopIcon,
    };
function eg(e) {
    let { review: n, onConjureIcon: l } = e,
        { identity: a, appChannelsPrivate: t, placement: s } = n,
        r = s?.rows ?? [],
        c = r.filter((e) => e.missing),
        o = d.intl.string(n.personal ? u.default.Jozt2g : u.default.FXaXce);
    return (0, i.jsxs)("div", {
        className: ep.zH,
        children: [
            (0, i.jsxs)("div", {
                className: ep.Lv,
                children: [
                    (0, i.jsx)(W.D, { variant: "heading-lg/medium", color: "text-strong", children: o }),
                    (0, i.jsx)(Z.E, {
                        variant: "body-sm/normal",
                        color: "text-subtle",
                        children: d.intl.string(u.default["hPCH/D"]),
                    }),
                ],
            }),
            n.managedCopy ? (0, i.jsx)(et.A, { projectId: n.projectId }) : null,
            (0, i.jsx)(ej, { review: n, onConjureIcon: l }),
            n.editable
                ? (0, i.jsxs)(i.Fragment, {
                      children: [
                          (0, i.jsxs)("div", {
                              className: ep.ZZ,
                              children: [
                                  (0, i.jsx)(Z.E, {
                                      variant: "body-sm/medium",
                                      color: "text-subtle",
                                      "aria-hidden": !0,
                                      children: d.intl.string(u.default.knevPu),
                                  }),
                                  (0, i.jsx)(z.k, {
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
                              className: ep.ZZ,
                              children: [
                                  (0, i.jsx)(Z.E, {
                                      variant: "body-sm/medium",
                                      color: "text-subtle",
                                      "aria-hidden": !0,
                                      children: d.intl.string(u.default.ynaGa1),
                                  }),
                                  (0, i.jsx)(Y.f, {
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
                      className: ep.ZZ,
                      children: [
                          (0, i.jsx)(Z.E, {
                              variant: "body-md/semibold",
                              color: "text-strong",
                              lineClamp: 1,
                              children: n.name,
                          }),
                          "" !== a.description
                              ? (0, i.jsx)(Z.E, {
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
                      className: ep.uW,
                      children: [
                          (0, i.jsx)(Z.E, {
                              variant: "body-sm/medium",
                              color: "text-subtle",
                              children: d.intl.string(u.default.BqNMms),
                          }),
                          (0, i.jsxs)("ul", {
                              className: ep.Ge,
                              children: [
                                  r.map((e) => (0, i.jsx)(eI, { row: e }, `view:${e.view}`)),
                                  n.includes.map((e) =>
                                      (0, i.jsx)(
                                          ew,
                                          {
                                              icon:
                                                  "app_channel" === e.icon && e.creates && t?.isPrivate === !0
                                                      ? H.AppsLockIcon
                                                      : ef[e.icon],
                                              label: e.label,
                                              isNew: e.isNew,
                                          },
                                          e.key,
                                      ),
                                  ),
                              ],
                          }),
                          c.length > 0
                              ? (0, i.jsx)(Z.E, {
                                    variant: "body-sm/normal",
                                    color: "text-feedback-critical",
                                    role: "alert",
                                    children: d.intl.formatToPlainString(u.default.Z36A4Q, {
                                        views: c.map((e) => e.name).join(", "),
                                    }),
                                })
                              : null,
                          s?.unplacedNotice != null
                              ? (0, i.jsx)(Z.E, {
                                    variant: "body-sm/normal",
                                    color: "text-feedback-warning",
                                    children: s.unplacedNotice,
                                })
                              : null,
                      ],
                  })
                : null,
            n.devicePermissions.length > 0
                ? (0, i.jsxs)("section", {
                      className: ep.uW,
                      children: [
                          (0, i.jsx)(Z.E, {
                              variant: "body-sm/medium",
                              color: "text-subtle",
                              children: d.intl.string(u.default.LnqeFd),
                          }),
                          (0, i.jsx)("ul", {
                              className: ep.Ge,
                              children: n.devicePermissions.map((e) =>
                                  (0, i.jsx)(ew, { icon: ev[e], label: d.intl.string(P.sP[e]) }, e),
                              ),
                          }),
                      ],
                  })
                : null,
            (0, i.jsxs)("div", {
                className: ep.W0,
                children: [
                    (0, i.jsx)(em, { remix: n.remix, disabled: n.saving }),
                    null != t || n.appChannelsPrivateDenied
                        ? (0, i.jsx)(ex, {
                              label: d.intl.string(u.default.Ibrgwj),
                              checked: t?.isPrivate === !0,
                              onChange: t?.setPrivate,
                              disabled: n.saving || null == t,
                          })
                        : null,
                    null != s
                        ? (0, i.jsx)(eb, {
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
                        : (0, i.jsx)(eb, {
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
function eb(e) {
    let { navId: n, label: l, info: a, placement: t, view: s, onView: r, onSwitch: c, disabled: o } = e;
    if (t.views.length < 2) return (0, i.jsx)(ex, { label: l, info: a, checked: null != s, onChange: c, disabled: o });
    let h = [
        ...t
            .surfaceChoices(s)
            .filter((e) => null != e.value)
            .map((e) => ({ id: `view-${e.value}`, label: e.label, value: e.value })),
        { id: "off", label: d.intl.string(u.default.bcboiR), value: null },
    ];
    return (0, i.jsx)(eh, { navId: n, label: l, info: a, options: h, value: s, onChange: r, disabled: o });
}
function ex(e) {
    let { label: n, info: l, checked: a, onChange: t, disabled: s } = e;
    return (0, i.jsx)(ed, {
        label: n,
        info: l,
        children: (0, i.jsx)(B.d, { label: n, hideLabel: !0, checked: a, disabled: s, onChange: t }),
    });
}
function ej(e) {
    let { review: n, onConjureIcon: l } = e,
        { identity: t } = n,
        s = a.useRef(null),
        r = a.useCallback(() => s.current?.activateUploadDialogue(), []);
    return n.editable
        ? (0, i.jsxs)("div", {
              className: ep.My,
              children: [
                  (0, i.jsx)(eN, {
                      onUpload: r,
                      onConjure: l,
                      children: (e) => (0, i.jsx)(eC, { iconURL: t.iconURL, onClick: e }),
                  }),
                  (0, i.jsx)(ei.Ay, {
                      ref: s,
                      className: ep.Fg,
                      multiple: !1,
                      filters: [{ name: d.intl.string(d.t["Sp2NF+"]), extensions: ea.En }],
                      maxFileSizeBytes: ea.Q0,
                      onChange: t.setIcon,
                      onFileSizeError: () => (0, c.P0)({ text: d.intl.string(u.default.ZTAAMc), variant: "critical" }),
                      "aria-hidden": !0,
                  }),
              ],
          })
        : null != t.iconURL
          ? (0, i.jsx)("img", { className: ep.Ug, src: t.iconURL, alt: "" })
          : null;
}
function eC(e) {
    let { iconURL: n, onClick: l } = e;
    return null != n
        ? (0, i.jsxs)(X.D, {
              className: ep.gb,
              "aria-label": d.intl.string(d.t["6yrpFR"]),
              onClick: l,
              children: [
                  (0, i.jsx)("img", { className: ep.Dp, src: n, alt: "" }),
                  (0, i.jsx)("span", {
                      className: ep.E7,
                      "aria-hidden": !0,
                      children: (0, i.jsx)($.ImagePlusIcon, { size: "xs", color: "currentColor" }),
                  }),
              ],
          })
        : (0, i.jsx)(X.D, {
              className: _()(ep.gb, ep.YX),
              "aria-label": d.intl.string(d.t["MsUY/S"]),
              onClick: l,
              children: (0, i.jsx)($.ImagePlusIcon, { size: "md", color: "currentColor" }),
          });
}
function eN(e) {
    let { onUpload: n, onConjure: l, children: t } = e,
        [s, r] = a.useState(!1),
        c = a.useRef(null),
        o = a.useCallback(() => r(!1), []);
    return (0, i.jsx)(J.Y, {
        targetElementRef: c,
        shouldShow: s,
        onRequestClose: o,
        position: "bottom",
        align: "left",
        animation: J.Y.Animation.NONE,
        renderPopout: (e) => {
            let { closePopout: a } = e;
            return (0, i.jsxs)(Q.W, {
                navId: "conjure-app-icon",
                "aria-label": d.intl.string(d.t["6yrpFR"]),
                onClose: a,
                onSelect: a,
                children: [
                    (0, i.jsx)(K.Dr, {
                        id: "conjure-app-icon-upload",
                        label: d.intl.string(d.t["MsUY/S"]),
                        iconLeft: ee.UploadIcon,
                        leadingAccessory: { type: "icon", icon: ee.UploadIcon },
                        action: () => {
                            (o(), n());
                        },
                    }),
                    (0, i.jsx)(K.Dr, {
                        id: "conjure-app-icon-conjure",
                        label: d.intl.string(u.default["oAG/BY"]),
                        iconLeft: en.MagicWandIcon,
                        leadingAccessory: { type: "icon", icon: en.MagicWandIcon },
                        action: () => {
                            (o(), l());
                        },
                    }),
                ],
            });
        },
        children: () => (0, i.jsx)("div", { ref: c, children: t(() => r((e) => !e)) }),
    });
}
function eI(e) {
    let { row: n } = e;
    return n.missing
        ? (0, i.jsx)(ew, {
              icon: D.AppsIcon,
              label: d.intl.formatToPlainString(u.default.qRfT8T, { view: n.name }),
              invalid: !0,
              detail: n.channels.map((e) => `#${e}`).join(", "),
          })
        : 0 === n.channels.length
          ? (0, i.jsx)(ew, { icon: D.AppsIcon, label: n.name })
          : (0, i.jsx)(ew, {
                icon: D.AppsIcon,
                label: n.channels.join(", "),
                kind: d.intl.string(u.default.xI4N6Q),
                isNew: n.createsChannel,
            });
}
function ew(e) {
    let { icon: n, label: l, isNew: a = !1, invalid: t = !1, kind: s, detail: r } = e;
    return (0, i.jsxs)("li", {
        className: ep.nM,
        children: [
            (0, i.jsx)(n, { size: "refresh_sm", color: "currentColor", className: ep.aL, "aria-hidden": !0 }),
            (0, i.jsx)("div", {
                className: ep.xZ,
                children: (0, i.jsx)(Z.E, {
                    variant: "body-md/medium",
                    color: t ? "text-feedback-critical" : "text-default",
                    lineClamp: 1,
                    children: l,
                }),
            }),
            null != s
                ? (0, i.jsx)("div", {
                      className: ep.Ji,
                      children: (0, i.jsx)(Z.E, { variant: "body-xs/normal", color: "text-subtle", children: s }),
                  })
                : null,
            null != r && "" !== r
                ? (0, i.jsx)("div", {
                      className: ep.qn,
                      children: (0, i.jsx)(Z.E, {
                          variant: "body-sm/normal",
                          color: "text-subtle",
                          lineClamp: 1,
                          children: r,
                      }),
                  })
                : null,
            a
                ? (0, i.jsx)("div", {
                      className: ep._V,
                      children: (0, i.jsx)(el.E, { type: "new", variant: "primary" }),
                  })
                : null,
        ],
    });
}
var ey = l(516521),
    eA = l(99235);
function eE(e) {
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
                (0, i.jsx)(ey.Ch, {
                    ref: l,
                    className: eA.XG,
                    disableFocusRingScope: !0,
                    children: (0, i.jsxs)("div", { className: eA.Qs, children: [n, (0, i.jsx)("div", { ref: t })] }),
                }),
                (0, i.jsx)("div", { className: _()(eA.Rv, { [eA.a0]: s }), "aria-hidden": !0 }),
            ],
        })
    );
}
function eP(e) {
    let { projectId: n, publishOptions: l, entryPoint: s, savingRef: r, transitionState: c, onClose: o } = e,
        u = (0, m.Ay)(n, l),
        d = (0, t.bG)([h.Ay], () => h.Ay.getProject(n), [n]);
    return (a.useEffect(() => {
        (null == d || null == u) && o();
    }, [d, u, o]),
    null == d || null == u)
        ? null
        : (0, i.jsx)(eS, { project: d, publish: u, entryPoint: s, savingRef: r, transitionState: c, onClose: o });
}
function eS(e) {
    let { project: n, publish: l, entryPoint: m, savingRef: C, transitionState: T, onClose: _ } = e,
        V = (function (e, n) {
            var l;
            let i = (0, b.A)(e.id),
                s = (0, x.AJ)(e.id),
                r = ((l = e.id), (0, t.bG)([E.A], () => E.A.getPublishStatus(l)?.previewDevicePermissions ?? S)),
                c = (function (e) {
                    let n = (0, k.A)(e),
                        [l, i] = a.useState(null),
                        { mode: t, canChange: s, changeMode: r } = n,
                        c = a.useCallback(() => (null != l && l !== t && s ? r(l) : Promise.resolve(!0)), [l, t, s, r]);
                    return { options: n.options, value: l ?? t, setValue: i, canChange: s && !n.changing, save: c };
                })(e.id),
                o = (0, t.bG)([E.A], () => E.A.getPublishStatus(e.id), [e.id]),
                [m, C] = a.useState(e.name),
                [T, _] = a.useState(!1),
                [V, F] = a.useState(!1),
                D = (0, h.PV)(e),
                G = m.trim(),
                q = D ? (0, N.p)(G) : null,
                U = (0, P.a1)(e, o),
                M = (function (e, n) {
                    let l = n?.views ?? null,
                        i = "user" === e.install_scope,
                        s = null != n && (0, y.l)(n.publishState),
                        r = l?.mounts.appChannels,
                        c = (0, t.cf)(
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
                    function o(e) {
                        return (0, I.$0)(e, {
                            personal: i,
                            live: s,
                            channelName: (e) => c[e],
                            buildAppChannels: n?.previewAppChannels,
                        });
                    }
                    let [h, m] = a.useState(() => (null == l ? null : o(l))),
                        [p, v] = a.useState(h);
                    if (null == h && null != l) {
                        let e = o(l);
                        (m(e), v(e));
                    }
                    let f = l?.views,
                        g = a.useMemo(() => (null == h || null == f ? null : (0, I.RX)(h, f)), [h, f]),
                        b = a.useCallback((e) => m((n) => (null == n ? n : e(n))), []);
                    if (null == h || null == p || null == l || null == f || null == g) return null;
                    let x = (e) => null != e && g.missingViews.includes(e),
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
                            ...f.map((e) => ({ value: e.id, label: e.name, missing: !1 })),
                        ],
                        C = g.channelErrors;
                    return {
                        views: f,
                        personal: i,
                        draft: h,
                        rows: (0, I.zw)(h, f, r ?? []),
                        setLaunchable: (e) => b((n) => ({ ...n, activity: e ? (0, I.k5)("activity", p, f) : null })),
                        setPinnableInVoice: (e) =>
                            b((n) => ({ ...n, voiceChannel: e && !i ? (0, I.k5)("voice_channel", p, f) : null })),
                        surfaceChoices: (e) => [
                            { value: null, label: d.intl.string(u.default.tkc5qm), missing: !1 },
                            ...j(e),
                        ],
                        channelChoices: (e) => j(e),
                        setActivity: (e) => b((n) => ({ ...n, activity: e })),
                        setVoiceChannel: (e) => b((n) => ({ ...n, voiceChannel: e })),
                        addAppChannel: () => b((e) => (0, I.fG)(e, f)),
                        removeAppChannel: (e) => b((n) => A(n, e, () => null)),
                        renameAppChannel: (e, n) => b((l) => A(l, e, (e) => ({ ...e, name: n }))),
                        setAppChannelView: (e, n) => b((l) => A(l, e, (e) => ({ ...e, view: n }))),
                        canAddAppChannel: !i && f.length > 0 && h.appChannels.length < 5,
                        hasExistingAppChannel: h.appChannels.some((e) => {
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
                            0 === g.missingViews.length
                                ? null
                                : d.intl.formatToPlainString(u.default["4k/FdZ"], {
                                      views: g.missingViews.map((e) => f.find((n) => n.id === e)?.name ?? e).join(", "),
                                  }),
                        unplacedNotice:
                            0 === g.unplacedViews.length
                                ? null
                                : d.intl.formatToPlainString(u.default["9G0FW8"], {
                                      views: g.unplacedViews.map((e) => e.name).join(", "),
                                  }),
                        isMissing: x,
                        blocked: g.blocked,
                        wire: (0, I.OT)(h, p, { live: s, placed: l.placed }),
                    };
                })(e, o),
                O = null != M,
                W = a.useMemo(() => {
                    let n = (0, P.Dy)(e, o, U);
                    return O ? n.filter((e) => !R.has(e.icon)) : n;
                }, [e, o, U, O]),
                Z = o?.views?.mounts.appChannels,
                z = null == M ? W.filter((e) => e.creates).length : (0, I.F7)(M.draft, Z ?? []),
                Y = z > 0 && "guild" === e.install_scope && e.guild_id === n,
                H = D && Y ? n : null,
                B = (0, t.bG)(
                    [v.A, f.A],
                    () => {
                        let e = null == H ? null : v.A.getGuild(H);
                        return (
                            null != e &&
                            f.A.can(L.xBc.MANAGE_CHANNELS, e) &&
                            (0, p.n0)(L.rbe.GUILD_APP, f.A.can(L.xBc.VIEW_CHANNEL, e), f.A.can(L.xBc.CONNECT, e))
                        );
                    },
                    [H],
                ),
                X = (0, t.bG)([v.A], () => (null == n ? null : v.A.getGuild(n)), [n]),
                $ = (0, t.bG)([g.default], () => g.default.getCurrentUser());
            return {
                projectId: e.id,
                reason: U,
                personal: "user" === e.install_scope,
                editable: D,
                managedCopy: s,
                identity: i,
                name: m,
                setName: C,
                nameError: q,
                includes: W,
                placement: M,
                appChannelsPrivate: B ? { isPrivate: V, setPrivate: F, shared: null != M || z > 1 } : null,
                appChannelsPrivateDenied: Y && !B,
                devicePermissions: r,
                remix: c,
                destination:
                    "user" === e.install_scope
                        ? null != $
                            ? { type: "account", user: $ }
                            : null
                        : null != X
                          ? { type: "server", guild: X }
                          : null,
                saving: T,
                save: async function () {
                    if (T || null != q) return !1;
                    _(!0);
                    try {
                        if (
                            (D && (G !== e.name || i.changed) && (await (0, j.CW)(e.id, { ...i.changes, name: G })),
                            !(await c.save()))
                        )
                            throw Error("Saving who can make a copy failed");
                        return !0;
                    } finally {
                        _(!1);
                    }
                },
            };
        })(n, l.guildId);
    async function F() {
        C.current = !0;
        try {
            return await V.save();
        } catch {
            return ((0, c.P0)({ text: d.intl.string(u.default.Fi7boI), variant: "critical" }), !1);
        } finally {
            C.current = !1;
        }
    }
    return (0, i.jsxs)(s.d, {
        transitionState: T,
        onClose: _,
        dismissable: !V.saving,
        size: "md",
        "aria-label": d.intl.string(V.personal ? u.default.Jozt2g : u.default.FXaXce),
        children: [
            (0, i.jsx)(eE, {
                children: (0, i.jsx)(eg, {
                    review: V,
                    onConjureIcon: async function () {
                        if (await F()) {
                            var e;
                            (_(), (e = n.id), (0, o.dv)(e, d.intl.string(u.default["hOg/Uu"])));
                        }
                    },
                }),
            }),
            (0, i.jsx)(r.H, {
                actionsFullWidth: !0,
                actions: [
                    { variant: "secondary", text: d.intl.string(d.t["ETE/oC"]), disabled: V.saving, onClick: _ },
                    {
                        variant: "primary",
                        text: d.intl.string(u.default["120EFN"]),
                        loading: V.saving,
                        disabled: l.disabled || null != V.nameError || V.placement?.blocked === !0,
                        autoFocus: !1,
                        onClick: async function () {
                            (await F()) &&
                                (l.run(
                                    m,
                                    (function (e) {
                                        let { appChannelsPrivate: n, placement: l } = e;
                                        return {
                                            appChannelsPrivate: n?.isPrivate === !0,
                                            ...(l?.wire != null ? { viewMounts: l.wire } : {}),
                                        };
                                    })(V),
                                ),
                                _());
                        },
                    },
                ],
            }),
        ],
    });
}
