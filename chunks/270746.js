(n.d(t, { t6: () => ep, Zg: () => eI, ew: () => eh, v0: () => ec, Ay: () => eg, X8: () => eE }), n(801541));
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
    A = n(140735),
    f = n(331322),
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
    H = n(805251),
    j = n(736653),
    W = n(143133),
    Y = n(826673),
    K = n(74396),
    $ = n(653523),
    z = n(971932),
    X = n(543862),
    q = n(49999),
    Q = n(40694),
    Z = n(146587),
    J = n(290782),
    ee = n(643790);
function et() {
    return (0, r.jsxs)("svg", {
        className: ee.JR,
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
function en(e) {
    let t,
        { isDisabled: n, onSelect: i, size: s, ariaDescribedBy: o, hidePromotionBorder: c = !1 } = e,
        u = D.eh.useSetting().customUserThemeSettings,
        { shouldShowNewBadge: _, markNewBadgeAsDismissed: E } =
            ((t = (0, Y.HX)(F.M.CUSTOM_THEME_ENTRYPOINT_NEW_BADGE)),
            a.useEffect(() => {
                if (!t)
                    return (
                        (0, X.Vh)(F.M.CUSTOM_THEME_ENTRYPOINT_NEW_BADGE),
                        () => {
                            (0, z.pd)({ content: F.M.CUSTOM_THEME_ENTRYPOINT_NEW_BADGE }, !1);
                        }
                    );
            }, [t]),
            {
                shouldShowNewBadge: !t,
                markNewBadgeAsDismissed: a.useCallback(() => {
                    (0, Y.Dr)(F.M.CUSTOM_THEME_ENTRYPOINT_NEW_BADGE, { dismissAction: q.i.TAKE_ACTION });
                }, []),
            }),
        A = (0, Y.HX)(F.M.CUSTOM_THEME_ENTRYPOINT_GRADIENT),
        f = (0, j.Ay)(),
        h = (0, V.M)(f) ? ee.Xu : ee.VO,
        I = null != u && null != u.colors && u.colors.length > 0,
        p = (0, d.bG)([K.A], () => K.A.getSavedCustomTheme()),
        m = I || null != p,
        g = a.useMemo(() => {
            let e, t;
            if (I) ((e = u.colors), (t = u.gradientAngle));
            else {
                if (null === p) return;
                ((e = p.colors), (t = p.gradient_angle));
            }
            let n = e[0];
            return (
                e.length > 1 && (n = `linear-gradient(${t}deg, ${e.join(", ")})`),
                { background: `var(--background-gradient), ${n}` }
            );
        }, [I, u, p]),
        T = m ? B.A.unsafe_rawColors.WHITE.css : void 0,
        S = a.useCallback(() => {
            (_ && E(), i?.());
        }, [_, E, i]);
    return (0, r.jsxs)("div", {
        className: ee.fC,
        children: [
            (0, r.jsxs)($.S4, {
                onSelect: n ? void 0 : S,
                isSelected: !1,
                showSelectionCircle: I,
                size: s,
                name: Z.intl.string((0, W.dU)(Q.default.KSBBpC, J.default.sfGJHO)),
                className: l()(ee.kL, m && h, n && ee.r9),
                tabIndex: 0,
                showBadge: !1,
                showLockedBadge: !1,
                style: g,
                ariaDescribedBy: o,
                children: [
                    !c && !A && !m && (0, r.jsx)(et, {}),
                    (0, r.jsx)("div", { className: l()(ee.JU, c && ee.WB) }),
                    (0, r.jsx)(k.PaintPaletteIcon, { color: T, className: ee.vL }),
                ],
            }),
            _ &&
                !c &&
                (0, r.jsx)("div", { className: ee.Ad, children: (0, r.jsx)(H.E, { type: "new", variant: "primary" }) }),
        ],
    });
}
var ei = n(385803),
    er = n(652215),
    ea = n(682901),
    es = n(185928),
    el = n(355097),
    eo = n(818348),
    ed = n(468082),
    ec = (((i = {}).EDITOR = "EDITOR"), (i.SETTINGS = "SETTINGS"), i);
let eu = Object.freeze({ EDITOR: el.Sb.SLOW_USER_ACTION, SETTINGS: el.Sb.INFREQUENT_USER_ACTION }),
    e_ = a.createContext({});
function eE(e) {
    let { isPersisted: t, themeName: n, analyticsLocations: i } = e;
    P.default.track(er.HAw.CLIENT_THEME_UPDATED, {
        feature_name: ea.Ae.CLIENT_THEME,
        theme_name: n,
        is_persisted: t,
        location_stack: i,
    });
}
function eA(e) {
    let {
            type: t,
            isPreview: n,
            isCoachmark: i,
            textClassName: a,
            iconClassName: s,
            textVariant: d = "body-md/medium",
        } = e,
        c = (0, o.YW)({ type: t, isPreview: n, isCoachmark: i })
            .with({ type: "EDITOR", isCoachmark: !0, isPreview: !0 }, () => Z.intl.string(Z.t.D29k16))
            .with({ type: "EDITOR", isCoachmark: !0 }, () => Z.intl.string(Z.t["8+vbqd"]))
            .otherwise(() => Z.intl.string(Z.t.hjV0fZ));
    return (0, r.jsxs)("div", {
        className: ed.DD,
        children: [
            (0, r.jsx)(_.D, { "aria-label": c, className: l()(ed.Qw, a), variant: d, children: c }),
            (0, r.jsx)(R.A, { className: l()(ed.PC, s), size: "xs" }),
        ],
    });
}
function ef(e) {
    let { type: t, isPreview: n, isCoachmark: i, isTrialRefreshEnabled: a } = e,
        s = (0, C.V)();
    if (s?.subscriptionTrial?.skuId === ea.pe.TIER_2 && n)
        return a && "SETTINGS" === t
            ? (0, r.jsxs)(_.D, {
                  variant: "body-sm/normal",
                  className: ed.W$,
                  children: [
                      Z.intl.format(Z.t["fF+cgd"], {
                          onClick: () => window.open(M.A.getArticleURL(er.MVz.PREMIUM_TRIAL), "_blank"),
                      }),
                      " ",
                      (0, O.ux)(s.expiresAt?.toISOString()),
                  ],
              })
            : null;
    let l = (0, o.YW)({ type: t, isPreview: n, isCoachmark: i })
        .with({ type: "EDITOR", isPreview: !0 }, () => Z.intl.format(Z.t.G8yQXi, { onPremiumClick: S.e }))
        .with({ type: "EDITOR", isCoachmark: !0 }, () => Z.intl.string(Z.t.jmZiNu))
        .with({ type: "EDITOR", isPreview: !1 }, () => Z.intl.string(Z.t.dqDFwe))
        .with({ isPreview: !0 }, () => Z.intl.format(Z.t["DWIjJ/"], { onPremiumClick: S.e }))
        .otherwise(() => Z.intl.string(Z.t["np0X/u"]));
    return (0, r.jsx)(_.D, { variant: "body-sm/normal", className: ed.W$, children: l });
}
function eh(e) {
    let {
            renderCTAButtons: t,
            isCoachmark: n,
            titleTextVariant: i,
            headingClassName: s,
            titleClassName: o,
            titleIconClassName: c,
        } = e,
        { type: u } = a.useContext(e_),
        [_] = (0, d.yK)([w.A], () => [w.A.isPreview]),
        E = (0, C.V)()?.subscriptionTrial?.skuId === ea.pe.TIER_2,
        A = N.R.useConfig({ location: "theme_preview_trial_header" });
    return "EDITOR" === u && _ && A
        ? (0, r.jsx)(G.Q, {})
        : "EDITOR" === u && _ && E
          ? (0, r.jsx)(O.Ay, {
                type: ea.e.PREMIUM_CLIENT_THEME_TRY_IT_OUT,
                subscriptionTier: ea.pe.TIER_2,
                children: Z.intl.format(Z.t.G8yQXi, { onPremiumClick: S.e }),
            })
          : (0, r.jsxs)("div", {
                className: l()(ed.wx, { [ed.Jd]: A }),
                children: [
                    (0, r.jsxs)("div", {
                        className: l()(ed.so, s),
                        children: [
                            (0, r.jsx)(eA, {
                                type: u,
                                isPreview: _,
                                isCoachmark: n,
                                textVariant: i,
                                textClassName: o,
                                iconClassName: c,
                            }),
                            (0, r.jsx)(ef, { type: u, isPreview: _, isCoachmark: n, isTrialRefreshEnabled: A }),
                        ],
                    }),
                    t?.(),
                ],
            });
}
function eI(e) {
    let { disabled: t, size: i } = e,
        s = N.R.useConfig({ location: "theme_trial_palette" }),
        { type: l, delay: o } = a.useContext(e_),
        { analyticsLocations: u } = (0, m.Ay)(p.A.CLIENT_THEMES_THEME_SELECTOR),
        [_, f] = (0, d.yK)([w.A], () => [w.A.isPreview, w.A.gradientPreset?.id]),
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
            eE({ isPersisted: !_, analyticsLocations: u, themeName: c.ju[e.id] }),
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
            ((O === ei.Jm.length - 2 && "EDITOR" === l) || f === c.ju.EASTER_EGG) && C(!0);
        }, [O, l, f]),
        (0, r.jsxs)(r.Fragment, {
            children: [
                b && (0, r.jsx)(A.A, { id: D, children: Z.intl.string(Z.t.JIZSqz) }),
                (0, r.jsx)(en, {
                    hidePromotionBorder: s,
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
                ei.Jm.filter(ei.Qm).map((e, n) =>
                    (0, r.jsx)(
                        $.MX,
                        {
                            size: i,
                            preset: e,
                            isSelected: f === e.id,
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
                    let e = ei.ag[c.ju.EASTER_EGG];
                    return null == e
                        ? null
                        : (0, r.jsxs)("div", {
                              className: ed.kG,
                              children: [
                                  (0, r.jsx)($.MX, {
                                      size: i,
                                      preset: e,
                                      isSelected: f === c.ju.EASTER_EGG,
                                      onSelect: () => G(e),
                                      ariaDescribedBy: P,
                                  }),
                                  (0, r.jsx)(E.a, {
                                      importData: async function () {
                                          let { default: e } = await n.e(103408).then(n.t.bind(n, 707827, 19));
                                          return e;
                                      },
                                      shouldAnimate: !L,
                                      className: ed._7,
                                  }),
                              ],
                          });
                })(),
            ],
        })
    );
}
function ep(e) {
    let { size: t, systemSelectorFirst: n, hideSystemSelector: i = !1 } = e,
        { type: s, delay: l } = a.useContext(e_),
        { analyticsLocations: o } = (0, m.Ay)(p.A.CLIENT_THEMES_THEME_SELECTOR),
        [c, u, _] = (0, d.yK)([L.A, b.Ay, w.A], () => [
            L.A.theme,
            null == w.A.gradientPreset && null == D.eh.getSetting().customUserThemeSettings,
            b.Ay.useSystemTheme === es.Q_.ON,
        ]);
    function E(e) {
        ((0, U.Py)(),
            eE({ isPersisted: !0, analyticsLocations: o, themeName: `default ${e}` }),
            (0, h.u_)({ theme: e }, l),
            "SETTINGS" === s && (0, x.cO)());
    }
    let A = !i && !0 === n;
    return (0, r.jsxs)(r.Fragment, {
        children: [
            A &&
                (0, r.jsx)($.zy, {
                    size: t,
                    theme: "system",
                    isSelected: u && _,
                    onSelect: () => E("system"),
                    tabIndex: 0,
                }),
            (0, r.jsx)($.zy, {
                size: t,
                theme: eo.NJ.LIGHT,
                isSelected: u && !_ && c === eo.NJ.LIGHT,
                onSelect: () => E(eo.NJ.LIGHT),
                tabIndex: A ? void 0 : 0,
            }),
            ei.f5.map((e) =>
                (0, r.jsx)($.zy, { size: t, theme: e, isSelected: u && !_ && c === e, onSelect: () => E(e) }, e),
            ),
            !i && !n && (0, r.jsx)($.zy, { size: t, theme: "system", isSelected: u && _, onSelect: () => E("system") }),
        ],
    });
}
function em(e) {
    let { type: t, children: n } = e,
        i = (0, T.GV)(),
        { ref: s, ...l } = (0, u._u)({ orientation: "horizontal", labelledBy: i }),
        o = a.useMemo(() => ({ type: t, delay: eu[t] }), [t]);
    return (0, r.jsx)(e_.Provider, {
        value: o,
        children: (0, r.jsx)("div", { ref: s, ...l, className: ed.__invalid_container, children: n }),
    });
}
((em.Basic = function (e) {
    let { className: t, hideSystemSelector: n, iconSize: i } = e;
    return (0, r.jsx)("section", {
        className: t,
        children: (0, r.jsx)(f.B, {
            direction: "horizontal",
            wrap: !0,
            gap: 8,
            style: { marginTop: 16 },
            children: (0, r.jsx)(ep, { hideSystemSelector: n, size: i }),
        }),
    });
}),
    (em.Gradient = function (e) {
        let { className: t, renderCTAButtons: n, disabled: i = !1, isCoachmark: a, iconSize: s } = e;
        return (0, r.jsxs)("section", {
            className: t,
            children: [
                (0, r.jsx)(eh, { renderCTAButtons: n, isCoachmark: a }),
                (0, r.jsx)(f.B, {
                    direction: "horizontal",
                    wrap: !0,
                    gap: 8,
                    style: { marginTop: 16 },
                    children: (0, r.jsx)(eI, { disabled: i, size: s }),
                }),
            ],
        });
    }),
    (em.BasicAndGradient = function (e) {
        let { isEditor: t, className: n, renderCTAButtons: i, isCoachmark: a, iconSize: s } = e;
        return (0, r.jsxs)("section", {
            className: n,
            children: [
                !t && (0, r.jsx)(eh, { renderCTAButtons: i, isCoachmark: a }),
                t &&
                    a &&
                    (0, r.jsx)(_.D, {
                        className: ed.tD,
                        variant: "heading-xs/semibold",
                        children: Z.intl.string(Z.t.POSLGY),
                    }),
                (0, r.jsxs)(f.B, {
                    direction: "horizontal",
                    wrap: !0,
                    gap: 8,
                    justify: t ? "center" : "start",
                    style: { marginTop: 16 },
                    children: [
                        (0, r.jsx)(ep, { systemSelectorFirst: !0, size: s }),
                        (0, r.jsx)(eI, { disabled: !1, size: s }),
                    ],
                }),
            ],
        });
    }));
let eg = em;
