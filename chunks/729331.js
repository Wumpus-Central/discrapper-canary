e.d(n, { default: () => $ });
var i = e(477900),
    l = e(582128),
    r = e(234103),
    s = e(516521),
    a = e(866665),
    o = e(408278),
    c = e(972213),
    d = e(503698),
    u = e.n(d),
    x = e(855986),
    m = e(939249),
    f = e(782134),
    h = e(534514),
    g = e(834730),
    v = e(428678),
    j = e(176781),
    C = e(650684),
    N = e(123292),
    p = e(687966),
    b = e(43990),
    y = e(793574),
    A = e(143133),
    E = e(87719),
    _ = e(780964),
    k = e(766075),
    I = e(532624),
    S = e(975571),
    L = e(350535),
    O = e(805573),
    w = e(818349),
    P = e(419490),
    T = e(572164),
    U = e(439408),
    G = e(257920),
    M = e(271597),
    D = e(464132);
e(696016);
var V = e(652215),
    z = e(682901),
    R = e(636107),
    q = e(146587),
    H = e(290782),
    Q = e(698292),
    W = e(763180);
function F() {
    return (0, w.r)((0, T.T)(), P.Ay.getEnableAutoclipping());
}
function X(t) {
    let { variant: n, source: e, onClose: r } = t,
        [s, a] = l.useState(F),
        [o, c] = l.useState(!1),
        [d, x] = l.useState(!1),
        m = "mode_picker" === n,
        f = "expressive_non_nitro" === n,
        { markActedOn: h, logUpsellAction: g } = (function (t, n) {
            let e = "expressive_non_nitro" === t,
                { trackViewed: i, trackInteracted: r } = (0, O.r)(
                    z.e.AUTOCLIPS_EA_LAUNCH_ANNOUNCEMENT_UPSELL,
                    y.A.CLIPS_EA_LAUNCH_ANNOUNCEMENT,
                ),
                s = l.useRef(!1);
            l.useEffect(() => {
                if (e)
                    return (
                        i(n),
                        () => {
                            s.current || r("close");
                        }
                    );
            }, [e, n, i, r]);
            let a = l.useCallback(() => {
                    s.current = !0;
                }, []),
                o = l.useCallback(
                    function (t) {
                        let n = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
                        (a(), e && r(t, n));
                    },
                    [e, a, r],
                );
            return { markActedOn: a, logUpsellAction: o };
        })(n, e);
    async function v() {
        (h(), await r(), (0, k.openUserSettings)(_.X.CLIPS_PANEL));
    }
    return (0, i.jsxs)(i.Fragment, {
        children: [
            (0, i.jsx)(Y, {
                onPlay: function () {
                    g("watch_video");
                },
            }),
            (0, i.jsxs)("div", {
                className: u()(Q.Qs, { [Q.SI]: m }),
                children: [
                    (0, i.jsx)(Z, { variant: n }),
                    m
                        ? (0, i.jsx)(B, {
                              mode: s,
                              saving: o,
                              saveError: d,
                              onChange: async function (t) {
                                  (a(t), c(!0), x(!1));
                                  try {
                                      await (0, D.r)(t, y.A.CLIPS_EA_LAUNCH_ANNOUNCEMENT, { skipOptOutSurvey: !0 });
                                  } catch {
                                      (x(!0), a(F()));
                                  }
                                  c(!1);
                              },
                              onSettings: v,
                          })
                        : (0, i.jsx)(K, {}),
                    (0, i.jsx)(J, {
                        variant: n,
                        onConfirm: async function () {
                            (h(), await r());
                        },
                        onCheckItOut: async function () {
                            (g("nitro_home", "nitro_home"), await r(), f ? (0, E.x)() : (0, M.p)());
                        },
                        onSettings: v,
                    }),
                ],
            }),
        ],
    });
}
function Y(t) {
    let { onPlay: n } = t;
    return (0, i.jsxs)(m.D, {
        className: Q.Qw,
        focusProps: { offset: 8 },
        "aria-label": q.intl.string(R.default["2axqmn"]),
        onClick: () => {
            (n(), (0, G.z)("ClipsEAAnnouncementModal"));
        },
        children: [
            (0, i.jsx)("img", { className: Q.d3, src: W.A, alt: "", loading: "lazy", decoding: "async" }),
            (0, i.jsx)("div", {
                className: Q.Ow,
                "aria-hidden": !0,
                children: (0, i.jsx)(f.PlayIcon, { size: "custom", width: 32, height: 32, color: "currentColor" }),
            }),
        ],
    });
}
function Z(t) {
    let { variant: n } = t,
        e = "mode_picker" === n ? R.default.BtyRCT : "expressive_non_nitro" === n ? R.default.kWigdu : R.default.M8rOjI;
    return (0, i.jsxs)("div", {
        className: Q.Lv,
        children: [
            (0, i.jsx)(h.D, { variant: "nitro-md", className: Q.DD, children: q.intl.string(R.default.O9OeEg) }),
            (0, i.jsx)(g.E, { variant: "body-md/normal", color: "text-subtle", children: q.intl.string(e) }),
        ],
    });
}
function B(t) {
    let { mode: n, saving: e, saveError: r, onChange: s, onSettings: a } = t,
        o = (0, x.bG)([I.Ay], () =>
            (0, L.dI)(I.Ay.getKeybindForAction(V.hCu.SAVE_CLIP, !0)?.shortcut ?? (0, L.OH)("alt+c"), !0),
        ),
        c = l.useMemo(
            () => [
                {
                    value: "off",
                    title: q.intl.string((0, A.dU)(R.default["uO/2T5"], H.default.OqGR0D)),
                    icon: v.DenyIcon,
                },
                {
                    value: "manual",
                    title: q.intl.string(R.default["2Uh8Zr"]),
                    description:
                        o.length > 0
                            ? q.intl.formatToPlainString(R.default.Q5BSVD, { keybind: o })
                            : q.intl.string(R.default.VfTZ7q),
                    icon: j.ClipsIcon,
                },
                {
                    value: "auto",
                    title: q.intl.string(R.default.uEs0uv),
                    description: q.intl.string(R.default.s1pHZy),
                    icon: C.ClipsAutoIcon,
                    accent: "nitro",
                },
            ],
            [o],
        );
    return (0, i.jsxs)("div", {
        className: Q.Nz,
        children: [
            (0, i.jsxs)("div", {
                className: Q.f6,
                children: [
                    (0, i.jsx)(g.E, {
                        variant: "body-md/medium",
                        color: "text-strong",
                        children: q.intl.string(R.default.q8YDuR),
                    }),
                    (0, i.jsxs)(g.E, {
                        variant: "body-sm/normal",
                        color: "text-subtle",
                        children: [
                            q.intl.string(R.default.utyPWV),
                            " ",
                            (0, i.jsx)(N.Q, {
                                textVariant: "body-sm/normal",
                                text: q.intl.string(R.default["7kGdh5"]),
                                onClick: a,
                            }),
                        ],
                    }),
                ],
            }),
            (0, i.jsx)(U.u, {
                "aria-label": q.intl.string(R.default.q8YDuR),
                value: n,
                onChange: s,
                options: c,
                disabled: e,
            }),
            r
                ? (0, i.jsx)(g.E, {
                      variant: "body-sm/normal",
                      color: "text-feedback-critical",
                      role: "alert",
                      children: q.intl.string(R.default.YXeYlM),
                  })
                : null,
            (0, i.jsxs)(g.E, {
                variant: "body-xs/normal",
                color: "text-subtle",
                children: [
                    q.intl.string(R.default["03CMAJ"]),
                    " ",
                    (0, i.jsx)(N.Q, {
                        textVariant: "body-xs/normal",
                        text: q.intl.string(q.t.hvVgAZ),
                        onClick: () => window.open(S.A.getArticleURL(V.MVz.CLIPS), "_blank", "noopener,noreferrer"),
                    }),
                ],
            }),
        ],
    });
}
function K() {
    return (0, i.jsxs)("div", {
        className: Q.kR,
        children: [
            (0, i.jsxs)("div", {
                className: Q.Nr,
                children: [
                    (0, i.jsx)(C.ClipsAutoIcon, { size: "sm", color: "currentColor", "aria-hidden": !0 }),
                    (0, i.jsx)(g.E, { variant: "body-md/medium", children: q.intl.string(R.default.pGoNG5) }),
                    (0, i.jsx)(g.E, {
                        variant: "body-sm/normal",
                        color: "text-subtle",
                        children: q.intl.string(R.default["4Ta12C"]),
                    }),
                ],
            }),
            (0, i.jsxs)("div", {
                className: Q.Nr,
                children: [
                    (0, i.jsx)(p.GameControllerIcon, { size: "sm", color: "currentColor", "aria-hidden": !0 }),
                    (0, i.jsx)(g.E, { variant: "body-md/medium", children: q.intl.string(R.default.L0RzNn) }),
                    (0, i.jsx)(g.E, {
                        variant: "body-sm/normal",
                        color: "text-subtle",
                        children: q.intl.string(R.default.vngMNi),
                    }),
                ],
            }),
        ],
    });
}
function J(t) {
    let { variant: n, onConfirm: e, onCheckItOut: l, onSettings: r } = t,
        s = "mode_picker" === n,
        a = "expressive_non_nitro" === n;
    return (0, i.jsxs)(i.Fragment, {
        children: [
            s || a
                ? null
                : (0, i.jsx)(g.E, {
                      variant: "body-xs/normal",
                      color: "text-subtle",
                      className: Q.N4,
                      children: q.intl.format(R.default.oguG2t, {
                          settingsHook: (t, n) =>
                              (0, i.jsx)(N.Q, { textVariant: "body-xs/normal", text: t, onClick: r }, n),
                      }),
                  }),
            (0, i.jsxs)("div", {
                className: Q.o1,
                children: [
                    (0, i.jsx)(b.$, {
                        fullWidth: !0,
                        variant: a ? "expressive" : "primary",
                        text: q.intl.string(s ? R.default.liWTC0 : a ? R.default.cXDBee : R.default.n9r54F),
                        onClick: s ? e : l,
                    }),
                    a
                        ? (0, i.jsx)(g.E, {
                              variant: "body-xs/normal",
                              color: "text-subtle",
                              children: q.intl.string(R.default.pMWdGA),
                          })
                        : null,
                ],
            }),
        ],
    });
}
function $(t) {
    let { variant: n, source: e, ...l } = t;
    return (0, i.jsx)(r.d, {
        ...l,
        size: "lg",
        "aria-label": q.intl.string(R.default.Ggh4C0),
        children: (0, i.jsxs)("div", {
            className: Q.Gt,
            children: [
                (0, i.jsx)(s.Ch, {
                    className: Q.W2,
                    overflow: "auto",
                    scrollbarGutter: !1,
                    fade: !0,
                    children: (0, i.jsx)(X, { variant: n, source: e, onClose: l.onClose }),
                }),
                (0, i.jsx)("div", {
                    className: Q.VN,
                    children: (0, i.jsx)(a.m, {
                        text: q.intl.string(q.t.cpT0Cq),
                        children: (0, i.jsx)(o.K, {
                            icon: c.XLargeIcon,
                            variant: "overlay-secondary",
                            "aria-label": q.intl.string(q.t.cpT0Cq),
                            onClick: l.onClose,
                        }),
                    }),
                }),
            ],
        }),
    });
}
