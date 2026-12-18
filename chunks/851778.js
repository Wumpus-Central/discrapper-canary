(n.d(t, { A: () => lL }), n(323874), n(14289), n(35956), n(205816));
var i,
    s,
    a,
    l,
    r,
    c = n(477900),
    o = n(582128),
    d = n(503698),
    u = n.n(d),
    m = n(806163),
    x = n(855986),
    g = n(289873),
    h = n(73825),
    f = n(369143),
    p = n(107834),
    N = n(793574),
    A = n(688810),
    b = n(669815),
    j = n(86379),
    E = n(160946),
    C = n(500597),
    T = n(840251),
    I = n(688151);
let R = new T.E([], I.$G.OPEN_NITRO, { location: "open nitro tab/settings" });
var v = n(611924),
    _ = n(778705),
    y = n(976860),
    P = n(351906),
    S = n(287809),
    D = n(295405),
    M = n(166403),
    O = n(129230),
    k = n(474090),
    U = n(694080),
    L = n(831259),
    w = n(516521),
    G = n(961250),
    B = n(622886),
    H = n(851767),
    V = n(917445),
    F = n(131168),
    W = n(511484),
    z = n(175020),
    K = n(517352),
    X = n(192308),
    Y = n(331322),
    q = n(834730),
    Z = n(403581),
    J = n(43990),
    Q = n(502572),
    $ = n(775602),
    ee = n(366999),
    et = n(531260),
    en = n(780964),
    ei = n(766075),
    es = n(786300),
    ea = n(975571),
    el = n(927578),
    er = n(89366),
    ec = n(881489),
    eo = n(620295),
    ed = n(423814),
    eu = n(77528),
    em = n(641436),
    ex = n(172218);
function eg() {
    let e = !(arguments.length > 0) || void 0 === arguments[0] || arguments[0],
        [t, n] = (0, o.useState)(1),
        i = (0, o.useMemo)(() => ({ threshold: Array.from({ length: 101 }, (e, t) => t / 100) }), []);
    return {
        visibilityPercentageRef: (0, ex.B)(
            (e) => {
                n(e.intersectionRatio);
            },
            i,
            e,
        ),
        visibilityPercentage: t,
    };
}
var eh = n(821609),
    ef = n(805251),
    ep = n(652215);
function eN(e) {
    let { text: t } = e;
    return (0, c.jsx)(eh.N, {
        theme: ep.NJ8.DARK,
        disableAdaptiveTheme: !0,
        children: (e) =>
            (0, c.jsx)(Y.B, {
                direction: "horizontal",
                fullWidth: !1,
                className: e,
                children: (0, c.jsx)(ef.E, { type: { text: t }, variant: "inverted" }),
            }),
    });
}
var eA = n(287763);
let eb = function (e) {
    let { text: t } = e;
    return (0, c.jsx)("div", {
        className: eA.i,
        children: (0, c.jsx)(q.E, { variant: "body-sm/semibold", color: "text-overlay-light", children: t }),
    });
};
var ej = n(371764),
    eE = n(103411),
    eC = n(65470),
    eT = n(792656),
    eI = n(536637),
    eR = n.n(eI),
    ev = n(496431),
    e_ = n(146587),
    ey = n(850292);
let eP = function (e) {
    let { expiresAt: t, className: n, digitTextVariant: i = "body-md/medium" } = e,
        s = (0, ev.A)(eR()(t).toDate(), 1e3);
    if (null == s) return null;
    let { days: a, hours: l, minutes: r, seconds: o } = s,
        d = [
            { unitValue: a, unitType: "days" },
            { unitValue: l, unitType: "hours" },
            { unitValue: r, unitType: "minutes" },
            { unitValue: o, unitType: "seconds" },
        ];
    return (0, c.jsxs)("div", {
        className: u()(ey.Xl, n, { [ey.a3]: "body-lg/semibold" === i }),
        children: [
            (0, c.jsx)(q.E, {
                variant: "body-sm/semibold",
                color: "text-strong",
                children: e_.intl.string(e_.t["/ARFVE"]),
            }),
            (0, c.jsx)("div", {
                className: ey.$R,
                children: d.map((e, t) =>
                    (function (e, t, n) {
                        let i,
                            [s, a] = 1 === (i = e.unitValue.toString()).length ? ["0", i[0]] : [i[0], i[1]];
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
                                                            variant: n,
                                                            color: "text-strong",
                                                            children: s,
                                                        }),
                                                    }),
                                                    (0, c.jsx)("div", {
                                                        className: ey.B2,
                                                        children: (0, c.jsx)(q.E, {
                                                            variant: n,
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
                    })(e, t === d.length - 1, i),
                ),
            }),
        ],
    });
};
var eS = n(473702),
    eD = n(778712),
    eM = n(97808),
    eO = n(609425),
    ek = n(922301),
    eU = n(16371),
    eL = n(73392),
    ew = n(854627),
    eG = n(427262),
    eB = n(501803),
    eH = n(824994),
    eV = n(750656),
    eF = n(938767);
function eW() {
    let e = (0, x.bG)([S.default], () => S.default.getCurrentUser()),
        t = (0, eO.A)(),
        {
            previewStyles: n,
            previewChangeCount: i,
            previewEnabled: s,
            handlers: a,
        } = (function () {
            let e = (0, eH.W)({ location: "useHoldToPreviewDisplayNameStyles" }),
                [t, n] = o.useState(!1),
                [i, s] = o.useState(null),
                a = o.useRef(null),
                l = o.useCallback(() => {
                    let e = a.current;
                    ((a.current = null),
                        null != e &&
                            e.element.hasPointerCapture(e.pointerId) &&
                            e.element.releasePointerCapture(e.pointerId),
                        n(!1),
                        s(null));
                }, []);
            o.useEffect(() => l, [l]);
            let r = e && t;
            (o.useEffect(() => {
                let e;
                if (!r) return;
                let t = () => s((e) => ({ styles: (0, eB.gN)(eV.rA, eV.re), changeCount: (e?.changeCount ?? 0) + 1 })),
                    n = window.setTimeout(() => {
                        (t(), (e = window.setInterval(t, 500)));
                    }, 150);
                return () => {
                    (window.clearTimeout(n), window.clearInterval(e));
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
                                n(!0));
                        },
                        onPointerUp: e,
                        onPointerCancel: e,
                        onLostPointerCapture: e,
                        onContextMenu: l,
                    };
                }, [l]),
                d = r ? i : null;
            return {
                previewStyles: d?.styles ?? null,
                previewChangeCount: d?.changeCount ?? 0,
                previewEnabled: e,
                handlers: c,
            };
        })(),
        l = n ?? t,
        r = "" === (0, eL.a)({ displayNameStyles: l }),
        { avatarSrc: d, avatarDecorationSrc: m, eventHandlers: g } = (0, ew.A)({ userId: e?.id, size: eD._3.SIZE_56 });
    if (null == e) return null;
    let h = (0, eG.mG)(e),
        f = (0, c.jsx)(eU.A, { userName: h, displayNameStyles: l, effectDisplayType: ek.G.ANIMATED, loop: !0 });
    return (0, c.jsxs)("div", {
        className: eF.kL,
        children: [
            (0, c.jsx)("div", {
                className: eF.my,
                children: (0, c.jsx)(eM.eu, {
                    src: d,
                    avatarDecoration: m,
                    size: eD._3.SIZE_56,
                    "aria-label": h,
                    ...g,
                }),
            }),
            (0, c.jsx)("div", {
                className: u()(eF.QC, { [eF.e8]: null != l, [eF.ZV]: r, [eF.f6]: s, [eF.V_]: null != n }),
                ...a,
                children:
                    null != n
                        ? (0, c.jsx)("div", { className: u()(eF.$p, i % 2 == 0 ? eF.Py : eF.A$), children: f }, i)
                        : f,
            }),
        ],
    });
}
var ez = n(707554),
    eK = n(534514);
let eX = function (e) {
    let { className: t, color: n = "text-strong", variant: i = "nitro-lg", children: s } = e;
    return (0, c.jsx)(ez.F, {
        forceLevel: 1,
        children: (0, c.jsx)(eK.D, { className: t, variant: i, color: n, children: s }),
    });
};
var eY = n(969935),
    eq = n(132506),
    eZ = n(610709),
    eJ = n(478016),
    eQ = n(318254),
    e$ = n(646514),
    e0 = n(626031),
    e1 = n(197630);
n(232198);
var e2 = n(957457);
function e3(e) {
    let { nRewardsGranted: t, referralRewardType: n, className: i } = e;
    return t < 1
        ? null
        : n === e1.xb.ORBS
          ? (0, c.jsx)(e6, { nRewardsGranted: t, className: i })
          : n === e1.xb.DISCOUNT
            ? (0, c.jsx)(e5, { nRewardsGranted: t, className: i })
            : null;
}
function e6(e) {
    let { nRewardsGranted: t, className: n } = e,
        i = 5e3 * t,
        [s, a] = o.useState(0);
    return (
        o.useEffect(() => {
            a(i);
        }, [i]),
        (0, c.jsxs)(Y.B, {
            direction: "horizontal",
            align: "center",
            gap: 0,
            fullWidth: !1,
            className: n,
            children: [
                (0, c.jsxs)("div", {
                    className: e2.u,
                    "aria-label": String(i),
                    children: [
                        (0, c.jsx)(eQ.OrbsIcon, { size: "xs", color: e$.A.colors.INTERACTIVE_TEXT_ACTIVE }),
                        (0, c.jsx)(e0.t, {
                            value: s,
                            onValueChange: ep.tEg,
                            onValueReached: ep.tEg,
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
    let { nRewardsGranted: t, className: n } = e;
    return (0, c.jsxs)(Y.B, {
        direction: "horizontal",
        align: "center",
        gap: 4,
        fullWidth: !1,
        className: n,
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
var e8 = n(303682),
    e7 = n(758836),
    e9 = n(558992);
function e4(e) {
    let { className: t } = e,
        {
            referralSentUsers: n,
            nReferralsSent: i,
            hasEligibleFriends: s,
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
                    nReferralsSent: i,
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
                            children: (0, c.jsx)(ef.E, { type: "beta", variant: "expressive" }),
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
                                  (0, c.jsx)(eZ.ZP, { referralSentUsers: n }),
                                  (0, c.jsx)(e3, { nRewardsGranted: o.numRewardGranted, referralRewardType: m }),
                              ],
                          })
                        : (0, c.jsx)(eZ.ZP, { referralSentUsers: n, className: e9.t7 }),
                ],
            }),
            (0, c.jsx)(J.$, {
                variant: "primary",
                disabled: !g && (!1 === s || !0 === a),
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
var te = n(164636),
    tt = n(676279),
    tn = n(156150),
    ti = n(717421),
    ts = n(396583),
    ta = (((i = {}).SINE = "sine"), (i.COSINE = "cosine"), i),
    tl = (((s = {}).UP = "up"), (s.DOWN = "down"), s);
let tr = (e) => {
    let {
            blurAnimationData: t,
            scaleAnimationData: n,
            yAxisAnimationData: i,
            parallaxAnimationData: s,
            animateXAxisWiggle: a = !1,
            isMotionReduced: l = !1,
            animationSpeedScale: r = 1,
            children: d,
        } = e,
        u = (0, ti.z)(
            null != i ? { from: { y: 0 }, to: { y: 1 }, config: { duration: i.duration * r }, loop: !0 } : { y: 0 },
        ),
        m = i?.path === "sine" ? Math.sin : Math.cos,
        [x, g] = (0, o.useState)(1),
        h = (0, ti.z)(
            null != n
                ? {
                      from: { scale: x > 0 ? n.startScale : n.endScale },
                      to: { scale: x > 0 ? n.endScale : n.startScale },
                      config: { duration: n.duration * r },
                      onRest: () => g((e) => -1 * e),
                  }
                : { scale: 1 },
        ),
        [f, p] = (0, o.useState)(1),
        N = (0, ti.z)(
            null != t
                ? {
                      from: { blur: f > 0 ? t.startBlurRadius : t.endBlurRadius },
                      to: { blur: f > 0 ? t.endBlurRadius : t.startBlurRadius },
                      config: { duration: t.duration * r },
                      onRest: () => p((e) => -1 * e),
                  }
                : { blur: 0 },
        ),
        A = (0, o.useMemo)(() => Math.round((750 + (200 * Math.random() - 100)) * r), [r]),
        [b, j] = (0, o.useState)(0),
        [E, C] = (0, o.useState)(1),
        T = (0, ti.z)({ xOffset: b, config: { tension: 10, friction: 10, duration: A } });
    return ((0, ts.A)(() => {
        (j(E * (0.5 * Math.random() * 5 + 2.5)), C((e) => -1 * e));
    }, A),
    l)
        ? d
        : (0, c.jsx)(tn.animated.div, {
              style: {
                  transform: u.y?.to((e) => {
                      if (null == i) return "translateY(0px)";
                      let t = m(e * Math.PI * 2) * i.range,
                          n = 0;
                      if (null != s) {
                          let e = s.range * (1 - s.containerVisibilityPercentage);
                          n = "up" === s.pathDirection ? -e : e;
                      }
                      return `translateY(${t + n}px)`;
                  }),
                  translateX: a ? T.xOffset.to((e) => `${e}px`) : 0,
                  scale: h.scale,
                  filter: N.blur?.to((e) => `blur(${e}px)`),
                  opacity: null != s && s.changeOpacity ? s.containerVisibilityPercentage : 1,
              },
              children: d,
          });
};
var tc = n(382168);
let to = function (e) {
    let {
        isMotionReduced: t,
        containerVisibilityPercentage: n,
        boltContainerClassName: i,
        carContainerClassName: s,
        hammerContainerClassName: a,
        keyContainerClassName: l,
        starContainerClassName: r,
        boltAssetClassName: o,
        carAssetClassName: d,
        hammerAssetClassName: m,
        keyAssetClassName: x,
        starAssetClassName: g,
        animationSpeedScale: h = 1,
        blurScale: f = 1,
        animateStar: p = !0,
    } = e;
    return (0, c.jsxs)(c.Fragment, {
        children: [
            null != i &&
                (0, c.jsx)("div", {
                    className: u()(tc.nJ, i),
                    children: (0, c.jsx)(tr, {
                        blurAnimationData: { startBlurRadius: 10 * f, endBlurRadius: 0, duration: 3e3 },
                        scaleAnimationData: { startScale: 0.85, endScale: 1, duration: 3e3 },
                        yAxisAnimationData: { range: 15, duration: 6e3, path: ta.COSINE },
                        parallaxAnimationData:
                            null != n
                                ? {
                                      pathDirection: tl.UP,
                                      range: 125,
                                      containerVisibilityPercentage: n,
                                      changeOpacity: !0,
                                  }
                                : void 0,
                        animateXAxisWiggle: !0,
                        isMotionReduced: t,
                        animationSpeedScale: h,
                        children: (0, c.jsx)("img", {
                            src: "https://cdn.discordapp.com/assets/content/ae5638c61a572593c6b03b92e80d3846e0cfe7a9e893f3faf05aecd670a4017d.png",
                            className: o,
                            alt: "",
                        }),
                    }),
                }),
            null != s &&
                (0, c.jsx)("div", {
                    className: u()(tc.IN, s),
                    children: (0, c.jsx)(tr, {
                        yAxisAnimationData: { range: 15, duration: 6e3, path: ta.COSINE },
                        parallaxAnimationData:
                            null != n
                                ? {
                                      pathDirection: tl.DOWN,
                                      range: 50,
                                      containerVisibilityPercentage: n,
                                      changeOpacity: !0,
                                  }
                                : void 0,
                        animateXAxisWiggle: !0,
                        isMotionReduced: t,
                        animationSpeedScale: h,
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
                            null != n
                                ? {
                                      pathDirection: tl.DOWN,
                                      range: 120,
                                      containerVisibilityPercentage: n,
                                      changeOpacity: !0,
                                  }
                                : void 0,
                        animateXAxisWiggle: !0,
                        isMotionReduced: t,
                        animationSpeedScale: h,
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
                        blurAnimationData: { startBlurRadius: 5 * f, endBlurRadius: 0, duration: 4e3 },
                        scaleAnimationData: { startScale: 0.85, endScale: 1, duration: 4e3 },
                        yAxisAnimationData: { range: 15, duration: 6e3, path: ta.SINE },
                        parallaxAnimationData:
                            null != n
                                ? {
                                      pathDirection: tl.UP,
                                      range: 200,
                                      containerVisibilityPercentage: n,
                                      changeOpacity: !0,
                                  }
                                : void 0,
                        animateXAxisWiggle: !0,
                        isMotionReduced: t,
                        animationSpeedScale: h,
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
                        blurAnimationData: { startBlurRadius: 0, endBlurRadius: 2 * f, duration: 3e3 },
                        scaleAnimationData: { startScale: 1, endScale: 0.85, duration: 3e3 },
                        yAxisAnimationData: { range: 20, duration: 4e3, path: ta.COSINE },
                        parallaxAnimationData:
                            null != n
                                ? {
                                      pathDirection: tl.UP,
                                      range: 50,
                                      containerVisibilityPercentage: n,
                                      changeOpacity: !0,
                                  }
                                : void 0,
                        animateXAxisWiggle: !0,
                        isMotionReduced: t || !p,
                        animationSpeedScale: h,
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
var td = n(607470),
    tu = n(785296);
let tm =
        "https://cdn.discordapp.com/assets/content/a3e8e17987398023e2afd61ec5078a9bce18b2832f2f1775a1ba3c033ce13270.webm",
    tx = function (e) {
        let {
                supportHEVCAlpha: t,
                isMotionReduced: n,
                containerVisibilityPercentage: i,
                containerClassName: s,
                assetClassName: a,
                animationSpeedScale: l = 1,
                variant: r = "default",
            } = e,
            o = "settings" === r;
        return n || o
            ? (0, c.jsx)("div", {
                  className: s,
                  children: (0, c.jsx)("img", {
                      src: o
                          ? tu.A
                          : "https://cdn.discordapp.com/assets/content/46e72137fc3631c8024b00c33dbab5cf45740d4ab35f77bd96517830e727d0c5.png",
                      alt: "",
                      className: a,
                  }),
              })
            : (0, c.jsx)("div", {
                  className: s,
                  children: (0, c.jsx)(tr, {
                      scaleAnimationData: { startScale: 0.9, endScale: 1, duration: 3e3 },
                      yAxisAnimationData: { range: 20, duration: 4e3, path: ta.SINE },
                      parallaxAnimationData: {
                          pathDirection: tl.UP,
                          range: 200,
                          containerVisibilityPercentage: i,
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
                flyingWumpusContainerClassName: n,
                flyingWumpusAssetClassName: i,
                boltContainerClassName: s,
                carContainerClassName: a,
                hammerContainerClassName: l,
                keyContainerClassName: r,
                starContainerClassName: o,
                boltAssetClassName: d,
                carAssetClassName: u,
                hammerAssetClassName: m,
                keyAssetClassName: x,
                starAssetClassName: g,
                animationSpeedScale: h = 1,
            } = e,
            f = (0, te.bG)([$.Ay], () => $.Ay.useReducedMotion),
            p = (0, tt.TM)();
        return (0, c.jsxs)(c.Fragment, {
            children: [
                (0, c.jsx)(tx, {
                    supportHEVCAlpha: p,
                    isMotionReduced: f,
                    containerVisibilityPercentage: t,
                    containerClassName: n,
                    assetClassName: i,
                    animationSpeedScale: h,
                }),
                (0, c.jsx)(to, {
                    isMotionReduced: f,
                    containerVisibilityPercentage: t,
                    boltContainerClassName: s,
                    carContainerClassName: a,
                    hammerContainerClassName: l,
                    keyContainerClassName: r,
                    starContainerClassName: o,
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
var th = n(942663);
let tf = function (e) {
    let { containerVisibilityPercentage: t, compact: n } = e;
    return (0, c.jsx)(tg, {
        containerVisibilityPercentage: t,
        flyingWumpusContainerClassName: u()(th.wG, n && th.Vx),
        flyingWumpusAssetClassName: u()(th.lu, n && th.ov),
        boltContainerClassName: u()(th.nJ, n && th.Wc),
        hammerContainerClassName: u()(th.Gj, n && th.XA),
        keyContainerClassName: u()(th.FV, n && th.oZ),
        starContainerClassName: u()(th.E1, n && th.LN),
        boltAssetClassName: u()(th.j7, n && th.QN),
        hammerAssetClassName: u()(th.Wv, n && th.B9),
        keyAssetClassName: u()(th.rs, n && th.I1),
        starAssetClassName: u()(th.OY, n && th.b$),
        animationSpeedScale: 1 / 0.7,
    });
};
var tp = (((a = {}).MORNING = "morning"), (a.AFTERNOON = "afternoon"), (a.EVENING = "evening"), a),
    tN = n(454273);
let tA = function (e) {
    let t,
        n,
        {
            className: i,
            headingTop: s,
            showPill: a,
            buttonVisibilityRef: l,
            shouldShowReferralProgressBar: r,
            marketingBanner: o,
            heroButtons: d,
        } = e,
        { visibilityPercentageRef: m, visibilityPercentage: g } = eg(!(0, x.bG)([$.Ay], () => $.Ay.useReducedMotion)),
        h =
            ((t = { [tp.MORNING]: e_.t["Wvc/I+"], [tp.AFTERNOON]: e_.t["d+0STx"], [tp.EVENING]: e_.t.CqsxKI }),
            e_.intl.string(
                t[
                    (n = new Date().getHours()) >= 5 && n < 12
                        ? tp.MORNING
                        : n >= 12 && n < 17
                          ? tp.AFTERNOON
                          : tp.EVENING
                ],
            )),
        f = o ?? (r ? (0, c.jsx)(e4, {}) : null);
    return (0, c.jsx)("div", {
        className: u()(tN.kL, tN.Eg, i),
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
                        a && s,
                        (0, c.jsxs)(Y.B, {
                            align: "start",
                            gap: "lg",
                            children: [
                                (0, c.jsxs)(Y.B, {
                                    align: "start",
                                    gap: 12,
                                    children: [
                                        (0, c.jsx)(eX, { color: "text-default", variant: "nitro-md", children: h }),
                                        (0, c.jsx)(eW, {}),
                                    ],
                                }),
                                d,
                            ],
                        }),
                        f,
                    ],
                }),
                (0, c.jsx)("div", {
                    className: tN.y3,
                    children: (0, c.jsx)(tf, { containerVisibilityPercentage: g, compact: null == f }),
                }),
            ],
        }),
    });
};
var tb = n(549926);
let tj = function (e) {
    let { containerVisibilityPercentage: t } = e;
    return (0, c.jsx)(tg, {
        containerVisibilityPercentage: t,
        flyingWumpusContainerClassName: tb.wG,
        flyingWumpusAssetClassName: tb.lu,
        boltContainerClassName: tb.nJ,
        hammerContainerClassName: tb.Gj,
        keyContainerClassName: tb.FV,
        starContainerClassName: tb.E1,
        boltAssetClassName: tb.j7,
        hammerAssetClassName: tb.Wv,
        keyAssetClassName: tb.rs,
        starAssetClassName: tb.OY,
        animationSpeedScale: 1 / 0.7,
    });
};
var tE = n(499126);
let tC = function (e) {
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
var tT = n(682901);
function tI(e) {
    let { fpEndsAt: t, className: n, buttonVisibilityRef: i } = e,
        s = eo.R.useConfig({ location: "nitro_home_reverse_trial_badge" }),
        a = e_.intl.string(e_.t.yhldRB),
        l = (0, ec.Zb)(t),
        { visibilityPercentageRef: r, visibilityPercentage: o } = eg(!(0, x.bG)([$.Ay], () => $.Ay.useReducedMotion));
    return (0, c.jsx)("div", {
        className: u()(tN.kL, n),
        ref: i,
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
                                s ? (0, c.jsx)(eN, { text: a }) : (0, c.jsx)(eb, { text: a }),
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
                                (0, c.jsx)(eT.A, {
                                    size: "md",
                                    buttonTextOverride: e_.intl.string(e_.t["2+luBl"]),
                                    iconOverride: Z.NitroWheelIcon,
                                    variantOverride: "expressive",
                                }),
                                (0, c.jsx)(J.$, {
                                    variant: "secondary",
                                    size: "md",
                                    text: e_.intl.string(e_.t.Af7ye6),
                                    onClick: () => (0, ei.openUserSettings)(en.WebUserSettings.SUBSCRIPTIONS_PANEL),
                                }),
                            ],
                        }),
                    ],
                }),
                (0, c.jsx)("div", { className: tN.Hk, children: (0, c.jsx)(tC, { containerVisibilityPercentage: o }) }),
            ],
        }),
    });
}
function tR(e) {
    let {
            className: t,
            buttonVisibilityRef: i,
            userDiscountOffer: s,
            discountedPrice: a,
            premiumSubscription: l,
            analyticsLocations: r,
            headingTop: o,
            showPill: d,
            shouldShowReferralProgressBar: m,
            marketingBanner: g,
        } = e,
        { visibilityPercentageRef: h, visibilityPercentage: f } = eg(!(0, x.bG)([$.Ay], () => $.Ay.useReducedMotion)),
        p = g ?? (m ? (0, c.jsx)(e4, {}) : null);
    return (0, c.jsx)("div", {
        className: u()(tN.kL, tN.Eg, t),
        ref: i,
        children: (0, c.jsxs)("div", {
            className: u()(tN.W2, tN.HQ),
            ref: h,
            children: [
                (0, c.jsxs)(Y.B, {
                    align: "start",
                    gap: 32,
                    className: u()(tN.ZU, tN.GW),
                    children: [
                        d && o,
                        null != s.expiresAt &&
                            (0, c.jsx)(eP, {
                                expiresAt: s.expiresAt.toISOString(),
                                digitTextVariant: "body-lg/semibold",
                            }),
                        (0, c.jsxs)(Y.B, {
                            align: "start",
                            gap: 16,
                            children: [
                                (0, c.jsx)(eX, {
                                    children: e_.intl.format(e_.t["3yZP0G"], { percent: s.discount.amount }),
                                }),
                                null != a &&
                                    (0, c.jsx)(q.E, {
                                        variant: "body-md/medium",
                                        color: "text-default",
                                        children: e_.intl.format(e_.t["3Q4wCy"], {
                                            discountedPrice: a,
                                            billingPeriod: (0, el.Ke)(s.discount.intervalType),
                                            numMonths: s.discount.intervalCount,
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
                                                    n.e(489361),
                                                    n.e(227853),
                                                    n.e(470126),
                                                    n.e(286615),
                                                    n.e(735042),
                                                    n.e(311541),
                                                    n.e(795854),
                                                    n.e(870088),
                                                    n.e(300641),
                                                    n.e(638282),
                                                    n.e(966366),
                                                    n.e(795345),
                                                    n.e(153302),
                                                    n.e(807003),
                                                    n.e(88683),
                                                    n.e(983513),
                                                    n.e(216806),
                                                    n.e(363094),
                                                    n.e(665509),
                                                    n.e(70379),
                                                    n.e(417333),
                                                    n.e(513677),
                                                    n.e(11301),
                                                    n.e(544571),
                                                    n.e(959880),
                                                    n.e(29159),
                                                    n.e(813451),
                                                    n.e(364827),
                                                    n.e(486137),
                                                    n.e(80421),
                                                    n.e(206027),
                                                    n.e(393471),
                                                    n.e(637492),
                                                    n.e(678157),
                                                    n.e(990067),
                                                    n.e(538513),
                                                    n.e(325047),
                                                    n.e(809962),
                                                    n.e(594161),
                                                    n.e(435432),
                                                    n.e(492618),
                                                    n.e(80347),
                                                    n.e(52513),
                                                ]).then(n.bind(n, 336888));
                                                return (n) =>
                                                    (0, c.jsx)(t, {
                                                        ...n,
                                                        analyticsLocations: r,
                                                        initialStep: e,
                                                        premiumSubscription: l,
                                                    });
                                            })
                                        );
                                    },
                                }),
                                (0, c.jsx)(eC.A, {
                                    variant: "secondary",
                                    size: "md",
                                    buttonTextOverride: e_.intl.string(e_.t["3KomGa"]),
                                }),
                            ],
                        }),
                        p,
                    ],
                }),
                (0, c.jsx)("div", {
                    className: u()(tN.y3, tN.Xx),
                    children: (0, c.jsx)(tj, { containerVisibilityPercentage: f }),
                }),
            ],
        }),
    });
}
function tv(e) {
    let { className: t, isInReverseTrial: n, shouldShowReferralProgressBar: i } = e,
        {
            headingTop: s,
            showPill: a,
            shouldShowChurnVariant: l,
            premiumSubscription: r,
            userDiscountOffer: o,
            discountedPrice: d,
            buttonVisibilityRef: u,
        } = ty(),
        { analyticsLocations: m } = (0, A.Ay)(N.A.PREMIUM_MARKETING_HERO_CTA),
        x = (0, em.uF)(K.oW.MARKETING_PAGE_BANNER),
        g = null != r && r.status === ep.Dmq.CANCELED,
        h = null;
    if (null != x) {
        let { surface: e, id: t, promotionId: n, componentType: i } = x;
        h = (0, c.jsx)(ej.x, {
            componentId: t,
            componentType: i,
            promotionId: n,
            promotionBannerMarketingComponentFields: e,
        });
    }
    let f = (0, eu.V)(),
        p = (0, ed.O)(),
        b = (0, W.U9)(p, tT.pe.TIER_2) ? tT.pe.TIER_2 : void 0,
        j = null != r && r.status !== ep.Dmq.ACCOUNT_HOLD && r.hasAnyPremiumNitro,
        E = (0, et.A)(),
        C = E.isFractionalPremiumActive && !j && null == h && !l;
    if (n) return (0, c.jsx)(tI, { fpEndsAt: E.currentEntitlementEndsAt, className: t, buttonVisibilityRef: u });
    if (!g) {
        let e = C
            ? (0, c.jsxs)("div", {
                  className: tN.UJ,
                  children: [
                      (0, c.jsx)(eT.A, { size: "md", subscriptionTier: f?.subscriptionTrial?.skuId ?? b }),
                      (0, c.jsx)(eC.A, {
                          variant: "secondary",
                          size: "md",
                          buttonTextOverride: e_.intl.string(e_.t["3KomGa"]),
                      }),
                  ],
              })
            : null;
        return (0, c.jsx)(tA, {
            className: t,
            headingTop: s,
            showPill: a,
            buttonVisibilityRef: u,
            shouldShowReferralProgressBar: i,
            marketingBanner: h,
            heroButtons: e,
        });
    }
    return l && null != o && null != r
        ? (0, c.jsx)(tR, {
              className: t,
              buttonVisibilityRef: u,
              userDiscountOffer: o,
              discountedPrice: d,
              premiumSubscription: r,
              analyticsLocations: m,
              headingTop: s,
              showPill: a,
              shouldShowReferralProgressBar: i,
              marketingBanner: h,
          })
        : (0, c.jsx)(tA, {
              className: t,
              headingTop: s,
              showPill: a,
              buttonVisibilityRef: u,
              shouldShowReferralProgressBar: i,
              marketingBanner: h,
          });
}
let [t_, ty] = (0, es.A)(),
    tP = function (e) {
        let { className: t, buttonVisibilityRef: n, userDiscountOffer: i, discountedPrice: s } = e,
            { analyticsLocations: a } = (0, A.Ay)(N.A.PREMIUM_MARKETING_HERO_CTA),
            l = (0, ec.ds)(),
            r = (0, er.QQ)(),
            d = (0, x.bG)([M.A], () => M.A.getPremiumTypeSubscription()),
            u = null != d && d.status === ep.Dmq.CANCELED && null != i,
            m = r && !u,
            g = e_.intl.string(e_.t.qYKftX),
            h = (0, eE.m)(),
            { fractionalState: f, endsAt: p } = (0, et.A)(),
            b = (0, ee.Ay)(p, ee.yE.CREDITS_ENDS_IN),
            j = f !== tT.xc.NONE && !l,
            E = eo.R.useConfig({ location: "nitro_home_credits_badge" }, { autoTrackExposure: j });
        j && (m = !0);
        let C = o.useMemo(() => {
                if (!j) return (0, c.jsx)(eb, { text: g });
                let e = e_.intl.format(e_.t["yR+oDD"], {
                    helpCenterLink: ea.A.getArticleURL(ep.MVz.FRACTIONAL_PREMIUM_ABOUT),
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
                                children: E ? (0, c.jsx)(eN, { text: b }) : (0, c.jsx)(eb, { text: b }),
                            }),
                        }),
                });
            }, [j, g, b, E]),
            T = o.useMemo(
                () => ({
                    headingTop: C,
                    showPill: m,
                    shouldShowChurnVariant: u,
                    premiumSubscription: d,
                    userDiscountOffer: i,
                    discountedPrice: s,
                    buttonVisibilityRef: n,
                }),
                [C, m, u, d, i, s, n],
            );
        return (0, c.jsx)(A.f5, {
            value: a,
            children: (0, c.jsx)(t_.Provider, {
                value: T,
                children: (0, c.jsx)(tv, { className: t, isInReverseTrial: l, shouldShowReferralProgressBar: h }),
            }),
        });
    };
var tS = n(28863),
    tD = n(92551),
    tM = n(637706),
    tO = n(788883),
    tk = n(308588),
    tU = n(212245),
    tL = n(706778),
    tw = n(498470),
    tG = n(807098),
    tB = n(821874);
function tH(e) {
    let { component: t, featured: n = !1 } = e,
        { button: i, background: s, foreground: a, thirdPartyLogo: l } = t.surface,
        r = t.surface.description.trim(),
        { analyticsLocations: d } = (0, A.Ay)(N.A.PREMIUM_MARKETING_PERK_CARD),
        u = (0, tU.p)(),
        m = (0, tG.T)(s),
        x = null != m && "" !== m,
        g = (0, tG.T)(a, x),
        h = (0, tG.T)(l, x),
        f = (function (e) {
            if (null == e || e.buttonAction === tk.dz.UNSPECIFIED) return;
            let t = e.copy.trim();
            return "" !== t ? t : void 0;
        })(i),
        p = o.useMemo(
            () =>
                null != i
                    ? (0, tw.h3)({
                          buttonAction: i.buttonAction,
                          deeplinkSection: i.deeplinkSection,
                          applicationId: i.navigableStorefrontApplicationId?.value,
                          shopCollectionId: i.shopCollectionId?.value,
                          giftModalDestination: i.giftModalDestination,
                          analyticsLocations: d,
                          analyticsLocation: u.location,
                      })
                    : void 0,
            [u.location, d, i],
        );
    return (0, c.jsxs)(c.Fragment, {
        children: [
            (0, c.jsx)(tO.A, { componentType: t.componentType, componentId: t.id, promotionId: t.promotionId }),
            (0, c.jsx)(tL.S, {
                id: `nitro-perk-card-${t.id}`,
                title: t.surface.header.trim(),
                description: "" !== r ? r : void 0,
                caption: null != h && "" !== h ? (0, c.jsx)("img", { src: h, alt: "" }) : void 0,
                primaryAsset: g ?? void 0,
                backgroundAssetUrl: x ? m : void 0,
                ctaText: f,
                onCtaClick: null != f ? p : void 0,
                containerClassName: tB.Nr,
                featured: n,
            }),
        ],
    });
}
var tV = n(700556);
function tF(e) {
    let { id: t, sectionClassName: n, heading: i, beforeGrid: s, grid: a, gridClassName: l, afterGrid: r } = e,
        o = tB.Ui;
    return (0, c.jsxs)("div", {
        id: t,
        className: n,
        children: [
            i,
            s,
            null != a ? (0, c.jsx)("div", { className: u()(o, null != s && tV.Jx, l), children: a }) : null,
            r,
        ],
    });
}
var tW = n(435558),
    tz = n(24197),
    tK = n(875112),
    tX = n(597758),
    tY = n(412260),
    tq = n(316511);
function tZ(e) {
    return null != e.effectiveEndDate ? e.effectiveEndDate.getTime() + 1 : null;
}
function tJ(e, t) {
    let n = e.filter((e) => e > t);
    return n.length > 0 ? Math.min(...n) : null;
}
function tQ(e, t, n) {
    let i = [...e],
        s = (0, tW.sortBy)(
            t.filter((e) => {
                let { surface: t } = e;
                return 0 !== t.position;
            }),
            (e) => {
                let { surface: t } = e;
                return t.position;
            },
        ),
        a = -1;
    for (let e of s) ((a = Math.min(Math.max(e.surface.position - 1, a + 1), i.length)), i.splice(a, 0, n(e)));
    return [
        ...i,
        ...t
            .filter((e) => {
                let { surface: t } = e;
                return 0 === t.position;
            })
            .map(n),
    ];
}
function t$() {
    var e;
    let t,
        n,
        i,
        s,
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
            (n = (0, x.yK)([tY.A], () => t.map((e) => tY.A.getMarketingPromotionForEligibility(e.promotionId)), [t])),
            (i = o.useMemo(
                () => [...n.map((e) => e?.endDate.getTime() ?? null), ...t.map(tZ)].filter((e) => null != e),
                [t, n],
            )),
            (s = o.useCallback(() => tJ(i, Date.now()), [i])),
            (a = o.useCallback(
                (e) => {
                    let t;
                    return (
                        !(function n() {
                            let s = Date.now(),
                                a = tJ(i, s);
                            null == a ||
                                a - s >= em.Th ||
                                (t = setTimeout(() => {
                                    (n(), e());
                                }, a - s));
                        })(),
                        () => clearTimeout(t)
                    );
                },
                [i],
            )),
            (l = o.useSyncExternalStore(a, s, s)),
            o.useMemo(
                () =>
                    t.filter((e, t) => {
                        var i;
                        return ((i = n[t]), !(null != i && (null == l || i.endDate.getTime() < l)));
                    }),
                [t, n, l],
            )),
        d = null != r;
    return {
        sectionHeader: r,
        ...(0, o.useMemo)(() => {
            let e = c.filter((e) => {
                let { surface: t } = e;
                return "" !== t.header.trim() && t.placements.includes(tz.Un.NITRO_HOME);
            });
            function t(t) {
                return e.filter(
                    (e) =>
                        (function (e, t) {
                            let { surface: n } = e;
                            return n.nitroHomeSection === tz.Vb.WHATS_NEW
                                ? tz.Vb.WHATS_NEW
                                : n.nitroHomeSection === tz.Vb.BANNER && t
                                  ? tz.Vb.BANNER
                                  : tz.Vb.REWARDS;
                        })(e, d) === t,
                );
            }
            return {
                bannerCards: tQ([], t(tz.Vb.BANNER), (e) => e),
                whatsNewCards: t(tz.Vb.WHATS_NEW),
                rewardsCards: t(tz.Vb.REWARDS),
            };
        }, [c, d]),
    };
}
var t0 = n(477106),
    t1 = n(762493);
function t2(e) {
    let { component: t } = e,
        n = (function (e) {
            if ("nitroHomeSectionHeader" !== e.properties.properties.oneofKind) return null;
            let { nitroHomeSectionHeader: t } = e.properties.properties,
                n = e.getFormatVariableValues(e_.intl.currentLocale),
                i = (0, tD.n)(t.header, n),
                s = (0, tD.n)(t.subheader, n),
                a = i.ok ? i.content.trim() : "",
                l = s.ok ? s.content.trim() : "";
            return "" === a && "" === l ? null : { header: a, subheader: l };
        })(t);
    if (null == n) return null;
    let { header: i, subheader: s } = n,
        a = (0, tM.C)(t.surface.helpArticle, "");
    return (0, c.jsxs)(Y.B, {
        gap: 8,
        className: tB.R_,
        children: [
            (0, c.jsx)(tO.A, { componentType: t.componentType, componentId: t.id, promotionId: t.promotionId }),
            "" !== i && (0, c.jsx)(eK.D, { variant: "nitro-sm", className: tV.U6, children: i }),
            ("" !== s || null != a) &&
                (0, c.jsxs)(q.E, {
                    variant: "body-md/medium",
                    color: "text-subtle",
                    children: [
                        s,
                        null != a &&
                            (0, c.jsxs)(c.Fragment, {
                                children: [
                                    "" !== s && " ",
                                    (0, c.jsx)(tS.Anchor, { href: a.url, children: a.linkText }),
                                ],
                            }),
                    ],
                }),
        ],
    });
}
function t3() {
    let { sectionHeader: e, bannerCards: t } = t$();
    return null == e || 0 === t.length
        ? null
        : (0, c.jsx)(tF, {
              id: `nitro-perk-section-${e.id}`,
              sectionClassName: u()(t0.u, t1.uW, t1.Uv, t1.qr),
              heading: (0, c.jsx)(t2, { component: e }),
              gridClassName: t0.V,
              grid: t.map((e) => (0, c.jsx)(tH, { component: e }, e.id)),
          });
}
var t6 = n(820284),
    t5 = n(742589),
    t8 = n(392943),
    t7 = n(521440),
    t9 = n(603202),
    t4 = n(673992);
let ne = function () {
    return (0, c.jsx)(t6.A, {
        section: ep.JJy.NAVIGATION,
        children: (0, c.jsx)(t5.A, {
            className: u()(t9.TQ, t4.C$),
            transparent: !0,
            role: "navigation",
            children: (0, c.jsxs)("div", {
                className: t9.Wc,
                children: [
                    (0, c.jsxs)("div", {
                        className: t4.wk,
                        children: [
                            (0, c.jsx)(Z.NitroWheelIcon, { colorClass: t4.tr }),
                            (0, c.jsx)("span", {
                                role: "img",
                                "aria-label": e_.intl.string(e_.t.Ipxkog),
                                className: t4.Ss,
                                children: (0, c.jsx)(t8.A, { color: "currentColor" }),
                            }),
                        ],
                    }),
                    (0, c.jsxs)("div", {
                        className: t9.MQ,
                        children: [
                            (0, c.jsx)(t7.l, { size: "sm", location: N.A.PREMIUM_WISHLIST_NITRO_MEMBER_HUB }),
                            (0, c.jsx)(eC.A, { size: "sm", variant: "overlay-secondary" }),
                        ],
                    }),
                ],
            }),
        }),
    });
};
var nt = n(325499),
    nn = n(613412),
    ni = n(885574),
    ns = n(993077),
    na = n(139286),
    nl = n(872725),
    nr = n(920050),
    nc = n(51965),
    no = n(375776),
    nd = n(727811),
    nu = n(222652),
    nm = n(67138),
    nx = n(934353);
function ng(e) {
    let { openRewardModal: t } = e,
        n = (0, nu.z)();
    if (n.kind === nu.N.SUBSCRIBE)
        return (0, c.jsxs)("div", {
            className: nx.R$,
            children: [
                (0, c.jsx)(eT.A, {
                    defaultTextOverride: n.text,
                    variantOverride: "overlay-primary",
                    size: "md",
                    subscriptionTier: tT.pe.TIER_2,
                }),
                (0, c.jsx)(J.$, { variant: "secondary", size: "md", text: e_.intl.string(e_.t.hvVgAZ), onClick: t }),
            ],
        });
    let i =
        n.claimStatus === nd.P.CLAIMED
            ? { text: e_.intl.string(nm.default.Plwzgf) }
            : { text: e_.intl.string(e_.t.hvVgAZ) };
    return (0, c.jsxs)(c.Fragment, {
        children: [
            (0, c.jsxs)("div", {
                className: nx.R$,
                children: [
                    (0, c.jsx)(nc.A, {
                        variant: "overlay-primary",
                        size: "md",
                        text: n.text,
                        icon: n.icon,
                        iconPosition: n.iconPosition,
                        onClick: n.onClick,
                        disabled: n.disabled,
                        loading: n.loading,
                    }),
                    (0, c.jsx)(J.$, {
                        variant: "secondary",
                        size: "md",
                        ...i,
                        onClick: t,
                        disabled: n.requestInProgress,
                    }),
                ],
            }),
            n.claimStatus === nd.P.CLAIM_IN_PROGRESS &&
                (0, c.jsxs)("div", {
                    className: nx.ed,
                    children: [
                        (0, c.jsx)(ni.CircleInformationIcon, { size: "xs", color: "var(--text-subtle)" }),
                        (0, c.jsx)(q.E, {
                            variant: "body-xs/medium",
                            color: "text-subtle",
                            children: e_.intl.string(nm.default.Fs74z9),
                        }),
                    ],
                }),
        ],
    });
}
function nh(e) {
    let { glowing: t = !1 } = e;
    (0, na.A)({
        type: nn.ImpressionTypes.VIEW,
        name: nn.ImpressionNames.PERK_DISCOVERABILITY_CARD,
        properties: { name: nr.XBOX_PREMIUM_PERK_HERO_ID, third_party_partner: "xbox" },
    });
    let { analyticsLocations: i } = (0, A.Ay)(N.A.CROISSANT_PREMIUM_HERO_CARD),
        s = o.useCallback(() => {
            (0, X.mM)(async () => {
                let { default: e } = await Promise.all([n.e(878140), n.e(532203)]).then(n.bind(n, 15654));
                return (t) => (0, c.jsx)(e, { ...t, sourceAnalyticsLocations: i });
            });
        }, [i]);
    return (0, c.jsx)(eh.N, {
        theme: ep.NJ8.DARK,
        children: (e) =>
            (0, c.jsx)(A.f5, {
                value: i,
                children: (0, c.jsx)("div", {
                    className: u()(e, nx.kL),
                    children: (0, c.jsx)(nl.A, {
                        cardType: ns.s.CUSTOM,
                        cardClassName: nx.Nr,
                        glowing: t,
                        hueRotate: 25,
                        glowAmount: 2,
                        blurAmount: 10,
                        children: (0, c.jsxs)("div", {
                            className: nx.XF,
                            children: [
                                (0, c.jsxs)("div", {
                                    className: nx.j,
                                    children: [
                                        (0, c.jsx)("div", { className: nx._g }),
                                        (0, c.jsx)("div", { className: nx.$h }),
                                        (0, c.jsx)("div", { className: nx.Rv }),
                                        (0, c.jsx)("div", { className: nx.Lw }),
                                        (0, c.jsx)("div", { className: nx.mR }),
                                    ],
                                }),
                                (0, c.jsxs)("div", {
                                    className: nx.Qs,
                                    children: [
                                        (0, c.jsx)("img", {
                                            className: nx.wm,
                                            src: "https://cdn.discordapp.com/assets/content/97981d492e2bd23cc19ff99d252811c75ed96226d81e8209f1038115a861a2a3.png",
                                            alt: "Xbox Game Pass",
                                        }),
                                        (0, c.jsx)(eK.D, {
                                            variant: "display-md",
                                            color: "text-strong",
                                            className: nx.DD,
                                            children: e_.intl.string(nm.default.RGT513),
                                        }),
                                        (0, c.jsx)(q.E, {
                                            variant: "body-md/normal",
                                            color: "text-strong",
                                            className: nx.h_,
                                            children: e_.intl.string(nm.default["+pTnsf"]),
                                        }),
                                        (0, c.jsx)(ng, { openRewardModal: s }),
                                    ],
                                }),
                            ],
                        }),
                    }),
                }),
            }),
    });
}
var nf = n(7684),
    np = n(112992);
let nN = () =>
    (0, c.jsxs)("div", {
        className: nf.X,
        children: [
            (0, c.jsx)("div", {
                className: nf.W,
                children: (0, c.jsx)(ni.CircleInformationIcon, { size: "xxs", color: e$.A.colors.ICON_MUTED }),
            }),
            (0, c.jsx)(q.E, {
                variant: "body-xs/medium",
                color: "text-subtle",
                children: e_.intl.string(nm.default.Fs74z9),
            }),
        ],
    });
function nA(e) {
    let { className: t, containerClassName: n, glowing: i, featured: s = !1 } = e,
        a = (0, nu.z)(),
        l = { isThirdPartyPerk: !0, subscriptionRequired: !0 },
        r =
            a.kind === nu.N.SUBSCRIBE
                ? l
                : {
                      ...l,
                      ctaText: a.text,
                      ctaIcon: a.icon,
                      ctaIconPosition: a.iconPosition,
                      ctaDisabled: a.disabled,
                      ctaLoading: a.loading,
                      onCtaClick: a.onClick,
                  },
        o = a.kind === nu.N.DEFAULT && a.claimStatus === nd.P.CLAIM_IN_PROGRESS;
    return (0, c.jsx)(tL.S, {
        id: nr.XBOX_PREMIUM_PERK_CARD_ID,
        title: e_.intl.string(nm.default.UVL9tD),
        description: e_.intl.string(nm.default["I+IXr0"]),
        ...r,
        footerContent: o ? (0, c.jsx)(nN, {}) : void 0,
        className: t,
        containerClassName: n,
        glowing: i,
        featured: s,
        backgroundAssetUrl:
            "https://cdn.discordapp.com/assets/content/d4df72c6296aa03acfcacf6e63591b9ad917c4a12fa14aa726e6ce65e749a436.png",
        caption: (0, c.jsx)("img", { src: np.A, alt: "Xbox Game Pass" }),
        blurTint: "#054B16",
        analyticsOptions: { thirdPartyPartner: "xbox" },
    });
}
function nb(e) {
    let { analyticsLocations: t } = (0, A.Ay)(N.A.CROISSANT_PREMIUM_PERK_CARD);
    return (0, c.jsx)(A.f5, { value: t, children: (0, c.jsx)(nA, { ...e }) });
}
var nj = n(744082),
    nE = n(607399),
    nC = n(945810);
let nT = (0, nC.mj)({
    name: "2026-12-3p-reward-countdown",
    kind: "user",
    defaultConfig: { enabled: !1 },
    variations: { 0: { enabled: !1 }, 1: { enabled: !0 } },
});
function nI(e) {
    let { enabled: t } = nT.useConfig({ location: e });
    return t && !nE.Fr && !nE.v1;
}
n(321073);
var nR = n(770178),
    nv = n(773669),
    n_ = n(82138),
    ny = n(92737),
    nP = n(745349),
    nS = n(736369);
function nD(e) {
    let { claimed: t, total: n, marketing: i, claimStateKnown: s } = e,
        [a] = o.useState(() => (Date.now(), 0)),
        [l, r] = o.useState(() => Date.now() + a),
        d = (0, x.bG)([nv.default], () => nv.default.locale);
    o.useEffect(() => {
        let e;
        function t() {
            (clearInterval(e),
                (e = void 0),
                document.hidden || (r(Date.now() + a), (e = setInterval(() => r(Date.now() + a), 1e3))));
        }
        return (
            t(),
            document.addEventListener("visibilitychange", t),
            () => {
                (clearInterval(e), document.removeEventListener("visibilitychange", t));
            }
        );
    }, [a]);
    let { reset: m, ...g } = (0, n_.eJ)(l),
        h = (0, n_.Dq)(i ? 0 : t, n, m.getTime() - l),
        f = s && "urgent" === h,
        p = new Intl.DateTimeFormat("en-US", { timeZone: n_.KD, month: "long", day: "numeric" }).format(m),
        N = f
            ? e_.intl.string(nP.default.N1ue9B)
            : i
              ? e_.intl.string(nP.default["ZI3/4V"])
              : "partial" === h
                ? e_.intl.formatToPlainString(nP.default.XkVPkP, { remaining: n - t })
                : e_.intl.string("all" === h ? nP.default.nY6Gll : nP.default.K0hpzG),
        A = f
            ? e_.intl.string(i ? nP.default["jp+skS"] : nP.default.ypYkRB)
            : e_.intl.formatToPlainString(
                  i
                      ? nP.default["5JRw0/"]
                      : "all" === h
                        ? nP.default.BulGhQ
                        : "partial" === h
                          ? nP.default.uXDaNx
                          : nP.default["0dbqqw"],
                  { date: p },
              ),
        b = [
            { value: g.days, label: e_.intl.string(nP.default["7HbJxq"]) },
            { value: g.hours, label: e_.intl.string(nP.default.Vqu7Hp) },
            { value: g.minutes, label: e_.intl.string(nP.default.IVAszG) },
            { value: g.seconds, label: e_.intl.string(nP.default["+C16Sq"]) },
        ],
        j = o.useMemo(() => new Intl.NumberFormat(d), [d]);
    return (0, c.jsxs)("div", {
        className: nS.wx,
        children: [
            (0, c.jsxs)("div", {
                role: "status",
                className: nS.C,
                children: [
                    (0, c.jsx)(eK.D, {
                        id: i || !s ? void 0 : ny.X,
                        className: nS.R_,
                        variant: "heading-xl/semibold",
                        children: s ? N : e_.intl.string(e_.t["h/uBCR"]),
                    }),
                    s && (0, c.jsx)(q.E, { variant: "body-md/normal", children: A }),
                ],
            }),
            (0, c.jsx)("div", {
                className: u()(nS.pm, f && nS.Uo),
                children: (0, c.jsx)("div", {
                    role: "timer",
                    "aria-live": "off",
                    className: nS.s$,
                    children: b.map((e) => {
                        let { value: t, label: n } = e;
                        return (0, c.jsxs)(
                            "div",
                            {
                                children: [
                                    (0, c.jsx)(q.E, {
                                        variant: "body-lg/semibold",
                                        color: "none",
                                        tabularNumbers: !0,
                                        children: j.format(t),
                                    }),
                                    (0, c.jsx)(q.E, { variant: "body-xs/normal", color: "none", children: n }),
                                ],
                            },
                            n,
                        );
                    }),
                }),
            }),
        ],
    });
}
function nM(e) {
    let { cards: t, marketing: n = !1, glowingPerkId: i, gridClassName: s, claimStateKnown: a = !0 } = e,
        l = t.filter((e) => null != e);
    if (0 === l.length) return null;
    let r = l.filter((e) => !0 === e.claimed).length;
    return (0, c.jsx)(ez.F, {
        children: (0, c.jsxs)("div", {
            className: u()(nS.uW, n && nS.Hc),
            children: [
                (0, c.jsx)(nD, { claimed: r, total: l.length, marketing: n, claimStateKnown: a }),
                (0, c.jsx)("div", {
                    className: s ?? nS.kR,
                    children: l.map((e) =>
                        (0, c.jsx)(tL.S, { ...e, containerClassName: nS.Nr, glowing: i === e.id }, e.id),
                    ),
                }),
            ],
        }),
    });
}
var nO = n(530047);
let nk =
    "https://cdn.discordapp.com/assets/content/6936886d1c55035bd3f56b7594d80dd08e7d3e859be8630f3ef667b338a1dd78.webp";
function nU(e) {
    let {
            sectionId: t,
            campaignCards: n,
            partnerCards: i,
            monthlyRewardsReady: s,
            youtubeCard: a,
            codeBlurpleCard: l,
            xboxEnabled: r,
            glowingPerkId: d,
        } = e,
        m = o.useRef(null),
        [x, g] = o.useState(3),
        h = o.useCallback(() => {
            if (null == m.current) return;
            let e = Number(getComputedStyle(m.current).getPropertyValue("--custom-nitro-reward-columns"));
            g(1 === e || 2 === e ? e : 3);
        }, []),
        f = o.useCallback(
            (e) => {
                ((m.current = e), null != e && h());
            },
            [h],
        ),
        p = [];
    function N(e) {
        null != e &&
            p.push({
                id: e.id,
                render: (t) =>
                    (0, c.jsx)(tL.S, {
                        ...e,
                        featured: t,
                        backgroundAssetUrl: t && e === a ? nk : e.backgroundAssetUrl,
                        containerClassName: tB.Nr,
                        glowing: d === e.id,
                        autoClickCta: e === a && d === e.id,
                    }),
            });
    }
    (N(a),
        r &&
            p.push({
                id: nr.XBOX_PREMIUM_PERK_CARD_ID,
                render: (e) =>
                    (0, c.jsx)(nb, {
                        featured: e,
                        containerClassName: tB.Nr,
                        glowing: d === nr.XBOX_PREMIUM_PERK_CARD_ID,
                    }),
            }),
        N(l));
    let A = tQ(p, n, (e) => ({
            id: `nitro-perk-card-${e.id}`,
            render: (t) => (0, c.jsx)(tH, { component: e, featured: t }),
        })),
        b = i.some((e) => null != e),
        j = A.length > 0;
    if (((0, nR.g)(m, h, [j], { enabled: j }), 0 === A.length && !b)) return null;
    let E = (function (e) {
            let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 3;
            if (3 === t && 4 === e) return [2, 2];
            let n = [];
            for (let i = e; i > 0; i -= t) n.push(Math.min(i, t));
            return n;
        })(A.length, x).flatMap((e) => Array.from({ length: e }, () => e)),
        C = A.map((e, t) => {
            let { id: n, render: i } = e,
                s = E[t];
            return (0, c.jsx)(
                "li",
                {
                    className: u()(nO.CZ, { [nO.Ij]: 1 === s, [nO.U]: 2 === s, [nO.EX]: 3 === s }),
                    children: i(3 === x && s < 3),
                },
                n,
            );
        });
    return (0, c.jsx)(tF, {
        id: t,
        sectionClassName: u()(t1.uW, t1.Uv, t1.qr),
        heading: (0, c.jsx)(eK.D, {
            variant: "nitro-sm",
            className: u()(tB.R_, tV.U6),
            children: e_.intl.string(e_.t.NG1e6l),
        }),
        beforeGrid: C.length > 0 ? (0, c.jsx)("ul", { ref: f, className: nO.l5, children: C }) : null,
        grid: null,
        afterGrid: b
            ? (0, c.jsx)("div", {
                  className: C.length > 0 ? tV.Jx : void 0,
                  children: (0, c.jsx)(nM, { cards: i, claimStateKnown: s, glowingPerkId: d, gridClassName: tB.Ui }),
              })
            : null,
    });
}
var nL = n(517846),
    nw = n(669700),
    nG = n(398523),
    nB = n(881373),
    nH = n(555393),
    nV = n(852218),
    nF = n(52530),
    nW = n(116420),
    nz = n(824614),
    nK = n(612413);
n(675772);
var nX = n(864988),
    nY = n(907836),
    nq = n(677934),
    nZ = n(851997),
    nJ = n(840828),
    nQ = n(45116),
    n$ = n(679502);
function n0() {
    let e,
        t,
        { monthlyRewards: n = !1, isMarketing: i = !1 } =
            arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
        { analyticsLocations: s } = (0, A.Ay)(N.A.PREMIUM_MARKETING_PERK_CARD),
        { analyticsLocations: a } = (0, A.Ay)(N.A.PREMIUM_MONTHLY_REWARDS),
        l = i ? { autoTrackExposure: !1 } : void 0,
        r = ((e = (0, nF.eh)(l)), (t = (0, nF.fR)(l)), null != e ? e : t),
        {
            rewards: d,
            ready: u,
            failed: m,
        } = (function (e) {
            let { requiresClaimedCodes: t = !0 } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                [n] = o.useState(Date.now),
                i = (0, nH.N)(),
                {
                    available: s,
                    codes: a,
                    codesFailed: l,
                    promotionsFailed: r,
                    lastFetched: c,
                } = (0, x.cf)([tY.A], () => ({
                    available: tY.A.lastSuccessfulRecurringOutboundPromotions,
                    codes: tY.A.lastSuccessfulClaimedOutboundPromotionCodes,
                    codesFailed: tY.A.claimedOutboundPromotionCodesFetchFailed,
                    promotionsFailed: tY.A.lastActivePromotionsFetchFailed,
                    lastFetched: tY.A.lastFetchedActivePromotions,
                }));
            o.useEffect(() => {
                e &&
                    ((0, tX.BE)(),
                    t && !tY.A.claimedOutboundPromotionCodesLoaded && tX.Ay.fetchClaimedOutboundPromotionCodes());
            }, [e, t]);
            let d = o.useMemo(() => (0, n_.gJ)(Object.values(s ?? {}), t ? (a ?? []) : [], c ?? n), [s, a, c, n, t]),
                u = e && null != s && (!t || (null != i && null != a));
            return { rewards: d, ready: u, failed: e && !u && ((null == s && r) || (t && null == a && l)) };
        })(n, { requiresClaimedCodes: !i }),
        g = n && u,
        h = g ? a : s,
        f = (0, nB.YS)({ location: "useWhatsNewPerkCards" }, l).functionalityEnabled,
        p = nG.A.useConfig({ location: "PremiumWhatsNewSection" }, l).enabled,
        b = (0, nK.m)({ location: "useThirdPartyPartnerPerkCards" }, l),
        { enabled: j } = nW.A.useConfig({ location: "useThirdPartyPartnerPerkCards" }, l),
        E = (0, x.bG)([tY.A], () => tY.A.getPromotionsByPartner(nV.uV).recurring.length > 0),
        C = (0, nH.N)(),
        T = !i && null === C,
        { currentDate: I, nDaysInMonth: R } = (0, o.useMemo)(() => {
            let e = new Date();
            return { currentDate: e, nDaysInMonth: new Date(e.getFullYear(), e.getMonth() + 1, 0).getDate() };
        }, []);
    return (0, o.useMemo)(() => {
        let e = f
                ? {
                      id: nr.LOGITECH_3PP_CARD_ID,
                      title: e_.intl.string(nY.default.OlObRa),
                      description: e_.intl.format(nY.default.ZGOJ8R, {
                          discountPercent: 30,
                          termsUrl: ea.A.getArticleURL(ep.MVz.LOGITECH_PROMOTION),
                      }),
                      subscriptionRequired: !0,
                      isThirdPartyPerk: !0,
                      progress: I.getDate() / R,
                      ctaText: e_.intl.string(e_.t.w7s5Qr),
                      onCtaClick: () =>
                          (0, nz.P)({
                              partnerIds: [nV.XY],
                              showAllPartnerCodes: g,
                              title: e_.intl.string(nY.default["2I7nK+"]),
                              subtitle: e_.intl.format(nY.default.W8jOD0, {
                                  termsUrl: ea.A.getArticleURL(ep.MVz.LOGITECH_PROMOTION),
                              }),
                              analyticsLocations: h,
                          }),
                      blurTint: "#2E213D",
                      backgroundAssetUrl:
                          "https://cdn.discordapp.com/assets/content/2cc5d80403549735a2556ca7fd31d7b773826f7e46cd2a301aadb2330059d323.svg",
                      caption: (0, c.jsx)("img", {
                          src: "https://cdn.discordapp.com/assets/content/bc7282fb45c16d6041f35bf9534fd40d9a9ec5383fd2088793ecc4e916c00f7d.svg",
                          alt: "Logitech",
                      }),
                      analyticsOptions: { thirdPartyPartner: nV.XY },
                      ctaDisabled: T,
                      ctaLoading: T,
                  }
                : null,
            t = p
                ? {
                      id: nr.RECURRING_3P_PROMOTIONS_CARD_ID,
                      title: e_.intl.string(e_.t.m7PucM),
                      description: e_.intl.format(e_.t["1Zw6xL"], {}),
                      subscriptionRequired: !0,
                      isThirdPartyPerk: !0,
                      caption: (0, c.jsx)("img", { src: "/assets/aae9b13becd816cf.svg", alt: "SteelSeries" }),
                      backgroundAssetUrl:
                          "https://cdn.discordapp.com/assets/content/202c441e48d2930f99f9519c9699fb047af18c4d0ec0cb490480a9a6f9d326ec.webp",
                      progress: I.getDate() / R,
                      ctaText: e_.intl.string(e_.t.w7s5Qr),
                      onCtaClick: () =>
                          (0, nz.P)({
                              partnerIds: [nV.KS],
                              showAllPartnerCodes: g,
                              title: e_.intl.string(e_.t["7ioAjs"]),
                              subtitle: e_.intl.format(e_.t.LOYRxB, {
                                  helpCenterLink: ea.A.getArticleURL(ep.MVz.RECURRING_PROMOTION),
                              }),
                              analyticsLocations: h,
                          }),
                      blurTint: "#2E213D",
                      analyticsOptions: { thirdPartyPartner: nV.KS },
                      ctaDisabled: T,
                      ctaLoading: T,
                  }
                : null,
            i = b
                ? {
                      id: nr.YOUTUBE_3PP_CARD_ID,
                      title: e_.intl.string(nJ.default["BdIVB+"]),
                      description: e_.intl.format(nJ.default["cCl3+a"], {
                          discountPercentage: 20,
                          months: 6,
                          helpCenterUrl: ea.A.getArticleURL(ep.MVz.YOUTUBE_PROMOTION),
                      }),
                      isThirdPartyPerk: !0,
                      subscriptionRequired: !0,
                      backgroundAssetUrl:
                          "https://cdn.discordapp.com/assets/content/e07fd53d33f374f567964ff5b7843f09bc6943288891cfed6e573df04ba9741c.webp",
                      blurTint: "#18181C",
                      caption: (0, c.jsx)("img", { src: n$.A, alt: "YouTube Premium" }),
                      ctaText: e_.intl.string(nX.default.fcopjf),
                      onCtaClick: () =>
                          (0, nz.P)({
                              partnerIds: [nV.NC],
                              analyticsLocations: s,
                              title: e_.intl.string(nJ.default.TDZUui),
                              subtitle: e_.intl.format(nJ.default.dueYf1, {
                                  helpCenterUrl: ea.A.getArticleURL(ep.MVz.YOUTUBE_PROMOTION),
                              }),
                              onClose: () => {
                                  nw.Ay.fireSurveyAction(nL.w.YOUTUBE_3PP_MODAL_DISMISSED);
                              },
                          }),
                      analyticsOptions: { thirdPartyPartner: nV.NC },
                      ctaDisabled: T,
                      ctaLoading: T,
                  }
                : null,
            a =
                j && (E || (g && d.has(nV.uV)))
                    ? {
                          id: nr.VOICEMOD_3PP_CARD_ID,
                          title: e_.intl.string(nZ.default.pkGxhZ),
                          description: e_.intl.string(nZ.default.Gspm9q),
                          pillText: e_.intl.string(e_.t.y2b7CA),
                          subscriptionRequired: !0,
                          isThirdPartyPerk: !0,
                          caption: (0, c.jsx)("img", { src: nQ.A, alt: "Voicemod" }),
                          backgroundAssetUrl:
                              "https://cdn.discordapp.com/assets/content/23ff9f25ac6efd389d67344c19a24180cdaee8313c2ac6a04c308333fb5a280c.png",
                          blurTint: "#1C163A",
                          progress: I.getDate() / R,
                          ctaText: e_.intl.string(nq.default.vlafDc),
                          onCtaClick: () =>
                              (0, nz.P)({
                                  partnerIds: [nV.uV],
                                  showAllPartnerCodes: g,
                                  title: e_.intl.string(nZ.default.AX5oOl),
                                  subtitle: e_.intl.format(nq.default.fqtaGq, {
                                      termsUrl: ea.A.getArticleURL(ep.MVz.VOICEMOD_PROMOTION),
                                  }),
                                  analyticsLocations: h,
                              }),
                          analyticsOptions: { thirdPartyPartner: nV.uV },
                          ctaDisabled: T,
                          ctaLoading: T,
                      }
                    : null;
        function l(e, t) {
            if (!n) return e;
            if (!u) return m ? e : null;
            let i = d.get(t);
            return null == i || null == e
                ? null
                : {
                      ...e,
                      monthlyReward: !0,
                      claimed: i.claimed,
                      analyticsOptions: { ...e.analyticsOptions, ctaCardType: e.id, subscribeAnalyticsLocations: h },
                      isThirdPartyPerk: !i.claimed,
                      subscriptionRequired: !i.claimed,
                      pillText: e_.intl.string(i.claimed ? nP.default.pWMC44 : nP.default.gsswlV),
                      ctaText: e_.intl.string(i.claimed ? nP.default.iZkf0w : nP.default.HBCTW8),
                      ctaVariant: i.claimed ? "primary" : e.ctaVariant,
                      progress: void 0,
                  };
        }
        return {
            logitechCard: l(e, nV.XY),
            steelseriesCard: l(t, nV.KS),
            youtubeCard: i,
            voicemodCard: l(a, nV.uV),
            codeBlurpleCard: r,
            monthlyRewardsReady: u,
        };
    }, [r, g, n, m, h, u, d, s, I, f, R, p, b, j, E, T]);
}
let n1 = "xgpp";
function n2(e) {
    let { card: t, backgroundAssetUrl: n, blurTint: i, glowing: s, autoClickCta: a } = e;
    return (0, c.jsx)("div", {
        className: tV.JE,
        children: (0, c.jsx)(tL.S, {
            ...t,
            backgroundAssetUrl: n,
            blurTint: i ?? void 0,
            pillText: void 0,
            featured: !0,
            glowing: s,
            autoClickCta: a,
        }),
    });
}
function n3(e) {
    let { glowingSectionId: t, glowingPerkId: n } = e,
        i = nI("nitro_rewards_section"),
        { rewardsCards: s } = t$(),
        a = (0, nt.b)("premium_subscriber_home_rewards");
    (0, nj.A)(tT.tv);
    let {
            logitechCard: l,
            steelseriesCard: r,
            youtubeCard: d,
            voicemodCard: m,
            codeBlurpleCard: x,
            monthlyRewardsReady: g,
        } = n0({ monthlyRewards: i }),
        h = [m, l, r];
    if (i)
        return (0, c.jsx)(nU, {
            sectionId: n1,
            campaignCards: s,
            partnerCards: h,
            monthlyRewardsReady: g,
            youtubeCard: d,
            codeBlurpleCard: x,
            xboxEnabled: a,
            glowingPerkId: n,
        });
    let f = null != d ? { card: d, backgroundAssetUrl: nk, blurTint: "#3E000C" } : null,
        p = null != f ? f.card.id : null,
        N = a && null == f,
        A = s.length > 0 || a || null != l || null != r || null != x || (null != d && d.id !== p) || null != m,
        b = tQ(
            [
                null != m && (0, c.jsx)(tL.S, { ...m, containerClassName: tB.Nr, glowing: n === m.id }, m.id),
                null != x && (0, c.jsx)(tL.S, { ...x, containerClassName: tB.Nr, glowing: n === x.id }, x.id),
                null != d &&
                    d.id !== p &&
                    (0, c.jsx)(
                        tL.S,
                        { ...d, containerClassName: tB.Nr, glowing: n === d.id, autoClickCta: n === d.id },
                        d.id,
                    ),
                a &&
                    (0, c.jsx)(
                        nb,
                        { containerClassName: tB.Nr, glowing: n === nr.XBOX_PREMIUM_PERK_CARD_ID },
                        nr.XBOX_PREMIUM_PERK_CARD_ID,
                    ),
                null != l && (0, c.jsx)(tL.S, { ...l, containerClassName: tB.Nr, glowing: n === l.id }, l.id),
                null != r && (0, c.jsx)(tL.S, { ...r, containerClassName: tB.Nr, glowing: n === r.id }, r.id),
            ].filter(o.isValidElement),
            s,
            (e) => (0, c.jsx)(tH, { component: e }, e.id),
        ),
        j = null;
    return (null != f
        ? (j = (0, c.jsx)(n2, {
              card: f.card,
              backgroundAssetUrl: f.backgroundAssetUrl,
              blurTint: f.blurTint,
              glowing: t === n1 || n === f.card.id,
              autoClickCta: n === f.card.id,
          }))
        : N && (j = (0, c.jsx)("div", { className: tV.JE, children: (0, c.jsx)(nh, { glowing: t === n1 }) })),
    null != j || A)
        ? (0, c.jsx)(tF, {
              id: n1,
              sectionClassName: u()(t1.uW, t1.Uv, t1.qr),
              heading: (0, c.jsx)(eK.D, {
                  variant: "nitro-sm",
                  className: u()(tB.R_, tV.U6),
                  children: e_.intl.string(e_.t.NG1e6l),
              }),
              beforeGrid: j,
              grid: A ? b : null,
          })
        : null;
}
var n6 = n(313133),
    n5 = n(67423);
let n8 = function (e) {
    let { isVisible: t, premiumSubscription: i, churnDiscountOffer: s, discountedPrice: a } = e,
        { analyticsLocations: l } = (0, A.Ay)(N.A.CHURN_DISCOUNT_PERSISTENT_CTA),
        r = (0, ti.z)({
            transform: t ? "translateY(-100%)" : "translateY(0%)",
            opacity: +!!t,
            config: { tension: 120, friction: 12 },
        });
    return (0, c.jsx)(tn.animated.div, {
        className: u()(n6.iE, { [n6.q4]: !t }),
        style: r,
        children: (0, c.jsxs)("div", {
            className: n6.iJ,
            children: [
                (0, c.jsx)("img", { alt: "", src: n5, className: n6.oU }),
                (0, c.jsxs)("div", {
                    className: n6.iQ,
                    children: [
                        (0, c.jsx)(eK.D, {
                            variant: "heading-sm/semibold",
                            color: "text-strong",
                            children: e_.intl.format(e_.t["3yZP0G"], { percent: s.discount.amount }),
                        }),
                        (0, c.jsx)(q.E, {
                            variant: "body-sm/medium",
                            color: "text-default",
                            children: e_.intl.format(e_.t["3Q4wCy"], {
                                numMonths: s.discount.intervalCount,
                                discountedPrice: a,
                                billingPeriod: (0, el.Ke)(s.discount.intervalType),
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
                                n.e(489361),
                                n.e(227853),
                                n.e(470126),
                                n.e(286615),
                                n.e(735042),
                                n.e(311541),
                                n.e(795854),
                                n.e(870088),
                                n.e(300641),
                                n.e(638282),
                                n.e(966366),
                                n.e(795345),
                                n.e(153302),
                                n.e(807003),
                                n.e(88683),
                                n.e(983513),
                                n.e(216806),
                                n.e(363094),
                                n.e(665509),
                                n.e(70379),
                                n.e(417333),
                                n.e(513677),
                                n.e(11301),
                                n.e(544571),
                                n.e(959880),
                                n.e(29159),
                                n.e(813451),
                                n.e(364827),
                                n.e(486137),
                                n.e(80421),
                                n.e(206027),
                                n.e(393471),
                                n.e(637492),
                                n.e(678157),
                                n.e(990067),
                                n.e(538513),
                                n.e(325047),
                                n.e(809962),
                                n.e(594161),
                                n.e(435432),
                                n.e(492618),
                                n.e(80347),
                                n.e(52513),
                            ]).then(n.bind(n, 336888));
                            return (t) =>
                                (0, c.jsx)(e, {
                                    ...t,
                                    premiumSubscription: i,
                                    analyticsLocations: l,
                                    initialStep: eS.g.CONFIRM_DISCOUNT,
                                });
                        }),
                }),
            ],
        }),
    });
};
var n7 = n(761508),
    n9 = n(151869),
    n4 = n(62617),
    ie = n(387103);
function it(e) {
    let { alt: t, ariaLabel: n, ariaHidden: i, role: s, width: a, height: l, className: r, style: d } = e,
        u = o.useMemo(
            () => (0, n4.H)({ width: a, height: l, intrinsicWidth: 288, intrinsicHeight: 192, style: d }),
            [a, l, d],
        );
    return (0, c.jsx)("img", {
        style: u,
        src: ie.A,
        className: (0, n4.Z)(r),
        alt: t,
        "aria-label": n,
        "aria-hidden": i,
        role: s ?? "img",
    });
}
let ii =
    "https://cdn.discordapp.com/assets/content/a89ff8a07704142beff857453a6c8aa15400cf711f8fe3cbbfa7ff4f0b2a334f.svg";
function is(e) {
    let { alt: t, ariaLabel: n, ariaHidden: i, role: s, width: a, height: l, className: r, style: d } = e,
        u = o.useMemo(
            () => (0, n4.H)({ width: a, height: l, intrinsicWidth: 288, intrinsicHeight: 162, style: d }),
            [a, l, d],
        );
    return (0, c.jsx)("img", {
        style: u,
        src: ii,
        className: (0, n4.Z)(r),
        alt: t,
        "aria-label": n,
        "aria-hidden": i,
        role: s ?? "img",
    });
}
var ia = n(93712);
function il(e) {
    let { alt: t, ariaLabel: n, ariaHidden: i, role: s, width: a, height: l, className: r, style: d } = e,
        u = o.useMemo(
            () => (0, n4.H)({ width: a, height: l, intrinsicWidth: 288, intrinsicHeight: 192, style: d }),
            [a, l, d],
        );
    return (0, c.jsx)("img", {
        style: u,
        src: ia.A,
        className: (0, n4.Z)(r),
        alt: t,
        "aria-label": n,
        "aria-hidden": i,
        role: s ?? "img",
    });
}
var ir = n(954952),
    ic = n(78211);
function io(e) {
    let { alt: t, ariaLabel: n, ariaHidden: i, role: s, width: a, height: l, className: r, style: d } = e,
        u = o.useMemo(
            () => (0, n4.H)({ width: a, height: l, intrinsicWidth: 288, intrinsicHeight: 162, style: d }),
            [a, l, d],
        );
    return (0, c.jsx)("img", {
        style: u,
        src: "https://cdn.discordapp.com/assets/content/2d617cf5c40353ca4ec6ac76e1a48f6781439c18db06b8cfab0f194358abe555.svg",
        className: (0, n4.Z)(r),
        alt: t,
        "aria-label": n,
        "aria-hidden": i,
        role: s ?? "img",
    });
}
var id = n(95278);
function iu(e) {
    let { alt: t, ariaLabel: n, ariaHidden: i, role: s, width: a, height: l, className: r, style: d } = e,
        u = o.useMemo(
            () => (0, n4.H)({ width: a, height: l, intrinsicWidth: 288, intrinsicHeight: 162, style: d }),
            [a, l, d],
        );
    return (0, c.jsx)("img", {
        style: u,
        src: "https://cdn.discordapp.com/assets/content/8a9a80f2b924da025612a160c7dc74c5e0fe675a90e3424737e6c5927739a6d0.svg",
        className: (0, n4.Z)(r),
        alt: t,
        "aria-label": n,
        "aria-hidden": i,
        role: s ?? "img",
    });
}
function im(e) {
    let { alt: t, ariaLabel: n, ariaHidden: i, role: s, width: a, height: l, className: r, style: d } = e,
        u = o.useMemo(
            () => (0, n4.H)({ width: a, height: l, intrinsicWidth: 288, intrinsicHeight: 162, style: d }),
            [a, l, d],
        );
    return (0, c.jsx)("img", {
        style: u,
        src: "https://cdn.discordapp.com/assets/content/3ba8fce33a4733cdbadc10ac378d1b5523b0c0961e7edc74372c159e3009727f.svg",
        className: (0, n4.Z)(r),
        alt: t,
        "aria-label": n,
        "aria-hidden": i,
        role: s ?? "img",
    });
}
var ix = n(996682);
function ig(e) {
    let { color: t = e$.A.colors.ICON_STRONG, "aria-label": n, "aria-hidden": i, role: s, width: a, height: l } = e,
        r = o.useMemo(() => (0, n4.H)({ width: a, height: l, intrinsicWidth: 100, intrinsicHeight: 80 }), [a, l]);
    return (0, c.jsxs)("svg", {
        ...(0, ix.A)({ "aria-label": n, "aria-hidden": i, role: s }),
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
function ih(e) {
    let { alt: t, ariaLabel: n, ariaHidden: i, role: s, width: a, height: l, className: r, style: d } = e,
        u = o.useMemo(
            () => (0, n4.H)({ width: a, height: l, intrinsicWidth: 288, intrinsicHeight: 162, style: d }),
            [a, l, d],
        );
    return (0, c.jsx)("img", {
        style: u,
        src: "https://cdn.discordapp.com/assets/content/1314d17fb23c01337cac4bfdaaff48c5e6ac1f515b0647f0964922b988f095c1.svg",
        className: (0, n4.Z)(r),
        alt: t,
        "aria-label": n,
        "aria-hidden": i,
        role: s ?? "img",
    });
}
var ip = n(78701);
function iN(e) {
    let { alt: t, ariaLabel: n, ariaHidden: i, role: s, width: a, height: l, className: r, style: d } = e,
        u = o.useMemo(
            () => (0, n4.H)({ width: a, height: l, intrinsicWidth: 288, intrinsicHeight: 192, style: d }),
            [a, l, d],
        );
    return (0, c.jsx)("img", {
        style: u,
        src: ip.A,
        className: (0, n4.Z)(r),
        alt: t,
        "aria-label": n,
        "aria-hidden": i,
        role: s ?? "img",
    });
}
var iA = n(462887),
    ib = n(736653),
    ij = n(462463),
    iE = n(219882),
    iC = n(105909),
    iT = n(208223),
    iI = n(731738),
    iR = n(913379),
    iv = n(403362),
    i_ = n(286348),
    iy = n(923079),
    iP = n(362164),
    iS = (((l = {}).WHATS_NEW = "whats_new"), (l.FAVORITES = "favorites"), l),
    iD = n(696292),
    iM = n(914313),
    iO = n(321538),
    ik = n(892227),
    iU = n(81466),
    iL = n(892702),
    iw = n(749012);
let iG = function () {
    let { passesGeneralUIInvariant: e, programReward: t } = (0, B.F)();
    if (!e || null == t) return null;
    let n =
        null != t.next_reward_date && "" !== t.next_reward_date
            ? Math.max(1, (0, ik.default)(new Date(t.next_reward_date), new Date()))
            : null;
    return (0, c.jsxs)("div", {
        className: iw.kL,
        children: [
            null != n &&
                (0, c.jsxs)("div", {
                    className: iw.nM,
                    children: [
                        (0, c.jsxs)("div", {
                            className: iw.Pf,
                            children: [
                                (0, c.jsx)(iU.CalendarIcon, { size: "sm", color: e$.A.colors.TEXT_DEFAULT }),
                                (0, c.jsx)(q.E, {
                                    variant: "body-sm/medium",
                                    color: "text-default",
                                    children: e_.intl.string(iL.default.H2M13c),
                                }),
                            ],
                        }),
                        (0, c.jsx)(q.E, {
                            variant: "body-sm/medium",
                            color: "text-default",
                            children: e_.intl.format(iL.default.xedPIb, { days: n }),
                        }),
                    ],
                }),
            null != n && t.total_rewarded_from_program > 0 && (0, c.jsx)("div", { className: iw.yF }),
            t.total_rewarded_from_program > 0 &&
                (0, c.jsxs)("div", {
                    className: iw.nM,
                    children: [
                        (0, c.jsxs)("div", {
                            className: iw.Pf,
                            children: [
                                (0, c.jsx)(eQ.OrbsIcon, { size: "sm", color: e$.A.colors.TEXT_DEFAULT }),
                                (0, c.jsx)(q.E, {
                                    variant: "body-sm/medium",
                                    color: "text-default",
                                    children: e_.intl.string(iL.default.F7Bhsg),
                                }),
                            ],
                        }),
                        (0, c.jsx)(q.E, {
                            variant: "body-sm/medium",
                            color: "text-default",
                            children: e_.intl.format(iL.default.UDwsvL, { orbsCount: t.total_rewarded_from_program }),
                        }),
                    ],
                }),
        ],
    });
};
var iB = n(577090),
    iH = n(799544);
function iV(e) {
    var t;
    let n,
        i,
        s,
        a,
        l,
        r,
        { shouldShowBonusOrbsUX: d, multiplier: m } = (0, iM.lk)(iB.rE.NITRO_HOME_MARKETING),
        { isEligible: g, programReward: h } = (0, B.F)();
    return {
        nitroOrbsRewardsCard:
            ((t = (0, o.useMemo)(
                () =>
                    !g || null == h || null == h.reward_amount || h.reward_amount <= 0
                        ? null
                        : {
                              id: nr.NITRO_ORBS_REWARDS_CARD_ID,
                              title: e_.intl.string(iL.default.hx5AFp),
                              description: e_.intl.format(iL.default.wq3CF2, { orbsCount: h.reward_amount }),
                              primaryAsset: "/assets/8f530451dce1ccc0.svg",
                              primaryAssetClassName: u()(iH.lH, iH.yK),
                              footerContent: (0, c.jsx)(iG, {}),
                              ctaText: e_.intl.string(iL.default.BxjHiu),
                              onCtaClick: () => (0, y.pX)(ep.BVt.COLLECTIBLES_SHOP_WITH_TAB(e7.G2.ORBS)),
                          },
                [g, h],
            )),
            (n = (0, iy.A)({ location: "useNorbsNitroOrbsRewardsCard" })),
            (i = (0, x.bG)([S.default], () => S.default.getCurrentUser())),
            (s = i?.perks != null),
            (l = null != (a = i?.premiumType) ? String(a) : "none"),
            (r = null != t),
            (0, o.useEffect)(() => {
                r &&
                    null != e &&
                    iR.A.increment({
                        name: iI.K.NORBS_NITRO_ORBS_CARD_STATE,
                        tags: [`experience:${n}`, `surface:${e}`, `perks_loaded:${s}`, `premium_tier:${l}`],
                    });
            }, [r, e, n, s, l]),
            (0, o.useMemo)(() => {
                if (null == t) return null;
                switch (n) {
                    case iy.m.DEFAULT:
                        return t;
                    case iy.m.DEPRECATED_XBOX:
                    case iy.m.REMOVED:
                    case iy.m.REMOVED_XBOX:
                        return null;
                    case iy.m.DEPRECATED:
                        return {
                            ...t,
                            title: e_.intl.string(iP.default.LG4Fft),
                            description: e_.intl.format(iP.default["69NJ0X"], { date: i_.Ds }),
                            pillText: e_.intl.formatToPlainString(e_.t["7D8r4F"], {
                                expiryDate: i_.Ds.toLocaleDateString(e_.intl.currentLocale, {
                                    month: "short",
                                    day: "numeric",
                                }),
                            }),
                            footerContent: void 0,
                        };
                    default:
                        return (0, iv.xb)(n);
                }
            }, [t, n])),
        questOrbMultiplierCard: (0, o.useMemo)(
            () =>
                d
                    ? {
                          id: nr.QUEST_ORB_MULTIPLIER_CARD_ID,
                          title: e_.intl.string(e_.t.Csf5Ol),
                          description: e_.intl.format(e_.t.NpUfej, { bonusOrbMultiplier: m }),
                          primaryAsset:
                              "https://cdn.discordapp.com/assets/content/6a45cf480a4894d29a155fbc23df4dca701a69e7f09227ef964a61bdb6e5833a.png",
                          ctaText: e_.intl.string(e_.t.jVcuVY),
                          onCtaClick: () => (0, iO.mA)({ fromContent: iD.u.NITRO_HOME_PERK_CARD }),
                          primaryAssetClassName: iH.Nf,
                      }
                    : null,
            [d, m],
        ),
    };
}
var iF = n(793943),
    iW = n(169099),
    iz = n(506988),
    iK = n(590202),
    iX = n(332560),
    iY = n(62234),
    iq = n(324061),
    iZ = n(296042),
    iJ = n(804564),
    iQ = n(818349),
    i$ = n(419490),
    i0 = n(424739),
    i1 = n(572164),
    i2 = n(271597),
    i3 = n(815460),
    i6 = n(464132),
    i5 = n(977715),
    i8 = n(757036),
    i7 = n(173602),
    i9 = n(318286),
    i4 = n(869649),
    se = n(812836),
    st = n(70283),
    sn = n(861304),
    si = n(470739),
    ss = n(655752),
    sa = n(764231),
    sl = n(627380),
    sr = n(814014),
    sc = n(714206);
let so =
        "https://cdn.discordapp.com/assets/content/cd580e29aa6ad4aa731dba64c23331d6bc556ad2e236ec1b5781206f6e71cb50.svg",
    sd =
        "https://cdn.discordapp.com/assets/content/7bb191dd09571f8910a367c7cf35b500ea7b64dde29309c7c74831cc16b1dc1d.png",
    su =
        "https://cdn.discordapp.com/assets/content/c0c412ad58e2520901e2cb967308eb432d0b349b3b5f54b14f141e12b80f7d42.svg";
function sm() {
    let e,
        t,
        n,
        i,
        s,
        a,
        l,
        r,
        d,
        m,
        g,
        h,
        f,
        p,
        b,
        { shouldCountOrbsCardState: j = !0 } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
        { analyticsLocations: E } = (0, A.Ay)(N.A.PREMIUM_MARKETING_PERK_CARD),
        C = (0, ij.A)({ analyticsLocations: E }),
        T = (0, ij.A)({ analyticsLocations: E, shouldOpenDisplayNameStyles: !0 }),
        I = (0, o.useCallback)(() => {
            (0, ei.openUserSettings)(en.WebUserSettings.APPEARANCE_IN_APP_ICON_CATEGORY);
        }, []),
        R =
            ((e = (0, x.bG)([S.default], () => S.default.getCurrentUser())),
            (t = e?.isFractionalPremiumWithNoStandardSub() ?? !1),
            (n = (0, iC.$F)()),
            (i = (0, iC.Xb)()),
            (s = n?.status === iC.Wo.UPCOMING || t),
            (a = n?.status === iC.Wo.WITHHELD),
            (l = s || a),
            (r = (0, iT.N)(n?.id)),
            (d = (function () {
                let e = (0, iC.$F)(),
                    t = (0, ss.P)(),
                    n = (0, iC.Xb)();
                if (null == e || null == t || null == n || e.status === iC.Wo.WITHHELD) return null;
                let i = eR()(),
                    s = eR()(n),
                    a = t.tenureReqNumMonths,
                    l = s.clone(),
                    r = s.clone().add(a, "months").diff(l);
                return Math.max(0, Math.min(1, (i.diff(l) - 864e5) / r));
            })()),
            (m = (0, x.bG)([$.Ay], () => $.Ay.useReducedMotion) && !l),
            (g = (0, sl.t)()),
            (h = (0, ss.P)()),
            (0, o.useMemo)(() => {
                let e,
                    s = null != h ? e_.intl.string(h.nameUnformattedNitro) : void 0;
                null == n
                    ? t && (e = (0, sa.T)(tT.Ac.PREMIUM_TENURE_1_MONTH, 1) ?? void 0)
                    : (e =
                          n.status === iC.Wo.UPCOMING
                              ? e_.intl.formatToPlainString(e_.t.a1eKDi, { days: g?.days ?? 0 })
                              : n.status === iC.Wo.WITHHELD
                                ? ((0, sa.T)(n.id, n.tenureReqNumMonths) ?? void 0)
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
                                  })(g, s) ??
                                  (0, sa.T)(n.id, n.tenureReqNumMonths) ??
                                  void 0));
                let a = null;
                return (
                    null != r ? (a = l || m ? r.standard : r.ambientLarge) : t && (a = sc),
                    {
                        id: nr.TENURE_BADGE_CARD_ID,
                        title:
                            null != n ? e_.intl.string(n.nameUnformattedNitro) : t ? e_.intl.string(e_.t.tx9Fvw) : "",
                        pillText: e_.intl.string(e_.t["jyYgZ+"]),
                        primaryAsset: a,
                        primaryAssetClassName: u()(sr.pq, { [sr.rX]: l, [sr.kE]: m }),
                        caption: null != i ? e_.intl.formatToPlainString(e_.t.Hu4jfi, { date: new Date(i) }) : void 0,
                        description: e,
                        subscriptionRequired: !0,
                        progress: d ?? void 0,
                        ctaText: e_.intl.string(e_.t.jVcuVY),
                        onCtaClick: () => {
                            ((0, sn.default)({
                                actionName: "badge_directory_opened",
                                displayedUserId: S.default.getCurrentUser()?.id,
                                isSociallyNavigated: !1,
                                hasUnreadIndicator: !1,
                                source: "nitro_home",
                            }),
                                (0, si.openBadgeDirectoryModal)({ initialBadgeId: st.$.PREMIUM_TENURE }));
                        },
                    }
                );
            }, [n, r, l, m, i, d, t, g, h])),
        { nitroOrbsRewardsCard: v, questOrbMultiplierCard: _ } = iV(j ? iS.WHATS_NEW : null),
        y =
            ((f = (0, i8.L)(tT.PremiumTypes.TIER_2)),
            (p = (0, iE.rX)()),
            (0, o.useMemo)(
                () =>
                    f && p
                        ? {
                              id: nr.NITRO_FILE_UPLOAD_WHATS_NEW_CARD_ID,
                              title: e_.intl.string(i7.default["/cV3ka"]),
                              description: e_.intl.string(i7.default.H523FI),
                              primaryAsset: (0, c.jsx)(ic.I, { alt: "", ariaHidden: !0 }),
                          }
                        : null,
                [f, p],
            )),
        P = (function () {
            let e = (0, i0.H)("autoclips_ea:nitro_home_tile"),
                t = "auto" === (0, i6.U)().value,
                { analyticsLocations: n } = (0, A.Ay)(N.A.PREMIUM_MARKETING_PERK_CARD);
            return (0, o.useMemo)(
                () =>
                    e
                        ? {
                              id: nr.AUTOCLIPS_CARD_ID,
                              title: e_.intl.string(i5.default["5VA1HL"]),
                              description: e_.intl.string(i5.default.TvE3md),
                              primaryAsset: (0, c.jsx)(iJ.f, { alt: "", ariaHidden: !0 }),
                              ctaText: e_.intl.string(t ? e_.t.RzWDqY : e_.t.uw9zI7),
                              ctaVariant: t ? "secondary" : void 0,
                              onCtaClick: () => {
                                  "auto" === (0, iQ.r)((0, i1.T)(), i$.Ay.getEnableAutoclipping())
                                      ? (0, i2.p)({ analyticsLocations: n })
                                      : (0, i3.C)({ variant: "mode_picker", source: "nitro_home_perk_card" });
                              },
                          }
                        : null,
                [e, t, n],
            );
        })(),
        D =
            ((b = (0, iq.A)("useHexagonCampaignWhatsNewPerkCard")),
            o.useMemo(
                () =>
                    b
                        ? {
                              id: nr.HEXAGON_CAMPAIGN_CARD_ID,
                              pillText: e_.intl.string(e_.t.y2b7CA),
                              title: e_.intl.string(iZ.default["fShp/D"]),
                              description: e_.intl.string(iZ.default.MDycja),
                              primaryAsset: (0, c.jsx)(iW.r, { alt: "", ariaHidden: !0, width: 256 }),
                              ctaText: e_.intl.string(e_.t.uw9zI7),
                              onCtaClick: () => {
                                  ((0, iX.iM)({
                                      content: iz.uF.NITRO_HOME_PERK_CARD,
                                      questContentCTA: iK.Cy.OPEN_AD_PERK_MODAL,
                                  }),
                                      (0, iY.v6)());
                              },
                          }
                        : null,
                [b],
            )),
        M = (function () {
            let e = (0, i4.q)("nitro_home_whats_new"),
                { analyticsLocations: t } = (0, A.Ay)(N.A.PREMIUM_MARKETING_PERK_CARD);
            return (0, o.useMemo)(
                () =>
                    e
                        ? {
                              id: nr.PHOENIX_CARD_ID,
                              pillText: e_.intl.string(e_.t.EYxi0o),
                              title: e_.intl.string(se.default["9Lypny"]),
                              description: e_.intl.string(se.default.PmXq4H),
                              primaryAsset:
                                  "https://cdn.discordapp.com/assets/content/5d77e78e8b250d3d38ae14b92acbe15e0e82d3f416b0158f4bc42545be9fc900.png",
                              ctaText: e_.intl.string(se.default.hDwsMZ),
                              onCtaClick: () => {
                                  (0, i9.h)({ analyticsLocations: t });
                              },
                          }
                        : null,
                [e, t],
            );
        })();
    return (0, o.useMemo)(() => {
        let e = [
                v,
                _,
                {
                    id: nr.DISPLAY_NAME_STYLES_CARD_ID,
                    title: e_.intl.string(e_.t.OLtTrt),
                    description: e_.intl.string(e_.t["di/pXR"]),
                    onCtaClick: T,
                    ctaText: e_.intl.string(e_.t.jVcuVY),
                    primaryAsset: so,
                },
                {
                    id: nr.CLIENT_THEMES_CARD_ID,
                    title: e_.intl.string(e_.t.acc6h6),
                    description: e_.intl.formatToPlainString(e_.t.WQazjs, { themeCount: 20 }),
                    primaryAsset: su,
                    ctaText: e_.intl.string(e_.t.jVcuVY),
                    onCtaClick: () => {
                        (0, iF.nf)(iF.HP.CUSTOM_THEME);
                    },
                },
                {
                    id: nr.PERMADECOS_CARD_ID,
                    title: e_.intl.string(e_.t.L14NZN),
                    description: e_.intl.string(e_.t.eCZkAI),
                    primaryAsset: (0, c.jsx)(iN, { alt: "", ariaHidden: !0 }),
                    ctaText: e_.intl.string(e_.t.jVcuVY),
                    onCtaClick: C,
                },
                {
                    id: nr.CUSTOM_APP_ICONS_CARD_ID,
                    title: e_.intl.string(e_.t["GU+wqh"]),
                    description: e_.intl.string(e_.t["1uPk1Z"]),
                    primaryAsset: sd,
                    ctaText: e_.intl.string(e_.t.y9TxXV),
                    onCtaClick: I,
                },
            ],
            t = (e = e.filter((e) => null != e))[0].featured,
            n = t ? 5 : 6;
        return (
            e.splice(+!!t, 0, R),
            null != y && e.splice(2, 0, y),
            null != P && e.splice(2, 0, P),
            null != M && e.splice(2, 0, M),
            null != D && e.splice(Math.min(2, e.length), 0, D),
            e.length > n && e.splice(n, e.length - n),
            e
        );
    }, [R, v, _, y, P, D, M, I, C, T]);
}
let sx = "/assets/1eb1b74667b4c0f0.svg",
    sg = "/assets/983b60e4fcaf973b.svg";
var sh =
    (((r = {}).BEST_OF_NITRO = "bestof"),
    (r.APPEARANCE_STYLE = "appearance"),
    (r.UPGRADES = "upgrades"),
    (r.VIP_EXTRAS = "vip"),
    r);
let sf = [
    { id: "bestof", label: () => e_.intl.string(e_.t.q1u7nQ) },
    { id: "appearance", label: () => e_.intl.string(e_.t.CUnZkZ) },
    { id: "upgrades", label: () => e_.intl.string(e_.t.KC5q8v) },
    { id: "vip", label: () => e_.intl.string(e_.t.DjEAcv) },
];
var sp = n(18290);
function sN(e) {
    return e.id;
}
function sA(e) {
    let { glowingPerkId: t = null } = e,
        n = (function () {
            let e = (0, ib.DP)(),
                t = (0, iC.Lh)(),
                n = (0, iT.N)(t)?.standard ?? null,
                { analyticsLocations: i } = (0, A.Ay)(N.A.PREMIUM_MARKETING_PERK_CARD),
                s = (0, o.useCallback)(() => {
                    (0, ei.openUserSettings)(en.WebUserSettings.APPEARANCE_THEME_CATEGORY, { analyticsLocations: i });
                }, [i]),
                a = (0, o.useCallback)(() => {
                    (0, ei.openUserSettings)(en.WebUserSettings.PREMIUM_GUILD_SUBSCRIPTIONS_PANEL, {
                        analyticsLocations: i,
                    });
                }, [i]),
                l = (0, o.useCallback)(() => {
                    (0, ei.openUserSettings)(en.WebUserSettings.APPEARANCE_IN_APP_ICON_CATEGORY, {
                        analyticsLocations: i,
                    });
                }, [i]),
                r = (0, o.useCallback)(() => {
                    (0, y.pX)(ep.BVt.COLLECTIBLES_SHOP);
                }, []),
                d = (0, o.useCallback)(() => {
                    (0, ei.openUserSettings)(en.WebUserSettings.SOUNDBOARD_CATEGORY, { analyticsLocations: i });
                }, [i]),
                u = (0, ij.A)({ analyticsLocations: i }),
                m = (0, ij.A)({ analyticsLocations: i, shouldOpenDisplayNameStyles: !0 }),
                x = sm({ shouldCountOrbsCardState: !1 }),
                g = (0, o.useMemo)(() => x.map((e) => e?.id), [x]),
                { nitroOrbsRewardsCard: h, questOrbMultiplierCard: f } = iV(iS.FAVORITES),
                p = (0, o.useMemo)(
                    () => [
                        {
                            id: nr.SERVER_BOOSTS_CARD_ID,
                            title: e_.intl.formatToPlainString(e_.t.pWySes, { boostCount: 2, percentageOff: 30 }),
                            description: e_.intl.formatToPlainString(e_.t.cWFUoT, { boostCount: 2, percentageOff: 30 }),
                            subscriptionRequired: !0,
                            ctaText: e_.intl.string(e_.t.jVcuVY),
                            onCtaClick: a,
                            primaryAsset: (0, c.jsx)(it, { alt: "", ariaHidden: !0 }),
                            categories: ["bestof", "upgrades"],
                        },
                        {
                            id: nr.PROFILES_CARD_ID,
                            title: e_.intl.string(e_.t.xDRab3),
                            description: e_.intl.string(e_.t.yn6fWA),
                            ctaText: e_.intl.string(e_.t.jVcuVY),
                            onCtaClick: u,
                            primaryAsset: (0, c.jsx)(is, { alt: "", ariaHidden: !0 }),
                            categories: ["bestof", "appearance"],
                        },
                        {
                            id: nr.HD_VIDEO_CARD_ID,
                            title: e_.intl.string(e_.t["/mQ5gg"]),
                            description: e_.intl.string(e_.t["7WwAXh"]),
                            primaryAsset: (0, c.jsx)(il, { alt: "", ariaHidden: !0 }),
                            categories: ["bestof", "upgrades"],
                        },
                        {
                            id: nr.CLIENT_THEMES_CARD_ID,
                            title: e_.intl.string(e_.t.acc6h6),
                            description: e_.intl.formatToPlainString(e_.t.WQazjs, { themeCount: 20 }),
                            ctaText: e_.intl.string(e_.t.jVcuVY),
                            onCtaClick: s,
                            primaryAsset: su,
                            categories: ["bestof", "appearance"],
                        },
                        {
                            id: nr.MORE_EMOJIS_CARD_ID,
                            title: e_.intl.string(e_.t.D8vIDT),
                            description: e_.intl.string(e_.t.DRMecB),
                            primaryAsset: (0, c.jsx)(ir.n, { alt: "", ariaHidden: !0 }),
                            categories: ["bestof", "upgrades"],
                        },
                        {
                            id: nr.LARGE_UPLOADS_CARD_ID,
                            title: e_.intl.string(e_.t.nL1WZV),
                            description: (0, iE.M6)({
                                legacyCopy: e_.intl.formatToPlainString(e_.t.k8LC1w, { maxSizeMb: 500 }),
                                rolloutCopy: e_.intl.formatToPlainString(e_.t.teOTfv, {
                                    maxFileSize: (0, el.EJ)(tT.PremiumTypes.TIER_2, { useSpace: !1 }),
                                }),
                            }),
                            primaryAsset: (0, c.jsx)(ic.I, { alt: "", ariaHidden: !0 }),
                            categories: ["bestof", "upgrades"],
                        },
                        {
                            id: nr.CUSTOM_APP_ICONS_CARD_ID,
                            title: e_.intl.string(e_.t["GU+wqh"]),
                            description: e_.intl.string(e_.t["1uPk1Z"]),
                            ctaText: e_.intl.string(e_.t.jVcuVY),
                            onCtaClick: l,
                            primaryAsset: sd,
                            categories: ["appearance"],
                        },
                        {
                            id: nr.ENTRANCE_SOUNDS_CARD_ID,
                            title: e_.intl.string(e_.t.WJfCPi),
                            description: e_.intl.string(e_.t.liQKJR),
                            ctaText: e_.intl.string(e_.t.jVcuVY),
                            onCtaClick: d,
                            primaryAsset:
                                "https://cdn.discordapp.com/assets/content/61471321446262d980f72210a31bbce561d7021e51f4ea2988d63e413df9fe04.svg",
                            categories: ["appearance"],
                        },
                        {
                            id: nr.DISPLAY_NAME_STYLES_CARD_ID,
                            title: e_.intl.string(e_.t.OLtTrt),
                            description: e_.intl.string(e_.t["di/pXR"]),
                            onCtaClick: m,
                            ctaText: e_.intl.string(e_.t.jVcuVY),
                            primaryAsset: so,
                            categories: ["appearance"],
                        },
                        {
                            id: nr.CUSTOM_SOUNDS_CARD_ID,
                            title: e_.intl.string(e_.t["Cu/oFd"]),
                            description: e_.intl.string(e_.t.czj2aa),
                            primaryAsset: (0, c.jsx)(io, { alt: "", ariaHidden: !0 }),
                            categories: ["upgrades"],
                        },
                        {
                            id: nr.SPECIAL_STICKERS_CARD_ID,
                            title: e_.intl.string(e_.t.MQoVeb),
                            description: e_.intl.string(e_.t.HGCLZX),
                            primaryAsset: (0, c.jsx)("div", {
                                className: iH.Uc,
                                children: (0, c.jsx)(id.n, { alt: "", ariaHidden: !0 }),
                            }),
                            categories: ["upgrades"],
                        },
                        {
                            id: nr.SUPER_REACTIONS_CARD_ID,
                            title: e_.intl.string(e_.t.qERvAA),
                            description: e_.intl.string(e_.t.WkUWzx),
                            primaryAsset: (0, c.jsx)(iu, { alt: "", ariaHidden: !0 }),
                            categories: ["upgrades"],
                        },
                        {
                            id: nr.VIDEO_BACKGROUNDS_CARD_ID,
                            title: e_.intl.string(e_.t.ssVDYQ),
                            description: e_.intl.string(e_.t.aUSRMa),
                            primaryAsset: (0, iA.M)(e) ? sx : sg,
                            categories: ["upgrades"],
                        },
                        {
                            id: nr.EARLY_ACCESS_CARD_ID,
                            title: e_.intl.string(e_.t["g/KRY6"]),
                            description: e_.intl.string(e_.t.JzAmJc),
                            primaryAsset: (0, c.jsx)(im, { alt: "", ariaHidden: !0 }),
                            categories: ["vip"],
                        },
                        {
                            id: nr.BADGE_CARD_ID,
                            title: e_.intl.string(e_.t.Bn3CtB),
                            description: e_.intl.string(e_.t.LmENwu),
                            subscriptionRequired: !0,
                            primaryAsset:
                                null != n
                                    ? (0, c.jsx)("img", { src: n, alt: "", width: 160, draggable: "false" })
                                    : (0, c.jsx)(ig, { color: e$.A.colors.ICON_MUTED, "aria-hidden": !0 }),
                            categories: ["vip"],
                        },
                        {
                            id: nr.SPECIAL_MEMBER_PRICING_CARD_ID,
                            title: e_.intl.string(e_.t["MTD+7w"]),
                            description: e_.intl.string(e_.t.Bhs0s6),
                            ctaText: e_.intl.string(e_.t.dBJVnZ),
                            onCtaClick: r,
                            primaryAsset: (0, c.jsx)(ih, { alt: "", ariaHidden: !0 }),
                            categories: ["vip"],
                        },
                        null != h ? { ...h, categories: ["vip"] } : null,
                        null != f ? { ...f, categories: ["vip"] } : null,
                        {
                            id: nr.PERMADECOS_CARD_ID,
                            title: e_.intl.string(e_.t.L14NZN),
                            description: e_.intl.string(e_.t.eCZkAI),
                            primaryAsset: (0, c.jsx)(iN, { alt: "", ariaHidden: !0 }),
                            categories: ["vip"],
                        },
                    ],
                    [e, n, h, f, s, a, l, r, d, u, m],
                );
            return (0, o.useMemo)(() => p.filter((e) => null != e && !g.includes(e.id)), [p, g]);
        })(),
        i = null != t ? n.find((e) => e?.id === t) : null,
        [s, a] = (0, o.useState)(i?.categories[0] ?? sh.BEST_OF_NITRO),
        l = sf.find((e) => e.id === s)?.label(),
        r = n.filter((e) => null != e && e.categories.includes(s));
    return (0, c.jsxs)("div", {
        className: sp.uW,
        children: [
            (0, c.jsx)(eK.D, { variant: "nitro-sm", children: e_.intl.string(e_.t["Uh3+CA"]) }),
            (0, c.jsx)(n7.V, {
                type: "top-pill",
                look: "custom",
                selectedItem: s,
                onItemSelect: a,
                className: sp.Lq,
                "aria-label": e_.intl.string(e_.t["Uh3+CA"]),
                children: sf.map((e) =>
                    (0, c.jsx)(n7.V.Item, { id: e.id, className: sp.IC, children: e.label() }, e.id),
                ),
            }),
            (0, c.jsx)(
                n9.A,
                {
                    "aria-label": e_.intl.formatToPlainString(e_.t.akg5nT, { filterName: l }),
                    gap: 20,
                    className: sp.jG,
                    items: r,
                    getItemKey: sN,
                    renderItem: (e, n) =>
                        (0, c.jsx)(tL.S, { ...e, glowing: t === e.id, containerClassName: sp.Ui, listItemProps: n }),
                },
                s,
            ),
        ],
    });
}
var sb = n(72979);
let sj = function (e) {
    let { className: t } = e,
        n = (0, ib.DP)();
    return (0, c.jsx)("img", {
        className: u()(sb.D, t),
        src: (0, iA.M)(n) ? "/assets/3ebfa123a3805f56.svg" : "/assets/2ee0f277372e56e4.svg",
        alt: "",
    });
};
var sE = n(684251);
let sC = function (e) {
    let { children: t } = e;
    return (0, c.jsxs)("div", {
        className: u()(sE.kL, sE.Gd, sE.Eg),
        children: [(0, c.jsx)(sj, {}), (0, c.jsx)(ne, {}), t],
    });
};
function sT(e) {
    let { glowingPerkId: t = null } = e,
        n = sm(),
        { whatsNewCards: i } = t$(),
        s = tQ(
            n.filter((e) => null != e),
            i,
            (e) => (0, c.jsx)(tH, { component: e }, e.id),
        );
    return (0, c.jsx)(tF, {
        sectionClassName: tB.uW,
        heading: (0, c.jsx)(eK.D, { variant: "nitro-sm", className: tB.R_, children: e_.intl.string(e_.t.Aw5DRm) }),
        grid: (0, c.jsx)(c.Fragment, {
            children: s.map((e, n) => {
                if ((0, o.isValidElement)(e)) return e;
                let i = 0 === n && !0 === e.featured,
                    s = t === e.id;
                return (0, c.jsx)(
                    tL.S,
                    {
                        ...e,
                        glowing: s,
                        autoClickCta: s && e.id === nr.YOUTUBE_3PP_CARD_ID,
                        featured: i,
                        containerClassName: u()(tB.Nr, { [tB.Nq]: i }),
                    },
                    e.id,
                );
            }),
        }),
    });
}
var sI = n(621466),
    sR = n(315710);
function sv(e, t, n, i, s) {
    !(function (e, t, n, i) {
        let { block: s = "start", inline: a, focus: l = !1 } = i,
            r = (0, x.bG)([$.Ay], () => $.Ay.useReducedMotion),
            c = o.useRef(!1),
            d = o.useCallback(
                (e) => {
                    ((c.current = !0),
                        e.scrollIntoView({ behavior: l ? "instant" : r ? "auto" : "smooth", block: s, inline: a }),
                        l &&
                            (0, sI.vq)(e, HTMLElement) &&
                            (e.tabIndex < 0 && !e.hasAttribute("tabindex") && (e.tabIndex = -1),
                            e.focus({ preventScroll: !0 })));
                },
                [l, r, s, a],
            );
        (o.useEffect(() => {
            if (!t || c.current) return;
            if (l)
                return (function (e, t, n) {
                    let i = (0, X.Kg)(),
                        s = document.activeElement?.closest('[role="dialog"], [role="alertdialog"]'),
                        a = performance.now(),
                        l = !1,
                        r = !1,
                        c = null,
                        o = ["wheel", "touchstart", "touchmove", "pointerdown", "keydown"];
                    function d() {
                        for (let e of ((r = !0), null != c && cancelAnimationFrame(c), clearTimeout(m), x(), o))
                            document.removeEventListener(e, u, !0);
                    }
                    function u() {
                        (d(), n());
                    }
                    let m = setTimeout(u, 5e3),
                        x = (0, X.mc)(() => {
                            (0, X.PD)(i) && u();
                        });
                    for (let e of o) document.addEventListener(e, u, !0);
                    return (
                        !(function n() {
                            if (!r) {
                                if (performance.now() - a >= 5e3 || (0, X.PD)(i)) return void u();
                                if (s?.isConnected || (0, X.ue)() || (0, sR.se)()) l = !1;
                                else if (l) {
                                    let n = e();
                                    if (null != n && n.offsetHeight > 0) {
                                        (d(), t(n));
                                        return;
                                    }
                                } else l = !0;
                                c = requestAnimationFrame(n);
                            }
                        })(),
                        d
                    );
                })(e, d, () => {
                    c.current = !0;
                });
            let n = e();
            if (null != n && n.offsetHeight > 0) return void d(n);
            let i = !1,
                s = null,
                a = new ResizeObserver((e) => {
                    let t = e[0];
                    null == t || !(t.contentRect.height > 0) || c.current || i || (a.disconnect(), d(t.target));
                }),
                r = performance.now();
            return (
                !(function t() {
                    if (i || performance.now() - r > 5e3) return;
                    let n = e();
                    null != n ? (n.offsetHeight > 0 ? d(n) : a.observe(n)) : (s = requestAnimationFrame(t));
                })(),
                () => {
                    ((i = !0), null != s && cancelAnimationFrame(s), a.disconnect());
                }
            );
        }, [t, d, l, ...n]),
            o.useEffect(() => {
                t || (c.current = !1);
            }, [t]));
    })(() => document.getElementById(e), t, [e], { block: n, inline: i, focus: s });
}
let s_ = "/assets/cd2be35d285d4675.svg",
    sy = (e) => {
        let { userId: t } = e,
            n = (0, m.zy)();
        (o.useEffect(() => {
            ((0, G.Ay)(), null != t && (0, V.A)(t));
        }, [t]),
            o.useEffect(() => {
                E(!0);
            }, []),
            (0, v.P)(R));
        let i = o.useRef(null),
            s = o.useRef(null),
            a = (0, x.bG)([M.A], () => M.A.getPremiumTypeSubscription()),
            { isReady: l, programReward: r } = (0, B.F)(),
            {
                scrollTargetId: d,
                glowingSectionId: h,
                glowingPerkId: f,
                scrollBlock: p,
                scrollInline: b,
            } = o.useMemo(() => {
                let e,
                    t = new URLSearchParams(n.search),
                    i = t.get("perk"),
                    s = t.get(ny.x),
                    a = null != s && "" !== s ? s : "" !== (e = n.hash.slice(1)) ? e : null;
                return null != i
                    ? { scrollTargetId: i, glowingPerkId: i, scrollBlock: "center", scrollInline: "center" }
                    : null != a
                      ? { scrollTargetId: a, glowingSectionId: a, scrollBlock: "start" }
                      : {};
            }, [n.search, n.hash]);
        sv(d ?? "", null != d, p, b, d === ny.X);
        let [j, E] = o.useState(!1),
            C = (0, F.p)(),
            T = o.useRef(null),
            [I, _] = o.useState(!1),
            y = null != C && null != a && a.status === ep.Dmq.CANCELED,
            P = (0, W.iU)(tT.gD.PREMIUM_MONTH_TIER_2, C, a),
            S = !I && y,
            D = (0, x.bG)([H.A], () => (null != t ? H.A.getUserProfile(t) : null)),
            { analyticsLocations: k } = (0, A.Ay)(N.A.PREMIUM_SUBSCRIBER_NITRO_HOME),
            [U, K] = o.useState(!1);
        return null != D && (l || null != r)
            ? (0, c.jsxs)(w.Gt, {
                  className: u()(sE.xW, sE.Gd),
                  ref: i,
                  children: [
                      (0, c.jsx)(sC, {
                          children: (0, c.jsxs)(A.f5, {
                              value: k,
                              children: [
                                  (0, c.jsx)(L.L, {
                                      innerRef: T,
                                      onChange: (e) => _(e),
                                      threshold: 0.1,
                                      active: !0,
                                      children: (0, c.jsx)(tP, {
                                          buttonVisibilityRef: T,
                                          className: sE.v1,
                                          userDiscountOffer: C,
                                          discountedPrice: P,
                                      }),
                                  }),
                                  (0, c.jsx)(t3, {}),
                                  (0, c.jsx)(sT, { glowingPerkId: f }),
                                  (0, c.jsx)(n3, { glowingPerkId: f, glowingSectionId: h }),
                                  (0, c.jsx)(sA, { glowingPerkId: f }),
                                  (0, c.jsx)(z.A, {
                                      className: sE.Zy,
                                      location: N.A.PREMIUM_MARKETING_GIFT_SECTION,
                                      analyticsLocation: { page: ep.liQ.NITRO_HOME, section: ep.JJy.GIFT_BANNER },
                                  }),
                                  (0, c.jsx)("div", { className: sE.hz }),
                                  (0, c.jsx)(L.L, {
                                      innerRef: s,
                                      onChange: (e) => {
                                          e &&
                                              !U &&
                                              (O.default.track(ep.HAw.PREMIUM_MARKETING_SURFACE_REACHED_BOTTOM, {
                                                  location_stack: k,
                                              }),
                                              K(!0));
                                      },
                                      children: (0, c.jsx)("div", { ref: s, className: sE._Z }),
                                  }),
                                  (0, c.jsx)("img", {
                                      src: s_,
                                      className: sE.Kw,
                                      width: 112,
                                      height: 85,
                                      alt: e_.intl.string(e_.t.X4IxWL),
                                  }),
                              ],
                          }),
                      }),
                      y &&
                          null != P &&
                          (0, c.jsx)(n8, {
                              isVisible: S && j,
                              premiumSubscription: a,
                              churnDiscountOffer: C,
                              discountedPrice: P,
                          }),
                  ],
              })
            : (0, c.jsxs)("div", {
                  className: u()(sE.kL, sE.Lq, sE.TN, sE.Eg),
                  children: [(0, c.jsx)(ne, {}), (0, c.jsx)("div", { className: sE.S, children: (0, c.jsx)(g.y, {}) })],
              });
    };
var sP = n(848245),
    sS = n(851746),
    sD = n(727949),
    sM = n(728666),
    sO = n(926239);
let sk =
    "https://cdn.discordapp.com/assets/content/3aa94cb4beecb43100d482e94a5a707f188e2e2315d9b15865689b51409c4d56.png";
var sU = n(124147),
    sL = n(185062);
let sw = `${sk} 1x, ${sU.A} 2x, ${sL.A} 3x`;
function sG(e) {
    let { alt: t, ariaLabel: n, ariaHidden: i, role: s, width: a, height: l, className: r, style: d } = e,
        u = o.useMemo(
            () => (0, n4.H)({ width: a, height: l, intrinsicWidth: 288, intrinsicHeight: 192, style: d }),
            [a, l, d],
        );
    return (0, c.jsx)("img", {
        style: u,
        src: sk,
        srcSet: sw,
        className: (0, n4.Z)(r),
        alt: t,
        "aria-label": n,
        "aria-hidden": i,
        role: s ?? "img",
    });
}
var sB = n(315629),
    sH = n(363075),
    sV = n(783420),
    sF = n(204413),
    sW = n(572079),
    sz = n(824069),
    sK = n(785007),
    sX = n(947910);
function sY(e) {
    let { value: t, planRadioOptions: n, className: i, ...s } = e,
        a = n.map((e) => {
            let n = e.value === t;
            return {
                name: (0, c.jsxs)("div", {
                    className: sX.VH,
                    children: [
                        n &&
                            null != e.badgeText &&
                            (0, c.jsx)("div", {
                                className: sX.fQ,
                                children: (0, c.jsx)(ef.E, { type: { text: e.badgeText }, variant: "primary" }),
                            }),
                        (0, c.jsxs)(Y.B, {
                            direction: "horizontal",
                            align: "center",
                            gap: 4,
                            className: sX.qU,
                            children: [
                                (0, c.jsxs)(Y.B, {
                                    direction: "vertical",
                                    align: "start",
                                    gap: 4,
                                    fullWidth: !1,
                                    className: sX.NI,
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
                                    className: sX.br,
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
                                                className: sX.yD,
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
                radioBarClassName: u()(sX.tG, { [sX.uA]: n, [sX.hy]: n && e.useGradientSelectedBorder }),
            };
        });
    return (0, c.jsx)(sK.$d, {
        ...s,
        options: a,
        value: t,
        size: sK.r9.NOT_SET,
        className: u()(sX.ul, i),
        withTransparentBackground: !0,
    });
}
var sq = n(118751),
    sZ = n(97352),
    sJ = n(526292),
    sQ = n(387278),
    s$ = n(369827),
    s0 = n(803496);
function s1(e) {
    let t = (0, x.bG)([M.A], () => M.A.getPremiumTypeSubscription()),
        n = (0, s$.L)(),
        i = t?.paymentSourceId ?? n,
        { priceOptions: s } = (0, s0.A)({
            activeSubscription: t,
            skuIDs: [(0, el.mH)(e)],
            paymentSourceId: i,
            isGift: !1,
        });
    return s;
}
function s2(e, t, n, i, s) {
    return t && n?.includes(e) === !0 && null != i && null != s && i !== s;
}
function s3(e) {
    let { expectedUsageInterval: t, usageInterval: n, discountDuration: i, regularPrice: s, discountedPrice: a } = e;
    return n !== t || null == s || null == a
        ? null
        : t === tT.Ff.YEAR
          ? e_.intl.format(e_.t.G88D2T, { discountedPrice: a, numYears: i, regularPrice: s })
          : e_.intl.format(e_.t["x+qUAi"], { discountedPrice: a, numMonths: i, regularPrice: s });
}
var s6 = n(614488);
function s5(e, t) {
    return t && e === tT.pe.TIER_0;
}
function s8(e) {
    let { skuId: t, selectedPlanId: n, subscribeButtonProps: i, hasSubscriptionToResume: s } = e,
        {
            text: a,
            variant: l,
            disabled: r,
        } = (function (e) {
            let { skuId: t, selectedPlanId: n, subscribeButtonProps: i, hasSubscriptionToResume: s } = e;
            return s5(t, s)
                ? { text: e_.intl.string(e_.t["2pG5Ga"]), variant: i.variant, disabled: !0 }
                : s || null != n
                  ? { text: i.text, variant: i.variant, disabled: !0 === i.disabled }
                  : { text: i.text, variant: "secondary", disabled: !0 };
        })({ skuId: t, selectedPlanId: n, subscribeButtonProps: i, hasSubscriptionToResume: s });
    return (0, c.jsx)(sV.A, {
        subscriptionTier: t,
        initialPlanId: n,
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
function s7(e) {
    let { skuId: t, className: n, variant: i = "default" } = e,
        s = t === tT.pe.TIER_2,
        a = "settings" === i,
        l = (0, iA.q)((0, ib.Ay)()),
        r = (0, eu.V)(),
        d = r?.subscriptionTrial,
        m = d?.skuId === t,
        g = s && m && null != d,
        {
            planRadioOptions: h,
            selectedPlanId: f,
            setSelectedPlanId: p,
            shouldSuppressDiscountCta: N,
        } = (function (e) {
            let { skuId: t } = e,
                [n, i] = o.useState(null),
                s = tT.En[t],
                a = tT.zE[t],
                l = t === tT.pe.TIER_2,
                r = s1(t),
                c = (0, eu.V)(),
                d = c?.subscriptionTrial?.skuId === t,
                { subscribedSkuId: u, isMonthlyPlanDisabled: m } = (0, x.cf)(
                    [M.A],
                    () => {
                        let e = M.A.getPremiumTypeSubscription();
                        return {
                            subscribedSkuId: (0, el.aZ)(e),
                            isMonthlyPlanDisabled:
                                s === tT.gD.PREMIUM_MONTH_TIER_2 &&
                                null != e &&
                                [tT.gD.PREMIUM_YEAR_TIER_0, tT.gD.PREMIUM_YEAR_TIER_1].includes(e.planId),
                        };
                    },
                    [s],
                ),
                g = u === t,
                h = (0, ed.O)(),
                f = (0, sJ.k5)(),
                p = (0, x.bG)([nv.default], () => nv.default.locale),
                N = (0, W.U9)(h, t),
                A = (0, W.N1)(s),
                b = (0, W.N1)(a),
                [j, E] = (0, x.yK)([sZ.A], () => [sZ.A.get(s), sZ.A.get(a)], [s, a]),
                C = null != j ? (0, el.sS)(j, r) : null,
                T = null != E ? (0, el.sS)(E, r) : null,
                I =
                    N && h?.discount.amount != null && !f
                        ? e_.intl.formatToPlainString(e_.t.IAybsG, {
                              discount: (0, sq.l9)(p, Number(h.discount.amount) / 100),
                          })
                        : null,
                R = h?.discount?.planIds,
                v = s2(a, N, R, b, T),
                _ = s2(s, N, R, A, C),
                y = h?.discount.userUsageLimitInterval,
                P = h?.discount.userUsageLimit ?? 1,
                S = !l || v || _ || null == E ? null : (0, sQ.Cj)(E, !1, r),
                D = !_ || m,
                O = (function (e) {
                    let { skuId: t, monthlyHasDiscount: n, isMonthlyPlanDisabled: i } = e;
                    return t !== tT.pe.TIER_2 ? null : n && !i ? tT.En[t] : tT.zE[t];
                })({ skuId: t, monthlyHasDiscount: _, isMonthlyPlanDisabled: m }),
                k = null == n || (n === s && m) ? O : n,
                U = [
                    {
                        value: a,
                        primaryText: e_.intl.string(e_.t["/Q4HRN"]),
                        primarySubText:
                            (v
                                ? s3({
                                      expectedUsageInterval: tT.Ff.YEAR,
                                      usageInterval: y,
                                      discountDuration: P,
                                      regularPrice: T,
                                      discountedPrice: b,
                                  })
                                : null) ?? S,
                        secondaryText: v ? b : T,
                        secondarySubText: v ? T : null,
                        badgeText: v ? I : null,
                        useGradientSelectedBorder: l && (d || v || D),
                        isDisabled: g,
                    },
                    {
                        value: s,
                        primaryText: e_.intl.string(e_.t.DKzs96),
                        primarySubText: _
                            ? s3({
                                  expectedUsageInterval: tT.Ff.MONTH,
                                  usageInterval: y,
                                  discountDuration: P,
                                  regularPrice: C,
                                  discountedPrice: A,
                              })
                            : null,
                        secondaryText: _ ? A : C,
                        secondarySubText: _ ? C : null,
                        badgeText: _ ? I : null,
                        useGradientSelectedBorder: l && (d || _),
                        isDisabled: g || m,
                    },
                ],
                L = k === a ? v : k === s && _;
            return { planRadioOptions: U, selectedPlanId: k, setSelectedPlanId: i, shouldSuppressDiscountCta: N && !L };
        })({ skuId: t }),
        A = (0, sH.r6)(),
        b = s5(t, A),
        j = b ? null : f,
        E = s ? "expressive" : "secondary",
        { buttonText: C } = (0, sW.A)({ subscriptionTier: t }),
        { subscribeButtonProps: T } = (0, sF.$)({
            subscriptionTier: t,
            variantOverride: E,
            buttonTextOverride: N ? C : void 0,
        }),
        I = (0, c.jsxs)(c.Fragment, {
            children: [
                (0, c.jsx)(Y.B, {
                    direction: "horizontal",
                    align: "center",
                    justify: "space-between",
                    gap: 8,
                    fullWidth: !0,
                    className: s6.MY,
                    children: (0, c.jsx)(eK.D, {
                        variant: "nitro-md",
                        color: l ? "text-strong" : "text-overlay-light",
                        className: s6.ck,
                        children: s ? e_.intl.string(e_.t.lG6a5x) : e_.intl.string(e_.t["t9uG/o"]),
                    }),
                }),
                (0, c.jsx)(Y.B, {
                    direction: "vertical",
                    gap: 0,
                    fullWidth: !0,
                    className: s6.qT,
                    children: s
                        ? (0, c.jsx)(sO.ZP, {
                              featureSet: sO.Nz.DEFAULT,
                              isApplicationHome: !0,
                              enablePremiumBrandRefresh: !0,
                              textVariant: a ? "body-sm/medium" : "body-md/medium",
                          })
                        : (0, c.jsx)(sO.nH, {
                              enablePremiumBrandRefresh: !0,
                              isApplicationHome: !0,
                              showEclairUploadLimit: !0,
                              textVariant: a ? "body-sm/medium" : "body-md/medium",
                          }),
                }),
                s && (0, c.jsx)(sz.K, {}),
            ],
        }),
        R = (0, c.jsxs)(Y.B, {
            direction: "vertical",
            gap: 0,
            fullWidth: !0,
            className: s6.Ux,
            children: [
                a ? (0, c.jsx)("div", { className: s6.zI, children: I }) : I,
                g
                    ? (0, c.jsx)("div", {
                          className: s6.qS,
                          role: "separator",
                          children: (0, c.jsx)(q.E, {
                              variant: "body-md/semibold",
                              color: "text-strong",
                              className: s6.ZV,
                              children: (function (e, t) {
                                  if (null == e || null == t) return null;
                                  switch (e) {
                                      case tT.WT.DAY:
                                          if (t % 7 == 0) return e_.intl.format(e_.t["1MYPH0"], { weeks: t / 7 });
                                          return e_.intl.format(e_.t.pYfIoO, { days: t });
                                      case tT.WT.MONTH:
                                          return e_.intl.format(e_.t["96hTLe"], { months: t });
                                      case tT.WT.YEAR:
                                          return e_.intl.format(e_.t.B0ZmdG, { years: t });
                                      default:
                                          return null;
                                  }
                              })(d.interval, d.intervalCount),
                          }),
                      })
                    : (0, c.jsx)("hr", { className: s6.yF }),
                (0, c.jsxs)("div", {
                    className: s6.qr,
                    children: [
                        (0, c.jsx)(sY, {
                            className: a ? s6.US : void 0,
                            planRadioOptions: h,
                            value: j ?? "",
                            disabled: b,
                            onChange: (e) => p(e.value),
                        }),
                        (0, c.jsx)(s8, {
                            skuId: t,
                            selectedPlanId: j,
                            subscribeButtonProps: T,
                            hasSubscriptionToResume: A,
                        }),
                    ],
                }),
            ],
        }),
        v = u()(s6.Nr, n, { [s6.Fw]: s });
    return s
        ? (0, c.jsxs)(sB.h, {
              color: "nitro-pink",
              className: v,
              children: [
                  !a &&
                      (0, c.jsx)("div", {
                          className: s6.kX,
                          "aria-hidden": !0,
                          children: (0, c.jsx)(sG, { alt: "", ariaHidden: !0, width: "100%", height: "auto" }),
                      }),
                  R,
              ],
          })
        : (0, c.jsx)("div", { className: v, children: R });
}
n(88001);
var s9 = n(63240);
function s4(e) {
    let { className: t } = e,
        n = (0, iA.q)((0, ib.Ay)()),
        i = s1(tT.pe.TIER_2),
        s = (0, x.bG)([S.default], () => S.default.getCurrentUser()),
        { avatarSrc: a, eventHandlers: l } = (0, ew.A)({ userId: s?.id, size: eD._3.SIZE_32, animateOnHover: !0 }),
        r = (0, x.bG)([sZ.A], () => sZ.A.get(tT.gD.PREMIUM_GROUP_MONTH)),
        o = e_.intl.string(e_.t["2pG5Ga"]),
        d = (0, c.jsx)(sV.A, {
            subscriptionTier: tT.pe.TIER_2,
            initialPlanId: tT.gD.PREMIUM_GROUP_MONTH,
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
            m = (0, el.sS)(r, i, !1, !1, !1);
        } catch {
            m = null;
        }
    return (0, c.jsx)("div", {
        className: u()(s6.Nr, t),
        children: (0, c.jsxs)(Y.B, {
            direction: "vertical",
            gap: 0,
            fullWidth: !0,
            className: s6.Ux,
            children: [
                (0, c.jsxs)(Y.B, {
                    direction: "horizontal",
                    align: "center",
                    justify: "space-between",
                    gap: 8,
                    fullWidth: !0,
                    className: s6.MY,
                    children: [
                        (0, c.jsx)(eK.D, {
                            variant: "nitro-md",
                            color: n ? "text-strong" : "text-overlay-light",
                            className: s6.ck,
                            children: e_.intl.string(s9.default.eSKiXk),
                        }),
                        null != s &&
                            (0, c.jsxs)(Y.B, {
                                direction: "horizontal",
                                align: "center",
                                gap: 0,
                                fullWidth: !1,
                                className: s6.DD,
                                "aria-hidden": !0,
                                children: [
                                    (0, c.jsx)("div", {
                                        className: s6.uA,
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
                                        className: s6.VL,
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
                    className: s6.qT,
                    children: (0, c.jsx)(sO.Lg, { isApplicationHome: !0, textVariant: "body-md/medium" }),
                }),
                (0, c.jsx)("hr", { className: s6.yF }),
                (0, c.jsxs)("div", {
                    className: s6.qr,
                    children: [
                        (0, c.jsxs)("div", {
                            className: s6.ec,
                            children: [
                                (0, c.jsx)(q.E, {
                                    variant: "body-md/semibold",
                                    color: "text-strong",
                                    children: e_.intl.string(s9.default.SvSwga),
                                }),
                                null == m
                                    ? (0, c.jsx)(g.y, { type: g.y.Type.PULSING_ELLIPSIS })
                                    : (0, c.jsx)(q.E, {
                                          tag: "span",
                                          variant: "heading-lg/semibold",
                                          color: n ? "text-strong" : "text-overlay-light",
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
function ae(e) {
    let { innerRef: t, className: n, variant: i = "default" } = e,
        s = "settings" === i,
        { analyticsLocations: a } = (0, A.Ay)(N.A.PREMIUM_MARKETING_TIER_CARD),
        l = (0, sO.pw)(t),
        r = (0, sM.PA)(),
        o = !s && r,
        d = (0, x.bG)([$.Ay], () => $.Ay.useReducedMotion),
        m = { [s6.iR]: !d && !s };
    return (0, c.jsx)(A.f5, {
        value: a,
        children: (0, c.jsxs)(Y.B, {
            direction: "vertical",
            align: s ? "stretch" : "center",
            gap: 32,
            fullWidth: !0,
            className: u()(s6.oB, n, { [s6.W0]: s }),
            children: [
                (0, c.jsx)(eK.D, {
                    variant: s ? "heading-xl/semibold" : "nitro-md",
                    color: "text-strong",
                    className: s6.op,
                    children: e_.intl.string(e_.t.vLz3Zs),
                }),
                (0, c.jsxs)("div", {
                    ref: l,
                    className: u()(s6.kR, { [s6.BQ]: o }),
                    children: [
                        (0, c.jsx)(s7, { skuId: tT.pe.TIER_0, className: u()(s6.rz, m), variant: i }),
                        (0, c.jsx)(s7, { skuId: tT.pe.TIER_2, className: u()(s6.Rv, m), variant: i }),
                        o && (0, c.jsx)(s4, { className: u()(s6.zz, m) }),
                    ],
                }),
            ],
        }),
    });
}
function at(e) {
    let { analyticsLocations: t } = (0, A.Ay)(e),
        n = o.useRef(!1);
    return o.useCallback(
        (e) => {
            e &&
                !n.current &&
                ((n.current = !0),
                (0, na.x)(
                    {
                        type: nn.ImpressionTypes.VIEW,
                        name: nn.ImpressionNames.PREMIUM_MARKETING_SURFACE,
                        properties: { location_stack: t },
                    },
                    !1,
                    !0,
                ));
        },
        [t],
    );
}
var an = n(366010),
    ai = n(303136);
let as = function (e) {
    let t,
        { className: n } = e,
        i = (0, tt.TM)(),
        s = (0, an.q)((0, ib.Ay)());
    return (
        (t = i
            ? s
                ? "https://cdn.discordapp.com/assets/content/06ad5b3e9274c7e75f135129da3141ef42681698d3c0cf79b8c83e8526c2064f.mov"
                : "https://cdn.discordapp.com/assets/content/e306e75bdcd95e261e8d501c2cc6674bf183ff83e53b8dcae4e7bfa98d15c273.mov"
            : s
              ? "https://cdn.discordapp.com/assets/content/2b403885861e2c1a8268fbdb8ba90a93b72fab9937dd1cdad47e68f814969dac.webm"
              : "https://cdn.discordapp.com/assets/content/5412744d944cb3bf22279ee7741dbdca87bd644fa128adcfd2d50ae56543d7c9.webm"),
        (0, c.jsx)("div", {
            className: n,
            children: (0, c.jsx)(
                ai.A,
                {
                    fallbackImage: s
                        ? "https://cdn.discordapp.com/assets/content/6ddb7f92b6f26f24c70cc7bf84e11bb423378d47cd111866af3980b332bad336.png"
                        : "https://cdn.discordapp.com/assets/content/acbc696c59f02098ff0014edaf0ded799884a3fefed7f20bcdb6cf038bba0542.png",
                    children: (0, c.jsx)("source", { src: t }),
                },
                t,
            ),
        })
    );
};
var aa = n(736455),
    al = n(352756);
let ar = function (e) {
    let { isVisible: t, subscriptionTier: n, isEligibleForBogoPromotion: i, variant: s = "default" } = e,
        a = "settings" === s,
        l = (0, ti.z)({
            transform: t ? "translateY(-100%)" : "translateY(0%)",
            opacity: +!!t,
            config: { tension: 120, friction: 12 },
        }),
        r = { section: ep.JJy.MARKETING_FLOATING_CTA };
    return (0, c.jsx)(tn.animated.div, {
        className: u()(al.iE, { [al.W0]: a }),
        "aria-hidden": a ? !t : void 0,
        inert: a ? !t : void 0,
        style: l,
        "data-mtctest-ignore": "true",
        children: (0, c.jsxs)("div", {
            className: al.UD,
            children: [
                (0, c.jsx)(eT.A, {
                    enableMarketingSubscribeCopyTest: !a,
                    size: "md",
                    subscriptionTier: n,
                    hasActivePromotion: !!i,
                    isPersistentCTA: !0,
                    premiumModalAnalyticsLocation: r,
                }),
                (0, c.jsx)(eC.A, { variant: "secondary", size: "md" }),
            ],
        }),
    });
};
var ac = n(573710);
let ao = function () {
    let e = (0, te.bG)([$.Ay], () => $.Ay.useReducedMotion);
    return (0, c.jsxs)(c.Fragment, {
        children: [
            (0, c.jsx)("div", {
                className: ac.BI,
                children: (0, c.jsx)(tr, {
                    scaleAnimationData: { startScale: 0.9, endScale: 1, duration: 3e3 },
                    yAxisAnimationData: { range: 20, duration: 4e3, path: ta.SINE },
                    animateXAxisWiggle: !0,
                    isMotionReduced: e,
                    children: (0, c.jsx)("img", {
                        src: "https://cdn.discordapp.com/assets/content/30b4235a9a15735cae3f814c3389942356e6138fe5651945028afff3b421202b.png",
                        alt: "",
                        className: ac.Q,
                    }),
                }),
            }),
            (0, c.jsx)(to, {
                isMotionReduced: e,
                boltContainerClassName: ac.nJ,
                carContainerClassName: ac.IN,
                hammerContainerClassName: ac.Gj,
                keyContainerClassName: ac.FV,
                starContainerClassName: ac.E1,
                boltAssetClassName: ac.j7,
                carAssetClassName: ac.or,
                hammerAssetClassName: ac.Wv,
                keyAssetClassName: ac.rs,
                starAssetClassName: ac.OY,
            }),
        ],
    });
};
var ad = n(989756);
function au(e) {
    let { ref: t, ...n } = e,
        { analyticsLocations: i } = (0, A.Ay)(N.A.PREMIUM_MARKETING_FOOTER_CTA);
    return (0, c.jsx)(A.f5, {
        value: i,
        children: (0, c.jsx)("div", {
            ref: t,
            className: ad.kL,
            children: (0, c.jsxs)("div", {
                className: ad.hQ,
                children: [
                    (0, c.jsx)(ao, {}),
                    (0, c.jsx)(eK.D, {
                        variant: "nitro-md",
                        color: "text-strong",
                        className: ad.RH,
                        children: e_.intl.string(e_.t.lEw32m),
                    }),
                ],
            }),
        }),
    });
}
au.displayName = "PremiumMarketingFooter";
var am = n(939249);
let ax = function (e) {
    let { navBarSections: t, activeSectionId: n } = e,
        i = {
            [aa.k.HOME]: e_.intl.string(e_.t.uGRXjS),
            [aa.k.WHATS_NEW]: e_.intl.string(e_.t["mfcR/v"]),
            [aa.k.BEST_OF_NITRO]: e_.intl.string(e_.t.xQKkE8),
            [aa.k.PLANS]: e_.intl.string(e_.t.wyNMnm),
            [aa.k.COMPARE]: e_.intl.string(e_.t.pwD7If),
        },
        s = (0, x.bG)([S.default], () => S.default.getCurrentUser()),
        a = Object.values(t).sort((e, t) => e.order - t.order);
    return (0, c.jsx)(t5.A, {
        className: t9.TQ,
        transparent: !0,
        children: (0, c.jsxs)("div", {
            className: t9.Wc,
            children: [
                (0, c.jsxs)("div", {
                    className: t9.wG,
                    children: [
                        (0, c.jsx)(Z.NitroWheelIcon, { className: t9.nE, colorClass: t9.oG }),
                        (0, c.jsx)("div", {
                            className: t9.zc,
                            role: "tablist",
                            "aria-label": e_.intl.string(e_.t.O9MiXY),
                            children: a.map((e) => {
                                let t = n === e.id,
                                    s = i[e.id];
                                return (0, c.jsxs)(
                                    am.D,
                                    {
                                        role: "tab",
                                        "aria-selected": t,
                                        className: t9.S0,
                                        onClick: e.scrollToSection,
                                        children: [
                                            (0, c.jsx)(q.E, {
                                                variant: "body-sm/medium",
                                                color: "text-strong",
                                                children: s,
                                            }),
                                            t && (0, c.jsx)("div", { className: t9.W0 }),
                                        ],
                                    },
                                    s,
                                );
                            }),
                        }),
                    ],
                }),
                (0, c.jsxs)("div", {
                    className: t9.MQ,
                    children: [
                        null != s && (0, c.jsx)(t7.l, { size: "sm", location: N.A.PREMIUM_WISHLIST_MARKETING_PAGE }),
                        (0, c.jsx)(eC.A, { size: "sm", variant: "overlay-secondary" }),
                    ],
                }),
            ],
        }),
    });
};
var ag = n(713271),
    ah = n(704333),
    af = n(414499),
    ap = n(597770),
    aN = n(500060),
    aA = n(866665),
    ab = n(406860),
    aj = n(870975),
    aE = n(698834);
function aC() {
    let { sectionRef: e, handleVisibilityChange: t } = (0, ab.A)({ boxType: no.$, thirdPartyPartner: "xbox" }),
        n = [
            { icon: ah.ServerGridIcon, text: e_.intl.string(nm.default.MUypiB) },
            { icon: af.CloudIcon, text: e_.intl.string(nm.default.ec5Rdd) },
            { icon: ap.GiftIcon, text: e_.intl.string(nm.default["9t2CzW"]), tooltip: nm.default.AyECej },
            { icon: aN.ScreenStreamIcon, text: e_.intl.string(nm.default.R7YJAY) },
        ];
    return (0, c.jsx)(L.L, {
        innerRef: e,
        onChange: t,
        threshold: 0.5,
        children: (0, c.jsx)("div", {
            ref: e,
            className: aE.iE,
            children: (0, c.jsxs)("div", {
                className: aE.Nr,
                children: [
                    (0, c.jsxs)("div", {
                        className: aE.j,
                        children: [
                            (0, c.jsx)("div", { className: aE._g }),
                            (0, c.jsx)("div", { className: aE.$h }),
                            (0, c.jsx)("div", { className: aE.Rv }),
                            (0, c.jsx)("div", { className: aE.Lw }),
                        ],
                    }),
                    (0, c.jsxs)("div", {
                        className: aE.CT,
                        children: [
                            (0, c.jsxs)("div", {
                                className: aE.Qs,
                                children: [
                                    (0, c.jsxs)("div", {
                                        children: [
                                            (0, c.jsx)(eK.D, {
                                                variant: "heading-xxl/semibold",
                                                color: "text-strong",
                                                className: aE.R_,
                                                children: e_.intl.string(nm.default.rkt1aw),
                                            }),
                                            (0, c.jsxs)("div", {
                                                children: [
                                                    n.map((e) => {
                                                        let { icon: t, text: n, tooltip: i } = e;
                                                        return (0, c.jsxs)(
                                                            "div",
                                                            {
                                                                className: aE.yf,
                                                                children: [
                                                                    (0, c.jsx)(t, {
                                                                        size: "sm",
                                                                        color: "var(--icon-strong)",
                                                                    }),
                                                                    (0, c.jsx)(q.E, {
                                                                        variant: "body-md/medium",
                                                                        color: "text-strong",
                                                                        children: n,
                                                                    }),
                                                                    null != i &&
                                                                        (0, c.jsx)("div", {
                                                                            className: aE.Jn,
                                                                            children: (0, c.jsx)(aA.m, {
                                                                                text: e_.intl.string(i),
                                                                                position: "top",
                                                                                children: (0, c.jsx)(
                                                                                    ni.CircleInformationIcon,
                                                                                    {
                                                                                        size: "xxs",
                                                                                        color: "var(--icon-default)",
                                                                                    },
                                                                                ),
                                                                            }),
                                                                        }),
                                                                ],
                                                            },
                                                            n,
                                                        );
                                                    }),
                                                    (0, c.jsx)("div", {
                                                        className: aE.xF,
                                                        children: (0, c.jsx)(eT.A, {
                                                            variantOverride: "secondary",
                                                            size: "md",
                                                            subscriptionTier: tT.pe.TIER_2,
                                                        }),
                                                    }),
                                                ],
                                            }),
                                        ],
                                    }),
                                    (0, c.jsx)("div", {
                                        className: aE.WE,
                                        children: (0, c.jsx)(q.E, {
                                            variant: "body-xs/medium",
                                            color: "text-link",
                                            children: e_.intl.format(nm.default.KDKdWi, { termsLink: (0, aj.xA)() }),
                                        }),
                                    }),
                                ],
                            }),
                            (0, c.jsx)("div", {
                                className: aE.r1,
                                children: (0, c.jsx)("img", {
                                    className: aE.wm,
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
var aT = n(65154),
    aI = n(805573),
    aR = n(257920),
    av = n(382702),
    a_ = n(763180);
function ay() {
    let { trackViewed: e, trackInteracted: t } = (0, aI.r)(
        tT.e.AUTOCLIPS_EA_NITRO_MARKETING_CARD_UPSELL,
        N.A.CLIPS_EA_NITRO_MARKETING_CARD,
    );
    return (
        o.useEffect(() => e(), [e]),
        (0, c.jsxs)("div", {
            className: av.Nr,
            children: [
                (0, c.jsxs)("div", {
                    className: av.pq,
                    children: [
                        (0, c.jsxs)("div", {
                            className: av.Z,
                            children: [
                                (0, c.jsx)("div", {
                                    children: (0, c.jsx)(ef.E, {
                                        type: "early_access",
                                        variant: "expressive",
                                        icon: Z.NitroWheelIcon,
                                    }),
                                }),
                                (0, c.jsx)(eK.D, {
                                    variant: "heading-xxl/semibold",
                                    color: "text-strong",
                                    children: e_.intl.string(i5.default.MtIbFp),
                                }),
                                (0, c.jsx)(q.E, {
                                    variant: "body-md/normal",
                                    color: "text-subtle",
                                    children: e_.intl.string(i5.default.hXM4Ae),
                                }),
                            ],
                        }),
                        (0, c.jsx)(J.$, {
                            variant: "secondary",
                            size: "md",
                            icon: aT.CirclePlayIcon,
                            text: e_.intl.string(i5.default.wNHvBT),
                            onClick: function () {
                                (t("watch_video"), (0, aR.z)("ClipsEarlyAccessCard"));
                            },
                        }),
                    ],
                }),
                (0, c.jsx)("div", {
                    className: av.LY,
                    children: (0, c.jsx)("img", { className: av.ot, src: a_.A, alt: "", "aria-hidden": !0 }),
                }),
            ],
        })
    );
}
var aP = n(734066),
    aS = n(750338),
    aD = n(362280),
    aM = n(817695),
    aO = n(465794);
function ak(e) {
    let { cards: t } = e;
    return (0, c.jsx)(nM, { cards: t, marketing: !0 });
}
var aU = n(395742),
    aL = n(505051);
function aw(e) {
    let {
        className: t,
        boxLayout: n,
        title: i,
        shouldLoadVideo: s,
        isReducedMotion: a,
        startLeftAligned: l = !1,
        highlightBento: r,
        afterLargeBento: d,
    } = e;
    return (0, c.jsxs)("div", {
        className: u()(aL.boxBackdrop, t),
        children: [
            (0, c.jsx)(eK.D, {
                className: aL.bentoSectionHeader,
                variant: "nitro-md",
                color: "text-strong",
                children: i,
            }),
            null != r && (0, c.jsx)("div", { className: aL.highlightBento, children: r }),
            (null != r || 0 === n.length) && d,
            (0, c.jsx)("div", {
                className: aL.bentoBoxesGrid,
                children: n.flatMap((e, t) => {
                    let n;
                    switch (e.length) {
                        case 3:
                            n = aU.A0.SMALL;
                            break;
                        case 2:
                            n = aU.A0.MEDIUM;
                            break;
                        default:
                            n = aU.A0.LARGE;
                    }
                    let i = e.map((e) =>
                        (0, c.jsx)(
                            aS.A,
                            { index: t + +!!l, ...e, size: n, shouldLoadVideo: s, isReducedMotion: a },
                            e.name,
                        ),
                    );
                    return 0 === t && null == r && null != d
                        ? [...i, (0, c.jsx)(o.Fragment, { children: d }, "monthly-rewards")]
                        : i;
                }),
            }),
        ],
    });
}
function aG(e) {
    let t,
        { monthlyCards: n, ...i } = e,
        s = (0, nt.b)("premium_marketing_bento"),
        a = (0, nK.m)({ location: "premium_marketing_bento" }),
        l = s && !a,
        { whatsNewBoxes: r } = (0, aU.Ay)(
            l,
            n?.flatMap((e) =>
                e?.analyticsOptions?.thirdPartyPartner == null ? [] : [e.analyticsOptions.thirdPartyPartner],
            ),
            null != n,
        ),
        o = ((t = (0, aP.Vl)()), (0, i0.H)("autoclips_ea:nitro_marketing_card", !t));
    return (0, c.jsx)(aw, {
        boxLayout: r,
        title: e_.intl.string(e_.t.LRmNAl),
        startLeftAligned: !0,
        afterLargeBento: null != n ? (0, c.jsx)(ak, { cards: n }) : null,
        highlightBento:
            o || l ? (0, c.jsxs)(c.Fragment, { children: [o && (0, c.jsx)(ay, {}), l && (0, c.jsx)(aC, {})] }) : null,
        ...i,
    });
}
function aB(e) {
    let t = (function () {
        let { enabled: e } = aM.A.useConfig({ location: "bento_box" }, { autoTrackExposure: !1 }),
            {
                voicemodCard: t,
                logitechCard: n,
                steelseriesCard: i,
                monthlyRewardsReady: s,
            } = n0({ monthlyRewards: !0, isMarketing: !0 }),
            { analyticsLocations: a } = (0, A.Ay)(N.A.PREMIUM_MONTHLY_REWARDS);
        return [e ? t : null, n, i].map((e) =>
            s && null != e
                ? {
                      ...e,
                      claimed: !1,
                      pillText: e_.intl.string(nP.default.gsswlV),
                      subscriptionRequired: !1,
                      isThirdPartyPerk: !1,
                      ctaText: e_.intl.string(e_.t.sEAnVH),
                      onCtaClick: void 0,
                      ctaContent: (0, c.jsx)(A.f5, {
                          value: a,
                          children: (0, c.jsx)(aO.A, {
                              fullWidth: !0,
                              subscriptionTier: tT.pe.TIER_2,
                              text: e_.intl.string(e_.t.sEAnVH),
                              variantOverride: e.ctaVariant ?? "overlay-primary",
                              onSubscriptionConfirmation: () =>
                                  (0, aD.A)(ep.BVt.NITRO_HOME, {
                                      search: new URLSearchParams({ [ny.x]: ny.X }).toString(),
                                  }),
                              onClick: () =>
                                  O.default.track(ep.HAw.PERK_DISCOVERABILITY_CARD_CTA_CLICKED, {
                                      card_type: e.analyticsOptions?.ctaCardType ?? e.id,
                                      function_name: "on_cta_click",
                                  }),
                          }),
                      }),
                  }
                : null,
        );
    })();
    return (0, c.jsx)(aG, { ...e, monthlyCards: t });
}
let aH = o.memo(function (e) {
        return nI("premium_marketing_bento") ? (0, c.jsx)(aB, { ...e }) : (0, c.jsx)(aG, { ...e });
    }),
    aV = o.memo(function (e) {
        let { bestOfBoxes: t } = (0, aU.Ay)();
        return (0, c.jsx)(aw, { boxLayout: t, title: e_.intl.string(e_.t.EnzW2H), startLeftAligned: !0, ...e });
    }),
    aF = (0, nC.mj)({
        kind: "user",
        name: "2026-07-onyx",
        defaultConfig: { enabled: !1 },
        variations: { 0: { enabled: !1 }, 1: { enabled: !0 } },
    });
var aW = n(236834),
    az = n(540504);
function aK(e) {
    let { referrer: t } = e,
        { avatarSrc: n, eventHandlers: i } = (0, ew.A)({ userId: t?.id, size: eD._3.SIZE_24, animateOnHover: !0 });
    return (0, c.jsx)("div", {
        className: az.$6,
        children: (0, c.jsxs)("div", {
            className: az.sc,
            children: [
                (0, c.jsx)("div", {
                    className: az.kR,
                    children: (0, c.jsx)(eM.eu, { src: n, "aria-label": t.username, size: eD._3.SIZE_32, ...i }),
                }),
                (0, c.jsx)(eK.D, {
                    variant: "heading-xs/medium",
                    className: az.FS,
                    color: "text-strong",
                    children: e_.intl.format(e_.t.IqxblS, {
                        username: null != t.globalName ? t.globalName : t.username,
                    }),
                }),
            ],
        }),
    });
}
var aX = n(579245),
    aY = n(369805);
let aq = function (e) {
    let { isSettings: t = !1 } = e,
        n = (0, eu.V)(),
        i = (0, aY.A)(),
        s = !t && null != n && null != i,
        a = eo.R.useConfig({ location: "nitro_marketing_trial_badge" }, { autoTrackExposure: s });
    return null == i ? null : s && a ? (0, c.jsx)(eN, { text: i }) : (0, c.jsx)(eb, { text: i });
};
function aZ() {
    let e = (0, x.bG)([sZ.A], () => sZ.A.getForSkuAndInterval((0, el.mH)(tT.pe.TIER_0), tT.WT.MONTH));
    return null != e ? (0, el.sS)(e) : "\u2026";
}
var aJ = n(508556);
let aQ = function (e) {
    let { containerVisibilityPercentage: t, variant: n = "default" } = e,
        i = "settings" === n,
        s = (0, te.bG)([$.Ay], () => $.Ay.useReducedMotion),
        a = (0, tt.TM)();
    return (0, c.jsxs)("div", {
        "aria-hidden": !0,
        className: u()(aJ.YU, { [aJ.W0]: i }),
        children: [
            (0, c.jsx)(tx, {
                supportHEVCAlpha: a,
                isMotionReduced: s,
                containerVisibilityPercentage: t,
                containerClassName: aJ.wG,
                assetClassName: aJ.lu,
                variant: n,
            }),
            (0, c.jsx)(to, {
                isMotionReduced: s,
                containerVisibilityPercentage: t,
                boltContainerClassName: aJ.nJ,
                carContainerClassName: aJ.IN,
                hammerContainerClassName: aJ.Gj,
                keyContainerClassName: aJ.FV,
                starContainerClassName: aJ.E1,
                boltAssetClassName: aJ.j7,
                carAssetClassName: aJ.or,
                hammerAssetClassName: aJ.Wv,
                keyAssetClassName: aJ.rs,
                starAssetClassName: aJ.OY,
                animateStar: !i,
            }),
        ],
    });
};
var a$ = n(14057);
let a0 = o.memo(function (e) {
    let { className: t, subscriptionTier: n, isEligibleForBogoPromotion: i, ref: s, variant: a = "default" } = e,
        l = "settings" === a,
        { analyticsLocations: r } = (0, A.Ay)(N.A.PREMIUM_MARKETING_HERO_CTA),
        o = aZ(),
        d = aF.useConfig({ location: "PremiumBrandRefreshMarketingHeroHeading" }).enabled,
        m = (0, aW.A)(),
        g = null != m,
        { visibilityPercentageRef: h, visibilityPercentage: f } = eg(!(0, x.bG)([$.Ay], () => $.Ay.useReducedMotion)),
        p = (0, sP.b)(),
        b = !g && p.length > 0,
        j = (0, em.uF)(K.oW.MARKETING_PAGE_BANNER),
        E = null != j,
        C = (0, sJ.ar)() && !E,
        T = (0, ed.O)(),
        I = (null != T && tT.U4.includes(T.discountId)) || E;
    return (0, c.jsx)(A.f5, {
        value: r,
        children: (0, c.jsxs)("div", {
            ref: s,
            className: u()(a$.kL, t, { [a$.W0]: l }),
            "data-testid": "marketing-page-hero-header",
            children: [
                l && (0, c.jsx)(as, { className: a$.kv }),
                (0, c.jsx)("div", {
                    ref: h,
                    children: (0, c.jsxs)("div", {
                        className: a$.hQ,
                        children: [
                            (0, c.jsx)(aQ, { containerVisibilityPercentage: f, variant: a }),
                            C && (0, c.jsx)(aq, { isSettings: l }),
                            (0, c.jsx)("div", {
                                className: a$.s8,
                                children: (0, c.jsx)(ez.F, {
                                    forceLevel: 1,
                                    children: (0, c.jsx)(eK.D, {
                                        variant: "nitro-md",
                                        color: "text-strong",
                                        className: l ? void 0 : a$.wx,
                                        children: e_.intl.string(e_.t.YCZldK),
                                    }),
                                }),
                            }),
                            (0, c.jsxs)("div", {
                                className: a$.rf,
                                children: [
                                    g &&
                                        (0, c.jsx)("div", {
                                            className: a$.eZ,
                                            children: (0, c.jsx)(aK, { referrer: m }),
                                        }),
                                    b &&
                                        (0, c.jsx)("div", {
                                            className: a$.Qn,
                                            children: (0, c.jsx)(aX.A, {
                                                textColor: "text-strong",
                                                smallerText: !1,
                                                isApplicationHome: !0,
                                                enablePremiumBrandRefresh: !0,
                                            }),
                                        }),
                                    (0, c.jsxs)("div", {
                                        className: C ? a$.es : a$.UJ,
                                        children: [
                                            (0, c.jsx)(eT.A, {
                                                enableMarketingSubscribeCopyTest: !l,
                                                size: "md",
                                                fullWidth: C,
                                                hasActivePromotion: !!i,
                                                subscriptionTier: I && null == n ? tT.pe.NONE : n,
                                                buttonTextOverride: I ? e_.intl.string(e_.t["2pG5Ga"]) : void 0,
                                            }),
                                            !C && (0, c.jsx)(eC.A, { variant: "secondary", size: "md" }),
                                        ],
                                    }),
                                    (0, c.jsx)("div", {
                                        className: a$.iQ,
                                        children: (0, c.jsx)(q.E, {
                                            color: "text-muted",
                                            variant: "body-xs/medium",
                                            children: d
                                                ? e_.intl.string(e_.t.jHqrJW)
                                                : e_.intl.format(e_.t.kt9wxs, { cheapestMonthlyPrice: o }),
                                        }),
                                    }),
                                    E &&
                                        (0, c.jsx)(ej.x, {
                                            componentId: j.id,
                                            componentType: j.componentType,
                                            promotionId: j.promotionId,
                                            promotionBannerMarketingComponentFields: j.surface,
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
var a1 = n(812537);
let a2 = function (e) {
    let { scrollOffset: t } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : { scrollOffset: 60 },
        n = (0, o.useCallback)(
            (e) => {
                let n = r.current[e];
                null != n &&
                    ((n.style.scrollMarginTop = `${t}px`), n.scrollIntoView({ behavior: "smooth", block: "start" }));
            },
            [t],
        ),
        [i, s] = (0, o.useState)(Object.fromEntries(e.map((e) => [e, !1]))),
        [a, l] = (0, o.useState)(e[0]);
    (0, o.useEffect)(() => {
        let e = Object.keys(i).filter((e) => i[e]);
        e.length > 0 && l(e[0]);
    }, [i]);
    let r = (0, o.useRef)({});
    return (
        (0, o.useEffect)(() => {
            let e = new IntersectionObserver((e) => {
                e.forEach((e) => {
                    s((t) => ({ ...t, [e.target.id]: e.isIntersecting }));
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
                        (e, t, i) => (
                            (e[t] = {
                                id: t,
                                ref: (e) => {
                                    ((r.current[t] = e), null != e && (e.id = t));
                                },
                                scrollToSection: () => n(t),
                                order: i,
                            }),
                            e
                        ),
                        {},
                    ),
                [e, n],
            ),
            activeSectionId: a,
            setActiveSectionId: l,
        }
    );
};
var a3 = n(818348),
    a6 = n(773188);
let a5 = () => {
    let e = (0, m.zy)();
    (0, v.P)(R);
    let t = o.useRef(null),
        n = o.useRef(null),
        i = o.useRef(null),
        s = o.useRef(null),
        a = o.useRef(null),
        l = o.useRef(null),
        r = o.useRef(null),
        d = (0, x.bG)([$.Ay], () => $.Ay.useReducedMotion),
        [g, h] = o.useState(!1),
        [f, p] = o.useState(!1),
        [b, j] = o.useState(!1),
        [E, C] = o.useState(!1),
        T = (0, x.bG)([M.A], () => M.A.getPremiumTypeSubscription()),
        I = null != T ? (0, el.EL)(T) : null,
        _ = null != I ? el.Ay.getSkuIdForPlan(I.planId) : null,
        y = null !== _ && _ !== tT.pe.TIER_2 ? tT.pe.TIER_2 : null,
        { analyticsLocations: P } = (0, A.Ay)(N.A.PREMIUM_MARKETING),
        S = at(N.A.PREMIUM_MARKETING_TIER_CARD),
        D = at(N.A.PREMIUM_MARKETING_PLAN_COMPARISON),
        k = o.useCallback(
            (e) => {
                (p(e), S(e));
            },
            [S],
        );
    o.useEffect(() => {
        C(!0);
    }, []);
    let { shouldShowBonusOrbsUX: U } = (0, iM.lk)(iB.rE.NITRO_HOME_MARKETING),
        G = U ? ag.N.ORB_MULTIPLIER : null,
        B = o.useMemo(() => {
            let t = new URLSearchParams(e.search).get(ny.x);
            return "orbs" === t
                ? G
                : t === ag.N.THREE_P_PROMOTIONS
                  ? ag.N.THREE_P_PROMOTIONS
                  : t === ag.N.YOUTUBE
                    ? ag.N.YOUTUBE
                    : t === aa.k.PLANS
                      ? aa.k.PLANS
                      : null;
        }, [e.search, G]);
    sv(B ?? "", null != B);
    let { navBarSections: H, activeSectionId: V } = a2([
            aa.k.HOME,
            aa.k.WHATS_NEW,
            aa.k.BEST_OF_NITRO,
            aa.k.PLANS,
            aa.k.COMPARE,
        ]),
        { home: F, whatsNew: W, bestOfNitro: z, plans: K, compare: X } = H,
        Y = (0, c.jsxs)("div", {
            ref: n,
            className: u()(a6.kL, a6.Gd, a6.iI, { [a6.Hq]: !d }),
            "data-cy": "tier-0-marketing-page",
            children: [
                (0, c.jsx)(as, { className: a6.yH }),
                (0, c.jsx)(ax, { navBarSections: H, activeSectionId: V }),
                (0, c.jsxs)("div", {
                    className: a6.Qr,
                    children: [
                        (0, c.jsx)("div", {
                            className: a6.qY,
                            ref: F.ref,
                            children: (0, c.jsx)(L.L, {
                                innerRef: a,
                                onChange: (e) => h(e),
                                threshold: 0,
                                active: !0,
                                children: (0, c.jsx)(a0, { ref: a, subscriptionTier: y }),
                            }),
                        }),
                        (0, c.jsx)("div", {
                            className: a6.So,
                            ref: W.ref,
                            children: (0, c.jsx)(aH, { shouldLoadVideo: E, isReducedMotion: d }),
                        }),
                        (0, c.jsx)("div", {
                            className: a6.KQ,
                            ref: z.ref,
                            children: (0, c.jsx)(aV, { shouldLoadVideo: E, isReducedMotion: d }),
                        }),
                        (0, c.jsx)("div", {
                            className: a6.qc,
                            ref: K.ref,
                            children: (0, c.jsx)(L.L, {
                                innerRef: i,
                                onChange: k,
                                threshold: 0.1,
                                active: !0,
                                children: (0, c.jsx)(ae, { innerRef: i }),
                            }),
                        }),
                        (0, c.jsx)("div", {
                            className: a6.aC,
                            ref: X.ref,
                            children: (0, c.jsx)(L.L, {
                                innerRef: s,
                                onChange: D,
                                threshold: 0.1,
                                children: (0, c.jsx)(a1.A, { innerRef: s }),
                            }),
                        }),
                    ],
                }),
                (0, c.jsx)(L.L, {
                    innerRef: l,
                    onChange: (e) => {
                        e &&
                            !b &&
                            (O.default.track(ep.HAw.PREMIUM_MARKETING_SURFACE_REACHED_BOTTOM, { location_stack: P }),
                            j(!0));
                    },
                    children: (0, c.jsx)("div", { ref: l, className: a6._Z }),
                }),
                (0, c.jsx)(au, { ref: r }),
                (0, c.jsx)(ar, { isVisible: !g && !f && E, subscriptionTier: y }),
                (0, c.jsx)(as, { className: a6.MF }),
            ],
        });
    return (0, c.jsx)(eh.N, {
        theme: a3.NJ.DARK,
        children: (e) => (0, c.jsx)(w.Gt, { className: u()(a6.XG, e), ref: t, children: Y }),
    });
};
var a8 = n(862482),
    a7 = n(300349),
    a9 = n(106512),
    a4 = n(662367),
    le = n(374403),
    lt = n(396375),
    ln = n(900797),
    li = n(847374),
    ls = n(614268);
function la(e) {
    let { className: t } = e;
    return (0, c.jsx)("div", {
        className: u()(ls.i, t),
        children: (0, c.jsx)(ef.E, { type: "early_access", variant: "premium" }),
    });
}
var ll = n(536071);
let lr = "/assets/5b4fec8511c3676a.svg",
    lc = "/assets/0838bda6ecd20d91.svg";
function lo(e, t, n) {
    return (0, iA.M)(e) ? t : n;
}
var ld = n(872461);
function lu(e) {
    let { isShowingAll: t, onClick: n } = e;
    return (0, c.jsxs)(am.D, {
        onClick: n,
        className: ld.customButton,
        children: [
            t ? e_.intl.string(e_.t.maZaN3) : e_.intl.string(e_.t["37C26f"]),
            t
                ? (0, c.jsx)(ln.ChevronSmallUpIcon, { size: "md", color: "currentColor", className: ld.arrow })
                : (0, c.jsx)(li.ChevronSmallDownIcon, { size: "md", color: "currentColor", className: ld.arrow }),
        ],
    });
}
function lm(e) {
    let {
            title: t,
            description: n,
            className: i,
            imageSource: s,
            imageClassName: a,
            titleBadge: l,
            isNew: r = !1,
            isEarlyAccess: o = !1,
            variant: d = "default",
        } = e,
        { analyticsLocations: m } = (0, A.Ay)(N.A.PREMIUM_MARKETING_PERK_CARD),
        x = (0, c.jsx)("img", { src: s, alt: "", className: u()(a, ld.perksCardArt) }),
        g = "settings" === d;
    return (0, c.jsx)(A.f5, {
        value: m,
        children: (0, c.jsxs)("div", {
            className: u()(ld.perkCard, i, { [ld.settingsCard]: g }),
            children: [
                r ? (0, c.jsx)(ll.A, { className: ld.perkCardNewBadge }) : null,
                o ? (0, c.jsx)(la, { className: ld.perkCardEarlyAccessBadge }) : null,
                g
                    ? (0, c.jsx)(Y.B, {
                          direction: "horizontal",
                          align: "center",
                          justify: "center",
                          gap: 0,
                          padding: 24,
                          className: ld.settingsArt,
                          children: x,
                      })
                    : x,
                (0, c.jsxs)("div", {
                    className: g ? ld.settingsText : void 0,
                    children: [
                        (0, c.jsxs)(eK.D, {
                            variant: g ? "heading-sm/semibold" : "heading-lg/semibold",
                            className: ld.perkCardHeading,
                            children: [t, " ", l],
                        }),
                        (0, c.jsx)(q.E, {
                            variant: g ? "body-xs/normal" : "body-sm/normal",
                            color: g ? "text-muted" : void 0,
                            lineClamp: g ? 1 : void 0,
                            className: ld.perkCardDescription,
                            children: "function" == typeof n ? n(m) : n,
                        }),
                    ],
                }),
            ],
        }),
    });
}
let lx = function (e) {
    let { className: t, isSubscriberNitroHome: n = !1 } = e,
        [i, s] = o.useState(!1),
        a = (function (e) {
            let { styles: t } = e,
                n = (0, ib.Ay)(),
                i = (0, te.bG)([S.default], () => {
                    let e = S.default.getCurrentUser();
                    return el.Ay.canUsePremiumProfileCustomization(e);
                }),
                s = (0, el.EJ)(tT.PremiumTypes.TIER_2, { useSpace: !1 });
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
                    imageSource: lo(n, "/assets/42e77ef3b6c4c1bb.svg", "/assets/ab48ff2bd2dce6a1.svg"),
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
                        i
                            ? e_.intl.formatToPlainString(e_.t.aj1pfZ, { onCheckItOutClick: () => {} })
                            : e_.intl.formatToPlainString(e_.t.d2oYS8, { onTryItOutClick: () => {} }),
                    imageSource: "/assets/e1b6b45be1ce4b03.png",
                    imageClassName: t.perGuildProfilesImage,
                },
                longerMessages: {
                    title: e_.intl.string(e_.t.BUScid),
                    description: e_.intl.string(e_.t.vN6XpQ),
                    imageSource: lo(n, "/assets/dd2088e61de76ba7.svg", "/assets/62b63638a6645137.svg"),
                    imageClassName: t.longerMessagesImage,
                },
                moreGuilds: {
                    title: e_.intl.string(e_.t.Bv8Pfk),
                    description: e_.intl.string(e_.t.JMfaTU),
                    imageSource: lo(n, "/assets/587c08f512a71514.png", "/assets/3308a5a697922299.svg"),
                    imageClassName: t.moreGuildsImage,
                },
                moreGuildsAlt: {
                    title: e_.intl.string(e_.t.Bv8Pfk),
                    description: e_.intl.string(e_.t.JMfaTU),
                    imageSource: lo(n, "/assets/f1d357c6741d62c3.svg", "/assets/8568e72f2b535d2f.svg"),
                    imageClassName: t.moreGuildsAltImage,
                },
                soundboard: {
                    title: e_.intl.string(e_.t["lGcW+c"]),
                    description: e_.intl.string(e_.t["/fDyO+"]),
                    imageSource: lo(n, "/assets/bd6751720573fb38.svg", "/assets/c292e42489e70696.svg"),
                    imageClassName: t.soundboardImage,
                },
                stickers: {
                    title: e_.intl.string(e_.t["1c+xwT"]),
                    description: e_.intl.string(e_.t.hJG8ZN),
                    imageSource: lo(n, lc, lr),
                    imageClassName: t.stickersImage,
                },
                stickersBurst: {
                    title: e_.intl.string(e_.t.tzdIwI),
                    description: e_.intl.string(e_.t.hJG8ZN),
                    imageSource: lo(n, lc, lr),
                    imageClassName: t.stickersImage,
                },
                stickersPremiumPerk: {
                    title: e_.intl.string(e_.t.tzdIwI),
                    description: e_.intl.string(e_.t.hJG8ZN),
                    imageSource: lo(n, lc, lr),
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
                    imageSource: lo(n, "/assets/99b308eabe7fcfd2.svg", "/assets/fa48f6b36050a179.svg"),
                    imageClassName: t.superReactionsImage,
                },
                upload: {
                    title: e_.intl.formatToPlainString(e_.t.jqhAdL, { premiumMaxSize: s }),
                    description: e_.intl.formatToPlainString(e_.t["HI+cfm"], { premiumMaxSize: s }),
                    imageSource: "/assets/010eae6a6dbacc63.svg",
                    imageClassName: t.uploadImage,
                },
                videoBackground: {
                    title: e_.intl.string(e_.t.NaGpTf),
                    description: e_.intl.string(e_.t["A8O/Qw"]),
                    imageSource: lo(n, sx, sg),
                    imageClassName: t.videoBackgroundImage,
                },
            };
        })({ styles: ld }),
        l = (0, te.bG)([$.Ay], () => $.Ay.useReducedMotion),
        { analyticsLocations: r } = (0, A.Ay)();
    return (0, c.jsxs)("div", {
        className: u()(ld.perksContainer, t, {
            [ld.partiallyHidden]: n && !i,
            [ld.subscriberNitroHome]: n,
            [ld.reducedMotion]: l,
        }),
        children: [
            (0, c.jsx)(eK.D, {
                variant: "heading-xxl/semibold",
                className: ld.perksTitle,
                children: n ? e_.intl.string(e_.t.QX14gI) : e_.intl.string(e_.t.RGadQR),
            }),
            (0, c.jsx)("div", {
                className: u()(ld.perkCardContainer, { [ld.perkCardContainerExpanded]: i }),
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
                    return null != t && (0, c.jsx)(lm, { ...t }, e);
                }),
            }),
            n &&
                (0, c.jsxs)(c.Fragment, {
                    children: [
                        (0, c.jsx)("div", {
                            className: u()({ [ld.sizeGizmo]: !i, [ld.sizeGizmoExpanded]: i }),
                            children: (0, c.jsx)(lu, {
                                onClick: function () {
                                    (O.default.track(ep.HAw.PREMIUM_MARKETING_PERKS_SEE_ALL_CLICKED, {
                                        location_stack: r,
                                        was_expanded: i,
                                    }),
                                        s(!i));
                                },
                                isShowingAll: i,
                            }),
                        }),
                        (0, c.jsx)("div", { className: u()(ld.cover, { [ld.hidden]: i }) }),
                    ],
                }),
        ],
    });
};
var lg = n(615939),
    lh = n(345394);
let lf = o.memo(function (e) {
    let { className: t } = e,
        n = [
            {
                id: nr.MORE_EMOJIS_CARD_ID,
                title: e_.intl.string(e_.t["R2IV/Q"]),
                description: e_.intl.string(e_.t.DRMecB),
                imageSource: lh.A,
            },
            {
                id: nr.HD_VIDEO_CARD_ID,
                title: e_.intl.string(e_.t["/mQ5gg"]),
                description: e_.intl.string(e_.t["7WwAXh"]),
                imageSource: ia.A,
            },
            {
                id: nr.LARGE_UPLOADS_CARD_ID,
                title: e_.intl.string(e_.t.nL1WZV),
                description: (0, iE.M6)({
                    legacyCopy: e_.intl.formatToPlainString(e_.t.k8LC1w, { maxSizeMb: 500 }),
                    rolloutCopy: e_.intl.formatToPlainString(e_.t.teOTfv, {
                        maxFileSize: (0, el.EJ)(tT.PremiumTypes.TIER_2, { useSpace: !1 }),
                    }),
                }),
                imageSource: lg.A,
            },
            {
                id: nr.PROFILES_CARD_ID,
                title: e_.intl.string(e_.t.KcyDwF),
                description: e_.intl.string(e_.t.Mt3U1W),
                imageSource: ii,
            },
        ];
    return (0, c.jsxs)(Y.B, {
        gap: 16,
        className: u()(ld.settingsPerks, t),
        children: [
            (0, c.jsx)(eK.D, { variant: "heading-xl/semibold", children: e_.intl.string(e_.t.q1u7nQ) }),
            (0, c.jsx)(ez.F, {
                children: (0, c.jsx)("div", {
                    className: ld.settingsGrid,
                    children: n.map((e) => (0, c.jsx)(lm, { ...e, variant: "settings" }, e.id)),
                }),
            }),
        ],
    });
});
var lp = n(695366),
    lN = n(370049);
let lA = function (e) {
    let t,
        n,
        { premiumSubscription: i, className: s, textColor: a } = e,
        l = (0, sJ.ar)();
    if (null == i) return null;
    let r = null != i ? el.Ay.getPremiumPlanItem(i) : null;
    if (
        (el.Ay.isBoostOnlySubscription(i)
            ? (t = e_.intl.string(e_.t.Uj0md3))
            : null != r && (t = el.Ay.getTierDisplayNameByPlanId(r.planId)),
        null == t)
    )
        return null;
    function o() {
        return (0, ei.openUserSettings)(en.WebUserSettings.SUBSCRIPTIONS_PANEL);
    }
    let d = (null != r ? el.Ay.getSkuIdForPlan(r.planId) : null) === tT.pe.TIER_1;
    return (
        (n = null != a ? a : l ? "text-overlay-light" : "text-default"),
        (0, c.jsxs)(ns.Z, {
            className: u()(lN.kL, s, { [lN.He]: l }),
            type: ns.Z.Types.CUSTOM,
            children: [
                (0, c.jsx)(lp.CircleErrorIcon, {
                    size: "custom",
                    width: 20,
                    height: 20,
                    color: "currentColor",
                    className: u()(lN.Kk, { [lN.Pt]: l }),
                }),
                (0, c.jsx)(q.E, {
                    variant: "body-sm/medium",
                    color: n,
                    children: d
                        ? e_.intl.format(e_.t["tYuv+T"], {
                              helpdeskArticle: ea.A.getArticleURL(ep.MVz.PREMIUM_DETAILS),
                              onSubscriptionsClick: o,
                          })
                        : e_.intl.format(e_.t.xHRgU2, { subscriptionName: t, onSubscriptionsClick: o }),
                }),
            ],
        })
    );
};
var lb = n(978836);
let lj = function (e) {
    let { lifted: t = !1 } = e;
    return (0, c.jsxs)("svg", {
        width: "100%",
        height: "793px",
        viewBox: "0 0 2338 793",
        fill: "none",
        xmlns: "http://www.w3.org/2000/svg",
        preserveAspectRatio: "none",
        className: u()(lb.zr, { [lb.N]: t }),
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
                        (0, c.jsx)("stop", { className: lb.eq }),
                        (0, c.jsx)("stop", { offset: "0.339235", className: lb.l_ }),
                        (0, c.jsx)("stop", { offset: "0.492065", className: lb.sM }),
                        (0, c.jsx)("stop", { offset: "0.823236", className: lb.zi }),
                        (0, c.jsx)("stop", { offset: "0.899558", className: lb.s1 }),
                    ],
                }),
            }),
        ],
    });
};
var lE = n(194509),
    lC = n(317587);
let lT = function (e) {
    let { isVisible: t, subscriptionTier: n, isApplicationHome: i, isEligibleForBogoPromotion: s } = e,
        a = (0, ti.z)({
            transform: t ? "translateY(-100%)" : "translateY(0%)",
            opacity: +!!t,
            config: { tension: 120, friction: 12 },
        }),
        l = { section: ep.JJy.MARKETING_FLOATING_CTA },
        r = (0, ib.Ay)(),
        o = (0, an.M)(r);
    return (0, c.jsx)(tn.animated.div, {
        className: u()(lC.iE, { [lC.H8]: i, [lC.q4]: !t }),
        style: a,
        children: (0, c.jsxs)("div", {
            className: i ? lC.zW : lC.iJ,
            children: [
                (0, c.jsx)(lt.A, {
                    color: o ? a8.XD.BRAND_INVERTED : void 0,
                    className: u()(lC.x6, { [lC.Ph]: o }),
                    subscriptionTier: n,
                    premiumModalAnalyticsLocation: l,
                    isPersistentCTA: !0,
                    hasActivePromotion: s,
                    shinyButtonClassName: o ? void 0 : lC.PJ,
                }),
                (0, c.jsx)(lE.A, { className: lC.x6, premiumModalAnalyticsLocation: l }),
            ],
        }),
    });
};
var lI = n(386564);
function lR(e) {
    let {
            inOfferExperience: t,
            subscriptionTier: n,
            containerClassName: i,
            buttonClassName: s,
            isApplicationHome: a,
            isDarkMode: l,
            isEligibleForBogoPromotion: r,
        } = e,
        o = r
            ? (0, c.jsx)(lt.A, {
                  color: l ? a8.XD.BRAND_INVERTED : void 0,
                  className: u()(lI.x6, lI.Ph, s, { [lI.Sq]: t && a, [lI.MF]: a && !l }),
                  shinyButtonClassName: l ? void 0 : lI.PJ,
                  subscriptionTier: n,
                  hasActivePromotion: !0,
              })
            : (0, c.jsx)(lt.A, {
                  color: l || !a ? a8.XD.BRAND_INVERTED : void 0,
                  className: u()(lI.x6, lI.Ph, s, { [lI.Sq]: t && a, [lI.MF]: a && !l }),
                  subscriptionTier: n,
              }),
        d = t && a ? null : (0, c.jsx)(lE.A, { className: u()(lI.x6, s), color: a ? void 0 : a8.XD.WHITE });
    return (0, c.jsxs)("div", { className: u()(lI.UD, i), children: [o, " ", d] });
}
function lv() {
    return (0, c.jsxs)(c.Fragment, {
        children: [
            (0, c.jsx)(ll.p, { className: lI.zd }),
            (0, c.jsx)(ll.p, { className: lI.G }),
            (0, c.jsx)(ll.p, { className: lI.zy }),
            (0, c.jsx)(ll.p, { className: lI.GX }),
        ],
    });
}
function l_(e) {
    let { variant: t = "body-lg/normal", withBottomMargin: n = !0, isApplicationHome: i } = e,
        s = aZ();
    return (0, c.jsx)(q.E, {
        variant: t,
        color: i ? "text-subtle" : "text-overlay-light",
        className: u()(lI.h_, { [lI.If]: n, [lI.jn]: i }),
        children: e_.intl.format(e_.t.kt9wxs, { cheapestMonthlyPrice: s }),
    });
}
let ly = function (e) {
    let { className: t, buttonClassName: n, subscriptionTier: i, isDarkMode: s, ref: a } = e,
        { analyticsLocations: l } = (0, A.Ay)(N.A.PREMIUM_MARKETING_HERO_CTA),
        r = (0, er.QQ)(),
        o = (0, sJ.ar)(),
        d = (0, sP.b)().length > 0,
        m = e_.intl.string(e_.t.YCZldK);
    return (0, c.jsx)(A.f5, {
        value: l,
        children: (0, c.jsxs)("div", {
            ref: a,
            className: u()(lI.kL, t, { [lI.V1]: !o, [lI.Q4]: !o && d }),
            "data-testid": "v2-marketing-page-hero-header",
            children: [
                (0, c.jsxs)("div", {
                    className: o ? lI.I6 : lI.G1,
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
                                  className: lI.DF,
                                  children: (0, c.jsx)(aX.A, { textColor: "text-overlay-light", smallerText: !o }),
                              })
                            : (0, c.jsx)(l_, {}),
                        r
                            ? (0, c.jsx)("div", {
                                  className: lI.UD,
                                  children: (0, c.jsx)(lE.A, { className: u()(lI.x6, n), color: a8.XD.WHITE }),
                              })
                            : (0, c.jsx)(lR, {
                                  subscriptionTier: i,
                                  inOfferExperience: o,
                                  buttonClassName: n,
                                  isDarkMode: s,
                              }),
                        d && (0, c.jsx)(l_, { variant: "body-md/normal", withBottomMargin: !1 }),
                    ],
                }),
                !o && (0, c.jsx)(lv, {}),
            ],
        }),
    });
};
var lP = n(403227),
    lS = n(367740),
    lD = n(377770);
function lM(e) {
    let { inOfferExperience: t } = e;
    return t ? (0, c.jsx)(lj, { lifted: t }) : null;
}
let lO = () => {
        let { enabled: e } = a7.A.useConfig({ location: "PremiumMarketingHomeSettingsPage" });
        (0, v.P)(R);
        let t = o.useRef(null),
            n = o.useRef(null),
            i = o.useRef(null),
            s = o.useRef(null),
            a = (0, ib.Ay)(),
            l = (0, iA.M)(a),
            [r, d] = o.useState(!1),
            [m, g] = o.useState(!1),
            [h, f] = o.useState(!1),
            p = !r && !m,
            [b, j] = o.useState(!1),
            E = (0, x.bG)([M.A], () => M.A.getPremiumTypeSubscription()),
            C = null != E ? (0, el.EL)(E) : null,
            T = null != C ? el.Ay.getSkuIdForPlan(C.planId) : null,
            I = null !== T && T !== tT.pe.TIER_2 ? tT.pe.TIER_2 : null,
            _ = (0, eu.V)(),
            y = _?.subscriptionTrial?.skuId,
            P = (0, sJ.ar)(),
            S = !e && P,
            D = (0, x.bG)([tY.A], () => {
                let e = tY.A.getMarketingComponentBySurface(K.oW.BILLING_SETTINGS_NITRO_GIFT_BANNER);
                return null == e ? null : e.surface;
            }),
            k = (0, le.Q)(),
            { analyticsLocations: U } = (0, A.Ay)(N.A.PREMIUM_MARKETING),
            w = at(N.A.PREMIUM_MARKETING_TIER_CARD),
            G = at(N.A.PREMIUM_MARKETING_PLAN_COMPARISON),
            B = o.useCallback(
                (e) => {
                    (g(e), w(e));
                },
                [w],
            );
        o.useEffect(() => {
            j(!0);
        }, []);
        let H = e
            ? (0, c.jsx)("div", {
                  className: lD.OE,
                  children: (0, c.jsx)(L.L, {
                      innerRef: t,
                      onChange: B,
                      threshold: 0.1,
                      active: !0,
                      children: (0, c.jsx)(ae, { innerRef: t, variant: "settings" }),
                  }),
              })
            : (0, c.jsx)("div", {
                  className: lD.dY,
                  children: (0, c.jsx)(L.L, {
                      innerRef: t,
                      onChange: B,
                      threshold: 0.1,
                      active: !0,
                      children: (0, c.jsx)(sO.qu, {
                          innerRef: t,
                          tier0CTAButton: (0, c.jsx)(lt.A, {
                              showIcon: !1,
                              subscriptionTier: tT.pe.TIER_0,
                              className: lS.Ph,
                              look: a8.pR.OUTLINED,
                              color: a8.XD.WHITE,
                              buttonShineClassName: lS.Qr,
                          }),
                          tier2CTAButton:
                              y === tT.pe.TIER_0
                                  ? (0, c.jsx)(lt.A, {
                                        showIcon: !1,
                                        subscriptionTier: tT.pe.TIER_2,
                                        className: lS.Ph,
                                        look: a8.pR.OUTLINED,
                                        color: a8.XD.WHITE,
                                        buttonShineClassName: lS.Qr,
                                    })
                                  : (0, c.jsx)(lt.A, {
                                        color: a8.XD.BRAND_INVERTED,
                                        showIcon: !1,
                                        subscriptionTier: tT.pe.TIER_2,
                                        className: lS.Ph,
                                        textOptions: { textClassName: lS.Ac },
                                        buttonShineClassName: lS.Qr,
                                    }),
                      }),
                  }),
              });
        return (0, c.jsxs)("div", {
            className: u()(lD.kL, { [lD.N4]: e }),
            "data-cy": "tier-0-marketing-page",
            children: [
                (0, c.jsx)(lA, {
                    premiumSubscription: E,
                    textColor: e ? "text-default" : void 0,
                    className: u()(lD.R3, { [lD.aZ]: P }),
                }),
                S &&
                    (0, c.jsxs)("div", {
                        className: lD.n1,
                        children: [
                            (0, c.jsx)(lM, { inOfferExperience: P }),
                            (0, c.jsx)(t7.l, {
                                className: lD.ij,
                                size: "md",
                                location: N.A.PREMIUM_WISHLIST_SETTINGS_HERO,
                                forceDarkTheme: !0,
                            }),
                        ],
                    }),
                (0, c.jsxs)("div", {
                    className: u()({ [lD.V1]: !S }),
                    children: [
                        null != D && (0, c.jsx)(a9.m, { className: lD.w$, config: D }),
                        (0, c.jsxs)("div", {
                            className: lD.iS,
                            children: [
                                !S &&
                                    (0, c.jsx)(t7.l, {
                                        className: lD.ij,
                                        size: "md",
                                        location: N.A.PREMIUM_WISHLIST_SETTINGS_HERO,
                                        forceDarkTheme: !0,
                                    }),
                                (0, c.jsx)(L.L, {
                                    innerRef: i,
                                    onChange: (e) => d(e),
                                    threshold: 0,
                                    active: !0,
                                    children: e
                                        ? (0, c.jsx)(a0, { ref: i, subscriptionTier: I, variant: "settings" })
                                        : (0, c.jsx)(ly, {
                                              ref: i,
                                              subscriptionTier: I,
                                              className: u()({ [lD.p7]: P, [lD.Pw]: P, [lD.Cv]: null != E }),
                                              isDarkMode: l,
                                          }),
                                }),
                            ],
                        }),
                    ],
                }),
                null != k && (0, c.jsx)("div", { className: lD.Ol, children: (0, c.jsx)(a4.I, { component: k }) }),
                H,
                e ? (0, c.jsx)(lf, { className: lD.OE }) : (0, c.jsx)(lx, { className: lD.B_ }),
                (0, c.jsx)(L.L, {
                    innerRef: n,
                    onChange: G,
                    threshold: 0.1,
                    children: (0, c.jsx)("div", {
                        ref: n,
                        className: lD.aC,
                        children: e
                            ? (0, c.jsx)(a1.A, { variant: "settings" })
                            : (0, c.jsx)(lP.A, { className: lD.JQ, hideCTAs: !0 }),
                    }),
                }),
                (0, c.jsx)("div", { className: lD.hz }),
                e
                    ? (0, c.jsx)(ar, { isVisible: p && b, subscriptionTier: I, variant: "settings" })
                    : (0, c.jsx)(lT, { isVisible: p && b, subscriptionTier: I, isApplicationHome: !1 }),
                (0, c.jsx)(L.L, {
                    innerRef: s,
                    onChange: (e) => {
                        e &&
                            !h &&
                            (O.default.track(ep.HAw.PREMIUM_MARKETING_SURFACE_REACHED_BOTTOM, { location_stack: U }),
                            f(!0));
                    },
                    children: (0, c.jsx)("div", { ref: s, className: lD._Z }),
                }),
                (0, c.jsx)("img", {
                    src: s_,
                    className: lD.Kw,
                    width: 112,
                    height: 85,
                    alt: e_.intl.string(e_.t.X4IxWL),
                }),
            ],
        });
    },
    lk = function (e) {
        let { entrypoint: t } = e,
            n = (0, eu.V)(),
            i = (0, ed.O)(),
            s = (0, sD.NF)({ trialOffer: n }),
            a = (0, sD.Tp)(),
            l = (0, x.bG)([sS.A], () => sS.A.getReminderStateId());
        switch (
            (o.useEffect(() => {
                (!0 === s && (0, sD.QG)(), !0 === a && (0, sD.ne)(l), (null != n || null != i) && (0, U.u1)(n, i));
            }, [n, i, s, a, l]),
            t)
        ) {
            case tT.tU.UserSettings:
                return (0, c.jsx)(lO, {});
            case tT.tU.ApplicationStoreHome:
                return (0, c.jsx)(a5, {});
            default:
                return null;
        }
    };
var lU = n(531296);
let lL = function (e) {
    let { entrypoint: t = tT.tU.UserSettings } = e;
    (0, v.P)(R);
    let n = (0, j.Hp)(),
        { sourceAnalyticsLocations: i, analyticsLocations: s } = (0, A.Ay)(N.A.PREMIUM_MARKETING),
        a = (0, x.bG)([M.A], () => M.A.hasFetchedSubscriptions()),
        l = (0, x.bG)([D.A], () => D.A.hasFetchedPaymentSources),
        r = (0, x.bG)([S.default], () => S.default.getCurrentUser()),
        d = r?.id,
        T = (0, eu.V)(),
        I = (0, ed.O)(),
        L = (0, E.Y)(tT.T7),
        [w, G] = o.useState(!0),
        B = o.useRef(0),
        H = (0, k.YE)(r, tT.PremiumTypes.TIER_2);
    ((0, sP.b)(),
        o.useEffect(() => {
            !(async function () {
                let e = Date.now();
                (await Promise.all([b.hP(), b.$o(), (0, h.zS)(null, null, ep.tF5.DISCOVERY)]),
                    (B.current = Date.now() - e),
                    G(!1));
            })();
        }, []),
        o.useEffect(() => {
            w ||
                O.default.track(ep.HAw.PREMIUM_MARKETING_PAGE_VIEWED, {
                    location_stack: i,
                    load_duration_ms: B.current,
                });
        }, [i, w]),
        o.useEffect(() => {
            n && (null != T || null != I) && (0, U.u1)(T, I);
        }, [n, T, I]));
    let V = (0, m.zy)(),
        F = o.useRef(!1),
        W = a && l && L,
        [z, K] = o.useState(W);
    (W && !z && K(!0),
        o.useEffect(() => {
            if (F.current || !W) return;
            let e = new URLSearchParams(V.search).get("checkout");
            if (null == e) return;
            let t = { nitro_basic: tT.pe.TIER_0, nitro: tT.pe.TIER_2 },
                n = Object.hasOwn(t, e) ? t[e] : void 0;
            null != n &&
                ((F.current = !0),
                (0, y.bG)(ep.BVt.APPLICATION_STORE),
                (0, _.A)({ subscriptionTier: n, analyticsLocations: s }));
        }, [W, V.search, s]));
    let X = (0, x.bG)([P.A], () => P.A.enabled),
        Y = t === tT.tU.ApplicationStoreHome,
        q = X
            ? (0, c.jsx)(f.A, {})
            : n
              ? (0, c.jsx)(C.uK, {})
              : Y && H
                ? (0, c.jsx)(A.f5, { value: s, children: (0, c.jsx)(sy, { userId: d }) })
                : z
                  ? null
                  : (0, c.jsx)("div", { className: u()(lU.kL, lU.Lq), children: (0, c.jsx)(g.y, {}) });
    return null != q
        ? !X && !n && Y && H
            ? q
            : (0, c.jsxs)(c.Fragment, { children: [Y && (0, c.jsx)(p.A, {}), q] })
        : (0, c.jsx)(A.f5, { value: s, children: (0, c.jsx)(lk, { entrypoint: t }) });
};
