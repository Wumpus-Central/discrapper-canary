(n.r(t), n.d(t, { default: () => eL }));
var l,
    s = n(477900),
    a = n(582128),
    i = n(503698),
    r = n.n(i),
    o = n(855986),
    c = n(554146),
    u = n(815021),
    d = n(43990),
    h = n(834730),
    m = n(205513),
    g = n(893007),
    x = n(926321),
    f = n(90302),
    j = n(646514),
    N = n(683063),
    E = n(866665),
    p = n(95362),
    v = n(817281),
    S = n(964486),
    b = n(793574),
    T = n(688810),
    A = n(793943),
    C = n(826673),
    M = n(792656),
    y = n(757036),
    _ = n(521440),
    k = n(450232),
    I = n(973654),
    O = n(413599),
    R = n(780964),
    H = n(843010),
    G = n(766075),
    P = n(129230),
    J = n(467135),
    L = n(823459),
    D = n(935444),
    U = n(462887),
    $ = n(253932),
    V = n(74396),
    w = n(385803),
    W = n(818348),
    F = (((l = {}).RESET_BUTTON = "reset_button"), (l.EDITOR_CLOSE = "editor_close"), l);
function X(e) {
    return (0, U.M)(e) ? W.NJ.DARK : W.NJ.LIGHT;
}
function z(e) {
    let t = $.eh.getSetting(),
        n =
            null != t.backgroundGradientPresetId &&
            t.backgroundGradientPresetId in w.ag &&
            w.ag[t.backgroundGradientPresetId].theme !== e;
    ((0, I.GQ)(e), n && (0, L.S8)());
}
function Y() {
    let e = X(O.A.theme);
    e !== O.A.theme && z(e);
}
function K(e, t, n) {
    (0 === e.length && n([t]), Y());
}
function Q(e, t) {
    let n = $.eh.getSetting().customUserThemeSettings,
        l = V.A.getSavedCustomTheme(),
        s = "reset_button" === e ? [J.O] : [],
        a = 0,
        i = 74,
        r = t;
    return (
        n?.colors != null
            ? ((s = n.colors), (a = n.gradientAngle ?? 0), (i = n.baseMix ?? 74))
            : "reset_button" === e &&
              null != l &&
              ((s = l.colors), (a = l.gradient_angle ?? 0), (i = l.base_mix ?? 74), (r = l.base_theme)),
        { resetColors: s, resetGradientAngle: a, resetChassisMixAmount: i, resetBaseTheme: r }
    );
}
var B = n(738419),
    q = n(310784),
    Z = n.n(q),
    ee = n(156828),
    et = n(317097),
    en = n(714385),
    el = n(408278),
    es = n(289873),
    ea = n(939249),
    ei = n(834040),
    er = n(499373),
    eo = n(971745),
    ec = n(667978),
    eu = n(146587),
    ed = n(480160);
let eh = (0, ee.Fe)({
    createPromise: () =>
        Promise.all([n.e(721929), n.e(321676), n.e(593279), n.e(573927), n.e(486537)]).then(n.bind(n, 33136)),
    webpackId: 33136,
    name: "CustomThemeColorPickerControlV2",
    renderLoader: function () {
        return (0, s.jsx)("div", { className: ed.wG, children: (0, s.jsx)(es.y, {}) });
    },
});
function em(e) {
    let { colors: t, selectedIndex: n, onColorSelect: l } = e,
        [i, o] = a.useMemo(() => {
            let e = t.map((e, n) => (t.length < 1 ? 0 : (n / (t.length - 1)) * 80 + 10)),
                n = t.map((t, n) => `${t} ${e[n]}%`).join(", ");
            return [e, { background: `linear-gradient(to right, ${n})` }];
        }, [t]);
    return (0, s.jsx)("div", {
        className: ed.wS,
        style: o,
        children: t.map((e, t) => {
            let o = i[t],
                c = t === n;
            return (0, s.jsxs)(
                a.Fragment,
                {
                    children: [
                        (0, s.jsx)(ea.D, {
                            className: r()(ed.pX, { [ed.wH]: c }),
                            style: { left: `${o}%`, backgroundColor: e },
                            onClick: () => l(t),
                            children: (0, s.jsx)("div", { className: ed.Px }),
                        }),
                        c && (0, s.jsx)("div", { className: ed.gQ, style: { left: `${o}%` } }),
                    ],
                },
                t,
            );
        }),
    });
}
function eg(e) {
    let { color: t } = e,
        n = a.useMemo(() => ({ backgroundColor: (0, et.qt)(t) ? t : "#000000" }), [t]);
    return (0, s.jsx)("div", { className: ed.ld, style: n, "aria-label": "Color preview" });
}
function ex(e) {
    let { value: t, onChange: n, className: l, colors: i, setColors: o } = e,
        c = (0, eo.A)(),
        [u, h] = a.useState(0),
        [m, g] = a.useState(t);
    function x(e) {
        let t,
            l = (t = e.trim()).startsWith("#") ? t : t.length > 0 ? `#${t}` : t;
        if ((g(l), (0, et.qt)(l) && ((0, B.CE)(), n(l), i.length > 0))) {
            let e = [...i];
            ((e[u] = l), o(e));
        }
    }
    a.useEffect(() => {
        if (i.length > 0 && u < i.length) {
            let e = i[u];
            (0, et.qt)(e) && (g(e), n(e));
        }
        u >= i.length && h(0);
    }, [u, i, n]);
    let f = a.useCallback((e) => {
            g(e.hex);
        }, []),
        j = i.length > 1;
    return (0, s.jsxs)("div", {
        className: r()(ed.kL, l),
        children: [
            j &&
                (0, s.jsx)(em, {
                    colors: i,
                    selectedIndex: u,
                    onColorSelect: function (e) {
                        (h(e), (0, B.mx)());
                    },
                }),
            (0, s.jsx)(eh, {
                onChange: f,
                onChangeComplete: function (e) {
                    if (((0, B.VE)(), n(e.hex), i.length > 0)) {
                        let t = [...i];
                        ((t[u] = e.hex), o(t));
                    }
                },
                color: m,
            }),
            (0, s.jsxs)("div", {
                className: ed.Xr,
                children: [
                    (0, s.jsx)(eg, { color: m }),
                    (0, s.jsx)("input", {
                        className: ed.Im,
                        value: m.toUpperCase(),
                        onChange: (e) => x(e.target.value),
                        maxLength: 7,
                        placeholder: J.O,
                        type: "text",
                    }),
                    (0, s.jsxs)("div", {
                        className: ed.hE,
                        children: [
                            null != c &&
                                (0, s.jsx)(E.m, {
                                    text: eu.intl.string(ec.default["NCFz+N"]),
                                    children: (0, s.jsx)(el.K, {
                                        variant: "icon-only",
                                        size: "sm",
                                        onClick: async function () {
                                            if (null != c)
                                                try {
                                                    let { sRGBHex: e } = await c.open();
                                                    ((0, B.AL)(), x(e));
                                                } catch {}
                                        },
                                        icon: en.EyeDropperIcon,
                                        "aria-label": eu.intl.string(ec.default["NCFz+N"]),
                                    }),
                                }),
                            j &&
                                (0, s.jsx)(E.m, {
                                    text: eu.intl.string(eu.t.N86XcP),
                                    children: (0, s.jsx)(el.K, {
                                        variant: "icon-only",
                                        size: "sm",
                                        onClick: () =>
                                            (function (e) {
                                                if (i.length > 1) {
                                                    (0, B.f1)();
                                                    let t = i.filter((t, n) => n !== e);
                                                    (o(t), u >= t.length ? h(t.length - 1) : u > e && h(u - 1));
                                                }
                                            })(u),
                                        icon: ei.MinusIcon,
                                        "aria-label": eu.intl.string(eu.t.N86XcP),
                                    }),
                                }),
                        ],
                    }),
                ],
            }),
            i.length < 5 &&
                (0, s.jsx)(d.$, {
                    variant: "secondary",
                    size: "md",
                    onClick: function () {
                        if (5 === i.length) return;
                        (0 === i.length && Y(), (0, B.HU)());
                        let e = i.length > 0 ? i[i.length - 1] : m,
                            t =
                                i.length > 0
                                    ? (function (e) {
                                          if (!(0, et.qt)(e)) return e;
                                          let t = Z()(e);
                                          return t.set("hsl.h", (t.get("hsl.h") + 15) % 360).hex();
                                      })(e)
                                    : e,
                            n = [...i, t];
                        (o(n), h(n.length - 1));
                    },
                    icon: er.PlusMediumIcon,
                    text: eu.intl.string(ec.default.JUQcdT),
                    fullWidth: !0,
                }),
        ],
    });
}
var ef = n(192308),
    ej = n(405433),
    eN = n(457417);
function eE() {
    return (0, s.jsx)(E.m, {
        text: eu.intl.string(eu.t.RDE0Sc),
        children: (0, s.jsx)(el.K, {
            "aria-label": eu.intl.string(ec.default.zgFs8C),
            icon: ej.ShareIcon,
            variant: "icon-only",
            onClick: () => {
                (0, ef.mM)(
                    async () => {
                        let { CustomThemesShareModalWrapper: e } = await Promise.all([
                            n.e(701406),
                            n.e(851677),
                            n.e(796662),
                            n.e(325522),
                            n.e(401317),
                            n.e(790340),
                            n.e(147119),
                            n.e(425292),
                            n.e(209994),
                            n.e(311580),
                            n.e(174554),
                            n.e(849455),
                            n.e(416946),
                            n.e(813057),
                            n.e(891089),
                            n.e(728925),
                            n.e(569603),
                            n.e(196063),
                            n.e(392028),
                            n.e(124054),
                            n.e(441674),
                            n.e(152862),
                            n.e(357900),
                            n.e(148729),
                            n.e(650195),
                            n.e(778082),
                            n.e(67702),
                            n.e(31544),
                            n.e(547859),
                            n.e(303350),
                            n.e(917587),
                            n.e(166336),
                            n.e(901992),
                            n.e(505187),
                            n.e(824780),
                            n.e(681801),
                            n.e(164483),
                            n.e(67909),
                            n.e(916885),
                            n.e(826139),
                            n.e(405714),
                            n.e(191931),
                            n.e(953032),
                            n.e(192985),
                            n.e(483246),
                            n.e(595044),
                            n.e(325619),
                            n.e(669287),
                            n.e(260373),
                            n.e(799357),
                            n.e(973462),
                            n.e(156032),
                            n.e(214584),
                            n.e(962953),
                            n.e(685611),
                            n.e(934720),
                            n.e(550929),
                            n.e(358931),
                            n.e(302268),
                            n.e(168248),
                            n.e(533240),
                            n.e(734818),
                            n.e(936090),
                            n.e(89100),
                            n.e(459086),
                            n.e(720210),
                            n.e(601152),
                            n.e(319714),
                            n.e(83342),
                            n.e(194933),
                            n.e(424199),
                            n.e(596104),
                            n.e(125729),
                            n.e(50136),
                            n.e(968201),
                            n.e(888326),
                            n.e(695765),
                            n.e(721690),
                            n.e(849616),
                            n.e(832817),
                            n.e(149522),
                            n.e(416143),
                            n.e(720646),
                            n.e(902055),
                            n.e(844695),
                            n.e(232551),
                            n.e(385078),
                            n.e(123216),
                            n.e(561216),
                            n.e(50015),
                            n.e(287383),
                            n.e(829177),
                            n.e(592028),
                            n.e(106943),
                            n.e(631644),
                            n.e(196723),
                            n.e(425906),
                            n.e(893928),
                            n.e(100611),
                            n.e(422891),
                            n.e(182408),
                            n.e(592731),
                            n.e(844780),
                            n.e(317225),
                            n.e(398793),
                            n.e(790244),
                            n.e(32661),
                            n.e(124060),
                            n.e(146566),
                            n.e(53374),
                            n.e(696123),
                            n.e(834386),
                            n.e(56021),
                            n.e(784103),
                            n.e(121435),
                            n.e(444376),
                            n.e(310612),
                            n.e(220507),
                            n.e(887884),
                            n.e(810034),
                            n.e(817852),
                            n.e(614784),
                            n.e(360781),
                            n.e(8563),
                            n.e(187856),
                            n.e(384498),
                            n.e(468076),
                            n.e(271244),
                            n.e(73500),
                            n.e(472627),
                            n.e(9991),
                            n.e(256001),
                            n.e(525750),
                            n.e(924862),
                            n.e(565617),
                            n.e(130674),
                            n.e(912773),
                            n.e(499865),
                            n.e(499941),
                            n.e(68904),
                            n.e(138048),
                            n.e(86721),
                            n.e(919307),
                            n.e(875842),
                            n.e(126780),
                            n.e(996218),
                            n.e(488934),
                            n.e(577084),
                            n.e(872648),
                            n.e(338282),
                            n.e(565065),
                            n.e(888050),
                            n.e(851243),
                            n.e(225622),
                            n.e(727606),
                            n.e(41991),
                            n.e(729012),
                            n.e(366931),
                            n.e(446693),
                            n.e(382661),
                            n.e(952577),
                            n.e(90373),
                            n.e(807771),
                            n.e(312610),
                            n.e(995950),
                            n.e(257197),
                            n.e(357462),
                            n.e(190790),
                            n.e(744385),
                            n.e(797618),
                            n.e(29664),
                            n.e(230834),
                            n.e(759449),
                            n.e(236946),
                            n.e(593020),
                            n.e(692639),
                            n.e(890480),
                            n.e(440963),
                            n.e(766031),
                            n.e(394317),
                            n.e(338720),
                            n.e(194199),
                            n.e(390718),
                        ]).then(n.bind(n, 213453));
                        return (t) => (0, s.jsx)(e, { ...t });
                    },
                    { modalKey: eN.dJ },
                );
            },
        }),
    });
}
var ep = n(943255),
    ev = n(575181),
    eS = n(366010),
    eb = n(629584),
    eT = n(356110);
function eA(e, t) {
    return e === t ? eT.HE : void 0;
}
function eC() {
    let e = (0, o.bG)([O.A], () => O.A.theme),
        t = (0, eS.M)(e) ? W.NJ.ASH : W.NJ.LIGHT,
        n = [
            {
                name: "",
                value: W.NJ.ASH,
                icon: ep.ThemeDarkIcon,
                className: eA(t, W.NJ.ASH),
                tooltip: eu.intl.string(ec.default["Dk+OWY"]),
                tooltipAriaLabel: eu.intl.string(ec.default["Dk+OWY"]),
            },
            {
                name: "",
                value: W.NJ.LIGHT,
                icon: ev.ThemeLightIcon,
                className: eA(t, W.NJ.LIGHT),
                tooltip: eu.intl.string(ec.default["5vlJkY"]),
                tooltipAriaLabel: eu.intl.string(ec.default["5vlJkY"]),
            },
        ];
    return (0, s.jsx)(eb.I, {
        className: eT.t7,
        optionClassName: eT.aF,
        options: n,
        value: t,
        onChange: (e) => {
            let { value: t } = e;
            ((0, B.dR)(), z(t));
        },
        look: "pill",
    });
}
var eM = n(652215),
    ey = n(682901),
    e_ = n(748284);
function ek(e) {
    let [t, n] = a.useState(0),
        [l, s] = a.useState(!1),
        i = a.useRef(e);
    return (
        a.useEffect(() => {
            (e === i.current || l || n((e) => e + 1), (i.current = e), s(!1));
        }, [e, l]),
        { key: t, handleInternalChange: a.useCallback((e) => (s(!0), e), []) }
    );
}
function eI() {
    return (0, s.jsx)("div", {
        className: e_.b,
        children: (0, s.jsx)(u.J, {
            size: "sm",
            onClick: () => {
                ((0, A.Jp)(), (0, L.S8)());
            },
        }),
    });
}
function eO() {
    return (0, s.jsxs)("div", {
        className: e_.N1,
        children: [
            (0, s.jsx)(h.E, { variant: "body-md/semibold", children: eu.intl.string(ec.default.AsmU85) }),
            (0, s.jsx)(k.A, { size: "refresh_sm", color: "strong" }),
            (0, s.jsx)(eI, {}),
        ],
    });
}
function eR(e) {
    let { gradientAngle: t, setGradientAngle: n } = e,
        { key: l, handleInternalChange: i } = ek(t),
        [o, c] = a.useState(`${Math.round(t)}\xb0`);
    return (
        a.useEffect(() => {
            c(`${Math.round(t)}\xb0`);
        }, [t]),
        (0, s.jsxs)("div", {
            className: r()(e_.xJ, e_.Gz),
            children: [
                (0, s.jsxs)("div", {
                    className: e_.Vt,
                    children: [
                        (0, s.jsx)(h.E, { variant: "body-md/medium", children: eu.intl.string(ec.default.dZkwgx) }),
                        (0, s.jsx)("input", {
                            type: "text",
                            value: o,
                            onChange: (e) =>
                                (function (e) {
                                    let t = e.replace(/\xb0/g, "").trim();
                                    if ("" === t) return void c("");
                                    let l = parseInt(t, 10);
                                    if (isNaN(l)) return;
                                    let s = Math.max(0, Math.min(360, l));
                                    (c(`${s}\xb0`), (0, B.l6)(), n(s));
                                })(e.target.value),
                            placeholder: "0\xb0",
                            className: e_.A9,
                        }),
                    ],
                }),
                (0, s.jsxs)("div", {
                    className: e_.Zp,
                    children: [
                        (0, s.jsxs)("div", {
                            className: e_.p1,
                            children: [
                                (0, s.jsx)("div", { className: e_.uu }),
                                (0, s.jsx)("div", { className: e_.uu }),
                                (0, s.jsx)("div", { className: e_.VD }),
                                (0, s.jsx)("div", { className: e_.uu }),
                                (0, s.jsx)("div", { className: e_.uu }),
                            ],
                        }),
                        (0, s.jsx)(
                            m.G,
                            {
                                initialValue: t,
                                defaultValue: 0,
                                minValue: 0,
                                maxValue: 360,
                                fillStyles: { display: "none" },
                                onValueChange: (e) => {
                                    (0, B.PT)();
                                    let t = (function (e) {
                                        for (let t of [90, 180, 270]) if (10 >= Math.abs(e - t)) return t;
                                        return e;
                                    })(e);
                                    (t !== e || i(e), n(t));
                                },
                                onValueRender: () => null,
                                keyboardStep: 1,
                            },
                            l,
                        ),
                    ],
                }),
            ],
        })
    );
}
function eH(e) {
    let { chassisMixAmount: t, setChassisMixAmount: n } = e,
        { key: l, handleInternalChange: i } = ek(t),
        r = a.useId(),
        [o, c] = a.useState(`${Math.round(t)}%`);
    return (
        a.useEffect(() => {
            c(`${Math.round(t)}%`);
        }, [t]),
        (0, s.jsxs)("div", {
            className: e_.xJ,
            children: [
                (0, s.jsxs)("div", {
                    className: e_.Vt,
                    children: [
                        (0, s.jsx)(h.E, {
                            id: r,
                            variant: "body-md/medium",
                            children: eu.intl.string(ec.default.xlXkaL),
                        }),
                        (0, s.jsx)("input", {
                            type: "text",
                            "aria-labelledby": r,
                            value: o,
                            onChange: (e) =>
                                (function (e) {
                                    let t = e.replace(/%/g, "").trim();
                                    if ("" === t) return void c("");
                                    let l = parseInt(t, 10);
                                    if (isNaN(l)) return;
                                    let s = Math.max(0, Math.min(100, l));
                                    (c(`${s}%`), (0, B.Cq)(), n(s));
                                })(e.target.value),
                            placeholder: "74%",
                            className: e_.A9,
                        }),
                    ],
                }),
                (0, s.jsx)(
                    g.A,
                    {
                        "aria-labelledby": r,
                        defaultValue: t,
                        minValue: 0,
                        maxValue: 100,
                        onChangeEnd: (e) => {
                            ((0, B.QJ)(), i(e), n(e));
                        },
                        formatValue: (e) => `${Math.round(e)}%`,
                        hideTooltip: !0,
                    },
                    l,
                ),
            ],
        })
    );
}
function eG(e) {
    let { isMobile: t } = e,
        n = a.useRef(null),
        l = a.useCallback(() => {
            (0, B.y4)();
            let e = (0, D.mf)();
            J.k
                .getState()
                .setAll({
                    colors: e.colors,
                    gradientAngle: e.angle ?? J.k.getState().gradientAngle,
                    chassisMixAmount: e.intensity,
                });
        }, []);
    function i() {
        return (0, s.jsx)(d.$, {
            buttonRef: n,
            variant: "secondary",
            onClick: l,
            icon: t
                ? { type: "icon", asset: x.DiceIcon }
                : {
                      type: "rive",
                      asset: f.m,
                      riveProps: { dataBinding: { fill: j.A.colors.ICON_STRONG }, eventTargetRef: n },
                  },
            text: eu.intl.string(ec.default.c9MBEH),
            fullWidth: !0,
        });
    }
    return t
        ? i()
        : (0, s.jsx)(N.u, {
              title: eu.intl.string(ec.default.NJ9m8Y),
              body: eu.intl.string(ec.default["6pabtR"]),
              position: "left",
              targetElementRef: n,
              children: i(),
          });
}
function eP(e) {
    let { onApply: t, disabled: n } = e;
    return (0, s.jsx)(E.m, {
        text: eu.intl.string(ec.default.SFyHIP),
        shouldShow: n,
        children: (0, s.jsx)(d.$, {
            variant: "primary",
            onClick: t,
            disabled: n,
            text: eu.intl.string(eu.t["1Qm822"]),
        }),
    });
}
function eJ(e) {
    let { onSaveTheme: t, canApply: n, metadata: l } = e,
        a = (0, y.L)(ey.PremiumTypes.TIER_2),
        i = l?.from === A.xv.SHARE_MESSAGE;
    function o() {
        ((0, L.S8)(),
            (0, B.uk)(),
            l?.from === A.xv.SETTING
                ? ((0, G.openUserSettings)(R.WebUserSettings.APPEARANCE_THEME_CATEGORY), (0, A.Jp)())
                : l?.from === A.xv.CLIENT_THEMES_EDITOR
                  ? (0, A.nf)(A.HP.CLIENT_THEMES)
                  : (0, A.Jp)());
    }
    (0, B.wb)(a, b.A.CUSTOM_THEMES_EDITOR);
    let c = r()(e_.xQ, { [e_.NI]: !a }),
        u = (0, s.jsx)(M.A, {
            subscriptionTier: ey.pe.TIER_2,
            defaultTextOverride: eu.intl.string(eu.t.pj0XBN),
            premiumModalAnalyticsLocation: {
                page: eM.liQ.PREMIUM_UPSELL_CUSTOM_THEMES,
                section: eM.JJy.CUSTOM_THEMES_FOOTER,
            },
            fullWidth: !0,
        });
    return (0, s.jsx)("div", {
        className: c,
        children: a
            ? (0, s.jsxs)(s.Fragment, {
                  children: [
                      (0, s.jsx)(eE, {}),
                      (0, s.jsx)(d.$, { variant: "secondary", onClick: o, text: eu.intl.string(eu.t["13/7kX"]) }),
                      (0, s.jsx)(eP, {
                          disabled: !n,
                          onApply: () => {
                              (i && P.default.track(eM.HAw.CUSTOM_THEME_SHARE_APPLIED, {}), t());
                          },
                      }),
                  ],
              })
            : (0, s.jsxs)(s.Fragment, {
                  children: [
                      (0, s.jsxs)("div", {
                          className: e_.rV,
                          children: [
                              (0, s.jsx)(_.l, {
                                  size: "md",
                                  className: e_.Tf,
                                  location: b.A.PREMIUM_WISHLIST_CUSTOM_THEMES_EDITOR,
                              }),
                              u,
                          ],
                      }),
                      (0, s.jsx)(d.$, {
                          variant: "secondary",
                          onClick: o,
                          text: i ? eu.intl.string(eu.t["13/7kX"]) : eu.intl.string(eu.t.Olc2K3),
                          fullWidth: !0,
                      }),
                  ],
              }),
    });
}
function eL(e) {
    let { metadata: t, isMobile: n } = e,
        l = (function () {
            let [e] = a.useState(() => O.A.theme);
            return a.useCallback(
                (t) => {
                    let {
                        resetColors: n,
                        resetGradientAngle: l,
                        resetChassisMixAmount: s,
                        resetBaseTheme: a,
                    } = Q(t, e);
                    (J.k.getState().setAll({ colors: n, gradientAngle: l, chassisMixAmount: s }),
                        "reset_button" === t ? z(X(a ?? O.A.theme)) : (0, I.XG)());
                    let i = $.eh.getSetting().backgroundGradientPresetId;
                    null != i && (0, L.bc)(i);
                },
                [e],
            );
        })(),
        i = (function () {
            let { colors: e, chassisMixAmount: t, gradientAngle: n } = (0, J.k)(),
                l = (0, o.bG)([O.A], () => O.A.theme),
                [s] = a.useState(() => O.A.theme),
                {
                    resetColors: i,
                    resetGradientAngle: r,
                    resetChassisMixAmount: c,
                    resetBaseTheme: u,
                } = Q("reset_button", s);
            return JSON.stringify(e) === JSON.stringify(i) && t === c && n === r && l === u;
        })(),
        r = a.useRef(!1),
        {
            colors: u,
            chassisMixAmount: m,
            gradientAngle: g,
            setColors: x,
            setChassisMixAmount: f,
            setGradientAngle: j,
        } = (0, J.k)(),
        [N, E] = a.useState(u[0] ?? J.O),
        M = (0, o.bG)([O.A], () => O.A.theme),
        y = (0, C.HX)(c.M.CUSTOM_THEME_ENTRYPOINT_GRADIENT),
        { analyticsLocations: _ } = (0, T.Ay)(b.A.CUSTOM_THEMES_EDITOR),
        k = (0, o.bG)([V.A], () => V.A.getSavedCustomTheme()),
        R = u.length > 0;
    a.useEffect(
        () => () => {
            r.current || l(F.EDITOR_CLOSE);
        },
        [l],
    );
    let G = (0, H.G)(),
        P = X(M);
    return (
        a.useEffect(() => {
            G ? (0, I.XG)() : M !== P && z(P);
        }, [G, M, P]),
        (0, S.Ay)(() => {
            let e = (u?.length ?? 0) > 0,
                t = null != k;
            !e && t
                ? (J.k
                      .getState()
                      .setAll({ colors: k.colors, gradientAngle: k.gradient_angle, chassisMixAmount: k.base_mix }),
                  z(k.base_theme))
                : K(u, N, x);
        }),
        (0, s.jsxs)("div", {
            className: n ? e_.AA : e_.kL,
            "data-app-right-panel": !n,
            children: [
                (0, s.jsx)(p.Ip, {
                    className: e_.Kt,
                    children: (0, s.jsxs)("div", {
                        className: e_.sV,
                        children: [
                            (0, s.jsx)(eO, {}),
                            (0, s.jsxs)("div", {
                                className: e_.uW,
                                children: [
                                    (0, s.jsx)(h.E, {
                                        variant: "body-sm/semibold",
                                        color: "text-subtle",
                                        children: eu.intl.string(ec.default.o2NfLF),
                                    }),
                                    (0, s.jsx)(eC, {}),
                                ],
                            }),
                            (0, s.jsxs)("div", {
                                className: e_.uW,
                                children: [
                                    (0, s.jsx)(h.E, {
                                        variant: "body-sm/semibold",
                                        color: "text-subtle",
                                        children: eu.intl.string(ec.default.uSL2Gy),
                                    }),
                                    (0, s.jsx)(ex, {
                                        onChange: (e) => {
                                            (E(e), 0 === u.length && K(u, e, x));
                                        },
                                        value: N,
                                        colors: u,
                                        setColors: x,
                                    }),
                                ],
                            }),
                            (0, s.jsxs)("div", {
                                className: e_.uW,
                                children: [
                                    (0, s.jsx)(h.E, {
                                        variant: "body-sm/semibold",
                                        color: "text-subtle",
                                        children: eu.intl.string(ec.default.F1t0c8),
                                    }),
                                    u.length > 1 && (0, s.jsx)(eR, { gradientAngle: g, setGradientAngle: j }),
                                    (0, s.jsx)(eH, {
                                        chassisMixAmount: m,
                                        setChassisMixAmount: (e) => {
                                            (f(e), 0 === u.length && K(u, N, x));
                                        },
                                    }),
                                ],
                            }),
                            (0, s.jsxs)("div", {
                                className: e_.WA,
                                children: [
                                    (0, s.jsx)(eG, { isMobile: n }),
                                    (0, s.jsx)(d.$, {
                                        variant: "secondary",
                                        onClick: function () {
                                            (l(F.RESET_BUTTON), (0, B.G_)());
                                        },
                                        disabled: i,
                                        text: eu.intl.string(eu.t.yBZMsQ),
                                        fullWidth: !0,
                                    }),
                                ],
                            }),
                        ],
                    }),
                }),
                (0, s.jsx)(eJ, {
                    onSaveTheme: async function () {
                        ((r.current = !0),
                            await (0, v.u_)({
                                theme: X(M),
                                customUserThemeSettings: {
                                    colors: u,
                                    gradientColorStops: [],
                                    gradientAngle: g,
                                    baseMix: m,
                                },
                            }),
                            (0, B.Yl)(u, m, g, M, _),
                            y || (0, C.Dr)(c.M.CUSTOM_THEME_ENTRYPOINT_GRADIENT),
                            (0, A.Jp)(),
                            (0, I.XG)());
                    },
                    canApply: R,
                    metadata: t,
                }),
            ],
        })
    );
}
