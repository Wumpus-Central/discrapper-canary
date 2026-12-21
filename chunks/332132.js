(n.d(t, { t6: () => ef, Zg: () => eE, ew: () => e_, v0: () => es, Ay: () => eh, X8: () => ed }), n(801541));
var i,
    r = n(477900),
    a = n(582128),
    s = n(503698),
    l = n.n(s),
    o = n(889137),
    d = n(855986),
    c = n(873298),
    u = n(785007),
    _ = n(534514),
    E = n(604121),
    f = n(140735),
    A = n(331322),
    h = n(817281),
    I = n(775602),
    p = n(793574),
    m = n(688810),
    g = n(793943),
    T = n(915089),
    S = n(87719),
    N = n(620295),
    C = n(77528),
    O = n(811611),
    R = n(450232),
    y = n(973654),
    L = n(413599),
    b = n(964404),
    D = n(253932),
    v = n(830543),
    P = n(129230),
    M = n(975571),
    U = n(823459),
    w = n(47671),
    G = n(292413),
    x = n(11029),
    k = n(650809),
    F = n(554146),
    B = n(646514),
    V = n(366010),
    H = n(736653),
    j = n(143133),
    W = n(826673),
    Y = n(74396),
    K = n(653523),
    $ = n(545580),
    z = n(146587),
    X = n(630448),
    q = n(643790);
function Q() {
    return (0, r.jsxs)("svg", {
        className: q.JR,
        width: "68",
        height: "68",
        viewBox: "0 0 68 68",
        fill: "none",
        xmlns: "http://www.w3.org/2000/svg",
        children: [
            (0, r.jsx)("rect", {
                x: "4",
                y: "4",
                width: "60",
                height: "60",
                rx: "8",
                stroke: "url(#paint0_linear_1368_16544)",
                strokeWidth: "2",
            }),
            (0, r.jsx)("defs", {
                children: (0, r.jsxs)("linearGradient", {
                    id: "paint0_linear_1368_16544",
                    x1: "33.875",
                    y1: "2",
                    x2: "33.875",
                    y2: "65.75",
                    gradientUnits: "userSpaceOnUse",
                    children: [
                        (0, r.jsx)("stop", { stopColor: "#B473F5" }),
                        (0, r.jsx)("stop", { offset: "1", stopColor: "#E292AA" }),
                    ],
                }),
            }),
        ],
    });
}
function J(e) {
    let { isDisabled: t, onSelect: n, size: i, ariaDescribedBy: s, neutralBorder: o = !1 } = e,
        c = D.eh.useSetting().customUserThemeSettings,
        u = (0, W.HX)(F.M.CUSTOM_THEME_ENTRYPOINT_GRADIENT),
        _ = (0, H.Ay)(),
        E = (0, V.M)(_) ? q.Xu : q.VO,
        f = null != c && null != c.colors && c.colors.length > 0,
        A = (0, d.bG)([Y.A], () => Y.A.getSavedCustomTheme()),
        h = f || null != A,
        I = a.useMemo(() => {
            let e, t;
            if (f) ((e = c.colors), (t = c.gradientAngle));
            else {
                if (null === A) return;
                ((e = A.colors), (t = A.gradient_angle));
            }
            let n = e[0];
            return (
                e.length > 1 && (n = `linear-gradient(${t}deg, ${e.join(", ")})`),
                { background: `var(--background-gradient), ${n}` }
            );
        }, [f, c, A]),
        p = h ? B.A.unsafe_rawColors.WHITE.css : void 0;
    return (0, r.jsxs)(K.S4, {
        onSelect: t ? void 0 : n,
        isSelected: !1,
        showSelectionCircle: f,
        size: i,
        name: z.intl.string((0, j.dU)($.default.KSBBpC, X.default.sfGJHO)),
        className: l()(q.kL, h && E, t && q.r9),
        tabIndex: 0,
        showBadge: !1,
        showLockedBadge: !1,
        style: I,
        ariaDescribedBy: s,
        children: [
            !o && !u && !h && (0, r.jsx)(Q, {}),
            (0, r.jsx)("div", { className: l()(q.JU, o && q.WB) }),
            (0, r.jsx)(k.PaintPaletteIcon, { color: p, className: q.vL }),
        ],
    });
}
var Z = n(385803),
    ee = n(652215),
    et = n(682901),
    en = n(185928),
    ei = n(355097),
    er = n(818348),
    ea = n(468082),
    es = (((i = {}).EDITOR = "EDITOR"), (i.SETTINGS = "SETTINGS"), i);
let el = Object.freeze({ EDITOR: ei.Sb.SLOW_USER_ACTION, SETTINGS: ei.Sb.INFREQUENT_USER_ACTION }),
    eo = a.createContext({});
function ed(e) {
    let { isPersisted: t, themeName: n, analyticsLocations: i } = e;
    P.default.track(ee.HAw.CLIENT_THEME_UPDATED, {
        feature_name: et.Ae.CLIENT_THEME,
        theme_name: n,
        is_persisted: t,
        location_stack: i,
    });
}
function ec(e) {
    let { textClassName: t, iconClassName: n, textVariant: i = "body-md/medium" } = e,
        a = z.intl.string(z.t.hjV0fZ);
    return (0, r.jsxs)("div", {
        className: ea.DD,
        children: [
            (0, r.jsx)(_.D, { "aria-label": a, className: l()(ea.Qw, t), variant: i, children: a }),
            (0, r.jsx)(R.A, { className: l()(ea.PC, n), size: "xs" }),
        ],
    });
}
function eu(e) {
    let { type: t, isPreview: n, isTrialRefreshEnabled: i } = e,
        a = (0, C.V)();
    if (a?.subscriptionTrial?.skuId === et.pe.TIER_2 && n)
        return i && "SETTINGS" === t
            ? (0, r.jsxs)(_.D, {
                  variant: "body-sm/normal",
                  className: ea.W$,
                  children: [
                      z.intl.format(z.t["fF+cgd"], {
                          onClick: () => window.open(M.A.getArticleURL(ee.MVz.PREMIUM_TRIAL), "_blank"),
                      }),
                      " ",
                      (0, O.ux)(a.expiresAt?.toISOString()),
                  ],
              })
            : null;
    let s = (0, o.YW)({ type: t, isPreview: n })
        .with({ type: "EDITOR", isPreview: !0 }, () => z.intl.format(z.t.G8yQXi, { onPremiumClick: S.e }))
        .with({ type: "EDITOR", isPreview: !1 }, () => z.intl.string(z.t.dqDFwe))
        .with({ isPreview: !0 }, () => z.intl.format(z.t["DWIjJ/"], { onPremiumClick: S.e }))
        .otherwise(() => z.intl.string(z.t["np0X/u"]));
    return (0, r.jsx)(_.D, { variant: "body-sm/normal", className: ea.W$, children: s });
}
function e_(e) {
    let { renderCTAButtons: t, titleTextVariant: n, headingClassName: i, titleClassName: s, titleIconClassName: o } = e,
        { type: c } = a.useContext(eo),
        [u] = (0, d.yK)([w.A], () => [w.A.isPreview]),
        _ = (0, C.V)()?.subscriptionTrial?.skuId === et.pe.TIER_2,
        E = N.R.useConfig({ location: "theme_preview_trial_header" });
    return "EDITOR" === c && u && E
        ? (0, r.jsx)(G.Q, {})
        : "EDITOR" === c && u && _
          ? (0, r.jsx)(O.Ay, {
                type: et.e.PREMIUM_CLIENT_THEME_TRY_IT_OUT,
                subscriptionTier: et.pe.TIER_2,
                children: z.intl.format(z.t.G8yQXi, { onPremiumClick: S.e }),
            })
          : (0, r.jsxs)("div", {
                className: l()(ea.wx, { [ea.Jd]: E }),
                children: [
                    (0, r.jsxs)("div", {
                        className: l()(ea.so, i),
                        children: [
                            (0, r.jsx)(ec, { textVariant: n, textClassName: s, iconClassName: o }),
                            (0, r.jsx)(eu, { type: c, isPreview: u, isTrialRefreshEnabled: E }),
                        ],
                    }),
                    t?.(),
                ],
            });
}
function eE(e) {
    let { disabled: t, size: i } = e,
        s = N.R.useConfig({ location: "theme_trial_palette" }),
        { type: l, delay: o } = a.useContext(eo),
        { analyticsLocations: u } = (0, m.Ay)(p.A.CLIENT_THEMES_THEME_SELECTOR),
        [_, A] = (0, d.yK)([w.A], () => [w.A.isPreview, w.A.gradientPreset?.id]),
        [S, C] = a.useState(!1),
        [O, R] = a.useState(-1),
        L = (0, d.bG)([I.Ay], () => I.Ay.useReducedMotion),
        b = "SETTINGS" === l,
        D = (0, T.GV)(),
        P = b && _ ? D : void 0,
        M = b ? D : void 0;
    function G(e, t) {
        var n;
        if (
            ((0, U.bc)(e.id),
            ed({ isPersisted: !_, analyticsLocations: u, themeName: c.ju[e.id] }),
            _ && "SETTINGS" === l
                ? ((n = e), (0, y.GQ)(n.theme), (0, g.nf)(g.HP.CLIENT_THEMES), (0, v.default)())
                : _
                  ? (0, y.GQ)(e.theme)
                  : (0, h.u_)({ backgroundGradientPresetId: e.id, theme: e.theme }, o),
            b && (0, x.cO)(),
            null != t)
        ) {
            if ((S && C(!1), t <= O || 0 === t)) return void R(0);
            R((e) => e + 1);
        }
    }
    return (
        a.useEffect(() => {
            ((O === Z.Jm.length - 2 && "EDITOR" === l) || A === c.ju.EASTER_EGG) && C(!0);
        }, [O, l, A]),
        (0, r.jsxs)(r.Fragment, {
            children: [
                b && (0, r.jsx)(f.A, { id: D, children: z.intl.string(z.t.JIZSqz) }),
                (0, r.jsx)(J, {
                    neutralBorder: s,
                    size: i,
                    isDisabled: t,
                    ariaDescribedBy: M,
                    onSelect: () => {
                        ((0, g.nf)(g.HP.CUSTOM_THEME, {
                            from: "SETTINGS" === l ? g.xv.SETTING : g.xv.CLIENT_THEMES_EDITOR,
                        }),
                            "SETTINGS" === l && (0, v.default)());
                    },
                }),
                Z.Jm.filter(Z.Qm).map((e, n) =>
                    (0, r.jsx)(
                        K.MX,
                        {
                            size: i,
                            preset: e,
                            isSelected: A === e.id,
                            onSelect: () => G(e, n),
                            disabled: t,
                            tabIndex: 0 !== n || t ? void 0 : 0,
                            showBadge: !1,
                            showLockedBadge: !1,
                            hideSelectionBorder: s,
                            ariaDescribedBy: P,
                        },
                        e.id,
                    ),
                ),
                (function () {
                    if (!S) return null;
                    let e = Z.ag[c.ju.EASTER_EGG];
                    return null == e
                        ? null
                        : (0, r.jsxs)("div", {
                              className: ea.kG,
                              children: [
                                  (0, r.jsx)(K.MX, {
                                      size: i,
                                      preset: e,
                                      isSelected: A === c.ju.EASTER_EGG,
                                      onSelect: () => G(e),
                                      ariaDescribedBy: P,
                                  }),
                                  (0, r.jsx)(E.a, {
                                      importData: async function () {
                                          let { default: e } = await n.e(103408).then(n.t.bind(n, 707827, 19));
                                          return e;
                                      },
                                      shouldAnimate: !L,
                                      className: ea._7,
                                  }),
                              ],
                          });
                })(),
            ],
        })
    );
}
function ef(e) {
    let { size: t, systemSelectorFirst: n, hideSystemSelector: i = !1 } = e,
        { type: s, delay: l } = a.useContext(eo),
        { analyticsLocations: o } = (0, m.Ay)(p.A.CLIENT_THEMES_THEME_SELECTOR),
        [c, u, _] = (0, d.yK)([L.A, b.Ay, w.A], () => [
            L.A.theme,
            null == w.A.gradientPreset && null == D.eh.getSetting().customUserThemeSettings,
            b.Ay.useSystemTheme === en.Q_.ON,
        ]);
    function E(e) {
        ((0, U.Py)(),
            ed({ isPersisted: !0, analyticsLocations: o, themeName: `default ${e}` }),
            (0, h.u_)({ theme: e }, l),
            "SETTINGS" === s && (0, x.cO)());
    }
    let f = !i && !0 === n;
    return (0, r.jsxs)(r.Fragment, {
        children: [
            f &&
                (0, r.jsx)(K.zy, {
                    size: t,
                    theme: "system",
                    isSelected: u && _,
                    onSelect: () => E("system"),
                    tabIndex: 0,
                }),
            (0, r.jsx)(K.zy, {
                size: t,
                theme: er.NJ.LIGHT,
                isSelected: u && !_ && c === er.NJ.LIGHT,
                onSelect: () => E(er.NJ.LIGHT),
                tabIndex: f ? void 0 : 0,
            }),
            Z.f5.map((e) =>
                (0, r.jsx)(K.zy, { size: t, theme: e, isSelected: u && !_ && c === e, onSelect: () => E(e) }, e),
            ),
            !i && !n && (0, r.jsx)(K.zy, { size: t, theme: "system", isSelected: u && _, onSelect: () => E("system") }),
        ],
    });
}
function eA(e) {
    let { type: t, children: n } = e,
        i = (0, T.GV)(),
        { ref: s, ...l } = (0, u._u)({ orientation: "horizontal", labelledBy: i }),
        o = a.useMemo(() => ({ type: t, delay: el[t] }), [t]);
    return (0, r.jsx)(eo.Provider, {
        value: o,
        children: (0, r.jsx)("div", { ref: s, ...l, className: ea.__invalid_container, children: n }),
    });
}
((eA.Basic = function (e) {
    let { className: t, hideSystemSelector: n, iconSize: i } = e;
    return (0, r.jsx)("section", {
        className: t,
        children: (0, r.jsx)(A.B, {
            direction: "horizontal",
            wrap: !0,
            gap: 8,
            style: { marginTop: 16 },
            children: (0, r.jsx)(ef, { hideSystemSelector: n, size: i }),
        }),
    });
}),
    (eA.Gradient = function (e) {
        let { className: t, renderCTAButtons: n, disabled: i = !1, iconSize: a } = e;
        return (0, r.jsxs)("section", {
            className: t,
            children: [
                (0, r.jsx)(e_, { renderCTAButtons: n }),
                (0, r.jsx)(A.B, {
                    direction: "horizontal",
                    wrap: !0,
                    gap: 8,
                    style: { marginTop: 16 },
                    children: (0, r.jsx)(eE, { disabled: i, size: a }),
                }),
            ],
        });
    }),
    (eA.BasicAndGradient = function (e) {
        let { isEditor: t, className: n, renderCTAButtons: i, iconSize: a } = e;
        return (0, r.jsxs)("section", {
            className: n,
            children: [
                !t && (0, r.jsx)(e_, { renderCTAButtons: i }),
                (0, r.jsxs)(A.B, {
                    direction: "horizontal",
                    wrap: !0,
                    gap: 8,
                    justify: t ? "center" : "start",
                    style: { marginTop: 16 },
                    children: [
                        (0, r.jsx)(ef, { systemSelectorFirst: !0, size: a }),
                        (0, r.jsx)(eE, { disabled: !1, size: a }),
                    ],
                }),
            ],
        });
    }));
let eh = eA;
