n.d(t, { k: () => eA });
var i = n(419954),
    l = n(780964),
    s = n(477900),
    r = n(855986),
    a = n(707554),
    o = n(47671),
    u = n(141343),
    c = n(665267),
    d = n(792996);
let m = (0, i.E2)(l.X.APPEARANCE_CLIENT_THEMES, {
    useSearchTerms: () => [d.intl.string(d.t.Ksh3ik)],
    Component: function () {
        return (0, s.jsx)(a.F, { children: (0, s.jsx)(c.sB, {}) });
    },
    usePredicate: () => {
        let e = (0, u.V)(),
            t = (0, r.bG)([o.A], () => o.A.isPreview);
        return !e || t;
    },
});
var g = n(582128),
    A = n(503698),
    E = n.n(A),
    h = n(613412),
    f = n(43990),
    p = n(534514),
    S = n(834730),
    T = n(688810),
    x = n(139286),
    I = n(793943),
    _ = n(996254),
    b = n(830543),
    y = n(738419),
    N = n(40694),
    C = n(325600),
    v = n(114149);
function j(e) {
    let { className: t } = e,
        { analyticsLocations: n } = (0, T.Ay)();
    (0, x.A)({
        name: h.ImpressionNames.CUSTOM_THEMES_APPEARANCE_SETTINGS_BANNER,
        type: h.ImpressionTypes.VIEW,
        properties: { location_stack: n },
    });
    let i = (0, _.X)({ "en-US": N.default["f/cLEi"], "en-GB": N.default["f/cLEi"] }, N.default.CARxAC);
    return (0, s.jsxs)("div", {
        className: E()(C.kL, t),
        children: [
            (0, s.jsx)("div", { className: C.zc, children: (0, s.jsx)("img", { src: v.A, className: C._e, alt: "" }) }),
            (0, s.jsxs)("div", {
                className: C.P_,
                children: [
                    (0, s.jsx)(p.D, { variant: "heading-lg/semibold", color: "text-strong", children: i }),
                    (0, s.jsx)(S.E, { variant: "body-sm/normal", children: d.intl.string(N.default.nla4RG) }),
                ],
            }),
            (0, s.jsx)("div", {
                className: C.UD,
                children: (0, s.jsx)(f.$, {
                    variant: "primary",
                    text: d.intl.string(d.t.uw9zI7),
                    onClick: function () {
                        ((0, y.b0)(y.G8.APPEARANCE_SETTINGS),
                            (0, I.nf)(I.HP.CUSTOM_THEME, { from: I.xv.SETTING }),
                            (0, b.default)());
                    },
                }),
            }),
        ],
    });
}
function O() {
    return (0, s.jsx)(j, { className: C.YH });
}
let P = (0, i.E2)(l.X.APPEARANCE_CUSTOM_THEMES_UPSELL, {
    useSearchTerms: () => [d.intl.string(d.t.Ksh3ik)],
    Component: function () {
        return (0, s.jsx)(a.F, { children: (0, s.jsx)(O, {}) });
    },
    usePredicate: () => {
        let e = (0, u.V)(),
            t = (0, r.bG)([o.A], () => o.A.isPreview);
        return !e || t;
    },
});
var D = n(366010),
    R = n(775602),
    L = n(875317),
    G = n(97469),
    M = n(413599),
    U = n(253932),
    V = n(818348);
let w = (0, i.zD)(l.X.APPEARANCE_DARK_SIDEBAR, {
    useTitle: () => d.intl.string(d.t.EpSHAQ),
    useSearchTerms: () => [d.intl.string(d.t.Ksh3ik)],
    useValue: function () {
        let e = (0, G.qo)();
        return (0, r.bG)([M.A, R.Ay], () => {
            let t = M.A.theme,
                n = R.Ay.useForcedColors;
            return e && (0, D.q)(t) && !n;
        });
    },
    usePredicate: function () {
        let e = null != U.eh.useSetting().customUserThemeSettings,
            t = null != (0, L.Q)(),
            n = (0, u.V)();
        return (0, r.bG)([M.A, o.A], () => {
            let i = M.A.theme,
                l = o.A.gradientPreset;
            return !n && (0, D.q)(i) && null == l && !e && !t;
        });
    },
    useDisabled: function () {
        return (0, r.bG)([M.A, R.Ay], () => {
            let e = M.A.theme,
                t = R.Ay.useForcedColors;
            return e !== V.NJ.LIGHT || t;
        });
    },
    setValue: (e) => U.l$.updateSetting(e),
});
var k = n(331322),
    F = n(270746),
    B = n(385803);
let X = (0, i.E2)(l.X.APPEARANCE_DEFAULT_THEMES, {
    useSearchTerms: () => [d.intl.string(d.t.Ksh3ik)],
    Component: function () {
        return (0, s.jsx)(a.F, {
            children: (0, s.jsxs)(F.Ay, {
                type: F.v0.SETTINGS,
                children: [
                    (0, s.jsx)(p.D, {
                        variant: "heading-sm/semibold",
                        color: "text-default",
                        children: d.intl.string(d.t["0EzVst"]),
                    }),
                    (0, s.jsx)(k.B, {
                        direction: "horizontal",
                        wrap: !0,
                        gap: 8,
                        padding: { top: 24 },
                        children: (0, s.jsx)(F.t6, { size: B.ni.SIZE_48 }),
                    }),
                ],
            }),
        });
    },
    usePredicate: () => !(0, u.V)(),
});
var z = n(873298),
    H = n(858899),
    Y = n(793574),
    W = n(11029),
    K = n(653523),
    q = n(471865),
    Z = n(332560),
    Q = n(145359),
    J = n(967535),
    $ = n(506988),
    ee = n(287809),
    et = n(973654),
    en = n(185928),
    ei = n(652215),
    el = n(211824),
    es = n(448600);
function er() {
    var e;
    let { analyticsLocations: t } = (0, T.Ay)(Y.A.CLIENT_THEMES_THEME_SELECTOR),
        [n, i, l, a, u] = (0, r.yK)([M.A, o.A], () => [
            M.A.themePreferenceForSystemTheme(en.Fc.LIGHT),
            M.A.themePreferenceForSystemTheme(en.Fc.DARK),
            M.A.getSyncedClientTheme(en.Fc.LIGHT)?.backgroundGradientPresetId,
            M.A.getSyncedClientTheme(en.Fc.DARK)?.backgroundGradientPresetId,
            o.A.isPreview,
        ]),
        c = (0, Q.Lz)(el.vB.CLIENT_THEME, "DualThemeSelector"),
        m = (0, r.bG)([ee.default], () => ee.default.getCurrentUser()?.premiumType),
        A = (0, J.YY)(el.vB.CLIENT_THEME, m),
        E = (0, J.oB)(a),
        h = c === el.S9.SELECTABLE || (c === el.S9.HIDDEN && E && !A),
        f = h && E,
        [S, x] = g.useState(!1),
        I = g.useRef(!1);
    function _(e, n, i) {
        if (e === en.Fc.DARK && I.current) return;
        ((0, et.NA)({ [e]: n }), (0, et.qX)(e, null != i ? { backgroundGradientPresetId: i } : { theme: n }));
        let l = null != i ? `${e}-mode-${z.ju[i]}` : `${e}-mode-${n}`;
        ((0, F.X8)({ isPersisted: !0, analyticsLocations: t, themeName: l }), (0, W.cO)(), (0, W.by)());
    }
    let b = u ? [] : B.G$.filter(B.Qm),
        y = u ? [] : B.iA.filter(B.Qm);
    return (0, s.jsxs)("div", {
        className: es.k,
        children: [
            (0, s.jsxs)(F.Ay, {
                type: F.v0.SETTINGS,
                children: [
                    (0, s.jsx)(p.D, {
                        variant: "heading-sm/semibold",
                        color: "text-default",
                        children: d.intl.string(d.t.NoFvjZ),
                    }),
                    (0, s.jsxs)(k.B, {
                        direction: "horizontal",
                        wrap: !0,
                        gap: 8,
                        padding: { top: 16 },
                        children: [
                            (0, s.jsx)(K.zy, {
                                theme: ei.NJ8.LIGHT,
                                size: B.ni.SIZE_48,
                                isSelected: ((e = ei.NJ8.LIGHT), (u || null == l) && n === e),
                                onSelect: () => _(en.Fc.LIGHT, ei.NJ8.LIGHT, void 0),
                            }),
                            b.map((e) =>
                                (0, s.jsx)(
                                    K.MX,
                                    {
                                        preset: e,
                                        size: B.ni.SIZE_48,
                                        isSelected: l === e.id,
                                        onSelect: () => _(en.Fc.LIGHT, e.theme, e.id),
                                        showBadge: !1,
                                    },
                                    e.id,
                                ),
                            ),
                        ],
                    }),
                ],
            }),
            (0, s.jsxs)(F.Ay, {
                type: F.v0.SETTINGS,
                children: [
                    (0, s.jsx)(p.D, {
                        variant: "heading-sm/semibold",
                        color: "text-default",
                        children: d.intl.string(d.t["EgvHH/"]),
                    }),
                    (0, s.jsxs)(k.B, {
                        direction: "horizontal",
                        wrap: !0,
                        gap: 8,
                        padding: { top: 16 },
                        children: [
                            B.f5.map((e) =>
                                (0, s.jsx)(
                                    K.zy,
                                    {
                                        theme: e,
                                        size: B.ni.SIZE_48,
                                        isSelected: ((u && !f) || null == a || (E && A)) && i === e,
                                        onSelect: () => _(en.Fc.DARK, e, void 0),
                                    },
                                    e,
                                ),
                            ),
                            h &&
                                (0, s.jsx)(K.MX, {
                                    preset: B.eJ,
                                    size: B.ni.SIZE_48,
                                    isSelected: f,
                                    onSelect: async function () {
                                        if (f || I.current) return;
                                        ((I.current = !0), x(!0));
                                        let e = await (0, q.Br)(el.vB.CLIENT_THEME);
                                        ((I.current = !1), x(!1), e)
                                            ? (_(en.Fc.DARK, B.eJ.theme, B.eJ.id),
                                              (0, q.VN)(el.vB.CLIENT_THEME),
                                              (0, Z.Cy)({
                                                  perks: [el.vB.CLIENT_THEME],
                                                  content: $.uF.CLIENT_THEME_SETTINGS,
                                                  contentSurface: Z.rl.THEME_PICKER,
                                              }))
                                            : (0, H.P0)({ text: d.intl.string(d.t.F8FvUy), variant: "critical" });
                                    },
                                    disabled: S,
                                    showBadge: !1,
                                }),
                            y.map((e) =>
                                (0, s.jsx)(
                                    K.MX,
                                    {
                                        preset: e,
                                        size: B.ni.SIZE_48,
                                        isSelected: a === e.id,
                                        onSelect: () => _(en.Fc.DARK, e.theme, e.id),
                                        showBadge: !1,
                                    },
                                    e.id,
                                ),
                            ),
                        ],
                    }),
                ],
            }),
        ],
    });
}
let ea = (0, i.E2)(l.X.APPEARANCE_DUAL_THEME_SELECTOR, {
    useSearchTerms: () => [d.intl.string(d.t.Ksh3ik), d.intl.string(d.t.NoFvjZ), d.intl.string(d.t["EgvHH/"])],
    Component: function () {
        return (0, s.jsx)(a.F, { children: (0, s.jsx)(er, {}) });
    },
    usePredicate: u.V,
});
var eo = n(340479),
    eu = n(248797),
    ec = n(464066);
let ed = (0, i.E2)(l.X.APPEARANCE_HEXAGON_CAMPAIGN_CLIENT_THEME, {
    useSearchTerms: () => [d.intl.string(d.t.Ksh3ik), d.intl.string(ec.default.SOxhth)],
    Component: function () {
        return (0, s.jsx)(a.F, {
            children: (0, s.jsx)(F.Ay, {
                type: F.v0.SETTINGS,
                children: (0, s.jsx)(eo.A, { type: F.v0.SETTINGS, isLocked: !1, tabIndex: 0 }),
            }),
        });
    },
    usePredicate: () => (0, eu.R)() === el.S9.SELECTABLE,
});
var em = n(575155);
let eg = (0, i.zD)(l.X.APPEARANCE_SAME_AS_DEVICE_THEME, {
        useTitle: () => d.intl.string(d.t.c445ix),
        useSubtitle: () => d.intl.string(d.t["+tBsvs"]),
        useSearchTerms: () => [d.intl.string(d.t.Ksh3ik)],
        useValue: function () {
            return (0, r.bG)([M.A], () => M.A.isSameAsDeviceThemeEnabled());
        },
        setValue: function (e) {
            e ? (0, em.V)() : (0, em.i)();
        },
    }),
    eA = (0, i.FW)(l.X.APPEARANCE_THEME_FIELDSET, {
        useTitle: () => d.intl.string(d.t.Ksh3ik),
        isTitleHiddenVisually: !0,
        buildLayout: () => [eg, ea, X, w, P, ed, m],
    });
