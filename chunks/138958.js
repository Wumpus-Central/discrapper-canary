(i.d(t, { A: () => lh }), i(323874), i(14289), i(35956), i(205816));
var s,
    n,
    a,
    l,
    r,
    c = i(477900),
    o = i(582128),
    d = i(503698),
    u = i.n(d),
    m = i(806163),
    x = i(855986),
    g = i(289873),
    p = i(73825),
    h = i(369143),
    f = i(107834),
    N = i(793574),
    A = i(688810),
    j = i(669815),
    b = i(86379),
    E = i(160946),
    T = i(500597),
    I = i(840251),
    C = i(688151);
let v = new I.E([], C.$G.OPEN_NITRO, { location: "open nitro tab/settings" });
var R = i(611924),
    _ = i(778705),
    y = i(976860),
    P = i(351906),
    S = i(287809),
    D = i(295405),
    M = i(166403),
    O = i(129230),
    k = i(474090),
    L = i(694080),
    U = i(831259),
    w = i(516521),
    G = i(961250),
    B = i(622886),
    H = i(851767),
    F = i(917445),
    V = i(131168),
    W = i(511484),
    z = i(175020),
    K = i(517352),
    X = i(192308),
    Y = i(331322),
    q = i(834730),
    Z = i(403581),
    J = i(43990),
    Q = i(502572),
    $ = i(775602),
    ee = i(366999),
    et = i(531260),
    ei = i(780964),
    es = i(766075),
    en = i(786300),
    ea = i(975571),
    el = i(927578),
    er = i(89366),
    ec = i(881489),
    eo = i(620295),
    ed = i(423814),
    eu = i(77528),
    em = i(641436),
    ex = i(172218);
function eg() {
    let e = !(arguments.length > 0) || void 0 === arguments[0] || arguments[0],
        [t, i] = (0, o.useState)(1),
        s = (0, o.useMemo)(() => ({ threshold: Array.from({ length: 101 }, (e, t) => t / 100) }), []);
    return {
        visibilityPercentageRef: (0, ex.B)(
            (e) => {
                i(e.intersectionRatio);
            },
            s,
            e,
        ),
        visibilityPercentage: t,
    };
}
var ep = i(821609),
    eh = i(805251),
    ef = i(652215);
function eN(e) {
    let { text: t } = e;
    return (0, c.jsx)(ep.N, {
        theme: ef.NJ8.DARK,
        disableAdaptiveTheme: !0,
        children: (e) =>
            (0, c.jsx)(Y.B, {
                direction: "horizontal",
                fullWidth: !1,
                className: e,
                children: (0, c.jsx)(eh.E, { type: { text: t }, variant: "inverted" }),
            }),
    });
}
var eA = i(287763);
let ej = function (e) {
    let { text: t } = e;
    return (0, c.jsx)("div", {
        className: eA.i,
        children: (0, c.jsx)(q.E, { variant: "body-sm/semibold", color: "text-overlay-light", children: t }),
    });
};
var eb = i(371764),
    eE = i(103411),
    eT = i(65470),
    eI = i(792656),
    eC = i(536637),
    ev = i.n(eC),
    eR = i(496431),
    e_ = i(146587),
    ey = i(850292);
let eP = function (e) {
    let { expiresAt: t, className: i, digitTextVariant: s = "body-md/medium" } = e,
        n = (0, eR.A)(ev()(t).toDate(), 1e3);
    if (null == n) return null;
    let { days: a, hours: l, minutes: r, seconds: o } = n,
        d = [
            { unitValue: a, unitType: "days" },
            { unitValue: l, unitType: "hours" },
            { unitValue: r, unitType: "minutes" },
            { unitValue: o, unitType: "seconds" },
        ];
    return (0, c.jsxs)("div", {
        className: u()(ey.Xl, i, { [ey.a3]: "body-lg/semibold" === s }),
        children: [
            (0, c.jsx)(q.E, {
                variant: "body-sm/semibold",
                color: "text-strong",
                children: e_.intl.string(e_.t["/ARFVE"]),
            }),
            (0, c.jsx)("div", {
                className: ey.$R,
                children: d.map((e, t) =>
                    (function (e, t, i) {
                        let s,
                            [n, a] = 1 === (s = e.unitValue.toString()).length ? ["0", s[0]] : [s[0], s[1]];
                        return (0, c.jsxs)(c.Fragment, {
                            children: [
                                (0, c.jsxs)(
                                    "div",
                                    {
                                        className: ey.bh,
                                        children: [
                                            (0, c.jsxs)("div", {
                                                className: ey.kB,
                                                children: [
                                                    (0, c.jsx)("div", {
                                                        className: ey.B2,
                                                        children: (0, c.jsx)(q.E, {
                                                            variant: i,
                                                            color: "text-strong",
                                                            children: n,
                                                        }),
                                                    }),
                                                    (0, c.jsx)("div", {
                                                        className: ey.B2,
                                                        children: (0, c.jsx)(q.E, {
                                                            variant: i,
                                                            color: "text-strong",
                                                            children: a,
                                                        }),
                                                    }),
                                                ],
                                            }),
                                            (0, c.jsx)(q.E, {
                                                variant: "body-xs/semibold",
                                                color: "text-strong",
                                                children: (function (e) {
                                                    switch (e) {
                                                        case "days":
                                                            return e_.intl.string(e_.t.ixASa2);
                                                        case "hours":
                                                            return e_.intl.string(e_.t["8sNvNn"]);
                                                        case "minutes":
                                                            return e_.intl.string(e_.t["Gv6kP/"]);
                                                        case "seconds":
                                                            return e_.intl.string(e_.t.JhaiLW);
                                                        default:
                                                            return "";
                                                    }
                                                })(e.unitType),
                                            }),
                                        ],
                                    },
                                    e.unitType,
                                ),
                                !t &&
                                    (0, c.jsx)(q.E, {
                                        className: ey.cV,
                                        variant: "body-lg/normal",
                                        color: "text-strong",
                                        children: ":",
                                    }),
                            ],
                        });
                    })(e, t === d.length - 1, s),
                ),
            }),
        ],
    });
};
var eS = i(473702),
    eD = i(778712),
    eM = i(97808),
    eO = i(609425),
    ek = i(922301),
    eL = i(16371),
    eU = i(73392),
    ew = i(854627),
    eG = i(427262),
    eB = i(501803),
    eH = i(824994),
    eF = i(750656),
    eV = i(938767);
function eW() {
    let e = (0, x.bG)([S.default], () => S.default.getCurrentUser()),
        t = (0, eO.A)(),
        {
            previewStyles: i,
            previewChangeCount: s,
            previewEnabled: n,
            handlers: a,
        } = (function () {
            let e = (0, eH.W)({ location: "useHoldToPreviewDisplayNameStyles" }),
                [t, i] = o.useState(!1),
                [s, n] = o.useState(null),
                a = o.useRef(null),
                l = o.useCallback(() => {
                    let e = a.current;
                    ((a.current = null),
                        null != e &&
                            e.element.hasPointerCapture(e.pointerId) &&
                            e.element.releasePointerCapture(e.pointerId),
                        i(!1),
                        n(null));
                }, []);
            o.useEffect(() => l, [l]);
            let r = e && t;
            (o.useEffect(() => {
                let e;
                if (!r) return;
                let t = () => n((e) => ({ styles: (0, eB.gN)(eF.rA, eF.re), changeCount: (e?.changeCount ?? 0) + 1 })),
                    i = window.setTimeout(() => {
                        (t(), (e = window.setInterval(t, 500)));
                    }, 150);
                return () => {
                    (window.clearTimeout(i), window.clearInterval(e));
                };
            }, [r]),
                o.useEffect(() => {
                    if (!t) return;
                    let e = () => {
                        document.hidden && l();
                    };
                    return (
                        window.addEventListener("blur", l),
                        document.addEventListener("visibilitychange", e),
                        () => {
                            (window.removeEventListener("blur", l),
                                document.removeEventListener("visibilitychange", e));
                        }
                    );
                }, [t, l]));
            let c = o.useMemo(() => {
                    let e = (e) => {
                        e.pointerId === a.current?.pointerId && l();
                    };
                    return {
                        onPointerDown: (e) => {
                            0 === e.button &&
                                e.isPrimary &&
                                null == a.current &&
                                (e.currentTarget.setPointerCapture(e.pointerId),
                                (a.current = { element: e.currentTarget, pointerId: e.pointerId }),
                                i(!0));
                        },
                        onPointerUp: e,
                        onPointerCancel: e,
                        onLostPointerCapture: e,
                        onContextMenu: l,
                    };
                }, [l]),
                d = r ? s : null;
            return {
                previewStyles: d?.styles ?? null,
                previewChangeCount: d?.changeCount ?? 0,
                previewEnabled: e,
                handlers: c,
            };
        })(),
        l = i ?? t,
        r = "" === (0, eU.a)({ displayNameStyles: l }),
        { avatarSrc: d, avatarDecorationSrc: m, eventHandlers: g } = (0, ew.A)({ userId: e?.id, size: eD._3.SIZE_56 });
    if (null == e) return null;
    let p = (0, eG.mG)(e),
        h = (0, c.jsx)(eL.A, { userName: p, displayNameStyles: l, effectDisplayType: ek.G.ANIMATED, loop: !0 });
    return (0, c.jsxs)("div", {
        className: eV.kL,
        children: [
            (0, c.jsx)("div", {
                className: eV.my,
                children: (0, c.jsx)(eM.eu, {
                    src: d,
                    avatarDecoration: m,
                    size: eD._3.SIZE_56,
                    "aria-label": p,
                    ...g,
                }),
            }),
            (0, c.jsx)("div", {
                className: u()(eV.QC, { [eV.e8]: null != l, [eV.ZV]: r, [eV.f6]: n, [eV.V_]: null != i }),
                ...a,
                children:
                    null != i
                        ? (0, c.jsx)("div", { className: u()(eV.$p, s % 2 == 0 ? eV.Py : eV.A$), children: h }, s)
                        : h,
            }),
        ],
    });
}
var ez = i(707554),
    eK = i(534514);
let eX = function (e) {
    let { className: t, color: i = "text-strong", variant: s = "nitro-lg", children: n } = e;
    return (0, c.jsx)(ez.F, {
        forceLevel: 1,
        children: (0, c.jsx)(eK.D, { className: t, variant: s, color: i, children: n }),
    });
};
var eY = i(969935),
    eq = i(132506),
    eZ = i(610709),
    eJ = i(478016),
    eQ = i(318254),
    e$ = i(646514),
    e0 = i(626031),
    e1 = i(197630);
i(232198);
var e2 = i(957457);
function e3(e) {
    let { nRewardsGranted: t, referralRewardType: i, className: s } = e;
    return t < 1
        ? null
        : i === e1.xb.ORBS
          ? (0, c.jsx)(e6, { nRewardsGranted: t, className: s })
          : i === e1.xb.DISCOUNT
            ? (0, c.jsx)(e5, { nRewardsGranted: t, className: s })
            : null;
}
function e6(e) {
    let { nRewardsGranted: t, className: i } = e,
        s = 5e3 * t,
        [n, a] = o.useState(0);
    return (
        o.useEffect(() => {
            a(s);
        }, [s]),
        (0, c.jsxs)(Y.B, {
            direction: "horizontal",
            align: "center",
            gap: 0,
            fullWidth: !1,
            className: i,
            children: [
                (0, c.jsxs)("div", {
                    className: e2.u,
                    "aria-label": String(s),
                    children: [
                        (0, c.jsx)(eQ.OrbsIcon, { size: "xs", color: e$.A.colors.INTERACTIVE_TEXT_ACTIVE }),
                        (0, c.jsx)(e0.t, {
                            value: n,
                            onValueChange: ef.tEg,
                            onValueReached: ef.tEg,
                            targetTotalCounterTime: 800,
                            isRenderedWithoutLottieAnimation: !0,
                            textVariant: "body-sm/semibold",
                            textColor: "text-strong",
                            horizontalAlignment: "left",
                        }),
                    ],
                }),
                (0, c.jsx)(q.E, {
                    variant: "body-sm/medium",
                    color: "text-strong",
                    children: e_.intl.string(e_.t.UhguER),
                }),
            ],
        })
    );
}
function e5(e) {
    let { nRewardsGranted: t, className: i } = e;
    return (0, c.jsxs)(Y.B, {
        direction: "horizontal",
        align: "center",
        gap: 4,
        fullWidth: !1,
        className: i,
        "aria-label": e_.intl.formatToPlainString(e_.t["P//01n"], { discountPercent: 30, duration: t }),
        children: [
            (0, c.jsx)(eJ.CheckmarkSmallIcon, { size: "md", color: e$.A.colors.ICON_FEEDBACK_POSITIVE }),
            (0, c.jsx)(q.E, {
                variant: "body-sm/medium",
                color: "text-strong",
                children: e_.intl.format(e_.t["P//01n"], { discountPercent: 30, duration: t }),
            }),
        ],
    });
}
var e8 = i(303682),
    e7 = i(758836),
    e9 = i(558992);
function e4(e) {
    let { className: t } = e,
        {
            referralSentUsers: i,
            nReferralsSent: s,
            hasEligibleFriends: n,
            allSent: a,
            headingText: l,
            bodyText: r,
            referralStatus: o,
            isEligibleForIncentive: d,
            referralIncentiveRewardType: m,
            useAltReferralCardArt: x,
            shouldShowSpendOrbsCta: g,
        } = (0, eq.k)({ location: "PremiumNitroHomeReferralBannerTreatment" });
    return (0, c.jsxs)("div", {
        className: u()(e9.kL, t),
        children: [
            (0, c.jsx)("div", {
                className: e9.G3,
                children: (0, c.jsx)(eZ.fx, {
                    nReferralsSent: s,
                    imageSize: 55,
                    backgroundClassName: e9.HP,
                    ringClassName: e9.pZ,
                    referralRewardType: m,
                    useAltReferralCardArt: d && x,
                }),
            }),
            (0, c.jsxs)("div", {
                className: u()(e9.IH, d && e9.zD),
                children: [
                    d &&
                        (0, c.jsx)("div", {
                            className: e9.aZ,
                            children: (0, c.jsx)(eh.E, { type: "beta", variant: "expressive" }),
                        }),
                    (0, c.jsxs)("div", {
                        className: e9.n4,
                        children: [
                            (0, c.jsx)(q.E, { variant: "body-md/semibold", color: "text-strong", children: l }),
                            (0, c.jsx)(q.E, {
                                variant: d ? "body-sm/medium" : "body-md/medium",
                                color: "text-subtle",
                                children: r,
                            }),
                        ],
                    }),
                    d
                        ? (0, c.jsxs)("div", {
                              className: e9.Wp,
                              children: [
                                  (0, c.jsx)(eZ.ZP, { referralSentUsers: i }),
                                  (0, c.jsx)(e3, { nRewardsGranted: o.numRewardGranted, referralRewardType: m }),
                              ],
                          })
                        : (0, c.jsx)(eZ.ZP, { referralSentUsers: i, className: e9.t7 }),
                ],
            }),
            (0, c.jsx)(J.$, {
                variant: "primary",
                disabled: !g && (!1 === n || !0 === a),
                text: g ? e_.intl.string(e_.t.iw5Ccc) : e_.intl.string(e_.t.Lm2nFc),
                onClick: () =>
                    g
                        ? (0, eY.Cz)({
                              tab: e7.G2.ORBS,
                              analyticsLocations: [],
                              analyticsSource: N.A.PREMIUM_MARKETING_REFERALL_PROGRAM_PROGRESS_BAR,
                          })
                        : (0, eZ.jM)({
                              startingScreen: e8.SelectFriendsModalScreens.SELECT_FRIENDS,
                              analyticsLocations: [],
                          }),
            }),
        ],
    });
}
var te = i(164636),
    tt = i(676279),
    ti = i(156150),
    ts = i(717421),
    tn = i(396583),
    ta = (((s = {}).SINE = "sine"), (s.COSINE = "cosine"), s),
    tl = (((n = {}).UP = "up"), (n.DOWN = "down"), n);
let tr = (e) => {
    let {
            blurAnimationData: t,
            scaleAnimationData: i,
            yAxisAnimationData: s,
            parallaxAnimationData: n,
            animateXAxisWiggle: a = !1,
            isMotionReduced: l = !1,
            animationSpeedScale: r = 1,
            children: d,
        } = e,
        u = (0, ts.z)(
            null != s ? { from: { y: 0 }, to: { y: 1 }, config: { duration: s.duration * r }, loop: !0 } : { y: 0 },
        ),
        m = s?.path === "sine" ? Math.sin : Math.cos,
        [x, g] = (0, o.useState)(1),
        p = (0, ts.z)(
            null != i
                ? {
                      from: { scale: x > 0 ? i.startScale : i.endScale },
                      to: { scale: x > 0 ? i.endScale : i.startScale },
                      config: { duration: i.duration * r },
                      onRest: () => g((e) => -1 * e),
                  }
                : { scale: 1 },
        ),
        [h, f] = (0, o.useState)(1),
        N = (0, ts.z)(
            null != t
                ? {
                      from: { blur: h > 0 ? t.startBlurRadius : t.endBlurRadius },
                      to: { blur: h > 0 ? t.endBlurRadius : t.startBlurRadius },
                      config: { duration: t.duration * r },
                      onRest: () => f((e) => -1 * e),
                  }
                : { blur: 0 },
        ),
        A = (0, o.useMemo)(() => Math.round((750 + (200 * Math.random() - 100)) * r), [r]),
        [j, b] = (0, o.useState)(0),
        [E, T] = (0, o.useState)(1),
        I = (0, ts.z)({ xOffset: j, config: { tension: 10, friction: 10, duration: A } });
    return ((0, tn.A)(() => {
        (b(E * (0.5 * Math.random() * 5 + 2.5)), T((e) => -1 * e));
    }, A),
    l)
        ? d
        : (0, c.jsx)(ti.animated.div, {
              style: {
                  transform: u.y?.to((e) => {
                      if (null == s) return "translateY(0px)";
                      let t = m(e * Math.PI * 2) * s.range,
                          i = 0;
                      if (null != n) {
                          let e = n.range * (1 - n.containerVisibilityPercentage);
                          i = "up" === n.pathDirection ? -e : e;
                      }
                      return `translateY(${t + i}px)`;
                  }),
                  translateX: a ? I.xOffset.to((e) => `${e}px`) : 0,
                  scale: p.scale,
                  filter: N.blur?.to((e) => `blur(${e}px)`),
                  opacity: null != n && n.changeOpacity ? n.containerVisibilityPercentage : 1,
              },
              children: d,
          });
};
var tc = i(382168);
let to = function (e) {
    let {
        isMotionReduced: t,
        containerVisibilityPercentage: i,
        boltContainerClassName: s,
        carContainerClassName: n,
        hammerContainerClassName: a,
        keyContainerClassName: l,
        starContainerClassName: r,
        boltAssetClassName: o,
        carAssetClassName: d,
        hammerAssetClassName: m,
        keyAssetClassName: x,
        starAssetClassName: g,
        animationSpeedScale: p = 1,
        blurScale: h = 1,
        animateStar: f = !0,
    } = e;
    return (0, c.jsxs)(c.Fragment, {
        children: [
            null != s &&
                (0, c.jsx)("div", {
                    className: u()(tc.nJ, s),
                    children: (0, c.jsx)(tr, {
                        blurAnimationData: { startBlurRadius: 10 * h, endBlurRadius: 0, duration: 3e3 },
                        scaleAnimationData: { startScale: 0.85, endScale: 1, duration: 3e3 },
                        yAxisAnimationData: { range: 15, duration: 6e3, path: ta.COSINE },
                        parallaxAnimationData:
                            null != i
                                ? {
                                      pathDirection: tl.UP,
                                      range: 125,
                                      containerVisibilityPercentage: i,
                                      changeOpacity: !0,
                                  }
                                : void 0,
                        animateXAxisWiggle: !0,
                        isMotionReduced: t,
                        animationSpeedScale: p,
                        children: (0, c.jsx)("img", {
                            src: "https://cdn.discordapp.com/assets/content/ae5638c61a572593c6b03b92e80d3846e0cfe7a9e893f3faf05aecd670a4017d.png",
                            className: o,
                            alt: "",
                        }),
                    }),
                }),
            null != n &&
                (0, c.jsx)("div", {
                    className: u()(tc.IN, n),
                    children: (0, c.jsx)(tr, {
                        yAxisAnimationData: { range: 15, duration: 6e3, path: ta.COSINE },
                        parallaxAnimationData:
                            null != i
                                ? {
                                      pathDirection: tl.DOWN,
                                      range: 50,
                                      containerVisibilityPercentage: i,
                                      changeOpacity: !0,
                                  }
                                : void 0,
                        animateXAxisWiggle: !0,
                        isMotionReduced: t,
                        animationSpeedScale: p,
                        children: (0, c.jsx)("img", {
                            src: "https://cdn.discordapp.com/assets/content/6cb761e3e97838c7927f738882b67bd825d5eeed89633e0af126bda5f9d4e71d.png",
                            className: d,
                            alt: "",
                        }),
                    }),
                }),
            null != a &&
                (0, c.jsx)("div", {
                    className: u()(tc.Gj, a),
                    children: (0, c.jsx)(tr, {
                        yAxisAnimationData: { range: 15, duration: 6e3, path: ta.SINE },
                        parallaxAnimationData:
                            null != i
                                ? {
                                      pathDirection: tl.DOWN,
                                      range: 120,
                                      containerVisibilityPercentage: i,
                                      changeOpacity: !0,
                                  }
                                : void 0,
                        animateXAxisWiggle: !0,
                        isMotionReduced: t,
                        animationSpeedScale: p,
                        children: (0, c.jsx)("img", {
                            src: "https://cdn.discordapp.com/assets/content/b39a5f2755e6da320fce10c8a4a10bdebef9926b671256b1681976198c5656d4.png",
                            className: m,
                            alt: "",
                        }),
                    }),
                }),
            null != l &&
                (0, c.jsx)("div", {
                    className: u()(tc.FV, l),
                    children: (0, c.jsx)(tr, {
                        blurAnimationData: { startBlurRadius: 5 * h, endBlurRadius: 0, duration: 4e3 },
                        scaleAnimationData: { startScale: 0.85, endScale: 1, duration: 4e3 },
                        yAxisAnimationData: { range: 15, duration: 6e3, path: ta.SINE },
                        parallaxAnimationData:
                            null != i
                                ? {
                                      pathDirection: tl.UP,
                                      range: 200,
                                      containerVisibilityPercentage: i,
                                      changeOpacity: !0,
                                  }
                                : void 0,
                        animateXAxisWiggle: !0,
                        isMotionReduced: t,
                        animationSpeedScale: p,
                        children: (0, c.jsx)("img", {
                            src: "https://cdn.discordapp.com/assets/content/7c23a220a6f31150648930e2ebb435aa7cc89ad57895275bed6f1900869f4de0.png",
                            className: x,
                            alt: "",
                        }),
                    }),
                }),
            null != r &&
                (0, c.jsx)("div", {
                    className: u()(tc.E1, r),
                    children: (0, c.jsx)(tr, {
                        blurAnimationData: { startBlurRadius: 0, endBlurRadius: 2 * h, duration: 3e3 },
                        scaleAnimationData: { startScale: 1, endScale: 0.85, duration: 3e3 },
                        yAxisAnimationData: { range: 20, duration: 4e3, path: ta.COSINE },
                        parallaxAnimationData:
                            null != i
                                ? {
                                      pathDirection: tl.UP,
                                      range: 50,
                                      containerVisibilityPercentage: i,
                                      changeOpacity: !0,
                                  }
                                : void 0,
                        animateXAxisWiggle: !0,
                        isMotionReduced: t || !f,
                        animationSpeedScale: p,
                        children: (0, c.jsx)("img", {
                            src: "https://cdn.discordapp.com/assets/content/0b1a59149e615fc048010a3c7f109f8695c8b2004712e99417fcb0dec43fcb44.png",
                            className: g,
                            alt: "",
                        }),
                    }),
                }),
        ],
    });
};
var td = i(607470),
    tu = i(785296);
let tm =
        "https://cdn.discordapp.com/assets/content/a3e8e17987398023e2afd61ec5078a9bce18b2832f2f1775a1ba3c033ce13270.webm",
    tx = function (e) {
        let {
                supportHEVCAlpha: t,
                isMotionReduced: i,
                containerVisibilityPercentage: s,
                containerClassName: n,
                assetClassName: a,
                animationSpeedScale: l = 1,
                variant: r = "default",
            } = e,
            o = "settings" === r;
        return i || o
            ? (0, c.jsx)("div", {
                  className: n,
                  children: (0, c.jsx)("img", {
                      src: o
                          ? tu.A
                          : "https://cdn.discordapp.com/assets/content/46e72137fc3631c8024b00c33dbab5cf45740d4ab35f77bd96517830e727d0c5.png",
                      alt: "",
                      className: a,
                  }),
              })
            : (0, c.jsx)("div", {
                  className: n,
                  children: (0, c.jsx)(tr, {
                      scaleAnimationData: { startScale: 0.9, endScale: 1, duration: 3e3 },
                      yAxisAnimationData: { range: 20, duration: 4e3, path: ta.SINE },
                      parallaxAnimationData: {
                          pathDirection: tl.UP,
                          range: 200,
                          containerVisibilityPercentage: s,
                          changeOpacity: !1,
                      },
                      animateXAxisWiggle: !0,
                      animationSpeedScale: l,
                      children: t
                          ? (0, c.jsx)("img", {
                                src: "https://cdn.discordapp.com/assets/content/082012af2fe8bfa66ce6630e1549a146738936af43a8e60c780f9976fa333d93.png",
                                alt: "",
                                className: a,
                            })
                          : (0, c.jsx)(
                                td.A,
                                {
                                    muted: !0,
                                    autoPlay: !0,
                                    playsInline: !0,
                                    loop: !0,
                                    className: a,
                                    children: (0, c.jsx)("source", { src: tm }),
                                },
                                tm,
                            ),
                  }),
              });
    },
    tg = function (e) {
        let {
                containerVisibilityPercentage: t,
                flyingWumpusContainerClassName: i,
                flyingWumpusAssetClassName: s,
                boltContainerClassName: n,
                carContainerClassName: a,
                hammerContainerClassName: l,
                keyContainerClassName: r,
                starContainerClassName: o,
                boltAssetClassName: d,
                carAssetClassName: u,
                hammerAssetClassName: m,
                keyAssetClassName: x,
                starAssetClassName: g,
                animationSpeedScale: p = 1,
            } = e,
            h = (0, te.bG)([$.Ay], () => $.Ay.useReducedMotion),
            f = (0, tt.TM)();
        return (0, c.jsxs)(c.Fragment, {
            children: [
                (0, c.jsx)(tx, {
                    supportHEVCAlpha: f,
                    isMotionReduced: h,
                    containerVisibilityPercentage: t,
                    containerClassName: i,
                    assetClassName: s,
                    animationSpeedScale: p,
                }),
                (0, c.jsx)(to, {
                    isMotionReduced: h,
                    containerVisibilityPercentage: t,
                    boltContainerClassName: n,
                    carContainerClassName: a,
                    hammerContainerClassName: l,
                    keyContainerClassName: r,
                    starContainerClassName: o,
                    boltAssetClassName: d,
                    carAssetClassName: u,
                    hammerAssetClassName: m,
                    keyAssetClassName: x,
                    starAssetClassName: g,
                    animationSpeedScale: p,
                }),
            ],
        });
    };
var tp = i(942663);
let th = function (e) {
    let { containerVisibilityPercentage: t, compact: i } = e;
    return (0, c.jsx)(tg, {
        containerVisibilityPercentage: t,
        flyingWumpusContainerClassName: u()(tp.wG, i && tp.Vx),
        flyingWumpusAssetClassName: u()(tp.lu, i && tp.ov),
        boltContainerClassName: u()(tp.nJ, i && tp.Wc),
        hammerContainerClassName: u()(tp.Gj, i && tp.XA),
        keyContainerClassName: u()(tp.FV, i && tp.oZ),
        starContainerClassName: u()(tp.E1, i && tp.LN),
        boltAssetClassName: u()(tp.j7, i && tp.QN),
        hammerAssetClassName: u()(tp.Wv, i && tp.B9),
        keyAssetClassName: u()(tp.rs, i && tp.I1),
        starAssetClassName: u()(tp.OY, i && tp.b$),
        animationSpeedScale: 1 / 0.7,
    });
};
var tf = (((a = {}).MORNING = "morning"), (a.AFTERNOON = "afternoon"), (a.EVENING = "evening"), a),
    tN = i(454273);
let tA = function (e) {
    let t,
        i,
        {
            className: s,
            headingTop: n,
            showPill: a,
            buttonVisibilityRef: l,
            shouldShowReferralProgressBar: r,
            marketingBanner: o,
            heroButtons: d,
        } = e,
        { visibilityPercentageRef: m, visibilityPercentage: g } = eg(!(0, x.bG)([$.Ay], () => $.Ay.useReducedMotion)),
        p =
            ((t = { [tf.MORNING]: e_.t["Wvc/I+"], [tf.AFTERNOON]: e_.t["d+0STx"], [tf.EVENING]: e_.t.CqsxKI }),
            e_.intl.string(
                t[
                    (i = new Date().getHours()) >= 5 && i < 12
                        ? tf.MORNING
                        : i >= 12 && i < 17
                          ? tf.AFTERNOON
                          : tf.EVENING
                ],
            )),
        h = o ?? (r ? (0, c.jsx)(e4, {}) : null);
    return (0, c.jsx)("div", {
        className: u()(tN.kL, tN.Eg, s),
        ref: l,
        children: (0, c.jsxs)("div", {
            className: u()(tN.W2, tN.HQ),
            ref: m,
            children: [
                (0, c.jsxs)(Y.B, {
                    align: "start",
                    gap: 32,
                    className: tN.ZU,
                    children: [
                        a && n,
                        (0, c.jsxs)(Y.B, {
                            align: "start",
                            gap: "lg",
                            children: [
                                (0, c.jsxs)(Y.B, {
                                    align: "start",
                                    gap: 12,
                                    children: [
                                        (0, c.jsx)(eX, { color: "text-default", variant: "nitro-md", children: p }),
                                        (0, c.jsx)(eW, {}),
                                    ],
                                }),
                                d,
                            ],
                        }),
                        h,
                    ],
                }),
                (0, c.jsx)("div", {
                    className: tN.y3,
                    children: (0, c.jsx)(th, { containerVisibilityPercentage: g, compact: null == h }),
                }),
            ],
        }),
    });
};
var tj = i(549926);
let tb = function (e) {
    let { containerVisibilityPercentage: t } = e;
    return (0, c.jsx)(tg, {
        containerVisibilityPercentage: t,
        flyingWumpusContainerClassName: tj.wG,
        flyingWumpusAssetClassName: tj.lu,
        boltContainerClassName: tj.nJ,
        hammerContainerClassName: tj.Gj,
        keyContainerClassName: tj.FV,
        starContainerClassName: tj.E1,
        boltAssetClassName: tj.j7,
        hammerAssetClassName: tj.Wv,
        keyAssetClassName: tj.rs,
        starAssetClassName: tj.OY,
        animationSpeedScale: 1 / 0.7,
    });
};
var tE = i(499126);
let tT = function (e) {
    let { containerVisibilityPercentage: t } = e;
    return (0, c.jsx)(tg, {
        containerVisibilityPercentage: t,
        flyingWumpusContainerClassName: tE.wG,
        flyingWumpusAssetClassName: tE.lu,
        boltContainerClassName: tE.nJ,
        hammerContainerClassName: tE.Gj,
        keyContainerClassName: tE.FV,
        starContainerClassName: tE.E1,
        boltAssetClassName: tE.j7,
        hammerAssetClassName: tE.Wv,
        keyAssetClassName: tE.rs,
        starAssetClassName: tE.OY,
        animationSpeedScale: 1 / 0.7,
    });
};
var tI = i(682901);
function tC(e) {
    let { fpEndsAt: t, className: i, buttonVisibilityRef: s } = e,
        n = eo.R.useConfig({ location: "nitro_home_reverse_trial_badge" }),
        a = e_.intl.string(e_.t.yhldRB),
        l = (0, ec.Zb)(t),
        { visibilityPercentageRef: r, visibilityPercentage: o } = eg(!(0, x.bG)([$.Ay], () => $.Ay.useReducedMotion));
    return (0, c.jsx)("div", {
        className: u()(tN.kL, i),
        ref: s,
        children: (0, c.jsxs)("div", {
            className: tN.Gs,
            ref: r,
            children: [
                (0, c.jsxs)(Y.B, {
                    align: "start",
                    gap: 24,
                    className: tN.E2,
                    children: [
                        (0, c.jsxs)(Y.B, {
                            align: "start",
                            gap: 12,
                            children: [
                                n ? (0, c.jsx)(eN, { text: a }) : (0, c.jsx)(ej, { text: a }),
                                (0, c.jsx)(eX, { children: e_.intl.format(e_.t.FwjP6W, { days: l }) }),
                                (0, c.jsx)("div", {
                                    className: tN.X8,
                                    children: (0, c.jsx)(q.E, {
                                        variant: "body-md/medium",
                                        color: "text-default",
                                        children: e_.intl.string(e_.t.Jf8KrT),
                                    }),
                                }),
                            ],
                        }),
                        (0, c.jsxs)(Y.B, {
                            direction: "horizontal",
                            align: "center",
                            gap: 12,
                            className: tN.oF,
                            children: [
                                (0, c.jsx)(eI.A, {
                                    size: "md",
                                    buttonTextOverride: e_.intl.string(e_.t["2+luBl"]),
                                    iconOverride: Z.NitroWheelIcon,
                                    variantOverride: "expressive",
                                }),
                                (0, c.jsx)(J.$, {
                                    variant: "secondary",
                                    size: "md",
                                    text: e_.intl.string(e_.t.Af7ye6),
                                    onClick: () => (0, es.openUserSettings)(ei.X.SUBSCRIPTIONS_PANEL),
                                }),
                            ],
                        }),
                    ],
                }),
                (0, c.jsx)("div", { className: tN.Hk, children: (0, c.jsx)(tT, { containerVisibilityPercentage: o }) }),
            ],
        }),
    });
}
function tv(e) {
    let {
            className: t,
            buttonVisibilityRef: s,
            userDiscountOffer: n,
            discountedPrice: a,
            premiumSubscription: l,
            analyticsLocations: r,
            headingTop: o,
            showPill: d,
            shouldShowReferralProgressBar: m,
            marketingBanner: g,
        } = e,
        { visibilityPercentageRef: p, visibilityPercentage: h } = eg(!(0, x.bG)([$.Ay], () => $.Ay.useReducedMotion)),
        f = g ?? (m ? (0, c.jsx)(e4, {}) : null);
    return (0, c.jsx)("div", {
        className: u()(tN.kL, tN.Eg, t),
        ref: s,
        children: (0, c.jsxs)("div", {
            className: u()(tN.W2, tN.HQ),
            ref: p,
            children: [
                (0, c.jsxs)(Y.B, {
                    align: "start",
                    gap: 32,
                    className: u()(tN.ZU, tN.GW),
                    children: [
                        d && o,
                        null != n.expiresAt &&
                            (0, c.jsx)(eP, {
                                expiresAt: n.expiresAt.toISOString(),
                                digitTextVariant: "body-lg/semibold",
                            }),
                        (0, c.jsxs)(Y.B, {
                            align: "start",
                            gap: 16,
                            children: [
                                (0, c.jsx)(eX, {
                                    children: e_.intl.format(e_.t["3yZP0G"], { percent: n.discount.amount }),
                                }),
                                null != a &&
                                    (0, c.jsx)(q.E, {
                                        variant: "body-md/medium",
                                        color: "text-default",
                                        children: e_.intl.format(e_.t["3Q4wCy"], {
                                            discountedPrice: a,
                                            billingPeriod: (0, el.Ke)(n.discount.intervalType),
                                            numMonths: n.discount.intervalCount,
                                        }),
                                    }),
                            ],
                        }),
                        (0, c.jsxs)(Y.B, {
                            direction: "horizontal",
                            align: "center",
                            gap: 12,
                            wrap: !0,
                            children: [
                                (0, c.jsx)(J.$, {
                                    variant: "expressive",
                                    icon: Z.NitroWheelIcon,
                                    size: "md",
                                    text: e_.intl.string(e_.t.zrCzVB),
                                    onClick: () => {
                                        var e;
                                        return (
                                            (e = eS.g.CONFIRM_DISCOUNT),
                                            void (0, X.mM)(async () => {
                                                let { default: t } = await Promise.all([
                                                    i.e(489361),
                                                    i.e(227853),
                                                    i.e(470126),
                                                    i.e(286615),
                                                    i.e(735042),
                                                    i.e(311541),
                                                    i.e(795854),
                                                    i.e(870088),
                                                    i.e(300641),
                                                    i.e(638282),
                                                    i.e(966366),
                                                    i.e(795345),
                                                    i.e(153302),
                                                    i.e(807003),
                                                    i.e(88683),
                                                    i.e(983513),
                                                    i.e(216806),
                                                    i.e(363094),
                                                    i.e(665509),
                                                    i.e(70379),
                                                    i.e(417333),
                                                    i.e(127962),
                                                    i.e(11301),
                                                    i.e(959880),
                                                    i.e(633983),
                                                    i.e(813451),
                                                    i.e(364827),
                                                    i.e(486137),
                                                    i.e(80421),
                                                    i.e(206027),
                                                    i.e(393471),
                                                    i.e(637492),
                                                    i.e(678157),
                                                    i.e(990067),
                                                    i.e(544571),
                                                    i.e(538513),
                                                    i.e(325047),
                                                    i.e(168482),
                                                    i.e(594161),
                                                    i.e(435432),
                                                    i.e(492618),
                                                    i.e(80347),
                                                    i.e(52513),
                                                ]).then(i.bind(i, 336888));
                                                return (i) =>
                                                    (0, c.jsx)(t, {
                                                        ...i,
                                                        analyticsLocations: r,
                                                        initialStep: e,
                                                        premiumSubscription: l,
                                                    });
                                            })
                                        );
                                    },
                                }),
                                (0, c.jsx)(eT.A, {
                                    variant: "secondary",
                                    size: "md",
                                    buttonTextOverride: e_.intl.string(e_.t["3KomGa"]),
                                }),
                            ],
                        }),
                        f,
                    ],
                }),
                (0, c.jsx)("div", {
                    className: u()(tN.y3, tN.Xx),
                    children: (0, c.jsx)(tb, { containerVisibilityPercentage: h }),
                }),
            ],
        }),
    });
}
function tR(e) {
    let { className: t, isInReverseTrial: i, shouldShowReferralProgressBar: s } = e,
        {
            headingTop: n,
            showPill: a,
            shouldShowChurnVariant: l,
            premiumSubscription: r,
            userDiscountOffer: o,
            discountedPrice: d,
            buttonVisibilityRef: u,
        } = ty(),
        { analyticsLocations: m } = (0, A.Ay)(N.A.PREMIUM_MARKETING_HERO_CTA),
        x = (0, em.uF)(K.oW.MARKETING_PAGE_BANNER),
        g = null != r && r.status === ef.Dmq.CANCELED,
        p = null;
    if (null != x) {
        let { surface: e, id: t, promotionId: i, componentType: s } = x;
        p = (0, c.jsx)(eb.x, {
            componentId: t,
            componentType: s,
            promotionId: i,
            promotionBannerMarketingComponentFields: e,
        });
    }
    let h = (0, eu.V)(),
        f = (0, ed.O)(),
        j = (0, W.U9)(f, tI.pe.TIER_2) ? tI.pe.TIER_2 : void 0,
        b = null != r && r.status !== ef.Dmq.ACCOUNT_HOLD && r.hasAnyPremiumNitro,
        E = (0, et.A)(),
        T = E.isFractionalPremiumActive && !b && null == p && !l;
    if (i) return (0, c.jsx)(tC, { fpEndsAt: E.currentEntitlementEndsAt, className: t, buttonVisibilityRef: u });
    if (!g) {
        let e = T
            ? (0, c.jsxs)("div", {
                  className: tN.UJ,
                  children: [
                      (0, c.jsx)(eI.A, { size: "md", subscriptionTier: h?.subscriptionTrial?.skuId ?? j }),
                      (0, c.jsx)(eT.A, {
                          variant: "secondary",
                          size: "md",
                          buttonTextOverride: e_.intl.string(e_.t["3KomGa"]),
                      }),
                  ],
              })
            : null;
        return (0, c.jsx)(tA, {
            className: t,
            headingTop: n,
            showPill: a,
            buttonVisibilityRef: u,
            shouldShowReferralProgressBar: s,
            marketingBanner: p,
            heroButtons: e,
        });
    }
    return l && null != o && null != r
        ? (0, c.jsx)(tv, {
              className: t,
              buttonVisibilityRef: u,
              userDiscountOffer: o,
              discountedPrice: d,
              premiumSubscription: r,
              analyticsLocations: m,
              headingTop: n,
              showPill: a,
              shouldShowReferralProgressBar: s,
              marketingBanner: p,
          })
        : (0, c.jsx)(tA, {
              className: t,
              headingTop: n,
              showPill: a,
              buttonVisibilityRef: u,
              shouldShowReferralProgressBar: s,
              marketingBanner: p,
          });
}
let [t_, ty] = (0, en.A)(),
    tP = function (e) {
        let { className: t, buttonVisibilityRef: i, userDiscountOffer: s, discountedPrice: n } = e,
            { analyticsLocations: a } = (0, A.Ay)(N.A.PREMIUM_MARKETING_HERO_CTA),
            l = (0, ec.ds)(),
            r = (0, er.QQ)(),
            d = (0, x.bG)([M.A], () => M.A.getPremiumTypeSubscription()),
            u = null != d && d.status === ef.Dmq.CANCELED && null != s,
            m = r && !u,
            g = e_.intl.string(e_.t.qYKftX),
            p = (0, eE.m)(),
            { fractionalState: h, endsAt: f } = (0, et.A)(),
            j = (0, ee.Ay)(f, ee.yE.CREDITS_ENDS_IN),
            b = h !== tI.xc.NONE && !l,
            E = eo.R.useConfig({ location: "nitro_home_credits_badge" }, { autoTrackExposure: b });
        b && (m = !0);
        let T = o.useMemo(() => {
                if (!b) return (0, c.jsx)(ej, { text: g });
                let e = e_.intl.format(e_.t["yR+oDD"], {
                    helpCenterLink: ea.A.getArticleURL(ef.MVz.FRACTIONAL_PREMIUM_ABOUT),
                });
                return (0, c.jsx)(Q.A, {
                    text: e,
                    "aria-label": e.toString(),
                    tooltipClassName: tN.YL,
                    position: "right",
                    children: (e) =>
                        (0, c.jsx)("div", {
                            ...e,
                            className: tN.V_,
                            children: (0, c.jsx)("div", {
                                className: tN.eL,
                                children: E ? (0, c.jsx)(eN, { text: j }) : (0, c.jsx)(ej, { text: j }),
                            }),
                        }),
                });
            }, [b, g, j, E]),
            I = o.useMemo(
                () => ({
                    headingTop: T,
                    showPill: m,
                    shouldShowChurnVariant: u,
                    premiumSubscription: d,
                    userDiscountOffer: s,
                    discountedPrice: n,
                    buttonVisibilityRef: i,
                }),
                [T, m, u, d, s, n, i],
            );
        return (0, c.jsx)(A.f5, {
            value: a,
            children: (0, c.jsx)(t_.Provider, {
                value: I,
                children: (0, c.jsx)(tR, { className: t, isInReverseTrial: l, shouldShowReferralProgressBar: p }),
            }),
        });
    };
var tS = i(28863),
    tD = i(92551),
    tM = i(637706),
    tO = i(788883),
    tk = i(308588),
    tL = i(212245),
    tU = i(706778),
    tw = i(498470),
    tG = i(807098),
    tB = i(821874);
function tH(e) {
    let { component: t } = e,
        { button: i, background: s, foreground: n, thirdPartyLogo: a } = t.surface,
        l = t.surface.description.trim(),
        { analyticsLocations: r } = (0, A.Ay)(N.A.PREMIUM_MARKETING_PERK_CARD),
        d = (0, tL.p)(),
        u = (0, tG.T)(s),
        m = null != u && "" !== u,
        x = (0, tG.T)(n, m),
        g = (0, tG.T)(a, m),
        p = (function (e) {
            if (null == e || e.buttonAction === tk.dz.UNSPECIFIED) return;
            let t = e.copy.trim();
            return "" !== t ? t : void 0;
        })(i),
        h = o.useMemo(
            () =>
                null != i
                    ? (0, tw.h3)({
                          buttonAction: i.buttonAction,
                          deeplinkSection: i.deeplinkSection,
                          applicationId: i.navigableStorefrontApplicationId?.value,
                          shopCollectionId: i.shopCollectionId?.value,
                          giftModalDestination: i.giftModalDestination,
                          analyticsLocations: r,
                          analyticsLocation: d.location,
                      })
                    : void 0,
            [d.location, r, i],
        );
    return (0, c.jsxs)(c.Fragment, {
        children: [
            (0, c.jsx)(tO.A, { componentType: t.componentType, componentId: t.id, promotionId: t.promotionId }),
            (0, c.jsx)(tU.S, {
                id: `nitro-perk-card-${t.id}`,
                title: t.surface.header.trim(),
                description: "" !== l ? l : void 0,
                caption: null != g && "" !== g ? (0, c.jsx)("img", { src: g, alt: "" }) : void 0,
                primaryAsset: x ?? void 0,
                backgroundAssetUrl: m ? u : void 0,
                ctaText: p,
                onCtaClick: null != p ? h : void 0,
                containerClassName: tB.Nr,
            }),
        ],
    });
}
var tF = i(700556);
function tV(e) {
    let { id: t, sectionClassName: i, heading: s, beforeGrid: n, grid: a, gridClassName: l } = e,
        r = tB.Ui;
    return (0, c.jsxs)("div", {
        id: t,
        className: i,
        children: [
            s,
            n,
            null != a ? (0, c.jsx)("div", { className: u()(r, null != n && tF.Jx, l), children: a }) : null,
        ],
    });
}
var tW = i(435558),
    tz = i(24197),
    tK = i(875112),
    tX = i(597758),
    tY = i(412260),
    tq = i(316511);
function tZ(e) {
    return null != e.effectiveEndDate ? e.effectiveEndDate.getTime() + 1 : null;
}
function tJ(e, t) {
    let i = e.filter((e) => e > t);
    return i.length > 0 ? Math.min(...i) : null;
}
function tQ() {
    var e;
    let t,
        i,
        s,
        n,
        a,
        l,
        r = (0, em.uF)(K.oW.NITRO_HOME_SECTION_HEADER),
        c =
            ((e = K.oW.NITRO_PERK_CARD),
            o.useEffect(() => {
                (0, tX.BE)();
            }, []),
            (t = (0, x.yK)([tY.A, tK.A], () =>
                tY.A.getActiveMarketingComponentsBySurfaceUnprioritized(e).filter((e) =>
                    (0, tq.A)(tY.A.getMarketingPromotionForEligibility(e.promotionId), tK.A),
                ),
            )),
            (i = (0, x.yK)([tY.A], () => t.map((e) => tY.A.getMarketingPromotionForEligibility(e.promotionId)), [t])),
            (s = o.useMemo(
                () => [...i.map((e) => e?.endDate.getTime() ?? null), ...t.map(tZ)].filter((e) => null != e),
                [t, i],
            )),
            (n = o.useCallback(() => tJ(s, Date.now()), [s])),
            (a = o.useCallback(
                (e) => {
                    let t;
                    return (
                        !(function i() {
                            let n = Date.now(),
                                a = tJ(s, n);
                            null == a ||
                                a - n >= em.Th ||
                                (t = setTimeout(() => {
                                    (i(), e());
                                }, a - n));
                        })(),
                        () => clearTimeout(t)
                    );
                },
                [s],
            )),
            (l = o.useSyncExternalStore(a, n, n)),
            o.useMemo(
                () =>
                    t.filter((e, t) => {
                        var s;
                        return ((s = i[t]), !(null != s && (null == l || s.endDate.getTime() < l)));
                    }),
                [t, i, l],
            ));
    return {
        sectionHeader: r,
        perkCards: (0, o.useMemo)(() => {
            let e;
            return (
                (e = c.filter((e) => {
                    let { surface: t } = e;
                    return "" !== t.header.trim() && t.placements.includes(tz.U.NITRO_HOME);
                })),
                (0, tW.sortBy)(e, (e) => {
                    let { surface: t } = e;
                    return 0 === t.position ? 1 / 0 : t.position;
                })
            );
        }, [c]),
    };
}
var t$ = i(477106),
    t0 = i(762493);
function t1(e) {
    let { component: t } = e,
        i = (function (e) {
            if ("nitroHomeSectionHeader" !== e.properties.properties.oneofKind) return null;
            let { nitroHomeSectionHeader: t } = e.properties.properties,
                i = e.getFormatVariableValues(e_.intl.currentLocale),
                s = (0, tD.n)(t.header, i),
                n = (0, tD.n)(t.subheader, i),
                a = s.ok ? s.content.trim() : "",
                l = n.ok ? n.content.trim() : "";
            return "" === a && "" === l ? null : { header: a, subheader: l };
        })(t);
    if (null == i) return null;
    let { header: s, subheader: n } = i,
        a = (0, tM.C)(t.surface.helpArticle, "");
    return (0, c.jsxs)(Y.B, {
        gap: 8,
        className: tB.R_,
        children: [
            (0, c.jsx)(tO.A, { componentType: t.componentType, componentId: t.id, promotionId: t.promotionId }),
            "" !== s && (0, c.jsx)(eK.D, { variant: "nitro-sm", className: tF.U6, children: s }),
            ("" !== n || null != a) &&
                (0, c.jsxs)(q.E, {
                    variant: "body-md/medium",
                    color: "text-subtle",
                    children: [
                        n,
                        null != a &&
                            (0, c.jsxs)(c.Fragment, {
                                children: [
                                    "" !== n && " ",
                                    (0, c.jsx)(tS.Anchor, { href: a.url, children: a.linkText }),
                                ],
                            }),
                    ],
                }),
        ],
    });
}
function t2() {
    let { sectionHeader: e, perkCards: t } = tQ();
    return null == e || 0 === t.length
        ? null
        : (0, c.jsx)(tV, {
              id: `nitro-perk-section-${e.id}`,
              sectionClassName: u()(t$.u, t0.uW, t0.Uv, t0.qr),
              heading: (0, c.jsx)(t1, { component: e }),
              gridClassName: t$.V,
              grid: t.map((e) => (0, c.jsx)(tH, { component: e }, e.id)),
          });
}
var t3 = i(820284),
    t6 = i(742589),
    t5 = i(392943),
    t8 = i(521440),
    t7 = i(603202),
    t9 = i(673992);
let t4 = function () {
    return (0, c.jsx)(t3.A, {
        section: ef.JJy.NAVIGATION,
        children: (0, c.jsx)(t6.A, {
            className: u()(t7.TQ, t9.C$),
            transparent: !0,
            role: "navigation",
            children: (0, c.jsxs)("div", {
                className: t7.Wc,
                children: [
                    (0, c.jsxs)("div", {
                        className: t9.wk,
                        children: [
                            (0, c.jsx)(Z.NitroWheelIcon, { colorClass: t9.tr }),
                            (0, c.jsx)("span", {
                                role: "img",
                                "aria-label": e_.intl.string(e_.t.Ipxkog),
                                className: t9.Ss,
                                children: (0, c.jsx)(t5.A, { color: "currentColor" }),
                            }),
                        ],
                    }),
                    (0, c.jsxs)("div", {
                        className: t7.MQ,
                        children: [
                            (0, c.jsx)(t8.l, { size: "sm", location: N.A.PREMIUM_WISHLIST_NITRO_MEMBER_HUB }),
                            (0, c.jsx)(eT.A, { size: "sm", variant: "overlay-secondary" }),
                        ],
                    }),
                ],
            }),
        }),
    });
};
var ie = i(325499),
    it = i(613412),
    ii = i(885574),
    is = i(993077),
    ia = i(139286),
    il = i(872725),
    ir = i(920050),
    ic = i(51965),
    io = i(375776),
    id = i(727811),
    iu = i(222652),
    im = i(336506),
    ix = i(934353);
function ig(e) {
    let { openRewardModal: t } = e,
        i = (0, iu.z)();
    if (i.kind === iu.N.SUBSCRIBE)
        return (0, c.jsxs)("div", {
            className: ix.R$,
            children: [
                (0, c.jsx)(eI.A, {
                    defaultTextOverride: i.text,
                    variantOverride: "overlay-primary",
                    size: "md",
                    subscriptionTier: tI.pe.TIER_2,
                }),
                (0, c.jsx)(J.$, { variant: "secondary", size: "md", text: e_.intl.string(e_.t.hvVgAZ), onClick: t }),
            ],
        });
    let s =
        i.claimStatus === id.P.CLAIMED
            ? { text: e_.intl.string(im.default.Plwzgf) }
            : { text: e_.intl.string(e_.t.hvVgAZ) };
    return (0, c.jsxs)(c.Fragment, {
        children: [
            (0, c.jsxs)("div", {
                className: ix.R$,
                children: [
                    (0, c.jsx)(ic.A, {
                        variant: "overlay-primary",
                        size: "md",
                        text: i.text,
                        icon: i.icon,
                        iconPosition: i.iconPosition,
                        onClick: i.onClick,
                        disabled: i.disabled,
                        loading: i.loading,
                    }),
                    (0, c.jsx)(J.$, {
                        variant: "secondary",
                        size: "md",
                        ...s,
                        onClick: t,
                        disabled: i.requestInProgress,
                    }),
                ],
            }),
            i.claimStatus === id.P.CLAIM_IN_PROGRESS &&
                (0, c.jsxs)("div", {
                    className: ix.ed,
                    children: [
                        (0, c.jsx)(ii.CircleInformationIcon, { size: "xs", color: "var(--text-subtle)" }),
                        (0, c.jsx)(q.E, {
                            variant: "body-xs/medium",
                            color: "text-subtle",
                            children: e_.intl.string(im.default.Fs74z9),
                        }),
                    ],
                }),
        ],
    });
}
function ip(e) {
    let { glowing: t = !1 } = e;
    (0, ia.A)({
        type: it.ImpressionTypes.VIEW,
        name: it.ImpressionNames.PERK_DISCOVERABILITY_CARD,
        properties: { name: ir.XBOX_PREMIUM_PERK_HERO_ID, third_party_partner: "xbox" },
    });
    let { analyticsLocations: s } = (0, A.Ay)(N.A.CROISSANT_PREMIUM_HERO_CARD),
        n = o.useCallback(() => {
            (0, X.mM)(async () => {
                let { default: e } = await Promise.all([i.e(878140), i.e(532203)]).then(i.bind(i, 15654));
                return (t) => (0, c.jsx)(e, { ...t, sourceAnalyticsLocations: s });
            });
        }, [s]);
    return (0, c.jsx)(ep.N, {
        theme: ef.NJ8.DARK,
        children: (e) =>
            (0, c.jsx)(A.f5, {
                value: s,
                children: (0, c.jsx)("div", {
                    className: u()(e, ix.kL),
                    children: (0, c.jsx)(il.A, {
                        cardType: is.s.CUSTOM,
                        cardClassName: ix.Nr,
                        glowing: t,
                        hueRotate: 25,
                        glowAmount: 2,
                        blurAmount: 10,
                        children: (0, c.jsxs)("div", {
                            className: ix.XF,
                            children: [
                                (0, c.jsxs)("div", {
                                    className: ix.j,
                                    children: [
                                        (0, c.jsx)("div", { className: ix._g }),
                                        (0, c.jsx)("div", { className: ix.$h }),
                                        (0, c.jsx)("div", { className: ix.Rv }),
                                        (0, c.jsx)("div", { className: ix.Lw }),
                                        (0, c.jsx)("div", { className: ix.mR }),
                                    ],
                                }),
                                (0, c.jsxs)("div", {
                                    className: ix.Qs,
                                    children: [
                                        (0, c.jsx)("img", {
                                            className: ix.wm,
                                            src: "https://cdn.discordapp.com/assets/content/97981d492e2bd23cc19ff99d252811c75ed96226d81e8209f1038115a861a2a3.png",
                                            alt: "Xbox Game Pass",
                                        }),
                                        (0, c.jsx)(eK.D, {
                                            variant: "display-md",
                                            color: "text-strong",
                                            className: ix.DD,
                                            children: e_.intl.string(im.default.RGT513),
                                        }),
                                        (0, c.jsx)(q.E, {
                                            variant: "body-md/normal",
                                            color: "text-strong",
                                            className: ix.h_,
                                            children: e_.intl.string(im.default["+pTnsf"]),
                                        }),
                                        (0, c.jsx)(ig, { openRewardModal: n }),
                                    ],
                                }),
                            ],
                        }),
                    }),
                }),
            }),
    });
}
var ih = i(7684),
    iN = i(112992);
let iA = () =>
    (0, c.jsxs)("div", {
        className: ih.X,
        children: [
            (0, c.jsx)("div", {
                className: ih.W,
                children: (0, c.jsx)(ii.CircleInformationIcon, { size: "xxs", color: e$.A.colors.ICON_MUTED }),
            }),
            (0, c.jsx)(q.E, {
                variant: "body-xs/medium",
                color: "text-subtle",
                children: e_.intl.string(im.default.Fs74z9),
            }),
        ],
    });
function ij(e) {
    let { className: t, containerClassName: i, glowing: s } = e,
        n = (0, iu.z)(),
        a = { isThirdPartyPerk: !0, subscriptionRequired: !0 },
        l =
            n.kind === iu.N.SUBSCRIBE
                ? a
                : {
                      ...a,
                      ctaText: n.text,
                      ctaIcon: n.icon,
                      ctaIconPosition: n.iconPosition,
                      ctaDisabled: n.disabled,
                      ctaLoading: n.loading,
                      onCtaClick: n.onClick,
                  },
        r = n.kind === iu.N.DEFAULT && n.claimStatus === id.P.CLAIM_IN_PROGRESS;
    return (0, c.jsx)(tU.S, {
        id: ir.XBOX_PREMIUM_PERK_CARD_ID,
        title: e_.intl.string(im.default.UVL9tD),
        description: e_.intl.string(im.default["I+IXr0"]),
        ...l,
        footerContent: r ? (0, c.jsx)(iA, {}) : void 0,
        className: t,
        containerClassName: i,
        glowing: s,
        backgroundAssetUrl:
            "https://cdn.discordapp.com/assets/content/d4df72c6296aa03acfcacf6e63591b9ad917c4a12fa14aa726e6ce65e749a436.png",
        caption: (0, c.jsx)("img", { src: iN.A, alt: "Xbox Game Pass" }),
        blurTint: "#054B16",
        analyticsOptions: { thirdPartyPartner: "xbox" },
    });
}
function ib(e) {
    let { analyticsLocations: t } = (0, A.Ay)(N.A.CROISSANT_PREMIUM_PERK_CARD);
    return (0, c.jsx)(A.f5, { value: t, children: (0, c.jsx)(ij, { ...e }) });
}
var iE = i(744082),
    iT = i(517846),
    iI = i(669700),
    iC = i(398523),
    iv = i(881373),
    iR = i(555393),
    i_ = i(852218),
    iy = i(52530),
    iP = i(116420),
    iS = i(824614),
    iD = i(612413);
i(675772);
var iM = i(464660),
    iO = i(107540),
    ik = i(30838),
    iL = i(952645),
    iU = i(653684),
    iw = i(45116),
    iG = i(679502);
let iB = "xgpp";
function iH(e) {
    let { card: t, backgroundAssetUrl: i, blurTint: s, glowing: n, autoClickCta: a } = e;
    return (0, c.jsx)("div", {
        className: tF.JE,
        children: (0, c.jsx)(tU.S, {
            ...t,
            backgroundAssetUrl: i,
            blurTint: s ?? void 0,
            pillText: void 0,
            featured: !0,
            glowing: n,
            autoClickCta: a,
        }),
    });
}
function iF(e) {
    let { glowingSectionId: t, glowingPerkId: i } = e,
        { sectionHeader: s, perkCards: n } = tQ(),
        a = null == s ? n : [],
        l = (0, ie.b)("premium_subscriber_home_rewards");
    (0, iE.A)(tI.tv);
    let {
            logitechCard: r,
            steelseriesCard: d,
            youtubeCard: m,
            voicemodCard: g,
            codeBlurpleCard: p,
        } = (function () {
            let e,
                t,
                { analyticsLocations: i } = (0, A.Ay)(N.A.PREMIUM_MARKETING_PERK_CARD),
                s = ((e = (0, iy.eh)()), (t = (0, iy.fR)()), null != e ? e : t),
                n = (0, iv.YS)({ location: "useWhatsNewPerkCards" }).functionalityEnabled,
                a = iC.A.useConfig({ location: "PremiumWhatsNewSection" }).enabled,
                l = (0, iD.m)({ location: "useThirdPartyPartnerPerkCards" }),
                { enabled: r } = iP.A.useConfig({ location: "useThirdPartyPartnerPerkCards" }),
                d = (0, x.bG)([tY.A], () => tY.A.getPromotionsByPartner(i_.uV).recurring.length > 0),
                u = null === (0, iR.N)(),
                { currentDate: m, nDaysInMonth: g } = (0, o.useMemo)(() => {
                    let e = new Date();
                    return { currentDate: e, nDaysInMonth: new Date(e.getFullYear(), e.getMonth() + 1, 0).getDate() };
                }, []);
            return (0, o.useMemo)(() => {
                let e = n
                        ? {
                              id: ir.LOGITECH_3PP_CARD_ID,
                              title: e_.intl.string(iO.default.OlObRa),
                              description: e_.intl.format(iO.default.ZGOJ8R, {
                                  discountPercent: 30,
                                  termsUrl: ea.A.getArticleURL(ef.MVz.LOGITECH_PROMOTION),
                              }),
                              subscriptionRequired: !0,
                              isThirdPartyPerk: !0,
                              progress: m.getDate() / g,
                              ctaText: e_.intl.string(e_.t.w7s5Qr),
                              onCtaClick: () =>
                                  (0, iS.P)({
                                      partnerIds: [i_.XY],
                                      title: e_.intl.string(iO.default["2I7nK+"]),
                                      subtitle: e_.intl.format(iO.default.W8jOD0, {
                                          termsUrl: ea.A.getArticleURL(ef.MVz.LOGITECH_PROMOTION),
                                      }),
                                      analyticsLocations: i,
                                  }),
                              blurTint: "#2E213D",
                              backgroundAssetUrl:
                                  "https://cdn.discordapp.com/assets/content/2cc5d80403549735a2556ca7fd31d7b773826f7e46cd2a301aadb2330059d323.svg",
                              caption: (0, c.jsx)("img", {
                                  src: "https://cdn.discordapp.com/assets/content/bc7282fb45c16d6041f35bf9534fd40d9a9ec5383fd2088793ecc4e916c00f7d.svg",
                                  alt: "Logitech",
                              }),
                              analyticsOptions: { thirdPartyPartner: i_.XY },
                              ctaDisabled: u,
                              ctaLoading: u,
                          }
                        : null,
                    t = a
                        ? {
                              id: ir.RECURRING_3P_PROMOTIONS_CARD_ID,
                              title: e_.intl.string(e_.t.m7PucM),
                              description: e_.intl.format(e_.t["1Zw6xL"], {}),
                              subscriptionRequired: !0,
                              isThirdPartyPerk: !0,
                              caption: (0, c.jsx)("img", { src: "/assets/aae9b13becd816cf.svg", alt: "SteelSeries" }),
                              backgroundAssetUrl:
                                  "https://cdn.discordapp.com/assets/content/202c441e48d2930f99f9519c9699fb047af18c4d0ec0cb490480a9a6f9d326ec.webp",
                              progress: m.getDate() / g,
                              ctaText: e_.intl.string(e_.t.w7s5Qr),
                              onCtaClick: () =>
                                  (0, iS.P)({
                                      partnerIds: [i_.KS],
                                      title: e_.intl.string(e_.t["7ioAjs"]),
                                      subtitle: e_.intl.format(e_.t.LOYRxB, {
                                          helpCenterLink: ea.A.getArticleURL(ef.MVz.RECURRING_PROMOTION),
                                      }),
                                      analyticsLocations: i,
                                  }),
                              blurTint: "#2E213D",
                              analyticsOptions: { thirdPartyPartner: i_.KS },
                              ctaDisabled: u,
                              ctaLoading: u,
                          }
                        : null;
                return {
                    logitechCard: e,
                    steelseriesCard: t,
                    youtubeCard: l
                        ? {
                              id: ir.YOUTUBE_3PP_CARD_ID,
                              title: e_.intl.string(iU.default["BdIVB+"]),
                              description: e_.intl.format(iU.default["cCl3+a"], {
                                  discountPercentage: 20,
                                  months: 6,
                                  helpCenterUrl: ea.A.getArticleURL(ef.MVz.YOUTUBE_PROMOTION),
                              }),
                              isThirdPartyPerk: !0,
                              subscriptionRequired: !0,
                              backgroundAssetUrl:
                                  "https://cdn.discordapp.com/assets/content/e07fd53d33f374f567964ff5b7843f09bc6943288891cfed6e573df04ba9741c.webp",
                              blurTint: "#18181C",
                              caption: (0, c.jsx)("img", { src: iG.A, alt: "YouTube Premium" }),
                              ctaText: e_.intl.string(iM.default.fcopjf),
                              onCtaClick: () =>
                                  (0, iS.P)({
                                      partnerIds: [i_.NC],
                                      analyticsLocations: i,
                                      title: e_.intl.string(iU.default.TDZUui),
                                      subtitle: e_.intl.format(iU.default.dueYf1, {
                                          helpCenterUrl: ea.A.getArticleURL(ef.MVz.YOUTUBE_PROMOTION),
                                      }),
                                      onClose: () => {
                                          iI.Ay.fireSurveyAction(iT.w.YOUTUBE_3PP_MODAL_DISMISSED);
                                      },
                                  }),
                              analyticsOptions: { thirdPartyPartner: i_.NC },
                              ctaDisabled: u,
                              ctaLoading: u,
                          }
                        : null,
                    voicemodCard:
                        r && d
                            ? {
                                  id: ir.VOICEMOD_3PP_CARD_ID,
                                  title: e_.intl.string(iL.default.pkGxhZ),
                                  description: e_.intl.string(iL.default.Gspm9q),
                                  pillText: e_.intl.string(e_.t.y2b7CA),
                                  subscriptionRequired: !0,
                                  isThirdPartyPerk: !0,
                                  caption: (0, c.jsx)("img", { src: iw.A, alt: "Voicemod" }),
                                  backgroundAssetUrl:
                                      "https://cdn.discordapp.com/assets/content/23ff9f25ac6efd389d67344c19a24180cdaee8313c2ac6a04c308333fb5a280c.png",
                                  blurTint: "#1C163A",
                                  progress: m.getDate() / g,
                                  ctaText: e_.intl.string(ik.default.vlafDc),
                                  onCtaClick: () =>
                                      (0, iS.P)({
                                          partnerIds: [i_.uV],
                                          title: e_.intl.string(iL.default.AX5oOl),
                                          subtitle: e_.intl.format(ik.default.fqtaGq, {
                                              termsUrl: ea.A.getArticleURL(ef.MVz.VOICEMOD_PROMOTION),
                                          }),
                                          analyticsLocations: i,
                                      }),
                                  analyticsOptions: { thirdPartyPartner: i_.uV },
                                  ctaDisabled: u,
                                  ctaLoading: u,
                              }
                            : null,
                    codeBlurpleCard: s,
                };
            }, [s, i, m, n, g, a, l, r, d, u]);
        })(),
        h =
            null != m
                ? {
                      card: m,
                      backgroundAssetUrl:
                          "https://cdn.discordapp.com/assets/content/6936886d1c55035bd3f56b7594d80dd08e7d3e859be8630f3ef667b338a1dd78.webp",
                      blurTint: "#3E000C",
                  }
                : null,
        f = null != h ? h.card.id : null,
        j = l && null == h,
        b = a.length > 0 || l || null != r || null != d || null != p || (null != m && m.id !== f) || null != g,
        E = null;
    return (null != h
        ? (E = (0, c.jsx)(iH, {
              card: h.card,
              backgroundAssetUrl: h.backgroundAssetUrl,
              blurTint: h.blurTint,
              glowing: t === iB || i === h.card.id,
              autoClickCta: i === h.card.id,
          }))
        : j && (E = (0, c.jsx)("div", { className: tF.JE, children: (0, c.jsx)(ip, { glowing: t === iB }) })),
    null != E || b)
        ? (0, c.jsx)(tV, {
              id: iB,
              sectionClassName: u()(t0.uW, t0.Uv, t0.qr),
              heading: (0, c.jsx)(eK.D, {
                  variant: "nitro-sm",
                  className: u()(tB.R_, tF.U6),
                  children: e_.intl.string(e_.t.NG1e6l),
              }),
              beforeGrid: E,
              grid: b
                  ? (0, c.jsxs)(c.Fragment, {
                        children: [
                            a.map((e) => (0, c.jsx)(tH, { component: e }, e.id)),
                            null != g && (0, c.jsx)(tU.S, { ...g, containerClassName: tB.Nr, glowing: i === g.id }),
                            null != p && (0, c.jsx)(tU.S, { ...p, containerClassName: tB.Nr, glowing: i === p.id }),
                            null != m &&
                                m.id !== f &&
                                (0, c.jsx)(tU.S, {
                                    ...m,
                                    containerClassName: tB.Nr,
                                    glowing: i === m.id,
                                    autoClickCta: i === m.id,
                                }),
                            l &&
                                (0, c.jsx)(ib, {
                                    containerClassName: tB.Nr,
                                    glowing: i === ir.XBOX_PREMIUM_PERK_CARD_ID,
                                }),
                            null != r && (0, c.jsx)(tU.S, { ...r, containerClassName: tB.Nr, glowing: i === r.id }),
                            null != d && (0, c.jsx)(tU.S, { ...d, containerClassName: tB.Nr, glowing: i === d.id }),
                        ],
                    })
                  : null,
          })
        : null;
}
var iV = i(313133),
    iW = i(67423);
let iz = function (e) {
    let { isVisible: t, premiumSubscription: s, churnDiscountOffer: n, discountedPrice: a } = e,
        { analyticsLocations: l } = (0, A.Ay)(N.A.CHURN_DISCOUNT_PERSISTENT_CTA),
        r = (0, ts.z)({
            transform: t ? "translateY(-100%)" : "translateY(0%)",
            opacity: +!!t,
            config: { tension: 120, friction: 12 },
        });
    return (0, c.jsx)(ti.animated.div, {
        className: u()(iV.iE, { [iV.q4]: !t }),
        style: r,
        children: (0, c.jsxs)("div", {
            className: iV.iJ,
            children: [
                (0, c.jsx)("img", { alt: "", src: iW, className: iV.oU }),
                (0, c.jsxs)("div", {
                    className: iV.iQ,
                    children: [
                        (0, c.jsx)(eK.D, {
                            variant: "heading-sm/semibold",
                            color: "text-strong",
                            children: e_.intl.format(e_.t["3yZP0G"], { percent: n.discount.amount }),
                        }),
                        (0, c.jsx)(q.E, {
                            variant: "body-sm/medium",
                            color: "text-default",
                            children: e_.intl.format(e_.t["3Q4wCy"], {
                                numMonths: n.discount.intervalCount,
                                discountedPrice: a,
                                billingPeriod: (0, el.Ke)(n.discount.intervalType),
                            }),
                        }),
                    ],
                }),
                (0, c.jsx)(J.$, {
                    variant: "expressive",
                    icon: Z.NitroWheelIcon,
                    size: "md",
                    text: e_.intl.string(e_.t.zrCzVB),
                    onClick: () =>
                        void (0, X.mM)(async () => {
                            let { default: e } = await Promise.all([
                                i.e(489361),
                                i.e(227853),
                                i.e(470126),
                                i.e(286615),
                                i.e(735042),
                                i.e(311541),
                                i.e(795854),
                                i.e(870088),
                                i.e(300641),
                                i.e(638282),
                                i.e(966366),
                                i.e(795345),
                                i.e(153302),
                                i.e(807003),
                                i.e(88683),
                                i.e(983513),
                                i.e(216806),
                                i.e(363094),
                                i.e(665509),
                                i.e(70379),
                                i.e(417333),
                                i.e(127962),
                                i.e(11301),
                                i.e(959880),
                                i.e(633983),
                                i.e(813451),
                                i.e(364827),
                                i.e(486137),
                                i.e(80421),
                                i.e(206027),
                                i.e(393471),
                                i.e(637492),
                                i.e(678157),
                                i.e(990067),
                                i.e(544571),
                                i.e(538513),
                                i.e(325047),
                                i.e(168482),
                                i.e(594161),
                                i.e(435432),
                                i.e(492618),
                                i.e(80347),
                                i.e(52513),
                            ]).then(i.bind(i, 336888));
                            return (t) =>
                                (0, c.jsx)(e, {
                                    ...t,
                                    premiumSubscription: s,
                                    analyticsLocations: l,
                                    initialStep: eS.g.CONFIRM_DISCOUNT,
                                });
                        }),
                }),
            ],
        }),
    });
};
var iK = i(761508),
    iX = i(151869),
    iY = i(62617),
    iq = i(387103);
function iZ(e) {
    let { alt: t, ariaLabel: i, ariaHidden: s, role: n, width: a, height: l, className: r, style: d } = e,
        u = o.useMemo(
            () => (0, iY.H)({ width: a, height: l, intrinsicWidth: 288, intrinsicHeight: 192, style: d }),
            [a, l, d],
        );
    return (0, c.jsx)("img", {
        style: u,
        src: iq.A,
        className: (0, iY.Z)(r),
        alt: t,
        "aria-label": i,
        "aria-hidden": s,
        role: n ?? "img",
    });
}
let iJ =
    "https://cdn.discordapp.com/assets/content/a89ff8a07704142beff857453a6c8aa15400cf711f8fe3cbbfa7ff4f0b2a334f.svg";
function iQ(e) {
    let { alt: t, ariaLabel: i, ariaHidden: s, role: n, width: a, height: l, className: r, style: d } = e,
        u = o.useMemo(
            () => (0, iY.H)({ width: a, height: l, intrinsicWidth: 288, intrinsicHeight: 162, style: d }),
            [a, l, d],
        );
    return (0, c.jsx)("img", {
        style: u,
        src: iJ,
        className: (0, iY.Z)(r),
        alt: t,
        "aria-label": i,
        "aria-hidden": s,
        role: n ?? "img",
    });
}
var i$ = i(93712);
function i0(e) {
    let { alt: t, ariaLabel: i, ariaHidden: s, role: n, width: a, height: l, className: r, style: d } = e,
        u = o.useMemo(
            () => (0, iY.H)({ width: a, height: l, intrinsicWidth: 288, intrinsicHeight: 192, style: d }),
            [a, l, d],
        );
    return (0, c.jsx)("img", {
        style: u,
        src: i$.A,
        className: (0, iY.Z)(r),
        alt: t,
        "aria-label": i,
        "aria-hidden": s,
        role: n ?? "img",
    });
}
var i1 = i(954952),
    i2 = i(78211);
function i3(e) {
    let { alt: t, ariaLabel: i, ariaHidden: s, role: n, width: a, height: l, className: r, style: d } = e,
        u = o.useMemo(
            () => (0, iY.H)({ width: a, height: l, intrinsicWidth: 288, intrinsicHeight: 162, style: d }),
            [a, l, d],
        );
    return (0, c.jsx)("img", {
        style: u,
        src: "https://cdn.discordapp.com/assets/content/2d617cf5c40353ca4ec6ac76e1a48f6781439c18db06b8cfab0f194358abe555.svg",
        className: (0, iY.Z)(r),
        alt: t,
        "aria-label": i,
        "aria-hidden": s,
        role: n ?? "img",
    });
}
var i6 = i(95278);
function i5(e) {
    let { alt: t, ariaLabel: i, ariaHidden: s, role: n, width: a, height: l, className: r, style: d } = e,
        u = o.useMemo(
            () => (0, iY.H)({ width: a, height: l, intrinsicWidth: 288, intrinsicHeight: 162, style: d }),
            [a, l, d],
        );
    return (0, c.jsx)("img", {
        style: u,
        src: "https://cdn.discordapp.com/assets/content/8a9a80f2b924da025612a160c7dc74c5e0fe675a90e3424737e6c5927739a6d0.svg",
        className: (0, iY.Z)(r),
        alt: t,
        "aria-label": i,
        "aria-hidden": s,
        role: n ?? "img",
    });
}
function i8(e) {
    let { alt: t, ariaLabel: i, ariaHidden: s, role: n, width: a, height: l, className: r, style: d } = e,
        u = o.useMemo(
            () => (0, iY.H)({ width: a, height: l, intrinsicWidth: 288, intrinsicHeight: 162, style: d }),
            [a, l, d],
        );
    return (0, c.jsx)("img", {
        style: u,
        src: "https://cdn.discordapp.com/assets/content/3ba8fce33a4733cdbadc10ac378d1b5523b0c0961e7edc74372c159e3009727f.svg",
        className: (0, iY.Z)(r),
        alt: t,
        "aria-label": i,
        "aria-hidden": s,
        role: n ?? "img",
    });
}
var i7 = i(996682);
function i9(e) {
    let { color: t = e$.A.colors.ICON_STRONG, "aria-label": i, "aria-hidden": s, role: n, width: a, height: l } = e,
        r = o.useMemo(() => (0, iY.H)({ width: a, height: l, intrinsicWidth: 100, intrinsicHeight: 80 }), [a, l]);
    return (0, c.jsxs)("svg", {
        ...(0, i7.A)({ "aria-label": i, "aria-hidden": s, role: n }),
        style: r,
        viewBox: "0 0 100 80",
        fill: t.css,
        children: [
            (0, c.jsx)("g", {
                clipPath: "url(#a)",
                children: (0, c.jsx)("path", {
                    fill: t.css,
                    d: "M69.14 40c0 5.63-4.25 9.82-9.97 9.82-5.71 0-9.96-4.19-9.96-9.82s4.25-9.82 9.96-9.82c5.72 0 9.97 4.19 9.97 9.82Zm30.43 0c0 21.87-17.94 39.3-40.4 39.3-19.26 0-35.07-12.71-39.32-30.13H11.2L7.22 30.83h12.76c1.2-4.19 3.05-8.25 5.45-11.79H4.7L.7.71h57.27C82.16.7 99.57 18.13 99.57 40Zm-19.14 0c0-11.66-9.43-20.96-21.26-20.96-11.82 0-21.25 9.3-21.25 20.96s9.43 20.96 21.25 20.96c11.83 0 21.26-9.3 21.26-20.96Z",
                }),
            }),
            (0, c.jsx)("defs", {
                children: (0, c.jsx)("clipPath", {
                    id: "a",
                    children: (0, c.jsx)("path", { fill: t.css, d: "M0 0h100v80H0z" }),
                }),
            }),
        ],
    });
}
function i4(e) {
    let { alt: t, ariaLabel: i, ariaHidden: s, role: n, width: a, height: l, className: r, style: d } = e,
        u = o.useMemo(
            () => (0, iY.H)({ width: a, height: l, intrinsicWidth: 288, intrinsicHeight: 162, style: d }),
            [a, l, d],
        );
    return (0, c.jsx)("img", {
        style: u,
        src: "https://cdn.discordapp.com/assets/content/1314d17fb23c01337cac4bfdaaff48c5e6ac1f515b0647f0964922b988f095c1.svg",
        className: (0, iY.Z)(r),
        alt: t,
        "aria-label": i,
        "aria-hidden": s,
        role: n ?? "img",
    });
}
var se = i(78701);
function st(e) {
    let { alt: t, ariaLabel: i, ariaHidden: s, role: n, width: a, height: l, className: r, style: d } = e,
        u = o.useMemo(
            () => (0, iY.H)({ width: a, height: l, intrinsicWidth: 288, intrinsicHeight: 192, style: d }),
            [a, l, d],
        );
    return (0, c.jsx)("img", {
        style: u,
        src: se.A,
        className: (0, iY.Z)(r),
        alt: t,
        "aria-label": i,
        "aria-hidden": s,
        role: n ?? "img",
    });
}
var si = i(462887),
    ss = i(736653),
    sn = i(462463),
    sa = i(219882),
    sl = i(105909),
    sr = i(208223),
    sc = i(731738),
    so = i(913379),
    sd = i(403362),
    su = i(286348),
    sm = i(923079),
    sx = i(735980),
    sg = (((l = {}).WHATS_NEW = "whats_new"), (l.FAVORITES = "favorites"), l),
    sp = i(696292),
    sh = i(914313),
    sf = i(321538),
    sN = i(892227),
    sA = i(81466),
    sj = i(777462),
    sb = i(749012);
let sE = function () {
    let { passesGeneralUIInvariant: e, programReward: t } = (0, B.F)();
    if (!e || null == t) return null;
    let i =
        null != t.next_reward_date && "" !== t.next_reward_date
            ? Math.max(1, (0, sN.default)(new Date(t.next_reward_date), new Date()))
            : null;
    return (0, c.jsxs)("div", {
        className: sb.kL,
        children: [
            null != i &&
                (0, c.jsxs)("div", {
                    className: sb.nM,
                    children: [
                        (0, c.jsxs)("div", {
                            className: sb.Pf,
                            children: [
                                (0, c.jsx)(sA.CalendarIcon, { size: "sm", color: e$.A.colors.TEXT_DEFAULT }),
                                (0, c.jsx)(q.E, {
                                    variant: "body-sm/medium",
                                    color: "text-default",
                                    children: e_.intl.string(sj.default.H2M13c),
                                }),
                            ],
                        }),
                        (0, c.jsx)(q.E, {
                            variant: "body-sm/medium",
                            color: "text-default",
                            children: e_.intl.format(sj.default.xedPIb, { days: i }),
                        }),
                    ],
                }),
            null != i && t.total_rewarded_from_program > 0 && (0, c.jsx)("div", { className: sb.yF }),
            t.total_rewarded_from_program > 0 &&
                (0, c.jsxs)("div", {
                    className: sb.nM,
                    children: [
                        (0, c.jsxs)("div", {
                            className: sb.Pf,
                            children: [
                                (0, c.jsx)(eQ.OrbsIcon, { size: "sm", color: e$.A.colors.TEXT_DEFAULT }),
                                (0, c.jsx)(q.E, {
                                    variant: "body-sm/medium",
                                    color: "text-default",
                                    children: e_.intl.string(sj.default.F7Bhsg),
                                }),
                            ],
                        }),
                        (0, c.jsx)(q.E, {
                            variant: "body-sm/medium",
                            color: "text-default",
                            children: e_.intl.format(sj.default.UDwsvL, { orbsCount: t.total_rewarded_from_program }),
                        }),
                    ],
                }),
        ],
    });
};
var sT = i(577090),
    sI = i(799544);
function sC(e) {
    var t;
    let i,
        s,
        n,
        a,
        l,
        r,
        { shouldShowBonusOrbsUX: d, multiplier: m } = (0, sh.lk)(sT.rE.NITRO_HOME_MARKETING),
        { isEligible: g, programReward: p } = (0, B.F)();
    return {
        nitroOrbsRewardsCard:
            ((t = (0, o.useMemo)(
                () =>
                    !g || null == p || null == p.reward_amount || p.reward_amount <= 0
                        ? null
                        : {
                              id: ir.NITRO_ORBS_REWARDS_CARD_ID,
                              title: e_.intl.string(sj.default.hx5AFp),
                              description: e_.intl.format(sj.default.wq3CF2, { orbsCount: p.reward_amount }),
                              primaryAsset: "/assets/8f530451dce1ccc0.svg",
                              primaryAssetClassName: u()(sI.lH, sI.yK),
                              footerContent: (0, c.jsx)(sE, {}),
                              ctaText: e_.intl.string(sj.default.BxjHiu),
                              onCtaClick: () => (0, y.pX)(ef.BVt.COLLECTIBLES_SHOP_WITH_TAB(e7.G2.ORBS)),
                          },
                [g, p],
            )),
            (i = (0, sm.A)({ location: "useNorbsNitroOrbsRewardsCard" })),
            (s = (0, x.bG)([S.default], () => S.default.getCurrentUser())),
            (n = s?.perks != null),
            (l = null != (a = s?.premiumType) ? String(a) : "none"),
            (r = null != t),
            (0, o.useEffect)(() => {
                r &&
                    null != e &&
                    so.A.increment({
                        name: sc.K.NORBS_NITRO_ORBS_CARD_STATE,
                        tags: [`experience:${i}`, `surface:${e}`, `perks_loaded:${n}`, `premium_tier:${l}`],
                    });
            }, [r, e, i, n, l]),
            (0, o.useMemo)(() => {
                if (null == t) return null;
                switch (i) {
                    case sm.m.DEFAULT:
                        return t;
                    case sm.m.DEPRECATED_XBOX:
                    case sm.m.REMOVED:
                    case sm.m.REMOVED_XBOX:
                        return null;
                    case sm.m.DEPRECATED:
                        return {
                            ...t,
                            title: e_.intl.string(sx.default.LG4Fft),
                            description: e_.intl.format(sx.default["69NJ0X"], { date: su.Ds }),
                            pillText: e_.intl.formatToPlainString(e_.t["7D8r4F"], {
                                expiryDate: su.Ds.toLocaleDateString(e_.intl.currentLocale, {
                                    month: "short",
                                    day: "numeric",
                                }),
                            }),
                            footerContent: void 0,
                        };
                    default:
                        return (0, sd.xb)(i);
                }
            }, [t, i])),
        questOrbMultiplierCard: (0, o.useMemo)(
            () =>
                d
                    ? {
                          id: ir.QUEST_ORB_MULTIPLIER_CARD_ID,
                          title: e_.intl.string(e_.t.Csf5Ol),
                          description: e_.intl.format(e_.t.NpUfej, { bonusOrbMultiplier: m }),
                          primaryAsset:
                              "https://cdn.discordapp.com/assets/content/6a45cf480a4894d29a155fbc23df4dca701a69e7f09227ef964a61bdb6e5833a.png",
                          ctaText: e_.intl.string(e_.t.jVcuVY),
                          onCtaClick: () => (0, sf.mA)({ fromContent: sp.u.NITRO_HOME_PERK_CARD }),
                          primaryAssetClassName: sI.Nf,
                      }
                    : null,
            [d, m],
        ),
    };
}
var sv = i(793943),
    sR = i(169099),
    s_ = i(506988),
    sy = i(590202),
    sP = i(332560),
    sS = i(62234),
    sD = i(324061),
    sM = i(464066),
    sO = i(804564),
    sk = i(818349),
    sL = i(419490),
    sU = i(424739),
    sw = i(572164),
    sG = i(271597),
    sB = i(815460),
    sH = i(464132),
    sF = i(636107);
function sV() {
    "auto" === (0, sk.r)((0, sw.T)(), sL.Ay.getEnableAutoclipping())
        ? (0, sG.p)()
        : (0, sB.C)({ variant: "mode_picker", source: "nitro_home_perk_card" });
}
var sW = i(757036),
    sz = i(76378),
    sK = i(869649),
    sX = i(783772),
    sY = i(70283),
    sq = i(861304),
    sZ = i(470739),
    sJ = i(945810);
let sQ = (0, sJ.mj)({
    name: "2026-10-nitro-home-badge-directory",
    kind: "user",
    defaultConfig: { enabled: !1 },
    variations: { 0: { enabled: !1 }, 1: { enabled: !0 } },
});
var s$ = i(655752),
    s0 = i(764231),
    s1 = i(627380),
    s2 = i(30084),
    s3 = i(814014),
    s6 = i(714206);
let s5 =
        "https://cdn.discordapp.com/assets/content/cd580e29aa6ad4aa731dba64c23331d6bc556ad2e236ec1b5781206f6e71cb50.svg",
    s8 =
        "https://cdn.discordapp.com/assets/content/7bb191dd09571f8910a367c7cf35b500ea7b64dde29309c7c74831cc16b1dc1d.png",
    s7 =
        "https://cdn.discordapp.com/assets/content/c0c412ad58e2520901e2cb967308eb432d0b349b3b5f54b14f141e12b80f7d42.svg";
function s9() {
    let e,
        t,
        i,
        s,
        n,
        a,
        l,
        r,
        d,
        m,
        g,
        p,
        h,
        f,
        j,
        b,
        E,
        T,
        { shouldCountOrbsCardState: I = !0 } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
        { analyticsLocations: C } = (0, A.Ay)(N.A.PREMIUM_MARKETING_PERK_CARD),
        v = (0, sn.A)({ analyticsLocations: C }),
        R = (0, sn.A)({ analyticsLocations: C, shouldOpenDisplayNameStyles: !0 }),
        _ = (0, o.useCallback)(() => {
            (0, es.openUserSettings)(ei.X.APPEARANCE_IN_APP_ICON_CATEGORY);
        }, []),
        y =
            ((e = (0, x.bG)([S.default], () => S.default.getCurrentUser())),
            (t = e?.isFractionalPremiumWithNoStandardSub() ?? !1),
            (i = (function (e) {
                let { location: t } = e;
                return sQ.useConfig({ location: t }).enabled;
            })({ location: "useTenureBadgePerkCard" })),
            (s = (0, sl.$F)()),
            (n = (0, sl.Xb)()),
            (a = s?.status === sl.Wo.UPCOMING || t),
            (l = s?.status === sl.Wo.WITHHELD),
            (r = a || l),
            (d = (0, sr.N)(s?.id)),
            (m = (function () {
                let e = (0, sl.$F)(),
                    t = (0, s$.P)(),
                    i = (0, sl.Xb)();
                if (null == e || null == t || null == i || e.status === sl.Wo.WITHHELD) return null;
                let s = ev()(),
                    n = ev()(i),
                    a = t.tenureReqNumMonths,
                    l = n.clone(),
                    r = n.clone().add(a, "months").diff(l);
                return Math.max(0, Math.min(1, (s.diff(l) - 864e5) / r));
            })()),
            (g = (0, x.bG)([$.Ay], () => $.Ay.useReducedMotion) && !r),
            (p = (0, s1.t)()),
            (h = (0, s$.P)()),
            (0, o.useMemo)(() => {
                let e,
                    a = null != h ? e_.intl.string(h.nameUnformattedNitro) : void 0;
                null == s
                    ? t && (e = (0, s0.T)(tI.Ac.PREMIUM_TENURE_1_MONTH, 1) ?? void 0)
                    : (e =
                          s.status === sl.Wo.UPCOMING
                              ? e_.intl.formatToPlainString(e_.t.a1eKDi, { days: p?.days ?? 0 })
                              : s.status === sl.Wo.WITHHELD
                                ? ((0, s0.T)(s.id, s.tenureReqNumMonths) ?? void 0)
                                : ((function (e, t) {
                                      if (null != e && null != t) {
                                          if (e.days <= 30)
                                              return e_.intl.formatToPlainString(e_.t.NEXoaI, {
                                                  days: e.days,
                                                  nextBadgeName: t,
                                              });
                                          if (e.months <= 3)
                                              return e_.intl.formatToPlainString(e_.t.KDV8oD, {
                                                  months: e.months,
                                                  nextBadgeName: t,
                                              });
                                      }
                                  })(p, a) ??
                                  (0, s0.T)(s.id, s.tenureReqNumMonths) ??
                                  void 0));
                let l = null;
                return (
                    null != d ? (l = r || g ? d.standard : d.ambientLarge) : t && (l = s6),
                    {
                        id: ir.TENURE_BADGE_CARD_ID,
                        title:
                            null != s ? e_.intl.string(s.nameUnformattedNitro) : t ? e_.intl.string(e_.t.tx9Fvw) : "",
                        pillText: e_.intl.string(e_.t["jyYgZ+"]),
                        primaryAsset: l,
                        primaryAssetClassName: u()(s3.pq, { [s3.rX]: r, [s3.kE]: g }),
                        caption: null != n ? e_.intl.formatToPlainString(e_.t.Hu4jfi, { date: new Date(n) }) : void 0,
                        description: e,
                        subscriptionRequired: !0,
                        progress: m ?? void 0,
                        ctaText: e_.intl.string(e_.t.jVcuVY),
                        onCtaClick: () => {
                            i
                                ? ((0, sq.default)({
                                      actionName: "badge_directory_opened",
                                      displayedUserId: S.default.getCurrentUser()?.id,
                                      isSociallyNavigated: !1,
                                      hasUnreadIndicator: !1,
                                      source: "nitro_home",
                                  }),
                                  (0, sZ.openBadgeDirectoryModal)({ initialBadgeId: sY.$.PREMIUM_TENURE }))
                                : (0, s2.D)({ analyticsLocations: C });
                        },
                    }
                );
            }, [s, d, r, g, n, m, t, p, h, C, i])),
        { nitroOrbsRewardsCard: P, questOrbMultiplierCard: D } = sC(I ? sg.WHATS_NEW : null),
        M =
            ((f = (0, sW.L)(tI.PremiumTypes.TIER_2)),
            (j = (0, sa.rX)()),
            (0, o.useMemo)(
                () =>
                    f && j
                        ? {
                              id: ir.NITRO_FILE_UPLOAD_WHATS_NEW_CARD_ID,
                              title: e_.intl.string(sz.default["/cV3ka"]),
                              description: e_.intl.string(sz.default.H523FI),
                              primaryAsset: (0, c.jsx)(i2.I, { alt: "", ariaHidden: !0 }),
                          }
                        : null,
                [f, j],
            )),
        O =
            ((b = (0, sU.H)("autoclips_ea:nitro_home_tile")),
            (E = "auto" === (0, sH.U)().value),
            (0, o.useMemo)(
                () =>
                    b
                        ? {
                              id: ir.AUTOCLIPS_CARD_ID,
                              title: e_.intl.string(sF.default["5VA1HL"]),
                              description: e_.intl.string(sF.default.TvE3md),
                              primaryAsset: (0, c.jsx)(sO.f, { alt: "", ariaHidden: !0 }),
                              ctaText: e_.intl.string(E ? e_.t.RzWDqY : e_.t.uw9zI7),
                              ctaVariant: E ? "secondary" : void 0,
                              onCtaClick: sV,
                          }
                        : null,
                [b, E],
            )),
        k =
            ((T = (0, sD.A)("useHexagonCampaignWhatsNewPerkCard")),
            o.useMemo(
                () =>
                    T
                        ? {
                              id: ir.HEXAGON_CAMPAIGN_CARD_ID,
                              pillText: e_.intl.string(e_.t.y2b7CA),
                              title: e_.intl.string(sM.default["fShp/D"]),
                              description: e_.intl.string(sM.default.MDycja),
                              primaryAsset: (0, c.jsx)(sR.r, { alt: "", ariaHidden: !0, width: 256 }),
                              ctaText: e_.intl.string(e_.t.uw9zI7),
                              onCtaClick: () => {
                                  ((0, sP.iM)({
                                      content: s_.uF.NITRO_HOME_PERK_CARD,
                                      questContentCTA: sy.Cy.OPEN_AD_PERK_MODAL,
                                  }),
                                      (0, sS.v6)());
                              },
                          }
                        : null,
                [T],
            )),
        L = (function () {
            let e = (0, sK.q)("nitro_home_whats_new"),
                { analyticsLocations: t } = (0, A.Ay)(N.A.PREMIUM_MARKETING_PERK_CARD);
            return (0, o.useMemo)(
                () =>
                    e
                        ? {
                              id: ir.PHOENIX_CARD_ID,
                              pillText: e_.intl.string(e_.t.EYxi0o),
                              title: e_.intl.string(sX.default["9Lypny"]),
                              description: e_.intl.string(sX.default.PmXq4H),
                              primaryAsset:
                                  "https://cdn.discordapp.com/assets/content/5d77e78e8b250d3d38ae14b92acbe15e0e82d3f416b0158f4bc42545be9fc900.png",
                              ctaText: e_.intl.string(sX.default.hDwsMZ),
                              onCtaClick: () => {
                                  (0, es.openUserSettings)(ei.X.PHOENIX_PANEL, { analyticsLocations: t });
                              },
                          }
                        : null,
                [e, t],
            );
        })();
    return (0, o.useMemo)(() => {
        let e = [
                P,
                D,
                {
                    id: ir.DISPLAY_NAME_STYLES_CARD_ID,
                    title: e_.intl.string(e_.t.OLtTrt),
                    description: e_.intl.string(e_.t["di/pXR"]),
                    onCtaClick: R,
                    ctaText: e_.intl.string(e_.t.jVcuVY),
                    primaryAsset: s5,
                },
                {
                    id: ir.CLIENT_THEMES_CARD_ID,
                    title: e_.intl.string(e_.t.acc6h6),
                    description: e_.intl.formatToPlainString(e_.t.WQazjs, { themeCount: 20 }),
                    primaryAsset: s7,
                    ctaText: e_.intl.string(e_.t.jVcuVY),
                    onCtaClick: () => {
                        (0, sv.nf)(sv.HP.CUSTOM_THEME);
                    },
                },
                {
                    id: ir.PERMADECOS_CARD_ID,
                    title: e_.intl.string(e_.t.L14NZN),
                    description: e_.intl.string(e_.t.eCZkAI),
                    primaryAsset: (0, c.jsx)(st, { alt: "", ariaHidden: !0 }),
                    ctaText: e_.intl.string(e_.t.jVcuVY),
                    onCtaClick: v,
                },
                {
                    id: ir.CUSTOM_APP_ICONS_CARD_ID,
                    title: e_.intl.string(e_.t["GU+wqh"]),
                    description: e_.intl.string(e_.t["1uPk1Z"]),
                    primaryAsset: s8,
                    ctaText: e_.intl.string(e_.t.y9TxXV),
                    onCtaClick: _,
                },
            ],
            t = (e = e.filter((e) => null != e))[0].featured,
            i = t ? 5 : 6;
        return (
            e.splice(+!!t, 0, y),
            null != M && e.splice(2, 0, M),
            null != O && e.splice(2, 0, O),
            null != L && e.splice(2, 0, L),
            null != k && e.splice(Math.min(2, e.length), 0, k),
            e.length > i && e.splice(i, e.length - i),
            e
        );
    }, [y, P, D, M, O, k, L, _, v, R]);
}
let s4 = "/assets/1eb1b74667b4c0f0.svg",
    ne = "/assets/983b60e4fcaf973b.svg";
var nt =
    (((r = {}).BEST_OF_NITRO = "bestof"),
    (r.APPEARANCE_STYLE = "appearance"),
    (r.UPGRADES = "upgrades"),
    (r.VIP_EXTRAS = "vip"),
    r);
let ni = [
    { id: "bestof", label: () => e_.intl.string(e_.t.q1u7nQ) },
    { id: "appearance", label: () => e_.intl.string(e_.t.CUnZkZ) },
    { id: "upgrades", label: () => e_.intl.string(e_.t.KC5q8v) },
    { id: "vip", label: () => e_.intl.string(e_.t.DjEAcv) },
];
var ns = i(18290);
function nn(e) {
    return e.id;
}
function na(e) {
    let { glowingPerkId: t = null } = e,
        i = (function () {
            let e = (0, ss.DP)(),
                t = (0, sl.Lh)(),
                i = (0, sr.N)(t)?.standard ?? null,
                { analyticsLocations: s } = (0, A.Ay)(N.A.PREMIUM_MARKETING_PERK_CARD),
                n = (0, o.useCallback)(() => {
                    (0, es.openUserSettings)(ei.X.APPEARANCE_THEME_CATEGORY, { analyticsLocations: s });
                }, [s]),
                a = (0, o.useCallback)(() => {
                    (0, es.openUserSettings)(ei.X.PREMIUM_GUILD_SUBSCRIPTIONS_PANEL, { analyticsLocations: s });
                }, [s]),
                l = (0, o.useCallback)(() => {
                    (0, es.openUserSettings)(ei.X.APPEARANCE_IN_APP_ICON_CATEGORY, { analyticsLocations: s });
                }, [s]),
                r = (0, o.useCallback)(() => {
                    (0, y.pX)(ef.BVt.COLLECTIBLES_SHOP);
                }, []),
                d = (0, o.useCallback)(() => {
                    (0, es.openUserSettings)(ei.X.SOUNDBOARD_CATEGORY, { analyticsLocations: s });
                }, [s]),
                u = (0, sn.A)({ analyticsLocations: s }),
                m = (0, sn.A)({ analyticsLocations: s, shouldOpenDisplayNameStyles: !0 }),
                x = s9({ shouldCountOrbsCardState: !1 }),
                g = (0, o.useMemo)(() => x.map((e) => e?.id), [x]),
                { nitroOrbsRewardsCard: p, questOrbMultiplierCard: h } = sC(sg.FAVORITES),
                f = (0, o.useMemo)(
                    () => [
                        {
                            id: ir.SERVER_BOOSTS_CARD_ID,
                            title: e_.intl.formatToPlainString(e_.t.pWySes, { boostCount: 2, percentageOff: 30 }),
                            description: e_.intl.formatToPlainString(e_.t.cWFUoT, { boostCount: 2, percentageOff: 30 }),
                            subscriptionRequired: !0,
                            ctaText: e_.intl.string(e_.t.jVcuVY),
                            onCtaClick: a,
                            primaryAsset: (0, c.jsx)(iZ, { alt: "", ariaHidden: !0 }),
                            categories: ["bestof", "upgrades"],
                        },
                        {
                            id: ir.PROFILES_CARD_ID,
                            title: e_.intl.string(e_.t.xDRab3),
                            description: e_.intl.string(e_.t.yn6fWA),
                            ctaText: e_.intl.string(e_.t.jVcuVY),
                            onCtaClick: u,
                            primaryAsset: (0, c.jsx)(iQ, { alt: "", ariaHidden: !0 }),
                            categories: ["bestof", "appearance"],
                        },
                        {
                            id: ir.HD_VIDEO_CARD_ID,
                            title: e_.intl.string(e_.t["/mQ5gg"]),
                            description: e_.intl.string(e_.t["7WwAXh"]),
                            primaryAsset: (0, c.jsx)(i0, { alt: "", ariaHidden: !0 }),
                            categories: ["bestof", "upgrades"],
                        },
                        {
                            id: ir.CLIENT_THEMES_CARD_ID,
                            title: e_.intl.string(e_.t.acc6h6),
                            description: e_.intl.formatToPlainString(e_.t.WQazjs, { themeCount: 20 }),
                            ctaText: e_.intl.string(e_.t.jVcuVY),
                            onCtaClick: n,
                            primaryAsset: s7,
                            categories: ["bestof", "appearance"],
                        },
                        {
                            id: ir.MORE_EMOJIS_CARD_ID,
                            title: e_.intl.string(e_.t.D8vIDT),
                            description: e_.intl.string(e_.t.DRMecB),
                            primaryAsset: (0, c.jsx)(i1.n, { alt: "", ariaHidden: !0 }),
                            categories: ["bestof", "upgrades"],
                        },
                        {
                            id: ir.LARGE_UPLOADS_CARD_ID,
                            title: e_.intl.string(e_.t.nL1WZV),
                            description: (0, sa.M6)({
                                legacyCopy: e_.intl.formatToPlainString(e_.t.k8LC1w, { maxSizeMb: 500 }),
                                rolloutCopy: e_.intl.formatToPlainString(e_.t.teOTfv, {
                                    maxFileSize: (0, el.EJ)(tI.PremiumTypes.TIER_2, { useSpace: !1 }),
                                }),
                            }),
                            primaryAsset: (0, c.jsx)(i2.I, { alt: "", ariaHidden: !0 }),
                            categories: ["bestof", "upgrades"],
                        },
                        {
                            id: ir.CUSTOM_APP_ICONS_CARD_ID,
                            title: e_.intl.string(e_.t["GU+wqh"]),
                            description: e_.intl.string(e_.t["1uPk1Z"]),
                            ctaText: e_.intl.string(e_.t.jVcuVY),
                            onCtaClick: l,
                            primaryAsset: s8,
                            categories: ["appearance"],
                        },
                        {
                            id: ir.ENTRANCE_SOUNDS_CARD_ID,
                            title: e_.intl.string(e_.t.WJfCPi),
                            description: e_.intl.string(e_.t.liQKJR),
                            ctaText: e_.intl.string(e_.t.jVcuVY),
                            onCtaClick: d,
                            primaryAsset:
                                "https://cdn.discordapp.com/assets/content/61471321446262d980f72210a31bbce561d7021e51f4ea2988d63e413df9fe04.svg",
                            categories: ["appearance"],
                        },
                        {
                            id: ir.DISPLAY_NAME_STYLES_CARD_ID,
                            title: e_.intl.string(e_.t.OLtTrt),
                            description: e_.intl.string(e_.t["di/pXR"]),
                            onCtaClick: m,
                            ctaText: e_.intl.string(e_.t.jVcuVY),
                            primaryAsset: s5,
                            categories: ["appearance"],
                        },
                        {
                            id: ir.CUSTOM_SOUNDS_CARD_ID,
                            title: e_.intl.string(e_.t["Cu/oFd"]),
                            description: e_.intl.string(e_.t.czj2aa),
                            primaryAsset: (0, c.jsx)(i3, { alt: "", ariaHidden: !0 }),
                            categories: ["upgrades"],
                        },
                        {
                            id: ir.SPECIAL_STICKERS_CARD_ID,
                            title: e_.intl.string(e_.t.MQoVeb),
                            description: e_.intl.string(e_.t.HGCLZX),
                            primaryAsset: (0, c.jsx)("div", {
                                className: sI.Uc,
                                children: (0, c.jsx)(i6.n, { alt: "", ariaHidden: !0 }),
                            }),
                            categories: ["upgrades"],
                        },
                        {
                            id: ir.SUPER_REACTIONS_CARD_ID,
                            title: e_.intl.string(e_.t.qERvAA),
                            description: e_.intl.string(e_.t.WkUWzx),
                            primaryAsset: (0, c.jsx)(i5, { alt: "", ariaHidden: !0 }),
                            categories: ["upgrades"],
                        },
                        {
                            id: ir.VIDEO_BACKGROUNDS_CARD_ID,
                            title: e_.intl.string(e_.t.ssVDYQ),
                            description: e_.intl.string(e_.t.aUSRMa),
                            primaryAsset: (0, si.M)(e) ? s4 : ne,
                            categories: ["upgrades"],
                        },
                        {
                            id: ir.EARLY_ACCESS_CARD_ID,
                            title: e_.intl.string(e_.t["g/KRY6"]),
                            description: e_.intl.string(e_.t.JzAmJc),
                            primaryAsset: (0, c.jsx)(i8, { alt: "", ariaHidden: !0 }),
                            categories: ["vip"],
                        },
                        {
                            id: ir.BADGE_CARD_ID,
                            title: e_.intl.string(e_.t.Bn3CtB),
                            description: e_.intl.string(e_.t.LmENwu),
                            subscriptionRequired: !0,
                            primaryAsset:
                                null != i
                                    ? (0, c.jsx)("img", { src: i, alt: "", width: 160, draggable: "false" })
                                    : (0, c.jsx)(i9, { color: e$.A.colors.ICON_MUTED, "aria-hidden": !0 }),
                            categories: ["vip"],
                        },
                        {
                            id: ir.SPECIAL_MEMBER_PRICING_CARD_ID,
                            title: e_.intl.string(e_.t["MTD+7w"]),
                            description: e_.intl.string(e_.t.Bhs0s6),
                            ctaText: e_.intl.string(e_.t.dBJVnZ),
                            onCtaClick: r,
                            primaryAsset: (0, c.jsx)(i4, { alt: "", ariaHidden: !0 }),
                            categories: ["vip"],
                        },
                        null != p ? { ...p, categories: ["vip"] } : null,
                        null != h ? { ...h, categories: ["vip"] } : null,
                        {
                            id: ir.PERMADECOS_CARD_ID,
                            title: e_.intl.string(e_.t.L14NZN),
                            description: e_.intl.string(e_.t.eCZkAI),
                            primaryAsset: (0, c.jsx)(st, { alt: "", ariaHidden: !0 }),
                            categories: ["vip"],
                        },
                    ],
                    [e, i, p, h, n, a, l, r, d, u, m],
                );
            return (0, o.useMemo)(() => f.filter((e) => null != e && !g.includes(e.id)), [f, g]);
        })(),
        s = null != t ? i.find((e) => e?.id === t) : null,
        [n, a] = (0, o.useState)(s?.categories[0] ?? nt.BEST_OF_NITRO),
        l = ni.find((e) => e.id === n)?.label(),
        r = i.filter((e) => null != e && e.categories.includes(n));
    return (0, c.jsxs)("div", {
        className: ns.uW,
        children: [
            (0, c.jsx)(eK.D, { variant: "nitro-sm", children: e_.intl.string(e_.t["Uh3+CA"]) }),
            (0, c.jsx)(iK.V, {
                type: "top-pill",
                look: "custom",
                selectedItem: n,
                onItemSelect: a,
                className: ns.Lq,
                "aria-label": e_.intl.string(e_.t["Uh3+CA"]),
                children: ni.map((e) =>
                    (0, c.jsx)(iK.V.Item, { id: e.id, className: ns.IC, children: e.label() }, e.id),
                ),
            }),
            (0, c.jsx)(
                iX.A,
                {
                    "aria-label": e_.intl.formatToPlainString(e_.t.akg5nT, { filterName: l }),
                    gap: 20,
                    className: ns.jG,
                    items: r,
                    getItemKey: nn,
                    renderItem: (e, i) =>
                        (0, c.jsx)(tU.S, { ...e, glowing: t === e.id, containerClassName: ns.Ui, listItemProps: i }),
                },
                n,
            ),
        ],
    });
}
var nl = i(72979);
let nr = function (e) {
    let { className: t } = e,
        i = (0, ss.DP)();
    return (0, c.jsx)("img", {
        className: u()(nl.D, t),
        src: (0, si.M)(i) ? "/assets/3ebfa123a3805f56.svg" : "/assets/2ee0f277372e56e4.svg",
        alt: "",
    });
};
var nc = i(684251);
let no = function (e) {
    let { children: t } = e;
    return (0, c.jsxs)("div", {
        className: u()(nc.kL, nc.Gd, nc.Eg),
        children: [(0, c.jsx)(nr, {}), (0, c.jsx)(t4, {}), t],
    });
};
function nd(e) {
    let { glowingPerkId: t = null } = e,
        i = s9();
    return (0, c.jsx)(tV, {
        sectionClassName: tB.uW,
        heading: (0, c.jsx)(eK.D, { variant: "nitro-sm", className: tB.R_, children: e_.intl.string(e_.t.Aw5DRm) }),
        grid: (0, c.jsx)(c.Fragment, {
            children: i.map((e, i) => {
                if (null == e) return;
                let s = 0 === i && !0 === e.featured,
                    n = t === e.id;
                return (0, c.jsx)(
                    tU.S,
                    {
                        ...e,
                        glowing: n,
                        autoClickCta: n && e.id === ir.YOUTUBE_3PP_CARD_ID,
                        featured: s,
                        containerClassName: u()(tB.Nr, { [tB.Nq]: s }),
                    },
                    e.id,
                );
            }),
        }),
    });
}
function nu(e, t, i, s) {
    !(function (e, t, i) {
        let s = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "start",
            n = arguments.length > 4 ? arguments[4] : void 0,
            a = (0, x.bG)([$.Ay], () => $.Ay.useReducedMotion),
            l = o.useRef(!1);
        (o.useEffect(() => {
            if (!t || l.current) return;
            let i = { behavior: a ? "auto" : "smooth", block: s, inline: n },
                r = e();
            if (null != r && r.offsetHeight > 0) {
                ((l.current = !0), r.scrollIntoView(i));
                return;
            }
            let c = !1,
                o = null,
                d = new ResizeObserver((e) => {
                    let t = e[0];
                    null == t ||
                        !(t.contentRect.height > 0) ||
                        l.current ||
                        c ||
                        ((l.current = !0), d.disconnect(), t.target.scrollIntoView(i));
                }),
                u = performance.now();
            return (
                !(function t() {
                    if (c || performance.now() - u > 5e3) return;
                    let s = e();
                    null != s
                        ? s.offsetHeight > 0
                            ? ((l.current = !0), s.scrollIntoView(i))
                            : d.observe(s)
                        : (o = requestAnimationFrame(t));
                })(),
                () => {
                    ((c = !0), null != o && cancelAnimationFrame(o), d.disconnect());
                }
            );
        }, [t, a, s, n, ...i]),
            o.useEffect(() => {
                t || (l.current = !1);
            }, [t]));
    })(() => document.getElementById(e), t, [e], i, s);
}
var nm = i(92737);
let nx = "/assets/cd2be35d285d4675.svg",
    ng = (e) => {
        let { userId: t } = e,
            i = (0, m.zy)();
        (o.useEffect(() => {
            ((0, G.Ay)(), null != t && (0, F.A)(t));
        }, [t]),
            o.useEffect(() => {
                E(!0);
            }, []),
            (0, R.P)(v));
        let s = o.useRef(null),
            n = o.useRef(null),
            a = (0, x.bG)([M.A], () => M.A.getPremiumTypeSubscription()),
            { isReady: l, programReward: r } = (0, B.F)(),
            {
                scrollTargetId: d,
                glowingSectionId: p,
                glowingPerkId: h,
                scrollBlock: f,
                scrollInline: j,
            } = o.useMemo(() => {
                let e,
                    t = new URLSearchParams(i.search),
                    s = t.get("perk"),
                    n = t.get(nm.x),
                    a = null != n && "" !== n ? n : "" !== (e = i.hash.slice(1)) ? e : null;
                return null != s
                    ? { scrollTargetId: s, glowingPerkId: s, scrollBlock: "center", scrollInline: "center" }
                    : null != a
                      ? { scrollTargetId: a, glowingSectionId: a, scrollBlock: "start" }
                      : {};
            }, [i.search, i.hash]);
        nu(d ?? "", null != d, f, j);
        let [b, E] = o.useState(!1),
            T = (0, V.p)(),
            I = o.useRef(null),
            [C, _] = o.useState(!1),
            y = null != T && null != a && a.status === ef.Dmq.CANCELED,
            P = (0, W.iU)(tI.gD.PREMIUM_MONTH_TIER_2, T, a),
            S = !C && y,
            D = (0, x.bG)([H.A], () => (null != t ? H.A.getUserProfile(t) : null)),
            { analyticsLocations: k } = (0, A.Ay)(N.A.PREMIUM_SUBSCRIBER_NITRO_HOME),
            [L, K] = o.useState(!1);
        return null != D && (l || null != r)
            ? (0, c.jsxs)(w.Gt, {
                  className: u()(nc.xW, nc.Gd),
                  ref: s,
                  children: [
                      (0, c.jsx)(no, {
                          children: (0, c.jsxs)(A.f5, {
                              value: k,
                              children: [
                                  (0, c.jsx)(U.L, {
                                      innerRef: I,
                                      onChange: (e) => _(e),
                                      threshold: 0.1,
                                      active: !0,
                                      children: (0, c.jsx)(tP, {
                                          buttonVisibilityRef: I,
                                          className: nc.v1,
                                          userDiscountOffer: T,
                                          discountedPrice: P,
                                      }),
                                  }),
                                  (0, c.jsx)(t2, {}),
                                  (0, c.jsx)(nd, { glowingPerkId: h }),
                                  (0, c.jsx)(iF, { glowingPerkId: h, glowingSectionId: p }),
                                  (0, c.jsx)(na, { glowingPerkId: h }),
                                  (0, c.jsx)(z.A, {
                                      className: nc.Zy,
                                      location: N.A.PREMIUM_MARKETING_GIFT_SECTION,
                                      analyticsLocation: { page: ef.liQ.NITRO_HOME, section: ef.JJy.GIFT_BANNER },
                                  }),
                                  (0, c.jsx)("div", { className: nc.hz }),
                                  (0, c.jsx)(U.L, {
                                      innerRef: n,
                                      onChange: (e) => {
                                          e &&
                                              !L &&
                                              (O.default.track(ef.HAw.PREMIUM_MARKETING_SURFACE_REACHED_BOTTOM, {
                                                  location_stack: k,
                                              }),
                                              K(!0));
                                      },
                                      children: (0, c.jsx)("div", { ref: n, className: nc._Z }),
                                  }),
                                  (0, c.jsx)("img", {
                                      src: nx,
                                      className: nc.Kw,
                                      width: 112,
                                      height: 85,
                                      alt: e_.intl.string(e_.t.X4IxWL),
                                  }),
                              ],
                          }),
                      }),
                      y &&
                          null != P &&
                          (0, c.jsx)(iz, {
                              isVisible: S && b,
                              premiumSubscription: a,
                              churnDiscountOffer: T,
                              discountedPrice: P,
                          }),
                  ],
              })
            : (0, c.jsxs)("div", {
                  className: u()(nc.kL, nc.Lq, nc.TN, nc.Eg),
                  children: [(0, c.jsx)(t4, {}), (0, c.jsx)("div", { className: nc.S, children: (0, c.jsx)(g.y, {}) })],
              });
    };
var np = i(589152),
    nh = i(851746),
    nf = i(727949),
    nN = i(728666),
    nA = i(926239);
let nj =
    "https://cdn.discordapp.com/assets/content/3aa94cb4beecb43100d482e94a5a707f188e2e2315d9b15865689b51409c4d56.png";
var nb = i(124147),
    nE = i(185062);
let nT = `${nj} 1x, ${nb.A} 2x, ${nE.A} 3x`;
function nI(e) {
    let { alt: t, ariaLabel: i, ariaHidden: s, role: n, width: a, height: l, className: r, style: d } = e,
        u = o.useMemo(
            () => (0, iY.H)({ width: a, height: l, intrinsicWidth: 288, intrinsicHeight: 192, style: d }),
            [a, l, d],
        );
    return (0, c.jsx)("img", {
        style: u,
        src: nj,
        srcSet: nT,
        className: (0, iY.Z)(r),
        alt: t,
        "aria-label": i,
        "aria-hidden": s,
        role: n ?? "img",
    });
}
var nC = i(315629),
    nv = i(363075),
    nR = i(783420),
    n_ = i(204413),
    ny = i(572079),
    nP = i(824069),
    nS = i(785007),
    nD = i(947910);
function nM(e) {
    let { value: t, planRadioOptions: i, className: s, ...n } = e,
        a = i.map((e) => {
            let i = e.value === t;
            return {
                name: (0, c.jsxs)("div", {
                    className: nD.VH,
                    children: [
                        i &&
                            null != e.badgeText &&
                            (0, c.jsx)("div", {
                                className: nD.fQ,
                                children: (0, c.jsx)(eh.E, { type: { text: e.badgeText }, variant: "primary" }),
                            }),
                        (0, c.jsxs)(Y.B, {
                            direction: "horizontal",
                            align: "center",
                            gap: 4,
                            className: nD.qU,
                            children: [
                                (0, c.jsxs)(Y.B, {
                                    direction: "vertical",
                                    align: "start",
                                    gap: 4,
                                    fullWidth: !1,
                                    className: nD.NI,
                                    children: [
                                        (0, c.jsx)(q.E, {
                                            variant: "body-md/semibold",
                                            color: "text-strong",
                                            children: e.primaryText,
                                        }),
                                        null != e.primarySubText &&
                                            (0, c.jsx)(q.E, {
                                                variant: "body-sm/medium",
                                                color: "text-subtle",
                                                children: e.primarySubText,
                                            }),
                                    ],
                                }),
                                (0, c.jsxs)(Y.B, {
                                    direction: "vertical",
                                    align: "end",
                                    gap: 4,
                                    fullWidth: !1,
                                    className: nD.br,
                                    children: [
                                        null != e.secondaryText &&
                                            (0, c.jsx)(q.E, {
                                                tag: "span",
                                                variant: "heading-lg/semibold",
                                                color: "text-strong",
                                                children: e.secondaryText,
                                            }),
                                        null != e.secondarySubText &&
                                            (0, c.jsx)(q.E, {
                                                tag: "span",
                                                variant: "body-sm/medium",
                                                color: "text-subtle",
                                                className: nD.yD,
                                                children: e.secondarySubText,
                                            }),
                                    ],
                                }),
                            ],
                        }),
                    ],
                }),
                value: e.value,
                disabled: e.isDisabled,
                radioBarClassName: u()(nD.tG, { [nD.uA]: i, [nD.hy]: i && e.useGradientSelectedBorder }),
            };
        });
    return (0, c.jsx)(nS.$d, {
        ...n,
        options: a,
        value: t,
        size: nS.r9.NOT_SET,
        className: u()(nD.ul, s),
        withTransparentBackground: !0,
    });
}
var nO = i(118751),
    nk = i(773669),
    nL = i(97352),
    nU = i(526292),
    nw = i(387278),
    nG = i(369827),
    nB = i(803496);
function nH(e) {
    let t = (0, x.bG)([M.A], () => M.A.getPremiumTypeSubscription()),
        i = (0, nG.L)(),
        s = t?.paymentSourceId ?? i,
        { priceOptions: n } = (0, nB.A)({
            activeSubscription: t,
            skuIDs: [(0, el.mH)(e)],
            paymentSourceId: s,
            isGift: !1,
        });
    return n;
}
function nF(e, t, i, s, n) {
    return t && i?.includes(e) === !0 && null != s && null != n && s !== n;
}
function nV(e) {
    let { expectedUsageInterval: t, usageInterval: i, discountDuration: s, regularPrice: n, discountedPrice: a } = e;
    return i !== t || null == n || null == a
        ? null
        : t === tI.Ff.YEAR
          ? e_.intl.format(e_.t.G88D2T, { discountedPrice: a, numYears: s, regularPrice: n })
          : e_.intl.format(e_.t["x+qUAi"], { discountedPrice: a, numMonths: s, regularPrice: n });
}
var nW = i(614488);
function nz(e, t) {
    return t && e === tI.pe.TIER_0;
}
function nK(e) {
    let { skuId: t, selectedPlanId: i, subscribeButtonProps: s, hasSubscriptionToResume: n } = e,
        {
            text: a,
            variant: l,
            disabled: r,
        } = (function (e) {
            let { skuId: t, selectedPlanId: i, subscribeButtonProps: s, hasSubscriptionToResume: n } = e;
            return nz(t, n)
                ? { text: e_.intl.string(e_.t["2pG5Ga"]), variant: s.variant, disabled: !0 }
                : n || null != i
                  ? { text: s.text, variant: s.variant, disabled: !0 === s.disabled }
                  : { text: s.text, variant: "secondary", disabled: !0 };
        })({ skuId: t, selectedPlanId: i, subscribeButtonProps: s, hasSubscriptionToResume: n });
    return (0, c.jsx)(nR.A, {
        subscriptionTier: t,
        initialPlanId: i,
        shouldDisallowPlanSelection: !0,
        children: (e) => {
            let { onClick: t } = e;
            return (0, c.jsx)(J.$, {
                size: "md",
                fullWidth: !0,
                icon: Z.NitroWheelIcon,
                text: a,
                variant: l,
                disabled: r,
                onClick: t,
            });
        },
    });
}
function nX(e) {
    let { skuId: t, className: i, variant: s = "default" } = e,
        n = t === tI.pe.TIER_2,
        a = "settings" === s,
        l = (0, si.q)((0, ss.Ay)()),
        r = (0, eu.V)(),
        d = r?.subscriptionTrial,
        m = d?.skuId === t,
        g = n && m && null != d,
        {
            planRadioOptions: p,
            selectedPlanId: h,
            setSelectedPlanId: f,
            shouldSuppressDiscountCta: N,
        } = (function (e) {
            let { skuId: t } = e,
                [i, s] = o.useState(null),
                n = tI.En[t],
                a = tI.zE[t],
                l = t === tI.pe.TIER_2,
                r = nH(t),
                c = (0, eu.V)(),
                d = c?.subscriptionTrial?.skuId === t,
                { subscribedSkuId: u, isMonthlyPlanDisabled: m } = (0, x.cf)(
                    [M.A],
                    () => {
                        let e = M.A.getPremiumTypeSubscription();
                        return {
                            subscribedSkuId: (0, el.aZ)(e),
                            isMonthlyPlanDisabled:
                                n === tI.gD.PREMIUM_MONTH_TIER_2 &&
                                null != e &&
                                [tI.gD.PREMIUM_YEAR_TIER_0, tI.gD.PREMIUM_YEAR_TIER_1].includes(e.planId),
                        };
                    },
                    [n],
                ),
                g = u === t,
                p = (0, ed.O)(),
                h = (0, nU.k5)(),
                f = (0, x.bG)([nk.default], () => nk.default.locale),
                N = (0, W.U9)(p, t),
                A = (0, W.N1)(n),
                j = (0, W.N1)(a),
                [b, E] = (0, x.yK)([nL.A], () => [nL.A.get(n), nL.A.get(a)], [n, a]),
                T = null != b ? (0, el.sS)(b, r) : null,
                I = null != E ? (0, el.sS)(E, r) : null,
                C =
                    N && p?.discount.amount != null && !h
                        ? e_.intl.formatToPlainString(e_.t.IAybsG, {
                              discount: (0, nO.l9)(f, Number(p.discount.amount) / 100),
                          })
                        : null,
                v = p?.discount?.planIds,
                R = nF(a, N, v, j, I),
                _ = nF(n, N, v, A, T),
                y = p?.discount.userUsageLimitInterval,
                P = p?.discount.userUsageLimit ?? 1,
                S = !l || R || _ || null == E ? null : (0, nw.Cj)(E, !1, r),
                D = !_ || m,
                O = (function (e) {
                    let { skuId: t, monthlyHasDiscount: i, isMonthlyPlanDisabled: s } = e;
                    return t !== tI.pe.TIER_2 ? null : i && !s ? tI.En[t] : tI.zE[t];
                })({ skuId: t, monthlyHasDiscount: _, isMonthlyPlanDisabled: m }),
                k = null == i || (i === n && m) ? O : i,
                L = [
                    {
                        value: a,
                        primaryText: e_.intl.string(e_.t["/Q4HRN"]),
                        primarySubText:
                            (R
                                ? nV({
                                      expectedUsageInterval: tI.Ff.YEAR,
                                      usageInterval: y,
                                      discountDuration: P,
                                      regularPrice: I,
                                      discountedPrice: j,
                                  })
                                : null) ?? S,
                        secondaryText: R ? j : I,
                        secondarySubText: R ? I : null,
                        badgeText: R ? C : null,
                        useGradientSelectedBorder: l && (d || R || D),
                        isDisabled: g,
                    },
                    {
                        value: n,
                        primaryText: e_.intl.string(e_.t.DKzs96),
                        primarySubText: _
                            ? nV({
                                  expectedUsageInterval: tI.Ff.MONTH,
                                  usageInterval: y,
                                  discountDuration: P,
                                  regularPrice: T,
                                  discountedPrice: A,
                              })
                            : null,
                        secondaryText: _ ? A : T,
                        secondarySubText: _ ? T : null,
                        badgeText: _ ? C : null,
                        useGradientSelectedBorder: l && (d || _),
                        isDisabled: g || m,
                    },
                ],
                U = k === a ? R : k === n && _;
            return { planRadioOptions: L, selectedPlanId: k, setSelectedPlanId: s, shouldSuppressDiscountCta: N && !U };
        })({ skuId: t }),
        A = (0, nv.r6)(),
        j = nz(t, A),
        b = j ? null : h,
        E = n ? "expressive" : "secondary",
        { buttonText: T } = (0, ny.A)({ subscriptionTier: t }),
        { subscribeButtonProps: I } = (0, n_.$)({
            subscriptionTier: t,
            variantOverride: E,
            buttonTextOverride: N ? T : void 0,
        }),
        C = (0, c.jsxs)(c.Fragment, {
            children: [
                (0, c.jsx)(Y.B, {
                    direction: "horizontal",
                    align: "center",
                    justify: "space-between",
                    gap: 8,
                    fullWidth: !0,
                    className: nW.MY,
                    children: (0, c.jsx)(eK.D, {
                        variant: "nitro-md",
                        color: l ? "text-strong" : "text-overlay-light",
                        className: nW.ck,
                        children: n ? e_.intl.string(e_.t.lG6a5x) : e_.intl.string(e_.t["t9uG/o"]),
                    }),
                }),
                (0, c.jsx)(Y.B, {
                    direction: "vertical",
                    gap: 0,
                    fullWidth: !0,
                    className: nW.qT,
                    children: n
                        ? (0, c.jsx)(nA.ZP, {
                              featureSet: nA.Nz.DEFAULT,
                              isApplicationHome: !0,
                              enablePremiumBrandRefresh: !0,
                              textVariant: a ? "body-sm/medium" : "body-md/medium",
                          })
                        : (0, c.jsx)(nA.nH, {
                              enablePremiumBrandRefresh: !0,
                              isApplicationHome: !0,
                              showEclairUploadLimit: !0,
                              textVariant: a ? "body-sm/medium" : "body-md/medium",
                          }),
                }),
                n && (0, c.jsx)(nP.K, {}),
            ],
        }),
        v = (0, c.jsxs)(Y.B, {
            direction: "vertical",
            gap: 0,
            fullWidth: !0,
            className: nW.Ux,
            children: [
                a ? (0, c.jsx)("div", { className: nW.zI, children: C }) : C,
                g
                    ? (0, c.jsx)("div", {
                          className: nW.qS,
                          role: "separator",
                          children: (0, c.jsx)(q.E, {
                              variant: "body-md/semibold",
                              color: "text-strong",
                              className: nW.ZV,
                              children: (function (e, t) {
                                  if (null == e || null == t) return null;
                                  switch (e) {
                                      case tI.WT.DAY:
                                          if (t % 7 == 0) return e_.intl.format(e_.t["1MYPH0"], { weeks: t / 7 });
                                          return e_.intl.format(e_.t.pYfIoO, { days: t });
                                      case tI.WT.MONTH:
                                          return e_.intl.format(e_.t["96hTLe"], { months: t });
                                      case tI.WT.YEAR:
                                          return e_.intl.format(e_.t.B0ZmdG, { years: t });
                                      default:
                                          return null;
                                  }
                              })(d.interval, d.intervalCount),
                          }),
                      })
                    : (0, c.jsx)("hr", { className: nW.yF }),
                (0, c.jsxs)("div", {
                    className: nW.qr,
                    children: [
                        (0, c.jsx)(nM, {
                            className: a ? nW.US : void 0,
                            planRadioOptions: p,
                            value: b ?? "",
                            disabled: j,
                            onChange: (e) => f(e.value),
                        }),
                        (0, c.jsx)(nK, {
                            skuId: t,
                            selectedPlanId: b,
                            subscribeButtonProps: I,
                            hasSubscriptionToResume: A,
                        }),
                    ],
                }),
            ],
        }),
        R = u()(nW.Nr, i, { [nW.Fw]: n });
    return n
        ? (0, c.jsxs)(nC.h, {
              color: "nitro-pink",
              className: R,
              children: [
                  !a &&
                      (0, c.jsx)("div", {
                          className: nW.kX,
                          "aria-hidden": !0,
                          children: (0, c.jsx)(nI, { alt: "", ariaHidden: !0, width: "100%", height: "auto" }),
                      }),
                  v,
              ],
          })
        : (0, c.jsx)("div", { className: R, children: v });
}
i(88001);
var nY = i(707328);
function nq(e) {
    let { className: t } = e,
        i = (0, si.q)((0, ss.Ay)()),
        s = nH(tI.pe.TIER_2),
        n = (0, x.bG)([S.default], () => S.default.getCurrentUser()),
        { avatarSrc: a, eventHandlers: l } = (0, ew.A)({ userId: n?.id, size: eD._3.SIZE_32, animateOnHover: !0 }),
        r = (0, x.bG)([nL.A], () => nL.A.get(tI.gD.PREMIUM_GROUP_MONTH)),
        o = e_.intl.string(e_.t["2pG5Ga"]),
        d = (0, c.jsx)(nR.A, {
            subscriptionTier: tI.pe.TIER_2,
            initialPlanId: tI.gD.PREMIUM_GROUP_MONTH,
            children: (e) => {
                let { onClick: t } = e;
                return (0, c.jsx)(J.$, {
                    size: "md",
                    fullWidth: !0,
                    icon: Z.NitroWheelIcon,
                    text: o,
                    variant: "secondary",
                    onClick: t,
                });
            },
        }),
        m = null;
    if (null != r)
        try {
            m = (0, el.sS)(r, s, !1, !1, !1);
        } catch {
            m = null;
        }
    return (0, c.jsx)("div", {
        className: u()(nW.Nr, t),
        children: (0, c.jsxs)(Y.B, {
            direction: "vertical",
            gap: 0,
            fullWidth: !0,
            className: nW.Ux,
            children: [
                (0, c.jsxs)(Y.B, {
                    direction: "horizontal",
                    align: "center",
                    justify: "space-between",
                    gap: 8,
                    fullWidth: !0,
                    className: nW.MY,
                    children: [
                        (0, c.jsx)(eK.D, {
                            variant: "nitro-md",
                            color: i ? "text-strong" : "text-overlay-light",
                            className: nW.ck,
                            children: e_.intl.string(nY.default.eSKiXk),
                        }),
                        null != n &&
                            (0, c.jsxs)(Y.B, {
                                direction: "horizontal",
                                align: "center",
                                gap: 0,
                                fullWidth: !1,
                                className: nW.DD,
                                "aria-hidden": !0,
                                children: [
                                    (0, c.jsx)("div", {
                                        className: nW.uA,
                                        children: (0, c.jsx)(eM.eu, {
                                            src: a,
                                            size: eD._3.SIZE_32,
                                            "aria-hidden": !0,
                                            ...l,
                                        }),
                                    }),
                                    (0, c.jsx)(Y.B, {
                                        direction: "horizontal",
                                        align: "center",
                                        justify: "center",
                                        gap: 0,
                                        fullWidth: !1,
                                        className: nW.VL,
                                        children: (0, c.jsxs)(q.E, {
                                            variant: "body-xs/semibold",
                                            color: "text-default",
                                            children: ["+", 5],
                                        }),
                                    }),
                                ],
                            }),
                    ],
                }),
                (0, c.jsx)(Y.B, {
                    direction: "vertical",
                    gap: 0,
                    fullWidth: !0,
                    className: nW.qT,
                    children: (0, c.jsx)(nA.Lg, { isApplicationHome: !0, textVariant: "body-md/medium" }),
                }),
                (0, c.jsx)("hr", { className: nW.yF }),
                (0, c.jsxs)("div", {
                    className: nW.qr,
                    children: [
                        (0, c.jsxs)("div", {
                            className: nW.ec,
                            children: [
                                (0, c.jsx)(q.E, {
                                    variant: "body-md/semibold",
                                    color: "text-strong",
                                    children: e_.intl.string(nY.default.SvSwga),
                                }),
                                null == m
                                    ? (0, c.jsx)(g.y, { type: g.y.Type.PULSING_ELLIPSIS })
                                    : (0, c.jsx)(q.E, {
                                          tag: "span",
                                          variant: "heading-lg/semibold",
                                          color: i ? "text-strong" : "text-overlay-light",
                                          children: m,
                                      }),
                            ],
                        }),
                        d,
                    ],
                }),
            ],
        }),
    });
}
function nZ(e) {
    let { innerRef: t, className: i, variant: s = "default" } = e,
        n = "settings" === s,
        { analyticsLocations: a } = (0, A.Ay)(N.A.PREMIUM_MARKETING_TIER_CARD),
        l = (0, nA.pw)(t),
        r = (0, nN.PA)(),
        o = !n && r,
        d = (0, x.bG)([$.Ay], () => $.Ay.useReducedMotion),
        m = { [nW.iR]: !d && !n };
    return (0, c.jsx)(A.f5, {
        value: a,
        children: (0, c.jsxs)(Y.B, {
            direction: "vertical",
            align: n ? "stretch" : "center",
            gap: 32,
            fullWidth: !0,
            className: u()(nW.oB, i, { [nW.W0]: n }),
            children: [
                (0, c.jsx)(eK.D, {
                    variant: n ? "heading-xl/semibold" : "nitro-md",
                    color: "text-strong",
                    className: nW.op,
                    children: e_.intl.string(e_.t.vLz3Zs),
                }),
                (0, c.jsxs)("div", {
                    ref: l,
                    className: u()(nW.kR, { [nW.BQ]: o }),
                    children: [
                        (0, c.jsx)(nX, { skuId: tI.pe.TIER_0, className: u()(nW.rz, m), variant: s }),
                        (0, c.jsx)(nX, { skuId: tI.pe.TIER_2, className: u()(nW.Rv, m), variant: s }),
                        o && (0, c.jsx)(nq, { className: u()(nW.zz, m) }),
                    ],
                }),
            ],
        }),
    });
}
var nJ = i(366010),
    nQ = i(303136);
let n$ = function (e) {
    let t,
        { className: i } = e,
        s = (0, tt.TM)(),
        n = (0, nJ.q)((0, ss.Ay)());
    return (
        (t = s
            ? n
                ? "https://cdn.discordapp.com/assets/content/06ad5b3e9274c7e75f135129da3141ef42681698d3c0cf79b8c83e8526c2064f.mov"
                : "https://cdn.discordapp.com/assets/content/e306e75bdcd95e261e8d501c2cc6674bf183ff83e53b8dcae4e7bfa98d15c273.mov"
            : n
              ? "https://cdn.discordapp.com/assets/content/2b403885861e2c1a8268fbdb8ba90a93b72fab9937dd1cdad47e68f814969dac.webm"
              : "https://cdn.discordapp.com/assets/content/5412744d944cb3bf22279ee7741dbdca87bd644fa128adcfd2d50ae56543d7c9.webm"),
        (0, c.jsx)("div", {
            className: i,
            children: (0, c.jsx)(
                nQ.A,
                {
                    fallbackImage: n
                        ? "https://cdn.discordapp.com/assets/content/6ddb7f92b6f26f24c70cc7bf84e11bb423378d47cd111866af3980b332bad336.png"
                        : "https://cdn.discordapp.com/assets/content/acbc696c59f02098ff0014edaf0ded799884a3fefed7f20bcdb6cf038bba0542.png",
                    children: (0, c.jsx)("source", { src: t }),
                },
                t,
            ),
        })
    );
};
var n0 = i(736455),
    n1 = i(352756);
let n2 = function (e) {
    let { isVisible: t, subscriptionTier: i, isEligibleForBogoPromotion: s, variant: n = "default" } = e,
        a = "settings" === n,
        l = (0, ts.z)({
            transform: t ? "translateY(-100%)" : "translateY(0%)",
            opacity: +!!t,
            config: { tension: 120, friction: 12 },
        }),
        r = { section: ef.JJy.MARKETING_FLOATING_CTA };
    return (0, c.jsx)(ti.animated.div, {
        className: u()(n1.iE, { [n1.W0]: a }),
        "aria-hidden": a ? !t : void 0,
        inert: a ? !t : void 0,
        style: l,
        "data-mtctest-ignore": "true",
        children: (0, c.jsxs)("div", {
            className: n1.UD,
            children: [
                (0, c.jsx)(eI.A, {
                    enableMarketingSubscribeCopyTest: !a,
                    size: "md",
                    subscriptionTier: i,
                    hasActivePromotion: !!s,
                    isPersistentCTA: !0,
                    premiumModalAnalyticsLocation: r,
                }),
                (0, c.jsx)(eT.A, { variant: "secondary", size: "md" }),
            ],
        }),
    });
};
var n3 = i(573710);
let n6 = function () {
    let e = (0, te.bG)([$.Ay], () => $.Ay.useReducedMotion);
    return (0, c.jsxs)(c.Fragment, {
        children: [
            (0, c.jsx)("div", {
                className: n3.BI,
                children: (0, c.jsx)(tr, {
                    scaleAnimationData: { startScale: 0.9, endScale: 1, duration: 3e3 },
                    yAxisAnimationData: { range: 20, duration: 4e3, path: ta.SINE },
                    animateXAxisWiggle: !0,
                    isMotionReduced: e,
                    children: (0, c.jsx)("img", {
                        src: "https://cdn.discordapp.com/assets/content/30b4235a9a15735cae3f814c3389942356e6138fe5651945028afff3b421202b.png",
                        alt: "",
                        className: n3.Q,
                    }),
                }),
            }),
            (0, c.jsx)(to, {
                isMotionReduced: e,
                boltContainerClassName: n3.nJ,
                carContainerClassName: n3.IN,
                hammerContainerClassName: n3.Gj,
                keyContainerClassName: n3.FV,
                starContainerClassName: n3.E1,
                boltAssetClassName: n3.j7,
                carAssetClassName: n3.or,
                hammerAssetClassName: n3.Wv,
                keyAssetClassName: n3.rs,
                starAssetClassName: n3.OY,
            }),
        ],
    });
};
var n5 = i(989756);
function n8(e) {
    let { ref: t, ...i } = e,
        { analyticsLocations: s } = (0, A.Ay)(N.A.PREMIUM_MARKETING_FOOTER_CTA);
    return (0, c.jsx)(A.f5, {
        value: s,
        children: (0, c.jsx)("div", {
            ref: t,
            className: n5.kL,
            children: (0, c.jsxs)("div", {
                className: n5.hQ,
                children: [
                    (0, c.jsx)(n6, {}),
                    (0, c.jsx)(eK.D, {
                        variant: "nitro-md",
                        color: "text-strong",
                        className: n5.RH,
                        children: e_.intl.string(e_.t.lEw32m),
                    }),
                ],
            }),
        }),
    });
}
n8.displayName = "PremiumMarketingFooter";
var n7 = i(939249);
let n9 = function (e) {
    let { navBarSections: t, activeSectionId: i } = e,
        s = {
            [n0.k.HOME]: e_.intl.string(e_.t.uGRXjS),
            [n0.k.WHATS_NEW]: e_.intl.string(e_.t["mfcR/v"]),
            [n0.k.BEST_OF_NITRO]: e_.intl.string(e_.t.xQKkE8),
            [n0.k.PLANS]: e_.intl.string(e_.t.wyNMnm),
            [n0.k.COMPARE]: e_.intl.string(e_.t.pwD7If),
        },
        n = (0, x.bG)([S.default], () => S.default.getCurrentUser()),
        a = Object.values(t).sort((e, t) => e.order - t.order);
    return (0, c.jsx)(t6.A, {
        className: t7.TQ,
        transparent: !0,
        children: (0, c.jsxs)("div", {
            className: t7.Wc,
            children: [
                (0, c.jsxs)("div", {
                    className: t7.wG,
                    children: [
                        (0, c.jsx)(Z.NitroWheelIcon, { className: t7.nE, colorClass: t7.oG }),
                        (0, c.jsx)("div", {
                            className: t7.zc,
                            role: "tablist",
                            "aria-label": e_.intl.string(e_.t.O9MiXY),
                            children: a.map((e) => {
                                let t = i === e.id,
                                    n = s[e.id];
                                return (0, c.jsxs)(
                                    n7.D,
                                    {
                                        role: "tab",
                                        "aria-selected": t,
                                        className: t7.S0,
                                        onClick: e.scrollToSection,
                                        children: [
                                            (0, c.jsx)(q.E, {
                                                variant: "body-sm/medium",
                                                color: "text-strong",
                                                children: n,
                                            }),
                                            t && (0, c.jsx)("div", { className: t7.W0 }),
                                        ],
                                    },
                                    n,
                                );
                            }),
                        }),
                    ],
                }),
                (0, c.jsxs)("div", {
                    className: t7.MQ,
                    children: [
                        null != n && (0, c.jsx)(t8.l, { size: "sm", location: N.A.PREMIUM_WISHLIST_MARKETING_PAGE }),
                        (0, c.jsx)(eT.A, { size: "sm", variant: "overlay-secondary" }),
                    ],
                }),
            ],
        }),
    });
};
var n4 = i(713271),
    ae = i(704333),
    at = i(414499),
    ai = i(597770),
    as = i(500060),
    an = i(866665),
    aa = i(406860),
    al = i(870975),
    ar = i(698834);
function ac() {
    let { sectionRef: e, handleVisibilityChange: t } = (0, aa.A)({ boxType: io.$, thirdPartyPartner: "xbox" }),
        i = [
            { icon: ae.ServerGridIcon, text: e_.intl.string(im.default.MUypiB) },
            { icon: at.CloudIcon, text: e_.intl.string(im.default.ec5Rdd) },
            { icon: ai.GiftIcon, text: e_.intl.string(im.default["9t2CzW"]), tooltip: im.default.AyECej },
            { icon: as.ScreenStreamIcon, text: e_.intl.string(im.default.R7YJAY) },
        ];
    return (0, c.jsx)(U.L, {
        innerRef: e,
        onChange: t,
        threshold: 0.5,
        children: (0, c.jsx)("div", {
            ref: e,
            className: ar.iE,
            children: (0, c.jsxs)("div", {
                className: ar.Nr,
                children: [
                    (0, c.jsxs)("div", {
                        className: ar.j,
                        children: [
                            (0, c.jsx)("div", { className: ar._g }),
                            (0, c.jsx)("div", { className: ar.$h }),
                            (0, c.jsx)("div", { className: ar.Rv }),
                            (0, c.jsx)("div", { className: ar.Lw }),
                        ],
                    }),
                    (0, c.jsxs)("div", {
                        className: ar.CT,
                        children: [
                            (0, c.jsxs)("div", {
                                className: ar.Qs,
                                children: [
                                    (0, c.jsxs)("div", {
                                        children: [
                                            (0, c.jsx)(eK.D, {
                                                variant: "heading-xxl/semibold",
                                                color: "text-strong",
                                                className: ar.R_,
                                                children: e_.intl.string(im.default.rkt1aw),
                                            }),
                                            (0, c.jsxs)("div", {
                                                children: [
                                                    i.map((e) => {
                                                        let { icon: t, text: i, tooltip: s } = e;
                                                        return (0, c.jsxs)(
                                                            "div",
                                                            {
                                                                className: ar.yf,
                                                                children: [
                                                                    (0, c.jsx)(t, {
                                                                        size: "sm",
                                                                        color: "var(--icon-strong)",
                                                                    }),
                                                                    (0, c.jsx)(q.E, {
                                                                        variant: "body-md/medium",
                                                                        color: "text-strong",
                                                                        children: i,
                                                                    }),
                                                                    null != s &&
                                                                        (0, c.jsx)("div", {
                                                                            className: ar.Jn,
                                                                            children: (0, c.jsx)(an.m, {
                                                                                text: e_.intl.string(s),
                                                                                position: "top",
                                                                                children: (0, c.jsx)(
                                                                                    ii.CircleInformationIcon,
                                                                                    {
                                                                                        size: "xxs",
                                                                                        color: "var(--icon-default)",
                                                                                    },
                                                                                ),
                                                                            }),
                                                                        }),
                                                                ],
                                                            },
                                                            i,
                                                        );
                                                    }),
                                                    (0, c.jsx)("div", {
                                                        className: ar.xF,
                                                        children: (0, c.jsx)(eI.A, {
                                                            variantOverride: "secondary",
                                                            size: "md",
                                                            subscriptionTier: tI.pe.TIER_2,
                                                        }),
                                                    }),
                                                ],
                                            }),
                                        ],
                                    }),
                                    (0, c.jsx)("div", {
                                        className: ar.WE,
                                        children: (0, c.jsx)(q.E, {
                                            variant: "body-xs/medium",
                                            color: "text-link",
                                            children: e_.intl.format(im.default.KDKdWi, { termsLink: (0, al.xA)() }),
                                        }),
                                    }),
                                ],
                            }),
                            (0, c.jsx)("div", {
                                className: ar.r1,
                                children: (0, c.jsx)("img", {
                                    className: ar.wm,
                                    src: "https://cdn.discordapp.com/assets/content/183a222feae2555e7a057002bbcae445e70efa78fb204d353c9c93b4a1f210d4.png",
                                    alt: "Xbox Game Pass",
                                }),
                            }),
                        ],
                    }),
                ],
            }),
        }),
    });
}
var ao = i(65154),
    ad = i(805573),
    au = i(257920),
    am = i(382702),
    ax = i(763180);
function ag() {
    let { trackViewed: e, trackInteracted: t } = (0, ad.r)(
        tI.e.AUTOCLIPS_EA_NITRO_MARKETING_CARD_UPSELL,
        N.A.CLIPS_EA_NITRO_MARKETING_CARD,
    );
    return (
        o.useEffect(() => e(), [e]),
        (0, c.jsxs)("div", {
            className: am.Nr,
            children: [
                (0, c.jsxs)("div", {
                    className: am.pq,
                    children: [
                        (0, c.jsxs)("div", {
                            className: am.Z,
                            children: [
                                (0, c.jsx)("div", {
                                    children: (0, c.jsx)(eh.E, {
                                        type: "early_access",
                                        variant: "expressive",
                                        icon: Z.NitroWheelIcon,
                                    }),
                                }),
                                (0, c.jsx)(eK.D, {
                                    variant: "heading-xxl/semibold",
                                    color: "text-strong",
                                    children: e_.intl.string(sF.default.MtIbFp),
                                }),
                                (0, c.jsx)(q.E, {
                                    variant: "body-md/normal",
                                    color: "text-subtle",
                                    children: e_.intl.string(sF.default.hXM4Ae),
                                }),
                            ],
                        }),
                        (0, c.jsx)(J.$, {
                            variant: "secondary",
                            size: "md",
                            icon: ao.CirclePlayIcon,
                            text: e_.intl.string(sF.default.wNHvBT),
                            onClick: function () {
                                (t("watch_video"), (0, au.z)("ClipsEarlyAccessCard"));
                            },
                        }),
                    ],
                }),
                (0, c.jsx)("div", {
                    className: am.LY,
                    children: (0, c.jsx)("img", { className: am.ot, src: ax.A, alt: "", "aria-hidden": !0 }),
                }),
            ],
        })
    );
}
var ap = i(734066),
    ah = i(750338),
    af = i(395742),
    aN = i(505051);
function aA(e) {
    let {
        className: t,
        boxLayout: i,
        title: s,
        shouldLoadVideo: n,
        isReducedMotion: a,
        startLeftAligned: l = !1,
        highlightBento: r,
    } = e;
    return (0, c.jsxs)("div", {
        className: u()(aN.boxBackdrop, t),
        children: [
            (0, c.jsx)(eK.D, {
                className: aN.bentoSectionHeader,
                variant: "nitro-md",
                color: "text-strong",
                children: s,
            }),
            null != r && (0, c.jsx)("div", { className: aN.highlightBento, children: r }),
            (0, c.jsx)("div", {
                className: aN.bentoBoxesGrid,
                children: i.flatMap((e, t) => {
                    let i;
                    switch (e.length) {
                        case 3:
                            i = af.A0.SMALL;
                            break;
                        case 2:
                            i = af.A0.MEDIUM;
                            break;
                        default:
                            i = af.A0.LARGE;
                    }
                    return e.map((e) =>
                        (0, c.jsx)(
                            ah.A,
                            { index: t + +!!l, ...e, size: i, shouldLoadVideo: n, isReducedMotion: a },
                            e.name,
                        ),
                    );
                }),
            }),
        ],
    });
}
let aj = o.memo(function (e) {
        let t,
            i = (0, ie.b)("premium_marketing_bento"),
            s = (0, iD.m)({ location: "premium_marketing_bento" }),
            n = i && !s,
            { whatsNewBoxes: a } = (0, af.Ay)(n),
            l = ((t = (0, ap.Vl)()), (0, sU.H)("autoclips_ea:nitro_marketing_card", !t));
        return (0, c.jsx)(aA, {
            boxLayout: a,
            title: e_.intl.string(e_.t.LRmNAl),
            startLeftAligned: !0,
            highlightBento:
                l || n
                    ? (0, c.jsxs)(c.Fragment, { children: [l && (0, c.jsx)(ag, {}), n && (0, c.jsx)(ac, {})] })
                    : null,
            ...e,
        });
    }),
    ab = o.memo(function (e) {
        let { bestOfBoxes: t } = (0, af.Ay)();
        return (0, c.jsx)(aA, { boxLayout: t, title: e_.intl.string(e_.t.EnzW2H), startLeftAligned: !0, ...e });
    }),
    aE = (0, sJ.mj)({
        kind: "user",
        name: "2026-07-onyx",
        defaultConfig: { enabled: !1 },
        variations: { 0: { enabled: !1 }, 1: { enabled: !0 } },
    });
var aT = i(236834),
    aI = i(540504);
function aC(e) {
    let { referrer: t } = e,
        { avatarSrc: i, eventHandlers: s } = (0, ew.A)({ userId: t?.id, size: eD._3.SIZE_24, animateOnHover: !0 });
    return (0, c.jsx)("div", {
        className: aI.$6,
        children: (0, c.jsxs)("div", {
            className: aI.sc,
            children: [
                (0, c.jsx)("div", {
                    className: aI.kR,
                    children: (0, c.jsx)(eM.eu, { src: i, "aria-label": t.username, size: eD._3.SIZE_32, ...s }),
                }),
                (0, c.jsx)(eK.D, {
                    variant: "heading-xs/medium",
                    className: aI.FS,
                    color: "text-strong",
                    children: e_.intl.format(e_.t.IqxblS, {
                        username: null != t.globalName ? t.globalName : t.username,
                    }),
                }),
            ],
        }),
    });
}
var av = i(579245),
    aR = i(369805);
let a_ = function (e) {
    let { isSettings: t = !1 } = e,
        i = (0, eu.V)(),
        s = (0, aR.A)(),
        n = !t && null != i && null != s,
        a = eo.R.useConfig({ location: "nitro_marketing_trial_badge" }, { autoTrackExposure: n });
    return null == s ? null : n && a ? (0, c.jsx)(eN, { text: s }) : (0, c.jsx)(ej, { text: s });
};
function ay() {
    let e = (0, x.bG)([nL.A], () => nL.A.getForSkuAndInterval((0, el.mH)(tI.pe.TIER_0), tI.WT.MONTH));
    return null != e ? (0, el.sS)(e) : "\u2026";
}
var aP = i(508556);
let aS = function (e) {
    let { containerVisibilityPercentage: t, variant: i = "default" } = e,
        s = "settings" === i,
        n = (0, te.bG)([$.Ay], () => $.Ay.useReducedMotion),
        a = (0, tt.TM)();
    return (0, c.jsxs)("div", {
        "aria-hidden": !0,
        className: u()(aP.YU, { [aP.W0]: s }),
        children: [
            (0, c.jsx)(tx, {
                supportHEVCAlpha: a,
                isMotionReduced: n,
                containerVisibilityPercentage: t,
                containerClassName: aP.wG,
                assetClassName: aP.lu,
                variant: i,
            }),
            (0, c.jsx)(to, {
                isMotionReduced: n,
                containerVisibilityPercentage: t,
                boltContainerClassName: aP.nJ,
                carContainerClassName: aP.IN,
                hammerContainerClassName: aP.Gj,
                keyContainerClassName: aP.FV,
                starContainerClassName: aP.E1,
                boltAssetClassName: aP.j7,
                carAssetClassName: aP.or,
                hammerAssetClassName: aP.Wv,
                keyAssetClassName: aP.rs,
                starAssetClassName: aP.OY,
                animateStar: !s,
            }),
        ],
    });
};
var aD = i(14057);
let aM = o.memo(function (e) {
    let { className: t, subscriptionTier: i, isEligibleForBogoPromotion: s, ref: n, variant: a = "default" } = e,
        l = "settings" === a,
        { analyticsLocations: r } = (0, A.Ay)(N.A.PREMIUM_MARKETING_HERO_CTA),
        o = ay(),
        d = aE.useConfig({ location: "PremiumBrandRefreshMarketingHeroHeading" }).enabled,
        m = (0, aT.A)(),
        g = null != m,
        { visibilityPercentageRef: p, visibilityPercentage: h } = eg(!(0, x.bG)([$.Ay], () => $.Ay.useReducedMotion)),
        f = (0, np.b)(),
        j = !g && f.length > 0,
        b = (0, em.uF)(K.oW.MARKETING_PAGE_BANNER),
        E = null != b,
        T = (0, nU.ar)() && !E,
        I = (0, ed.O)(),
        C = (null != I && tI.U4.includes(I.discountId)) || E;
    return (0, c.jsx)(A.f5, {
        value: r,
        children: (0, c.jsxs)("div", {
            ref: n,
            className: u()(aD.kL, t, { [aD.W0]: l }),
            "data-testid": "marketing-page-hero-header",
            children: [
                l && (0, c.jsx)(n$, { className: aD.kv }),
                (0, c.jsx)("div", {
                    ref: p,
                    children: (0, c.jsxs)("div", {
                        className: aD.hQ,
                        children: [
                            (0, c.jsx)(aS, { containerVisibilityPercentage: h, variant: a }),
                            T && (0, c.jsx)(a_, { isSettings: l }),
                            (0, c.jsx)("div", {
                                className: aD.s8,
                                children: (0, c.jsx)(ez.F, {
                                    forceLevel: 1,
                                    children: (0, c.jsx)(eK.D, {
                                        variant: "nitro-md",
                                        color: "text-strong",
                                        className: l ? void 0 : aD.wx,
                                        children: e_.intl.string(e_.t.YCZldK),
                                    }),
                                }),
                            }),
                            (0, c.jsxs)("div", {
                                className: aD.rf,
                                children: [
                                    g &&
                                        (0, c.jsx)("div", {
                                            className: aD.eZ,
                                            children: (0, c.jsx)(aC, { referrer: m }),
                                        }),
                                    j &&
                                        (0, c.jsx)("div", {
                                            className: aD.Qn,
                                            children: (0, c.jsx)(av.A, {
                                                textColor: "text-strong",
                                                smallerText: !1,
                                                isApplicationHome: !0,
                                                enablePremiumBrandRefresh: !0,
                                            }),
                                        }),
                                    (0, c.jsxs)("div", {
                                        className: T ? aD.es : aD.UJ,
                                        children: [
                                            (0, c.jsx)(eI.A, {
                                                enableMarketingSubscribeCopyTest: !l,
                                                size: "md",
                                                fullWidth: T,
                                                hasActivePromotion: !!s,
                                                subscriptionTier: C && null == i ? tI.pe.NONE : i,
                                                buttonTextOverride: C ? e_.intl.string(e_.t["2pG5Ga"]) : void 0,
                                            }),
                                            !T && (0, c.jsx)(eT.A, { variant: "secondary", size: "md" }),
                                        ],
                                    }),
                                    (0, c.jsx)("div", {
                                        className: aD.iQ,
                                        children: (0, c.jsx)(q.E, {
                                            color: "text-muted",
                                            variant: "body-xs/medium",
                                            children: d
                                                ? e_.intl.string(e_.t.jHqrJW)
                                                : e_.intl.format(e_.t.kt9wxs, { cheapestMonthlyPrice: o }),
                                        }),
                                    }),
                                    E &&
                                        (0, c.jsx)(eb.x, {
                                            componentId: b.id,
                                            componentType: b.componentType,
                                            promotionId: b.promotionId,
                                            promotionBannerMarketingComponentFields: b.surface,
                                        }),
                                ],
                            }),
                        ],
                    }),
                }),
            ],
        }),
    });
});
var aO = i(812537);
let ak = function (e) {
    let { scrollOffset: t } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : { scrollOffset: 60 },
        i = (0, o.useCallback)(
            (e) => {
                let i = r.current[e];
                null != i &&
                    ((i.style.scrollMarginTop = `${t}px`), i.scrollIntoView({ behavior: "smooth", block: "start" }));
            },
            [t],
        ),
        [s, n] = (0, o.useState)(Object.fromEntries(e.map((e) => [e, !1]))),
        [a, l] = (0, o.useState)(e[0]);
    (0, o.useEffect)(() => {
        let e = Object.keys(s).filter((e) => s[e]);
        e.length > 0 && l(e[0]);
    }, [s]);
    let r = (0, o.useRef)({});
    return (
        (0, o.useEffect)(() => {
            let e = new IntersectionObserver((e) => {
                e.forEach((e) => {
                    n((t) => ({ ...t, [e.target.id]: e.isIntersecting }));
                });
            });
            return (
                Object.values(r.current).forEach((t) => {
                    null != t && e.observe(t);
                }),
                () => e.disconnect()
            );
        }, []),
        {
            navBarSections: (0, o.useMemo)(
                () =>
                    e.reduce(
                        (e, t, s) => (
                            (e[t] = {
                                id: t,
                                ref: (e) => {
                                    ((r.current[t] = e), null != e && (e.id = t));
                                },
                                scrollToSection: () => i(t),
                                order: s,
                            }),
                            e
                        ),
                        {},
                    ),
                [e, i],
            ),
            activeSectionId: a,
            setActiveSectionId: l,
        }
    );
};
var aL = i(818348),
    aU = i(773188);
let aw = () => {
    let e = (0, m.zy)();
    (0, R.P)(v);
    let t = o.useRef(null),
        i = o.useRef(null),
        s = o.useRef(null),
        n = o.useRef(null),
        a = o.useRef(null),
        l = o.useRef(null),
        r = (0, x.bG)([$.Ay], () => $.Ay.useReducedMotion),
        [d, g] = o.useState(!1),
        [p, h] = o.useState(!1),
        [f, j] = o.useState(!1),
        [b, E] = o.useState(!1),
        T = (0, x.bG)([M.A], () => M.A.getPremiumTypeSubscription()),
        I = null != T ? (0, el.EL)(T) : null,
        C = null != I ? el.Ay.getSkuIdForPlan(I.planId) : null,
        _ = null !== C && C !== tI.pe.TIER_2 ? tI.pe.TIER_2 : null,
        { analyticsLocations: y } = (0, A.Ay)(N.A.PREMIUM_MARKETING);
    o.useEffect(() => {
        E(!0);
    }, []);
    let { shouldShowBonusOrbsUX: P } = (0, sh.lk)(sT.rE.NITRO_HOME_MARKETING),
        S = P ? n4.N.ORB_MULTIPLIER : null,
        D = o.useMemo(() => {
            let t = new URLSearchParams(e.search).get(nm.x);
            return "orbs" === t
                ? S
                : t === n4.N.THREE_P_PROMOTIONS
                  ? n4.N.THREE_P_PROMOTIONS
                  : t === n4.N.YOUTUBE
                    ? n4.N.YOUTUBE
                    : t === n0.k.PLANS
                      ? n0.k.PLANS
                      : null;
        }, [e.search, S]);
    nu(D ?? "", null != D);
    let { navBarSections: k, activeSectionId: L } = ak([
            n0.k.HOME,
            n0.k.WHATS_NEW,
            n0.k.BEST_OF_NITRO,
            n0.k.PLANS,
            n0.k.COMPARE,
        ]),
        { home: G, whatsNew: B, bestOfNitro: H, plans: F, compare: V } = k,
        W = (0, c.jsxs)("div", {
            ref: i,
            className: u()(aU.kL, aU.Gd, aU.iI, { [aU.Hq]: !r }),
            "data-cy": "tier-0-marketing-page",
            children: [
                (0, c.jsx)(n$, { className: aU.yH }),
                (0, c.jsx)(n9, { navBarSections: k, activeSectionId: L }),
                (0, c.jsxs)("div", {
                    className: aU.Qr,
                    children: [
                        (0, c.jsx)("div", {
                            className: aU.qY,
                            ref: G.ref,
                            children: (0, c.jsx)(U.L, {
                                innerRef: n,
                                onChange: (e) => g(e),
                                threshold: 0,
                                active: !0,
                                children: (0, c.jsx)(aM, { ref: n, subscriptionTier: _ }),
                            }),
                        }),
                        (0, c.jsx)("div", {
                            className: aU.So,
                            ref: B.ref,
                            children: (0, c.jsx)(aj, { shouldLoadVideo: b, isReducedMotion: r }),
                        }),
                        (0, c.jsx)("div", {
                            className: aU.KQ,
                            ref: H.ref,
                            children: (0, c.jsx)(ab, { shouldLoadVideo: b, isReducedMotion: r }),
                        }),
                        (0, c.jsx)("div", {
                            className: aU.qc,
                            ref: F.ref,
                            children: (0, c.jsx)(U.L, {
                                innerRef: s,
                                onChange: (e) => h(e),
                                threshold: 0.1,
                                active: !0,
                                children: (0, c.jsx)(nZ, { innerRef: s }),
                            }),
                        }),
                        (0, c.jsx)("div", { className: aU.aC, ref: V.ref, children: (0, c.jsx)(aO.A, {}) }),
                    ],
                }),
                (0, c.jsx)(U.L, {
                    innerRef: a,
                    onChange: (e) => {
                        e &&
                            !f &&
                            (O.default.track(ef.HAw.PREMIUM_MARKETING_SURFACE_REACHED_BOTTOM, { location_stack: y }),
                            j(!0));
                    },
                    children: (0, c.jsx)("div", { ref: a, className: aU._Z }),
                }),
                (0, c.jsx)(n8, { ref: l }),
                (0, c.jsx)(n2, { isVisible: !d && !p && b, subscriptionTier: _ }),
                (0, c.jsx)(n$, { className: aU.MF }),
            ],
        });
    return (0, c.jsx)(ep.N, {
        theme: aL.NJ.DARK,
        children: (e) => (0, c.jsx)(w.Gt, { className: u()(aU.XG, e), ref: t, children: W }),
    });
};
var aG = i(862482),
    aB = i(300349),
    aH = i(106512),
    aF = i(662367),
    aV = i(374403),
    aW = i(396375),
    az = i(900797),
    aK = i(847374),
    aX = i(614268);
function aY(e) {
    let { className: t } = e;
    return (0, c.jsx)("div", {
        className: u()(aX.i, t),
        children: (0, c.jsx)(eh.E, { type: "early_access", variant: "premium" }),
    });
}
var aq = i(536071);
let aZ = "/assets/5b4fec8511c3676a.svg",
    aJ = "/assets/0838bda6ecd20d91.svg";
function aQ(e, t, i) {
    return (0, si.M)(e) ? t : i;
}
var a$ = i(872461);
function a0(e) {
    let { isShowingAll: t, onClick: i } = e;
    return (0, c.jsxs)(n7.D, {
        onClick: i,
        className: a$.customButton,
        children: [
            t ? e_.intl.string(e_.t.maZaN3) : e_.intl.string(e_.t["37C26f"]),
            t
                ? (0, c.jsx)(az.ChevronSmallUpIcon, { size: "md", color: "currentColor", className: a$.arrow })
                : (0, c.jsx)(aK.ChevronSmallDownIcon, { size: "md", color: "currentColor", className: a$.arrow }),
        ],
    });
}
function a1(e) {
    let {
            title: t,
            description: i,
            className: s,
            imageSource: n,
            imageClassName: a,
            titleBadge: l,
            isNew: r = !1,
            isEarlyAccess: o = !1,
            variant: d = "default",
        } = e,
        { analyticsLocations: m } = (0, A.Ay)(N.A.PREMIUM_MARKETING_PERK_CARD),
        x = (0, c.jsx)("img", { src: n, alt: "", className: u()(a, a$.perksCardArt) }),
        g = "settings" === d;
    return (0, c.jsx)(A.f5, {
        value: m,
        children: (0, c.jsxs)("div", {
            className: u()(a$.perkCard, s, { [a$.settingsCard]: g }),
            children: [
                r ? (0, c.jsx)(aq.A, { className: a$.perkCardNewBadge }) : null,
                o ? (0, c.jsx)(aY, { className: a$.perkCardEarlyAccessBadge }) : null,
                g
                    ? (0, c.jsx)(Y.B, {
                          direction: "horizontal",
                          align: "center",
                          justify: "center",
                          gap: 0,
                          padding: 24,
                          className: a$.settingsArt,
                          children: x,
                      })
                    : x,
                (0, c.jsxs)("div", {
                    className: g ? a$.settingsText : void 0,
                    children: [
                        (0, c.jsxs)(eK.D, {
                            variant: g ? "heading-sm/semibold" : "heading-lg/semibold",
                            className: a$.perkCardHeading,
                            children: [t, " ", l],
                        }),
                        (0, c.jsx)(q.E, {
                            variant: g ? "body-xs/normal" : "body-sm/normal",
                            color: g ? "text-muted" : void 0,
                            lineClamp: g ? 1 : void 0,
                            className: a$.perkCardDescription,
                            children: "function" == typeof i ? i(m) : i,
                        }),
                    ],
                }),
            ],
        }),
    });
}
let a2 = function (e) {
    let { className: t, isSubscriberNitroHome: i = !1 } = e,
        [s, n] = o.useState(!1),
        a = (function (e) {
            let { styles: t } = e,
                i = (0, ss.Ay)(),
                s = (0, te.bG)([S.default], () => {
                    let e = S.default.getCurrentUser();
                    return el.Ay.canUsePremiumProfileCustomization(e);
                }),
                n = (0, el.EJ)(tI.PremiumTypes.TIER_2, { useSpace: !1 });
            return {
                badge: {
                    title: e_.intl.string(e_.t.SS87rQ),
                    description: e_.intl.string(e_.t.oD6CRr),
                    imageSource: "/assets/70e295f6158d848f.png",
                    imageClassName: t.badgeImage,
                },
                badgeAlt: {
                    title: e_.intl.string(e_.t["5cYMu0"]),
                    description: e_.intl.string(e_.t.vxk9va),
                    imageSource: aQ(i, "/assets/42e77ef3b6c4c1bb.svg", "/assets/ab48ff2bd2dce6a1.svg"),
                    imageClassName: t.badgeNewImage,
                },
                clientThemes: {
                    title: e_.intl.string(e_.t["/xvEMy"]),
                    description: e_.intl.string(e_.t.HKWdjj),
                    className: t.clientThemesCard,
                    imageSource: "/assets/37e0853800afb796.svg",
                    imageClassName: t.clientThemesImage,
                },
                customAppIcons: {
                    title: e_.intl.string(e_.t.OuItFi),
                    description: e_.intl.string(e_.t.mPyrE6),
                    imageSource:
                        "https://cdn.discordapp.com/assets/content/bca160c31fc5390dd2b41d90060edcc912a45f6ab3beab44ea79e16bf1f6530f.png",
                    imageClassName: t.customAppIconImage,
                },
                emoji: {
                    title: e_.intl.string(e_.t["R2IV/Q"]),
                    description: e_.intl.string(e_.t.R5Xag2),
                    imageSource: "/assets/d8edaaf5cb32248f.svg",
                    imageClassName: t.emojiImage,
                },
                guildProfile: {
                    title: e_.intl.string(e_.t.lKDhhJ),
                    description: () =>
                        s
                            ? e_.intl.formatToPlainString(e_.t.aj1pfZ, { onCheckItOutClick: () => {} })
                            : e_.intl.formatToPlainString(e_.t.d2oYS8, { onTryItOutClick: () => {} }),
                    imageSource: "/assets/e1b6b45be1ce4b03.png",
                    imageClassName: t.perGuildProfilesImage,
                },
                longerMessages: {
                    title: e_.intl.string(e_.t.BUScid),
                    description: e_.intl.string(e_.t.vN6XpQ),
                    imageSource: aQ(i, "/assets/dd2088e61de76ba7.svg", "/assets/62b63638a6645137.svg"),
                    imageClassName: t.longerMessagesImage,
                },
                moreGuilds: {
                    title: e_.intl.string(e_.t.Bv8Pfk),
                    description: e_.intl.string(e_.t.JMfaTU),
                    imageSource: aQ(i, "/assets/587c08f512a71514.png", "/assets/3308a5a697922299.svg"),
                    imageClassName: t.moreGuildsImage,
                },
                moreGuildsAlt: {
                    title: e_.intl.string(e_.t.Bv8Pfk),
                    description: e_.intl.string(e_.t.JMfaTU),
                    imageSource: aQ(i, "/assets/f1d357c6741d62c3.svg", "/assets/8568e72f2b535d2f.svg"),
                    imageClassName: t.moreGuildsAltImage,
                },
                soundboard: {
                    title: e_.intl.string(e_.t["lGcW+c"]),
                    description: e_.intl.string(e_.t["/fDyO+"]),
                    imageSource: aQ(i, "/assets/bd6751720573fb38.svg", "/assets/c292e42489e70696.svg"),
                    imageClassName: t.soundboardImage,
                },
                stickers: {
                    title: e_.intl.string(e_.t["1c+xwT"]),
                    description: e_.intl.string(e_.t.hJG8ZN),
                    imageSource: aQ(i, aJ, aZ),
                    imageClassName: t.stickersImage,
                },
                stickersBurst: {
                    title: e_.intl.string(e_.t.tzdIwI),
                    description: e_.intl.string(e_.t.hJG8ZN),
                    imageSource: aQ(i, aJ, aZ),
                    imageClassName: t.stickersImage,
                },
                stickersPremiumPerk: {
                    title: e_.intl.string(e_.t.tzdIwI),
                    description: e_.intl.string(e_.t.hJG8ZN),
                    imageSource: aQ(i, aJ, aZ),
                    imageClassName: t.stickersImage,
                },
                streaming: {
                    title: e_.intl.string(e_.t.RSXQYO),
                    description: e_.intl.string(e_.t.ymCPxp),
                    imageSource: "/assets/3bcdc01b26c7f691.svg",
                    imageClassName: t.streamingImage,
                },
                superReactions: {
                    title: e_.intl.string(e_.t["uZt5q/"]),
                    description: e_.intl.string(e_.t.ZK3ZoX),
                    imageSource: aQ(i, "/assets/99b308eabe7fcfd2.svg", "/assets/fa48f6b36050a179.svg"),
                    imageClassName: t.superReactionsImage,
                },
                upload: {
                    title: e_.intl.formatToPlainString(e_.t.jqhAdL, { premiumMaxSize: n }),
                    description: e_.intl.formatToPlainString(e_.t["HI+cfm"], { premiumMaxSize: n }),
                    imageSource: "/assets/010eae6a6dbacc63.svg",
                    imageClassName: t.uploadImage,
                },
                videoBackground: {
                    title: e_.intl.string(e_.t.NaGpTf),
                    description: e_.intl.string(e_.t["A8O/Qw"]),
                    imageSource: aQ(i, s4, ne),
                    imageClassName: t.videoBackgroundImage,
                },
            };
        })({ styles: a$ }),
        l = (0, te.bG)([$.Ay], () => $.Ay.useReducedMotion),
        { analyticsLocations: r } = (0, A.Ay)();
    return (0, c.jsxs)("div", {
        className: u()(a$.perksContainer, t, {
            [a$.partiallyHidden]: i && !s,
            [a$.subscriberNitroHome]: i,
            [a$.reducedMotion]: l,
        }),
        children: [
            (0, c.jsx)(eK.D, {
                variant: "heading-xxl/semibold",
                className: a$.perksTitle,
                children: i ? e_.intl.string(e_.t.QX14gI) : e_.intl.string(e_.t.RGadQR),
            }),
            (0, c.jsx)("div", {
                className: u()(a$.perkCardContainer, { [a$.perkCardContainerExpanded]: s }),
                children: [
                    "emoji",
                    "streaming",
                    "upload",
                    "customAppIcons",
                    "soundboard",
                    "videoBackground",
                    "superReactions",
                    "stickersPremiumPerk",
                    "badgeAlt",
                ].map((e) => {
                    let t = a[e];
                    return null != t && (0, c.jsx)(a1, { ...t }, e);
                }),
            }),
            i &&
                (0, c.jsxs)(c.Fragment, {
                    children: [
                        (0, c.jsx)("div", {
                            className: u()({ [a$.sizeGizmo]: !s, [a$.sizeGizmoExpanded]: s }),
                            children: (0, c.jsx)(a0, {
                                onClick: function () {
                                    (O.default.track(ef.HAw.PREMIUM_MARKETING_PERKS_SEE_ALL_CLICKED, {
                                        location_stack: r,
                                        was_expanded: s,
                                    }),
                                        n(!s));
                                },
                                isShowingAll: s,
                            }),
                        }),
                        (0, c.jsx)("div", { className: u()(a$.cover, { [a$.hidden]: s }) }),
                    ],
                }),
        ],
    });
};
var a3 = i(615939),
    a6 = i(345394);
let a5 = o.memo(function (e) {
    let { className: t } = e,
        i = [
            {
                id: ir.MORE_EMOJIS_CARD_ID,
                title: e_.intl.string(e_.t["R2IV/Q"]),
                description: e_.intl.string(e_.t.DRMecB),
                imageSource: a6.A,
            },
            {
                id: ir.HD_VIDEO_CARD_ID,
                title: e_.intl.string(e_.t["/mQ5gg"]),
                description: e_.intl.string(e_.t["7WwAXh"]),
                imageSource: i$.A,
            },
            {
                id: ir.LARGE_UPLOADS_CARD_ID,
                title: e_.intl.string(e_.t.nL1WZV),
                description: (0, sa.M6)({
                    legacyCopy: e_.intl.formatToPlainString(e_.t.k8LC1w, { maxSizeMb: 500 }),
                    rolloutCopy: e_.intl.formatToPlainString(e_.t.teOTfv, {
                        maxFileSize: (0, el.EJ)(tI.PremiumTypes.TIER_2, { useSpace: !1 }),
                    }),
                }),
                imageSource: a3.A,
            },
            {
                id: ir.PROFILES_CARD_ID,
                title: e_.intl.string(e_.t.KcyDwF),
                description: e_.intl.string(e_.t.Mt3U1W),
                imageSource: iJ,
            },
        ];
    return (0, c.jsxs)(Y.B, {
        gap: 16,
        className: u()(a$.settingsPerks, t),
        children: [
            (0, c.jsx)(eK.D, { variant: "heading-xl/semibold", children: e_.intl.string(e_.t.q1u7nQ) }),
            (0, c.jsx)(ez.F, {
                children: (0, c.jsx)("div", {
                    className: a$.settingsGrid,
                    children: i.map((e) => (0, c.jsx)(a1, { ...e, variant: "settings" }, e.id)),
                }),
            }),
        ],
    });
});
var a8 = i(695366),
    a7 = i(370049);
let a9 = function (e) {
    let t,
        i,
        { premiumSubscription: s, className: n, textColor: a } = e,
        l = (0, nU.ar)();
    if (null == s) return null;
    let r = null != s ? el.Ay.getPremiumPlanItem(s) : null;
    if (
        (el.Ay.isBoostOnlySubscription(s)
            ? (t = e_.intl.string(e_.t.Uj0md3))
            : null != r && (t = el.Ay.getTierDisplayNameByPlanId(r.planId)),
        null == t)
    )
        return null;
    function o() {
        return (0, es.openUserSettings)(ei.X.SUBSCRIPTIONS_PANEL);
    }
    let d = (null != r ? el.Ay.getSkuIdForPlan(r.planId) : null) === tI.pe.TIER_1;
    return (
        (i = null != a ? a : l ? "text-overlay-light" : "text-default"),
        (0, c.jsxs)(is.Z, {
            className: u()(a7.kL, n, { [a7.He]: l }),
            type: is.Z.Types.CUSTOM,
            children: [
                (0, c.jsx)(a8.CircleErrorIcon, {
                    size: "custom",
                    width: 20,
                    height: 20,
                    color: "currentColor",
                    className: u()(a7.Kk, { [a7.Pt]: l }),
                }),
                (0, c.jsx)(q.E, {
                    variant: "body-sm/medium",
                    color: i,
                    children: d
                        ? e_.intl.format(e_.t["tYuv+T"], {
                              helpdeskArticle: ea.A.getArticleURL(ef.MVz.PREMIUM_DETAILS),
                              onSubscriptionsClick: o,
                          })
                        : e_.intl.format(e_.t.xHRgU2, { subscriptionName: t, onSubscriptionsClick: o }),
                }),
            ],
        })
    );
};
var a4 = i(978836);
let le = function (e) {
    let { lifted: t = !1 } = e;
    return (0, c.jsxs)("svg", {
        width: "100%",
        height: "793px",
        viewBox: "0 0 2338 793",
        fill: "none",
        xmlns: "http://www.w3.org/2000/svg",
        preserveAspectRatio: "none",
        className: u()(a4.zr, { [a4.N]: t }),
        children: [
            (0, c.jsx)("path", {
                d: "M1175.02 650.847C567.943 650.847 449.538 793 0 793V0H2338V529.841C1912.54 529.841 1705.84 650.847 1175.02 650.847Z",
                fill: "url(#paint0_linear_2548_770)",
            }),
            (0, c.jsx)("defs", {
                children: (0, c.jsxs)("linearGradient", {
                    id: "paint0_linear_2548_770",
                    x1: "2338",
                    y1: "-1.20115e-05",
                    x2: "2262.17",
                    y2: "975.136",
                    gradientUnits: "userSpaceOnUse",
                    children: [
                        (0, c.jsx)("stop", { className: a4.eq }),
                        (0, c.jsx)("stop", { offset: "0.339235", className: a4.l_ }),
                        (0, c.jsx)("stop", { offset: "0.492065", className: a4.sM }),
                        (0, c.jsx)("stop", { offset: "0.823236", className: a4.zi }),
                        (0, c.jsx)("stop", { offset: "0.899558", className: a4.s1 }),
                    ],
                }),
            }),
        ],
    });
};
var lt = i(194509),
    li = i(317587);
let ls = function (e) {
    let { isVisible: t, subscriptionTier: i, isApplicationHome: s, isEligibleForBogoPromotion: n } = e,
        a = (0, ts.z)({
            transform: t ? "translateY(-100%)" : "translateY(0%)",
            opacity: +!!t,
            config: { tension: 120, friction: 12 },
        }),
        l = { section: ef.JJy.MARKETING_FLOATING_CTA },
        r = (0, ss.Ay)(),
        o = (0, nJ.M)(r);
    return (0, c.jsx)(ti.animated.div, {
        className: u()(li.iE, { [li.H8]: s, [li.q4]: !t }),
        style: a,
        children: (0, c.jsxs)("div", {
            className: s ? li.zW : li.iJ,
            children: [
                (0, c.jsx)(aW.A, {
                    color: o ? aG.XD.BRAND_INVERTED : void 0,
                    className: u()(li.x6, { [li.Ph]: o }),
                    subscriptionTier: i,
                    premiumModalAnalyticsLocation: l,
                    isPersistentCTA: !0,
                    hasActivePromotion: n,
                    shinyButtonClassName: o ? void 0 : li.PJ,
                }),
                (0, c.jsx)(lt.A, { className: li.x6, premiumModalAnalyticsLocation: l }),
            ],
        }),
    });
};
var ln = i(386564);
function la(e) {
    let {
            inOfferExperience: t,
            subscriptionTier: i,
            containerClassName: s,
            buttonClassName: n,
            isApplicationHome: a,
            isDarkMode: l,
            isEligibleForBogoPromotion: r,
        } = e,
        o = r
            ? (0, c.jsx)(aW.A, {
                  color: l ? aG.XD.BRAND_INVERTED : void 0,
                  className: u()(ln.x6, ln.Ph, n, { [ln.Sq]: t && a, [ln.MF]: a && !l }),
                  shinyButtonClassName: l ? void 0 : ln.PJ,
                  subscriptionTier: i,
                  hasActivePromotion: !0,
              })
            : (0, c.jsx)(aW.A, {
                  color: l || !a ? aG.XD.BRAND_INVERTED : void 0,
                  className: u()(ln.x6, ln.Ph, n, { [ln.Sq]: t && a, [ln.MF]: a && !l }),
                  subscriptionTier: i,
              }),
        d = t && a ? null : (0, c.jsx)(lt.A, { className: u()(ln.x6, n), color: a ? void 0 : aG.XD.WHITE });
    return (0, c.jsxs)("div", { className: u()(ln.UD, s), children: [o, " ", d] });
}
function ll() {
    return (0, c.jsxs)(c.Fragment, {
        children: [
            (0, c.jsx)(aq.p, { className: ln.zd }),
            (0, c.jsx)(aq.p, { className: ln.G }),
            (0, c.jsx)(aq.p, { className: ln.zy }),
            (0, c.jsx)(aq.p, { className: ln.GX }),
        ],
    });
}
function lr(e) {
    let { variant: t = "body-lg/normal", withBottomMargin: i = !0, isApplicationHome: s } = e,
        n = ay();
    return (0, c.jsx)(q.E, {
        variant: t,
        color: s ? "text-subtle" : "text-overlay-light",
        className: u()(ln.h_, { [ln.If]: i, [ln.jn]: s }),
        children: e_.intl.format(e_.t.kt9wxs, { cheapestMonthlyPrice: n }),
    });
}
let lc = function (e) {
    let { className: t, buttonClassName: i, subscriptionTier: s, isDarkMode: n, ref: a } = e,
        { analyticsLocations: l } = (0, A.Ay)(N.A.PREMIUM_MARKETING_HERO_CTA),
        r = (0, er.QQ)(),
        o = (0, nU.ar)(),
        d = (0, np.b)().length > 0,
        m = e_.intl.string(e_.t.YCZldK);
    return (0, c.jsx)(A.f5, {
        value: l,
        children: (0, c.jsxs)("div", {
            ref: a,
            className: u()(ln.kL, t, { [ln.V1]: !o, [ln.Q4]: !o && d }),
            "data-testid": "v2-marketing-page-hero-header",
            children: [
                (0, c.jsxs)("div", {
                    className: o ? ln.I6 : ln.G1,
                    children: [
                        (0, c.jsx)(ez.F, {
                            forceLevel: 1,
                            children: (0, c.jsx)(eK.D, {
                                variant: o ? "display-lg" : "display-md",
                                color: "text-overlay-light",
                                children: m,
                            }),
                        }),
                        d
                            ? (0, c.jsx)("div", {
                                  className: ln.DF,
                                  children: (0, c.jsx)(av.A, { textColor: "text-overlay-light", smallerText: !o }),
                              })
                            : (0, c.jsx)(lr, {}),
                        r
                            ? (0, c.jsx)("div", {
                                  className: ln.UD,
                                  children: (0, c.jsx)(lt.A, { className: u()(ln.x6, i), color: aG.XD.WHITE }),
                              })
                            : (0, c.jsx)(la, {
                                  subscriptionTier: s,
                                  inOfferExperience: o,
                                  buttonClassName: i,
                                  isDarkMode: n,
                              }),
                        d && (0, c.jsx)(lr, { variant: "body-md/normal", withBottomMargin: !1 }),
                    ],
                }),
                !o && (0, c.jsx)(ll, {}),
            ],
        }),
    });
};
var lo = i(403227),
    ld = i(367740),
    lu = i(377770);
function lm(e) {
    let { inOfferExperience: t } = e;
    return t ? (0, c.jsx)(le, { lifted: t }) : null;
}
let lx = () => {
        let { enabled: e } = aB.A.useConfig({ location: "PremiumMarketingHomeSettingsPage" });
        (0, R.P)(v);
        let t = o.useRef(null),
            i = o.useRef(null),
            s = o.useRef(null),
            n = (0, ss.Ay)(),
            a = (0, si.M)(n),
            [l, r] = o.useState(!1),
            [d, m] = o.useState(!1),
            [g, p] = o.useState(!1),
            h = !l && !d,
            [f, j] = o.useState(!1),
            b = (0, x.bG)([M.A], () => M.A.getPremiumTypeSubscription()),
            E = null != b ? (0, el.EL)(b) : null,
            T = null != E ? el.Ay.getSkuIdForPlan(E.planId) : null,
            I = null !== T && T !== tI.pe.TIER_2 ? tI.pe.TIER_2 : null,
            C = (0, eu.V)(),
            _ = C?.subscriptionTrial?.skuId,
            y = (0, nU.ar)(),
            P = !e && y,
            S = (0, x.bG)([tY.A], () => {
                let e = tY.A.getMarketingComponentBySurface(K.oW.BILLING_SETTINGS_NITRO_GIFT_BANNER);
                return null == e ? null : e.surface;
            }),
            D = (0, aV.Q)(),
            { analyticsLocations: k } = (0, A.Ay)(N.A.PREMIUM_MARKETING);
        o.useEffect(() => {
            j(!0);
        }, []);
        let L = e
            ? (0, c.jsx)("div", {
                  className: lu.OE,
                  children: (0, c.jsx)(U.L, {
                      innerRef: t,
                      onChange: m,
                      threshold: 0.1,
                      active: !0,
                      children: (0, c.jsx)(nZ, { innerRef: t, variant: "settings" }),
                  }),
              })
            : (0, c.jsx)("div", {
                  className: lu.dY,
                  children: (0, c.jsx)(U.L, {
                      innerRef: t,
                      onChange: (e) => m(e),
                      threshold: 0.1,
                      active: !0,
                      children: (0, c.jsx)(nA.qu, {
                          innerRef: t,
                          tier0CTAButton: (0, c.jsx)(aW.A, {
                              showIcon: !1,
                              subscriptionTier: tI.pe.TIER_0,
                              className: ld.Ph,
                              look: aG.pR.OUTLINED,
                              color: aG.XD.WHITE,
                              buttonShineClassName: ld.Qr,
                          }),
                          tier2CTAButton:
                              _ === tI.pe.TIER_0
                                  ? (0, c.jsx)(aW.A, {
                                        showIcon: !1,
                                        subscriptionTier: tI.pe.TIER_2,
                                        className: ld.Ph,
                                        look: aG.pR.OUTLINED,
                                        color: aG.XD.WHITE,
                                        buttonShineClassName: ld.Qr,
                                    })
                                  : (0, c.jsx)(aW.A, {
                                        color: aG.XD.BRAND_INVERTED,
                                        showIcon: !1,
                                        subscriptionTier: tI.pe.TIER_2,
                                        className: ld.Ph,
                                        textOptions: { textClassName: ld.Ac },
                                        buttonShineClassName: ld.Qr,
                                    }),
                      }),
                  }),
              });
        return (0, c.jsxs)("div", {
            className: u()(lu.kL, { [lu.N4]: e }),
            "data-cy": "tier-0-marketing-page",
            children: [
                (0, c.jsx)(a9, {
                    premiumSubscription: b,
                    textColor: e ? "text-default" : void 0,
                    className: u()(lu.R3, { [lu.aZ]: y }),
                }),
                P &&
                    (0, c.jsxs)("div", {
                        className: lu.n1,
                        children: [
                            (0, c.jsx)(lm, { inOfferExperience: y }),
                            (0, c.jsx)(t8.l, {
                                className: lu.ij,
                                size: "md",
                                location: N.A.PREMIUM_WISHLIST_SETTINGS_HERO,
                                forceDarkTheme: !0,
                            }),
                        ],
                    }),
                (0, c.jsxs)("div", {
                    className: u()({ [lu.V1]: !P }),
                    children: [
                        null != S && (0, c.jsx)(aH.m, { className: lu.w$, config: S }),
                        (0, c.jsxs)("div", {
                            className: lu.iS,
                            children: [
                                !P &&
                                    (0, c.jsx)(t8.l, {
                                        className: lu.ij,
                                        size: "md",
                                        location: N.A.PREMIUM_WISHLIST_SETTINGS_HERO,
                                        forceDarkTheme: !0,
                                    }),
                                (0, c.jsx)(U.L, {
                                    innerRef: i,
                                    onChange: (e) => r(e),
                                    threshold: 0,
                                    active: !0,
                                    children: e
                                        ? (0, c.jsx)(aM, { ref: i, subscriptionTier: I, variant: "settings" })
                                        : (0, c.jsx)(lc, {
                                              ref: i,
                                              subscriptionTier: I,
                                              className: u()({ [lu.p7]: y, [lu.Pw]: y, [lu.Cv]: null != b }),
                                              isDarkMode: a,
                                          }),
                                }),
                            ],
                        }),
                    ],
                }),
                null != D && (0, c.jsx)("div", { className: lu.Ol, children: (0, c.jsx)(aF.I, { component: D }) }),
                L,
                e ? (0, c.jsx)(a5, { className: lu.OE }) : (0, c.jsx)(a2, { className: lu.B_ }),
                (0, c.jsx)("div", {
                    className: lu.aC,
                    children: e
                        ? (0, c.jsx)(aO.A, { variant: "settings" })
                        : (0, c.jsx)(lo.A, { className: lu.JQ, hideCTAs: !0 }),
                }),
                (0, c.jsx)("div", { className: lu.hz }),
                e
                    ? (0, c.jsx)(n2, { isVisible: h && f, subscriptionTier: I, variant: "settings" })
                    : (0, c.jsx)(ls, { isVisible: h && f, subscriptionTier: I, isApplicationHome: !1 }),
                (0, c.jsx)(U.L, {
                    innerRef: s,
                    onChange: (e) => {
                        e &&
                            !g &&
                            (O.default.track(ef.HAw.PREMIUM_MARKETING_SURFACE_REACHED_BOTTOM, { location_stack: k }),
                            p(!0));
                    },
                    children: (0, c.jsx)("div", { ref: s, className: lu._Z }),
                }),
                (0, c.jsx)("img", {
                    src: nx,
                    className: lu.Kw,
                    width: 112,
                    height: 85,
                    alt: e_.intl.string(e_.t.X4IxWL),
                }),
            ],
        });
    },
    lg = function (e) {
        let { entrypoint: t } = e,
            i = (0, eu.V)(),
            s = (0, ed.O)(),
            n = (0, nf.NF)({ trialOffer: i }),
            a = (0, nf.Tp)(),
            l = (0, x.bG)([nh.A], () => nh.A.getReminderStateId());
        switch (
            (o.useEffect(() => {
                (!0 === n && (0, nf.QG)(), !0 === a && (0, nf.ne)(l), (null != i || null != s) && (0, L.u1)(i, s));
            }, [i, s, n, a, l]),
            t)
        ) {
            case tI.tU.UserSettings:
                return (0, c.jsx)(lx, {});
            case tI.tU.ApplicationStoreHome:
                return (0, c.jsx)(aw, {});
            default:
                return null;
        }
    };
var lp = i(531296);
let lh = function (e) {
    let { entrypoint: t = tI.tU.UserSettings } = e;
    (0, R.P)(v);
    let i = (0, b.Hp)(),
        { sourceAnalyticsLocations: s, analyticsLocations: n } = (0, A.Ay)(N.A.PREMIUM_MARKETING),
        a = (0, x.bG)([M.A], () => M.A.hasFetchedSubscriptions()),
        l = (0, x.bG)([D.A], () => D.A.hasFetchedPaymentSources),
        r = (0, x.bG)([S.default], () => S.default.getCurrentUser()),
        d = r?.id,
        I = (0, eu.V)(),
        C = (0, ed.O)(),
        U = (0, E.Y)(tI.T7),
        [w, G] = o.useState(!0),
        B = o.useRef(0),
        H = (0, k.YE)(r, tI.PremiumTypes.TIER_2);
    ((0, np.b)(),
        o.useEffect(() => {
            !(async function () {
                let e = Date.now();
                (await Promise.all([j.hP(), j.$o(), (0, p.zS)(null, null, ef.tF5.DISCOVERY)]),
                    (B.current = Date.now() - e),
                    G(!1));
            })();
        }, []),
        o.useEffect(() => {
            w ||
                O.default.track(ef.HAw.PREMIUM_MARKETING_PAGE_VIEWED, {
                    location_stack: s,
                    load_duration_ms: B.current,
                });
        }, [s, w]),
        o.useEffect(() => {
            i && (null != I || null != C) && (0, L.u1)(I, C);
        }, [i, I, C]));
    let F = (0, m.zy)(),
        V = o.useRef(!1),
        W = a && l && U,
        [z, K] = o.useState(W);
    (W && !z && K(!0),
        o.useEffect(() => {
            if (V.current || !W) return;
            let e = new URLSearchParams(F.search).get("checkout");
            if (null == e) return;
            let t = { nitro_basic: tI.pe.TIER_0, nitro: tI.pe.TIER_2 },
                i = Object.hasOwn(t, e) ? t[e] : void 0;
            null != i &&
                ((V.current = !0),
                (0, y.bG)(ef.BVt.APPLICATION_STORE),
                (0, _.A)({ subscriptionTier: i, analyticsLocations: n }));
        }, [W, F.search, n]));
    let X = (0, x.bG)([P.A], () => P.A.enabled),
        Y = t === tI.tU.ApplicationStoreHome,
        q = X
            ? (0, c.jsx)(h.A, {})
            : i
              ? (0, c.jsx)(T.uK, {})
              : Y && H
                ? (0, c.jsx)(A.f5, { value: n, children: (0, c.jsx)(ng, { userId: d }) })
                : z
                  ? null
                  : (0, c.jsx)("div", { className: u()(lp.kL, lp.Lq), children: (0, c.jsx)(g.y, {}) });
    return null != q
        ? !X && !i && Y && H
            ? q
            : (0, c.jsxs)(c.Fragment, { children: [Y && (0, c.jsx)(f.A, {}), q] })
        : (0, c.jsx)(A.f5, { value: n, children: (0, c.jsx)(lg, { entrypoint: t }) });
};
