(i.d(t, { A: () => ld }), i(323874), i(14289), i(35956), i(205816));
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
    h = i(289873),
    p = i(73825),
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
    S = i(976860),
    P = i(351906),
    D = i(287809),
    M = i(295405),
    O = i(166403),
    U = i(129230),
    k = i(474090),
    L = i(694080),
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
    Z = i(331322),
    q = i(834730),
    J = i(403581),
    Q = i(43990),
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
function eh() {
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
var ep = i(821609),
    ef = i(805251),
    eN = i(652215);
function eA(e) {
    let { text: t } = e;
    return (0, o.jsx)(ep.N, {
        theme: eN.NJ8.DARK,
        disableAdaptiveTheme: !0,
        children: (e) =>
            (0, o.jsx)(Z.B, {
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
        children: (0, o.jsx)(q.E, { variant: "body-sm/semibold", color: "text-overlay-light", children: t }),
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
    eS = i(850292);
let eP = function (e) {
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
        className: m()(eS.Xl, i, { [eS.a3]: "body-lg/semibold" === s }),
        children: [
            (0, o.jsx)(q.E, {
                variant: "body-sm/semibold",
                color: "text-strong",
                children: ey.intl.string(ey.t["/ARFVE"]),
            }),
            (0, o.jsx)("div", {
                className: eS.$R,
                children: d.map((e, t) =>
                    (function (e, t, i) {
                        let s,
                            [n, a] = 1 === (s = e.unitValue.toString()).length ? ["0", s[0]] : [s[0], s[1]];
                        return (0, o.jsxs)(o.Fragment, {
                            children: [
                                (0, o.jsxs)(
                                    "div",
                                    {
                                        className: eS.bh,
                                        children: [
                                            (0, o.jsxs)("div", {
                                                className: eS.kB,
                                                children: [
                                                    (0, o.jsx)("div", {
                                                        className: eS.B2,
                                                        children: (0, o.jsx)(q.E, {
                                                            variant: i,
                                                            color: "text-strong",
                                                            children: n,
                                                        }),
                                                    }),
                                                    (0, o.jsx)("div", {
                                                        className: eS.B2,
                                                        children: (0, o.jsx)(q.E, {
                                                            variant: i,
                                                            color: "text-strong",
                                                            children: a,
                                                        }),
                                                    }),
                                                ],
                                            }),
                                            (0, o.jsx)(q.E, {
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
                                    (0, o.jsx)(q.E, {
                                        className: eS.cV,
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
    eU = i(609425),
    ek = i(922301),
    eL = i(16371),
    eG = i(73392),
    ew = i(854627),
    eB = i(427262),
    eH = i(938767);
function eF() {
    let e = (0, g.bG)([D.default], () => D.default.getCurrentUser()),
        t = (0, eU.A)(),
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
                    effectDisplayType: ek.G.ANIMATED,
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
    eZ = i(478016),
    eq = i(318254),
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
        (0, o.jsxs)(Z.B, {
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
                        (0, o.jsx)(eq.OrbsIcon, { size: "xs", color: eJ.A.colors.INTERACTIVE_TEXT_ACTIVE }),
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
                (0, o.jsx)(q.E, {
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
    return (0, o.jsxs)(Z.B, {
        direction: "horizontal",
        align: "center",
        gap: 4,
        fullWidth: !1,
        className: i,
        "aria-label": ey.intl.formatToPlainString(ey.t["P//01n"], { discountPercent: 30, duration: t }),
        children: [
            (0, o.jsx)(eZ.CheckmarkSmallIcon, { size: "md", color: eJ.A.colors.ICON_FEEDBACK_POSITIVE }),
            (0, o.jsx)(q.E, {
                variant: "body-sm/medium",
                color: "text-strong",
                children: ey.intl.format(ey.t["P//01n"], { discountPercent: 30, duration: t }),
            }),
        ],
    });
}
var e6 = i(303682),
    e8 = i(758836),
    e7 = i(558992);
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
        className: m()(e7.kL, t),
        children: [
            (0, o.jsx)("div", {
                className: e7.G3,
                children: (0, o.jsx)(eX.fx, {
                    nReferralsSent: s,
                    imageSize: 55,
                    backgroundClassName: e7.HP,
                    ringClassName: e7.pZ,
                    referralRewardType: u,
                    useAltReferralCardArt: d && x,
                }),
            }),
            (0, o.jsxs)("div", {
                className: m()(e7.IH, d && e7.zD),
                children: [
                    d &&
                        (0, o.jsx)("div", {
                            className: e7.aZ,
                            children: (0, o.jsx)(ef.E, { type: "beta", variant: "expressive" }),
                        }),
                    (0, o.jsxs)("div", {
                        className: e7.n4,
                        children: [
                            (0, o.jsx)(q.E, { variant: "body-md/semibold", color: "text-strong", children: l }),
                            (0, o.jsx)(q.E, {
                                variant: d ? "body-sm/medium" : "body-md/medium",
                                color: "text-subtle",
                                children: r,
                            }),
                        ],
                    }),
                    d
                        ? (0, o.jsxs)("div", {
                              className: e7.Wp,
                              children: [
                                  (0, o.jsx)(eX.ZP, { referralSentUsers: i }),
                                  (0, o.jsx)(e1, { nRewardsGranted: c.numRewardGranted, referralRewardType: u }),
                              ],
                          })
                        : (0, o.jsx)(eX.ZP, { referralSentUsers: i, className: e7.t7 }),
                ],
            }),
            (0, o.jsx)(Q.$, {
                variant: "primary",
                disabled: !g && (!1 === n || !0 === a),
                text: g ? ey.intl.string(ey.t.iw5Ccc) : ey.intl.string(ey.t.Lm2nFc),
                onClick: () =>
                    g
                        ? (0, eK.Cz)({
                              tab: e8.G2.ORBS,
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
        h = (0, tt.z)(
            null != i
                ? {
                      from: { scale: x > 0 ? i.startScale : i.endScale },
                      to: { scale: x > 0 ? i.endScale : i.startScale },
                      config: { duration: i.duration * r },
                      onRest: () => g((e) => -1 * e),
                  }
                : { scale: 1 },
        ),
        [p, f] = (0, d.useState)(1),
        N = (0, tt.z)(
            null != t
                ? {
                      from: { blur: p > 0 ? t.startBlurRadius : t.endBlurRadius },
                      to: { blur: p > 0 ? t.endBlurRadius : t.startBlurRadius },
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
                  scale: h.scale,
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
        animationSpeedScale: h = 1,
        blurScale: p = 1,
        animateStar: f = !0,
    } = e;
    return (0, o.jsxs)(o.Fragment, {
        children: [
            null != s &&
                (0, o.jsx)("div", {
                    className: m()(tl.nJ, s),
                    children: (0, o.jsx)(ta, {
                        blurAnimationData: { startBlurRadius: 10 * p, endBlurRadius: 0, duration: 3e3 },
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
                        animationSpeedScale: h,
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
                        animationSpeedScale: h,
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
                        animationSpeedScale: h,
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
                        blurAnimationData: { startBlurRadius: 5 * p, endBlurRadius: 0, duration: 4e3 },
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
                        animationSpeedScale: h,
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
                        blurAnimationData: { startBlurRadius: 0, endBlurRadius: 2 * p, duration: 3e3 },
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
                        animationSpeedScale: h,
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
    to = i(785296);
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
                animationSpeedScale: h = 1,
            } = e,
            p = (0, e9.bG)([ee.Ay], () => ee.Ay.useReducedMotion),
            f = (0, e4.TM)();
        return (0, o.jsxs)(o.Fragment, {
            children: [
                (0, o.jsx)(tu, {
                    supportHEVCAlpha: f,
                    isMotionReduced: p,
                    containerVisibilityPercentage: t,
                    containerClassName: i,
                    assetClassName: s,
                    animationSpeedScale: h,
                }),
                (0, o.jsx)(tr, {
                    isMotionReduced: p,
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
                    animationSpeedScale: h,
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
var th = (((a = {}).MORNING = "morning"), (a.AFTERNOON = "afternoon"), (a.EVENING = "evening"), a),
    tp = i(454273);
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
        { visibilityPercentageRef: u, visibilityPercentage: x } = eh(!(0, g.bG)([ee.Ay], () => ee.Ay.useReducedMotion)),
        h =
            ((t = { [th.MORNING]: ey.t["Wvc/I+"], [th.AFTERNOON]: ey.t["d+0STx"], [th.EVENING]: ey.t.CqsxKI }),
            ey.intl.string(
                t[
                    (i = new Date().getHours()) >= 5 && i < 12
                        ? th.MORNING
                        : i >= 12 && i < 17
                          ? th.AFTERNOON
                          : th.EVENING
                ],
            )),
        p = c ?? (r ? (0, o.jsx)(e5, {}) : null);
    return (0, o.jsx)("div", {
        className: m()(tp.kL, tp.Eg, s),
        ref: l,
        children: (0, o.jsxs)("div", {
            className: m()(tp.W2, tp.HQ),
            ref: u,
            children: [
                (0, o.jsxs)(Z.B, {
                    align: "start",
                    gap: 32,
                    className: tp.ZU,
                    children: [
                        a && n,
                        (0, o.jsxs)(Z.B, {
                            align: "start",
                            gap: "lg",
                            children: [
                                (0, o.jsxs)(Z.B, {
                                    align: "start",
                                    gap: 12,
                                    children: [
                                        (0, o.jsx)(ez, { color: "text-default", variant: "nitro-md", children: h }),
                                        (0, o.jsx)(eF, {}),
                                    ],
                                }),
                                d,
                            ],
                        }),
                        p,
                    ],
                }),
                (0, o.jsx)("div", {
                    className: tp.y3,
                    children: (0, o.jsx)(tg, { containerVisibilityPercentage: x, compact: null == p }),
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
        { visibilityPercentageRef: r, visibilityPercentage: c } = eh(!(0, g.bG)([ee.Ay], () => ee.Ay.useReducedMotion));
    return (0, o.jsx)("div", {
        className: m()(tp.kL, i),
        ref: s,
        children: (0, o.jsxs)("div", {
            className: tp.Gs,
            ref: r,
            children: [
                (0, o.jsxs)(Z.B, {
                    align: "start",
                    gap: 24,
                    className: tp.E2,
                    children: [
                        (0, o.jsxs)(Z.B, {
                            align: "start",
                            gap: 12,
                            children: [
                                n ? (0, o.jsx)(eA, { text: a }) : (0, o.jsx)(eb, { text: a }),
                                (0, o.jsx)(ez, { children: ey.intl.format(ey.t.FwjP6W, { days: l }) }),
                                (0, o.jsx)("div", {
                                    className: tp.X8,
                                    children: (0, o.jsx)(q.E, {
                                        variant: "body-md/medium",
                                        color: "text-default",
                                        children: ey.intl.string(ey.t.Jf8KrT),
                                    }),
                                }),
                            ],
                        }),
                        (0, o.jsxs)(Z.B, {
                            direction: "horizontal",
                            align: "center",
                            gap: 12,
                            className: tp.oF,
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
                (0, o.jsx)("div", { className: tp.Hk, children: (0, o.jsx)(tb, { containerVisibilityPercentage: c }) }),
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
        { visibilityPercentageRef: h, visibilityPercentage: p } = eh(!(0, g.bG)([ee.Ay], () => ee.Ay.useReducedMotion)),
        f = x ?? (u ? (0, o.jsx)(e5, {}) : null);
    return (0, o.jsx)("div", {
        className: m()(tp.kL, tp.Eg, t),
        ref: s,
        children: (0, o.jsxs)("div", {
            className: m()(tp.W2, tp.HQ),
            ref: h,
            children: [
                (0, o.jsxs)(Z.B, {
                    align: "start",
                    gap: 32,
                    className: m()(tp.ZU, tp.GW),
                    children: [
                        d && c,
                        null != n.expiresAt &&
                            (0, o.jsx)(eP, {
                                expiresAt: n.expiresAt.toISOString(),
                                digitTextVariant: "body-lg/semibold",
                            }),
                        (0, o.jsxs)(Z.B, {
                            align: "start",
                            gap: 16,
                            children: [
                                (0, o.jsx)(ez, {
                                    children: ey.intl.format(ey.t["3yZP0G"], { percent: n.discount.amount }),
                                }),
                                null != a &&
                                    (0, o.jsx)(q.E, {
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
                        (0, o.jsxs)(Z.B, {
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
                                                    i.e(665509),
                                                    i.e(70379),
                                                    i.e(417333),
                                                    i.e(127962),
                                                    i.e(517888),
                                                    i.e(11301),
                                                    i.e(959880),
                                                    i.e(951635),
                                                    i.e(22921),
                                                    i.e(813451),
                                                    i.e(667483),
                                                    i.e(364827),
                                                    i.e(486137),
                                                    i.e(80421),
                                                    i.e(206027),
                                                    i.e(393471),
                                                    i.e(637492),
                                                    i.e(633983),
                                                    i.e(678157),
                                                    i.e(990067),
                                                    i.e(544571),
                                                    i.e(40291),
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
                    className: m()(tp.y3, tp.Xx),
                    children: (0, o.jsx)(tA, { containerVisibilityPercentage: p }),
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
        h = null;
    if (null != x) {
        let { surface: e, id: t, promotionId: i, componentType: s } = x;
        h = (0, o.jsx)(eE.x, {
            componentId: t,
            componentType: s,
            promotionId: i,
            promotionBannerMarketingComponentFields: e,
        });
    }
    let p = (0, em.V)(),
        f = (0, eu.O)(),
        N = (0, z.U9)(f, tE.pe.TIER_2) ? tE.pe.TIER_2 : void 0,
        b = null != r && r.status !== eN.Dmq.ACCOUNT_HOLD && r.hasAnyPremiumNitro,
        E = (0, ei.A)(),
        T = E.isFractionalPremiumActive && !b && null == h && !l;
    if (i) return (0, o.jsx)(tT, { fpEndsAt: E.currentEntitlementEndsAt, className: t, buttonVisibilityRef: u });
    if (!g) {
        let e = T
            ? (0, o.jsxs)("div", {
                  className: tp.UJ,
                  children: [
                      (0, o.jsx)(eC.A, { size: "md", subscriptionTier: p?.subscriptionTrial?.skuId ?? N }),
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
            marketingBanner: h,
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
              marketingBanner: h,
          })
        : (0, o.jsx)(tf, {
              className: t,
              headingTop: n,
              showPill: a,
              buttonVisibilityRef: u,
              shouldShowReferralProgressBar: s,
              marketingBanner: h,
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
            h = (0, eT.m)(),
            { fractionalState: p, endsAt: f } = (0, ei.A)(),
            N = (0, et.Ay)(f, et.yE.CREDITS_ENDS_IN),
            b = p !== tE.xc.NONE && !l,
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
                    tooltipClassName: tp.YL,
                    position: "right",
                    children: (e) =>
                        (0, o.jsx)("div", {
                            ...e,
                            className: tp.V_,
                            children: (0, o.jsx)("div", {
                                className: tp.eL,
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
                children: (0, o.jsx)(tC, { className: t, isInReverseTrial: l, shouldShowReferralProgressBar: h }),
            }),
        });
    };
var ty = i(28863),
    tS = i(92551),
    tP = i(637706),
    tD = i(788883),
    tM = i(308588),
    tO = i(212245),
    tU = i(706778),
    tk = i(498470),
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
        h = (function (e) {
            if (null == e || e.buttonAction === tM.dz.UNSPECIFIED) return;
            let t = e.copy.trim();
            return "" !== t ? t : void 0;
        })(i),
        p = d.useMemo(
            () =>
                null != i
                    ? (0, tk.h3)({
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
            (0, o.jsx)(tU.S, {
                id: `nitro-perk-card-${t.id}`,
                title: t.surface.header.trim(),
                description: "" !== l ? l : void 0,
                caption: null != g && "" !== g ? (0, o.jsx)("img", { src: g, alt: "" }) : void 0,
                primaryAsset: x ?? void 0,
                backgroundAssetUrl: m ? u : void 0,
                ctaText: h,
                onCtaClick: null != h ? p : void 0,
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
function tZ(e, t) {
    let i = e.filter((e) => e > t);
    return i.length > 0 ? Math.min(...i) : null;
}
function tq() {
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
            (n = d.useCallback(() => tZ(s, Date.now()), [s])),
            (a = d.useCallback(
                (e) => {
                    let t;
                    return (
                        !(function i() {
                            let n = Date.now(),
                                a = tZ(s, n);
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
                s = (0, tS.n)(t.header, i),
                n = (0, tS.n)(t.subheader, i),
                a = s.ok ? s.content.trim() : "",
                l = n.ok ? n.content.trim() : "";
            return "" === a && "" === l ? null : { header: a, subheader: l };
        })(t);
    if (null == i) return null;
    let { header: s, subheader: n } = i,
        a = (0, tP.C)(t.surface.helpArticle, "");
    return (0, o.jsxs)(Z.B, {
        gap: 8,
        className: tG.R_,
        children: [
            (0, o.jsx)(tD.A, { componentType: t.componentType, componentId: t.id, promotionId: t.promotionId }),
            "" !== s && (0, o.jsx)(eW.D, { variant: "nitro-sm", className: tB.U6, children: s }),
            ("" !== n || null != a) &&
                (0, o.jsxs)(q.E, {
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
    let { sectionHeader: e, perkCards: t } = tq();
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
    t8 = i(603202),
    t7 = i(673992);
let t5 = function () {
    return (0, o.jsx)(t1.A, {
        section: eN.JJy.NAVIGATION,
        children: (0, o.jsx)(t2.A, {
            className: m()(t8.TQ, t7.C$),
            transparent: !0,
            role: "navigation",
            children: (0, o.jsxs)("div", {
                className: t8.Wc,
                children: [
                    (0, o.jsxs)("div", {
                        className: t7.wk,
                        children: [
                            (0, o.jsx)(J.NitroWheelIcon, { colorClass: t7.tr }),
                            (0, o.jsx)("span", {
                                role: "img",
                                "aria-label": ey.intl.string(ey.t.Ipxkog),
                                className: t7.Ss,
                                children: (0, o.jsx)(t3.A, { color: "currentColor" }),
                            }),
                        ],
                    }),
                    (0, o.jsxs)("div", {
                        className: t8.MQ,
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
                        (0, o.jsx)(q.E, {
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
    return (0, o.jsx)(ep.N, {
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
                                        (0, o.jsx)(q.E, {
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
    ih = i(112992);
let ip = () =>
    (0, o.jsxs)("div", {
        className: ig.X,
        children: [
            (0, o.jsx)("div", {
                className: ig.W,
                children: (0, o.jsx)(ie.CircleInformationIcon, { size: "xxs", color: eJ.A.colors.ICON_MUTED }),
            }),
            (0, o.jsx)(q.E, {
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
    return (0, o.jsx)(tU.S, {
        id: ia.XBOX_PREMIUM_PERK_CARD_ID,
        title: ey.intl.string(id.default.UVL9tD),
        description: ey.intl.string(id.default["I+IXr0"]),
        ...l,
        footerContent: r ? (0, o.jsx)(ip, {}) : void 0,
        className: t,
        containerClassName: i,
        glowing: s,
        backgroundAssetUrl:
            "https://cdn.discordapp.com/assets/content/d4df72c6296aa03acfcacf6e63591b9ad917c4a12fa14aa726e6ce65e749a436.png",
        caption: (0, o.jsx)("img", { src: ih.A, alt: "Xbox Game Pass" }),
        blurTint: "#054B16",
        analyticsOptions: { thirdPartyPartner: "xbox" },
    });
}
function iA(e) {
    let { analyticsLocations: t } = (0, j.Ay)(A.A.CROISSANT_PREMIUM_PERK_CARD);
    return (0, o.jsx)(j.f5, { value: t, children: (0, o.jsx)(iN, { ...e }) });
}
var ij = i(744082),
    ib = i(517846),
    iE = i(669700),
    iT = i(398523),
    iI = i(881373),
    iC = i(555393),
    iR = i(852218),
    iv = i(52530),
    i_ = i(116420),
    iy = i(824614),
    iS = i(612413);
i(675772);
var iP = i(464660),
    iD = i(107540),
    iM = i(30838),
    iO = i(952645),
    iU = i(653684),
    ik = i(45116),
    iL = i(679502);
let iG = "xgpp";
function iw(e) {
    let { card: t, backgroundAssetUrl: i, blurTint: s, glowing: n, autoClickCta: a } = e;
    return (0, o.jsx)("div", {
        className: tB.JE,
        children: (0, o.jsx)(tU.S, {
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
function iB(e) {
    let { glowingSectionId: t, glowingPerkId: i } = e,
        { sectionHeader: s, perkCards: n } = tq(),
        a = null == s ? n : [],
        l = (0, t9.b)("premium_subscriber_home_rewards");
    (0, ij.A)(tE.tv);
    let {
            logitechCard: r,
            steelseriesCard: c,
            youtubeCard: u,
            voicemodCard: x,
            codeBlurpleCard: h,
        } = (function () {
            let e,
                t,
                { analyticsLocations: i } = (0, j.Ay)(A.A.PREMIUM_MARKETING_PERK_CARD),
                s = ((e = (0, iv.eh)()), (t = (0, iv.fR)()), null != e ? e : t),
                n = (0, iI.YS)({ location: "useWhatsNewPerkCards" }).functionalityEnabled,
                a = iT.A.useConfig({ location: "PremiumWhatsNewSection" }).enabled,
                l = (0, iS.m)({ location: "useThirdPartyPartnerPerkCards" }),
                { enabled: r } = i_.A.useConfig({ location: "useThirdPartyPartnerPerkCards" }),
                c = (0, g.bG)([tK.A], () => tK.A.getPromotionsByPartner(iR.uV).recurring.length > 0),
                u = null === (0, iC.N)(),
                { currentDate: m, nDaysInMonth: x } = (0, d.useMemo)(() => {
                    let e = new Date();
                    return { currentDate: e, nDaysInMonth: new Date(e.getFullYear(), e.getMonth() + 1, 0).getDate() };
                }, []);
            return (0, d.useMemo)(() => {
                let e = n
                        ? {
                              id: ia.LOGITECH_3PP_CARD_ID,
                              title: ey.intl.string(iD.default.OlObRa),
                              description: ey.intl.format(iD.default.ZGOJ8R, {
                                  discountPercent: 30,
                                  termsUrl: el.A.getArticleURL(eN.MVz.LOGITECH_PROMOTION),
                              }),
                              subscriptionRequired: !0,
                              isThirdPartyPerk: !0,
                              progress: m.getDate() / x,
                              ctaText: ey.intl.string(ey.t.w7s5Qr),
                              onCtaClick: () =>
                                  (0, iy.P)({
                                      partnerIds: [iR.XY],
                                      title: ey.intl.string(iD.default["2I7nK+"]),
                                      subtitle: ey.intl.format(iD.default.W8jOD0, {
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
                              analyticsOptions: { thirdPartyPartner: iR.XY },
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
                              progress: m.getDate() / x,
                              ctaText: ey.intl.string(ey.t.w7s5Qr),
                              onCtaClick: () =>
                                  (0, iy.P)({
                                      partnerIds: [iR.KS],
                                      title: ey.intl.string(ey.t["7ioAjs"]),
                                      subtitle: ey.intl.format(ey.t.LOYRxB, {
                                          helpCenterLink: el.A.getArticleURL(eN.MVz.RECURRING_PROMOTION),
                                      }),
                                      analyticsLocations: i,
                                  }),
                              blurTint: "#2E213D",
                              analyticsOptions: { thirdPartyPartner: iR.KS },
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
                              title: ey.intl.string(iU.default["BdIVB+"]),
                              description: ey.intl.format(iU.default["cCl3+a"], {
                                  discountPercentage: 20,
                                  months: 6,
                                  helpCenterUrl: el.A.getArticleURL(eN.MVz.YOUTUBE_PROMOTION),
                              }),
                              isThirdPartyPerk: !0,
                              subscriptionRequired: !0,
                              backgroundAssetUrl:
                                  "https://cdn.discordapp.com/assets/content/e07fd53d33f374f567964ff5b7843f09bc6943288891cfed6e573df04ba9741c.webp",
                              blurTint: "#18181C",
                              caption: (0, o.jsx)("img", { src: iL.A, alt: "YouTube Premium" }),
                              ctaText: ey.intl.string(iP.default.fcopjf),
                              onCtaClick: () =>
                                  (0, iy.P)({
                                      partnerIds: [iR.NC],
                                      analyticsLocations: i,
                                      title: ey.intl.string(iU.default.TDZUui),
                                      subtitle: ey.intl.format(iU.default.dueYf1, {
                                          helpCenterUrl: el.A.getArticleURL(eN.MVz.YOUTUBE_PROMOTION),
                                      }),
                                      onClose: () => {
                                          iE.Ay.fireSurveyAction(ib.w.YOUTUBE_3PP_MODAL_DISMISSED);
                                      },
                                  }),
                              analyticsOptions: { thirdPartyPartner: iR.NC },
                              ctaDisabled: u,
                              ctaLoading: u,
                          }
                        : null,
                    voicemodCard:
                        r && c
                            ? {
                                  id: ia.VOICEMOD_3PP_CARD_ID,
                                  title: ey.intl.string(iO.default.pkGxhZ),
                                  description: ey.intl.string(iO.default.Gspm9q),
                                  pillText: ey.intl.string(ey.t.y2b7CA),
                                  subscriptionRequired: !0,
                                  isThirdPartyPerk: !0,
                                  caption: (0, o.jsx)("img", { src: ik.A, alt: "Voicemod" }),
                                  backgroundAssetUrl:
                                      "https://cdn.discordapp.com/assets/content/23ff9f25ac6efd389d67344c19a24180cdaee8313c2ac6a04c308333fb5a280c.png",
                                  blurTint: "#1C163A",
                                  progress: m.getDate() / x,
                                  ctaText: ey.intl.string(iM.default.vlafDc),
                                  onCtaClick: () =>
                                      (0, iy.P)({
                                          partnerIds: [iR.uV],
                                          title: ey.intl.string(iO.default.AX5oOl),
                                          subtitle: ey.intl.format(iM.default.fqtaGq, {
                                              termsUrl: el.A.getArticleURL(eN.MVz.VOICEMOD_PROMOTION),
                                          }),
                                          analyticsLocations: i,
                                      }),
                                  analyticsOptions: { thirdPartyPartner: iR.uV },
                                  ctaDisabled: u,
                                  ctaLoading: u,
                              }
                            : null,
                    codeBlurpleCard: s,
                };
            }, [s, i, m, n, x, a, l, r, c, u]);
        })(),
        p =
            null != u
                ? {
                      card: u,
                      backgroundAssetUrl:
                          "https://cdn.discordapp.com/assets/content/6936886d1c55035bd3f56b7594d80dd08e7d3e859be8630f3ef667b338a1dd78.webp",
                      blurTint: "#3E000C",
                  }
                : null,
        f = null != p ? p.card.id : null,
        N = l && null == p,
        b = a.length > 0 || l || null != r || null != c || null != h || (null != u && u.id !== f) || null != x,
        E = null;
    return (null != p
        ? (E = (0, o.jsx)(iw, {
              card: p.card,
              backgroundAssetUrl: p.backgroundAssetUrl,
              blurTint: p.blurTint,
              glowing: t === iG || i === p.card.id,
              autoClickCta: i === p.card.id,
          }))
        : N && (E = (0, o.jsx)("div", { className: tB.JE, children: (0, o.jsx)(ix, { glowing: t === iG }) })),
    null != E || b)
        ? (0, o.jsx)(tH, {
              id: iG,
              sectionClassName: m()(tQ.uW, tQ.Uv, tQ.qr),
              heading: (0, o.jsx)(eW.D, {
                  variant: "nitro-sm",
                  className: m()(tG.R_, tB.U6),
                  children: ey.intl.string(ey.t.NG1e6l),
              }),
              beforeGrid: E,
              grid: b
                  ? (0, o.jsxs)(o.Fragment, {
                        children: [
                            a.map((e) => (0, o.jsx)(tw, { component: e }, e.id)),
                            null != x && (0, o.jsx)(tU.S, { ...x, containerClassName: tG.Nr, glowing: i === x.id }),
                            null != h && (0, o.jsx)(tU.S, { ...h, containerClassName: tG.Nr, glowing: i === h.id }),
                            null != u &&
                                u.id !== f &&
                                (0, o.jsx)(tU.S, {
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
                            null != r && (0, o.jsx)(tU.S, { ...r, containerClassName: tG.Nr, glowing: i === r.id }),
                            null != c && (0, o.jsx)(tU.S, { ...c, containerClassName: tG.Nr, glowing: i === c.id }),
                        ],
                    })
                  : null,
          })
        : null;
}
var iH = i(313133),
    iF = i(67423);
let iV = function (e) {
    let { isVisible: t, premiumSubscription: s, churnDiscountOffer: n, discountedPrice: a } = e,
        { analyticsLocations: l } = (0, j.Ay)(A.A.CHURN_DISCOUNT_PERSISTENT_CTA),
        r = (0, tt.z)({
            transform: t ? "translateY(-100%)" : "translateY(0%)",
            opacity: +!!t,
            config: { tension: 120, friction: 12 },
        });
    return (0, o.jsx)(te.animated.div, {
        className: m()(iH.iE, { [iH.q4]: !t }),
        style: r,
        children: (0, o.jsxs)("div", {
            className: iH.iJ,
            children: [
                (0, o.jsx)("img", { alt: "", src: iF, className: iH.oU }),
                (0, o.jsxs)("div", {
                    className: iH.iQ,
                    children: [
                        (0, o.jsx)(eW.D, {
                            variant: "heading-sm/semibold",
                            color: "text-strong",
                            children: ey.intl.format(ey.t["3yZP0G"], { percent: n.discount.amount }),
                        }),
                        (0, o.jsx)(q.E, {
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
                                i.e(665509),
                                i.e(70379),
                                i.e(417333),
                                i.e(127962),
                                i.e(517888),
                                i.e(11301),
                                i.e(959880),
                                i.e(951635),
                                i.e(22921),
                                i.e(813451),
                                i.e(667483),
                                i.e(364827),
                                i.e(486137),
                                i.e(80421),
                                i.e(206027),
                                i.e(393471),
                                i.e(637492),
                                i.e(633983),
                                i.e(678157),
                                i.e(990067),
                                i.e(544571),
                                i.e(40291),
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
var iW = i(761508),
    iz = i(151869),
    iK = i(62617),
    iY = i(387103);
function iX(e) {
    let { alt: t, ariaLabel: i, ariaHidden: s, role: n, width: a, height: l, className: r, style: c } = e,
        u = d.useMemo(
            () => (0, iK.H)({ width: a, height: l, intrinsicWidth: 288, intrinsicHeight: 192, style: c }),
            [a, l, c],
        );
    return (0, o.jsx)("img", {
        style: u,
        src: iY.A,
        className: (0, iK.Z)(r),
        alt: t,
        "aria-label": i,
        "aria-hidden": s,
        role: n ?? "img",
    });
}
let iZ =
    "https://cdn.discordapp.com/assets/content/a89ff8a07704142beff857453a6c8aa15400cf711f8fe3cbbfa7ff4f0b2a334f.svg";
function iq(e) {
    let { alt: t, ariaLabel: i, ariaHidden: s, role: n, width: a, height: l, className: r, style: c } = e,
        u = d.useMemo(
            () => (0, iK.H)({ width: a, height: l, intrinsicWidth: 288, intrinsicHeight: 162, style: c }),
            [a, l, c],
        );
    return (0, o.jsx)("img", {
        style: u,
        src: iZ,
        className: (0, iK.Z)(r),
        alt: t,
        "aria-label": i,
        "aria-hidden": s,
        role: n ?? "img",
    });
}
var iJ = i(93712);
function iQ(e) {
    let { alt: t, ariaLabel: i, ariaHidden: s, role: n, width: a, height: l, className: r, style: c } = e,
        u = d.useMemo(
            () => (0, iK.H)({ width: a, height: l, intrinsicWidth: 288, intrinsicHeight: 192, style: c }),
            [a, l, c],
        );
    return (0, o.jsx)("img", {
        style: u,
        src: iJ.A,
        className: (0, iK.Z)(r),
        alt: t,
        "aria-label": i,
        "aria-hidden": s,
        role: n ?? "img",
    });
}
var i$ = i(345394);
function i0(e) {
    let { alt: t, ariaLabel: i, ariaHidden: s, role: n, width: a, height: l, className: r, style: c } = e,
        u = d.useMemo(
            () => (0, iK.H)({ width: a, height: l, intrinsicWidth: 288, intrinsicHeight: 192, style: c }),
            [a, l, c],
        );
    return (0, o.jsx)("img", {
        style: u,
        src: i$.A,
        className: (0, iK.Z)(r),
        alt: t,
        "aria-label": i,
        "aria-hidden": s,
        role: n ?? "img",
    });
}
var i1 = i(78211);
function i2(e) {
    let { alt: t, ariaLabel: i, ariaHidden: s, role: n, width: a, height: l, className: r, style: c } = e,
        u = d.useMemo(
            () => (0, iK.H)({ width: a, height: l, intrinsicWidth: 288, intrinsicHeight: 162, style: c }),
            [a, l, c],
        );
    return (0, o.jsx)("img", {
        style: u,
        src: "https://cdn.discordapp.com/assets/content/2d617cf5c40353ca4ec6ac76e1a48f6781439c18db06b8cfab0f194358abe555.svg",
        className: (0, iK.Z)(r),
        alt: t,
        "aria-label": i,
        "aria-hidden": s,
        role: n ?? "img",
    });
}
var i3 = i(95278);
function i6(e) {
    let { alt: t, ariaLabel: i, ariaHidden: s, role: n, width: a, height: l, className: r, style: c } = e,
        u = d.useMemo(
            () => (0, iK.H)({ width: a, height: l, intrinsicWidth: 288, intrinsicHeight: 162, style: c }),
            [a, l, c],
        );
    return (0, o.jsx)("img", {
        style: u,
        src: "https://cdn.discordapp.com/assets/content/8a9a80f2b924da025612a160c7dc74c5e0fe675a90e3424737e6c5927739a6d0.svg",
        className: (0, iK.Z)(r),
        alt: t,
        "aria-label": i,
        "aria-hidden": s,
        role: n ?? "img",
    });
}
function i8(e) {
    let { alt: t, ariaLabel: i, ariaHidden: s, role: n, width: a, height: l, className: r, style: c } = e,
        u = d.useMemo(
            () => (0, iK.H)({ width: a, height: l, intrinsicWidth: 288, intrinsicHeight: 162, style: c }),
            [a, l, c],
        );
    return (0, o.jsx)("img", {
        style: u,
        src: "https://cdn.discordapp.com/assets/content/3ba8fce33a4733cdbadc10ac378d1b5523b0c0961e7edc74372c159e3009727f.svg",
        className: (0, iK.Z)(r),
        alt: t,
        "aria-label": i,
        "aria-hidden": s,
        role: n ?? "img",
    });
}
var i7 = i(996682);
function i5(e) {
    let { color: t = eJ.A.colors.ICON_STRONG, "aria-label": i, "aria-hidden": s, role: n, width: a, height: l } = e,
        r = d.useMemo(() => (0, iK.H)({ width: a, height: l, intrinsicWidth: 100, intrinsicHeight: 80 }), [a, l]);
    return (0, o.jsxs)("svg", {
        ...(0, i7.A)({ "aria-label": i, "aria-hidden": s, role: n }),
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
function i9(e) {
    let { alt: t, ariaLabel: i, ariaHidden: s, role: n, width: a, height: l, className: r, style: c } = e,
        u = d.useMemo(
            () => (0, iK.H)({ width: a, height: l, intrinsicWidth: 288, intrinsicHeight: 162, style: c }),
            [a, l, c],
        );
    return (0, o.jsx)("img", {
        style: u,
        src: "https://cdn.discordapp.com/assets/content/1314d17fb23c01337cac4bfdaaff48c5e6ac1f515b0647f0964922b988f095c1.svg",
        className: (0, iK.Z)(r),
        alt: t,
        "aria-label": i,
        "aria-hidden": s,
        role: n ?? "img",
    });
}
var i4 = i(78701);
function se(e) {
    let { alt: t, ariaLabel: i, ariaHidden: s, role: n, width: a, height: l, className: r, style: c } = e,
        u = d.useMemo(
            () => (0, iK.H)({ width: a, height: l, intrinsicWidth: 288, intrinsicHeight: 192, style: c }),
            [a, l, c],
        );
    return (0, o.jsx)("img", {
        style: u,
        src: i4.A,
        className: (0, iK.Z)(r),
        alt: t,
        "aria-label": i,
        "aria-hidden": s,
        role: n ?? "img",
    });
}
var st = i(462887),
    si = i(736653),
    ss = i(462463),
    sn = i(219882),
    sa = i(105909),
    sl = i(208223),
    sr = i(731738),
    sc = i(913379),
    so = i(403362),
    sd = i(286348),
    su = i(923079),
    sm = i(735980),
    sx = (((l = {}).WHATS_NEW = "whats_new"), (l.FAVORITES = "favorites"), l),
    sg = i(696292),
    sh = i(914313),
    sp = i(321538),
    sf = i(892227),
    sN = i(81466),
    sA = i(777462),
    sj = i(749012);
let sb = function () {
    let { passesGeneralUIInvariant: e, programReward: t } = (0, H.F)();
    if (!e || null == t) return null;
    let i =
        null != t.next_reward_date && "" !== t.next_reward_date
            ? Math.max(1, (0, sf.default)(new Date(t.next_reward_date), new Date()))
            : null;
    return (0, o.jsxs)("div", {
        className: sj.kL,
        children: [
            null != i &&
                (0, o.jsxs)("div", {
                    className: sj.nM,
                    children: [
                        (0, o.jsxs)("div", {
                            className: sj.Pf,
                            children: [
                                (0, o.jsx)(sN.CalendarIcon, { size: "sm", color: eJ.A.colors.TEXT_DEFAULT }),
                                (0, o.jsx)(q.E, {
                                    variant: "body-sm/medium",
                                    color: "text-default",
                                    children: ey.intl.string(sA.default.H2M13c),
                                }),
                            ],
                        }),
                        (0, o.jsx)(q.E, {
                            variant: "body-sm/medium",
                            color: "text-default",
                            children: ey.intl.format(sA.default.xedPIb, { days: i }),
                        }),
                    ],
                }),
            null != i && t.total_rewarded_from_program > 0 && (0, o.jsx)("div", { className: sj.yF }),
            t.total_rewarded_from_program > 0 &&
                (0, o.jsxs)("div", {
                    className: sj.nM,
                    children: [
                        (0, o.jsxs)("div", {
                            className: sj.Pf,
                            children: [
                                (0, o.jsx)(eq.OrbsIcon, { size: "sm", color: eJ.A.colors.TEXT_DEFAULT }),
                                (0, o.jsx)(q.E, {
                                    variant: "body-sm/medium",
                                    color: "text-default",
                                    children: ey.intl.string(sA.default.F7Bhsg),
                                }),
                            ],
                        }),
                        (0, o.jsx)(q.E, {
                            variant: "body-sm/medium",
                            color: "text-default",
                            children: ey.intl.format(sA.default.UDwsvL, { orbsCount: t.total_rewarded_from_program }),
                        }),
                    ],
                }),
        ],
    });
};
var sE = i(577090),
    sT = i(799544);
function sI(e) {
    var t;
    let i,
        s,
        n,
        a,
        l,
        r,
        { shouldShowBonusOrbsUX: c, multiplier: u } = (0, sh.lk)(sE.rE.NITRO_HOME_MARKETING),
        { isEligible: x, programReward: h } = (0, H.F)();
    return {
        nitroOrbsRewardsCard:
            ((t = (0, d.useMemo)(
                () =>
                    !x || null == h || null == h.reward_amount || h.reward_amount <= 0
                        ? null
                        : {
                              id: ia.NITRO_ORBS_REWARDS_CARD_ID,
                              title: ey.intl.string(sA.default.hx5AFp),
                              description: ey.intl.format(sA.default.wq3CF2, { orbsCount: h.reward_amount }),
                              primaryAsset: "/assets/8f530451dce1ccc0.svg",
                              primaryAssetClassName: m()(sT.lH, sT.yK),
                              footerContent: (0, o.jsx)(sb, {}),
                              ctaText: ey.intl.string(sA.default.BxjHiu),
                              onCtaClick: () => (0, S.pX)(eN.BVt.COLLECTIBLES_SHOP_WITH_TAB(e8.G2.ORBS)),
                          },
                [x, h],
            )),
            (i = (0, su.A)({ location: "useNorbsNitroOrbsRewardsCard" })),
            (s = (0, g.bG)([D.default], () => D.default.getCurrentUser())),
            (n = s?.perks != null),
            (l = null != (a = s?.premiumType) ? String(a) : "none"),
            (r = null != t),
            (0, d.useEffect)(() => {
                r &&
                    null != e &&
                    sc.A.increment({
                        name: sr.K.NORBS_NITRO_ORBS_CARD_STATE,
                        tags: [`experience:${i}`, `surface:${e}`, `perks_loaded:${n}`, `premium_tier:${l}`],
                    });
            }, [r, e, i, n, l]),
            (0, d.useMemo)(() => {
                if (null == t) return null;
                switch (i) {
                    case su.m.DEFAULT:
                        return t;
                    case su.m.DEPRECATED_XBOX:
                    case su.m.REMOVED:
                    case su.m.REMOVED_XBOX:
                        return null;
                    case su.m.DEPRECATED:
                        return {
                            ...t,
                            title: ey.intl.string(sm.default.LG4Fft),
                            description: ey.intl.format(sm.default["69NJ0X"], { date: sd.Ds }),
                            pillText: ey.intl.formatToPlainString(ey.t["7D8r4F"], {
                                expiryDate: sd.Ds.toLocaleDateString(ey.intl.currentLocale, {
                                    month: "short",
                                    day: "numeric",
                                }),
                            }),
                            footerContent: void 0,
                        };
                    default:
                        return (0, so.xb)(i);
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
                          onCtaClick: () => (0, sp.mA)({ fromContent: sg.u.NITRO_HOME_PERK_CARD }),
                          primaryAssetClassName: sT.Nf,
                      }
                    : null,
            [c, u],
        ),
    };
}
var sC = i(793943),
    sR = i(169099),
    sv = i(506988),
    s_ = i(590202),
    sy = i(332560),
    sS = i(62234),
    sP = i(324061),
    sD = i(464066),
    sM = i(804564),
    sO = i(818349),
    sU = i(419490),
    sk = i(424739),
    sL = i(572164),
    sG = i(271597),
    sw = i(815460),
    sB = i(464132),
    sH = i(636107);
function sF() {
    "auto" === (0, sO.r)((0, sL.T)(), sU.Ay.getEnableAutoclipping())
        ? (0, sG.p)()
        : (0, sw.C)({ variant: "mode_picker", source: "nitro_home_perk_card" });
}
var sV = i(757036),
    sW = i(76378),
    sz = i(70283),
    sK = i(861304),
    sY = i(470739),
    sX = i(945810);
let sZ = (0, sX.mj)({
    name: "2026-10-nitro-home-badge-directory",
    kind: "user",
    defaultConfig: { enabled: !1 },
    variations: { 0: { enabled: !1 }, 1: { enabled: !0 } },
});
var sq = i(655752),
    sJ = i(764231),
    sQ = i(627380),
    s$ = i(30084),
    s0 = i(814014),
    s1 = i(714206);
let s2 =
        "https://cdn.discordapp.com/assets/content/cd580e29aa6ad4aa731dba64c23331d6bc556ad2e236ec1b5781206f6e71cb50.svg",
    s3 =
        "https://cdn.discordapp.com/assets/content/7bb191dd09571f8910a367c7cf35b500ea7b64dde29309c7c74831cc16b1dc1d.png",
    s6 =
        "https://cdn.discordapp.com/assets/content/c0c412ad58e2520901e2cb967308eb432d0b349b3b5f54b14f141e12b80f7d42.svg";
function s8() {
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
        h,
        p,
        f,
        N,
        b,
        E,
        T,
        { shouldCountOrbsCardState: I = !0 } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
        { analyticsLocations: C } = (0, j.Ay)(A.A.PREMIUM_MARKETING_PERK_CARD),
        R = (0, ss.A)({ analyticsLocations: C }),
        v = (0, ss.A)({ analyticsLocations: C, shouldOpenDisplayNameStyles: !0 }),
        _ = (0, d.useCallback)(() => {
            (0, en.openUserSettings)(es.X.APPEARANCE_IN_APP_ICON_CATEGORY);
        }, []),
        y =
            ((e = (0, g.bG)([D.default], () => D.default.getCurrentUser())),
            (t = e?.isFractionalPremiumWithNoStandardSub() ?? !1),
            (i = (function (e) {
                let { location: t } = e;
                return sZ.useConfig({ location: t }).enabled;
            })({ location: "useTenureBadgePerkCard" })),
            (s = (0, sa.$F)()),
            (n = (0, sa.Xb)()),
            (a = s?.status === sa.Wo.UPCOMING || t),
            (l = s?.status === sa.Wo.WITHHELD),
            (r = a || l),
            (c = (0, sl.N)(s?.id)),
            (u = (function () {
                let e = (0, sa.$F)(),
                    t = (0, sq.P)(),
                    i = (0, sa.Xb)();
                if (null == e || null == t || null == i || e.status === sa.Wo.WITHHELD) return null;
                let s = ev()(),
                    n = ev()(i),
                    a = t.tenureReqNumMonths,
                    l = n.clone(),
                    r = n.clone().add(a, "months").diff(l);
                return Math.max(0, Math.min(1, (s.diff(l) - 864e5) / r));
            })()),
            (x = (0, g.bG)([ee.Ay], () => ee.Ay.useReducedMotion) && !r),
            (h = (0, sQ.t)()),
            (p = (0, sq.P)()),
            (0, d.useMemo)(() => {
                let e,
                    a = null != p ? ey.intl.string(p.nameUnformattedNitro) : void 0;
                null == s
                    ? t && (e = (0, sJ.T)(tE.Ac.PREMIUM_TENURE_1_MONTH, 1) ?? void 0)
                    : (e =
                          s.status === sa.Wo.UPCOMING
                              ? ey.intl.formatToPlainString(ey.t.a1eKDi, { days: h?.days ?? 0 })
                              : s.status === sa.Wo.WITHHELD
                                ? ((0, sJ.T)(s.id, s.tenureReqNumMonths) ?? void 0)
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
                                  })(h, a) ??
                                  (0, sJ.T)(s.id, s.tenureReqNumMonths) ??
                                  void 0));
                let l = null;
                return (
                    null != c ? (l = r || x ? c.standard : c.ambientLarge) : t && (l = s1),
                    {
                        id: ia.TENURE_BADGE_CARD_ID,
                        title:
                            null != s ? ey.intl.string(s.nameUnformattedNitro) : t ? ey.intl.string(ey.t.tx9Fvw) : "",
                        pillText: ey.intl.string(ey.t["jyYgZ+"]),
                        primaryAsset: l,
                        primaryAssetClassName: m()(s0.pq, { [s0.rX]: r, [s0.kE]: x }),
                        caption: null != n ? ey.intl.formatToPlainString(ey.t.Hu4jfi, { date: new Date(n) }) : void 0,
                        description: e,
                        subscriptionRequired: !0,
                        progress: u ?? void 0,
                        ctaText: ey.intl.string(ey.t.jVcuVY),
                        onCtaClick: () => {
                            i
                                ? ((0, sK.default)({
                                      actionName: "badge_directory_opened",
                                      displayedUserId: D.default.getCurrentUser()?.id,
                                      isSociallyNavigated: !1,
                                      hasUnreadIndicator: !1,
                                      source: "nitro_home",
                                  }),
                                  (0, sY.openBadgeDirectoryModal)({ initialBadgeId: sz.$.PREMIUM_TENURE }))
                                : (0, s$.D)({ analyticsLocations: C });
                        },
                    }
                );
            }, [s, c, r, x, n, u, t, h, p, C, i])),
        { nitroOrbsRewardsCard: S, questOrbMultiplierCard: P } = sI(I ? sx.WHATS_NEW : null),
        M =
            ((f = (0, sV.L)(tE.PremiumTypes.TIER_2)),
            (N = (0, sn.rX)()),
            (0, d.useMemo)(
                () =>
                    f && N
                        ? {
                              id: ia.NITRO_FILE_UPLOAD_WHATS_NEW_CARD_ID,
                              title: ey.intl.string(sW.default["/cV3ka"]),
                              description: ey.intl.string(sW.default.H523FI),
                              primaryAsset: (0, o.jsx)(i1.I, { alt: "", ariaHidden: !0 }),
                          }
                        : null,
                [f, N],
            )),
        O =
            ((b = (0, sk.H)("autoclips_ea:nitro_home_tile")),
            (E = "auto" === (0, sB.U)().value),
            (0, d.useMemo)(
                () =>
                    b
                        ? {
                              id: ia.AUTOCLIPS_CARD_ID,
                              title: ey.intl.string(sH.default["5VA1HL"]),
                              description: ey.intl.string(sH.default.TvE3md),
                              primaryAsset: (0, o.jsx)(sM.f, { alt: "", ariaHidden: !0 }),
                              ctaText: ey.intl.string(E ? ey.t.RzWDqY : ey.t.uw9zI7),
                              ctaVariant: E ? "secondary" : void 0,
                              onCtaClick: sF,
                          }
                        : null,
                [b, E],
            )),
        U =
            ((T = (0, sP.A)("useHexagonCampaignWhatsNewPerkCard")),
            d.useMemo(
                () =>
                    T
                        ? {
                              id: ia.HEXAGON_CAMPAIGN_CARD_ID,
                              pillText: ey.intl.string(ey.t.y2b7CA),
                              title: ey.intl.string(sD.default["fShp/D"]),
                              description: ey.intl.string(sD.default.MDycja),
                              primaryAsset: (0, o.jsx)(sR.r, { alt: "", ariaHidden: !0, width: 256 }),
                              ctaText: ey.intl.string(ey.t.uw9zI7),
                              onCtaClick: () => {
                                  ((0, sy.iM)({
                                      content: sv.uF.NITRO_HOME_PERK_CARD,
                                      questContentCTA: s_.Cy.OPEN_AD_PERK_MODAL,
                                  }),
                                      (0, sS.v6)());
                              },
                          }
                        : null,
                [T],
            ));
    return (0, d.useMemo)(() => {
        let e = [
                S,
                P,
                {
                    id: ia.DISPLAY_NAME_STYLES_CARD_ID,
                    title: ey.intl.string(ey.t.OLtTrt),
                    description: ey.intl.string(ey.t["di/pXR"]),
                    onCtaClick: v,
                    ctaText: ey.intl.string(ey.t.jVcuVY),
                    primaryAsset: s2,
                },
                {
                    id: ia.CLIENT_THEMES_CARD_ID,
                    title: ey.intl.string(ey.t.acc6h6),
                    description: ey.intl.formatToPlainString(ey.t.WQazjs, { themeCount: 20 }),
                    primaryAsset: s6,
                    ctaText: ey.intl.string(ey.t.jVcuVY),
                    onCtaClick: () => {
                        (0, sC.nf)(sC.HP.CUSTOM_THEME);
                    },
                },
                {
                    id: ia.PERMADECOS_CARD_ID,
                    title: ey.intl.string(ey.t.L14NZN),
                    description: ey.intl.string(ey.t.eCZkAI),
                    primaryAsset: (0, o.jsx)(se, { alt: "", ariaHidden: !0 }),
                    ctaText: ey.intl.string(ey.t.jVcuVY),
                    onCtaClick: R,
                },
                {
                    id: ia.CUSTOM_APP_ICONS_CARD_ID,
                    title: ey.intl.string(ey.t["GU+wqh"]),
                    description: ey.intl.string(ey.t["1uPk1Z"]),
                    primaryAsset: s3,
                    ctaText: ey.intl.string(ey.t.y9TxXV),
                    onCtaClick: _,
                },
            ],
            t = (e = e.filter((e) => null != e))[0].featured,
            i = t ? 5 : 6;
        return (
            e.splice(+!!t, 0, y),
            null != M && e.splice(2, 0, M),
            null != O && e.splice(2, 0, O),
            null != U && e.splice(Math.min(2, e.length), 0, U),
            e.length > i && e.splice(i, e.length - i),
            e
        );
    }, [y, S, P, M, O, U, _, R, v]);
}
let s7 = "/assets/1eb1b74667b4c0f0.svg",
    s5 = "/assets/983b60e4fcaf973b.svg";
var s9 =
    (((r = {}).BEST_OF_NITRO = "bestof"),
    (r.APPEARANCE_STYLE = "appearance"),
    (r.UPGRADES = "upgrades"),
    (r.VIP_EXTRAS = "vip"),
    r);
let s4 = [
    { id: "bestof", label: () => ey.intl.string(ey.t.q1u7nQ) },
    { id: "appearance", label: () => ey.intl.string(ey.t.CUnZkZ) },
    { id: "upgrades", label: () => ey.intl.string(ey.t.KC5q8v) },
    { id: "vip", label: () => ey.intl.string(ey.t.DjEAcv) },
];
var ne = i(18290);
function nt(e) {
    return e.id;
}
function ni(e) {
    let { glowingPerkId: t = null } = e,
        i = (function () {
            let e = (0, si.DP)(),
                t = (0, sa.Lh)(),
                i = (0, sl.N)(t)?.standard ?? null,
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
                    (0, S.pX)(eN.BVt.COLLECTIBLES_SHOP);
                }, []),
                c = (0, d.useCallback)(() => {
                    (0, en.openUserSettings)(es.X.SOUNDBOARD_CATEGORY, { analyticsLocations: s });
                }, [s]),
                u = (0, ss.A)({ analyticsLocations: s }),
                m = (0, ss.A)({ analyticsLocations: s, shouldOpenDisplayNameStyles: !0 }),
                x = s8({ shouldCountOrbsCardState: !1 }),
                g = (0, d.useMemo)(() => x.map((e) => e?.id), [x]),
                { nitroOrbsRewardsCard: h, questOrbMultiplierCard: p } = sI(sx.FAVORITES),
                f = (0, d.useMemo)(
                    () => [
                        {
                            id: ia.SERVER_BOOSTS_CARD_ID,
                            title: ey.intl.formatToPlainString(ey.t.pWySes, { boostCount: 2, percentageOff: 30 }),
                            description: ey.intl.formatToPlainString(ey.t.cWFUoT, { boostCount: 2, percentageOff: 30 }),
                            subscriptionRequired: !0,
                            ctaText: ey.intl.string(ey.t.jVcuVY),
                            onCtaClick: a,
                            primaryAsset: (0, o.jsx)(iX, { alt: "", ariaHidden: !0 }),
                            categories: ["bestof", "upgrades"],
                        },
                        {
                            id: ia.PROFILES_CARD_ID,
                            title: ey.intl.string(ey.t.xDRab3),
                            description: ey.intl.string(ey.t.yn6fWA),
                            ctaText: ey.intl.string(ey.t.jVcuVY),
                            onCtaClick: u,
                            primaryAsset: (0, o.jsx)(iq, { alt: "", ariaHidden: !0 }),
                            categories: ["bestof", "appearance"],
                        },
                        {
                            id: ia.HD_VIDEO_CARD_ID,
                            title: ey.intl.string(ey.t["/mQ5gg"]),
                            description: ey.intl.string(ey.t["7WwAXh"]),
                            primaryAsset: (0, o.jsx)(iQ, { alt: "", ariaHidden: !0 }),
                            categories: ["bestof", "upgrades"],
                        },
                        {
                            id: ia.CLIENT_THEMES_CARD_ID,
                            title: ey.intl.string(ey.t.acc6h6),
                            description: ey.intl.formatToPlainString(ey.t.WQazjs, { themeCount: 20 }),
                            ctaText: ey.intl.string(ey.t.jVcuVY),
                            onCtaClick: n,
                            primaryAsset: s6,
                            categories: ["bestof", "appearance"],
                        },
                        {
                            id: ia.MORE_EMOJIS_CARD_ID,
                            title: ey.intl.string(ey.t.D8vIDT),
                            description: ey.intl.string(ey.t.DRMecB),
                            primaryAsset: (0, o.jsx)(i0, { alt: "", ariaHidden: !0 }),
                            categories: ["bestof", "upgrades"],
                        },
                        {
                            id: ia.LARGE_UPLOADS_CARD_ID,
                            title: ey.intl.string(ey.t.nL1WZV),
                            description: (0, sn.M6)({
                                legacyCopy: ey.intl.formatToPlainString(ey.t.k8LC1w, { maxSizeMb: 500 }),
                                rolloutCopy: ey.intl.formatToPlainString(ey.t.teOTfv, {
                                    maxFileSize: (0, er.EJ)(tE.PremiumTypes.TIER_2, { useSpace: !1 }),
                                }),
                            }),
                            primaryAsset: (0, o.jsx)(i1.I, { alt: "", ariaHidden: !0 }),
                            categories: ["bestof", "upgrades"],
                        },
                        {
                            id: ia.CUSTOM_APP_ICONS_CARD_ID,
                            title: ey.intl.string(ey.t["GU+wqh"]),
                            description: ey.intl.string(ey.t["1uPk1Z"]),
                            ctaText: ey.intl.string(ey.t.jVcuVY),
                            onCtaClick: l,
                            primaryAsset: s3,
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
                            primaryAsset: s2,
                            categories: ["appearance"],
                        },
                        {
                            id: ia.CUSTOM_SOUNDS_CARD_ID,
                            title: ey.intl.string(ey.t["Cu/oFd"]),
                            description: ey.intl.string(ey.t.czj2aa),
                            primaryAsset: (0, o.jsx)(i2, { alt: "", ariaHidden: !0 }),
                            categories: ["upgrades"],
                        },
                        {
                            id: ia.SPECIAL_STICKERS_CARD_ID,
                            title: ey.intl.string(ey.t.MQoVeb),
                            description: ey.intl.string(ey.t.HGCLZX),
                            primaryAsset: (0, o.jsx)("div", {
                                className: sT.Uc,
                                children: (0, o.jsx)(i3.n, { alt: "", ariaHidden: !0 }),
                            }),
                            categories: ["upgrades"],
                        },
                        {
                            id: ia.SUPER_REACTIONS_CARD_ID,
                            title: ey.intl.string(ey.t.qERvAA),
                            description: ey.intl.string(ey.t.WkUWzx),
                            primaryAsset: (0, o.jsx)(i6, { alt: "", ariaHidden: !0 }),
                            categories: ["upgrades"],
                        },
                        {
                            id: ia.VIDEO_BACKGROUNDS_CARD_ID,
                            title: ey.intl.string(ey.t.ssVDYQ),
                            description: ey.intl.string(ey.t.aUSRMa),
                            primaryAsset: (0, st.M)(e) ? s7 : s5,
                            categories: ["upgrades"],
                        },
                        {
                            id: ia.EARLY_ACCESS_CARD_ID,
                            title: ey.intl.string(ey.t["g/KRY6"]),
                            description: ey.intl.string(ey.t.JzAmJc),
                            primaryAsset: (0, o.jsx)(i8, { alt: "", ariaHidden: !0 }),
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
                                    : (0, o.jsx)(i5, { color: eJ.A.colors.ICON_MUTED, "aria-hidden": !0 }),
                            categories: ["vip"],
                        },
                        {
                            id: ia.SPECIAL_MEMBER_PRICING_CARD_ID,
                            title: ey.intl.string(ey.t["MTD+7w"]),
                            description: ey.intl.string(ey.t.Bhs0s6),
                            ctaText: ey.intl.string(ey.t.dBJVnZ),
                            onCtaClick: r,
                            primaryAsset: (0, o.jsx)(i9, { alt: "", ariaHidden: !0 }),
                            categories: ["vip"],
                        },
                        null != h ? { ...h, categories: ["vip"] } : null,
                        null != p ? { ...p, categories: ["vip"] } : null,
                        {
                            id: ia.PERMADECOS_CARD_ID,
                            title: ey.intl.string(ey.t.L14NZN),
                            description: ey.intl.string(ey.t.eCZkAI),
                            primaryAsset: (0, o.jsx)(se, { alt: "", ariaHidden: !0 }),
                            categories: ["vip"],
                        },
                    ],
                    [e, i, h, p, n, a, l, r, c, u, m],
                );
            return (0, d.useMemo)(() => f.filter((e) => null != e && !g.includes(e.id)), [f, g]);
        })(),
        s = null != t ? i.find((e) => e?.id === t) : null,
        [n, a] = (0, d.useState)(s?.categories[0] ?? s9.BEST_OF_NITRO),
        l = s4.find((e) => e.id === n)?.label(),
        r = i.filter((e) => null != e && e.categories.includes(n));
    return (0, o.jsxs)("div", {
        className: ne.uW,
        children: [
            (0, o.jsx)(eW.D, { variant: "nitro-sm", children: ey.intl.string(ey.t["Uh3+CA"]) }),
            (0, o.jsx)(iW.V, {
                type: "top-pill",
                look: "custom",
                selectedItem: n,
                onItemSelect: a,
                className: ne.Lq,
                "aria-label": ey.intl.string(ey.t["Uh3+CA"]),
                children: s4.map((e) =>
                    (0, o.jsx)(iW.V.Item, { id: e.id, className: ne.IC, children: e.label() }, e.id),
                ),
            }),
            (0, o.jsx)(
                iz.A,
                {
                    "aria-label": ey.intl.formatToPlainString(ey.t.akg5nT, { filterName: l }),
                    gap: 20,
                    className: ne.jG,
                    items: r,
                    getItemKey: nt,
                    renderItem: (e, i) =>
                        (0, o.jsx)(tU.S, { ...e, glowing: t === e.id, containerClassName: ne.Ui, listItemProps: i }),
                },
                n,
            ),
        ],
    });
}
var ns = i(72979);
let nn = function (e) {
    let { className: t } = e,
        i = (0, si.DP)();
    return (0, o.jsx)("img", {
        className: m()(ns.D, t),
        src: (0, st.M)(i) ? "/assets/3ebfa123a3805f56.svg" : "/assets/2ee0f277372e56e4.svg",
        alt: "",
    });
};
var na = i(684251);
let nl = function (e) {
    let { children: t } = e;
    return (0, o.jsxs)("div", {
        className: m()(na.kL, na.Gd, na.Eg),
        children: [(0, o.jsx)(nn, {}), (0, o.jsx)(t5, {}), t],
    });
};
function nr(e) {
    let { glowingPerkId: t = null } = e,
        i = s8();
    return (0, o.jsx)(tH, {
        sectionClassName: tG.uW,
        heading: (0, o.jsx)(eW.D, { variant: "nitro-sm", className: tG.R_, children: ey.intl.string(ey.t.Aw5DRm) }),
        grid: (0, o.jsx)(o.Fragment, {
            children: i.map((e, i) => {
                if (null == e) return;
                let s = 0 === i && !0 === e.featured,
                    n = t === e.id;
                return (0, o.jsx)(
                    tU.S,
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
function nc(e, t, i, s) {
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
var no = i(92737);
let nd = "/assets/cd2be35d285d4675.svg",
    nu = (e) => {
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
                glowingPerkId: p,
                scrollBlock: f,
                scrollInline: N,
            } = d.useMemo(() => {
                let e,
                    t = new URLSearchParams(i.search),
                    s = t.get("perk"),
                    n = t.get(no.x),
                    a = null != n && "" !== n ? n : "" !== (e = i.hash.slice(1)) ? e : null;
                return null != s
                    ? { scrollTargetId: s, glowingPerkId: s, scrollBlock: "center", scrollInline: "center" }
                    : null != a
                      ? { scrollTargetId: a, glowingSectionId: a, scrollBlock: "start" }
                      : {};
            }, [i.search, i.hash]);
        nc(c ?? "", null != c, f, N);
        let [b, E] = d.useState(!1),
            T = (0, W.p)(),
            I = d.useRef(null),
            [C, R] = d.useState(!1),
            y = null != T && null != a && a.status === eN.Dmq.CANCELED,
            S = (0, z.iU)(tE.gD.PREMIUM_MONTH_TIER_2, T, a),
            P = !C && y,
            D = (0, g.bG)([F.A], () => (null != t ? F.A.getUserProfile(t) : null)),
            { analyticsLocations: M } = (0, j.Ay)(A.A.PREMIUM_SUBSCRIBER_NITRO_HOME),
            [k, L] = d.useState(!1);
        return null != D && (l || null != r)
            ? (0, o.jsxs)(w.Gt, {
                  className: m()(na.xW, na.Gd),
                  ref: s,
                  children: [
                      (0, o.jsx)(nl, {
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
                                          className: na.v1,
                                          userDiscountOffer: T,
                                          discountedPrice: S,
                                      }),
                                  }),
                                  (0, o.jsx)(t0, {}),
                                  (0, o.jsx)(nr, { glowingPerkId: p }),
                                  (0, o.jsx)(iB, { glowingPerkId: p, glowingSectionId: u }),
                                  (0, o.jsx)(ni, { glowingPerkId: p }),
                                  (0, o.jsx)(K.A, {
                                      className: na.Zy,
                                      location: A.A.PREMIUM_MARKETING_GIFT_SECTION,
                                      analyticsLocation: { page: eN.liQ.NITRO_HOME, section: eN.JJy.GIFT_BANNER },
                                  }),
                                  (0, o.jsx)("div", { className: na.hz }),
                                  (0, o.jsx)(G.L, {
                                      innerRef: n,
                                      onChange: (e) => {
                                          e &&
                                              !k &&
                                              (U.default.track(eN.HAw.PREMIUM_MARKETING_SURFACE_REACHED_BOTTOM, {
                                                  location_stack: M,
                                              }),
                                              L(!0));
                                      },
                                      children: (0, o.jsx)("div", { ref: n, className: na._Z }),
                                  }),
                                  (0, o.jsx)("img", {
                                      src: nd,
                                      className: na.Kw,
                                      width: 112,
                                      height: 85,
                                      alt: ey.intl.string(ey.t.X4IxWL),
                                  }),
                              ],
                          }),
                      }),
                      y &&
                          null != S &&
                          (0, o.jsx)(iV, {
                              isVisible: P && b,
                              premiumSubscription: a,
                              churnDiscountOffer: T,
                              discountedPrice: S,
                          }),
                  ],
              })
            : (0, o.jsxs)("div", {
                  className: m()(na.kL, na.Lq, na.TN, na.Eg),
                  children: [(0, o.jsx)(t5, {}), (0, o.jsx)("div", { className: na.S, children: (0, o.jsx)(h.y, {}) })],
              });
    };
var nm = i(589152),
    nx = i(851746),
    ng = i(727949),
    nh = i(728666),
    np = i(926239);
let nf =
    "https://cdn.discordapp.com/assets/content/3aa94cb4beecb43100d482e94a5a707f188e2e2315d9b15865689b51409c4d56.png";
var nN = i(185062);
let nA = `${nf} 1x, https://cdn.discordapp.com/assets/content/e33cdb99c455ad732bab8cc40ca15b8bf926a7e9e078cd8834edfd15e4010217.png 2x, ${nN.A} 3x`;
function nj(e) {
    let { alt: t, ariaLabel: i, ariaHidden: s, role: n, width: a, height: l, className: r, style: c } = e,
        u = d.useMemo(
            () => (0, iK.H)({ width: a, height: l, intrinsicWidth: 288, intrinsicHeight: 192, style: c }),
            [a, l, c],
        );
    return (0, o.jsx)("img", {
        style: u,
        src: nf,
        srcSet: nA,
        className: (0, iK.Z)(r),
        alt: t,
        "aria-label": i,
        "aria-hidden": s,
        role: n ?? "img",
    });
}
var nb = i(315629),
    nE = i(363075),
    nT = i(957389),
    nI = i(204413),
    nC = i(572079),
    nR = i(824069),
    nv = i(785007),
    n_ = i(947910);
function ny(e) {
    let { value: t, planRadioOptions: i, className: s, ...n } = e,
        a = i.map((e) => {
            let i = e.value === t;
            return {
                name: (0, o.jsxs)("div", {
                    className: n_.VH,
                    children: [
                        i &&
                            null != e.badgeText &&
                            (0, o.jsx)("div", {
                                className: n_.fQ,
                                children: (0, o.jsx)(ef.E, { type: { text: e.badgeText }, variant: "primary" }),
                            }),
                        (0, o.jsxs)(Z.B, {
                            direction: "horizontal",
                            align: "center",
                            gap: 4,
                            className: n_.qU,
                            children: [
                                (0, o.jsxs)(Z.B, {
                                    direction: "vertical",
                                    align: "start",
                                    gap: 4,
                                    fullWidth: !1,
                                    className: n_.NI,
                                    children: [
                                        (0, o.jsx)(q.E, {
                                            variant: "body-md/semibold",
                                            color: "text-strong",
                                            children: e.primaryText,
                                        }),
                                        null != e.primarySubText &&
                                            (0, o.jsx)(q.E, {
                                                variant: "body-sm/medium",
                                                color: "text-subtle",
                                                children: e.primarySubText,
                                            }),
                                    ],
                                }),
                                (0, o.jsxs)(Z.B, {
                                    direction: "vertical",
                                    align: "end",
                                    gap: 4,
                                    fullWidth: !1,
                                    className: n_.br,
                                    children: [
                                        null != e.secondaryText &&
                                            (0, o.jsx)(q.E, {
                                                tag: "span",
                                                variant: "heading-lg/semibold",
                                                color: "text-strong",
                                                children: e.secondaryText,
                                            }),
                                        null != e.secondarySubText &&
                                            (0, o.jsx)(q.E, {
                                                tag: "span",
                                                variant: "body-sm/medium",
                                                color: "text-subtle",
                                                className: n_.yD,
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
                radioBarClassName: m()(n_.tG, { [n_.uA]: i, [n_.hy]: i && e.useGradientSelectedBorder }),
            };
        });
    return (0, o.jsx)(nv.$d, {
        ...n,
        options: a,
        value: t,
        size: nv.r9.NOT_SET,
        className: m()(n_.ul, s),
        withTransparentBackground: !0,
    });
}
var nS = i(118751),
    nP = i(773669),
    nD = i(97352),
    nM = i(526292),
    nO = i(387278),
    nU = i(369827),
    nk = i(803496);
function nL(e) {
    let t = (0, g.bG)([O.A], () => O.A.getPremiumTypeSubscription()),
        i = (0, nU.L)(),
        s = t?.paymentSourceId ?? i,
        { priceOptions: n } = (0, nk.A)({
            activeSubscription: t,
            skuIDs: [(0, er.mH)(e)],
            paymentSourceId: s,
            isGift: !1,
        });
    return n;
}
function nG(e, t, i, s, n) {
    return t && i?.includes(e) === !0 && null != s && null != n && s !== n;
}
function nw(e) {
    let { expectedUsageInterval: t, usageInterval: i, discountDuration: s, regularPrice: n, discountedPrice: a } = e;
    return i !== t || null == n || null == a
        ? null
        : t === tE.Ff.YEAR
          ? ey.intl.format(ey.t.G88D2T, { discountedPrice: a, numYears: s, regularPrice: n })
          : ey.intl.format(ey.t["x+qUAi"], { discountedPrice: a, numMonths: s, regularPrice: n });
}
var nB = i(614488);
function nH(e) {
    let { skuId: t, selectedPlanId: i, subscribeButtonProps: s } = e,
        n = null == (0, nE.T)(),
        a = (n && null == i) || !0 === s.disabled,
        l = n && null == i ? "secondary" : s.variant;
    return (0, o.jsx)(nT.A, {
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
                variant: l,
                disabled: a,
                onClick: t,
            });
        },
    });
}
function nF(e) {
    let { skuId: t, className: i, variant: s = "default" } = e,
        n = t === tE.pe.TIER_2,
        a = "settings" === s,
        l = (0, st.q)((0, si.Ay)()),
        r = (0, em.V)(),
        c = r?.subscriptionTrial,
        u = c?.skuId === t,
        x = n && u && null != c,
        {
            planRadioOptions: h,
            selectedPlanId: p,
            setSelectedPlanId: f,
            shouldSuppressDiscountCta: N,
        } = (function (e) {
            let { skuId: t } = e,
                [i, s] = d.useState(null),
                n = tE.En[t],
                a = tE.zE[t],
                l = t === tE.pe.TIER_2,
                r = nL(t),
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
                h = (0, eu.O)(),
                p = (0, nM.k5)(),
                f = (0, g.bG)([nP.default], () => nP.default.locale),
                N = (0, z.U9)(h, t),
                A = (0, z.N1)(n),
                j = (0, z.N1)(a),
                [b, E] = (0, g.yK)([nD.A], () => [nD.A.get(n), nD.A.get(a)], [n, a]),
                T = null != b ? (0, er.sS)(b, r) : null,
                I = null != E ? (0, er.sS)(E, r) : null,
                C =
                    N && h?.discount.amount != null && !p
                        ? ey.intl.formatToPlainString(ey.t.IAybsG, {
                              discount: (0, nS.l9)(f, Number(h.discount.amount) / 100),
                          })
                        : null,
                R = h?.discount?.planIds,
                v = nG(a, N, R, j, I),
                _ = nG(n, N, R, A, T),
                y = h?.discount.userUsageLimitInterval,
                S = h?.discount.userUsageLimit ?? 1,
                P = !l || v || _ || null == E ? null : (0, nO.Cj)(E, !1, r),
                D = !_ || m,
                M = (function (e) {
                    let { skuId: t, monthlyHasDiscount: i, isMonthlyPlanDisabled: s } = e;
                    return t !== tE.pe.TIER_2 ? null : i && !s ? tE.En[t] : tE.zE[t];
                })({ skuId: t, monthlyHasDiscount: _, isMonthlyPlanDisabled: m }),
                U = null == i || (i === n && m) ? M : i,
                k = [
                    {
                        value: a,
                        primaryText: ey.intl.string(ey.t["/Q4HRN"]),
                        primarySubText:
                            (v
                                ? nw({
                                      expectedUsageInterval: tE.Ff.YEAR,
                                      usageInterval: y,
                                      discountDuration: S,
                                      regularPrice: I,
                                      discountedPrice: j,
                                  })
                                : null) ?? P,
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
                            ? nw({
                                  expectedUsageInterval: tE.Ff.MONTH,
                                  usageInterval: y,
                                  discountDuration: S,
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
                L = U === a ? v : U === n && _;
            return { planRadioOptions: k, selectedPlanId: U, setSelectedPlanId: s, shouldSuppressDiscountCta: N && !L };
        })({ skuId: t }),
        A = n ? "expressive" : "secondary",
        { buttonText: j } = (0, nC.A)({ subscriptionTier: t }),
        { subscribeButtonProps: b } = (0, nI.$)({
            subscriptionTier: t,
            variantOverride: A,
            buttonTextOverride: N ? j : void 0,
        }),
        E = (0, o.jsxs)(o.Fragment, {
            children: [
                (0, o.jsx)(Z.B, {
                    direction: "horizontal",
                    align: "center",
                    justify: "space-between",
                    gap: 8,
                    fullWidth: !0,
                    className: nB.MY,
                    children: (0, o.jsx)(eW.D, {
                        variant: "nitro-md",
                        color: l ? "text-strong" : "text-overlay-light",
                        className: nB.ck,
                        children: n ? ey.intl.string(ey.t.lG6a5x) : ey.intl.string(ey.t["t9uG/o"]),
                    }),
                }),
                (0, o.jsx)(Z.B, {
                    direction: "vertical",
                    gap: 0,
                    fullWidth: !0,
                    className: nB.qT,
                    children: n
                        ? (0, o.jsx)(np.ZP, {
                              featureSet: np.Nz.DEFAULT,
                              isApplicationHome: !0,
                              enablePremiumBrandRefresh: !0,
                              textVariant: a ? "body-sm/medium" : "body-md/medium",
                          })
                        : (0, o.jsx)(np.nH, {
                              enablePremiumBrandRefresh: !0,
                              isApplicationHome: !0,
                              showEclairUploadLimit: !0,
                              textVariant: a ? "body-sm/medium" : "body-md/medium",
                          }),
                }),
                n && (0, o.jsx)(nR.K, {}),
            ],
        }),
        T = (0, o.jsxs)(Z.B, {
            direction: "vertical",
            gap: 0,
            fullWidth: !0,
            className: nB.Ux,
            children: [
                a ? (0, o.jsx)("div", { className: nB.zI, children: E }) : E,
                x
                    ? (0, o.jsx)("div", {
                          className: nB.qS,
                          role: "separator",
                          children: (0, o.jsx)(q.E, {
                              variant: "body-md/semibold",
                              color: "text-strong",
                              className: nB.ZV,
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
                    : (0, o.jsx)("hr", { className: nB.yF }),
                (0, o.jsxs)("div", {
                    className: nB.qr,
                    children: [
                        (0, o.jsx)(ny, {
                            className: a ? nB.US : void 0,
                            planRadioOptions: h,
                            value: p ?? "",
                            onChange: (e) => f(e.value),
                        }),
                        (0, o.jsx)(nH, { skuId: t, selectedPlanId: p, subscribeButtonProps: b }),
                    ],
                }),
            ],
        }),
        I = m()(nB.Nr, i, { [nB.Fw]: n });
    return n
        ? (0, o.jsxs)(nb.h, {
              color: "nitro-pink",
              className: I,
              children: [
                  !a &&
                      (0, o.jsx)("div", {
                          className: nB.kX,
                          "aria-hidden": !0,
                          children: (0, o.jsx)(nj, { alt: "", ariaHidden: !0, width: "100%", height: "auto" }),
                      }),
                  T,
              ],
          })
        : (0, o.jsx)("div", { className: I, children: T });
}
i(88001);
var nV = i(707328);
function nW(e) {
    let { className: t } = e,
        i = (0, st.q)((0, si.Ay)()),
        s = nL(tE.pe.TIER_2),
        n = (0, g.bG)([D.default], () => D.default.getCurrentUser()),
        { avatarSrc: a, eventHandlers: l } = (0, ew.A)({ userId: n?.id, size: eM._3.SIZE_32, animateOnHover: !0 }),
        r = (0, g.bG)([nD.A], () => nD.A.get(tE.gD.PREMIUM_GROUP_MONTH)),
        c = ey.intl.string(ey.t["2pG5Ga"]),
        d = (0, o.jsx)(nT.A, {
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
        className: m()(nB.Nr, t),
        children: (0, o.jsxs)(Z.B, {
            direction: "vertical",
            gap: 0,
            fullWidth: !0,
            className: nB.Ux,
            children: [
                (0, o.jsxs)(Z.B, {
                    direction: "horizontal",
                    align: "center",
                    justify: "space-between",
                    gap: 8,
                    fullWidth: !0,
                    className: nB.MY,
                    children: [
                        (0, o.jsx)(eW.D, {
                            variant: "nitro-md",
                            color: i ? "text-strong" : "text-overlay-light",
                            className: nB.ck,
                            children: ey.intl.string(nV.default.eSKiXk),
                        }),
                        null != n &&
                            (0, o.jsxs)(Z.B, {
                                direction: "horizontal",
                                align: "center",
                                gap: 0,
                                fullWidth: !1,
                                className: nB.DD,
                                "aria-hidden": !0,
                                children: [
                                    (0, o.jsx)("div", {
                                        className: nB.uA,
                                        children: (0, o.jsx)(eO.eu, {
                                            src: a,
                                            size: eM._3.SIZE_32,
                                            "aria-hidden": !0,
                                            ...l,
                                        }),
                                    }),
                                    (0, o.jsx)(Z.B, {
                                        direction: "horizontal",
                                        align: "center",
                                        justify: "center",
                                        gap: 0,
                                        fullWidth: !1,
                                        className: nB.VL,
                                        children: (0, o.jsxs)(q.E, {
                                            variant: "body-xs/semibold",
                                            color: "text-default",
                                            children: ["+", 5],
                                        }),
                                    }),
                                ],
                            }),
                    ],
                }),
                (0, o.jsx)(Z.B, {
                    direction: "vertical",
                    gap: 0,
                    fullWidth: !0,
                    className: nB.qT,
                    children: (0, o.jsx)(np.Lg, { isApplicationHome: !0, textVariant: "body-md/medium" }),
                }),
                (0, o.jsx)("hr", { className: nB.yF }),
                (0, o.jsxs)("div", {
                    className: nB.qr,
                    children: [
                        (0, o.jsxs)("div", {
                            className: nB.ec,
                            children: [
                                (0, o.jsx)(q.E, {
                                    variant: "body-md/semibold",
                                    color: "text-strong",
                                    children: ey.intl.string(nV.default.SvSwga),
                                }),
                                null == u
                                    ? (0, o.jsx)(h.y, { type: h.y.Type.PULSING_ELLIPSIS })
                                    : (0, o.jsx)(q.E, {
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
function nz(e) {
    let { innerRef: t, className: i, variant: s = "default" } = e,
        n = "settings" === s,
        { analyticsLocations: a } = (0, j.Ay)(A.A.PREMIUM_MARKETING_TIER_CARD),
        l = (0, np.pw)(t),
        r = (0, nh.PA)(),
        c = !n && r,
        d = (0, g.bG)([ee.Ay], () => ee.Ay.useReducedMotion),
        u = { [nB.iR]: !d && !n };
    return (0, o.jsx)(j.f5, {
        value: a,
        children: (0, o.jsxs)(Z.B, {
            direction: "vertical",
            align: n ? "stretch" : "center",
            gap: 32,
            fullWidth: !0,
            className: m()(nB.oB, i, { [nB.W0]: n }),
            children: [
                (0, o.jsx)(eW.D, {
                    variant: n ? "heading-xl/semibold" : "nitro-md",
                    color: "text-strong",
                    className: nB.op,
                    children: ey.intl.string(ey.t.vLz3Zs),
                }),
                (0, o.jsxs)("div", {
                    ref: l,
                    className: m()(nB.kR, { [nB.BQ]: c }),
                    children: [
                        (0, o.jsx)(nF, { skuId: tE.pe.TIER_0, className: m()(nB.rz, u), variant: s }),
                        (0, o.jsx)(nF, { skuId: tE.pe.TIER_2, className: m()(nB.Rv, u), variant: s }),
                        c && (0, o.jsx)(nW, { className: m()(nB.zz, u) }),
                    ],
                }),
            ],
        }),
    });
}
var nK = i(366010),
    nY = i(303136);
let nX = function (e) {
    let t,
        { className: i } = e,
        s = (0, e4.TM)(),
        n = (0, nK.q)((0, si.Ay)());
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
                nY.A,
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
var nZ =
        (((c = {}).HOME = "home"),
        (c.WHATS_NEW = "whatsNew"),
        (c.BEST_OF_NITRO = "bestOfNitro"),
        (c.PLANS = "plans"),
        (c.COMPARE = "compare"),
        c),
    nq = i(352756);
let nJ = function (e) {
    let { isVisible: t, subscriptionTier: i, isEligibleForBogoPromotion: s, variant: n = "default" } = e,
        a = "settings" === n,
        l = (0, tt.z)({
            transform: t ? "translateY(-100%)" : "translateY(0%)",
            opacity: +!!t,
            config: { tension: 120, friction: 12 },
        }),
        r = { section: eN.JJy.MARKETING_FLOATING_CTA };
    return (0, o.jsx)(te.animated.div, {
        className: m()(nq.iE, { [nq.W0]: a }),
        "aria-hidden": a ? !t : void 0,
        inert: a ? !t : void 0,
        style: l,
        "data-mtctest-ignore": "true",
        children: (0, o.jsxs)("div", {
            className: nq.UD,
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
var nQ = i(573710);
let n$ = function () {
    let e = (0, e9.bG)([ee.Ay], () => ee.Ay.useReducedMotion);
    return (0, o.jsxs)(o.Fragment, {
        children: [
            (0, o.jsx)("div", {
                className: nQ.BI,
                children: (0, o.jsx)(ta, {
                    scaleAnimationData: { startScale: 0.9, endScale: 1, duration: 3e3 },
                    yAxisAnimationData: { range: 20, duration: 4e3, path: ts.SINE },
                    animateXAxisWiggle: !0,
                    isMotionReduced: e,
                    children: (0, o.jsx)("img", {
                        src: "https://cdn.discordapp.com/assets/content/30b4235a9a15735cae3f814c3389942356e6138fe5651945028afff3b421202b.png",
                        alt: "",
                        className: nQ.Q,
                    }),
                }),
            }),
            (0, o.jsx)(tr, {
                isMotionReduced: e,
                boltContainerClassName: nQ.nJ,
                carContainerClassName: nQ.IN,
                hammerContainerClassName: nQ.Gj,
                keyContainerClassName: nQ.FV,
                starContainerClassName: nQ.E1,
                boltAssetClassName: nQ.j7,
                carAssetClassName: nQ.or,
                hammerAssetClassName: nQ.Wv,
                keyAssetClassName: nQ.rs,
                starAssetClassName: nQ.OY,
            }),
        ],
    });
};
var n0 = i(989756);
function n1(e) {
    let { ref: t, ...i } = e,
        { analyticsLocations: s } = (0, j.Ay)(A.A.PREMIUM_MARKETING_FOOTER_CTA);
    return (0, o.jsx)(j.f5, {
        value: s,
        children: (0, o.jsx)("div", {
            ref: t,
            className: n0.kL,
            children: (0, o.jsxs)("div", {
                className: n0.hQ,
                children: [
                    (0, o.jsx)(n$, {}),
                    (0, o.jsx)(eW.D, {
                        variant: "nitro-md",
                        color: "text-strong",
                        className: n0.RH,
                        children: ey.intl.string(ey.t.lEw32m),
                    }),
                ],
            }),
        }),
    });
}
n1.displayName = "PremiumMarketingFooter";
var n2 = i(939249);
let n3 = function (e) {
    let { navBarSections: t, activeSectionId: i } = e,
        s = {
            [nZ.HOME]: ey.intl.string(ey.t.uGRXjS),
            [nZ.WHATS_NEW]: ey.intl.string(ey.t["mfcR/v"]),
            [nZ.BEST_OF_NITRO]: ey.intl.string(ey.t.xQKkE8),
            [nZ.PLANS]: ey.intl.string(ey.t.wyNMnm),
            [nZ.COMPARE]: ey.intl.string(ey.t.pwD7If),
        },
        n = (0, g.bG)([D.default], () => D.default.getCurrentUser()),
        a = Object.values(t).sort((e, t) => e.order - t.order);
    return (0, o.jsx)(t2.A, {
        className: t8.TQ,
        transparent: !0,
        children: (0, o.jsxs)("div", {
            className: t8.Wc,
            children: [
                (0, o.jsxs)("div", {
                    className: t8.wG,
                    children: [
                        (0, o.jsx)(J.NitroWheelIcon, { className: t8.nE, colorClass: t8.oG }),
                        (0, o.jsx)("div", {
                            className: t8.zc,
                            role: "tablist",
                            "aria-label": ey.intl.string(ey.t.O9MiXY),
                            children: a.map((e) => {
                                let t = i === e.id,
                                    n = s[e.id];
                                return (0, o.jsxs)(
                                    n2.D,
                                    {
                                        role: "tab",
                                        "aria-selected": t,
                                        className: t8.S0,
                                        onClick: e.scrollToSection,
                                        children: [
                                            (0, o.jsx)(q.E, {
                                                variant: "body-sm/medium",
                                                color: "text-strong",
                                                children: n,
                                            }),
                                            t && (0, o.jsx)("div", { className: t8.W0 }),
                                        ],
                                    },
                                    n,
                                );
                            }),
                        }),
                    ],
                }),
                (0, o.jsxs)("div", {
                    className: t8.MQ,
                    children: [
                        null != n && (0, o.jsx)(t6.l, { size: "sm", location: A.A.PREMIUM_WISHLIST_MARKETING_PAGE }),
                        (0, o.jsx)(eI.A, { size: "sm", variant: "overlay-secondary" }),
                    ],
                }),
            ],
        }),
    });
};
var n6 = i(713271),
    n8 = i(704333),
    n7 = i(414499),
    n5 = i(597770),
    n9 = i(500060),
    n4 = i(866665),
    ae = i(406860),
    at = i(870975),
    ai = i(698834);
function as() {
    let { sectionRef: e, handleVisibilityChange: t } = (0, ae.A)({ boxType: ir.$, thirdPartyPartner: "xbox" }),
        i = [
            { icon: n8.ServerGridIcon, text: ey.intl.string(id.default.MUypiB) },
            { icon: n7.CloudIcon, text: ey.intl.string(id.default.ec5Rdd) },
            { icon: n5.GiftIcon, text: ey.intl.string(id.default["9t2CzW"]), tooltip: id.default.AyECej },
            { icon: n9.ScreenStreamIcon, text: ey.intl.string(id.default.R7YJAY) },
        ];
    return (0, o.jsx)(G.L, {
        innerRef: e,
        onChange: t,
        threshold: 0.5,
        children: (0, o.jsx)("div", {
            ref: e,
            className: ai.iE,
            children: (0, o.jsxs)("div", {
                className: ai.Nr,
                children: [
                    (0, o.jsxs)("div", {
                        className: ai.j,
                        children: [
                            (0, o.jsx)("div", { className: ai._g }),
                            (0, o.jsx)("div", { className: ai.$h }),
                            (0, o.jsx)("div", { className: ai.Rv }),
                            (0, o.jsx)("div", { className: ai.Lw }),
                        ],
                    }),
                    (0, o.jsxs)("div", {
                        className: ai.CT,
                        children: [
                            (0, o.jsxs)("div", {
                                className: ai.Qs,
                                children: [
                                    (0, o.jsxs)("div", {
                                        children: [
                                            (0, o.jsx)(eW.D, {
                                                variant: "heading-xxl/semibold",
                                                color: "text-strong",
                                                className: ai.R_,
                                                children: ey.intl.string(id.default.rkt1aw),
                                            }),
                                            (0, o.jsxs)("div", {
                                                children: [
                                                    i.map((e) => {
                                                        let { icon: t, text: i, tooltip: s } = e;
                                                        return (0, o.jsxs)(
                                                            "div",
                                                            {
                                                                className: ai.yf,
                                                                children: [
                                                                    (0, o.jsx)(t, {
                                                                        size: "sm",
                                                                        color: "var(--icon-strong)",
                                                                    }),
                                                                    (0, o.jsx)(q.E, {
                                                                        variant: "body-md/medium",
                                                                        color: "text-strong",
                                                                        children: i,
                                                                    }),
                                                                    null != s &&
                                                                        (0, o.jsx)("div", {
                                                                            className: ai.Jn,
                                                                            children: (0, o.jsx)(n4.m, {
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
                                                        className: ai.xF,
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
                                        className: ai.WE,
                                        children: (0, o.jsx)(q.E, {
                                            variant: "body-xs/medium",
                                            color: "text-link",
                                            children: ey.intl.format(id.default.KDKdWi, { termsLink: (0, at.xA)() }),
                                        }),
                                    }),
                                ],
                            }),
                            (0, o.jsx)("div", {
                                className: ai.r1,
                                children: (0, o.jsx)("img", {
                                    className: ai.wm,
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
var an = i(65154),
    aa = i(805573),
    al = i(257920),
    ar = i(382702),
    ac = i(763180);
function ao() {
    let { trackViewed: e, trackInteracted: t } = (0, aa.r)(
        tE.e.AUTOCLIPS_EA_NITRO_MARKETING_CARD_UPSELL,
        A.A.CLIPS_EA_NITRO_MARKETING_CARD,
    );
    return (
        d.useEffect(() => e(), [e]),
        (0, o.jsxs)("div", {
            className: ar.Nr,
            children: [
                (0, o.jsxs)("div", {
                    className: ar.pq,
                    children: [
                        (0, o.jsxs)("div", {
                            className: ar.Z,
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
                                    children: ey.intl.string(sH.default.MtIbFp),
                                }),
                                (0, o.jsx)(q.E, {
                                    variant: "body-md/normal",
                                    color: "text-subtle",
                                    children: ey.intl.string(sH.default.hXM4Ae),
                                }),
                            ],
                        }),
                        (0, o.jsx)(Q.$, {
                            variant: "secondary",
                            size: "md",
                            icon: an.CirclePlayIcon,
                            text: ey.intl.string(sH.default.wNHvBT),
                            onClick: function () {
                                (t("watch_video"), (0, al.z)("ClipsEarlyAccessCard"));
                            },
                        }),
                    ],
                }),
                (0, o.jsx)("div", {
                    className: ar.LY,
                    children: (0, o.jsx)("img", { className: ar.ot, src: ac.A, alt: "", "aria-hidden": !0 }),
                }),
            ],
        })
    );
}
var ad = i(734066),
    au = i(750338),
    am = i(38310),
    ax = i(505051);
function ag(e) {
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
        className: m()(ax.boxBackdrop, t),
        children: [
            (0, o.jsx)(eW.D, {
                className: ax.bentoSectionHeader,
                variant: "nitro-md",
                color: "text-strong",
                children: s,
            }),
            null != r && (0, o.jsx)("div", { className: ax.highlightBento, children: r }),
            (0, o.jsx)("div", {
                className: ax.bentoBoxesGrid,
                children: i.flatMap((e, t) => {
                    let i;
                    switch (e.length) {
                        case 3:
                            i = am.A0.SMALL;
                            break;
                        case 2:
                            i = am.A0.MEDIUM;
                            break;
                        default:
                            i = am.A0.LARGE;
                    }
                    return e.map((e) =>
                        (0, o.jsx)(
                            au.A,
                            { index: t + +!!l, ...e, size: i, shouldLoadVideo: n, isReducedMotion: a },
                            e.name,
                        ),
                    );
                }),
            }),
        ],
    });
}
let ah = d.memo(function (e) {
        let t,
            i = (0, t9.b)("premium_marketing_bento"),
            s = (0, iS.m)({ location: "premium_marketing_bento" }),
            n = i && !s,
            { whatsNewBoxes: a } = (0, am.Ay)(n),
            l = ((t = (0, ad.Vl)()), (0, sk.H)("autoclips_ea:nitro_marketing_card", !t));
        return (0, o.jsx)(ag, {
            boxLayout: a,
            title: ey.intl.string(ey.t.LRmNAl),
            startLeftAligned: !0,
            highlightBento:
                l || n
                    ? (0, o.jsxs)(o.Fragment, { children: [l && (0, o.jsx)(ao, {}), n && (0, o.jsx)(as, {})] })
                    : null,
            ...e,
        });
    }),
    ap = d.memo(function (e) {
        let { bestOfBoxes: t } = (0, am.Ay)();
        return (0, o.jsx)(ag, { boxLayout: t, title: ey.intl.string(ey.t.EnzW2H), startLeftAligned: !0, ...e });
    }),
    af = (0, sX.mj)({
        kind: "user",
        name: "2026-07-onyx",
        defaultConfig: { enabled: !1 },
        variations: { 0: { enabled: !1 }, 1: { enabled: !0 } },
    });
var aN = i(236834),
    aA = i(540504);
function aj(e) {
    let { referrer: t } = e,
        { avatarSrc: i, eventHandlers: s } = (0, ew.A)({ userId: t?.id, size: eM._3.SIZE_24, animateOnHover: !0 });
    return (0, o.jsx)("div", {
        className: aA.$6,
        children: (0, o.jsxs)("div", {
            className: aA.sc,
            children: [
                (0, o.jsx)("div", {
                    className: aA.kR,
                    children: (0, o.jsx)(eO.eu, { src: i, "aria-label": t.username, size: eM._3.SIZE_32, ...s }),
                }),
                (0, o.jsx)(eW.D, {
                    variant: "heading-xs/medium",
                    className: aA.FS,
                    color: "text-strong",
                    children: ey.intl.format(ey.t.IqxblS, {
                        username: null != t.globalName ? t.globalName : t.username,
                    }),
                }),
            ],
        }),
    });
}
var ab = i(579245),
    aE = i(369805);
let aT = function (e) {
    let { isSettings: t = !1 } = e,
        i = (0, em.V)(),
        s = (0, aE.A)(),
        n = !t && null != i && null != s,
        a = ed.R.useConfig({ location: "nitro_marketing_trial_badge" }, { autoTrackExposure: n });
    return null == s ? null : n && a ? (0, o.jsx)(eA, { text: s }) : (0, o.jsx)(eb, { text: s });
};
function aI() {
    let e = (0, g.bG)([nD.A], () => nD.A.getForSkuAndInterval((0, er.mH)(tE.pe.TIER_0), tE.WT.MONTH));
    return null != e ? (0, er.sS)(e) : "\u2026";
}
var aC = i(508556);
let aR = function (e) {
    let { containerVisibilityPercentage: t, variant: i = "default" } = e,
        s = "settings" === i,
        n = (0, e9.bG)([ee.Ay], () => ee.Ay.useReducedMotion),
        a = (0, e4.TM)();
    return (0, o.jsxs)("div", {
        "aria-hidden": !0,
        className: m()(aC.YU, { [aC.W0]: s }),
        children: [
            (0, o.jsx)(tu, {
                supportHEVCAlpha: a,
                isMotionReduced: n,
                containerVisibilityPercentage: t,
                containerClassName: aC.wG,
                assetClassName: aC.lu,
                variant: i,
            }),
            (0, o.jsx)(tr, {
                isMotionReduced: n,
                containerVisibilityPercentage: t,
                boltContainerClassName: aC.nJ,
                carContainerClassName: aC.IN,
                hammerContainerClassName: aC.Gj,
                keyContainerClassName: aC.FV,
                starContainerClassName: aC.E1,
                boltAssetClassName: aC.j7,
                carAssetClassName: aC.or,
                hammerAssetClassName: aC.Wv,
                keyAssetClassName: aC.rs,
                starAssetClassName: aC.OY,
                animateStar: !s,
            }),
        ],
    });
};
var av = i(14057);
let a_ = d.memo(function (e) {
    let { className: t, subscriptionTier: i, isEligibleForBogoPromotion: s, ref: n, variant: a = "default" } = e,
        l = "settings" === a,
        { analyticsLocations: r } = (0, j.Ay)(A.A.PREMIUM_MARKETING_HERO_CTA),
        c = aI(),
        d = af.useConfig({ location: "PremiumBrandRefreshMarketingHeroHeading" }).enabled,
        u = (0, aN.A)(),
        x = null != u,
        { visibilityPercentageRef: h, visibilityPercentage: p } = eh(!(0, g.bG)([ee.Ay], () => ee.Ay.useReducedMotion)),
        f = (0, nm.b)(),
        N = !x && f.length > 0,
        b = (0, ex.uF)(Y.oW.MARKETING_PAGE_BANNER),
        E = null != b,
        T = (0, nM.ar)() && !E,
        I = (0, eu.O)(),
        C = (null != I && tE.U4.includes(I.discountId)) || E;
    return (0, o.jsx)(j.f5, {
        value: r,
        children: (0, o.jsxs)("div", {
            ref: n,
            className: m()(av.kL, t, { [av.W0]: l }),
            "data-testid": "marketing-page-hero-header",
            children: [
                l && (0, o.jsx)(nX, { className: av.kv }),
                (0, o.jsx)("div", {
                    ref: h,
                    children: (0, o.jsxs)("div", {
                        className: av.hQ,
                        children: [
                            (0, o.jsx)(aR, { containerVisibilityPercentage: p, variant: a }),
                            T && (0, o.jsx)(aT, { isSettings: l }),
                            (0, o.jsx)("div", {
                                className: av.s8,
                                children: (0, o.jsx)(eV.F, {
                                    forceLevel: 1,
                                    children: (0, o.jsx)(eW.D, {
                                        variant: "nitro-md",
                                        color: "text-strong",
                                        className: l ? void 0 : av.wx,
                                        children: ey.intl.string(ey.t.YCZldK),
                                    }),
                                }),
                            }),
                            (0, o.jsxs)("div", {
                                className: av.rf,
                                children: [
                                    x &&
                                        (0, o.jsx)("div", {
                                            className: av.eZ,
                                            children: (0, o.jsx)(aj, { referrer: u }),
                                        }),
                                    N &&
                                        (0, o.jsx)("div", {
                                            className: av.Qn,
                                            children: (0, o.jsx)(ab.A, {
                                                textColor: "text-strong",
                                                smallerText: !1,
                                                isApplicationHome: !0,
                                                enablePremiumBrandRefresh: !0,
                                            }),
                                        }),
                                    (0, o.jsxs)("div", {
                                        className: T ? av.es : av.UJ,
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
                                        className: av.iQ,
                                        children: (0, o.jsx)(q.E, {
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
var ay = i(812537);
let aS = function (e) {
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
var aP = i(818348),
    aD = i(773188);
let aM = () => {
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
        [h, p] = d.useState(!1),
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
    let { shouldShowBonusOrbsUX: S } = (0, sh.lk)(sE.rE.NITRO_HOME_MARKETING),
        P = S ? n6.N.ORB_MULTIPLIER : null,
        D = d.useMemo(() => {
            let t = new URLSearchParams(e.search).get(no.x);
            return "orbs" === t
                ? P
                : t === n6.N.THREE_P_PROMOTIONS
                  ? n6.N.THREE_P_PROMOTIONS
                  : t === n6.N.YOUTUBE
                    ? n6.N.YOUTUBE
                    : null;
        }, [e.search, P]);
    nc(D ?? "", null != D);
    let { navBarSections: M, activeSectionId: k } = aS([nZ.HOME, nZ.WHATS_NEW, nZ.BEST_OF_NITRO, nZ.PLANS, nZ.COMPARE]),
        { home: L, whatsNew: B, bestOfNitro: H, plans: F, compare: V } = M,
        W = (0, o.jsxs)("div", {
            ref: i,
            className: m()(aD.kL, aD.Gd, aD.iI, { [aD.Hq]: !r }),
            "data-cy": "tier-0-marketing-page",
            children: [
                (0, o.jsx)(nX, { className: aD.yH }),
                (0, o.jsx)(n3, { navBarSections: M, activeSectionId: k }),
                (0, o.jsxs)("div", {
                    className: aD.Qr,
                    children: [
                        (0, o.jsx)("div", {
                            className: aD.qY,
                            ref: L.ref,
                            children: (0, o.jsx)(G.L, {
                                innerRef: n,
                                onChange: (e) => u(e),
                                threshold: 0,
                                active: !0,
                                children: (0, o.jsx)(a_, { ref: n, subscriptionTier: R }),
                            }),
                        }),
                        (0, o.jsx)("div", {
                            className: aD.So,
                            ref: B.ref,
                            children: (0, o.jsx)(ah, { shouldLoadVideo: b, isReducedMotion: r }),
                        }),
                        (0, o.jsx)("div", {
                            className: aD.KQ,
                            ref: H.ref,
                            children: (0, o.jsx)(ap, { shouldLoadVideo: b, isReducedMotion: r }),
                        }),
                        (0, o.jsx)("div", {
                            className: aD.qc,
                            ref: F.ref,
                            children: (0, o.jsx)(G.L, {
                                innerRef: s,
                                onChange: (e) => p(e),
                                threshold: 0.1,
                                active: !0,
                                children: (0, o.jsx)(nz, { innerRef: s }),
                            }),
                        }),
                        (0, o.jsx)("div", { className: aD.aC, ref: V.ref, children: (0, o.jsx)(ay.A, {}) }),
                    ],
                }),
                (0, o.jsx)(G.L, {
                    innerRef: a,
                    onChange: (e) => {
                        e &&
                            !f &&
                            (U.default.track(eN.HAw.PREMIUM_MARKETING_SURFACE_REACHED_BOTTOM, { location_stack: y }),
                            N(!0));
                    },
                    children: (0, o.jsx)("div", { ref: a, className: aD._Z }),
                }),
                (0, o.jsx)(n1, { ref: l }),
                (0, o.jsx)(nJ, { isVisible: !c && !h && b, subscriptionTier: R }),
                (0, o.jsx)(nX, { className: aD.MF }),
            ],
        });
    return (0, o.jsx)(ep.N, {
        theme: aP.NJ.DARK,
        children: (e) => (0, o.jsx)(w.Gt, { className: m()(aD.XG, e), ref: t, children: W }),
    });
};
var aO = i(862482),
    aU = i(300349),
    ak = i(106512),
    aL = i(662367),
    aG = i(374403),
    aw = i(396375),
    aB = i(900797),
    aH = i(847374),
    aF = i(614268);
function aV(e) {
    let { className: t } = e;
    return (0, o.jsx)("div", {
        className: m()(aF.i, t),
        children: (0, o.jsx)(ef.E, { type: "early_access", variant: "premium" }),
    });
}
var aW = i(536071);
let az = "/assets/5b4fec8511c3676a.svg",
    aK = "/assets/0838bda6ecd20d91.svg";
function aY(e, t, i) {
    return (0, st.M)(e) ? t : i;
}
var aX = i(872461);
function aZ(e) {
    let { isShowingAll: t, onClick: i } = e;
    return (0, o.jsxs)(n2.D, {
        onClick: i,
        className: aX.customButton,
        children: [
            t ? ey.intl.string(ey.t.maZaN3) : ey.intl.string(ey.t["37C26f"]),
            t
                ? (0, o.jsx)(aB.ChevronSmallUpIcon, { size: "md", color: "currentColor", className: aX.arrow })
                : (0, o.jsx)(aH.ChevronSmallDownIcon, { size: "md", color: "currentColor", className: aX.arrow }),
        ],
    });
}
function aq(e) {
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
        x = (0, o.jsx)("img", { src: n, alt: "", className: m()(a, aX.perksCardArt) }),
        g = "settings" === d;
    return (0, o.jsx)(j.f5, {
        value: u,
        children: (0, o.jsxs)("div", {
            className: m()(aX.perkCard, s, { [aX.settingsCard]: g }),
            children: [
                r ? (0, o.jsx)(aW.A, { className: aX.perkCardNewBadge }) : null,
                c ? (0, o.jsx)(aV, { className: aX.perkCardEarlyAccessBadge }) : null,
                g
                    ? (0, o.jsx)(Z.B, {
                          direction: "horizontal",
                          align: "center",
                          justify: "center",
                          gap: 0,
                          padding: 24,
                          className: aX.settingsArt,
                          children: x,
                      })
                    : x,
                (0, o.jsxs)("div", {
                    className: g ? aX.settingsText : void 0,
                    children: [
                        (0, o.jsxs)(eW.D, {
                            variant: g ? "heading-sm/semibold" : "heading-lg/semibold",
                            className: aX.perkCardHeading,
                            children: [t, " ", l],
                        }),
                        (0, o.jsx)(q.E, {
                            variant: g ? "body-xs/normal" : "body-sm/normal",
                            color: g ? "text-muted" : void 0,
                            lineClamp: g ? 1 : void 0,
                            className: aX.perkCardDescription,
                            children: "function" == typeof i ? i(u) : i,
                        }),
                    ],
                }),
            ],
        }),
    });
}
let aJ = function (e) {
    let { className: t, isSubscriberNitroHome: i = !1 } = e,
        [s, n] = d.useState(!1),
        a = (function (e) {
            let { styles: t } = e,
                i = (0, si.Ay)(),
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
                    imageSource: aY(i, "/assets/42e77ef3b6c4c1bb.svg", "/assets/ab48ff2bd2dce6a1.svg"),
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
                    imageSource: aY(i, "/assets/dd2088e61de76ba7.svg", "/assets/62b63638a6645137.svg"),
                    imageClassName: t.longerMessagesImage,
                },
                moreGuilds: {
                    title: ey.intl.string(ey.t.Bv8Pfk),
                    description: ey.intl.string(ey.t.JMfaTU),
                    imageSource: aY(i, "/assets/587c08f512a71514.png", "/assets/3308a5a697922299.svg"),
                    imageClassName: t.moreGuildsImage,
                },
                moreGuildsAlt: {
                    title: ey.intl.string(ey.t.Bv8Pfk),
                    description: ey.intl.string(ey.t.JMfaTU),
                    imageSource: aY(i, "/assets/f1d357c6741d62c3.svg", "/assets/8568e72f2b535d2f.svg"),
                    imageClassName: t.moreGuildsAltImage,
                },
                soundboard: {
                    title: ey.intl.string(ey.t["lGcW+c"]),
                    description: ey.intl.string(ey.t["/fDyO+"]),
                    imageSource: aY(i, "/assets/bd6751720573fb38.svg", "/assets/c292e42489e70696.svg"),
                    imageClassName: t.soundboardImage,
                },
                stickers: {
                    title: ey.intl.string(ey.t["1c+xwT"]),
                    description: ey.intl.string(ey.t.hJG8ZN),
                    imageSource: aY(i, aK, az),
                    imageClassName: t.stickersImage,
                },
                stickersBurst: {
                    title: ey.intl.string(ey.t.tzdIwI),
                    description: ey.intl.string(ey.t.hJG8ZN),
                    imageSource: aY(i, aK, az),
                    imageClassName: t.stickersImage,
                },
                stickersPremiumPerk: {
                    title: ey.intl.string(ey.t.tzdIwI),
                    description: ey.intl.string(ey.t.hJG8ZN),
                    imageSource: aY(i, aK, az),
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
                    imageSource: aY(i, "/assets/99b308eabe7fcfd2.svg", "/assets/fa48f6b36050a179.svg"),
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
                    imageSource: aY(i, s7, s5),
                    imageClassName: t.videoBackgroundImage,
                },
            };
        })({ styles: aX }),
        l = (0, e9.bG)([ee.Ay], () => ee.Ay.useReducedMotion),
        { analyticsLocations: r } = (0, j.Ay)();
    return (0, o.jsxs)("div", {
        className: m()(aX.perksContainer, t, {
            [aX.partiallyHidden]: i && !s,
            [aX.subscriberNitroHome]: i,
            [aX.reducedMotion]: l,
        }),
        children: [
            (0, o.jsx)(eW.D, {
                variant: "heading-xxl/semibold",
                className: aX.perksTitle,
                children: i ? ey.intl.string(ey.t.QX14gI) : ey.intl.string(ey.t.RGadQR),
            }),
            (0, o.jsx)("div", {
                className: m()(aX.perkCardContainer, { [aX.perkCardContainerExpanded]: s }),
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
                    return null != t && (0, o.jsx)(aq, { ...t }, e);
                }),
            }),
            i &&
                (0, o.jsxs)(o.Fragment, {
                    children: [
                        (0, o.jsx)("div", {
                            className: m()({ [aX.sizeGizmo]: !s, [aX.sizeGizmoExpanded]: s }),
                            children: (0, o.jsx)(aZ, {
                                onClick: function () {
                                    (U.default.track(eN.HAw.PREMIUM_MARKETING_PERKS_SEE_ALL_CLICKED, {
                                        location_stack: r,
                                        was_expanded: s,
                                    }),
                                        n(!s));
                                },
                                isShowingAll: s,
                            }),
                        }),
                        (0, o.jsx)("div", { className: m()(aX.cover, { [aX.hidden]: s }) }),
                    ],
                }),
        ],
    });
};
var aQ = i(615939);
let a$ = d.memo(function (e) {
    let { className: t } = e,
        i = [
            {
                id: ia.MORE_EMOJIS_CARD_ID,
                title: ey.intl.string(ey.t["R2IV/Q"]),
                description: ey.intl.string(ey.t.DRMecB),
                imageSource: i$.A,
            },
            {
                id: ia.HD_VIDEO_CARD_ID,
                title: ey.intl.string(ey.t["/mQ5gg"]),
                description: ey.intl.string(ey.t["7WwAXh"]),
                imageSource: iJ.A,
            },
            {
                id: ia.LARGE_UPLOADS_CARD_ID,
                title: ey.intl.string(ey.t.nL1WZV),
                description: (0, sn.M6)({
                    legacyCopy: ey.intl.formatToPlainString(ey.t.k8LC1w, { maxSizeMb: 500 }),
                    rolloutCopy: ey.intl.formatToPlainString(ey.t.teOTfv, {
                        maxFileSize: (0, er.EJ)(tE.PremiumTypes.TIER_2, { useSpace: !1 }),
                    }),
                }),
                imageSource: aQ.A,
            },
            {
                id: ia.PROFILES_CARD_ID,
                title: ey.intl.string(ey.t.KcyDwF),
                description: ey.intl.string(ey.t.Mt3U1W),
                imageSource: iZ,
            },
        ];
    return (0, o.jsxs)(Z.B, {
        gap: 16,
        className: m()(aX.settingsPerks, t),
        children: [
            (0, o.jsx)(eW.D, { variant: "heading-xl/semibold", children: ey.intl.string(ey.t.q1u7nQ) }),
            (0, o.jsx)(eV.F, {
                children: (0, o.jsx)("div", {
                    className: aX.settingsGrid,
                    children: i.map((e) => (0, o.jsx)(aq, { ...e, variant: "settings" }, e.id)),
                }),
            }),
        ],
    });
});
var a0 = i(695366),
    a1 = i(370049);
let a2 = function (e) {
    let t,
        i,
        { premiumSubscription: s, className: n, textColor: a } = e,
        l = (0, nM.ar)();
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
            className: m()(a1.kL, n, { [a1.He]: l }),
            type: it.Z.Types.CUSTOM,
            children: [
                (0, o.jsx)(a0.CircleErrorIcon, {
                    size: "custom",
                    width: 20,
                    height: 20,
                    color: "currentColor",
                    className: m()(a1.Kk, { [a1.Pt]: l }),
                }),
                (0, o.jsx)(q.E, {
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
var a3 = i(978836);
let a6 = function (e) {
    let { lifted: t = !1 } = e;
    return (0, o.jsxs)("svg", {
        width: "100%",
        height: "793px",
        viewBox: "0 0 2338 793",
        fill: "none",
        xmlns: "http://www.w3.org/2000/svg",
        preserveAspectRatio: "none",
        className: m()(a3.zr, { [a3.N]: t }),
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
                        (0, o.jsx)("stop", { className: a3.eq }),
                        (0, o.jsx)("stop", { offset: "0.339235", className: a3.l_ }),
                        (0, o.jsx)("stop", { offset: "0.492065", className: a3.sM }),
                        (0, o.jsx)("stop", { offset: "0.823236", className: a3.zi }),
                        (0, o.jsx)("stop", { offset: "0.899558", className: a3.s1 }),
                    ],
                }),
            }),
        ],
    });
};
var a8 = i(194509),
    a7 = i(317587);
let a5 = function (e) {
    let { isVisible: t, subscriptionTier: i, isApplicationHome: s, isEligibleForBogoPromotion: n } = e,
        a = (0, tt.z)({
            transform: t ? "translateY(-100%)" : "translateY(0%)",
            opacity: +!!t,
            config: { tension: 120, friction: 12 },
        }),
        l = { section: eN.JJy.MARKETING_FLOATING_CTA },
        r = (0, si.Ay)(),
        c = (0, nK.M)(r);
    return (0, o.jsx)(te.animated.div, {
        className: m()(a7.iE, { [a7.H8]: s, [a7.q4]: !t }),
        style: a,
        children: (0, o.jsxs)("div", {
            className: s ? a7.zW : a7.iJ,
            children: [
                (0, o.jsx)(aw.A, {
                    color: c ? aO.XD.BRAND_INVERTED : void 0,
                    className: m()(a7.x6, { [a7.Ph]: c }),
                    subscriptionTier: i,
                    premiumModalAnalyticsLocation: l,
                    isPersistentCTA: !0,
                    hasActivePromotion: n,
                    shinyButtonClassName: c ? void 0 : a7.PJ,
                }),
                (0, o.jsx)(a8.A, { className: a7.x6, premiumModalAnalyticsLocation: l }),
            ],
        }),
    });
};
var a9 = i(386564);
function a4(e) {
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
            ? (0, o.jsx)(aw.A, {
                  color: l ? aO.XD.BRAND_INVERTED : void 0,
                  className: m()(a9.x6, a9.Ph, n, { [a9.Sq]: t && a, [a9.MF]: a && !l }),
                  shinyButtonClassName: l ? void 0 : a9.PJ,
                  subscriptionTier: i,
                  hasActivePromotion: !0,
              })
            : (0, o.jsx)(aw.A, {
                  color: l || !a ? aO.XD.BRAND_INVERTED : void 0,
                  className: m()(a9.x6, a9.Ph, n, { [a9.Sq]: t && a, [a9.MF]: a && !l }),
                  subscriptionTier: i,
              }),
        d = t && a ? null : (0, o.jsx)(a8.A, { className: m()(a9.x6, n), color: a ? void 0 : aO.XD.WHITE });
    return (0, o.jsxs)("div", { className: m()(a9.UD, s), children: [c, " ", d] });
}
function le() {
    return (0, o.jsxs)(o.Fragment, {
        children: [
            (0, o.jsx)(aW.p, { className: a9.zd }),
            (0, o.jsx)(aW.p, { className: a9.G }),
            (0, o.jsx)(aW.p, { className: a9.zy }),
            (0, o.jsx)(aW.p, { className: a9.GX }),
        ],
    });
}
function lt(e) {
    let { variant: t = "body-lg/normal", withBottomMargin: i = !0, isApplicationHome: s } = e,
        n = aI();
    return (0, o.jsx)(q.E, {
        variant: t,
        color: s ? "text-subtle" : "text-overlay-light",
        className: m()(a9.h_, { [a9.If]: i, [a9.jn]: s }),
        children: ey.intl.format(ey.t.kt9wxs, { cheapestMonthlyPrice: n }),
    });
}
let li = function (e) {
    let { className: t, buttonClassName: i, subscriptionTier: s, isDarkMode: n, ref: a } = e,
        { analyticsLocations: l } = (0, j.Ay)(A.A.PREMIUM_MARKETING_HERO_CTA),
        r = (0, ec.QQ)(),
        c = (0, nM.ar)(),
        d = (0, nm.b)().length > 0,
        u = ey.intl.string(ey.t.YCZldK);
    return (0, o.jsx)(j.f5, {
        value: l,
        children: (0, o.jsxs)("div", {
            ref: a,
            className: m()(a9.kL, t, { [a9.V1]: !c, [a9.Q4]: !c && d }),
            "data-testid": "v2-marketing-page-hero-header",
            children: [
                (0, o.jsxs)("div", {
                    className: c ? a9.I6 : a9.G1,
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
                                  className: a9.DF,
                                  children: (0, o.jsx)(ab.A, { textColor: "text-overlay-light", smallerText: !c }),
                              })
                            : (0, o.jsx)(lt, {}),
                        r
                            ? (0, o.jsx)("div", {
                                  className: a9.UD,
                                  children: (0, o.jsx)(a8.A, { className: m()(a9.x6, i), color: aO.XD.WHITE }),
                              })
                            : (0, o.jsx)(a4, {
                                  subscriptionTier: s,
                                  inOfferExperience: c,
                                  buttonClassName: i,
                                  isDarkMode: n,
                              }),
                        d && (0, o.jsx)(lt, { variant: "body-md/normal", withBottomMargin: !1 }),
                    ],
                }),
                !c && (0, o.jsx)(le, {}),
            ],
        }),
    });
};
var ls = i(403227),
    ln = i(367740),
    la = i(377770);
function ll(e) {
    let { inOfferExperience: t } = e;
    return t ? (0, o.jsx)(a6, { lifted: t }) : null;
}
let lr = () => {
        let { enabled: e } = aU.A.useConfig({ location: "PremiumMarketingHomeSettingsPage" });
        (0, _.P)(v);
        let t = d.useRef(null),
            i = d.useRef(null),
            s = d.useRef(null),
            n = (0, si.Ay)(),
            a = (0, st.M)(n),
            [l, r] = d.useState(!1),
            [c, u] = d.useState(!1),
            [x, h] = d.useState(!1),
            p = !l && !c,
            [f, N] = d.useState(!1),
            b = (0, g.bG)([O.A], () => O.A.getPremiumTypeSubscription()),
            E = null != b ? (0, er.EL)(b) : null,
            T = null != E ? er.Ay.getSkuIdForPlan(E.planId) : null,
            I = null !== T && T !== tE.pe.TIER_2 ? tE.pe.TIER_2 : null,
            C = (0, em.V)(),
            R = C?.subscriptionTrial?.skuId,
            y = (0, nM.ar)(),
            S = !e && y,
            P = (0, g.bG)([tK.A], () => {
                let e = tK.A.getMarketingComponentBySurface(Y.oW.BILLING_SETTINGS_NITRO_GIFT_BANNER);
                return null == e ? null : e.surface;
            }),
            D = (0, aG.Q)(),
            { analyticsLocations: M } = (0, j.Ay)(A.A.PREMIUM_MARKETING);
        d.useEffect(() => {
            N(!0);
        }, []);
        let k = e
            ? (0, o.jsx)("div", {
                  className: la.OE,
                  children: (0, o.jsx)(G.L, {
                      innerRef: t,
                      onChange: u,
                      threshold: 0.1,
                      active: !0,
                      children: (0, o.jsx)(nz, { innerRef: t, variant: "settings" }),
                  }),
              })
            : (0, o.jsx)("div", {
                  className: la.dY,
                  children: (0, o.jsx)(G.L, {
                      innerRef: t,
                      onChange: (e) => u(e),
                      threshold: 0.1,
                      active: !0,
                      children: (0, o.jsx)(np.qu, {
                          innerRef: t,
                          tier0CTAButton: (0, o.jsx)(aw.A, {
                              showIcon: !1,
                              subscriptionTier: tE.pe.TIER_0,
                              className: ln.Ph,
                              look: aO.pR.OUTLINED,
                              color: aO.XD.WHITE,
                              buttonShineClassName: ln.Qr,
                          }),
                          tier2CTAButton:
                              R === tE.pe.TIER_0
                                  ? (0, o.jsx)(aw.A, {
                                        showIcon: !1,
                                        subscriptionTier: tE.pe.TIER_2,
                                        className: ln.Ph,
                                        look: aO.pR.OUTLINED,
                                        color: aO.XD.WHITE,
                                        buttonShineClassName: ln.Qr,
                                    })
                                  : (0, o.jsx)(aw.A, {
                                        color: aO.XD.BRAND_INVERTED,
                                        showIcon: !1,
                                        subscriptionTier: tE.pe.TIER_2,
                                        className: ln.Ph,
                                        textOptions: { textClassName: ln.Ac },
                                        buttonShineClassName: ln.Qr,
                                    }),
                      }),
                  }),
              });
        return (0, o.jsxs)("div", {
            className: m()(la.kL, { [la.N4]: e }),
            "data-cy": "tier-0-marketing-page",
            children: [
                (0, o.jsx)(a2, {
                    premiumSubscription: b,
                    textColor: e ? "text-default" : void 0,
                    className: m()(la.R3, { [la.aZ]: y }),
                }),
                S &&
                    (0, o.jsxs)("div", {
                        className: la.n1,
                        children: [
                            (0, o.jsx)(ll, { inOfferExperience: y }),
                            (0, o.jsx)(t6.l, {
                                className: la.ij,
                                size: "md",
                                location: A.A.PREMIUM_WISHLIST_SETTINGS_HERO,
                                forceDarkTheme: !0,
                            }),
                        ],
                    }),
                (0, o.jsxs)("div", {
                    className: m()({ [la.V1]: !S }),
                    children: [
                        null != P && (0, o.jsx)(ak.m, { className: la.w$, config: P }),
                        (0, o.jsxs)("div", {
                            className: la.iS,
                            children: [
                                !S &&
                                    (0, o.jsx)(t6.l, {
                                        className: la.ij,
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
                                        ? (0, o.jsx)(a_, { ref: i, subscriptionTier: I, variant: "settings" })
                                        : (0, o.jsx)(li, {
                                              ref: i,
                                              subscriptionTier: I,
                                              className: m()({ [la.p7]: y, [la.Pw]: y, [la.Cv]: null != b }),
                                              isDarkMode: a,
                                          }),
                                }),
                            ],
                        }),
                    ],
                }),
                null != D && (0, o.jsx)("div", { className: la.Ol, children: (0, o.jsx)(aL.I, { component: D }) }),
                k,
                e ? (0, o.jsx)(a$, { className: la.OE }) : (0, o.jsx)(aJ, { className: la.B_ }),
                (0, o.jsx)("div", {
                    className: la.aC,
                    children: e
                        ? (0, o.jsx)(ay.A, { variant: "settings" })
                        : (0, o.jsx)(ls.A, { className: la.JQ, hideCTAs: !0 }),
                }),
                (0, o.jsx)("div", { className: la.hz }),
                e
                    ? (0, o.jsx)(nJ, { isVisible: p && f, subscriptionTier: I, variant: "settings" })
                    : (0, o.jsx)(a5, { isVisible: p && f, subscriptionTier: I, isApplicationHome: !1 }),
                (0, o.jsx)(G.L, {
                    innerRef: s,
                    onChange: (e) => {
                        e &&
                            !x &&
                            (U.default.track(eN.HAw.PREMIUM_MARKETING_SURFACE_REACHED_BOTTOM, { location_stack: M }),
                            h(!0));
                    },
                    children: (0, o.jsx)("div", { ref: s, className: la._Z }),
                }),
                (0, o.jsx)("img", {
                    src: nd,
                    className: la.Kw,
                    width: 112,
                    height: 85,
                    alt: ey.intl.string(ey.t.X4IxWL),
                }),
            ],
        });
    },
    lc = function (e) {
        let { entrypoint: t } = e,
            i = (0, em.V)(),
            s = (0, eu.O)(),
            n = (0, ng.NF)({ trialOffer: i }),
            a = (0, ng.Tp)(),
            l = (0, g.bG)([nx.A], () => nx.A.getReminderStateId());
        switch (
            (d.useEffect(() => {
                (!0 === n && (0, ng.QG)(), !0 === a && (0, ng.ne)(l), (null != i || null != s) && (0, L.u1)(i, s));
            }, [i, s, n, a, l]),
            t)
        ) {
            case tE.tU.UserSettings:
                return (0, o.jsx)(lr, {});
            case tE.tU.ApplicationStoreHome:
                return (0, o.jsx)(aM, {});
            default:
                return null;
        }
    };
var lo = i(531296);
let ld = function (e) {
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
        H = (0, k.YE)(r, tE.PremiumTypes.TIER_2);
    ((0, nm.b)(),
        d.useEffect(() => {
            !(async function () {
                let e = Date.now();
                (await Promise.all([b.hP(), b.$o(), (0, p.zS)(null, null, eN.tF5.DISCOVERY)]),
                    (B.current = Date.now() - e),
                    w(!1));
            })();
        }, []),
        d.useEffect(() => {
            G ||
                U.default.track(eN.HAw.PREMIUM_MARKETING_PAGE_VIEWED, {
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
                (0, S.bG)(eN.BVt.APPLICATION_STORE),
                (0, y.A)({ subscriptionTier: i, analyticsLocations: n }));
        }, [W, F.search, n]));
    let Y = (0, g.bG)([P.A], () => P.A.enabled),
        X = t === tE.tU.ApplicationStoreHome,
        Z = Y
            ? (0, o.jsx)(f.A, {})
            : i
              ? (0, o.jsx)(I.uK, {})
              : X && H
                ? (0, o.jsx)(j.f5, { value: n, children: (0, o.jsx)(nu, { userId: c }) })
                : z
                  ? null
                  : (0, o.jsx)("div", { className: m()(lo.kL, lo.Lq), children: (0, o.jsx)(h.y, {}) });
    return null != Z
        ? !Y && !i && X && H
            ? Z
            : (0, o.jsxs)(o.Fragment, { children: [X && (0, o.jsx)(N.A, {}), Z] })
        : (0, o.jsx)(j.f5, { value: n, children: (0, o.jsx)(lc, { entrypoint: t }) });
};
