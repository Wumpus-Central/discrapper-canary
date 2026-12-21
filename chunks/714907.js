n.d(t, { k: () => eA });
var i = n(419954),
    s = n(780964),
    l = n(477900),
    r = n(855986),
    a = n(707554),
    o = n(47671),
    u = n(141343),
    c = n(665267),
    d = n(146587);
let g = (0, i.E2)(s.WebUserSettings.APPEARANCE_CLIENT_THEMES, {
    useSearchTerms: () => [d.intl.string(d.t.Ksh3ik)],
    Component: function () {
        return (0, l.jsx)(a.F, { children: (0, l.jsx)(c.sB, {}) });
    },
    usePredicate: () => {
        let e = (0, u.V)(),
            t = (0, r.bG)([o.A], () => o.A.isPreview);
        return !e || t;
    },
});
var m = n(582128),
    A = n(503698),
    E = n.n(A),
    h = n(613412),
    S = n(43990),
    f = n(534514),
    p = n(834730),
    b = n(688810),
    x = n(139286),
    T = n(793943),
    I = n(996254),
    _ = n(830543),
    y = n(738419),
    N = n(667978),
    C = n(325600),
    v = n(114149);
function j(e) {
    let { className: t } = e,
        { analyticsLocations: n } = (0, b.Ay)();
    (0, x.A)({
        name: h.ImpressionNames.CUSTOM_THEMES_APPEARANCE_SETTINGS_BANNER,
        type: h.ImpressionTypes.VIEW,
        properties: { location_stack: n },
    });
    let i = (0, I.X)({ "en-US": N.default["f/cLEi"], "en-GB": N.default["f/cLEi"] }, N.default.CARxAC);
    return (0, l.jsxs)("div", {
        className: E()(C.kL, t),
        children: [
            (0, l.jsx)("div", { className: C.zc, children: (0, l.jsx)("img", { src: v.A, className: C._e, alt: "" }) }),
            (0, l.jsxs)("div", {
                className: C.P_,
                children: [
                    (0, l.jsx)(f.D, { variant: "heading-lg/semibold", color: "text-strong", children: i }),
                    (0, l.jsx)(p.E, { variant: "body-sm/normal", children: d.intl.string(N.default.nla4RG) }),
                ],
            }),
            (0, l.jsx)("div", {
                className: C.UD,
                children: (0, l.jsx)(S.$, {
                    variant: "primary",
                    text: d.intl.string(d.t.uw9zI7),
                    onClick: function () {
                        ((0, y.b0)(y.G8.APPEARANCE_SETTINGS),
                            (0, T.nf)(T.HP.CUSTOM_THEME, { from: T.xv.SETTING }),
                            (0, _.default)());
                    },
                }),
            }),
        ],
    });
}
function O() {
    return (0, l.jsx)(j, { className: C.YH });
}
let D = (0, i.E2)(s.WebUserSettings.APPEARANCE_CUSTOM_THEMES_UPSELL, {
    useSearchTerms: () => [d.intl.string(d.t.Ksh3ik)],
    Component: function () {
        return (0, l.jsx)(a.F, { children: (0, l.jsx)(O, {}) });
    },
    usePredicate: () => {
        let e = (0, u.V)(),
            t = (0, r.bG)([o.A], () => o.A.isPreview);
        return !e || t;
    },
});
var P = n(366010),
    R = n(775602),
    L = n(875317),
    U = n(97469),
    G = n(413599),
    M = n(253932),
    w = n(818348);
let V = (0, i.zD)(s.WebUserSettings.APPEARANCE_DARK_SIDEBAR, {
    useTitle: () => d.intl.string(d.t.EpSHAQ),
    useSearchTerms: () => [d.intl.string(d.t.Ksh3ik)],
    useValue: function () {
        let e = (0, U.qo)();
        return (0, r.bG)([G.A, R.Ay], () => {
            let t = G.A.theme,
                n = R.Ay.useForcedColors;
            return e && (0, P.q)(t) && !n;
        });
    },
    usePredicate: function () {
        let e = null != M.eh.useSetting().customUserThemeSettings,
            t = null != (0, L.Q)(),
            n = (0, u.V)();
        return (0, r.bG)([G.A, o.A], () => {
            let i = G.A.theme,
                s = o.A.gradientPreset;
            return !n && (0, P.q)(i) && null == s && !e && !t;
        });
    },
    useDisabled: function () {
        return (0, r.bG)([G.A, R.Ay], () => {
            let e = G.A.theme,
                t = R.Ay.useForcedColors;
            return e !== w.NJ.LIGHT || t;
        });
    },
    setValue: (e) => M.l$.updateSetting(e),
});
var k = n(331322),
    F = n(332132),
    W = n(385803);
let B = (0, i.E2)(s.WebUserSettings.APPEARANCE_DEFAULT_THEMES, {
    useSearchTerms: () => [d.intl.string(d.t.Ksh3ik)],
    Component: function () {
        return (0, l.jsx)(a.F, {
            children: (0, l.jsxs)(F.Ay, {
                type: F.v0.SETTINGS,
                children: [
                    (0, l.jsx)(f.D, {
                        variant: "heading-sm/semibold",
                        color: "text-default",
                        children: d.intl.string(d.t["0EzVst"]),
                    }),
                    (0, l.jsx)(k.B, {
                        direction: "horizontal",
                        wrap: !0,
                        gap: 8,
                        padding: { top: 24 },
                        children: (0, l.jsx)(F.t6, { size: W.ni.SIZE_48 }),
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
    K = n(11029),
    q = n(653523),
    X = n(471865),
    Z = n(332560),
    Q = n(145359),
    J = n(967535),
    $ = n(506988),
    ee = n(287809),
    et = n(973654),
    en = n(185928),
    ei = n(652215),
    es = n(211824),
    el = n(448600);
function er() {
    var e;
    let { analyticsLocations: t } = (0, b.Ay)(Y.A.CLIENT_THEMES_THEME_SELECTOR),
        [n, i, s, a, u] = (0, r.yK)([G.A, o.A], () => [
            G.A.themePreferenceForSystemTheme(en.Fc.LIGHT),
            G.A.themePreferenceForSystemTheme(en.Fc.DARK),
            G.A.getSyncedClientTheme(en.Fc.LIGHT)?.backgroundGradientPresetId,
            G.A.getSyncedClientTheme(en.Fc.DARK)?.backgroundGradientPresetId,
            o.A.isPreview,
        ]),
        c = (0, Q.Lz)(es.vB.CLIENT_THEME, "DualThemeSelector"),
        g = (0, r.bG)([ee.default], () => ee.default.getCurrentUser()?.premiumType),
        A = (0, J.YY)(es.vB.CLIENT_THEME, g),
        E = (0, J.oB)(a),
        h = c === es.S9.SELECTABLE || (c === es.S9.HIDDEN && E && !A),
        S = h && E,
        [p, x] = m.useState(!1),
        T = m.useRef(!1);
    function I(e, n, i) {
        if (e === en.Fc.DARK && T.current) return;
        ((0, et.NA)({ [e]: n }), (0, et.qX)(e, null != i ? { backgroundGradientPresetId: i } : { theme: n }));
        let s = null != i ? `${e}-mode-${z.ju[i]}` : `${e}-mode-${n}`;
        ((0, F.X8)({ isPersisted: !0, analyticsLocations: t, themeName: s }), (0, K.cO)(), (0, K.by)());
    }
    let _ = u ? [] : W.G$.filter(W.Qm),
        y = u ? [] : W.iA.filter(W.Qm);
    return (0, l.jsxs)("div", {
        className: el.k,
        children: [
            (0, l.jsxs)(F.Ay, {
                type: F.v0.SETTINGS,
                children: [
                    (0, l.jsx)(f.D, {
                        variant: "heading-sm/semibold",
                        color: "text-default",
                        children: d.intl.string(d.t.NoFvjZ),
                    }),
                    (0, l.jsxs)(k.B, {
                        direction: "horizontal",
                        wrap: !0,
                        gap: 8,
                        padding: { top: 16 },
                        children: [
                            (0, l.jsx)(q.zy, {
                                theme: ei.NJ8.LIGHT,
                                size: W.ni.SIZE_48,
                                isSelected: ((e = ei.NJ8.LIGHT), (u || null == s) && n === e),
                                onSelect: () => I(en.Fc.LIGHT, ei.NJ8.LIGHT, void 0),
                            }),
                            _.map((e) =>
                                (0, l.jsx)(
                                    q.MX,
                                    {
                                        preset: e,
                                        size: W.ni.SIZE_48,
                                        isSelected: s === e.id,
                                        onSelect: () => I(en.Fc.LIGHT, e.theme, e.id),
                                        showBadge: !1,
                                    },
                                    e.id,
                                ),
                            ),
                        ],
                    }),
                ],
            }),
            (0, l.jsxs)(F.Ay, {
                type: F.v0.SETTINGS,
                children: [
                    (0, l.jsx)(f.D, {
                        variant: "heading-sm/semibold",
                        color: "text-default",
                        children: d.intl.string(d.t["EgvHH/"]),
                    }),
                    (0, l.jsxs)(k.B, {
                        direction: "horizontal",
                        wrap: !0,
                        gap: 8,
                        padding: { top: 16 },
                        children: [
                            W.f5.map((e) =>
                                (0, l.jsx)(
                                    q.zy,
                                    {
                                        theme: e,
                                        size: W.ni.SIZE_48,
                                        isSelected: ((u && !S) || null == a || (E && A)) && i === e,
                                        onSelect: () => I(en.Fc.DARK, e, void 0),
                                    },
                                    e,
                                ),
                            ),
                            h &&
                                (0, l.jsx)(q.MX, {
                                    preset: W.eJ,
                                    size: W.ni.SIZE_48,
                                    isSelected: S,
                                    onSelect: async function () {
                                        if (S || T.current) return;
                                        ((T.current = !0), x(!0));
                                        let e = await (0, X.Br)(es.vB.CLIENT_THEME);
                                        ((T.current = !1), x(!1), e)
                                            ? (I(en.Fc.DARK, W.eJ.theme, W.eJ.id),
                                              (0, X.VN)(es.vB.CLIENT_THEME),
                                              (0, Z.Cy)({
                                                  perks: [es.vB.CLIENT_THEME],
                                                  content: $.uF.CLIENT_THEME_SETTINGS,
                                                  contentSurface: Z.rl.THEME_PICKER,
                                              }))
                                            : (0, H.P0)({ text: d.intl.string(d.t.F8FvUy), variant: "critical" });
                                    },
                                    disabled: p,
                                    showBadge: !1,
                                }),
                            y.map((e) =>
                                (0, l.jsx)(
                                    q.MX,
                                    {
                                        preset: e,
                                        size: W.ni.SIZE_48,
                                        isSelected: a === e.id,
                                        onSelect: () => I(en.Fc.DARK, e.theme, e.id),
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
let ea = (0, i.E2)(s.WebUserSettings.APPEARANCE_DUAL_THEME_SELECTOR, {
    useSearchTerms: () => [d.intl.string(d.t.Ksh3ik), d.intl.string(d.t.NoFvjZ), d.intl.string(d.t["EgvHH/"])],
    Component: function () {
        return (0, l.jsx)(a.F, { children: (0, l.jsx)(er, {}) });
    },
    usePredicate: u.V,
});
var eo = n(340479),
    eu = n(248797),
    ec = n(879390);
let ed = (0, i.E2)(s.WebUserSettings.APPEARANCE_HEXAGON_CAMPAIGN_CLIENT_THEME, {
    useSearchTerms: () => [d.intl.string(d.t.Ksh3ik), d.intl.string(ec.default.SOxhth)],
    Component: function () {
        return (0, l.jsx)(a.F, {
            children: (0, l.jsx)(F.Ay, {
                type: F.v0.SETTINGS,
                children: (0, l.jsx)(eo.A, { type: F.v0.SETTINGS, isLocked: !1, tabIndex: 0 }),
            }),
        });
    },
    usePredicate: () => (0, eu.R)() === es.S9.SELECTABLE,
});
var eg = n(575155);
let em = (0, i.zD)(s.WebUserSettings.APPEARANCE_SAME_AS_DEVICE_THEME, {
        useTitle: () => d.intl.string(d.t.c445ix),
        useSubtitle: () => d.intl.string(d.t["+tBsvs"]),
        useSearchTerms: () => [d.intl.string(d.t.Ksh3ik)],
        useValue: function () {
            return (0, r.bG)([G.A], () => G.A.isSameAsDeviceThemeEnabled());
        },
        setValue: function (e) {
            e ? (0, eg.V)() : (0, eg.i)();
        },
    }),
    eA = (0, i.FW)(s.WebUserSettings.APPEARANCE_THEME_FIELDSET, {
        useTitle: () => d.intl.string(d.t.Ksh3ik),
        isTitleHiddenVisually: !0,
        buildLayout: () => [em, ea, B, V, D, ed, g],
    });
