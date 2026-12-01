(i.d(t, { A: () => lA }), i(323874), i(14289), i(35956), i(205816));
var s,
    n,
    a,
    l,
    r,
    c,
    o = i(477900),
    d = i(582128),
    u = i(503698),
    m = i.n(u),
    x = i(806163),
    g = i(855986),
    p = i(289873),
    h = i(73825),
    f = i(369143),
    N = i(107834),
    A = i(793574),
    j = i(688810),
    b = i(669815),
    E = i(86379),
    T = i(160946),
    I = i(500597),
    C = i(840251),
    R = i(688151);
let v = new C.E([], R.$G.OPEN_NITRO, { location: "open nitro tab/settings" });
var _ = i(611924),
    y = i(778705),
    P = i(976860),
    S = i(351906),
    D = i(287809),
    M = i(295405),
    O = i(166403),
    k = i(129230),
    U = i(474090),
    L = i(739053),
    G = i(831259),
    w = i(516521),
    B = i(961250),
    H = i(622886),
    F = i(851767),
    V = i(917445),
    W = i(131168),
    z = i(511484),
    K = i(175020),
    Y = i(517352),
    X = i(192308),
    q = i(331322),
    Z = i(834730),
    J = i(403581),
    Q = i(821609),
    $ = i(502572),
    ee = i(775602),
    et = i(366999),
    ei = i(531260),
    es = i(780964),
    en = i(766075),
    ea = i(786300),
    el = i(975571),
    er = i(448645),
    ec = i(89366),
    eo = i(881489),
    ed = i(620295),
    eu = i(423814),
    em = i(77528),
    ex = i(641436),
    eg = i(172218);
function ep() {
    let e = !(arguments.length > 0) || void 0 === arguments[0] || arguments[0],
        [t, i] = (0, d.useState)(1),
        s = (0, d.useMemo)(() => ({ threshold: Array.from({ length: 101 }, (e, t) => t / 100) }), []);
    return {
        visibilityPercentageRef: (0, eg.B)(
            (e) => {
                i(e.intersectionRatio);
            },
            s,
            e,
        ),
        visibilityPercentage: t,
    };
}
var eh = i(43990),
    ef = i(805251),
    eN = i(652215);
function eA(e) {
    let { text: t } = e;
    return (0, o.jsx)(eh.N, {
        theme: eN.NJ8.DARK,
        disableAdaptiveTheme: !0,
        children: (e) =>
            (0, o.jsx)(q.B, {
                direction: "horizontal",
                fullWidth: !1,
                className: e,
                children: (0, o.jsx)(ef.E, { type: { text: t }, variant: "inverted" }),
            }),
    });
}
var ej = i(287763);
let eb = function (e) {
    let { text: t } = e;
    return (0, o.jsx)("div", {
        className: ej.i,
        children: (0, o.jsx)(Z.E, { variant: "body-sm/semibold", color: "text-overlay-light", children: t }),
    });
};
var eE = i(371764),
    eT = i(103411),
    eI = i(65470),
    eC = i(792656),
    eR = i(536637),
    ev = i.n(eR),
    e_ = i(496431),
    ey = i(792996),
    eP = i(850292);
let eS = function (e) {
    let { expiresAt: t, className: i, digitTextVariant: s = "body-md/medium" } = e,
        n = (0, e_.A)(ev()(t).toDate(), 1e3);
    if (null == n) return null;
    let { days: a, hours: l, minutes: r, seconds: c } = n,
        d = [
            { unitValue: a, unitType: "days" },
            { unitValue: l, unitType: "hours" },
            { unitValue: r, unitType: "minutes" },
            { unitValue: c, unitType: "seconds" },
        ];
    return (0, o.jsxs)("div", {
        className: m()(eP.Xl, i, { [eP.a3]: "body-lg/semibold" === s }),
        children: [
            (0, o.jsx)(Z.E, {
                variant: "body-sm/semibold",
                color: "text-strong",
                children: ey.intl.string(ey.t["/ARFVE"]),
            }),
            (0, o.jsx)("div", {
                className: eP.$R,
                children: d.map((e, t) =>
                    (function (e, t, i) {
                        let s,
                            [n, a] = 1 === (s = e.unitValue.toString()).length ? ["0", s[0]] : [s[0], s[1]];
                        return (0, o.jsxs)(o.Fragment, {
                            children: [
                                (0, o.jsxs)(
                                    "div",
                                    {
                                        className: eP.bh,
                                        children: [
                                            (0, o.jsxs)("div", {
                                                className: eP.kB,
                                                children: [
                                                    (0, o.jsx)("div", {
                                                        className: eP.B2,
                                                        children: (0, o.jsx)(Z.E, {
                                                            variant: i,
                                                            color: "text-strong",
                                                            children: n,
                                                        }),
                                                    }),
                                                    (0, o.jsx)("div", {
                                                        className: eP.B2,
                                                        children: (0, o.jsx)(Z.E, {
                                                            variant: i,
                                                            color: "text-strong",
                                                            children: a,
                                                        }),
                                                    }),
                                                ],
                                            }),
                                            (0, o.jsx)(Z.E, {
                                                variant: "body-xs/semibold",
                                                color: "text-strong",
                                                children: (function (e) {
                                                    switch (e) {
                                                        case "days":
                                                            return ey.intl.string(ey.t.ixASa2);
                                                        case "hours":
                                                            return ey.intl.string(ey.t["8sNvNn"]);
                                                        case "minutes":
                                                            return ey.intl.string(ey.t["Gv6kP/"]);
                                                        case "seconds":
                                                            return ey.intl.string(ey.t.JhaiLW);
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
                                    (0, o.jsx)(Z.E, {
                                        className: eP.cV,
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
var eD = i(473702),
    eM = i(778712),
    eO = i(97808),
    ek = i(609425),
    eU = i(922301),
    eL = i(16371),
    eG = i(73392),
    ew = i(854627),
    eB = i(427262),
    eH = i(938767);
function eF() {
    let e = (0, g.bG)([D.default], () => D.default.getCurrentUser()),
        t = (0, ek.A)(),
        i = "" === (0, eG.a)({ displayNameStyles: t }),
        { avatarSrc: s, avatarDecorationSrc: n, eventHandlers: a } = (0, ew.A)({ userId: e?.id, size: eM._3.SIZE_56 });
    if (null == e) return null;
    let l = (0, eB.mG)(e);
    return (0, o.jsxs)("div", {
        className: eH.kL,
        children: [
            (0, o.jsx)("div", {
                className: eH.my,
                children: (0, o.jsx)(eO.eu, {
                    src: s,
                    avatarDecoration: n,
                    size: eM._3.SIZE_56,
                    "aria-label": l,
                    ...a,
                }),
            }),
            (0, o.jsx)("div", {
                className: m()(eH.QC, { [eH.e8]: null != t, [eH.ZV]: i }),
                children: (0, o.jsx)(eL.A, {
                    userName: l,
                    displayNameStyles: t,
                    effectDisplayType: eU.G.ANIMATED,
                    loop: !0,
                }),
            }),
        ],
    });
}
var eV = i(707554),
    eW = i(534514);
let ez = function (e) {
    let { className: t, color: i = "text-strong", variant: s = "nitro-lg", children: n } = e;
    return (0, o.jsx)(eV.F, {
        forceLevel: 1,
        children: (0, o.jsx)(eW.D, { className: t, variant: s, color: i, children: n }),
    });
};
var eK = i(969935),
    eY = i(132506),
    eX = i(610709),
    eq = i(478016),
    eZ = i(318254),
    eJ = i(646514),
    eQ = i(626031),
    e$ = i(197630);
i(232198);
var e0 = i(957457);
function e1(e) {
    let { nRewardsGranted: t, referralRewardType: i, className: s } = e;
    return t < 1
        ? null
        : i === e$.xb.ORBS
          ? (0, o.jsx)(e2, { nRewardsGranted: t, className: s })
          : i === e$.xb.DISCOUNT
            ? (0, o.jsx)(e3, { nRewardsGranted: t, className: s })
            : null;
}
function e2(e) {
    let { nRewardsGranted: t, className: i } = e,
        s = 5e3 * t,
        [n, a] = d.useState(0);
    return (
        d.useEffect(() => {
            a(s);
        }, [s]),
        (0, o.jsxs)(q.B, {
            direction: "horizontal",
            align: "center",
            gap: 0,
            fullWidth: !1,
            className: i,
            children: [
                (0, o.jsxs)("div", {
                    className: e0.u,
                    "aria-label": String(s),
                    children: [
                        (0, o.jsx)(eZ.OrbsIcon, { size: "xs", color: eJ.A.colors.INTERACTIVE_TEXT_ACTIVE }),
                        (0, o.jsx)(eQ.t, {
                            value: n,
                            onValueChange: eN.tEg,
                            onValueReached: eN.tEg,
                            targetTotalCounterTime: 800,
                            isRenderedWithoutLottieAnimation: !0,
                            textVariant: "body-sm/semibold",
                            textColor: "text-strong",
                            horizontalAlignment: "left",
                        }),
                    ],
                }),
                (0, o.jsx)(Z.E, {
                    variant: "body-sm/medium",
                    color: "text-strong",
                    children: ey.intl.string(ey.t.UhguER),
                }),
            ],
        })
    );
}
function e3(e) {
    let { nRewardsGranted: t, className: i } = e;
    return (0, o.jsxs)(q.B, {
        direction: "horizontal",
        align: "center",
        gap: 4,
        fullWidth: !1,
        className: i,
        "aria-label": ey.intl.formatToPlainString(ey.t["P//01n"], { discountPercent: 30, duration: t }),
        children: [
            (0, o.jsx)(eq.CheckmarkSmallIcon, { size: "md", color: eJ.A.colors.ICON_FEEDBACK_POSITIVE }),
            (0, o.jsx)(Z.E, {
                variant: "body-sm/medium",
                color: "text-strong",
                children: ey.intl.format(ey.t["P//01n"], { discountPercent: 30, duration: t }),
            }),
        ],
    });
}
var e6 = i(303682),
    e7 = i(758836),
    e8 = i(558992);
function e5(e) {
    let { className: t } = e,
        {
            referralSentUsers: i,
            nReferralsSent: s,
            hasEligibleFriends: n,
            allSent: a,
            headingText: l,
            bodyText: r,
            referralStatus: c,
            isEligibleForIncentive: d,
            referralIncentiveRewardType: u,
            useAltReferralCardArt: x,
            shouldShowSpendOrbsCta: g,
        } = (0, eY.k)({ location: "PremiumNitroHomeReferralBannerTreatment" });
    return (0, o.jsxs)("div", {
        className: m()(e8.kL, t),
        children: [
            (0, o.jsx)("div", {
                className: e8.G3,
                children: (0, o.jsx)(eX.fx, {
                    nReferralsSent: s,
                    imageSize: 55,
                    backgroundClassName: e8.HP,
                    ringClassName: e8.pZ,
                    referralRewardType: u,
                    useAltReferralCardArt: d && x,
                }),
            }),
            (0, o.jsxs)("div", {
                className: m()(e8.IH, d && e8.zD),
                children: [
                    d &&
                        (0, o.jsx)("div", {
                            className: e8.aZ,
                            children: (0, o.jsx)(ef.E, { type: "beta", variant: "expressive" }),
                        }),
                    (0, o.jsxs)("div", {
                        className: e8.n4,
                        children: [
                            (0, o.jsx)(Z.E, { variant: "body-md/semibold", color: "text-strong", children: l }),
                            (0, o.jsx)(Z.E, {
                                variant: d ? "body-sm/medium" : "body-md/medium",
                                color: "text-subtle",
                                children: r,
                            }),
                        ],
                    }),
                    d
                        ? (0, o.jsxs)("div", {
                              className: e8.Wp,
                              children: [
                                  (0, o.jsx)(eX.ZP, { referralSentUsers: i }),
                                  (0, o.jsx)(e1, { nRewardsGranted: c.numRewardGranted, referralRewardType: u }),
                              ],
                          })
                        : (0, o.jsx)(eX.ZP, { referralSentUsers: i, className: e8.t7 }),
                ],
            }),
            (0, o.jsx)(Q.$, {
                variant: "primary",
                disabled: !g && (!1 === n || !0 === a),
                text: g ? ey.intl.string(ey.t.iw5Ccc) : ey.intl.string(ey.t.Lm2nFc),
                onClick: () =>
                    g
                        ? (0, eK.Cz)({
                              tab: e7.G2.ORBS,
                              analyticsLocations: [],
                              analyticsSource: A.A.PREMIUM_MARKETING_REFERALL_PROGRAM_PROGRESS_BAR,
                          })
                        : (0, eX.jM)({
                              startingScreen: e6.SelectFriendsModalScreens.SELECT_FRIENDS,
                              analyticsLocations: [],
                          }),
            }),
        ],
    });
}
var e9 = i(164636),
    e4 = i(676279),
    te = i(156150),
    tt = i(717421),
    ti = i(396583),
    ts = (((s = {}).SINE = "sine"), (s.COSINE = "cosine"), s),
    tn = (((n = {}).UP = "up"), (n.DOWN = "down"), n);
let ta = (e) => {
    let {
            blurAnimationData: t,
            scaleAnimationData: i,
            yAxisAnimationData: s,
            parallaxAnimationData: n,
            animateXAxisWiggle: a = !1,
            isMotionReduced: l = !1,
            animationSpeedScale: r = 1,
            children: c,
        } = e,
        u = (0, tt.z)(
            null != s ? { from: { y: 0 }, to: { y: 1 }, config: { duration: s.duration * r }, loop: !0 } : { y: 0 },
        ),
        m = s?.path === "sine" ? Math.sin : Math.cos,
        [x, g] = (0, d.useState)(1),
        p = (0, tt.z)(
            null != i
                ? {
                      from: { scale: x > 0 ? i.startScale : i.endScale },
                      to: { scale: x > 0 ? i.endScale : i.startScale },
                      config: { duration: i.duration * r },
                      onRest: () => g((e) => -1 * e),
                  }
                : { scale: 1 },
        ),
        [h, f] = (0, d.useState)(1),
        N = (0, tt.z)(
            null != t
                ? {
                      from: { blur: h > 0 ? t.startBlurRadius : t.endBlurRadius },
                      to: { blur: h > 0 ? t.endBlurRadius : t.startBlurRadius },
                      config: { duration: t.duration * r },
                      onRest: () => f((e) => -1 * e),
                  }
                : { blur: 0 },
        ),
        A = (0, d.useMemo)(() => Math.round((750 + (200 * Math.random() - 100)) * r), [r]),
        [j, b] = (0, d.useState)(0),
        [E, T] = (0, d.useState)(1),
        I = (0, tt.z)({ xOffset: j, config: { tension: 10, friction: 10, duration: A } });
    return ((0, ti.A)(() => {
        (b(E * (0.5 * Math.random() * 5 + 2.5)), T((e) => -1 * e));
    }, A),
    l)
        ? c
        : (0, o.jsx)(te.animated.div, {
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
              children: c,
          });
};
var tl = i(382168);
let tr = function (e) {
    let {
        isMotionReduced: t,
        containerVisibilityPercentage: i,
        boltContainerClassName: s,
        carContainerClassName: n,
        hammerContainerClassName: a,
        keyContainerClassName: l,
        starContainerClassName: r,
        boltAssetClassName: c,
        carAssetClassName: d,
        hammerAssetClassName: u,
        keyAssetClassName: x,
        starAssetClassName: g,
        animationSpeedScale: p = 1,
        blurScale: h = 1,
        animateStar: f = !0,
    } = e;
    return (0, o.jsxs)(o.Fragment, {
        children: [
            null != s &&
                (0, o.jsx)("div", {
                    className: m()(tl.nJ, s),
                    children: (0, o.jsx)(ta, {
                        blurAnimationData: { startBlurRadius: 10 * h, endBlurRadius: 0, duration: 3e3 },
                        scaleAnimationData: { startScale: 0.85, endScale: 1, duration: 3e3 },
                        yAxisAnimationData: { range: 15, duration: 6e3, path: ts.COSINE },
                        parallaxAnimationData:
                            null != i
                                ? {
                                      pathDirection: tn.UP,
                                      range: 125,
                                      containerVisibilityPercentage: i,
                                      changeOpacity: !0,
                                  }
                                : void 0,
                        animateXAxisWiggle: !0,
                        isMotionReduced: t,
                        animationSpeedScale: p,
                        children: (0, o.jsx)("img", {
                            src: "https://cdn.discordapp.com/assets/content/ae5638c61a572593c6b03b92e80d3846e0cfe7a9e893f3faf05aecd670a4017d.png",
                            className: c,
                            alt: "",
                        }),
                    }),
                }),
            null != n &&
                (0, o.jsx)("div", {
                    className: m()(tl.IN, n),
                    children: (0, o.jsx)(ta, {
                        yAxisAnimationData: { range: 15, duration: 6e3, path: ts.COSINE },
                        parallaxAnimationData:
                            null != i
                                ? {
                                      pathDirection: tn.DOWN,
                                      range: 50,
                                      containerVisibilityPercentage: i,
                                      changeOpacity: !0,
                                  }
                                : void 0,
                        animateXAxisWiggle: !0,
                        isMotionReduced: t,
                        animationSpeedScale: p,
                        children: (0, o.jsx)("img", {
                            src: "https://cdn.discordapp.com/assets/content/6cb761e3e97838c7927f738882b67bd825d5eeed89633e0af126bda5f9d4e71d.png",
                            className: d,
                            alt: "",
                        }),
                    }),
                }),
            null != a &&
                (0, o.jsx)("div", {
                    className: m()(tl.Gj, a),
                    children: (0, o.jsx)(ta, {
                        yAxisAnimationData: { range: 15, duration: 6e3, path: ts.SINE },
                        parallaxAnimationData:
                            null != i
                                ? {
                                      pathDirection: tn.DOWN,
                                      range: 120,
                                      containerVisibilityPercentage: i,
                                      changeOpacity: !0,
                                  }
                                : void 0,
                        animateXAxisWiggle: !0,
                        isMotionReduced: t,
                        animationSpeedScale: p,
                        children: (0, o.jsx)("img", {
                            src: "https://cdn.discordapp.com/assets/content/b39a5f2755e6da320fce10c8a4a10bdebef9926b671256b1681976198c5656d4.png",
                            className: u,
                            alt: "",
                        }),
                    }),
                }),
            null != l &&
                (0, o.jsx)("div", {
                    className: m()(tl.FV, l),
                    children: (0, o.jsx)(ta, {
                        blurAnimationData: { startBlurRadius: 5 * h, endBlurRadius: 0, duration: 4e3 },
                        scaleAnimationData: { startScale: 0.85, endScale: 1, duration: 4e3 },
                        yAxisAnimationData: { range: 15, duration: 6e3, path: ts.SINE },
                        parallaxAnimationData:
                            null != i
                                ? {
                                      pathDirection: tn.UP,
                                      range: 200,
                                      containerVisibilityPercentage: i,
                                      changeOpacity: !0,
                                  }
                                : void 0,
                        animateXAxisWiggle: !0,
                        isMotionReduced: t,
                        animationSpeedScale: p,
                        children: (0, o.jsx)("img", {
                            src: "https://cdn.discordapp.com/assets/content/7c23a220a6f31150648930e2ebb435aa7cc89ad57895275bed6f1900869f4de0.png",
                            className: x,
                            alt: "",
                        }),
                    }),
                }),
            null != r &&
                (0, o.jsx)("div", {
                    className: m()(tl.E1, r),
                    children: (0, o.jsx)(ta, {
                        blurAnimationData: { startBlurRadius: 0, endBlurRadius: 2 * h, duration: 3e3 },
                        scaleAnimationData: { startScale: 1, endScale: 0.85, duration: 3e3 },
                        yAxisAnimationData: { range: 20, duration: 4e3, path: ts.COSINE },
                        parallaxAnimationData:
                            null != i
                                ? {
                                      pathDirection: tn.UP,
                                      range: 50,
                                      containerVisibilityPercentage: i,
                                      changeOpacity: !0,
                                  }
                                : void 0,
                        animateXAxisWiggle: !0,
                        isMotionReduced: t || !f,
                        animationSpeedScale: p,
                        children: (0, o.jsx)("img", {
                            src: "https://cdn.discordapp.com/assets/content/0b1a59149e615fc048010a3c7f109f8695c8b2004712e99417fcb0dec43fcb44.png",
                            className: g,
                            alt: "",
                        }),
                    }),
                }),
        ],
    });
};
var tc = i(607470),
    to = i(562915);
let td =
        "https://cdn.discordapp.com/assets/content/a3e8e17987398023e2afd61ec5078a9bce18b2832f2f1775a1ba3c033ce13270.webm",
    tu = function (e) {
        let {
                supportHEVCAlpha: t,
                isMotionReduced: i,
                containerVisibilityPercentage: s,
                containerClassName: n,
                assetClassName: a,
                animationSpeedScale: l = 1,
                variant: r = "default",
            } = e,
            c = "settings" === r;
        return i || c
            ? (0, o.jsx)("div", {
                  className: n,
                  children: (0, o.jsx)("img", {
                      src: c
                          ? to.A
                          : "https://cdn.discordapp.com/assets/content/46e72137fc3631c8024b00c33dbab5cf45740d4ab35f77bd96517830e727d0c5.png",
                      alt: "",
                      className: a,
                  }),
              })
            : (0, o.jsx)("div", {
                  className: n,
                  children: (0, o.jsx)(ta, {
                      scaleAnimationData: { startScale: 0.9, endScale: 1, duration: 3e3 },
                      yAxisAnimationData: { range: 20, duration: 4e3, path: ts.SINE },
                      parallaxAnimationData: {
                          pathDirection: tn.UP,
                          range: 200,
                          containerVisibilityPercentage: s,
                          changeOpacity: !1,
                      },
                      animateXAxisWiggle: !0,
                      animationSpeedScale: l,
                      children: t
                          ? (0, o.jsx)("img", {
                                src: "https://cdn.discordapp.com/assets/content/082012af2fe8bfa66ce6630e1549a146738936af43a8e60c780f9976fa333d93.png",
                                alt: "",
                                className: a,
                            })
                          : (0, o.jsx)(
                                tc.A,
                                {
                                    muted: !0,
                                    autoPlay: !0,
                                    playsInline: !0,
                                    loop: !0,
                                    className: a,
                                    children: (0, o.jsx)("source", { src: td }),
                                },
                                td,
                            ),
                  }),
              });
    },
    tm = function (e) {
        let {
                containerVisibilityPercentage: t,
                flyingWumpusContainerClassName: i,
                flyingWumpusAssetClassName: s,
                boltContainerClassName: n,
                carContainerClassName: a,
                hammerContainerClassName: l,
                keyContainerClassName: r,
                starContainerClassName: c,
                boltAssetClassName: d,
                carAssetClassName: u,
                hammerAssetClassName: m,
                keyAssetClassName: x,
                starAssetClassName: g,
                animationSpeedScale: p = 1,
            } = e,
            h = (0, e9.bG)([ee.Ay], () => ee.Ay.useReducedMotion),
            f = (0, e4.TM)();
        return (0, o.jsxs)(o.Fragment, {
            children: [
                (0, o.jsx)(tu, {
                    supportHEVCAlpha: f,
                    isMotionReduced: h,
                    containerVisibilityPercentage: t,
                    containerClassName: i,
                    assetClassName: s,
                    animationSpeedScale: p,
                }),
                (0, o.jsx)(tr, {
                    isMotionReduced: h,
                    containerVisibilityPercentage: t,
                    boltContainerClassName: n,
                    carContainerClassName: a,
                    hammerContainerClassName: l,
                    keyContainerClassName: r,
                    starContainerClassName: c,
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
var tx = i(942663);
let tg = function (e) {
    let { containerVisibilityPercentage: t, compact: i } = e;
    return (0, o.jsx)(tm, {
        containerVisibilityPercentage: t,
        flyingWumpusContainerClassName: m()(tx.wG, i && tx.Vx),
        flyingWumpusAssetClassName: m()(tx.lu, i && tx.ov),
        boltContainerClassName: m()(tx.nJ, i && tx.Wc),
        hammerContainerClassName: m()(tx.Gj, i && tx.XA),
        keyContainerClassName: m()(tx.FV, i && tx.oZ),
        starContainerClassName: m()(tx.E1, i && tx.LN),
        boltAssetClassName: m()(tx.j7, i && tx.QN),
        hammerAssetClassName: m()(tx.Wv, i && tx.B9),
        keyAssetClassName: m()(tx.rs, i && tx.I1),
        starAssetClassName: m()(tx.OY, i && tx.b$),
        animationSpeedScale: 1 / 0.7,
    });
};
var tp = (((a = {}).MORNING = "morning"), (a.AFTERNOON = "afternoon"), (a.EVENING = "evening"), a),
    th = i(454273);
let tf = function (e) {
    let t,
        i,
        {
            className: s,
            headingTop: n,
            showPill: a,
            buttonVisibilityRef: l,
            shouldShowReferralProgressBar: r,
            marketingBanner: c,
            heroButtons: d,
        } = e,
        { visibilityPercentageRef: u, visibilityPercentage: x } = ep(!(0, g.bG)([ee.Ay], () => ee.Ay.useReducedMotion)),
        p =
            ((t = { [tp.MORNING]: ey.t["Wvc/I+"], [tp.AFTERNOON]: ey.t["d+0STx"], [tp.EVENING]: ey.t.CqsxKI }),
            ey.intl.string(
                t[
                    (i = new Date().getHours()) >= 5 && i < 12
                        ? tp.MORNING
                        : i >= 12 && i < 17
                          ? tp.AFTERNOON
                          : tp.EVENING
                ],
            )),
        h = c ?? (r ? (0, o.jsx)(e5, {}) : null);
    return (0, o.jsx)("div", {
        className: m()(th.kL, th.Eg, s),
        ref: l,
        children: (0, o.jsxs)("div", {
            className: m()(th.W2, th.HQ),
            ref: u,
            children: [
                (0, o.jsxs)(q.B, {
                    align: "start",
                    gap: 32,
                    className: th.ZU,
                    children: [
                        a && n,
                        (0, o.jsxs)(q.B, {
                            align: "start",
                            gap: "lg",
                            children: [
                                (0, o.jsxs)(q.B, {
                                    align: "start",
                                    gap: 12,
                                    children: [
                                        (0, o.jsx)(ez, { color: "text-default", variant: "nitro-md", children: p }),
                                        (0, o.jsx)(eF, {}),
                                    ],
                                }),
                                d,
                            ],
                        }),
                        h,
                    ],
                }),
                (0, o.jsx)("div", {
                    className: th.y3,
                    children: (0, o.jsx)(tg, { containerVisibilityPercentage: x, compact: null == h }),
                }),
            ],
        }),
    });
};
var tN = i(549926);
let tA = function (e) {
    let { containerVisibilityPercentage: t } = e;
    return (0, o.jsx)(tm, {
        containerVisibilityPercentage: t,
        flyingWumpusContainerClassName: tN.wG,
        flyingWumpusAssetClassName: tN.lu,
        boltContainerClassName: tN.nJ,
        hammerContainerClassName: tN.Gj,
        keyContainerClassName: tN.FV,
        starContainerClassName: tN.E1,
        boltAssetClassName: tN.j7,
        hammerAssetClassName: tN.Wv,
        keyAssetClassName: tN.rs,
        starAssetClassName: tN.OY,
        animationSpeedScale: 1 / 0.7,
    });
};
var tj = i(499126);
let tb = function (e) {
    let { containerVisibilityPercentage: t } = e;
    return (0, o.jsx)(tm, {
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
var tE = i(682901);
function tT(e) {
    let { fpEndsAt: t, className: i, buttonVisibilityRef: s } = e,
        n = ed.R.useConfig({ location: "nitro_home_reverse_trial_badge" }),
        a = ey.intl.string(ey.t.yhldRB),
        l = (0, eo.Zb)(t),
        { visibilityPercentageRef: r, visibilityPercentage: c } = ep(!(0, g.bG)([ee.Ay], () => ee.Ay.useReducedMotion));
    return (0, o.jsx)("div", {
        className: m()(th.kL, i),
        ref: s,
        children: (0, o.jsxs)("div", {
            className: th.Gs,
            ref: r,
            children: [
                (0, o.jsxs)(q.B, {
                    align: "start",
                    gap: 24,
                    className: th.E2,
                    children: [
                        (0, o.jsxs)(q.B, {
                            align: "start",
                            gap: 12,
                            children: [
                                n ? (0, o.jsx)(eA, { text: a }) : (0, o.jsx)(eb, { text: a }),
                                (0, o.jsx)(ez, { children: ey.intl.format(ey.t.FwjP6W, { days: l }) }),
                                (0, o.jsx)("div", {
                                    className: th.X8,
                                    children: (0, o.jsx)(Z.E, {
                                        variant: "body-md/medium",
                                        color: "text-default",
                                        children: ey.intl.string(ey.t.Jf8KrT),
                                    }),
                                }),
                            ],
                        }),
                        (0, o.jsxs)(q.B, {
                            direction: "horizontal",
                            align: "center",
                            gap: 12,
                            className: th.oF,
                            children: [
                                (0, o.jsx)(eC.A, {
                                    size: "md",
                                    buttonTextOverride: ey.intl.string(ey.t["2+luBl"]),
                                    iconOverride: J.NitroWheelIcon,
                                    variantOverride: "expressive",
                                }),
                                (0, o.jsx)(Q.$, {
                                    variant: "secondary",
                                    size: "md",
                                    text: ey.intl.string(ey.t.Af7ye6),
                                    onClick: () => (0, en.openUserSettings)(es.X.SUBSCRIPTIONS_PANEL),
                                }),
                            ],
                        }),
                    ],
                }),
                (0, o.jsx)("div", { className: th.Hk, children: (0, o.jsx)(tb, { containerVisibilityPercentage: c }) }),
            ],
        }),
    });
}
function tI(e) {
    let {
            className: t,
            buttonVisibilityRef: s,
            userDiscountOffer: n,
            discountedPrice: a,
            premiumSubscription: l,
            analyticsLocations: r,
            headingTop: c,
            showPill: d,
            shouldShowReferralProgressBar: u,
            marketingBanner: x,
        } = e,
        { visibilityPercentageRef: p, visibilityPercentage: h } = ep(!(0, g.bG)([ee.Ay], () => ee.Ay.useReducedMotion)),
        f = x ?? (u ? (0, o.jsx)(e5, {}) : null);
    return (0, o.jsx)("div", {
        className: m()(th.kL, th.Eg, t),
        ref: s,
        children: (0, o.jsxs)("div", {
            className: m()(th.W2, th.HQ),
            ref: p,
            children: [
                (0, o.jsxs)(q.B, {
                    align: "start",
                    gap: 32,
                    className: m()(th.ZU, th.GW),
                    children: [
                        d && c,
                        null != n.expiresAt &&
                            (0, o.jsx)(eS, {
                                expiresAt: n.expiresAt.toISOString(),
                                digitTextVariant: "body-lg/semibold",
                            }),
                        (0, o.jsxs)(q.B, {
                            align: "start",
                            gap: 16,
                            children: [
                                (0, o.jsx)(ez, {
                                    children: ey.intl.format(ey.t["3yZP0G"], { percent: n.discount.amount }),
                                }),
                                null != a &&
                                    (0, o.jsx)(Z.E, {
                                        variant: "body-md/medium",
                                        color: "text-default",
                                        children: ey.intl.format(ey.t["3Q4wCy"], {
                                            discountedPrice: a,
                                            billingPeriod: (0, er.Ke)(n.discount.intervalType),
                                            numMonths: n.discount.intervalCount,
                                        }),
                                    }),
                            ],
                        }),
                        (0, o.jsxs)(q.B, {
                            direction: "horizontal",
                            align: "center",
                            gap: 12,
                            wrap: !0,
                            children: [
                                (0, o.jsx)(Q.$, {
                                    variant: "expressive",
                                    icon: J.NitroWheelIcon,
                                    size: "md",
                                    text: ey.intl.string(ey.t.zrCzVB),
                                    onClick: () => {
                                        var e;
                                        return (
                                            (e = eD.g.CONFIRM_DISCOUNT),
                                            void (0, X.mM)(async () => {
                                                let { default: t } = await Promise.all([
                                                    i.e(489361),
                                                    i.e(227853),
                                                    i.e(470126),
                                                    i.e(149697),
                                                    i.e(128804),
                                                    i.e(60882),
                                                    i.e(71151),
                                                    i.e(286615),
                                                    i.e(735042),
                                                    i.e(311541),
                                                    i.e(795854),
                                                    i.e(870088),
                                                    i.e(300641),
                                                    i.e(747802),
                                                    i.e(966366),
                                                    i.e(795345),
                                                    i.e(153302),
                                                    i.e(807003),
                                                    i.e(88683),
                                                    i.e(983513),
                                                    i.e(216806),
                                                    i.e(363094),
                                                    i.e(324469),
                                                    i.e(70379),
                                                    i.e(417333),
                                                    i.e(127962),
                                                    i.e(517888),
                                                    i.e(959880),
                                                    i.e(951635),
                                                    i.e(22921),
                                                    i.e(11301),
                                                    i.e(861060),
                                                    i.e(364827),
                                                    i.e(626565),
                                                    i.e(486137),
                                                    i.e(80421),
                                                    i.e(206027),
                                                    i.e(393471),
                                                    i.e(633983),
                                                    i.e(678157),
                                                    i.e(223219),
                                                    i.e(40291),
                                                    i.e(544571),
                                                    i.e(523276),
                                                    i.e(812042),
                                                    i.e(729963),
                                                    i.e(830938),
                                                    i.e(538513),
                                                    i.e(325047),
                                                    i.e(50097),
                                                    i.e(168482),
                                                    i.e(594161),
                                                    i.e(435432),
                                                    i.e(492618),
                                                    i.e(80347),
                                                    i.e(52513),
                                                ]).then(i.bind(i, 336888));
                                                return (i) =>
                                                    (0, o.jsx)(t, {
                                                        ...i,
                                                        analyticsLocations: r,
                                                        initialStep: e,
                                                        premiumSubscription: l,
                                                    });
                                            })
                                        );
                                    },
                                }),
                                (0, o.jsx)(eI.A, {
                                    variant: "secondary",
                                    size: "md",
                                    buttonTextOverride: ey.intl.string(ey.t["3KomGa"]),
                                }),
                            ],
                        }),
                        f,
                    ],
                }),
                (0, o.jsx)("div", {
                    className: m()(th.y3, th.Xx),
                    children: (0, o.jsx)(tA, { containerVisibilityPercentage: h }),
                }),
            ],
        }),
    });
}
function tC(e) {
    let { className: t, isInReverseTrial: i, shouldShowReferralProgressBar: s } = e,
        {
            headingTop: n,
            showPill: a,
            shouldShowChurnVariant: l,
            premiumSubscription: r,
            userDiscountOffer: c,
            discountedPrice: d,
            buttonVisibilityRef: u,
        } = tv(),
        { analyticsLocations: m } = (0, j.Ay)(A.A.PREMIUM_MARKETING_HERO_CTA),
        x = (0, ex.uF)(Y.oW.MARKETING_PAGE_BANNER),
        g = null != r && r.status === eN.Dmq.CANCELED,
        p = null;
    if (null != x) {
        let { surface: e, id: t, promotionId: i, componentType: s } = x;
        p = (0, o.jsx)(eE.x, {
            componentId: t,
            componentType: s,
            promotionId: i,
            promotionBannerMarketingComponentFields: e,
        });
    }
    let h = (0, em.V)(),
        f = (0, eu.O)(),
        N = (0, z.U9)(f, tE.pe.TIER_2) ? tE.pe.TIER_2 : void 0,
        b = null != r && r.status !== eN.Dmq.ACCOUNT_HOLD && r.hasAnyPremiumNitro,
        E = (0, ei.A)(),
        T = E.isFractionalPremiumActive && !b && null == p && !l;
    if (i) return (0, o.jsx)(tT, { fpEndsAt: E.currentEntitlementEndsAt, className: t, buttonVisibilityRef: u });
    if (!g) {
        let e = T
            ? (0, o.jsxs)("div", {
                  className: th.UJ,
                  children: [
                      (0, o.jsx)(eC.A, { size: "md", subscriptionTier: h?.subscriptionTrial?.skuId ?? N }),
                      (0, o.jsx)(eI.A, {
                          variant: "secondary",
                          size: "md",
                          buttonTextOverride: ey.intl.string(ey.t["3KomGa"]),
                      }),
                  ],
              })
            : null;
        return (0, o.jsx)(tf, {
            className: t,
            headingTop: n,
            showPill: a,
            buttonVisibilityRef: u,
            shouldShowReferralProgressBar: s,
            marketingBanner: p,
            heroButtons: e,
        });
    }
    return l && null != c && null != r
        ? (0, o.jsx)(tI, {
              className: t,
              buttonVisibilityRef: u,
              userDiscountOffer: c,
              discountedPrice: d,
              premiumSubscription: r,
              analyticsLocations: m,
              headingTop: n,
              showPill: a,
              shouldShowReferralProgressBar: s,
              marketingBanner: p,
          })
        : (0, o.jsx)(tf, {
              className: t,
              headingTop: n,
              showPill: a,
              buttonVisibilityRef: u,
              shouldShowReferralProgressBar: s,
              marketingBanner: p,
          });
}
let [tR, tv] = (0, ea.A)(),
    t_ = function (e) {
        let { className: t, buttonVisibilityRef: i, userDiscountOffer: s, discountedPrice: n } = e,
            { analyticsLocations: a } = (0, j.Ay)(A.A.PREMIUM_MARKETING_HERO_CTA),
            l = (0, eo.ds)(),
            r = (0, ec.QQ)(),
            c = (0, g.bG)([O.A], () => O.A.getPremiumTypeSubscription()),
            u = null != c && c.status === eN.Dmq.CANCELED && null != s,
            m = r && !u,
            x = ey.intl.string(ey.t.qYKftX),
            p = (0, eT.m)(),
            { fractionalState: h, endsAt: f } = (0, ei.A)(),
            N = (0, et.Ay)(f, et.yE.CREDITS_ENDS_IN),
            b = h !== tE.xc.NONE && !l,
            E = ed.R.useConfig({ location: "nitro_home_credits_badge" }, { autoTrackExposure: b });
        b && (m = !0);
        let T = d.useMemo(() => {
                if (!b) return (0, o.jsx)(eb, { text: x });
                let e = ey.intl.format(ey.t["yR+oDD"], {
                    helpCenterLink: el.A.getArticleURL(eN.MVz.FRACTIONAL_PREMIUM_ABOUT),
                });
                return (0, o.jsx)($.A, {
                    text: e,
                    "aria-label": e.toString(),
                    tooltipClassName: th.YL,
                    position: "right",
                    children: (e) =>
                        (0, o.jsx)("div", {
                            ...e,
                            className: th.V_,
                            children: (0, o.jsx)("div", {
                                className: th.eL,
                                children: E ? (0, o.jsx)(eA, { text: N }) : (0, o.jsx)(eb, { text: N }),
                            }),
                        }),
                });
            }, [b, x, N, E]),
            I = d.useMemo(
                () => ({
                    headingTop: T,
                    showPill: m,
                    shouldShowChurnVariant: u,
                    premiumSubscription: c,
                    userDiscountOffer: s,
                    discountedPrice: n,
                    buttonVisibilityRef: i,
                }),
                [T, m, u, c, s, n, i],
            );
        return (0, o.jsx)(j.f5, {
            value: a,
            children: (0, o.jsx)(tR.Provider, {
                value: I,
                children: (0, o.jsx)(tC, { className: t, isInReverseTrial: l, shouldShowReferralProgressBar: p }),
            }),
        });
    };
var ty = i(28863),
    tP = i(92551),
    tS = i(637706),
    tD = i(788883),
    tM = i(308588),
    tO = i(212245),
    tk = i(706778),
    tU = i(498470),
    tL = i(807098),
    tG = i(821874);
function tw(e) {
    let { component: t } = e,
        { button: i, background: s, foreground: n, thirdPartyLogo: a } = t.surface,
        l = t.surface.description.trim(),
        { analyticsLocations: r } = (0, j.Ay)(A.A.PREMIUM_MARKETING_PERK_CARD),
        c = (0, tO.p)(),
        u = (0, tL.T)(s),
        m = null != u && "" !== u,
        x = (0, tL.T)(n, m),
        g = (0, tL.T)(a, m),
        p = (function (e) {
            if (null == e || e.buttonAction === tM.dz.UNSPECIFIED) return;
            let t = e.copy.trim();
            return "" !== t ? t : void 0;
        })(i),
        h = d.useMemo(
            () =>
                null != i
                    ? (0, tU.h3)({
                          buttonAction: i.buttonAction,
                          deeplinkSection: i.deeplinkSection,
                          applicationId: i.navigableStorefrontApplicationId?.value,
                          shopCollectionId: i.shopCollectionId?.value,
                          giftModalDestination: i.giftModalDestination,
                          analyticsLocations: r,
                          analyticsLocation: c.location,
                      })
                    : void 0,
            [c.location, r, i],
        );
    return (0, o.jsxs)(o.Fragment, {
        children: [
            (0, o.jsx)(tD.A, { componentType: t.componentType, componentId: t.id, promotionId: t.promotionId }),
            (0, o.jsx)(tk.S, {
                id: `nitro-perk-card-${t.id}`,
                title: t.surface.header.trim(),
                description: "" !== l ? l : void 0,
                caption: null != g && "" !== g ? (0, o.jsx)("img", { src: g, alt: "" }) : void 0,
                primaryAsset: x ?? void 0,
                backgroundAssetUrl: m ? u : void 0,
                ctaText: p,
                onCtaClick: null != p ? h : void 0,
                containerClassName: tG.Nr,
            }),
        ],
    });
}
var tB = i(700556);
function tH(e) {
    let { id: t, sectionClassName: i, heading: s, beforeGrid: n, grid: a, gridClassName: l } = e,
        r = tG.Ui;
    return (0, o.jsxs)("div", {
        id: t,
        className: i,
        children: [
            s,
            n,
            null != a ? (0, o.jsx)("div", { className: m()(r, null != n && tB.Jx, l), children: a }) : null,
        ],
    });
}
var tF = i(435558),
    tV = i(24197),
    tW = i(241572),
    tz = i(597758),
    tK = i(412260),
    tY = i(316511);
function tX(e) {
    return null != e.effectiveEndDate ? e.effectiveEndDate.getTime() + 1 : null;
}
function tq(e, t) {
    let i = e.filter((e) => e > t);
    return i.length > 0 ? Math.min(...i) : null;
}
function tZ() {
    var e;
    let t,
        i,
        s,
        n,
        a,
        l,
        r = (0, ex.uF)(Y.oW.NITRO_HOME_SECTION_HEADER),
        c =
            ((e = Y.oW.NITRO_PERK_CARD),
            d.useEffect(() => {
                (0, tz.BE)();
            }, []),
            (t = (0, g.yK)([tK.A, tW.A], () =>
                tK.A.getActiveMarketingComponentsBySurfaceUnprioritized(e).filter((e) =>
                    (0, tY.A)(tK.A.getMarketingPromotionForEligibility(e.promotionId), tW.A),
                ),
            )),
            (i = (0, g.yK)([tK.A], () => t.map((e) => tK.A.getMarketingPromotionForEligibility(e.promotionId)), [t])),
            (s = d.useMemo(
                () => [...i.map((e) => e?.endDate.getTime() ?? null), ...t.map(tX)].filter((e) => null != e),
                [t, i],
            )),
            (n = d.useCallback(() => tq(s, Date.now()), [s])),
            (a = d.useCallback(
                (e) => {
                    let t;
                    return (
                        !(function i() {
                            let n = Date.now(),
                                a = tq(s, n);
                            null == a ||
                                a - n >= ex.Th ||
                                (t = setTimeout(() => {
                                    (i(), e());
                                }, a - n));
                        })(),
                        () => clearTimeout(t)
                    );
                },
                [s],
            )),
            (l = d.useSyncExternalStore(a, n, n)),
            d.useMemo(
                () =>
                    t.filter((e, t) => {
                        var s;
                        return ((s = i[t]), !(null != s && (null == l || s.endDate.getTime() < l)));
                    }),
                [t, i, l],
            ));
    return {
        sectionHeader: r,
        perkCards: (0, d.useMemo)(() => {
            let e;
            return (
                (e = c.filter((e) => {
                    let { surface: t } = e;
                    return "" !== t.header.trim() && t.placements.includes(tV.U.NITRO_HOME);
                })),
                (0, tF.sortBy)(e, (e) => {
                    let { surface: t } = e;
                    return 0 === t.position ? 1 / 0 : t.position;
                })
            );
        }, [c]),
    };
}
var tJ = i(477106),
    tQ = i(762493);
function t$(e) {
    let { component: t } = e,
        i = (function (e) {
            if ("nitroHomeSectionHeader" !== e.properties.properties.oneofKind) return null;
            let { nitroHomeSectionHeader: t } = e.properties.properties,
                i = e.getFormatVariableValues(ey.intl.currentLocale),
                s = (0, tP.n)(t.header, i),
                n = (0, tP.n)(t.subheader, i),
                a = s.ok ? s.content.trim() : "",
                l = n.ok ? n.content.trim() : "";
            return "" === a && "" === l ? null : { header: a, subheader: l };
        })(t);
    if (null == i) return null;
    let { header: s, subheader: n } = i,
        a = (0, tS.C)(t.surface.helpArticle, "");
    return (0, o.jsxs)(q.B, {
        gap: 8,
        className: tG.R_,
        children: [
            (0, o.jsx)(tD.A, { componentType: t.componentType, componentId: t.id, promotionId: t.promotionId }),
            "" !== s && (0, o.jsx)(eW.D, { variant: "nitro-sm", className: tB.U6, children: s }),
            ("" !== n || null != a) &&
                (0, o.jsxs)(Z.E, {
                    variant: "body-md/medium",
                    color: "text-subtle",
                    children: [
                        n,
                        null != a &&
                            (0, o.jsxs)(o.Fragment, {
                                children: [
                                    "" !== n && " ",
                                    (0, o.jsx)(ty.Anchor, { href: a.url, children: a.linkText }),
                                ],
                            }),
                    ],
                }),
        ],
    });
}
function t0() {
    let { sectionHeader: e, perkCards: t } = tZ();
    return null == e || 0 === t.length
        ? null
        : (0, o.jsx)(tH, {
              id: `nitro-perk-section-${e.id}`,
              sectionClassName: m()(tJ.u, tQ.uW, tQ.Uv, tQ.qr),
              heading: (0, o.jsx)(t$, { component: e }),
              gridClassName: tJ.V,
              grid: t.map((e) => (0, o.jsx)(tw, { component: e }, e.id)),
          });
}
var t1 = i(820284),
    t2 = i(742589),
    t3 = i(392943),
    t6 = i(521440),
    t7 = i(603202),
    t8 = i(673992);
let t5 = function () {
    return (0, o.jsx)(t1.A, {
        section: eN.JJy.NAVIGATION,
        children: (0, o.jsx)(t2.A, {
            className: m()(t7.TQ, t8.C$),
            transparent: !0,
            role: "navigation",
            children: (0, o.jsxs)("div", {
                className: t7.Wc,
                children: [
                    (0, o.jsxs)("div", {
                        className: t8.wk,
                        children: [
                            (0, o.jsx)(J.NitroWheelIcon, { colorClass: t8.tr }),
                            (0, o.jsx)("span", {
                                role: "img",
                                "aria-label": ey.intl.string(ey.t.Ipxkog),
                                className: t8.Ss,
                                children: (0, o.jsx)(t3.A, { color: "currentColor" }),
                            }),
                        ],
                    }),
                    (0, o.jsxs)("div", {
                        className: t7.MQ,
                        children: [
                            (0, o.jsx)(t6.l, { size: "sm", location: A.A.PREMIUM_WISHLIST_NITRO_MEMBER_HUB }),
                            (0, o.jsx)(eI.A, { size: "sm", variant: "overlay-secondary" }),
                        ],
                    }),
                ],
            }),
        }),
    });
};
var t9 = i(325499),
    t4 = i(613412),
    ie = i(885574),
    it = i(993077),
    ii = i(139286),
    is = i(872725),
    ia = i(920050),
    il = i(51965),
    ir = i(375776),
    ic = i(727811),
    io = i(222652),
    id = i(336506),
    iu = i(934353);
function im(e) {
    let { openRewardModal: t } = e,
        i = (0, io.z)();
    if (i.kind === io.N.SUBSCRIBE)
        return (0, o.jsxs)("div", {
            className: iu.R$,
            children: [
                (0, o.jsx)(eC.A, {
                    defaultTextOverride: i.text,
                    variantOverride: "overlay-primary",
                    size: "md",
                    subscriptionTier: tE.pe.TIER_2,
                }),
                (0, o.jsx)(Q.$, { variant: "secondary", size: "md", text: ey.intl.string(ey.t.hvVgAZ), onClick: t }),
            ],
        });
    let s =
        i.claimStatus === ic.P.CLAIMED
            ? { text: ey.intl.string(id.default.Plwzgf) }
            : { text: ey.intl.string(ey.t.hvVgAZ) };
    return (0, o.jsxs)(o.Fragment, {
        children: [
            (0, o.jsxs)("div", {
                className: iu.R$,
                children: [
                    (0, o.jsx)(il.A, {
                        variant: "overlay-primary",
                        size: "md",
                        text: i.text,
                        icon: i.icon,
                        iconPosition: i.iconPosition,
                        onClick: i.onClick,
                        disabled: i.disabled,
                        loading: i.loading,
                    }),
                    (0, o.jsx)(Q.$, {
                        variant: "secondary",
                        size: "md",
                        ...s,
                        onClick: t,
                        disabled: i.requestInProgress,
                    }),
                ],
            }),
            i.claimStatus === ic.P.CLAIM_IN_PROGRESS &&
                (0, o.jsxs)("div", {
                    className: iu.ed,
                    children: [
                        (0, o.jsx)(ie.CircleInformationIcon, { size: "xs", color: "var(--text-subtle)" }),
                        (0, o.jsx)(Z.E, {
                            variant: "body-xs/medium",
                            color: "text-subtle",
                            children: ey.intl.string(id.default.Fs74z9),
                        }),
                    ],
                }),
        ],
    });
}
function ix(e) {
    let { glowing: t = !1 } = e;
    (0, ii.A)({
        type: t4.ImpressionTypes.VIEW,
        name: t4.ImpressionNames.PERK_DISCOVERABILITY_CARD,
        properties: { name: ia.XBOX_PREMIUM_PERK_HERO_ID, third_party_partner: "xbox" },
    });
    let { analyticsLocations: s } = (0, j.Ay)(A.A.CROISSANT_PREMIUM_HERO_CARD),
        n = d.useCallback(() => {
            (0, X.mM)(async () => {
                let { default: e } = await Promise.all([i.e(878140), i.e(532203)]).then(i.bind(i, 15654));
                return (t) => (0, o.jsx)(e, { ...t, sourceAnalyticsLocations: s });
            });
        }, [s]);
    return (0, o.jsx)(eh.N, {
        theme: eN.NJ8.DARK,
        children: (e) =>
            (0, o.jsx)(j.f5, {
                value: s,
                children: (0, o.jsx)("div", {
                    className: m()(e, iu.kL),
                    children: (0, o.jsx)(is.A, {
                        cardType: it.s.CUSTOM,
                        cardClassName: iu.Nr,
                        glowing: t,
                        hueRotate: 25,
                        glowAmount: 2,
                        blurAmount: 10,
                        children: (0, o.jsxs)("div", {
                            className: iu.XF,
                            children: [
                                (0, o.jsxs)("div", {
                                    className: iu.j,
                                    children: [
                                        (0, o.jsx)("div", { className: iu._g }),
                                        (0, o.jsx)("div", { className: iu.$h }),
                                        (0, o.jsx)("div", { className: iu.Rv }),
                                        (0, o.jsx)("div", { className: iu.Lw }),
                                        (0, o.jsx)("div", { className: iu.mR }),
                                    ],
                                }),
                                (0, o.jsxs)("div", {
                                    className: iu.Qs,
                                    children: [
                                        (0, o.jsx)("img", {
                                            className: iu.wm,
                                            src: "https://cdn.discordapp.com/assets/content/97981d492e2bd23cc19ff99d252811c75ed96226d81e8209f1038115a861a2a3.png",
                                            alt: "Xbox Game Pass",
                                        }),
                                        (0, o.jsx)(eW.D, {
                                            variant: "display-md",
                                            color: "text-strong",
                                            className: iu.DD,
                                            children: ey.intl.string(id.default.RGT513),
                                        }),
                                        (0, o.jsx)(Z.E, {
                                            variant: "body-md/normal",
                                            color: "text-strong",
                                            className: iu.h_,
                                            children: ey.intl.string(id.default["+pTnsf"]),
                                        }),
                                        (0, o.jsx)(im, { openRewardModal: n }),
                                    ],
                                }),
                            ],
                        }),
                    }),
                }),
            }),
    });
}
var ig = i(7684),
    ip = i(112992);
let ih = () =>
    (0, o.jsxs)("div", {
        className: ig.X,
        children: [
            (0, o.jsx)("div", {
                className: ig.W,
                children: (0, o.jsx)(ie.CircleInformationIcon, { size: "xxs", color: eJ.A.colors.ICON_MUTED }),
            }),
            (0, o.jsx)(Z.E, {
                variant: "body-xs/medium",
                color: "text-subtle",
                children: ey.intl.string(id.default.Fs74z9),
            }),
        ],
    });
function iN(e) {
    let { className: t, containerClassName: i, glowing: s } = e,
        n = (0, io.z)(),
        a = { isThirdPartyPerk: !0, subscriptionRequired: !0 },
        l =
            n.kind === io.N.SUBSCRIBE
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
        r = n.kind === io.N.DEFAULT && n.claimStatus === ic.P.CLAIM_IN_PROGRESS;
    return (0, o.jsx)(tk.S, {
        id: ia.XBOX_PREMIUM_PERK_CARD_ID,
        title: ey.intl.string(id.default.UVL9tD),
        description: ey.intl.string(id.default["I+IXr0"]),
        ...l,
        footerContent: r ? (0, o.jsx)(ih, {}) : void 0,
        className: t,
        containerClassName: i,
        glowing: s,
        backgroundAssetUrl:
            "https://cdn.discordapp.com/assets/content/d4df72c6296aa03acfcacf6e63591b9ad917c4a12fa14aa726e6ce65e749a436.png",
        caption: (0, o.jsx)("img", { src: ip.A, alt: "Xbox Game Pass" }),
        blurTint: "#054B16",
        analyticsOptions: { thirdPartyPartner: "xbox" },
    });
}
function iA(e) {
    let { analyticsLocations: t } = (0, j.Ay)(A.A.CROISSANT_PREMIUM_PERK_CARD);
    return (0, o.jsx)(j.f5, { value: t, children: (0, o.jsx)(iN, { ...e }) });
}
var ij = i(744082),
    ib = i(261995),
    iE = i(722793),
    iT = i(517846),
    iI = i(669700),
    iC = i(398523),
    iR = i(881373),
    iv = i(555393),
    i_ = i(852218),
    iy = i(52530),
    iP = i(116420),
    iS = i(88210),
    iD = i(612413);
i(675772);
var iM = i(464660),
    iO = i(107540),
    ik = i(30838),
    iU = i(952645),
    iL = i(653684),
    iG = i(45116),
    iw = i(679502);
let iB = "xgpp";
function iH(e) {
    let { card: t, backgroundAssetUrl: i, blurTint: s, glowing: n, autoClickCta: a } = e;
    return (0, o.jsx)("div", {
        className: tB.JE,
        children: (0, o.jsx)(tk.S, {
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
        { sectionHeader: s, perkCards: n } = tZ(),
        a = null == s ? n : [],
        l = (0, t9.b)("premium_subscriber_home_rewards");
    (0, ij.A)(tE.tv);
    let {
            logitechCard: r,
            steelseriesCard: c,
            youtubeCard: u,
            voicemodCard: x,
            macaronCard: p,
            codeBlurpleCard: h,
        } = (function () {
            let e,
                t,
                { analyticsLocations: i } = (0, j.Ay)(A.A.PREMIUM_MARKETING_PERK_CARD),
                s = ((e = (0, iy.eh)()), (t = (0, iy.fR)()), null != e ? e : t),
                n = (0, iR.YS)({ location: "useWhatsNewPerkCards" }).functionalityEnabled,
                a = iC.A.useConfig({ location: "PremiumWhatsNewSection" }).enabled,
                l = (0, iD.mh)({ location: "useThirdPartyPartnerPerkCards" }),
                { enabled: r } = iP.A.useConfig({ location: "useThirdPartyPartnerPerkCards" }),
                c = (0, g.bG)([tK.A], () => tK.A.getPromotionsByPartner(i_.uV).recurring.length > 0),
                u = null === (0, iv.N)(),
                m = (0, ib.fY)({ location: "useThirdPartyPartnerPerkCards" }),
                { currentDate: x, nDaysInMonth: p } = (0, d.useMemo)(() => {
                    let e = new Date();
                    return { currentDate: e, nDaysInMonth: new Date(e.getFullYear(), e.getMonth() + 1, 0).getDate() };
                }, []);
            return (0, d.useMemo)(() => {
                let e = n
                        ? {
                              id: ia.LOGITECH_3PP_CARD_ID,
                              title: ey.intl.string(iO.default.OlObRa),
                              description: ey.intl.format(iO.default.ZGOJ8R, {
                                  discountPercent: 30,
                                  termsUrl: el.A.getArticleURL(eN.MVz.LOGITECH_PROMOTION),
                              }),
                              subscriptionRequired: !0,
                              isThirdPartyPerk: !0,
                              progress: x.getDate() / p,
                              ctaText: ey.intl.string(ey.t.w7s5Qr),
                              onCtaClick: () =>
                                  (0, iS.P)({
                                      partnerIds: [i_.XY],
                                      title: ey.intl.string(iO.default["2I7nK+"]),
                                      subtitle: ey.intl.format(iO.default.W8jOD0, {
                                          termsUrl: el.A.getArticleURL(eN.MVz.LOGITECH_PROMOTION),
                                      }),
                                      analyticsLocations: i,
                                  }),
                              blurTint: "#2E213D",
                              backgroundAssetUrl:
                                  "https://cdn.discordapp.com/assets/content/2cc5d80403549735a2556ca7fd31d7b773826f7e46cd2a301aadb2330059d323.svg",
                              caption: (0, o.jsx)("img", {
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
                              id: ia.RECURRING_3P_PROMOTIONS_CARD_ID,
                              title: ey.intl.string(ey.t.m7PucM),
                              description: ey.intl.format(ey.t["1Zw6xL"], {}),
                              subscriptionRequired: !0,
                              isThirdPartyPerk: !0,
                              caption: (0, o.jsx)("img", { src: "/assets/aae9b13becd816cf.svg", alt: "SteelSeries" }),
                              backgroundAssetUrl:
                                  "https://cdn.discordapp.com/assets/content/202c441e48d2930f99f9519c9699fb047af18c4d0ec0cb490480a9a6f9d326ec.webp",
                              progress: x.getDate() / p,
                              ctaText: ey.intl.string(ey.t.w7s5Qr),
                              onCtaClick: () =>
                                  (0, iS.P)({
                                      partnerIds: [i_.KS],
                                      title: ey.intl.string(ey.t["7ioAjs"]),
                                      subtitle: ey.intl.format(ey.t.LOYRxB, {
                                          helpCenterLink: el.A.getArticleURL(eN.MVz.RECURRING_PROMOTION),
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
                              id: ia.YOUTUBE_3PP_CARD_ID,
                              title: ey.intl.string(iL.default["BdIVB+"]),
                              description: ey.intl.format(iL.default["cCl3+a"], {
                                  discountPercentage: 20,
                                  months: 6,
                                  helpCenterUrl: el.A.getArticleURL(eN.MVz.YOUTUBE_PROMOTION),
                              }),
                              isThirdPartyPerk: !0,
                              subscriptionRequired: !0,
                              backgroundAssetUrl:
                                  "https://cdn.discordapp.com/assets/content/e07fd53d33f374f567964ff5b7843f09bc6943288891cfed6e573df04ba9741c.webp",
                              blurTint: "#18181C",
                              caption: (0, o.jsx)("img", { src: iw.A, alt: "YouTube Premium" }),
                              ctaText: ey.intl.string(iM.default.fcopjf),
                              onCtaClick: () =>
                                  (0, iS.P)({
                                      partnerIds: [i_.NC],
                                      analyticsLocations: i,
                                      title: ey.intl.string(iL.default.TDZUui),
                                      subtitle: ey.intl.format(iL.default.dueYf1, {
                                          helpCenterUrl: el.A.getArticleURL(eN.MVz.YOUTUBE_PROMOTION),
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
                        r && c
                            ? {
                                  id: ia.VOICEMOD_3PP_CARD_ID,
                                  title: ey.intl.string(iU.default.pkGxhZ),
                                  description: ey.intl.string(iU.default.Gspm9q),
                                  pillText: ey.intl.string(ey.t.y2b7CA),
                                  subscriptionRequired: !0,
                                  isThirdPartyPerk: !0,
                                  caption: (0, o.jsx)("img", { src: iG.A, alt: "Voicemod" }),
                                  backgroundAssetUrl:
                                      "https://cdn.discordapp.com/assets/content/23ff9f25ac6efd389d67344c19a24180cdaee8313c2ac6a04c308333fb5a280c.png",
                                  blurTint: "#1C163A",
                                  progress: x.getDate() / p,
                                  ctaText: ey.intl.string(ik.default.vlafDc),
                                  onCtaClick: () =>
                                      (0, iS.P)({
                                          partnerIds: [i_.uV],
                                          title: ey.intl.string(iU.default.AX5oOl),
                                          subtitle: ey.intl.format(ik.default.fqtaGq, {
                                              termsUrl: el.A.getArticleURL(eN.MVz.VOICEMOD_PROMOTION),
                                          }),
                                          analyticsLocations: i,
                                      }),
                                  analyticsOptions: { thirdPartyPartner: i_.uV },
                                  ctaDisabled: u,
                                  ctaLoading: u,
                              }
                            : null,
                    macaronCard: m,
                    codeBlurpleCard: s,
                };
            }, [m, s, i, x, n, p, a, l, r, c, u]);
        })(),
        { phase: f } = (0, ib.vc)({ location: "NitroRewardsSection" }),
        N =
            null != p
                ? {
                      card: p,
                      backgroundAssetUrl:
                          f === iE.H.PHASE_ONE
                              ? "https://cdn.discordapp.com/assets/content/dacaa1d04c91ae0beefcbce25518899d11a943e10437ded70a6d594a03cf9535.png"
                              : "https://cdn.discordapp.com/assets/content/d6bc70e4b19392250948d59f11fcdb7360b2ed7fa636f8d9ab30c199a728a7c6.png",
                      blurTint: "#001E73",
                  }
                : null != u
                  ? {
                        card: u,
                        backgroundAssetUrl:
                            "https://cdn.discordapp.com/assets/content/6936886d1c55035bd3f56b7594d80dd08e7d3e859be8630f3ef667b338a1dd78.webp",
                        blurTint: "#3E000C",
                    }
                  : null,
        b = null != N ? N.card.id : null,
        E = l && null == N,
        T =
            a.length > 0 ||
            l ||
            null != r ||
            null != c ||
            null != h ||
            (null != p && p.id !== b) ||
            (null != u && u.id !== b) ||
            null != x,
        I = null;
    return (null != N
        ? (I = (0, o.jsx)(iH, {
              card: N.card,
              backgroundAssetUrl: N.backgroundAssetUrl,
              blurTint: N.blurTint,
              glowing: t === iB || i === N.card.id,
              autoClickCta: i === N.card.id,
          }))
        : E && (I = (0, o.jsx)("div", { className: tB.JE, children: (0, o.jsx)(ix, { glowing: t === iB }) })),
    null != I || T)
        ? (0, o.jsx)(tH, {
              id: iB,
              sectionClassName: m()(tQ.uW, tQ.Uv, tQ.qr),
              heading: (0, o.jsx)(eW.D, {
                  variant: "nitro-sm",
                  className: m()(tG.R_, tB.U6),
                  children: ey.intl.string(ey.t.NG1e6l),
              }),
              beforeGrid: I,
              grid: T
                  ? (0, o.jsxs)(o.Fragment, {
                        children: [
                            a.map((e) => (0, o.jsx)(tw, { component: e }, e.id)),
                            null != x && (0, o.jsx)(tk.S, { ...x, containerClassName: tG.Nr, glowing: i === x.id }),
                            null != h && (0, o.jsx)(tk.S, { ...h, containerClassName: tG.Nr, glowing: i === h.id }),
                            null != p &&
                                p.id !== b &&
                                (0, o.jsx)(tk.S, {
                                    ...p,
                                    containerClassName: tG.Nr,
                                    glowing: i === p.id,
                                    autoClickCta: i === p.id,
                                }),
                            null != u &&
                                u.id !== b &&
                                (0, o.jsx)(tk.S, {
                                    ...u,
                                    containerClassName: tG.Nr,
                                    glowing: i === u.id,
                                    autoClickCta: i === u.id,
                                }),
                            l &&
                                (0, o.jsx)(iA, {
                                    containerClassName: tG.Nr,
                                    glowing: i === ia.XBOX_PREMIUM_PERK_CARD_ID,
                                }),
                            null != r && (0, o.jsx)(tk.S, { ...r, containerClassName: tG.Nr, glowing: i === r.id }),
                            null != c && (0, o.jsx)(tk.S, { ...c, containerClassName: tG.Nr, glowing: i === c.id }),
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
        { analyticsLocations: l } = (0, j.Ay)(A.A.CHURN_DISCOUNT_PERSISTENT_CTA),
        r = (0, tt.z)({
            transform: t ? "translateY(-100%)" : "translateY(0%)",
            opacity: +!!t,
            config: { tension: 120, friction: 12 },
        });
    return (0, o.jsx)(te.animated.div, {
        className: m()(iV.iE, { [iV.q4]: !t }),
        style: r,
        children: (0, o.jsxs)("div", {
            className: iV.iJ,
            children: [
                (0, o.jsx)("img", { alt: "", src: iW, className: iV.oU }),
                (0, o.jsxs)("div", {
                    className: iV.iQ,
                    children: [
                        (0, o.jsx)(eW.D, {
                            variant: "heading-sm/semibold",
                            color: "text-strong",
                            children: ey.intl.format(ey.t["3yZP0G"], { percent: n.discount.amount }),
                        }),
                        (0, o.jsx)(Z.E, {
                            variant: "body-sm/medium",
                            color: "text-default",
                            children: ey.intl.format(ey.t["3Q4wCy"], {
                                numMonths: n.discount.intervalCount,
                                discountedPrice: a,
                                billingPeriod: (0, er.Ke)(n.discount.intervalType),
                            }),
                        }),
                    ],
                }),
                (0, o.jsx)(Q.$, {
                    variant: "expressive",
                    icon: J.NitroWheelIcon,
                    size: "md",
                    text: ey.intl.string(ey.t.zrCzVB),
                    onClick: () =>
                        void (0, X.mM)(async () => {
                            let { default: e } = await Promise.all([
                                i.e(489361),
                                i.e(227853),
                                i.e(470126),
                                i.e(149697),
                                i.e(128804),
                                i.e(60882),
                                i.e(71151),
                                i.e(286615),
                                i.e(735042),
                                i.e(311541),
                                i.e(795854),
                                i.e(870088),
                                i.e(300641),
                                i.e(747802),
                                i.e(966366),
                                i.e(795345),
                                i.e(153302),
                                i.e(807003),
                                i.e(88683),
                                i.e(983513),
                                i.e(216806),
                                i.e(363094),
                                i.e(324469),
                                i.e(70379),
                                i.e(417333),
                                i.e(127962),
                                i.e(517888),
                                i.e(959880),
                                i.e(951635),
                                i.e(22921),
                                i.e(11301),
                                i.e(861060),
                                i.e(364827),
                                i.e(626565),
                                i.e(486137),
                                i.e(80421),
                                i.e(206027),
                                i.e(393471),
                                i.e(633983),
                                i.e(678157),
                                i.e(223219),
                                i.e(40291),
                                i.e(544571),
                                i.e(523276),
                                i.e(812042),
                                i.e(729963),
                                i.e(830938),
                                i.e(538513),
                                i.e(325047),
                                i.e(50097),
                                i.e(168482),
                                i.e(594161),
                                i.e(435432),
                                i.e(492618),
                                i.e(80347),
                                i.e(52513),
                            ]).then(i.bind(i, 336888));
                            return (t) =>
                                (0, o.jsx)(e, {
                                    ...t,
                                    premiumSubscription: s,
                                    analyticsLocations: l,
                                    initialStep: eD.g.CONFIRM_DISCOUNT,
                                });
                        }),
                }),
            ],
        }),
    });
};
var iK = i(761508),
    iY = i(151869),
    iX = i(62617),
    iq = i(387103);
function iZ(e) {
    let { alt: t, ariaLabel: i, ariaHidden: s, role: n, width: a, height: l, className: r, style: c } = e,
        u = d.useMemo(
            () => (0, iX.H)({ width: a, height: l, intrinsicWidth: 288, intrinsicHeight: 192, style: c }),
            [a, l, c],
        );
    return (0, o.jsx)("img", {
        style: u,
        src: iq.A,
        className: (0, iX.Z)(r),
        alt: t,
        "aria-label": i,
        "aria-hidden": s,
        role: n ?? "img",
    });
}
let iJ =
    "https://cdn.discordapp.com/assets/content/a89ff8a07704142beff857453a6c8aa15400cf711f8fe3cbbfa7ff4f0b2a334f.svg";
function iQ(e) {
    let { alt: t, ariaLabel: i, ariaHidden: s, role: n, width: a, height: l, className: r, style: c } = e,
        u = d.useMemo(
            () => (0, iX.H)({ width: a, height: l, intrinsicWidth: 288, intrinsicHeight: 162, style: c }),
            [a, l, c],
        );
    return (0, o.jsx)("img", {
        style: u,
        src: iJ,
        className: (0, iX.Z)(r),
        alt: t,
        "aria-label": i,
        "aria-hidden": s,
        role: n ?? "img",
    });
}
var i$ = i(93712);
function i0(e) {
    let { alt: t, ariaLabel: i, ariaHidden: s, role: n, width: a, height: l, className: r, style: c } = e,
        u = d.useMemo(
            () => (0, iX.H)({ width: a, height: l, intrinsicWidth: 288, intrinsicHeight: 192, style: c }),
            [a, l, c],
        );
    return (0, o.jsx)("img", {
        style: u,
        src: i$.A,
        className: (0, iX.Z)(r),
        alt: t,
        "aria-label": i,
        "aria-hidden": s,
        role: n ?? "img",
    });
}
var i1 = i(345394);
function i2(e) {
    let { alt: t, ariaLabel: i, ariaHidden: s, role: n, width: a, height: l, className: r, style: c } = e,
        u = d.useMemo(
            () => (0, iX.H)({ width: a, height: l, intrinsicWidth: 288, intrinsicHeight: 192, style: c }),
            [a, l, c],
        );
    return (0, o.jsx)("img", {
        style: u,
        src: i1.A,
        className: (0, iX.Z)(r),
        alt: t,
        "aria-label": i,
        "aria-hidden": s,
        role: n ?? "img",
    });
}
var i3 = i(78211);
function i6(e) {
    let { alt: t, ariaLabel: i, ariaHidden: s, role: n, width: a, height: l, className: r, style: c } = e,
        u = d.useMemo(
            () => (0, iX.H)({ width: a, height: l, intrinsicWidth: 288, intrinsicHeight: 162, style: c }),
            [a, l, c],
        );
    return (0, o.jsx)("img", {
        style: u,
        src: "https://cdn.discordapp.com/assets/content/2d617cf5c40353ca4ec6ac76e1a48f6781439c18db06b8cfab0f194358abe555.svg",
        className: (0, iX.Z)(r),
        alt: t,
        "aria-label": i,
        "aria-hidden": s,
        role: n ?? "img",
    });
}
var i7 = i(95278);
function i8(e) {
    let { alt: t, ariaLabel: i, ariaHidden: s, role: n, width: a, height: l, className: r, style: c } = e,
        u = d.useMemo(
            () => (0, iX.H)({ width: a, height: l, intrinsicWidth: 288, intrinsicHeight: 162, style: c }),
            [a, l, c],
        );
    return (0, o.jsx)("img", {
        style: u,
        src: "https://cdn.discordapp.com/assets/content/8a9a80f2b924da025612a160c7dc74c5e0fe675a90e3424737e6c5927739a6d0.svg",
        className: (0, iX.Z)(r),
        alt: t,
        "aria-label": i,
        "aria-hidden": s,
        role: n ?? "img",
    });
}
function i5(e) {
    let { alt: t, ariaLabel: i, ariaHidden: s, role: n, width: a, height: l, className: r, style: c } = e,
        u = d.useMemo(
            () => (0, iX.H)({ width: a, height: l, intrinsicWidth: 288, intrinsicHeight: 162, style: c }),
            [a, l, c],
        );
    return (0, o.jsx)("img", {
        style: u,
        src: "https://cdn.discordapp.com/assets/content/3ba8fce33a4733cdbadc10ac378d1b5523b0c0961e7edc74372c159e3009727f.svg",
        className: (0, iX.Z)(r),
        alt: t,
        "aria-label": i,
        "aria-hidden": s,
        role: n ?? "img",
    });
}
var i9 = i(996682);
function i4(e) {
    let { color: t = eJ.A.colors.ICON_STRONG, "aria-label": i, "aria-hidden": s, role: n, width: a, height: l } = e,
        r = d.useMemo(() => (0, iX.H)({ width: a, height: l, intrinsicWidth: 100, intrinsicHeight: 80 }), [a, l]);
    return (0, o.jsxs)("svg", {
        ...(0, i9.A)({ "aria-label": i, "aria-hidden": s, role: n }),
        style: r,
        viewBox: "0 0 100 80",
        fill: t.css,
        children: [
            (0, o.jsx)("g", {
                clipPath: "url(#a)",
                children: (0, o.jsx)("path", {
                    fill: t.css,
                    d: "M69.14 40c0 5.63-4.25 9.82-9.97 9.82-5.71 0-9.96-4.19-9.96-9.82s4.25-9.82 9.96-9.82c5.72 0 9.97 4.19 9.97 9.82Zm30.43 0c0 21.87-17.94 39.3-40.4 39.3-19.26 0-35.07-12.71-39.32-30.13H11.2L7.22 30.83h12.76c1.2-4.19 3.05-8.25 5.45-11.79H4.7L.7.71h57.27C82.16.7 99.57 18.13 99.57 40Zm-19.14 0c0-11.66-9.43-20.96-21.26-20.96-11.82 0-21.25 9.3-21.25 20.96s9.43 20.96 21.25 20.96c11.83 0 21.26-9.3 21.26-20.96Z",
                }),
            }),
            (0, o.jsx)("defs", {
                children: (0, o.jsx)("clipPath", {
                    id: "a",
                    children: (0, o.jsx)("path", { fill: t.css, d: "M0 0h100v80H0z" }),
                }),
            }),
        ],
    });
}
function se(e) {
    let { alt: t, ariaLabel: i, ariaHidden: s, role: n, width: a, height: l, className: r, style: c } = e,
        u = d.useMemo(
            () => (0, iX.H)({ width: a, height: l, intrinsicWidth: 288, intrinsicHeight: 162, style: c }),
            [a, l, c],
        );
    return (0, o.jsx)("img", {
        style: u,
        src: "https://cdn.discordapp.com/assets/content/1314d17fb23c01337cac4bfdaaff48c5e6ac1f515b0647f0964922b988f095c1.svg",
        className: (0, iX.Z)(r),
        alt: t,
        "aria-label": i,
        "aria-hidden": s,
        role: n ?? "img",
    });
}
var st = i(78701);
function si(e) {
    let { alt: t, ariaLabel: i, ariaHidden: s, role: n, width: a, height: l, className: r, style: c } = e,
        u = d.useMemo(
            () => (0, iX.H)({ width: a, height: l, intrinsicWidth: 288, intrinsicHeight: 192, style: c }),
            [a, l, c],
        );
    return (0, o.jsx)("img", {
        style: u,
        src: st.A,
        className: (0, iX.Z)(r),
        alt: t,
        "aria-label": i,
        "aria-hidden": s,
        role: n ?? "img",
    });
}
var ss = i(462887),
    sn = i(736653),
    sa = i(462463),
    sl = i(219882),
    sr = i(105909),
    sc = i(208223),
    so = i(731738),
    sd = i(913379),
    su = i(403362),
    sm = i(286348),
    sx = i(923079),
    sg = i(735980),
    sp = (((l = {}).WHATS_NEW = "whats_new"), (l.FAVORITES = "favorites"), l),
    sh = i(696292),
    sf = i(914313),
    sN = i(321538),
    sA = i(892227),
    sj = i(81466),
    sb = i(777462),
    sE = i(749012);
let sT = function () {
    let { passesGeneralUIInvariant: e, programReward: t } = (0, H.F)();
    if (!e || null == t) return null;
    let i =
        null != t.next_reward_date && "" !== t.next_reward_date
            ? Math.max(1, (0, sA.default)(new Date(t.next_reward_date), new Date()))
            : null;
    return (0, o.jsxs)("div", {
        className: sE.kL,
        children: [
            null != i &&
                (0, o.jsxs)("div", {
                    className: sE.nM,
                    children: [
                        (0, o.jsxs)("div", {
                            className: sE.Pf,
                            children: [
                                (0, o.jsx)(sj.CalendarIcon, { size: "sm", color: eJ.A.colors.TEXT_DEFAULT }),
                                (0, o.jsx)(Z.E, {
                                    variant: "body-sm/medium",
                                    color: "text-default",
                                    children: ey.intl.string(sb.default.H2M13c),
                                }),
                            ],
                        }),
                        (0, o.jsx)(Z.E, {
                            variant: "body-sm/medium",
                            color: "text-default",
                            children: ey.intl.format(sb.default.xedPIb, { days: i }),
                        }),
                    ],
                }),
            null != i && t.total_rewarded_from_program > 0 && (0, o.jsx)("div", { className: sE.yF }),
            t.total_rewarded_from_program > 0 &&
                (0, o.jsxs)("div", {
                    className: sE.nM,
                    children: [
                        (0, o.jsxs)("div", {
                            className: sE.Pf,
                            children: [
                                (0, o.jsx)(eZ.OrbsIcon, { size: "sm", color: eJ.A.colors.TEXT_DEFAULT }),
                                (0, o.jsx)(Z.E, {
                                    variant: "body-sm/medium",
                                    color: "text-default",
                                    children: ey.intl.string(sb.default.F7Bhsg),
                                }),
                            ],
                        }),
                        (0, o.jsx)(Z.E, {
                            variant: "body-sm/medium",
                            color: "text-default",
                            children: ey.intl.format(sb.default.UDwsvL, { orbsCount: t.total_rewarded_from_program }),
                        }),
                    ],
                }),
        ],
    });
};
var sI = i(221596),
    sC = i(799544);
function sR(e) {
    var t;
    let i,
        s,
        n,
        a,
        l,
        r,
        { shouldShowBonusOrbsUX: c, multiplier: u } = (0, sf.lk)(sI.rE.NITRO_HOME_MARKETING),
        { isEligible: x, programReward: p } = (0, H.F)();
    return {
        nitroOrbsRewardsCard:
            ((t = (0, d.useMemo)(
                () =>
                    !x || null == p || null == p.reward_amount || p.reward_amount <= 0
                        ? null
                        : {
                              id: ia.NITRO_ORBS_REWARDS_CARD_ID,
                              title: ey.intl.string(sb.default.hx5AFp),
                              description: ey.intl.format(sb.default.wq3CF2, { orbsCount: p.reward_amount }),
                              primaryAsset: "/assets/8f530451dce1ccc0.svg",
                              primaryAssetClassName: m()(sC.lH, sC.yK),
                              footerContent: (0, o.jsx)(sT, {}),
                              ctaText: ey.intl.string(sb.default.BxjHiu),
                              onCtaClick: () => (0, P.pX)(eN.BVt.COLLECTIBLES_SHOP_WITH_TAB(e7.G2.ORBS)),
                          },
                [x, p],
            )),
            (i = (0, sx.A)({ location: "useNorbsNitroOrbsRewardsCard" })),
            (s = (0, g.bG)([D.default], () => D.default.getCurrentUser())),
            (n = s?.perks != null),
            (l = null != (a = s?.premiumType) ? String(a) : "none"),
            (r = null != t),
            (0, d.useEffect)(() => {
                r &&
                    null != e &&
                    sd.A.increment({
                        name: so.K.NORBS_NITRO_ORBS_CARD_STATE,
                        tags: [`experience:${i}`, `surface:${e}`, `perks_loaded:${n}`, `premium_tier:${l}`],
                    });
            }, [r, e, i, n, l]),
            (0, d.useMemo)(() => {
                if (null == t) return null;
                switch (i) {
                    case sx.m.DEFAULT:
                        return t;
                    case sx.m.DEPRECATED_XBOX:
                    case sx.m.REMOVED:
                    case sx.m.REMOVED_XBOX:
                        return null;
                    case sx.m.DEPRECATED:
                        return {
                            ...t,
                            title: ey.intl.string(sg.default.LG4Fft),
                            description: ey.intl.format(sg.default["69NJ0X"], { date: sm.Ds }),
                            pillText: ey.intl.formatToPlainString(ey.t["7D8r4F"], {
                                expiryDate: sm.Ds.toLocaleDateString(ey.intl.currentLocale, {
                                    month: "short",
                                    day: "numeric",
                                }),
                            }),
                            footerContent: void 0,
                        };
                    default:
                        return (0, su.xb)(i);
                }
            }, [t, i])),
        questOrbMultiplierCard: (0, d.useMemo)(
            () =>
                c
                    ? {
                          id: ia.QUEST_ORB_MULTIPLIER_CARD_ID,
                          title: ey.intl.string(ey.t.Csf5Ol),
                          description: ey.intl.format(ey.t.NpUfej, { bonusOrbMultiplier: u }),
                          primaryAsset:
                              "https://cdn.discordapp.com/assets/content/6a45cf480a4894d29a155fbc23df4dca701a69e7f09227ef964a61bdb6e5833a.png",
                          ctaText: ey.intl.string(ey.t.jVcuVY),
                          onCtaClick: () => (0, sN.mA)({ fromContent: sh.u.NITRO_HOME_PERK_CARD }),
                          primaryAssetClassName: sC.Nf,
                      }
                    : null,
            [c, u],
        ),
    };
}
var sv = i(975807),
    s_ = i(95035),
    sy = i(728666),
    sP = i(88001),
    sS = i(707328),
    sD = i(817577);
function sM() {
    (0, sv.A)(sP.TE);
}
function sO(e) {
    let t = (0, sy.O9)(),
        s = (0, g.bG)([O.A], () => O.A.getPremiumTypeSubscription()),
        n = s?.hasActiveTrial ?? !1,
        a = (0, d.useCallback)(() => {
            n
                ? (0, X.mM)(async () => {
                      let { default: e } = await i.e(499709).then(i.bind(i, 516044));
                      return (t) => (0, o.jsx)(e, { ...t });
                  })
                : (0, y.A)({
                      subscriptionTier: tE.pe.TIER_2,
                      initialPlanId: tE.gD.PREMIUM_GROUP_MONTH,
                      analyticsLocations: e,
                  });
        }, [e, n]);
    return (0, d.useMemo)(
        () =>
            t
                ? {
                      id: ia.PREMIUM_GROUP_CARD_ID,
                      title: ey.intl.string(sS.default.YkvksF),
                      description: (0, o.jsxs)(o.Fragment, {
                          children: [
                              ey.intl.formatToPlainString(sS.default.JlyGQj, {
                                  totalSeats: 6,
                                  premiumGroupProductName: (0, sP.DP)(),
                              }),
                              (0, o.jsx)("div", {
                                  className: sC.LF,
                                  children: (0, o.jsx)(s_.A, {
                                      onClick: sM,
                                      children: ey.intl.string(sS.default.yYyGJH),
                                  }),
                              }),
                          ],
                      }),
                      pillText: ey.intl.string(ey.t.oW0eUd),
                      primaryAsset: sD,
                      ctaIcon: J.NitroWheelIcon,
                      ctaIconPosition: "start",
                      ctaText: ey.intl.string(ey.t.IJI7yk),
                      onCtaClick: a,
                  }
                : null,
        [a, t],
    );
}
var sk = i(793943),
    sU = i(169099),
    sL = i(506988),
    sG = i(590202),
    sw = i(332560),
    sB = i(62234),
    sH = i(324061),
    sF = i(464066),
    sV = i(804564),
    sW = i(818349),
    sz = i(419490),
    sK = i(424739),
    sY = i(572164),
    sX = i(271597),
    sq = i(815460),
    sZ = i(464132),
    sJ = i(636107);
function sQ() {
    "auto" === (0, sW.r)((0, sY.T)(), sz.Ay.getEnableAutoclipping())
        ? (0, sX.p)()
        : (0, sq.C)({ variant: "mode_picker", source: "nitro_home_perk_card" });
}
var s$ = i(757036),
    s0 = i(76378),
    s1 = i(70283),
    s2 = i(643056),
    s3 = i(861304),
    s6 = i(470739),
    s7 = i(945810);
let s8 = (0, s7.mj)({
    name: "2026-10-nitro-home-badge-directory",
    kind: "user",
    defaultConfig: { enabled: !1 },
    variations: { 0: { enabled: !1 }, 1: { enabled: !0 } },
});
var s5 = i(655752),
    s9 = i(764231),
    s4 = i(627380),
    ne = i(30084),
    nt = i(814014),
    ni = i(714206);
let ns =
        "https://cdn.discordapp.com/assets/content/cd580e29aa6ad4aa731dba64c23331d6bc556ad2e236ec1b5781206f6e71cb50.svg",
    nn =
        "https://cdn.discordapp.com/assets/content/7bb191dd09571f8910a367c7cf35b500ea7b64dde29309c7c74831cc16b1dc1d.png",
    na =
        "https://cdn.discordapp.com/assets/content/c0c412ad58e2520901e2cb967308eb432d0b349b3b5f54b14f141e12b80f7d42.svg";
function nl() {
    let e,
        t,
        i,
        s,
        n,
        a,
        l,
        r,
        c,
        u,
        x,
        p,
        h,
        f,
        N,
        b,
        E,
        T,
        I,
        { shouldCountOrbsCardState: C = !0 } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
        { analyticsLocations: R } = (0, j.Ay)(A.A.PREMIUM_MARKETING_PERK_CARD),
        v = (0, sa.A)({ analyticsLocations: R }),
        _ = (0, sa.A)({ analyticsLocations: R, shouldOpenDisplayNameStyles: !0 }),
        y = (0, d.useCallback)(() => {
            (0, en.openUserSettings)(es.X.APPEARANCE_IN_APP_ICON_CATEGORY);
        }, []),
        P =
            ((e = (0, g.bG)([D.default], () => D.default.getCurrentUser())),
            (t = e?.isFractionalPremiumWithNoStandardSub() ?? !1),
            (i = (function (e) {
                let { location: t } = e;
                return s8.useConfig({ location: t }).enabled;
            })({ location: "useTenureBadgePerkCard" })),
            (s = (0, s2.d)({ location: "useTenureBadgePerkCard" })),
            (n = (0, sr.$F)()),
            (a = (0, sr.Xb)()),
            (l = n?.status === sr.Wo.UPCOMING || t),
            (r = n?.status === sr.Wo.WITHHELD),
            (c = l || r),
            (u = (0, sc.N)(n?.id)),
            (x = (function () {
                let e = (0, sr.$F)(),
                    t = (0, s5.P)(),
                    i = (0, sr.Xb)();
                if (null == e || null == t || null == i || e.status === sr.Wo.WITHHELD) return null;
                let s = ev()(),
                    n = ev()(i),
                    a = t.tenureReqNumMonths,
                    l = n.clone(),
                    r = n.clone().add(a, "months").diff(l);
                return Math.max(0, Math.min(1, (s.diff(l) - 864e5) / r));
            })()),
            (p = (0, g.bG)([ee.Ay], () => ee.Ay.useReducedMotion) && !c),
            (h = (0, s4.t)()),
            (f = (0, s5.P)()),
            (0, d.useMemo)(() => {
                let e,
                    l = null != f ? ey.intl.string(f.nameUnformattedNitro) : void 0;
                null == n
                    ? t && (e = (0, s9.T)(tE.Ac.PREMIUM_TENURE_1_MONTH, 1) ?? void 0)
                    : (e =
                          n.status === sr.Wo.UPCOMING
                              ? ey.intl.formatToPlainString(ey.t.a1eKDi, { days: h?.days ?? 0 })
                              : n.status === sr.Wo.WITHHELD
                                ? ((0, s9.T)(n.id, n.tenureReqNumMonths) ?? void 0)
                                : ((function (e, t) {
                                      if (null != e && null != t) {
                                          if (e.days <= 30)
                                              return ey.intl.formatToPlainString(ey.t.NEXoaI, {
                                                  days: e.days,
                                                  nextBadgeName: t,
                                              });
                                          if (e.months <= 3)
                                              return ey.intl.formatToPlainString(ey.t.KDV8oD, {
                                                  months: e.months,
                                                  nextBadgeName: t,
                                              });
                                      }
                                  })(h, l) ??
                                  (0, s9.T)(n.id, n.tenureReqNumMonths) ??
                                  void 0));
                let r = null;
                return (
                    null != u ? (r = c || p ? u.standard : u.ambientLarge) : t && (r = ni),
                    {
                        id: ia.TENURE_BADGE_CARD_ID,
                        title:
                            null != n ? ey.intl.string(n.nameUnformattedNitro) : t ? ey.intl.string(ey.t.tx9Fvw) : "",
                        pillText: ey.intl.string(ey.t["jyYgZ+"]),
                        primaryAsset: r,
                        primaryAssetClassName: m()(nt.pq, { [nt.rX]: c, [nt.kE]: p }),
                        caption: null != a ? ey.intl.formatToPlainString(ey.t.Hu4jfi, { date: new Date(a) }) : void 0,
                        description: e,
                        subscriptionRequired: !0,
                        progress: x ?? void 0,
                        ctaText: ey.intl.string(ey.t.jVcuVY),
                        onCtaClick: () => {
                            i && s
                                ? ((0, s3.default)({
                                      actionName: "badge_directory_opened",
                                      displayedUserId: D.default.getCurrentUser()?.id,
                                      isSociallyNavigated: !1,
                                      hasUnreadIndicator: !1,
                                      source: "nitro_home",
                                  }),
                                  (0, s6.openBadgeDirectoryModal)({ initialBadgeId: s1.$.PREMIUM_TENURE }))
                                : (0, ne.D)({ analyticsLocations: R });
                        },
                    }
                );
            }, [n, u, c, p, a, x, t, h, f, R, i, s])),
        { nitroOrbsRewardsCard: S, questOrbMultiplierCard: M } = sR(C ? sp.WHATS_NEW : null),
        O =
            ((N = (0, s$.L)(tE.PremiumTypes.TIER_2)),
            (b = (0, sl.rX)()),
            (0, d.useMemo)(
                () =>
                    N && b
                        ? {
                              id: ia.NITRO_FILE_UPLOAD_WHATS_NEW_CARD_ID,
                              title: ey.intl.string(s0.default["/cV3ka"]),
                              description: ey.intl.string(s0.default.H523FI),
                              primaryAsset: (0, o.jsx)(i3.I, { alt: "", ariaHidden: !0 }),
                          }
                        : null,
                [N, b],
            )),
        k = sO(R),
        U =
            ((E = (0, sK.H)("autoclips_ea:nitro_home_tile")),
            (T = "auto" === (0, sZ.U)().value),
            (0, d.useMemo)(
                () =>
                    E
                        ? {
                              id: ia.AUTOCLIPS_CARD_ID,
                              title: ey.intl.string(sJ.default["5VA1HL"]),
                              description: ey.intl.string(sJ.default.TvE3md),
                              primaryAsset: (0, o.jsx)(sV.f, { alt: "", ariaHidden: !0 }),
                              ctaText: ey.intl.string(T ? ey.t.RzWDqY : ey.t.uw9zI7),
                              ctaVariant: T ? "secondary" : void 0,
                              onCtaClick: sQ,
                          }
                        : null,
                [E, T],
            )),
        L =
            ((I = (0, sH.A)("useHexagonCampaignWhatsNewPerkCard")),
            d.useMemo(
                () =>
                    I
                        ? {
                              id: ia.HEXAGON_CAMPAIGN_CARD_ID,
                              pillText: ey.intl.string(ey.t.y2b7CA),
                              title: ey.intl.string(sF.default["fShp/D"]),
                              description: ey.intl.string(sF.default.MDycja),
                              primaryAsset: (0, o.jsx)(sU.r, { alt: "", ariaHidden: !0, width: 256 }),
                              ctaText: ey.intl.string(ey.t.uw9zI7),
                              onCtaClick: () => {
                                  ((0, sw.iM)({
                                      content: sL.uF.NITRO_HOME_PERK_CARD,
                                      questContentCTA: sG.Cy.OPEN_AD_PERK_MODAL,
                                  }),
                                      (0, sB.v6)());
                              },
                          }
                        : null,
                [I],
            ));
    return (0, d.useMemo)(() => {
        let e = [
                S,
                M,
                k,
                {
                    id: ia.DISPLAY_NAME_STYLES_CARD_ID,
                    title: ey.intl.string(ey.t.OLtTrt),
                    description: ey.intl.string(ey.t["di/pXR"]),
                    onCtaClick: _,
                    ctaText: ey.intl.string(ey.t.jVcuVY),
                    primaryAsset: ns,
                },
                {
                    id: ia.CLIENT_THEMES_CARD_ID,
                    title: ey.intl.string(ey.t.acc6h6),
                    description: ey.intl.formatToPlainString(ey.t.WQazjs, { themeCount: 20 }),
                    primaryAsset: na,
                    ctaText: ey.intl.string(ey.t.jVcuVY),
                    onCtaClick: () => {
                        (0, sk.nf)(sk.HP.CUSTOM_THEME);
                    },
                },
                {
                    id: ia.PERMADECOS_CARD_ID,
                    title: ey.intl.string(ey.t.L14NZN),
                    description: ey.intl.string(ey.t.eCZkAI),
                    primaryAsset: (0, o.jsx)(si, { alt: "", ariaHidden: !0 }),
                    ctaText: ey.intl.string(ey.t.jVcuVY),
                    onCtaClick: v,
                },
                {
                    id: ia.CUSTOM_APP_ICONS_CARD_ID,
                    title: ey.intl.string(ey.t["GU+wqh"]),
                    description: ey.intl.string(ey.t["1uPk1Z"]),
                    primaryAsset: nn,
                    ctaText: ey.intl.string(ey.t.y9TxXV),
                    onCtaClick: y,
                },
            ],
            t = (e = e.filter((e) => null != e))[0].featured,
            i = t ? 5 : 6;
        return (
            e.splice(+!!t, 0, P),
            null != O && e.splice(2, 0, O),
            null != U && e.splice(2, 0, U),
            null != L && e.splice(Math.min(2, e.length), 0, L),
            e.length > i && e.splice(i, e.length - i),
            e
        );
    }, [P, S, M, O, U, k, L, y, v, _]);
}
let nr = "/assets/1eb1b74667b4c0f0.svg",
    nc = "/assets/983b60e4fcaf973b.svg";
var no =
    (((r = {}).BEST_OF_NITRO = "bestof"),
    (r.APPEARANCE_STYLE = "appearance"),
    (r.UPGRADES = "upgrades"),
    (r.VIP_EXTRAS = "vip"),
    r);
let nd = [
    { id: "bestof", label: () => ey.intl.string(ey.t.q1u7nQ) },
    { id: "appearance", label: () => ey.intl.string(ey.t.CUnZkZ) },
    { id: "upgrades", label: () => ey.intl.string(ey.t.KC5q8v) },
    { id: "vip", label: () => ey.intl.string(ey.t.DjEAcv) },
];
var nu = i(18290);
function nm(e) {
    return e.id;
}
function nx(e) {
    let { glowingPerkId: t = null } = e,
        i = (function () {
            let e = (0, sn.DP)(),
                t = (0, sr.Lh)(),
                i = (0, sc.N)(t)?.standard ?? null,
                { analyticsLocations: s } = (0, j.Ay)(A.A.PREMIUM_MARKETING_PERK_CARD),
                n = (0, d.useCallback)(() => {
                    (0, en.openUserSettings)(es.X.APPEARANCE_THEME_CATEGORY, { analyticsLocations: s });
                }, [s]),
                a = (0, d.useCallback)(() => {
                    (0, en.openUserSettings)(es.X.PREMIUM_GUILD_SUBSCRIPTIONS_PANEL, { analyticsLocations: s });
                }, [s]),
                l = (0, d.useCallback)(() => {
                    (0, en.openUserSettings)(es.X.APPEARANCE_IN_APP_ICON_CATEGORY, { analyticsLocations: s });
                }, [s]),
                r = (0, d.useCallback)(() => {
                    (0, P.pX)(eN.BVt.COLLECTIBLES_SHOP);
                }, []),
                c = (0, d.useCallback)(() => {
                    (0, en.openUserSettings)(es.X.SOUNDBOARD_CATEGORY, { analyticsLocations: s });
                }, [s]),
                u = (0, sa.A)({ analyticsLocations: s }),
                m = (0, sa.A)({ analyticsLocations: s, shouldOpenDisplayNameStyles: !0 }),
                x = nl({ shouldCountOrbsCardState: !1 }),
                g = (0, d.useMemo)(() => x.map((e) => e?.id), [x]),
                { nitroOrbsRewardsCard: p, questOrbMultiplierCard: h } = sR(sp.FAVORITES),
                f = sO(s),
                N = (0, d.useMemo)(
                    () => [
                        {
                            id: ia.SERVER_BOOSTS_CARD_ID,
                            title: ey.intl.formatToPlainString(ey.t.pWySes, { boostCount: 2, percentageOff: 30 }),
                            description: ey.intl.formatToPlainString(ey.t.cWFUoT, { boostCount: 2, percentageOff: 30 }),
                            subscriptionRequired: !0,
                            ctaText: ey.intl.string(ey.t.jVcuVY),
                            onCtaClick: a,
                            primaryAsset: (0, o.jsx)(iZ, { alt: "", ariaHidden: !0 }),
                            categories: ["bestof", "upgrades"],
                        },
                        null != f ? { ...f, categories: ["bestof"] } : null,
                        {
                            id: ia.PROFILES_CARD_ID,
                            title: ey.intl.string(ey.t.xDRab3),
                            description: ey.intl.string(ey.t.yn6fWA),
                            ctaText: ey.intl.string(ey.t.jVcuVY),
                            onCtaClick: u,
                            primaryAsset: (0, o.jsx)(iQ, { alt: "", ariaHidden: !0 }),
                            categories: ["bestof", "appearance"],
                        },
                        {
                            id: ia.HD_VIDEO_CARD_ID,
                            title: ey.intl.string(ey.t["/mQ5gg"]),
                            description: ey.intl.string(ey.t["7WwAXh"]),
                            primaryAsset: (0, o.jsx)(i0, { alt: "", ariaHidden: !0 }),
                            categories: ["bestof", "upgrades"],
                        },
                        {
                            id: ia.CLIENT_THEMES_CARD_ID,
                            title: ey.intl.string(ey.t.acc6h6),
                            description: ey.intl.formatToPlainString(ey.t.WQazjs, { themeCount: 20 }),
                            ctaText: ey.intl.string(ey.t.jVcuVY),
                            onCtaClick: n,
                            primaryAsset: na,
                            categories: ["bestof", "appearance"],
                        },
                        {
                            id: ia.MORE_EMOJIS_CARD_ID,
                            title: ey.intl.string(ey.t.D8vIDT),
                            description: ey.intl.string(ey.t.DRMecB),
                            primaryAsset: (0, o.jsx)(i2, { alt: "", ariaHidden: !0 }),
                            categories: ["bestof", "upgrades"],
                        },
                        {
                            id: ia.LARGE_UPLOADS_CARD_ID,
                            title: ey.intl.string(ey.t.nL1WZV),
                            description: (0, sl.M6)({
                                legacyCopy: ey.intl.formatToPlainString(ey.t.k8LC1w, { maxSizeMb: 500 }),
                                rolloutCopy: ey.intl.formatToPlainString(ey.t.teOTfv, {
                                    maxFileSize: (0, er.EJ)(tE.PremiumTypes.TIER_2, { useSpace: !1 }),
                                }),
                            }),
                            primaryAsset: (0, o.jsx)(i3.I, { alt: "", ariaHidden: !0 }),
                            categories: ["bestof", "upgrades"],
                        },
                        {
                            id: ia.CUSTOM_APP_ICONS_CARD_ID,
                            title: ey.intl.string(ey.t["GU+wqh"]),
                            description: ey.intl.string(ey.t["1uPk1Z"]),
                            ctaText: ey.intl.string(ey.t.jVcuVY),
                            onCtaClick: l,
                            primaryAsset: nn,
                            categories: ["appearance"],
                        },
                        {
                            id: ia.ENTRANCE_SOUNDS_CARD_ID,
                            title: ey.intl.string(ey.t.WJfCPi),
                            description: ey.intl.string(ey.t.liQKJR),
                            ctaText: ey.intl.string(ey.t.jVcuVY),
                            onCtaClick: c,
                            primaryAsset:
                                "https://cdn.discordapp.com/assets/content/61471321446262d980f72210a31bbce561d7021e51f4ea2988d63e413df9fe04.svg",
                            categories: ["appearance"],
                        },
                        {
                            id: ia.DISPLAY_NAME_STYLES_CARD_ID,
                            title: ey.intl.string(ey.t.OLtTrt),
                            description: ey.intl.string(ey.t["di/pXR"]),
                            onCtaClick: m,
                            ctaText: ey.intl.string(ey.t.jVcuVY),
                            primaryAsset: ns,
                            categories: ["appearance"],
                        },
                        {
                            id: ia.CUSTOM_SOUNDS_CARD_ID,
                            title: ey.intl.string(ey.t["Cu/oFd"]),
                            description: ey.intl.string(ey.t.czj2aa),
                            primaryAsset: (0, o.jsx)(i6, { alt: "", ariaHidden: !0 }),
                            categories: ["upgrades"],
                        },
                        {
                            id: ia.SPECIAL_STICKERS_CARD_ID,
                            title: ey.intl.string(ey.t.MQoVeb),
                            description: ey.intl.string(ey.t.HGCLZX),
                            primaryAsset: (0, o.jsx)("div", {
                                className: sC.Uc,
                                children: (0, o.jsx)(i7.n, { alt: "", ariaHidden: !0 }),
                            }),
                            categories: ["upgrades"],
                        },
                        {
                            id: ia.SUPER_REACTIONS_CARD_ID,
                            title: ey.intl.string(ey.t.qERvAA),
                            description: ey.intl.string(ey.t.WkUWzx),
                            primaryAsset: (0, o.jsx)(i8, { alt: "", ariaHidden: !0 }),
                            categories: ["upgrades"],
                        },
                        {
                            id: ia.VIDEO_BACKGROUNDS_CARD_ID,
                            title: ey.intl.string(ey.t.ssVDYQ),
                            description: ey.intl.string(ey.t.aUSRMa),
                            primaryAsset: (0, ss.M)(e) ? nr : nc,
                            categories: ["upgrades"],
                        },
                        {
                            id: ia.EARLY_ACCESS_CARD_ID,
                            title: ey.intl.string(ey.t["g/KRY6"]),
                            description: ey.intl.string(ey.t.JzAmJc),
                            primaryAsset: (0, o.jsx)(i5, { alt: "", ariaHidden: !0 }),
                            categories: ["vip"],
                        },
                        {
                            id: ia.BADGE_CARD_ID,
                            title: ey.intl.string(ey.t.Bn3CtB),
                            description: ey.intl.string(ey.t.LmENwu),
                            subscriptionRequired: !0,
                            primaryAsset:
                                null != i
                                    ? (0, o.jsx)("img", { src: i, alt: "", width: 160, draggable: "false" })
                                    : (0, o.jsx)(i4, { color: eJ.A.colors.ICON_MUTED, "aria-hidden": !0 }),
                            categories: ["vip"],
                        },
                        {
                            id: ia.SPECIAL_MEMBER_PRICING_CARD_ID,
                            title: ey.intl.string(ey.t["MTD+7w"]),
                            description: ey.intl.string(ey.t.Bhs0s6),
                            ctaText: ey.intl.string(ey.t.dBJVnZ),
                            onCtaClick: r,
                            primaryAsset: (0, o.jsx)(se, { alt: "", ariaHidden: !0 }),
                            categories: ["vip"],
                        },
                        null != p ? { ...p, categories: ["vip"] } : null,
                        null != h ? { ...h, categories: ["vip"] } : null,
                        {
                            id: ia.PERMADECOS_CARD_ID,
                            title: ey.intl.string(ey.t.L14NZN),
                            description: ey.intl.string(ey.t.eCZkAI),
                            primaryAsset: (0, o.jsx)(si, { alt: "", ariaHidden: !0 }),
                            categories: ["vip"],
                        },
                    ],
                    [e, i, p, h, f, n, a, l, r, c, u, m],
                );
            return (0, d.useMemo)(() => N.filter((e) => null != e && !g.includes(e.id)), [N, g]);
        })(),
        s = null != t ? i.find((e) => e?.id === t) : null,
        [n, a] = (0, d.useState)(s?.categories[0] ?? no.BEST_OF_NITRO),
        l = nd.find((e) => e.id === n)?.label(),
        r = i.filter((e) => null != e && e.categories.includes(n));
    return (0, o.jsxs)("div", {
        className: nu.uW,
        children: [
            (0, o.jsx)(eW.D, { variant: "nitro-sm", children: ey.intl.string(ey.t["Uh3+CA"]) }),
            (0, o.jsx)(iK.V, {
                type: "top-pill",
                look: "custom",
                selectedItem: n,
                onItemSelect: a,
                className: nu.Lq,
                "aria-label": ey.intl.string(ey.t["Uh3+CA"]),
                children: nd.map((e) =>
                    (0, o.jsx)(iK.V.Item, { id: e.id, className: nu.IC, children: e.label() }, e.id),
                ),
            }),
            (0, o.jsx)(
                iY.A,
                {
                    "aria-label": ey.intl.formatToPlainString(ey.t.akg5nT, { filterName: l }),
                    gap: 20,
                    className: nu.jG,
                    items: r,
                    getItemKey: nm,
                    renderItem: (e, i) =>
                        (0, o.jsx)(tk.S, { ...e, glowing: t === e.id, containerClassName: nu.Ui, listItemProps: i }),
                },
                n,
            ),
        ],
    });
}
var ng = i(72979);
let np = function (e) {
    let { className: t } = e,
        i = (0, sn.DP)();
    return (0, o.jsx)("img", {
        className: m()(ng.D, t),
        src: (0, ss.M)(i) ? "/assets/3ebfa123a3805f56.svg" : "/assets/2ee0f277372e56e4.svg",
        alt: "",
    });
};
var nh = i(684251);
let nf = function (e) {
    let { children: t } = e;
    return (0, o.jsxs)("div", {
        className: m()(nh.kL, nh.Gd, nh.Eg),
        children: [(0, o.jsx)(np, {}), (0, o.jsx)(t5, {}), t],
    });
};
function nN(e) {
    let { glowingPerkId: t = null } = e,
        i = nl();
    return (0, o.jsx)(tH, {
        sectionClassName: tG.uW,
        heading: (0, o.jsx)(eW.D, { variant: "nitro-sm", className: tG.R_, children: ey.intl.string(ey.t.Aw5DRm) }),
        grid: (0, o.jsx)(o.Fragment, {
            children: i.map((e, i) => {
                if (null == e) return;
                let s = 0 === i && !0 === e.featured,
                    n = t === e.id;
                return (0, o.jsx)(
                    tk.S,
                    {
                        ...e,
                        glowing: n,
                        autoClickCta: n && e.id === ia.YOUTUBE_3PP_CARD_ID,
                        featured: s,
                        containerClassName: m()(tG.Nr, { [tG.Nq]: s }),
                    },
                    e.id,
                );
            }),
        }),
    });
}
function nA(e, t, i, s) {
    !(function (e, t, i) {
        let s = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "start",
            n = arguments.length > 4 ? arguments[4] : void 0,
            a = (0, g.bG)([ee.Ay], () => ee.Ay.useReducedMotion),
            l = d.useRef(!1);
        (d.useEffect(() => {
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
            d.useEffect(() => {
                t || (l.current = !1);
            }, [t]));
    })(() => document.getElementById(e), t, [e], i, s);
}
var nj = i(92737);
let nb = "/assets/cd2be35d285d4675.svg",
    nE = (e) => {
        let { userId: t } = e,
            i = (0, x.zy)();
        (d.useEffect(() => {
            ((0, B.Ay)(), null != t && (0, V.A)(t));
        }, [t]),
            d.useEffect(() => {
                E(!0);
            }, []),
            (0, _.P)(v));
        let s = d.useRef(null),
            n = d.useRef(null),
            a = (0, g.bG)([O.A], () => O.A.getPremiumTypeSubscription()),
            { isReady: l, programReward: r } = (0, H.F)(),
            {
                scrollTargetId: c,
                glowingSectionId: u,
                glowingPerkId: h,
                scrollBlock: f,
                scrollInline: N,
            } = d.useMemo(() => {
                let e,
                    t = new URLSearchParams(i.search),
                    s = t.get("perk"),
                    n = t.get(nj.x),
                    a = null != n && "" !== n ? n : "" !== (e = i.hash.slice(1)) ? e : null;
                return null != s
                    ? { scrollTargetId: s, glowingPerkId: s, scrollBlock: "center", scrollInline: "center" }
                    : null != a
                      ? { scrollTargetId: a, glowingSectionId: a, scrollBlock: "start" }
                      : {};
            }, [i.search, i.hash]);
        nA(c ?? "", null != c, f, N);
        let [b, E] = d.useState(!1),
            T = (0, W.p)(),
            I = d.useRef(null),
            [C, R] = d.useState(!1),
            y = null != T && null != a && a.status === eN.Dmq.CANCELED,
            P = (0, z.iU)(tE.gD.PREMIUM_MONTH_TIER_2, T, a),
            S = !C && y,
            D = (0, g.bG)([F.A], () => (null != t ? F.A.getUserProfile(t) : null)),
            { analyticsLocations: M } = (0, j.Ay)(A.A.PREMIUM_SUBSCRIBER_NITRO_HOME),
            [U, L] = d.useState(!1);
        return null != D && (l || null != r)
            ? (0, o.jsxs)(w.Gt, {
                  className: m()(nh.xW, nh.Gd),
                  ref: s,
                  children: [
                      (0, o.jsx)(nf, {
                          children: (0, o.jsxs)(j.f5, {
                              value: M,
                              children: [
                                  (0, o.jsx)(G.L, {
                                      innerRef: I,
                                      onChange: (e) => R(e),
                                      threshold: 0.1,
                                      active: !0,
                                      children: (0, o.jsx)(t_, {
                                          buttonVisibilityRef: I,
                                          className: nh.v1,
                                          userDiscountOffer: T,
                                          discountedPrice: P,
                                      }),
                                  }),
                                  (0, o.jsx)(t0, {}),
                                  (0, o.jsx)(nN, { glowingPerkId: h }),
                                  (0, o.jsx)(iF, { glowingPerkId: h, glowingSectionId: u }),
                                  (0, o.jsx)(nx, { glowingPerkId: h }),
                                  (0, o.jsx)(K.A, {
                                      className: nh.Zy,
                                      location: A.A.PREMIUM_MARKETING_GIFT_SECTION,
                                      analyticsLocation: { page: eN.liQ.NITRO_HOME, section: eN.JJy.GIFT_BANNER },
                                  }),
                                  (0, o.jsx)("div", { className: nh.hz }),
                                  (0, o.jsx)(G.L, {
                                      innerRef: n,
                                      onChange: (e) => {
                                          e &&
                                              !U &&
                                              (k.default.track(eN.HAw.PREMIUM_MARKETING_SURFACE_REACHED_BOTTOM, {
                                                  location_stack: M,
                                              }),
                                              L(!0));
                                      },
                                      children: (0, o.jsx)("div", { ref: n, className: nh._Z }),
                                  }),
                                  (0, o.jsx)("img", {
                                      src: nb,
                                      className: nh.Kw,
                                      width: 112,
                                      height: 85,
                                      alt: ey.intl.string(ey.t.X4IxWL),
                                  }),
                              ],
                          }),
                      }),
                      y &&
                          null != P &&
                          (0, o.jsx)(iz, {
                              isVisible: S && b,
                              premiumSubscription: a,
                              churnDiscountOffer: T,
                              discountedPrice: P,
                          }),
                  ],
              })
            : (0, o.jsxs)("div", {
                  className: m()(nh.kL, nh.Lq, nh.TN, nh.Eg),
                  children: [(0, o.jsx)(t5, {}), (0, o.jsx)("div", { className: nh.S, children: (0, o.jsx)(p.y, {}) })],
              });
    };
var nT = i(589152),
    nI = i(851746),
    nC = i(727949),
    nR = i(926239);
let nv =
    "https://cdn.discordapp.com/assets/content/3aa94cb4beecb43100d482e94a5a707f188e2e2315d9b15865689b51409c4d56.png";
var n_ = i(185062);
let ny = `${nv} 1x, https://cdn.discordapp.com/assets/content/e33cdb99c455ad732bab8cc40ca15b8bf926a7e9e078cd8834edfd15e4010217.png 2x, ${n_.A} 3x`;
function nP(e) {
    let { alt: t, ariaLabel: i, ariaHidden: s, role: n, width: a, height: l, className: r, style: c } = e,
        u = d.useMemo(
            () => (0, iX.H)({ width: a, height: l, intrinsicWidth: 288, intrinsicHeight: 192, style: c }),
            [a, l, c],
        );
    return (0, o.jsx)("img", {
        style: u,
        src: nv,
        srcSet: ny,
        className: (0, iX.Z)(r),
        alt: t,
        "aria-label": i,
        "aria-hidden": s,
        role: n ?? "img",
    });
}
var nS = i(315629),
    nD = i(783420),
    nM = i(204413),
    nO = i(572079),
    nk = i(824069),
    nU = i(785007),
    nL = i(947910);
function nG(e) {
    let { value: t, planRadioOptions: i, className: s, ...n } = e,
        a = i.map((e) => {
            let i = e.value === t;
            return {
                name: (0, o.jsxs)("div", {
                    className: nL.VH,
                    children: [
                        i &&
                            null != e.badgeText &&
                            (0, o.jsx)("div", {
                                className: nL.fQ,
                                children: (0, o.jsx)(ef.E, { type: { text: e.badgeText }, variant: "primary" }),
                            }),
                        (0, o.jsxs)(q.B, {
                            direction: "horizontal",
                            align: "center",
                            gap: 4,
                            className: nL.qU,
                            children: [
                                (0, o.jsxs)(q.B, {
                                    direction: "vertical",
                                    align: "start",
                                    gap: 4,
                                    fullWidth: !1,
                                    className: nL.NI,
                                    children: [
                                        (0, o.jsx)(Z.E, {
                                            variant: "body-md/semibold",
                                            color: "text-strong",
                                            children: e.primaryText,
                                        }),
                                        null != e.primarySubText &&
                                            (0, o.jsx)(Z.E, {
                                                variant: "body-sm/medium",
                                                color: "text-subtle",
                                                children: e.primarySubText,
                                            }),
                                    ],
                                }),
                                (0, o.jsxs)(q.B, {
                                    direction: "vertical",
                                    align: "end",
                                    gap: 4,
                                    fullWidth: !1,
                                    className: nL.br,
                                    children: [
                                        null != e.secondaryText &&
                                            (0, o.jsx)(Z.E, {
                                                tag: "span",
                                                variant: "heading-lg/semibold",
                                                color: "text-strong",
                                                children: e.secondaryText,
                                            }),
                                        null != e.secondarySubText &&
                                            (0, o.jsx)(Z.E, {
                                                tag: "span",
                                                variant: "body-sm/medium",
                                                color: "text-subtle",
                                                className: nL.yD,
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
                radioBarClassName: m()(nL.tG, { [nL.uA]: i, [nL.hy]: i && e.useGradientSelectedBorder }),
            };
        });
    return (0, o.jsx)(nU.$d, {
        ...n,
        options: a,
        value: t,
        size: nU.r9.NOT_SET,
        className: m()(nL.ul, s),
        withTransparentBackground: !0,
    });
}
var nw = i(118751),
    nB = i(773669),
    nH = i(97352),
    nF = i(526292),
    nV = i(387278),
    nW = i(369827),
    nz = i(803496);
function nK(e) {
    let t = (0, g.bG)([O.A], () => O.A.getPremiumTypeSubscription()),
        i = (0, nW.L)(),
        s = t?.paymentSourceId ?? i,
        { priceOptions: n } = (0, nz.A)({
            activeSubscription: t,
            skuIDs: [(0, er.mH)(e)],
            paymentSourceId: s,
            isGift: !1,
        });
    return n;
}
function nY(e, t, i, s, n) {
    return t && i?.includes(e) === !0 && null != s && null != n && s !== n;
}
function nX(e) {
    let { expectedUsageInterval: t, usageInterval: i, discountDuration: s, regularPrice: n, discountedPrice: a } = e;
    return i !== t || null == n || null == a
        ? null
        : t === tE.Ff.YEAR
          ? ey.intl.format(ey.t.G88D2T, { discountedPrice: a, numYears: s, regularPrice: n })
          : ey.intl.format(ey.t["x+qUAi"], { discountedPrice: a, numMonths: s, regularPrice: n });
}
var nq = i(614488);
function nZ(e) {
    let { skuId: t, selectedPlanId: i, subscribeButtonProps: s } = e,
        n = null == i || !0 === s.disabled,
        a = null == i ? "secondary" : s.variant;
    return (0, o.jsx)(nD.A, {
        subscriptionTier: t,
        initialPlanId: i,
        shouldDisallowPlanSelection: !0,
        children: (e) => {
            let { onClick: t } = e;
            return (0, o.jsx)(Q.$, {
                size: "md",
                fullWidth: !0,
                icon: J.NitroWheelIcon,
                text: s.text,
                variant: a,
                disabled: n,
                onClick: t,
            });
        },
    });
}
function nJ(e) {
    let { skuId: t, className: i, variant: s = "default" } = e,
        n = t === tE.pe.TIER_2,
        a = "settings" === s,
        l = (0, ss.q)((0, sn.Ay)()),
        r = (0, em.V)(),
        c = r?.subscriptionTrial,
        u = c?.skuId === t,
        x = n && u && null != c,
        {
            planRadioOptions: p,
            selectedPlanId: h,
            setSelectedPlanId: f,
            shouldSuppressDiscountCta: N,
        } = (function (e) {
            let { skuId: t } = e,
                [i, s] = d.useState(null),
                n = tE.En[t],
                a = tE.zE[t],
                l = t === tE.pe.TIER_2,
                r = nK(t),
                c = (0, em.V)(),
                o = c?.subscriptionTrial?.skuId === t,
                { subscribedSkuId: u, isMonthlyPlanDisabled: m } = (0, g.cf)(
                    [O.A],
                    () => {
                        let e = O.A.getPremiumTypeSubscription();
                        return {
                            subscribedSkuId: (0, er.aZ)(e),
                            isMonthlyPlanDisabled:
                                n === tE.gD.PREMIUM_MONTH_TIER_2 &&
                                null != e &&
                                [tE.gD.PREMIUM_YEAR_TIER_0, tE.gD.PREMIUM_YEAR_TIER_1].includes(e.planId),
                        };
                    },
                    [n],
                ),
                x = u === t,
                p = (0, eu.O)(),
                h = (0, nF.k5)(),
                f = (0, g.bG)([nB.default], () => nB.default.locale),
                N = (0, z.U9)(p, t),
                A = (0, z.N1)(n),
                j = (0, z.N1)(a),
                [b, E] = (0, g.yK)([nH.A], () => [nH.A.get(n), nH.A.get(a)], [n, a]),
                T = null != b ? (0, er.sS)(b, r) : null,
                I = null != E ? (0, er.sS)(E, r) : null,
                C =
                    N && p?.discount.amount != null && !h
                        ? ey.intl.formatToPlainString(ey.t.IAybsG, {
                              discount: (0, nw.l9)(f, Number(p.discount.amount) / 100),
                          })
                        : null,
                R = p?.discount?.planIds,
                v = nY(a, N, R, j, I),
                _ = nY(n, N, R, A, T),
                y = p?.discount.userUsageLimitInterval,
                P = p?.discount.userUsageLimit ?? 1,
                S = !l || v || _ || null == E ? null : (0, nV.Cj)(E, !1, r),
                D = !_ || m,
                M = (function (e) {
                    let { skuId: t, monthlyHasDiscount: i, isMonthlyPlanDisabled: s } = e;
                    return t !== tE.pe.TIER_2 ? null : i && !s ? tE.En[t] : tE.zE[t];
                })({ skuId: t, monthlyHasDiscount: _, isMonthlyPlanDisabled: m }),
                k = null == i || (i === n && m) ? M : i,
                U = [
                    {
                        value: a,
                        primaryText: ey.intl.string(ey.t["/Q4HRN"]),
                        primarySubText:
                            (v
                                ? nX({
                                      expectedUsageInterval: tE.Ff.YEAR,
                                      usageInterval: y,
                                      discountDuration: P,
                                      regularPrice: I,
                                      discountedPrice: j,
                                  })
                                : null) ?? S,
                        secondaryText: v ? j : I,
                        secondarySubText: v ? I : null,
                        badgeText: v ? C : null,
                        useGradientSelectedBorder: l && (o || v || D),
                        isDisabled: x,
                    },
                    {
                        value: n,
                        primaryText: ey.intl.string(ey.t.DKzs96),
                        primarySubText: _
                            ? nX({
                                  expectedUsageInterval: tE.Ff.MONTH,
                                  usageInterval: y,
                                  discountDuration: P,
                                  regularPrice: T,
                                  discountedPrice: A,
                              })
                            : null,
                        secondaryText: _ ? A : T,
                        secondarySubText: _ ? T : null,
                        badgeText: _ ? C : null,
                        useGradientSelectedBorder: l && (o || _),
                        isDisabled: x || m,
                    },
                ],
                L = k === a ? v : k === n && _;
            return { planRadioOptions: U, selectedPlanId: k, setSelectedPlanId: s, shouldSuppressDiscountCta: N && !L };
        })({ skuId: t }),
        A = n ? "expressive" : "secondary",
        { buttonText: j } = (0, nO.A)({ subscriptionTier: t }),
        { subscribeButtonProps: b } = (0, nM.$)({
            subscriptionTier: t,
            variantOverride: A,
            buttonTextOverride: N ? j : void 0,
        }),
        E = (0, o.jsxs)(o.Fragment, {
            children: [
                (0, o.jsx)(q.B, {
                    direction: "horizontal",
                    align: "center",
                    justify: "space-between",
                    gap: 8,
                    fullWidth: !0,
                    className: nq.MY,
                    children: (0, o.jsx)(eW.D, {
                        variant: "nitro-md",
                        color: l ? "text-strong" : "text-overlay-light",
                        className: nq.ck,
                        children: n ? ey.intl.string(ey.t.lG6a5x) : ey.intl.string(ey.t["t9uG/o"]),
                    }),
                }),
                (0, o.jsx)(q.B, {
                    direction: "vertical",
                    gap: 0,
                    fullWidth: !0,
                    className: nq.qT,
                    children: n
                        ? (0, o.jsx)(nR.ZP, {
                              featureSet: nR.Nz.DEFAULT,
                              isApplicationHome: !0,
                              enablePremiumBrandRefresh: !0,
                              textVariant: a ? "body-sm/medium" : "body-md/medium",
                          })
                        : (0, o.jsx)(nR.nH, {
                              enablePremiumBrandRefresh: !0,
                              isApplicationHome: !0,
                              textVariant: a ? "body-sm/medium" : "body-md/medium",
                          }),
                }),
                n && (0, o.jsx)(nk.K, {}),
            ],
        }),
        T = (0, o.jsxs)(q.B, {
            direction: "vertical",
            gap: 0,
            fullWidth: !0,
            className: nq.Ux,
            children: [
                a ? (0, o.jsx)("div", { className: nq.zI, children: E }) : E,
                x
                    ? (0, o.jsx)("div", {
                          className: nq.qS,
                          role: "separator",
                          children: (0, o.jsx)(Z.E, {
                              variant: "body-md/semibold",
                              color: "text-strong",
                              className: nq.ZV,
                              children: (function (e, t) {
                                  if (null == e || null == t) return null;
                                  switch (e) {
                                      case tE.WT.DAY:
                                          if (t % 7 == 0) return ey.intl.format(ey.t["1MYPH0"], { weeks: t / 7 });
                                          return ey.intl.format(ey.t.pYfIoO, { days: t });
                                      case tE.WT.MONTH:
                                          return ey.intl.format(ey.t["96hTLe"], { months: t });
                                      case tE.WT.YEAR:
                                          return ey.intl.format(ey.t.B0ZmdG, { years: t });
                                      default:
                                          return null;
                                  }
                              })(c.interval, c.intervalCount),
                          }),
                      })
                    : (0, o.jsx)("hr", { className: nq.yF }),
                (0, o.jsxs)("div", {
                    className: nq.qr,
                    children: [
                        (0, o.jsx)(nG, {
                            className: a ? nq.US : void 0,
                            planRadioOptions: p,
                            value: h ?? "",
                            onChange: (e) => f(e.value),
                        }),
                        (0, o.jsx)(nZ, { skuId: t, selectedPlanId: h, subscribeButtonProps: b }),
                    ],
                }),
            ],
        }),
        I = m()(nq.Nr, i, { [nq.Fw]: n });
    return n
        ? (0, o.jsxs)(nS.h, {
              color: "nitro-pink",
              className: I,
              children: [
                  !a &&
                      (0, o.jsx)("div", {
                          className: nq.kX,
                          "aria-hidden": !0,
                          children: (0, o.jsx)(nP, { alt: "", ariaHidden: !0, width: "100%", height: "auto" }),
                      }),
                  T,
              ],
          })
        : (0, o.jsx)("div", { className: I, children: T });
}
function nQ(e) {
    let { className: t } = e,
        i = (0, ss.q)((0, sn.Ay)()),
        s = nK(tE.pe.TIER_2),
        n = (0, g.bG)([D.default], () => D.default.getCurrentUser()),
        { avatarSrc: a, eventHandlers: l } = (0, ew.A)({ userId: n?.id, size: eM._3.SIZE_32, animateOnHover: !0 }),
        r = (0, g.bG)([nH.A], () => nH.A.get(tE.gD.PREMIUM_GROUP_MONTH)),
        c = ey.intl.string(ey.t["2pG5Ga"]),
        d = (0, o.jsx)(nD.A, {
            subscriptionTier: tE.pe.TIER_2,
            initialPlanId: tE.gD.PREMIUM_GROUP_MONTH,
            children: (e) => {
                let { onClick: t } = e;
                return (0, o.jsx)(Q.$, {
                    size: "md",
                    fullWidth: !0,
                    icon: J.NitroWheelIcon,
                    text: c,
                    variant: "secondary",
                    onClick: t,
                });
            },
        }),
        u = null;
    if (null != r)
        try {
            u = (0, er.sS)(r, s, !1, !1, !1);
        } catch {
            u = null;
        }
    return (0, o.jsx)("div", {
        className: m()(nq.Nr, t),
        children: (0, o.jsxs)(q.B, {
            direction: "vertical",
            gap: 0,
            fullWidth: !0,
            className: nq.Ux,
            children: [
                (0, o.jsxs)(q.B, {
                    direction: "horizontal",
                    align: "center",
                    justify: "space-between",
                    gap: 8,
                    fullWidth: !0,
                    className: nq.MY,
                    children: [
                        (0, o.jsx)(eW.D, {
                            variant: "nitro-md",
                            color: i ? "text-strong" : "text-overlay-light",
                            className: nq.ck,
                            children: ey.intl.string(sS.default.eSKiXk),
                        }),
                        null != n &&
                            (0, o.jsxs)(q.B, {
                                direction: "horizontal",
                                align: "center",
                                gap: 0,
                                fullWidth: !1,
                                className: nq.DD,
                                "aria-hidden": !0,
                                children: [
                                    (0, o.jsx)("div", {
                                        className: nq.uA,
                                        children: (0, o.jsx)(eO.eu, {
                                            src: a,
                                            size: eM._3.SIZE_32,
                                            "aria-hidden": !0,
                                            ...l,
                                        }),
                                    }),
                                    (0, o.jsx)(q.B, {
                                        direction: "horizontal",
                                        align: "center",
                                        justify: "center",
                                        gap: 0,
                                        fullWidth: !1,
                                        className: nq.VL,
                                        children: (0, o.jsxs)(Z.E, {
                                            variant: "body-xs/semibold",
                                            color: "text-default",
                                            children: ["+", 5],
                                        }),
                                    }),
                                ],
                            }),
                    ],
                }),
                (0, o.jsx)(q.B, {
                    direction: "vertical",
                    gap: 0,
                    fullWidth: !0,
                    className: nq.qT,
                    children: (0, o.jsx)(nR.Lg, { isApplicationHome: !0, textVariant: "body-md/medium" }),
                }),
                (0, o.jsx)("hr", { className: nq.yF }),
                (0, o.jsxs)("div", {
                    className: nq.qr,
                    children: [
                        (0, o.jsxs)("div", {
                            className: nq.ec,
                            children: [
                                (0, o.jsx)(Z.E, {
                                    variant: "body-md/semibold",
                                    color: "text-strong",
                                    children: ey.intl.string(sS.default.SvSwga),
                                }),
                                null == u
                                    ? (0, o.jsx)(p.y, { type: p.y.Type.PULSING_ELLIPSIS })
                                    : (0, o.jsx)(Z.E, {
                                          tag: "span",
                                          variant: "heading-lg/semibold",
                                          color: i ? "text-strong" : "text-overlay-light",
                                          children: u,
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
function n$(e) {
    let { innerRef: t, className: i, variant: s = "default" } = e,
        n = "settings" === s,
        { analyticsLocations: a } = (0, j.Ay)(A.A.PREMIUM_MARKETING_TIER_CARD),
        l = (0, nR.pw)(t),
        r = (0, sy.PA)(),
        c = !n && r,
        d = (0, g.bG)([ee.Ay], () => ee.Ay.useReducedMotion),
        u = { [nq.iR]: !d && !n };
    return (0, o.jsx)(j.f5, {
        value: a,
        children: (0, o.jsxs)(q.B, {
            direction: "vertical",
            align: n ? "stretch" : "center",
            gap: 32,
            fullWidth: !0,
            className: m()(nq.oB, i, { [nq.W0]: n }),
            children: [
                (0, o.jsx)(eW.D, {
                    variant: n ? "heading-xl/semibold" : "nitro-md",
                    color: "text-strong",
                    className: nq.op,
                    children: ey.intl.string(ey.t.vLz3Zs),
                }),
                (0, o.jsxs)("div", {
                    ref: l,
                    className: m()(nq.kR, { [nq.BQ]: c }),
                    children: [
                        (0, o.jsx)(nJ, { skuId: tE.pe.TIER_0, className: m()(nq.rz, u), variant: s }),
                        (0, o.jsx)(nJ, { skuId: tE.pe.TIER_2, className: m()(nq.Rv, u), variant: s }),
                        c && (0, o.jsx)(nQ, { className: m()(nq.zz, u) }),
                    ],
                }),
            ],
        }),
    });
}
var n0 = i(366010),
    n1 = i(303136);
let n2 = function (e) {
    let t,
        { className: i } = e,
        s = (0, e4.TM)(),
        n = (0, n0.q)((0, sn.Ay)());
    return (
        (t = s
            ? n
                ? "https://cdn.discordapp.com/assets/content/06ad5b3e9274c7e75f135129da3141ef42681698d3c0cf79b8c83e8526c2064f.mov"
                : "https://cdn.discordapp.com/assets/content/e306e75bdcd95e261e8d501c2cc6674bf183ff83e53b8dcae4e7bfa98d15c273.mov"
            : n
              ? "https://cdn.discordapp.com/assets/content/2b403885861e2c1a8268fbdb8ba90a93b72fab9937dd1cdad47e68f814969dac.webm"
              : "https://cdn.discordapp.com/assets/content/5412744d944cb3bf22279ee7741dbdca87bd644fa128adcfd2d50ae56543d7c9.webm"),
        (0, o.jsx)("div", {
            className: i,
            children: (0, o.jsx)(
                n1.A,
                {
                    fallbackImage: n
                        ? "https://cdn.discordapp.com/assets/content/6ddb7f92b6f26f24c70cc7bf84e11bb423378d47cd111866af3980b332bad336.png"
                        : "https://cdn.discordapp.com/assets/content/acbc696c59f02098ff0014edaf0ded799884a3fefed7f20bcdb6cf038bba0542.png",
                    children: (0, o.jsx)("source", { src: t }),
                },
                t,
            ),
        })
    );
};
var n3 =
        (((c = {}).HOME = "home"),
        (c.WHATS_NEW = "whatsNew"),
        (c.BEST_OF_NITRO = "bestOfNitro"),
        (c.PLANS = "plans"),
        (c.COMPARE = "compare"),
        c),
    n6 = i(352756);
let n7 = function (e) {
    let { isVisible: t, subscriptionTier: i, isEligibleForBogoPromotion: s, variant: n = "default" } = e,
        a = "settings" === n,
        l = (0, tt.z)({
            transform: t ? "translateY(-100%)" : "translateY(0%)",
            opacity: +!!t,
            config: { tension: 120, friction: 12 },
        }),
        r = { section: eN.JJy.MARKETING_FLOATING_CTA };
    return (0, o.jsx)(te.animated.div, {
        className: m()(n6.iE, { [n6.W0]: a }),
        "aria-hidden": a ? !t : void 0,
        inert: a ? !t : void 0,
        style: l,
        "data-mtctest-ignore": "true",
        children: (0, o.jsxs)("div", {
            className: n6.UD,
            children: [
                (0, o.jsx)(eC.A, {
                    enableMarketingSubscribeCopyTest: !a,
                    size: "md",
                    subscriptionTier: i,
                    hasActivePromotion: !!s,
                    isPersistentCTA: !0,
                    premiumModalAnalyticsLocation: r,
                }),
                (0, o.jsx)(eI.A, { variant: "secondary", size: "md" }),
            ],
        }),
    });
};
var n8 = i(573710);
let n5 = function () {
    let e = (0, e9.bG)([ee.Ay], () => ee.Ay.useReducedMotion);
    return (0, o.jsxs)(o.Fragment, {
        children: [
            (0, o.jsx)("div", {
                className: n8.BI,
                children: (0, o.jsx)(ta, {
                    scaleAnimationData: { startScale: 0.9, endScale: 1, duration: 3e3 },
                    yAxisAnimationData: { range: 20, duration: 4e3, path: ts.SINE },
                    animateXAxisWiggle: !0,
                    isMotionReduced: e,
                    children: (0, o.jsx)("img", {
                        src: "https://cdn.discordapp.com/assets/content/30b4235a9a15735cae3f814c3389942356e6138fe5651945028afff3b421202b.png",
                        alt: "",
                        className: n8.Q,
                    }),
                }),
            }),
            (0, o.jsx)(tr, {
                isMotionReduced: e,
                boltContainerClassName: n8.nJ,
                carContainerClassName: n8.IN,
                hammerContainerClassName: n8.Gj,
                keyContainerClassName: n8.FV,
                starContainerClassName: n8.E1,
                boltAssetClassName: n8.j7,
                carAssetClassName: n8.or,
                hammerAssetClassName: n8.Wv,
                keyAssetClassName: n8.rs,
                starAssetClassName: n8.OY,
            }),
        ],
    });
};
var n9 = i(989756);
function n4(e) {
    let { ref: t, ...i } = e,
        { analyticsLocations: s } = (0, j.Ay)(A.A.PREMIUM_MARKETING_FOOTER_CTA);
    return (0, o.jsx)(j.f5, {
        value: s,
        children: (0, o.jsx)("div", {
            ref: t,
            className: n9.kL,
            children: (0, o.jsxs)("div", {
                className: n9.hQ,
                children: [
                    (0, o.jsx)(n5, {}),
                    (0, o.jsx)(eW.D, {
                        variant: "nitro-md",
                        color: "text-strong",
                        className: n9.RH,
                        children: ey.intl.string(ey.t.lEw32m),
                    }),
                ],
            }),
        }),
    });
}
n4.displayName = "PremiumMarketingFooter";
var ae = i(939249);
let at = function (e) {
    let { navBarSections: t, activeSectionId: i } = e,
        s = {
            [n3.HOME]: ey.intl.string(ey.t.uGRXjS),
            [n3.WHATS_NEW]: ey.intl.string(ey.t["mfcR/v"]),
            [n3.BEST_OF_NITRO]: ey.intl.string(ey.t.xQKkE8),
            [n3.PLANS]: ey.intl.string(ey.t.wyNMnm),
            [n3.COMPARE]: ey.intl.string(ey.t.pwD7If),
        },
        n = (0, g.bG)([D.default], () => D.default.getCurrentUser()),
        a = Object.values(t).sort((e, t) => e.order - t.order);
    return (0, o.jsx)(t2.A, {
        className: t7.TQ,
        transparent: !0,
        children: (0, o.jsxs)("div", {
            className: t7.Wc,
            children: [
                (0, o.jsxs)("div", {
                    className: t7.wG,
                    children: [
                        (0, o.jsx)(J.NitroWheelIcon, { className: t7.nE, colorClass: t7.oG }),
                        (0, o.jsx)("div", {
                            className: t7.zc,
                            role: "tablist",
                            "aria-label": ey.intl.string(ey.t.O9MiXY),
                            children: a.map((e) => {
                                let t = i === e.id,
                                    n = s[e.id];
                                return (0, o.jsxs)(
                                    ae.D,
                                    {
                                        role: "tab",
                                        "aria-selected": t,
                                        className: t7.S0,
                                        onClick: e.scrollToSection,
                                        children: [
                                            (0, o.jsx)(Z.E, {
                                                variant: "body-sm/medium",
                                                color: "text-strong",
                                                children: n,
                                            }),
                                            t && (0, o.jsx)("div", { className: t7.W0 }),
                                        ],
                                    },
                                    n,
                                );
                            }),
                        }),
                    ],
                }),
                (0, o.jsxs)("div", {
                    className: t7.MQ,
                    children: [
                        null != n && (0, o.jsx)(t6.l, { size: "sm", location: A.A.PREMIUM_WISHLIST_MARKETING_PAGE }),
                        (0, o.jsx)(eI.A, { size: "sm", variant: "overlay-secondary" }),
                    ],
                }),
            ],
        }),
    });
};
var ai = i(713271),
    as = i(704333),
    an = i(414499),
    aa = i(597770),
    al = i(500060),
    ar = i(866665),
    ac = i(406860),
    ao = i(870975),
    ad = i(698834);
function au() {
    let { sectionRef: e, handleVisibilityChange: t } = (0, ac.A)({ boxType: ir.$, thirdPartyPartner: "xbox" }),
        i = [
            { icon: as.ServerGridIcon, text: ey.intl.string(id.default.MUypiB) },
            { icon: an.CloudIcon, text: ey.intl.string(id.default.ec5Rdd) },
            { icon: aa.GiftIcon, text: ey.intl.string(id.default["9t2CzW"]), tooltip: id.default.AyECej },
            { icon: al.ScreenStreamIcon, text: ey.intl.string(id.default.R7YJAY) },
        ];
    return (0, o.jsx)(G.L, {
        innerRef: e,
        onChange: t,
        threshold: 0.5,
        children: (0, o.jsx)("div", {
            ref: e,
            className: ad.iE,
            children: (0, o.jsxs)("div", {
                className: ad.Nr,
                children: [
                    (0, o.jsxs)("div", {
                        className: ad.j,
                        children: [
                            (0, o.jsx)("div", { className: ad._g }),
                            (0, o.jsx)("div", { className: ad.$h }),
                            (0, o.jsx)("div", { className: ad.Rv }),
                            (0, o.jsx)("div", { className: ad.Lw }),
                        ],
                    }),
                    (0, o.jsxs)("div", {
                        className: ad.CT,
                        children: [
                            (0, o.jsxs)("div", {
                                className: ad.Qs,
                                children: [
                                    (0, o.jsxs)("div", {
                                        children: [
                                            (0, o.jsx)(eW.D, {
                                                variant: "heading-xxl/semibold",
                                                color: "text-strong",
                                                className: ad.R_,
                                                children: ey.intl.string(id.default.rkt1aw),
                                            }),
                                            (0, o.jsxs)("div", {
                                                children: [
                                                    i.map((e) => {
                                                        let { icon: t, text: i, tooltip: s } = e;
                                                        return (0, o.jsxs)(
                                                            "div",
                                                            {
                                                                className: ad.yf,
                                                                children: [
                                                                    (0, o.jsx)(t, {
                                                                        size: "sm",
                                                                        color: "var(--icon-strong)",
                                                                    }),
                                                                    (0, o.jsx)(Z.E, {
                                                                        variant: "body-md/medium",
                                                                        color: "text-strong",
                                                                        children: i,
                                                                    }),
                                                                    null != s &&
                                                                        (0, o.jsx)("div", {
                                                                            className: ad.Jn,
                                                                            children: (0, o.jsx)(ar.m, {
                                                                                text: ey.intl.string(s),
                                                                                position: "top",
                                                                                children: (0, o.jsx)(
                                                                                    ie.CircleInformationIcon,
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
                                                    (0, o.jsx)("div", {
                                                        className: ad.xF,
                                                        children: (0, o.jsx)(eC.A, {
                                                            variantOverride: "secondary",
                                                            size: "md",
                                                            subscriptionTier: tE.pe.TIER_2,
                                                        }),
                                                    }),
                                                ],
                                            }),
                                        ],
                                    }),
                                    (0, o.jsx)("div", {
                                        className: ad.WE,
                                        children: (0, o.jsx)(Z.E, {
                                            variant: "body-xs/medium",
                                            color: "text-link",
                                            children: ey.intl.format(id.default.KDKdWi, { termsLink: (0, ao.xA)() }),
                                        }),
                                    }),
                                ],
                            }),
                            (0, o.jsx)("div", {
                                className: ad.r1,
                                children: (0, o.jsx)("img", {
                                    className: ad.wm,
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
var am = i(886205),
    ax = i(65154),
    ag = i(805573),
    ap = i(257920),
    ah = i(382702),
    af = i(763180);
function aN() {
    let { trackViewed: e, trackInteracted: t } = (0, ag.r)(
        tE.e.AUTOCLIPS_EA_NITRO_MARKETING_CARD_UPSELL,
        A.A.CLIPS_EA_NITRO_MARKETING_CARD,
    );
    return (
        d.useEffect(() => e(), [e]),
        (0, o.jsxs)("div", {
            className: ah.Nr,
            children: [
                (0, o.jsxs)("div", {
                    className: ah.pq,
                    children: [
                        (0, o.jsxs)("div", {
                            className: ah.Z,
                            children: [
                                (0, o.jsx)("div", {
                                    children: (0, o.jsx)(ef.E, {
                                        type: "early_access",
                                        variant: "expressive",
                                        icon: J.NitroWheelIcon,
                                    }),
                                }),
                                (0, o.jsx)(eW.D, {
                                    variant: "heading-xxl/semibold",
                                    color: "text-strong",
                                    children: ey.intl.string(sJ.default.MtIbFp),
                                }),
                                (0, o.jsx)(Z.E, {
                                    variant: "body-md/normal",
                                    color: "text-subtle",
                                    children: ey.intl.string(sJ.default.hXM4Ae),
                                }),
                            ],
                        }),
                        (0, o.jsx)(Q.$, {
                            variant: "secondary",
                            size: "md",
                            icon: ax.CirclePlayIcon,
                            text: ey.intl.string(sJ.default.wNHvBT),
                            onClick: function () {
                                (t("watch_video"), (0, ap.z)("ClipsEarlyAccessCard"));
                            },
                        }),
                    ],
                }),
                (0, o.jsx)("div", {
                    className: ah.LY,
                    children: (0, o.jsx)("img", { className: ah.ot, src: af.A, alt: "", "aria-hidden": !0 }),
                }),
            ],
        })
    );
}
var aA = i(734066),
    aj = i(750338),
    ab = i(186961),
    aE = i(505051);
function aT(e) {
    let {
        className: t,
        boxLayout: i,
        title: s,
        shouldLoadVideo: n,
        isReducedMotion: a,
        startLeftAligned: l = !1,
        highlightBento: r,
    } = e;
    return (0, o.jsxs)("div", {
        className: m()(aE.boxBackdrop, t),
        children: [
            (0, o.jsx)(eW.D, {
                className: aE.bentoSectionHeader,
                variant: "nitro-md",
                color: "text-strong",
                children: s,
            }),
            null != r && (0, o.jsx)("div", { className: aE.highlightBento, children: r }),
            (0, o.jsx)("div", {
                className: aE.bentoBoxesGrid,
                children: i.flatMap((e, t) => {
                    let i;
                    switch (e.length) {
                        case 3:
                            i = ab.A0.SMALL;
                            break;
                        case 2:
                            i = ab.A0.MEDIUM;
                            break;
                        default:
                            i = ab.A0.LARGE;
                    }
                    return e.map((e) =>
                        (0, o.jsx)(
                            aj.A,
                            { index: t + +!!l, ...e, size: i, shouldLoadVideo: n, isReducedMotion: a },
                            e.name,
                        ),
                    );
                }),
            }),
        ],
    });
}
let aI = d.memo(function (e) {
        let t,
            i = (0, t9.b)("premium_marketing_bento"),
            s = (0, iD.mh)({ location: "premium_marketing_bento" }),
            { enabled: n } = (0, ib.vc)({ location: "premium_marketing_bento" }),
            { enabled: a } = am.A.useConfig({ location: "premium_marketing_bento" }),
            l = i && !s && !(n && a),
            { whatsNewBoxes: r } = (0, ab.Ay)(l),
            c = ((t = (0, aA.Vl)()), (0, sK.H)("autoclips_ea:nitro_marketing_card", !t));
        return (0, o.jsx)(aT, {
            boxLayout: r,
            title: ey.intl.string(ey.t.LRmNAl),
            startLeftAligned: !0,
            highlightBento:
                c || l
                    ? (0, o.jsxs)(o.Fragment, { children: [c && (0, o.jsx)(aN, {}), l && (0, o.jsx)(au, {})] })
                    : null,
            ...e,
        });
    }),
    aC = d.memo(function (e) {
        let { bestOfBoxes: t } = (0, ab.Ay)();
        return (0, o.jsx)(aT, { boxLayout: t, title: ey.intl.string(ey.t.EnzW2H), startLeftAligned: !0, ...e });
    }),
    aR = (0, s7.mj)({
        kind: "user",
        name: "2026-07-onyx",
        defaultConfig: { enabled: !1 },
        variations: { 0: { enabled: !1 }, 1: { enabled: !0 } },
    });
var av = i(236834),
    a_ = i(540504);
function ay(e) {
    let { referrer: t } = e,
        { avatarSrc: i, eventHandlers: s } = (0, ew.A)({ userId: t?.id, size: eM._3.SIZE_24, animateOnHover: !0 });
    return (0, o.jsx)("div", {
        className: a_.$6,
        children: (0, o.jsxs)("div", {
            className: a_.sc,
            children: [
                (0, o.jsx)("div", {
                    className: a_.kR,
                    children: (0, o.jsx)(eO.eu, { src: i, "aria-label": t.username, size: eM._3.SIZE_32, ...s }),
                }),
                (0, o.jsx)(eW.D, {
                    variant: "heading-xs/medium",
                    className: a_.FS,
                    color: "text-strong",
                    children: ey.intl.format(ey.t.IqxblS, {
                        username: null != t.globalName ? t.globalName : t.username,
                    }),
                }),
            ],
        }),
    });
}
var aP = i(579245),
    aS = i(369805);
let aD = function (e) {
    let { isSettings: t = !1 } = e,
        i = (0, em.V)(),
        s = (0, aS.A)(),
        n = !t && null != i && null != s,
        a = ed.R.useConfig({ location: "nitro_marketing_trial_badge" }, { autoTrackExposure: n });
    return null == s ? null : n && a ? (0, o.jsx)(eA, { text: s }) : (0, o.jsx)(eb, { text: s });
};
function aM() {
    let e = (0, g.bG)([nH.A], () => nH.A.getForSkuAndInterval((0, er.mH)(tE.pe.TIER_0), tE.WT.MONTH));
    return null != e ? (0, er.sS)(e) : "\u2026";
}
var aO = i(508556);
let ak = function (e) {
    let { containerVisibilityPercentage: t, variant: i = "default" } = e,
        s = "settings" === i,
        n = (0, e9.bG)([ee.Ay], () => ee.Ay.useReducedMotion),
        a = (0, e4.TM)();
    return (0, o.jsxs)("div", {
        "aria-hidden": !0,
        className: m()(aO.YU, { [aO.W0]: s }),
        children: [
            (0, o.jsx)(tu, {
                supportHEVCAlpha: a,
                isMotionReduced: n,
                containerVisibilityPercentage: t,
                containerClassName: aO.wG,
                assetClassName: aO.lu,
                variant: i,
            }),
            (0, o.jsx)(tr, {
                isMotionReduced: n,
                containerVisibilityPercentage: t,
                boltContainerClassName: aO.nJ,
                carContainerClassName: aO.IN,
                hammerContainerClassName: aO.Gj,
                keyContainerClassName: aO.FV,
                starContainerClassName: aO.E1,
                boltAssetClassName: aO.j7,
                carAssetClassName: aO.or,
                hammerAssetClassName: aO.Wv,
                keyAssetClassName: aO.rs,
                starAssetClassName: aO.OY,
                animateStar: !s,
            }),
        ],
    });
};
var aU = i(14057);
let aL = d.memo(function (e) {
    let { className: t, subscriptionTier: i, isEligibleForBogoPromotion: s, ref: n, variant: a = "default" } = e,
        l = "settings" === a,
        { analyticsLocations: r } = (0, j.Ay)(A.A.PREMIUM_MARKETING_HERO_CTA),
        c = aM(),
        d = aR.useConfig({ location: "PremiumBrandRefreshMarketingHeroHeading" }).enabled,
        u = (0, av.A)(),
        x = null != u,
        { visibilityPercentageRef: p, visibilityPercentage: h } = ep(!(0, g.bG)([ee.Ay], () => ee.Ay.useReducedMotion)),
        f = (0, nT.b)(),
        N = !x && f.length > 0,
        b = (0, ex.uF)(Y.oW.MARKETING_PAGE_BANNER),
        E = null != b,
        T = (0, nF.ar)() && !E,
        I = (0, eu.O)(),
        C = (null != I && tE.U4.includes(I.discountId)) || E;
    return (0, o.jsx)(j.f5, {
        value: r,
        children: (0, o.jsxs)("div", {
            ref: n,
            className: m()(aU.kL, t, { [aU.W0]: l }),
            "data-testid": "marketing-page-hero-header",
            children: [
                l && (0, o.jsx)(n2, { className: aU.kv }),
                (0, o.jsx)("div", {
                    ref: p,
                    children: (0, o.jsxs)("div", {
                        className: aU.hQ,
                        children: [
                            (0, o.jsx)(ak, { containerVisibilityPercentage: h, variant: a }),
                            T && (0, o.jsx)(aD, { isSettings: l }),
                            (0, o.jsx)("div", {
                                className: aU.s8,
                                children: (0, o.jsx)(eV.F, {
                                    forceLevel: 1,
                                    children: (0, o.jsx)(eW.D, {
                                        variant: "nitro-md",
                                        color: "text-strong",
                                        className: l ? void 0 : aU.wx,
                                        children: ey.intl.string(ey.t.YCZldK),
                                    }),
                                }),
                            }),
                            (0, o.jsxs)("div", {
                                className: aU.rf,
                                children: [
                                    x &&
                                        (0, o.jsx)("div", {
                                            className: aU.eZ,
                                            children: (0, o.jsx)(ay, { referrer: u }),
                                        }),
                                    N &&
                                        (0, o.jsx)("div", {
                                            className: aU.Qn,
                                            children: (0, o.jsx)(aP.A, {
                                                textColor: "text-strong",
                                                smallerText: !1,
                                                isApplicationHome: !0,
                                                enablePremiumBrandRefresh: !0,
                                            }),
                                        }),
                                    (0, o.jsxs)("div", {
                                        className: T ? aU.es : aU.UJ,
                                        children: [
                                            (0, o.jsx)(eC.A, {
                                                enableMarketingSubscribeCopyTest: !l,
                                                size: "md",
                                                fullWidth: T,
                                                hasActivePromotion: !!s,
                                                subscriptionTier: C && null == i ? tE.pe.NONE : i,
                                                buttonTextOverride: C ? ey.intl.string(ey.t["2pG5Ga"]) : void 0,
                                            }),
                                            !T && (0, o.jsx)(eI.A, { variant: "secondary", size: "md" }),
                                        ],
                                    }),
                                    (0, o.jsx)("div", {
                                        className: aU.iQ,
                                        children: (0, o.jsx)(Z.E, {
                                            color: "text-muted",
                                            variant: "body-xs/medium",
                                            children: d
                                                ? ey.intl.string(ey.t.jHqrJW)
                                                : ey.intl.format(ey.t.kt9wxs, { cheapestMonthlyPrice: c }),
                                        }),
                                    }),
                                    E &&
                                        (0, o.jsx)(eE.x, {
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
var aG = i(812537);
let aw = function (e) {
    let { scrollOffset: t } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : { scrollOffset: 60 },
        i = (0, d.useCallback)(
            (e) => {
                let i = r.current[e];
                null != i &&
                    ((i.style.scrollMarginTop = `${t}px`), i.scrollIntoView({ behavior: "smooth", block: "start" }));
            },
            [t],
        ),
        [s, n] = (0, d.useState)(Object.fromEntries(e.map((e) => [e, !1]))),
        [a, l] = (0, d.useState)(e[0]);
    (0, d.useEffect)(() => {
        let e = Object.keys(s).filter((e) => s[e]);
        e.length > 0 && l(e[0]);
    }, [s]);
    let r = (0, d.useRef)({});
    return (
        (0, d.useEffect)(() => {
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
            navBarSections: (0, d.useMemo)(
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
var aB = i(818348),
    aH = i(773188);
let aF = () => {
    let e = (0, x.zy)();
    (0, _.P)(v);
    let t = d.useRef(null),
        i = d.useRef(null),
        s = d.useRef(null),
        n = d.useRef(null),
        a = d.useRef(null),
        l = d.useRef(null),
        r = (0, g.bG)([ee.Ay], () => ee.Ay.useReducedMotion),
        [c, u] = d.useState(!1),
        [p, h] = d.useState(!1),
        [f, N] = d.useState(!1),
        [b, E] = d.useState(!1),
        T = (0, g.bG)([O.A], () => O.A.getPremiumTypeSubscription()),
        I = null != T ? (0, er.EL)(T) : null,
        C = null != I ? er.Ay.getSkuIdForPlan(I.planId) : null,
        R = null !== C && C !== tE.pe.TIER_2 ? tE.pe.TIER_2 : null,
        { analyticsLocations: y } = (0, j.Ay)(A.A.PREMIUM_MARKETING);
    d.useEffect(() => {
        E(!0);
    }, []);
    let { shouldShowBonusOrbsUX: P } = (0, sf.lk)(sI.rE.NITRO_HOME_MARKETING),
        S = P ? ai.N.ORB_MULTIPLIER : null,
        D = d.useMemo(() => {
            let t = new URLSearchParams(e.search).get(nj.x);
            return "orbs" === t
                ? S
                : t === ai.N.THREE_P_PROMOTIONS
                  ? ai.N.THREE_P_PROMOTIONS
                  : t === ai.N.YOUTUBE
                    ? ai.N.YOUTUBE
                    : null;
        }, [e.search, S]);
    nA(D ?? "", null != D);
    let { navBarSections: M, activeSectionId: U } = aw([n3.HOME, n3.WHATS_NEW, n3.BEST_OF_NITRO, n3.PLANS, n3.COMPARE]),
        { home: L, whatsNew: B, bestOfNitro: H, plans: F, compare: V } = M,
        W = (0, o.jsxs)("div", {
            ref: i,
            className: m()(aH.kL, aH.Gd, aH.iI, { [aH.Hq]: !r }),
            "data-cy": "tier-0-marketing-page",
            children: [
                (0, o.jsx)(n2, { className: aH.yH }),
                (0, o.jsx)(at, { navBarSections: M, activeSectionId: U }),
                (0, o.jsxs)("div", {
                    className: aH.Qr,
                    children: [
                        (0, o.jsx)("div", {
                            className: aH.qY,
                            ref: L.ref,
                            children: (0, o.jsx)(G.L, {
                                innerRef: n,
                                onChange: (e) => u(e),
                                threshold: 0,
                                active: !0,
                                children: (0, o.jsx)(aL, { ref: n, subscriptionTier: R }),
                            }),
                        }),
                        (0, o.jsx)("div", {
                            className: aH.So,
                            ref: B.ref,
                            children: (0, o.jsx)(aI, { shouldLoadVideo: b, isReducedMotion: r }),
                        }),
                        (0, o.jsx)("div", {
                            className: aH.KQ,
                            ref: H.ref,
                            children: (0, o.jsx)(aC, { shouldLoadVideo: b, isReducedMotion: r }),
                        }),
                        (0, o.jsx)("div", {
                            className: aH.qc,
                            ref: F.ref,
                            children: (0, o.jsx)(G.L, {
                                innerRef: s,
                                onChange: (e) => h(e),
                                threshold: 0.1,
                                active: !0,
                                children: (0, o.jsx)(n$, { innerRef: s }),
                            }),
                        }),
                        (0, o.jsx)("div", { className: aH.aC, ref: V.ref, children: (0, o.jsx)(aG.A, {}) }),
                    ],
                }),
                (0, o.jsx)(G.L, {
                    innerRef: a,
                    onChange: (e) => {
                        e &&
                            !f &&
                            (k.default.track(eN.HAw.PREMIUM_MARKETING_SURFACE_REACHED_BOTTOM, { location_stack: y }),
                            N(!0));
                    },
                    children: (0, o.jsx)("div", { ref: a, className: aH._Z }),
                }),
                (0, o.jsx)(n4, { ref: l }),
                (0, o.jsx)(n7, { isVisible: !c && !p && b, subscriptionTier: R }),
                (0, o.jsx)(n2, { className: aH.MF }),
            ],
        });
    return (0, o.jsx)(eh.N, {
        theme: aB.NJ.DARK,
        children: (e) => (0, o.jsx)(w.Gt, { className: m()(aH.XG, e), ref: t, children: W }),
    });
};
var aV = i(862482),
    aW = i(300349),
    az = i(106512),
    aK = i(662367),
    aY = i(374403),
    aX = i(396375),
    aq = i(900797),
    aZ = i(847374),
    aJ = i(614268);
function aQ(e) {
    let { className: t } = e;
    return (0, o.jsx)("div", {
        className: m()(aJ.i, t),
        children: (0, o.jsx)(ef.E, { type: "early_access", variant: "premium" }),
    });
}
var a$ = i(536071);
let a0 = "/assets/5b4fec8511c3676a.svg",
    a1 = "/assets/0838bda6ecd20d91.svg";
function a2(e, t, i) {
    return (0, ss.M)(e) ? t : i;
}
var a3 = i(872461);
function a6(e) {
    let { isShowingAll: t, onClick: i } = e;
    return (0, o.jsxs)(ae.D, {
        onClick: i,
        className: a3.customButton,
        children: [
            t ? ey.intl.string(ey.t.maZaN3) : ey.intl.string(ey.t["37C26f"]),
            t
                ? (0, o.jsx)(aq.ChevronSmallUpIcon, { size: "md", color: "currentColor", className: a3.arrow })
                : (0, o.jsx)(aZ.ChevronSmallDownIcon, { size: "md", color: "currentColor", className: a3.arrow }),
        ],
    });
}
function a7(e) {
    let {
            title: t,
            description: i,
            className: s,
            imageSource: n,
            imageClassName: a,
            titleBadge: l,
            isNew: r = !1,
            isEarlyAccess: c = !1,
            variant: d = "default",
        } = e,
        { analyticsLocations: u } = (0, j.Ay)(A.A.PREMIUM_MARKETING_PERK_CARD),
        x = (0, o.jsx)("img", { src: n, alt: "", className: m()(a, a3.perksCardArt) }),
        g = "settings" === d;
    return (0, o.jsx)(j.f5, {
        value: u,
        children: (0, o.jsxs)("div", {
            className: m()(a3.perkCard, s, { [a3.settingsCard]: g }),
            children: [
                r ? (0, o.jsx)(a$.A, { className: a3.perkCardNewBadge }) : null,
                c ? (0, o.jsx)(aQ, { className: a3.perkCardEarlyAccessBadge }) : null,
                g
                    ? (0, o.jsx)(q.B, {
                          direction: "horizontal",
                          align: "center",
                          justify: "center",
                          gap: 0,
                          padding: 24,
                          className: a3.settingsArt,
                          children: x,
                      })
                    : x,
                (0, o.jsxs)("div", {
                    className: g ? a3.settingsText : void 0,
                    children: [
                        (0, o.jsxs)(eW.D, {
                            variant: g ? "heading-sm/semibold" : "heading-lg/semibold",
                            className: a3.perkCardHeading,
                            children: [t, " ", l],
                        }),
                        (0, o.jsx)(Z.E, {
                            variant: g ? "body-xs/normal" : "body-sm/normal",
                            color: g ? "text-muted" : void 0,
                            lineClamp: g ? 1 : void 0,
                            className: a3.perkCardDescription,
                            children: "function" == typeof i ? i(u) : i,
                        }),
                    ],
                }),
            ],
        }),
    });
}
let a8 = function (e) {
    let { className: t, isSubscriberNitroHome: i = !1 } = e,
        [s, n] = d.useState(!1),
        a = (function (e) {
            let { styles: t } = e,
                i = (0, sn.Ay)(),
                s = (0, e9.bG)([D.default], () => {
                    let e = D.default.getCurrentUser();
                    return er.Ay.canUsePremiumProfileCustomization(e);
                }),
                n = (0, er.EJ)(tE.PremiumTypes.TIER_2, { useSpace: !1 });
            return {
                badge: {
                    title: ey.intl.string(ey.t.SS87rQ),
                    description: ey.intl.string(ey.t.oD6CRr),
                    imageSource: "/assets/70e295f6158d848f.png",
                    imageClassName: t.badgeImage,
                },
                badgeAlt: {
                    title: ey.intl.string(ey.t["5cYMu0"]),
                    description: ey.intl.string(ey.t.vxk9va),
                    imageSource: a2(i, "/assets/42e77ef3b6c4c1bb.svg", "/assets/ab48ff2bd2dce6a1.svg"),
                    imageClassName: t.badgeNewImage,
                },
                clientThemes: {
                    title: ey.intl.string(ey.t["/xvEMy"]),
                    description: ey.intl.string(ey.t.HKWdjj),
                    className: t.clientThemesCard,
                    imageSource: "/assets/37e0853800afb796.svg",
                    imageClassName: t.clientThemesImage,
                },
                customAppIcons: {
                    title: ey.intl.string(ey.t.OuItFi),
                    description: ey.intl.string(ey.t.mPyrE6),
                    imageSource:
                        "https://cdn.discordapp.com/assets/content/bca160c31fc5390dd2b41d90060edcc912a45f6ab3beab44ea79e16bf1f6530f.png",
                    imageClassName: t.customAppIconImage,
                },
                emoji: {
                    title: ey.intl.string(ey.t["R2IV/Q"]),
                    description: ey.intl.string(ey.t.R5Xag2),
                    imageSource: "/assets/d8edaaf5cb32248f.svg",
                    imageClassName: t.emojiImage,
                },
                guildProfile: {
                    title: ey.intl.string(ey.t.lKDhhJ),
                    description: () =>
                        s
                            ? ey.intl.formatToPlainString(ey.t.aj1pfZ, { onCheckItOutClick: () => {} })
                            : ey.intl.formatToPlainString(ey.t.d2oYS8, { onTryItOutClick: () => {} }),
                    imageSource: "/assets/e1b6b45be1ce4b03.png",
                    imageClassName: t.perGuildProfilesImage,
                },
                longerMessages: {
                    title: ey.intl.string(ey.t.BUScid),
                    description: ey.intl.string(ey.t.vN6XpQ),
                    imageSource: a2(i, "/assets/dd2088e61de76ba7.svg", "/assets/62b63638a6645137.svg"),
                    imageClassName: t.longerMessagesImage,
                },
                moreGuilds: {
                    title: ey.intl.string(ey.t.Bv8Pfk),
                    description: ey.intl.string(ey.t.JMfaTU),
                    imageSource: a2(i, "/assets/587c08f512a71514.png", "/assets/3308a5a697922299.svg"),
                    imageClassName: t.moreGuildsImage,
                },
                moreGuildsAlt: {
                    title: ey.intl.string(ey.t.Bv8Pfk),
                    description: ey.intl.string(ey.t.JMfaTU),
                    imageSource: a2(i, "/assets/f1d357c6741d62c3.svg", "/assets/8568e72f2b535d2f.svg"),
                    imageClassName: t.moreGuildsAltImage,
                },
                soundboard: {
                    title: ey.intl.string(ey.t["lGcW+c"]),
                    description: ey.intl.string(ey.t["/fDyO+"]),
                    imageSource: a2(i, "/assets/bd6751720573fb38.svg", "/assets/c292e42489e70696.svg"),
                    imageClassName: t.soundboardImage,
                },
                stickers: {
                    title: ey.intl.string(ey.t["1c+xwT"]),
                    description: ey.intl.string(ey.t.hJG8ZN),
                    imageSource: a2(i, a1, a0),
                    imageClassName: t.stickersImage,
                },
                stickersBurst: {
                    title: ey.intl.string(ey.t.tzdIwI),
                    description: ey.intl.string(ey.t.hJG8ZN),
                    imageSource: a2(i, a1, a0),
                    imageClassName: t.stickersImage,
                },
                stickersPremiumPerk: {
                    title: ey.intl.string(ey.t.tzdIwI),
                    description: ey.intl.string(ey.t.hJG8ZN),
                    imageSource: a2(i, a1, a0),
                    imageClassName: t.stickersImage,
                },
                streaming: {
                    title: ey.intl.string(ey.t.RSXQYO),
                    description: ey.intl.string(ey.t.ymCPxp),
                    imageSource: "/assets/3bcdc01b26c7f691.svg",
                    imageClassName: t.streamingImage,
                },
                superReactions: {
                    title: ey.intl.string(ey.t["uZt5q/"]),
                    description: ey.intl.string(ey.t.ZK3ZoX),
                    imageSource: a2(i, "/assets/99b308eabe7fcfd2.svg", "/assets/fa48f6b36050a179.svg"),
                    imageClassName: t.superReactionsImage,
                },
                upload: {
                    title: ey.intl.formatToPlainString(ey.t.jqhAdL, { premiumMaxSize: n }),
                    description: ey.intl.formatToPlainString(ey.t["HI+cfm"], { premiumMaxSize: n }),
                    imageSource: "/assets/010eae6a6dbacc63.svg",
                    imageClassName: t.uploadImage,
                },
                videoBackground: {
                    title: ey.intl.string(ey.t.NaGpTf),
                    description: ey.intl.string(ey.t["A8O/Qw"]),
                    imageSource: a2(i, nr, nc),
                    imageClassName: t.videoBackgroundImage,
                },
            };
        })({ styles: a3 }),
        l = (0, e9.bG)([ee.Ay], () => ee.Ay.useReducedMotion),
        { analyticsLocations: r } = (0, j.Ay)();
    return (0, o.jsxs)("div", {
        className: m()(a3.perksContainer, t, {
            [a3.partiallyHidden]: i && !s,
            [a3.subscriberNitroHome]: i,
            [a3.reducedMotion]: l,
        }),
        children: [
            (0, o.jsx)(eW.D, {
                variant: "heading-xxl/semibold",
                className: a3.perksTitle,
                children: i ? ey.intl.string(ey.t.QX14gI) : ey.intl.string(ey.t.RGadQR),
            }),
            (0, o.jsx)("div", {
                className: m()(a3.perkCardContainer, { [a3.perkCardContainerExpanded]: s }),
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
                    return null != t && (0, o.jsx)(a7, { ...t }, e);
                }),
            }),
            i &&
                (0, o.jsxs)(o.Fragment, {
                    children: [
                        (0, o.jsx)("div", {
                            className: m()({ [a3.sizeGizmo]: !s, [a3.sizeGizmoExpanded]: s }),
                            children: (0, o.jsx)(a6, {
                                onClick: function () {
                                    (k.default.track(eN.HAw.PREMIUM_MARKETING_PERKS_SEE_ALL_CLICKED, {
                                        location_stack: r,
                                        was_expanded: s,
                                    }),
                                        n(!s));
                                },
                                isShowingAll: s,
                            }),
                        }),
                        (0, o.jsx)("div", { className: m()(a3.cover, { [a3.hidden]: s }) }),
                    ],
                }),
        ],
    });
};
var a5 = i(615939);
let a9 = d.memo(function (e) {
    let { className: t } = e,
        i = [
            {
                id: ia.MORE_EMOJIS_CARD_ID,
                title: ey.intl.string(ey.t["R2IV/Q"]),
                description: ey.intl.string(ey.t.DRMecB),
                imageSource: i1.A,
            },
            {
                id: ia.HD_VIDEO_CARD_ID,
                title: ey.intl.string(ey.t["/mQ5gg"]),
                description: ey.intl.string(ey.t["7WwAXh"]),
                imageSource: i$.A,
            },
            {
                id: ia.LARGE_UPLOADS_CARD_ID,
                title: ey.intl.string(ey.t.nL1WZV),
                description: (0, sl.M6)({
                    legacyCopy: ey.intl.formatToPlainString(ey.t.k8LC1w, { maxSizeMb: 500 }),
                    rolloutCopy: ey.intl.formatToPlainString(ey.t.teOTfv, {
                        maxFileSize: (0, er.EJ)(tE.PremiumTypes.TIER_2, { useSpace: !1 }),
                    }),
                }),
                imageSource: a5.A,
            },
            {
                id: ia.PROFILES_CARD_ID,
                title: ey.intl.string(ey.t.KcyDwF),
                description: ey.intl.string(ey.t.Mt3U1W),
                imageSource: iJ,
            },
        ];
    return (0, o.jsxs)(q.B, {
        gap: 16,
        className: m()(a3.settingsPerks, t),
        children: [
            (0, o.jsx)(eW.D, { variant: "heading-xl/semibold", children: ey.intl.string(ey.t.q1u7nQ) }),
            (0, o.jsx)(eV.F, {
                children: (0, o.jsx)("div", {
                    className: a3.settingsGrid,
                    children: i.map((e) => (0, o.jsx)(a7, { ...e, variant: "settings" }, e.id)),
                }),
            }),
        ],
    });
});
var a4 = i(695366),
    le = i(370049);
let lt = function (e) {
    let t,
        i,
        { premiumSubscription: s, className: n, textColor: a } = e,
        l = (0, nF.ar)();
    if (null == s) return null;
    let r = null != s ? er.Ay.getPremiumPlanItem(s) : null;
    if (
        (er.Ay.isBoostOnlySubscription(s)
            ? (t = ey.intl.string(ey.t.Uj0md3))
            : null != r && (t = er.Ay.getTierDisplayNameByPlanId(r.planId)),
        null == t)
    )
        return null;
    function c() {
        return (0, en.openUserSettings)(es.X.SUBSCRIPTIONS_PANEL);
    }
    let d = (null != r ? er.Ay.getSkuIdForPlan(r.planId) : null) === tE.pe.TIER_1;
    return (
        (i = null != a ? a : l ? "text-overlay-light" : "text-default"),
        (0, o.jsxs)(it.Z, {
            className: m()(le.kL, n, { [le.He]: l }),
            type: it.Z.Types.CUSTOM,
            children: [
                (0, o.jsx)(a4.CircleErrorIcon, {
                    size: "custom",
                    width: 20,
                    height: 20,
                    color: "currentColor",
                    className: m()(le.Kk, { [le.Pt]: l }),
                }),
                (0, o.jsx)(Z.E, {
                    variant: "body-sm/medium",
                    color: i,
                    children: d
                        ? ey.intl.format(ey.t["tYuv+T"], {
                              helpdeskArticle: el.A.getArticleURL(eN.MVz.PREMIUM_DETAILS),
                              onSubscriptionsClick: c,
                          })
                        : ey.intl.format(ey.t.xHRgU2, { subscriptionName: t, onSubscriptionsClick: c }),
                }),
            ],
        })
    );
};
var li = i(978836);
let ls = function (e) {
    let { lifted: t = !1 } = e;
    return (0, o.jsxs)("svg", {
        width: "100%",
        height: "793px",
        viewBox: "0 0 2338 793",
        fill: "none",
        xmlns: "http://www.w3.org/2000/svg",
        preserveAspectRatio: "none",
        className: m()(li.zr, { [li.N]: t }),
        children: [
            (0, o.jsx)("path", {
                d: "M1175.02 650.847C567.943 650.847 449.538 793 0 793V0H2338V529.841C1912.54 529.841 1705.84 650.847 1175.02 650.847Z",
                fill: "url(#paint0_linear_2548_770)",
            }),
            (0, o.jsx)("defs", {
                children: (0, o.jsxs)("linearGradient", {
                    id: "paint0_linear_2548_770",
                    x1: "2338",
                    y1: "-1.20115e-05",
                    x2: "2262.17",
                    y2: "975.136",
                    gradientUnits: "userSpaceOnUse",
                    children: [
                        (0, o.jsx)("stop", { className: li.eq }),
                        (0, o.jsx)("stop", { offset: "0.339235", className: li.l_ }),
                        (0, o.jsx)("stop", { offset: "0.492065", className: li.sM }),
                        (0, o.jsx)("stop", { offset: "0.823236", className: li.zi }),
                        (0, o.jsx)("stop", { offset: "0.899558", className: li.s1 }),
                    ],
                }),
            }),
        ],
    });
};
var ln = i(194509),
    la = i(317587);
let ll = function (e) {
    let { isVisible: t, subscriptionTier: i, isApplicationHome: s, isEligibleForBogoPromotion: n } = e,
        a = (0, tt.z)({
            transform: t ? "translateY(-100%)" : "translateY(0%)",
            opacity: +!!t,
            config: { tension: 120, friction: 12 },
        }),
        l = { section: eN.JJy.MARKETING_FLOATING_CTA },
        r = (0, sn.Ay)(),
        c = (0, n0.M)(r);
    return (0, o.jsx)(te.animated.div, {
        className: m()(la.iE, { [la.H8]: s, [la.q4]: !t }),
        style: a,
        children: (0, o.jsxs)("div", {
            className: s ? la.zW : la.iJ,
            children: [
                (0, o.jsx)(aX.A, {
                    color: c ? aV.XD.BRAND_INVERTED : void 0,
                    className: m()(la.x6, { [la.Ph]: c }),
                    subscriptionTier: i,
                    premiumModalAnalyticsLocation: l,
                    isPersistentCTA: !0,
                    hasActivePromotion: n,
                    shinyButtonClassName: c ? void 0 : la.PJ,
                }),
                (0, o.jsx)(ln.A, { className: la.x6, premiumModalAnalyticsLocation: l }),
            ],
        }),
    });
};
var lr = i(386564);
function lc(e) {
    let {
            inOfferExperience: t,
            subscriptionTier: i,
            containerClassName: s,
            buttonClassName: n,
            isApplicationHome: a,
            isDarkMode: l,
            isEligibleForBogoPromotion: r,
        } = e,
        c = r
            ? (0, o.jsx)(aX.A, {
                  color: l ? aV.XD.BRAND_INVERTED : void 0,
                  className: m()(lr.x6, lr.Ph, n, { [lr.Sq]: t && a, [lr.MF]: a && !l }),
                  shinyButtonClassName: l ? void 0 : lr.PJ,
                  subscriptionTier: i,
                  hasActivePromotion: !0,
              })
            : (0, o.jsx)(aX.A, {
                  color: l || !a ? aV.XD.BRAND_INVERTED : void 0,
                  className: m()(lr.x6, lr.Ph, n, { [lr.Sq]: t && a, [lr.MF]: a && !l }),
                  subscriptionTier: i,
              }),
        d = t && a ? null : (0, o.jsx)(ln.A, { className: m()(lr.x6, n), color: a ? void 0 : aV.XD.WHITE });
    return (0, o.jsxs)("div", { className: m()(lr.UD, s), children: [c, " ", d] });
}
function lo() {
    return (0, o.jsxs)(o.Fragment, {
        children: [
            (0, o.jsx)(a$.p, { className: lr.zd }),
            (0, o.jsx)(a$.p, { className: lr.G }),
            (0, o.jsx)(a$.p, { className: lr.zy }),
            (0, o.jsx)(a$.p, { className: lr.GX }),
        ],
    });
}
function ld(e) {
    let { variant: t = "body-lg/normal", withBottomMargin: i = !0, isApplicationHome: s } = e,
        n = aM();
    return (0, o.jsx)(Z.E, {
        variant: t,
        color: s ? "text-subtle" : "text-overlay-light",
        className: m()(lr.h_, { [lr.If]: i, [lr.jn]: s }),
        children: ey.intl.format(ey.t.kt9wxs, { cheapestMonthlyPrice: n }),
    });
}
let lu = function (e) {
    let { className: t, buttonClassName: i, subscriptionTier: s, isDarkMode: n, ref: a } = e,
        { analyticsLocations: l } = (0, j.Ay)(A.A.PREMIUM_MARKETING_HERO_CTA),
        r = (0, ec.QQ)(),
        c = (0, nF.ar)(),
        d = (0, nT.b)().length > 0,
        u = ey.intl.string(ey.t.YCZldK);
    return (0, o.jsx)(j.f5, {
        value: l,
        children: (0, o.jsxs)("div", {
            ref: a,
            className: m()(lr.kL, t, { [lr.V1]: !c, [lr.Q4]: !c && d }),
            "data-testid": "v2-marketing-page-hero-header",
            children: [
                (0, o.jsxs)("div", {
                    className: c ? lr.I6 : lr.G1,
                    children: [
                        (0, o.jsx)(eV.F, {
                            forceLevel: 1,
                            children: (0, o.jsx)(eW.D, {
                                variant: c ? "display-lg" : "display-md",
                                color: "text-overlay-light",
                                children: u,
                            }),
                        }),
                        d
                            ? (0, o.jsx)("div", {
                                  className: lr.DF,
                                  children: (0, o.jsx)(aP.A, { textColor: "text-overlay-light", smallerText: !c }),
                              })
                            : (0, o.jsx)(ld, {}),
                        r
                            ? (0, o.jsx)("div", {
                                  className: lr.UD,
                                  children: (0, o.jsx)(ln.A, { className: m()(lr.x6, i), color: aV.XD.WHITE }),
                              })
                            : (0, o.jsx)(lc, {
                                  subscriptionTier: s,
                                  inOfferExperience: c,
                                  buttonClassName: i,
                                  isDarkMode: n,
                              }),
                        d && (0, o.jsx)(ld, { variant: "body-md/normal", withBottomMargin: !1 }),
                    ],
                }),
                !c && (0, o.jsx)(lo, {}),
            ],
        }),
    });
};
var lm = i(403227),
    lx = i(367740),
    lg = i(377770);
function lp(e) {
    let { inOfferExperience: t } = e;
    return t ? (0, o.jsx)(ls, { lifted: t }) : null;
}
let lh = () => {
        let { enabled: e } = aW.A.useConfig({ location: "PremiumMarketingHomeSettingsPage" });
        (0, _.P)(v);
        let t = d.useRef(null),
            i = d.useRef(null),
            s = d.useRef(null),
            n = (0, sn.Ay)(),
            a = (0, ss.M)(n),
            [l, r] = d.useState(!1),
            [c, u] = d.useState(!1),
            [x, p] = d.useState(!1),
            h = !l && !c,
            [f, N] = d.useState(!1),
            b = (0, g.bG)([O.A], () => O.A.getPremiumTypeSubscription()),
            E = null != b ? (0, er.EL)(b) : null,
            T = null != E ? er.Ay.getSkuIdForPlan(E.planId) : null,
            I = null !== T && T !== tE.pe.TIER_2 ? tE.pe.TIER_2 : null,
            C = (0, em.V)(),
            R = C?.subscriptionTrial?.skuId,
            y = (0, nF.ar)(),
            P = !e && y,
            S = (0, g.bG)([tK.A], () => {
                let e = tK.A.getMarketingComponentBySurface(Y.oW.BILLING_SETTINGS_NITRO_GIFT_BANNER);
                return null == e ? null : e.surface;
            }),
            D = (0, aY.Q)(),
            { analyticsLocations: M } = (0, j.Ay)(A.A.PREMIUM_MARKETING);
        d.useEffect(() => {
            N(!0);
        }, []);
        let U = e
            ? (0, o.jsx)("div", {
                  className: lg.OE,
                  children: (0, o.jsx)(G.L, {
                      innerRef: t,
                      onChange: u,
                      threshold: 0.1,
                      active: !0,
                      children: (0, o.jsx)(n$, { innerRef: t, variant: "settings" }),
                  }),
              })
            : (0, o.jsx)("div", {
                  className: lg.dY,
                  children: (0, o.jsx)(G.L, {
                      innerRef: t,
                      onChange: (e) => u(e),
                      threshold: 0.1,
                      active: !0,
                      children: (0, o.jsx)(nR.qu, {
                          innerRef: t,
                          tier0CTAButton: (0, o.jsx)(aX.A, {
                              showIcon: !1,
                              subscriptionTier: tE.pe.TIER_0,
                              className: lx.Ph,
                              look: aV.pR.OUTLINED,
                              color: aV.XD.WHITE,
                              buttonShineClassName: lx.Qr,
                          }),
                          tier2CTAButton:
                              R === tE.pe.TIER_0
                                  ? (0, o.jsx)(aX.A, {
                                        showIcon: !1,
                                        subscriptionTier: tE.pe.TIER_2,
                                        className: lx.Ph,
                                        look: aV.pR.OUTLINED,
                                        color: aV.XD.WHITE,
                                        buttonShineClassName: lx.Qr,
                                    })
                                  : (0, o.jsx)(aX.A, {
                                        color: aV.XD.BRAND_INVERTED,
                                        showIcon: !1,
                                        subscriptionTier: tE.pe.TIER_2,
                                        className: lx.Ph,
                                        textOptions: { textClassName: lx.Ac },
                                        buttonShineClassName: lx.Qr,
                                    }),
                      }),
                  }),
              });
        return (0, o.jsxs)("div", {
            className: m()(lg.kL, { [lg.N4]: e }),
            "data-cy": "tier-0-marketing-page",
            children: [
                (0, o.jsx)(lt, {
                    premiumSubscription: b,
                    textColor: e ? "text-default" : void 0,
                    className: m()(lg.R3, { [lg.aZ]: y }),
                }),
                P &&
                    (0, o.jsxs)("div", {
                        className: lg.n1,
                        children: [
                            (0, o.jsx)(lp, { inOfferExperience: y }),
                            (0, o.jsx)(t6.l, {
                                className: lg.ij,
                                size: "md",
                                location: A.A.PREMIUM_WISHLIST_SETTINGS_HERO,
                                forceDarkTheme: !0,
                            }),
                        ],
                    }),
                (0, o.jsxs)("div", {
                    className: m()({ [lg.V1]: !P }),
                    children: [
                        null != S && (0, o.jsx)(az.m, { className: lg.w$, config: S }),
                        (0, o.jsxs)("div", {
                            className: lg.iS,
                            children: [
                                !P &&
                                    (0, o.jsx)(t6.l, {
                                        className: lg.ij,
                                        size: "md",
                                        location: A.A.PREMIUM_WISHLIST_SETTINGS_HERO,
                                        forceDarkTheme: !0,
                                    }),
                                (0, o.jsx)(G.L, {
                                    innerRef: i,
                                    onChange: (e) => r(e),
                                    threshold: 0,
                                    active: !0,
                                    children: e
                                        ? (0, o.jsx)(aL, { ref: i, subscriptionTier: I, variant: "settings" })
                                        : (0, o.jsx)(lu, {
                                              ref: i,
                                              subscriptionTier: I,
                                              className: m()({ [lg.p7]: y, [lg.Pw]: y, [lg.Cv]: null != b }),
                                              isDarkMode: a,
                                          }),
                                }),
                            ],
                        }),
                    ],
                }),
                null != D && (0, o.jsx)("div", { className: lg.Ol, children: (0, o.jsx)(aK.I, { component: D }) }),
                U,
                e ? (0, o.jsx)(a9, { className: lg.OE }) : (0, o.jsx)(a8, { className: lg.B_ }),
                (0, o.jsx)("div", {
                    className: lg.aC,
                    children: e
                        ? (0, o.jsx)(aG.A, { variant: "settings" })
                        : (0, o.jsx)(lm.A, { className: lg.JQ, hideCTAs: !0 }),
                }),
                (0, o.jsx)("div", { className: lg.hz }),
                e
                    ? (0, o.jsx)(n7, { isVisible: h && f, subscriptionTier: I, variant: "settings" })
                    : (0, o.jsx)(ll, { isVisible: h && f, subscriptionTier: I, isApplicationHome: !1 }),
                (0, o.jsx)(G.L, {
                    innerRef: s,
                    onChange: (e) => {
                        e &&
                            !x &&
                            (k.default.track(eN.HAw.PREMIUM_MARKETING_SURFACE_REACHED_BOTTOM, { location_stack: M }),
                            p(!0));
                    },
                    children: (0, o.jsx)("div", { ref: s, className: lg._Z }),
                }),
                (0, o.jsx)("img", {
                    src: nb,
                    className: lg.Kw,
                    width: 112,
                    height: 85,
                    alt: ey.intl.string(ey.t.X4IxWL),
                }),
            ],
        });
    },
    lf = function (e) {
        let { entrypoint: t } = e,
            i = (0, em.V)(),
            s = (0, eu.O)(),
            n = (0, nC.NF)({ trialOffer: i }),
            a = (0, nC.Tp)(),
            l = (0, g.bG)([nI.A], () => nI.A.getReminderStateId());
        switch (
            (d.useEffect(() => {
                (!0 === n && (0, nC.QG)(), !0 === a && (0, nC.ne)(l), (null != i || null != s) && (0, L.u1)(i, s));
            }, [i, s, n, a, l]),
            t)
        ) {
            case tE.tU.UserSettings:
                return (0, o.jsx)(lh, {});
            case tE.tU.ApplicationStoreHome:
                return (0, o.jsx)(aF, {});
            default:
                return null;
        }
    };
var lN = i(531296);
let lA = function (e) {
    let { entrypoint: t = tE.tU.UserSettings } = e;
    (0, _.P)(v);
    let i = (0, E.Hp)(),
        { sourceAnalyticsLocations: s, analyticsLocations: n } = (0, j.Ay)(A.A.PREMIUM_MARKETING),
        a = (0, g.bG)([O.A], () => O.A.hasFetchedSubscriptions()),
        l = (0, g.bG)([M.A], () => M.A.hasFetchedPaymentSources),
        r = (0, g.bG)([D.default], () => D.default.getCurrentUser()),
        c = r?.id,
        u = (0, em.V)(),
        C = (0, eu.O)(),
        R = (0, T.Y)(tE.T7),
        [G, w] = d.useState(!0),
        B = d.useRef(0),
        H = (0, U.YE)(r, tE.PremiumTypes.TIER_2);
    ((0, nT.b)(),
        d.useEffect(() => {
            !(async function () {
                let e = Date.now();
                (await Promise.all([b.hP(), b.$o(), (0, h.zS)(null, null, eN.tF5.DISCOVERY)]),
                    (B.current = Date.now() - e),
                    w(!1));
            })();
        }, []),
        d.useEffect(() => {
            G ||
                k.default.track(eN.HAw.PREMIUM_MARKETING_PAGE_VIEWED, {
                    location_stack: s,
                    load_duration_ms: B.current,
                });
        }, [s, G]),
        d.useEffect(() => {
            i && (null != u || null != C) && (0, L.u1)(u, C);
        }, [i, u, C]));
    let F = (0, x.zy)(),
        V = d.useRef(!1),
        W = a && l && R,
        [z, K] = d.useState(W);
    (W && !z && K(!0),
        d.useEffect(() => {
            if (V.current || !W) return;
            let e = new URLSearchParams(F.search).get("checkout");
            if (null == e) return;
            let t = { nitro_basic: tE.pe.TIER_0, nitro: tE.pe.TIER_2 },
                i = Object.hasOwn(t, e) ? t[e] : void 0;
            null != i &&
                ((V.current = !0),
                (0, P.bG)(eN.BVt.APPLICATION_STORE),
                (0, y.A)({ subscriptionTier: i, analyticsLocations: n }));
        }, [W, F.search, n]));
    let Y = (0, g.bG)([S.A], () => S.A.enabled),
        X = t === tE.tU.ApplicationStoreHome,
        q = Y
            ? (0, o.jsx)(f.A, {})
            : i
              ? (0, o.jsx)(I.uK, {})
              : X && H
                ? (0, o.jsx)(j.f5, { value: n, children: (0, o.jsx)(nE, { userId: c }) })
                : z
                  ? null
                  : (0, o.jsx)("div", { className: m()(lN.kL, lN.Lq), children: (0, o.jsx)(p.y, {}) });
    return null != q
        ? !Y && !i && X && H
            ? q
            : (0, o.jsxs)(o.Fragment, { children: [X && (0, o.jsx)(N.A, {}), q] })
        : (0, o.jsx)(j.f5, { value: n, children: (0, o.jsx)(lf, { entrypoint: t }) });
};
