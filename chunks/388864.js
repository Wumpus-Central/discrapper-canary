(i.d(t, { A: () => lx }), i(323874), i(14289), i(35956), i(205816));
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
    C = i(500597),
    I = i(840251),
    v = i(688151);
let R = new I.E([], v.$G.OPEN_NITRO, { location: "open nitro tab/settings" });
var _ = i(611924),
    y = i(778705),
    P = i(976860),
    S = i(351906),
    D = i(287809),
    M = i(295405),
    O = i(166403),
    U = i(129230),
    L = i(474090),
    k = i(694080),
    w = i(831259),
    G = i(516521),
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
    eC = i(65470),
    eI = i(792656),
    ev = i(536637),
    eR = i.n(ev),
    e_ = i(496431),
    ey = i(792996),
    eP = i(850292);
let eS = function (e) {
    let { expiresAt: t, className: i, digitTextVariant: s = "body-md/medium" } = e,
        n = (0, e_.A)(eR()(t).toDate(), 1e3);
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
            (0, o.jsx)(q.E, {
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
                                                        children: (0, o.jsx)(q.E, {
                                                            variant: i,
                                                            color: "text-strong",
                                                            children: n,
                                                        }),
                                                    }),
                                                    (0, o.jsx)("div", {
                                                        className: eP.B2,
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
    eU = i(609425),
    eL = i(922301),
    ek = i(16371),
    ew = i(73392),
    eG = i(854627),
    eB = i(427262),
    eH = i(501803),
    eF = i(824994),
    eV = i(750656),
    eW = i(938767);
function ez() {
    let e = (0, g.bG)([D.default], () => D.default.getCurrentUser()),
        t = (0, eU.A)(),
        {
            previewStyles: i,
            previewChangeCount: s,
            previewEnabled: n,
            handlers: a,
        } = (function () {
            let e = (0, eF.W)({ location: "useHoldToPreviewDisplayNameStyles" }),
                [t, i] = d.useState(!1),
                [s, n] = d.useState(null),
                a = d.useRef(null),
                l = d.useCallback(() => {
                    let e = a.current;
                    ((a.current = null),
                        null != e &&
                            e.element.hasPointerCapture(e.pointerId) &&
                            e.element.releasePointerCapture(e.pointerId),
                        i(!1),
                        n(null));
                }, []);
            d.useEffect(() => l, [l]);
            let r = e && t;
            (d.useEffect(() => {
                let e;
                if (!r) return;
                let t = () => n((e) => ({ styles: (0, eH.gN)(eV.rA, eV.re), changeCount: (e?.changeCount ?? 0) + 1 })),
                    i = window.setTimeout(() => {
                        (t(), (e = window.setInterval(t, 500)));
                    }, 150);
                return () => {
                    (window.clearTimeout(i), window.clearInterval(e));
                };
            }, [r]),
                d.useEffect(() => {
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
            let c = d.useMemo(() => {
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
                o = r ? s : null;
            return {
                previewStyles: o?.styles ?? null,
                previewChangeCount: o?.changeCount ?? 0,
                previewEnabled: e,
                handlers: c,
            };
        })(),
        l = i ?? t,
        r = "" === (0, ew.a)({ displayNameStyles: l }),
        { avatarSrc: c, avatarDecorationSrc: u, eventHandlers: x } = (0, eG.A)({ userId: e?.id, size: eM._3.SIZE_56 });
    if (null == e) return null;
    let h = (0, eB.mG)(e),
        p = (0, o.jsx)(ek.A, { userName: h, displayNameStyles: l, effectDisplayType: eL.G.ANIMATED, loop: !0 });
    return (0, o.jsxs)("div", {
        className: eW.kL,
        children: [
            (0, o.jsx)("div", {
                className: eW.my,
                children: (0, o.jsx)(eO.eu, {
                    src: c,
                    avatarDecoration: u,
                    size: eM._3.SIZE_56,
                    "aria-label": h,
                    ...x,
                }),
            }),
            (0, o.jsx)("div", {
                className: m()(eW.QC, { [eW.e8]: null != l, [eW.ZV]: r, [eW.f6]: n, [eW.V_]: null != i }),
                ...a,
                children:
                    null != i
                        ? (0, o.jsx)("div", { className: m()(eW.$p, s % 2 == 0 ? eW.Py : eW.A$), children: p }, s)
                        : p,
            }),
        ],
    });
}
var eK = i(707554),
    eY = i(534514);
let eX = function (e) {
    let { className: t, color: i = "text-strong", variant: s = "nitro-lg", children: n } = e;
    return (0, o.jsx)(eK.F, {
        forceLevel: 1,
        children: (0, o.jsx)(eY.D, { className: t, variant: s, color: i, children: n }),
    });
};
var eZ = i(969935),
    eq = i(132506),
    eJ = i(610709),
    eQ = i(478016),
    e$ = i(318254),
    e0 = i(646514),
    e1 = i(626031),
    e2 = i(197630);
i(232198);
var e3 = i(957457);
function e6(e) {
    let { nRewardsGranted: t, referralRewardType: i, className: s } = e;
    return t < 1
        ? null
        : i === e2.xb.ORBS
          ? (0, o.jsx)(e8, { nRewardsGranted: t, className: s })
          : i === e2.xb.DISCOUNT
            ? (0, o.jsx)(e5, { nRewardsGranted: t, className: s })
            : null;
}
function e8(e) {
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
                    className: e3.u,
                    "aria-label": String(s),
                    children: [
                        (0, o.jsx)(e$.OrbsIcon, { size: "xs", color: e0.A.colors.INTERACTIVE_TEXT_ACTIVE }),
                        (0, o.jsx)(e1.t, {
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
function e5(e) {
    let { nRewardsGranted: t, className: i } = e;
    return (0, o.jsxs)(Z.B, {
        direction: "horizontal",
        align: "center",
        gap: 4,
        fullWidth: !1,
        className: i,
        "aria-label": ey.intl.formatToPlainString(ey.t["P//01n"], { discountPercent: 30, duration: t }),
        children: [
            (0, o.jsx)(eQ.CheckmarkSmallIcon, { size: "md", color: e0.A.colors.ICON_FEEDBACK_POSITIVE }),
            (0, o.jsx)(q.E, {
                variant: "body-sm/medium",
                color: "text-strong",
                children: ey.intl.format(ey.t["P//01n"], { discountPercent: 30, duration: t }),
            }),
        ],
    });
}
var e7 = i(303682),
    e9 = i(758836),
    e4 = i(558992);
function te(e) {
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
        } = (0, eq.k)({ location: "PremiumNitroHomeReferralBannerTreatment" });
    return (0, o.jsxs)("div", {
        className: m()(e4.kL, t),
        children: [
            (0, o.jsx)("div", {
                className: e4.G3,
                children: (0, o.jsx)(eJ.fx, {
                    nReferralsSent: s,
                    imageSize: 55,
                    backgroundClassName: e4.HP,
                    ringClassName: e4.pZ,
                    referralRewardType: u,
                    useAltReferralCardArt: d && x,
                }),
            }),
            (0, o.jsxs)("div", {
                className: m()(e4.IH, d && e4.zD),
                children: [
                    d &&
                        (0, o.jsx)("div", {
                            className: e4.aZ,
                            children: (0, o.jsx)(ef.E, { type: "beta", variant: "expressive" }),
                        }),
                    (0, o.jsxs)("div", {
                        className: e4.n4,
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
                              className: e4.Wp,
                              children: [
                                  (0, o.jsx)(eJ.ZP, { referralSentUsers: i }),
                                  (0, o.jsx)(e6, { nRewardsGranted: c.numRewardGranted, referralRewardType: u }),
                              ],
                          })
                        : (0, o.jsx)(eJ.ZP, { referralSentUsers: i, className: e4.t7 }),
                ],
            }),
            (0, o.jsx)(Q.$, {
                variant: "primary",
                disabled: !g && (!1 === n || !0 === a),
                text: g ? ey.intl.string(ey.t.iw5Ccc) : ey.intl.string(ey.t.Lm2nFc),
                onClick: () =>
                    g
                        ? (0, eZ.Cz)({
                              tab: e9.G2.ORBS,
                              analyticsLocations: [],
                              analyticsSource: A.A.PREMIUM_MARKETING_REFERALL_PROGRAM_PROGRESS_BAR,
                          })
                        : (0, eJ.jM)({
                              startingScreen: e7.SelectFriendsModalScreens.SELECT_FRIENDS,
                              analyticsLocations: [],
                          }),
            }),
        ],
    });
}
var tt = i(164636),
    ti = i(676279),
    ts = i(156150),
    tn = i(717421),
    ta = i(396583),
    tl = (((s = {}).SINE = "sine"), (s.COSINE = "cosine"), s),
    tr = (((n = {}).UP = "up"), (n.DOWN = "down"), n);
let tc = (e) => {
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
        u = (0, tn.z)(
            null != s ? { from: { y: 0 }, to: { y: 1 }, config: { duration: s.duration * r }, loop: !0 } : { y: 0 },
        ),
        m = s?.path === "sine" ? Math.sin : Math.cos,
        [x, g] = (0, d.useState)(1),
        h = (0, tn.z)(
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
        N = (0, tn.z)(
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
        C = (0, tn.z)({ xOffset: j, config: { tension: 10, friction: 10, duration: A } });
    return ((0, ta.A)(() => {
        (b(E * (0.5 * Math.random() * 5 + 2.5)), T((e) => -1 * e));
    }, A),
    l)
        ? c
        : (0, o.jsx)(ts.animated.div, {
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
                  translateX: a ? C.xOffset.to((e) => `${e}px`) : 0,
                  scale: h.scale,
                  filter: N.blur?.to((e) => `blur(${e}px)`),
                  opacity: null != n && n.changeOpacity ? n.containerVisibilityPercentage : 1,
              },
              children: c,
          });
};
var to = i(382168);
let td = function (e) {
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
                    className: m()(to.nJ, s),
                    children: (0, o.jsx)(tc, {
                        blurAnimationData: { startBlurRadius: 10 * p, endBlurRadius: 0, duration: 3e3 },
                        scaleAnimationData: { startScale: 0.85, endScale: 1, duration: 3e3 },
                        yAxisAnimationData: { range: 15, duration: 6e3, path: tl.COSINE },
                        parallaxAnimationData:
                            null != i
                                ? {
                                      pathDirection: tr.UP,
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
                    className: m()(to.IN, n),
                    children: (0, o.jsx)(tc, {
                        yAxisAnimationData: { range: 15, duration: 6e3, path: tl.COSINE },
                        parallaxAnimationData:
                            null != i
                                ? {
                                      pathDirection: tr.DOWN,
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
                    className: m()(to.Gj, a),
                    children: (0, o.jsx)(tc, {
                        yAxisAnimationData: { range: 15, duration: 6e3, path: tl.SINE },
                        parallaxAnimationData:
                            null != i
                                ? {
                                      pathDirection: tr.DOWN,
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
                    className: m()(to.FV, l),
                    children: (0, o.jsx)(tc, {
                        blurAnimationData: { startBlurRadius: 5 * p, endBlurRadius: 0, duration: 4e3 },
                        scaleAnimationData: { startScale: 0.85, endScale: 1, duration: 4e3 },
                        yAxisAnimationData: { range: 15, duration: 6e3, path: tl.SINE },
                        parallaxAnimationData:
                            null != i
                                ? {
                                      pathDirection: tr.UP,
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
                    className: m()(to.E1, r),
                    children: (0, o.jsx)(tc, {
                        blurAnimationData: { startBlurRadius: 0, endBlurRadius: 2 * p, duration: 3e3 },
                        scaleAnimationData: { startScale: 1, endScale: 0.85, duration: 3e3 },
                        yAxisAnimationData: { range: 20, duration: 4e3, path: tl.COSINE },
                        parallaxAnimationData:
                            null != i
                                ? {
                                      pathDirection: tr.UP,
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
var tu = i(607470),
    tm = i(785296);
let tx =
        "https://cdn.discordapp.com/assets/content/a3e8e17987398023e2afd61ec5078a9bce18b2832f2f1775a1ba3c033ce13270.webm",
    tg = function (e) {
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
                          ? tm.A
                          : "https://cdn.discordapp.com/assets/content/46e72137fc3631c8024b00c33dbab5cf45740d4ab35f77bd96517830e727d0c5.png",
                      alt: "",
                      className: a,
                  }),
              })
            : (0, o.jsx)("div", {
                  className: n,
                  children: (0, o.jsx)(tc, {
                      scaleAnimationData: { startScale: 0.9, endScale: 1, duration: 3e3 },
                      yAxisAnimationData: { range: 20, duration: 4e3, path: tl.SINE },
                      parallaxAnimationData: {
                          pathDirection: tr.UP,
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
                                tu.A,
                                {
                                    muted: !0,
                                    autoPlay: !0,
                                    playsInline: !0,
                                    loop: !0,
                                    className: a,
                                    children: (0, o.jsx)("source", { src: tx }),
                                },
                                tx,
                            ),
                  }),
              });
    },
    th = function (e) {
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
            p = (0, tt.bG)([ee.Ay], () => ee.Ay.useReducedMotion),
            f = (0, ti.TM)();
        return (0, o.jsxs)(o.Fragment, {
            children: [
                (0, o.jsx)(tg, {
                    supportHEVCAlpha: f,
                    isMotionReduced: p,
                    containerVisibilityPercentage: t,
                    containerClassName: i,
                    assetClassName: s,
                    animationSpeedScale: h,
                }),
                (0, o.jsx)(td, {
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
var tp = i(942663);
let tf = function (e) {
    let { containerVisibilityPercentage: t, compact: i } = e;
    return (0, o.jsx)(th, {
        containerVisibilityPercentage: t,
        flyingWumpusContainerClassName: m()(tp.wG, i && tp.Vx),
        flyingWumpusAssetClassName: m()(tp.lu, i && tp.ov),
        boltContainerClassName: m()(tp.nJ, i && tp.Wc),
        hammerContainerClassName: m()(tp.Gj, i && tp.XA),
        keyContainerClassName: m()(tp.FV, i && tp.oZ),
        starContainerClassName: m()(tp.E1, i && tp.LN),
        boltAssetClassName: m()(tp.j7, i && tp.QN),
        hammerAssetClassName: m()(tp.Wv, i && tp.B9),
        keyAssetClassName: m()(tp.rs, i && tp.I1),
        starAssetClassName: m()(tp.OY, i && tp.b$),
        animationSpeedScale: 1 / 0.7,
    });
};
var tN = (((a = {}).MORNING = "morning"), (a.AFTERNOON = "afternoon"), (a.EVENING = "evening"), a),
    tA = i(454273);
let tj = function (e) {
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
            ((t = { [tN.MORNING]: ey.t["Wvc/I+"], [tN.AFTERNOON]: ey.t["d+0STx"], [tN.EVENING]: ey.t.CqsxKI }),
            ey.intl.string(
                t[
                    (i = new Date().getHours()) >= 5 && i < 12
                        ? tN.MORNING
                        : i >= 12 && i < 17
                          ? tN.AFTERNOON
                          : tN.EVENING
                ],
            )),
        p = c ?? (r ? (0, o.jsx)(te, {}) : null);
    return (0, o.jsx)("div", {
        className: m()(tA.kL, tA.Eg, s),
        ref: l,
        children: (0, o.jsxs)("div", {
            className: m()(tA.W2, tA.HQ),
            ref: u,
            children: [
                (0, o.jsxs)(Z.B, {
                    align: "start",
                    gap: 32,
                    className: tA.ZU,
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
                                        (0, o.jsx)(eX, { color: "text-default", variant: "nitro-md", children: h }),
                                        (0, o.jsx)(ez, {}),
                                    ],
                                }),
                                d,
                            ],
                        }),
                        p,
                    ],
                }),
                (0, o.jsx)("div", {
                    className: tA.y3,
                    children: (0, o.jsx)(tf, { containerVisibilityPercentage: x, compact: null == p }),
                }),
            ],
        }),
    });
};
var tb = i(549926);
let tE = function (e) {
    let { containerVisibilityPercentage: t } = e;
    return (0, o.jsx)(th, {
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
var tT = i(499126);
let tC = function (e) {
    let { containerVisibilityPercentage: t } = e;
    return (0, o.jsx)(th, {
        containerVisibilityPercentage: t,
        flyingWumpusContainerClassName: tT.wG,
        flyingWumpusAssetClassName: tT.lu,
        boltContainerClassName: tT.nJ,
        hammerContainerClassName: tT.Gj,
        keyContainerClassName: tT.FV,
        starContainerClassName: tT.E1,
        boltAssetClassName: tT.j7,
        hammerAssetClassName: tT.Wv,
        keyAssetClassName: tT.rs,
        starAssetClassName: tT.OY,
        animationSpeedScale: 1 / 0.7,
    });
};
var tI = i(682901);
function tv(e) {
    let { fpEndsAt: t, className: i, buttonVisibilityRef: s } = e,
        n = ed.R.useConfig({ location: "nitro_home_reverse_trial_badge" }),
        a = ey.intl.string(ey.t.yhldRB),
        l = (0, eo.Zb)(t),
        { visibilityPercentageRef: r, visibilityPercentage: c } = eh(!(0, g.bG)([ee.Ay], () => ee.Ay.useReducedMotion));
    return (0, o.jsx)("div", {
        className: m()(tA.kL, i),
        ref: s,
        children: (0, o.jsxs)("div", {
            className: tA.Gs,
            ref: r,
            children: [
                (0, o.jsxs)(Z.B, {
                    align: "start",
                    gap: 24,
                    className: tA.E2,
                    children: [
                        (0, o.jsxs)(Z.B, {
                            align: "start",
                            gap: 12,
                            children: [
                                n ? (0, o.jsx)(eA, { text: a }) : (0, o.jsx)(eb, { text: a }),
                                (0, o.jsx)(eX, { children: ey.intl.format(ey.t.FwjP6W, { days: l }) }),
                                (0, o.jsx)("div", {
                                    className: tA.X8,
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
                            className: tA.oF,
                            children: [
                                (0, o.jsx)(eI.A, {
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
                (0, o.jsx)("div", { className: tA.Hk, children: (0, o.jsx)(tC, { containerVisibilityPercentage: c }) }),
            ],
        }),
    });
}
function tR(e) {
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
        f = x ?? (u ? (0, o.jsx)(te, {}) : null);
    return (0, o.jsx)("div", {
        className: m()(tA.kL, tA.Eg, t),
        ref: s,
        children: (0, o.jsxs)("div", {
            className: m()(tA.W2, tA.HQ),
            ref: h,
            children: [
                (0, o.jsxs)(Z.B, {
                    align: "start",
                    gap: 32,
                    className: m()(tA.ZU, tA.GW),
                    children: [
                        d && c,
                        null != n.expiresAt &&
                            (0, o.jsx)(eS, {
                                expiresAt: n.expiresAt.toISOString(),
                                digitTextVariant: "body-lg/semibold",
                            }),
                        (0, o.jsxs)(Z.B, {
                            align: "start",
                            gap: 16,
                            children: [
                                (0, o.jsx)(eX, {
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
                                (0, o.jsx)(eC.A, {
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
                    className: m()(tA.y3, tA.Xx),
                    children: (0, o.jsx)(tE, { containerVisibilityPercentage: p }),
                }),
            ],
        }),
    });
}
function t_(e) {
    let { className: t, isInReverseTrial: i, shouldShowReferralProgressBar: s } = e,
        {
            headingTop: n,
            showPill: a,
            shouldShowChurnVariant: l,
            premiumSubscription: r,
            userDiscountOffer: c,
            discountedPrice: d,
            buttonVisibilityRef: u,
        } = tP(),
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
        N = (0, z.U9)(f, tI.pe.TIER_2) ? tI.pe.TIER_2 : void 0,
        b = null != r && r.status !== eN.Dmq.ACCOUNT_HOLD && r.hasAnyPremiumNitro,
        E = (0, ei.A)(),
        T = E.isFractionalPremiumActive && !b && null == h && !l;
    if (i) return (0, o.jsx)(tv, { fpEndsAt: E.currentEntitlementEndsAt, className: t, buttonVisibilityRef: u });
    if (!g) {
        let e = T
            ? (0, o.jsxs)("div", {
                  className: tA.UJ,
                  children: [
                      (0, o.jsx)(eI.A, { size: "md", subscriptionTier: p?.subscriptionTrial?.skuId ?? N }),
                      (0, o.jsx)(eC.A, {
                          variant: "secondary",
                          size: "md",
                          buttonTextOverride: ey.intl.string(ey.t["3KomGa"]),
                      }),
                  ],
              })
            : null;
        return (0, o.jsx)(tj, {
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
        ? (0, o.jsx)(tR, {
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
        : (0, o.jsx)(tj, {
              className: t,
              headingTop: n,
              showPill: a,
              buttonVisibilityRef: u,
              shouldShowReferralProgressBar: s,
              marketingBanner: h,
          });
}
let [ty, tP] = (0, ea.A)(),
    tS = function (e) {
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
            b = p !== tI.xc.NONE && !l,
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
                    tooltipClassName: tA.YL,
                    position: "right",
                    children: (e) =>
                        (0, o.jsx)("div", {
                            ...e,
                            className: tA.V_,
                            children: (0, o.jsx)("div", {
                                className: tA.eL,
                                children: E ? (0, o.jsx)(eA, { text: N }) : (0, o.jsx)(eb, { text: N }),
                            }),
                        }),
                });
            }, [b, x, N, E]),
            C = d.useMemo(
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
            children: (0, o.jsx)(ty.Provider, {
                value: C,
                children: (0, o.jsx)(t_, { className: t, isInReverseTrial: l, shouldShowReferralProgressBar: h }),
            }),
        });
    };
var tD = i(28863),
    tM = i(92551),
    tO = i(637706),
    tU = i(788883),
    tL = i(308588),
    tk = i(212245),
    tw = i(706778),
    tG = i(498470),
    tB = i(807098),
    tH = i(821874);
function tF(e) {
    let { component: t } = e,
        { button: i, background: s, foreground: n, thirdPartyLogo: a } = t.surface,
        l = t.surface.description.trim(),
        { analyticsLocations: r } = (0, j.Ay)(A.A.PREMIUM_MARKETING_PERK_CARD),
        c = (0, tk.p)(),
        u = (0, tB.T)(s),
        m = null != u && "" !== u,
        x = (0, tB.T)(n, m),
        g = (0, tB.T)(a, m),
        h = (function (e) {
            if (null == e || e.buttonAction === tL.dz.UNSPECIFIED) return;
            let t = e.copy.trim();
            return "" !== t ? t : void 0;
        })(i),
        p = d.useMemo(
            () =>
                null != i
                    ? (0, tG.h3)({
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
            (0, o.jsx)(tU.A, { componentType: t.componentType, componentId: t.id, promotionId: t.promotionId }),
            (0, o.jsx)(tw.S, {
                id: `nitro-perk-card-${t.id}`,
                title: t.surface.header.trim(),
                description: "" !== l ? l : void 0,
                caption: null != g && "" !== g ? (0, o.jsx)("img", { src: g, alt: "" }) : void 0,
                primaryAsset: x ?? void 0,
                backgroundAssetUrl: m ? u : void 0,
                ctaText: h,
                onCtaClick: null != h ? p : void 0,
                containerClassName: tH.Nr,
            }),
        ],
    });
}
var tV = i(700556);
function tW(e) {
    let { id: t, sectionClassName: i, heading: s, beforeGrid: n, grid: a, gridClassName: l } = e,
        r = tH.Ui;
    return (0, o.jsxs)("div", {
        id: t,
        className: i,
        children: [
            s,
            n,
            null != a ? (0, o.jsx)("div", { className: m()(r, null != n && tV.Jx, l), children: a }) : null,
        ],
    });
}
var tz = i(435558),
    tK = i(24197),
    tY = i(241572),
    tX = i(597758),
    tZ = i(412260),
    tq = i(316511);
function tJ(e) {
    return null != e.effectiveEndDate ? e.effectiveEndDate.getTime() + 1 : null;
}
function tQ(e, t) {
    let i = e.filter((e) => e > t);
    return i.length > 0 ? Math.min(...i) : null;
}
function t$() {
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
                (0, tX.BE)();
            }, []),
            (t = (0, g.yK)([tZ.A, tY.A], () =>
                tZ.A.getActiveMarketingComponentsBySurfaceUnprioritized(e).filter((e) =>
                    (0, tq.A)(tZ.A.getMarketingPromotionForEligibility(e.promotionId), tY.A),
                ),
            )),
            (i = (0, g.yK)([tZ.A], () => t.map((e) => tZ.A.getMarketingPromotionForEligibility(e.promotionId)), [t])),
            (s = d.useMemo(
                () => [...i.map((e) => e?.endDate.getTime() ?? null), ...t.map(tJ)].filter((e) => null != e),
                [t, i],
            )),
            (n = d.useCallback(() => tQ(s, Date.now()), [s])),
            (a = d.useCallback(
                (e) => {
                    let t;
                    return (
                        !(function i() {
                            let n = Date.now(),
                                a = tQ(s, n);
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
                    return "" !== t.header.trim() && t.placements.includes(tK.U.NITRO_HOME);
                })),
                (0, tz.sortBy)(e, (e) => {
                    let { surface: t } = e;
                    return 0 === t.position ? 1 / 0 : t.position;
                })
            );
        }, [c]),
    };
}
var t0 = i(477106),
    t1 = i(762493);
function t2(e) {
    let { component: t } = e,
        i = (function (e) {
            if ("nitroHomeSectionHeader" !== e.properties.properties.oneofKind) return null;
            let { nitroHomeSectionHeader: t } = e.properties.properties,
                i = e.getFormatVariableValues(ey.intl.currentLocale),
                s = (0, tM.n)(t.header, i),
                n = (0, tM.n)(t.subheader, i),
                a = s.ok ? s.content.trim() : "",
                l = n.ok ? n.content.trim() : "";
            return "" === a && "" === l ? null : { header: a, subheader: l };
        })(t);
    if (null == i) return null;
    let { header: s, subheader: n } = i,
        a = (0, tO.C)(t.surface.helpArticle, "");
    return (0, o.jsxs)(Z.B, {
        gap: 8,
        className: tH.R_,
        children: [
            (0, o.jsx)(tU.A, { componentType: t.componentType, componentId: t.id, promotionId: t.promotionId }),
            "" !== s && (0, o.jsx)(eY.D, { variant: "nitro-sm", className: tV.U6, children: s }),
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
                                    (0, o.jsx)(tD.Anchor, { href: a.url, children: a.linkText }),
                                ],
                            }),
                    ],
                }),
        ],
    });
}
function t3() {
    let { sectionHeader: e, perkCards: t } = t$();
    return null == e || 0 === t.length
        ? null
        : (0, o.jsx)(tW, {
              id: `nitro-perk-section-${e.id}`,
              sectionClassName: m()(t0.u, t1.uW, t1.Uv, t1.qr),
              heading: (0, o.jsx)(t2, { component: e }),
              gridClassName: t0.V,
              grid: t.map((e) => (0, o.jsx)(tF, { component: e }, e.id)),
          });
}
var t6 = i(820284),
    t8 = i(742589),
    t5 = i(392943),
    t7 = i(521440),
    t9 = i(603202),
    t4 = i(673992);
let ie = function () {
    return (0, o.jsx)(t6.A, {
        section: eN.JJy.NAVIGATION,
        children: (0, o.jsx)(t8.A, {
            className: m()(t9.TQ, t4.C$),
            transparent: !0,
            role: "navigation",
            children: (0, o.jsxs)("div", {
                className: t9.Wc,
                children: [
                    (0, o.jsxs)("div", {
                        className: t4.wk,
                        children: [
                            (0, o.jsx)(J.NitroWheelIcon, { colorClass: t4.tr }),
                            (0, o.jsx)("span", {
                                role: "img",
                                "aria-label": ey.intl.string(ey.t.Ipxkog),
                                className: t4.Ss,
                                children: (0, o.jsx)(t5.A, { color: "currentColor" }),
                            }),
                        ],
                    }),
                    (0, o.jsxs)("div", {
                        className: t9.MQ,
                        children: [
                            (0, o.jsx)(t7.l, { size: "sm", location: A.A.PREMIUM_WISHLIST_NITRO_MEMBER_HUB }),
                            (0, o.jsx)(eC.A, { size: "sm", variant: "overlay-secondary" }),
                        ],
                    }),
                ],
            }),
        }),
    });
};
var it = i(325499),
    ii = i(613412),
    is = i(885574),
    ia = i(993077),
    il = i(139286),
    ir = i(872725),
    ic = i(920050),
    io = i(51965),
    id = i(375776),
    iu = i(727811),
    im = i(222652),
    ix = i(336506),
    ig = i(934353);
function ih(e) {
    let { openRewardModal: t } = e,
        i = (0, im.z)();
    if (i.kind === im.N.SUBSCRIBE)
        return (0, o.jsxs)("div", {
            className: ig.R$,
            children: [
                (0, o.jsx)(eI.A, {
                    defaultTextOverride: i.text,
                    variantOverride: "overlay-primary",
                    size: "md",
                    subscriptionTier: tI.pe.TIER_2,
                }),
                (0, o.jsx)(Q.$, { variant: "secondary", size: "md", text: ey.intl.string(ey.t.hvVgAZ), onClick: t }),
            ],
        });
    let s =
        i.claimStatus === iu.P.CLAIMED
            ? { text: ey.intl.string(ix.default.Plwzgf) }
            : { text: ey.intl.string(ey.t.hvVgAZ) };
    return (0, o.jsxs)(o.Fragment, {
        children: [
            (0, o.jsxs)("div", {
                className: ig.R$,
                children: [
                    (0, o.jsx)(io.A, {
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
            i.claimStatus === iu.P.CLAIM_IN_PROGRESS &&
                (0, o.jsxs)("div", {
                    className: ig.ed,
                    children: [
                        (0, o.jsx)(is.CircleInformationIcon, { size: "xs", color: "var(--text-subtle)" }),
                        (0, o.jsx)(q.E, {
                            variant: "body-xs/medium",
                            color: "text-subtle",
                            children: ey.intl.string(ix.default.Fs74z9),
                        }),
                    ],
                }),
        ],
    });
}
function ip(e) {
    let { glowing: t = !1 } = e;
    (0, il.A)({
        type: ii.ImpressionTypes.VIEW,
        name: ii.ImpressionNames.PERK_DISCOVERABILITY_CARD,
        properties: { name: ic.XBOX_PREMIUM_PERK_HERO_ID, third_party_partner: "xbox" },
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
                    className: m()(e, ig.kL),
                    children: (0, o.jsx)(ir.A, {
                        cardType: ia.s.CUSTOM,
                        cardClassName: ig.Nr,
                        glowing: t,
                        hueRotate: 25,
                        glowAmount: 2,
                        blurAmount: 10,
                        children: (0, o.jsxs)("div", {
                            className: ig.XF,
                            children: [
                                (0, o.jsxs)("div", {
                                    className: ig.j,
                                    children: [
                                        (0, o.jsx)("div", { className: ig._g }),
                                        (0, o.jsx)("div", { className: ig.$h }),
                                        (0, o.jsx)("div", { className: ig.Rv }),
                                        (0, o.jsx)("div", { className: ig.Lw }),
                                        (0, o.jsx)("div", { className: ig.mR }),
                                    ],
                                }),
                                (0, o.jsxs)("div", {
                                    className: ig.Qs,
                                    children: [
                                        (0, o.jsx)("img", {
                                            className: ig.wm,
                                            src: "https://cdn.discordapp.com/assets/content/97981d492e2bd23cc19ff99d252811c75ed96226d81e8209f1038115a861a2a3.png",
                                            alt: "Xbox Game Pass",
                                        }),
                                        (0, o.jsx)(eY.D, {
                                            variant: "display-md",
                                            color: "text-strong",
                                            className: ig.DD,
                                            children: ey.intl.string(ix.default.RGT513),
                                        }),
                                        (0, o.jsx)(q.E, {
                                            variant: "body-md/normal",
                                            color: "text-strong",
                                            className: ig.h_,
                                            children: ey.intl.string(ix.default["+pTnsf"]),
                                        }),
                                        (0, o.jsx)(ih, { openRewardModal: n }),
                                    ],
                                }),
                            ],
                        }),
                    }),
                }),
            }),
    });
}
var iN = i(7684),
    iA = i(112992);
let ij = () =>
    (0, o.jsxs)("div", {
        className: iN.X,
        children: [
            (0, o.jsx)("div", {
                className: iN.W,
                children: (0, o.jsx)(is.CircleInformationIcon, { size: "xxs", color: e0.A.colors.ICON_MUTED }),
            }),
            (0, o.jsx)(q.E, {
                variant: "body-xs/medium",
                color: "text-subtle",
                children: ey.intl.string(ix.default.Fs74z9),
            }),
        ],
    });
function ib(e) {
    let { className: t, containerClassName: i, glowing: s } = e,
        n = (0, im.z)(),
        a = { isThirdPartyPerk: !0, subscriptionRequired: !0 },
        l =
            n.kind === im.N.SUBSCRIBE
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
        r = n.kind === im.N.DEFAULT && n.claimStatus === iu.P.CLAIM_IN_PROGRESS;
    return (0, o.jsx)(tw.S, {
        id: ic.XBOX_PREMIUM_PERK_CARD_ID,
        title: ey.intl.string(ix.default.UVL9tD),
        description: ey.intl.string(ix.default["I+IXr0"]),
        ...l,
        footerContent: r ? (0, o.jsx)(ij, {}) : void 0,
        className: t,
        containerClassName: i,
        glowing: s,
        backgroundAssetUrl:
            "https://cdn.discordapp.com/assets/content/d4df72c6296aa03acfcacf6e63591b9ad917c4a12fa14aa726e6ce65e749a436.png",
        caption: (0, o.jsx)("img", { src: iA.A, alt: "Xbox Game Pass" }),
        blurTint: "#054B16",
        analyticsOptions: { thirdPartyPartner: "xbox" },
    });
}
function iE(e) {
    let { analyticsLocations: t } = (0, j.Ay)(A.A.CROISSANT_PREMIUM_PERK_CARD);
    return (0, o.jsx)(j.f5, { value: t, children: (0, o.jsx)(ib, { ...e }) });
}
var iT = i(744082),
    iC = i(517846),
    iI = i(669700),
    iv = i(398523),
    iR = i(881373),
    i_ = i(555393),
    iy = i(852218),
    iP = i(52530),
    iS = i(116420),
    iD = i(824614),
    iM = i(612413);
i(675772);
var iO = i(464660),
    iU = i(107540),
    iL = i(30838),
    ik = i(952645),
    iw = i(653684),
    iG = i(45116),
    iB = i(679502);
let iH = "xgpp";
function iF(e) {
    let { card: t, backgroundAssetUrl: i, blurTint: s, glowing: n, autoClickCta: a } = e;
    return (0, o.jsx)("div", {
        className: tV.JE,
        children: (0, o.jsx)(tw.S, {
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
function iV(e) {
    let { glowingSectionId: t, glowingPerkId: i } = e,
        { sectionHeader: s, perkCards: n } = t$(),
        a = null == s ? n : [],
        l = (0, it.b)("premium_subscriber_home_rewards");
    (0, iT.A)(tI.tv);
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
                s = ((e = (0, iP.eh)()), (t = (0, iP.fR)()), null != e ? e : t),
                n = (0, iR.YS)({ location: "useWhatsNewPerkCards" }).functionalityEnabled,
                a = iv.A.useConfig({ location: "PremiumWhatsNewSection" }).enabled,
                l = (0, iM.m)({ location: "useThirdPartyPartnerPerkCards" }),
                { enabled: r } = iS.A.useConfig({ location: "useThirdPartyPartnerPerkCards" }),
                c = (0, g.bG)([tZ.A], () => tZ.A.getPromotionsByPartner(iy.uV).recurring.length > 0),
                u = null === (0, i_.N)(),
                { currentDate: m, nDaysInMonth: x } = (0, d.useMemo)(() => {
                    let e = new Date();
                    return { currentDate: e, nDaysInMonth: new Date(e.getFullYear(), e.getMonth() + 1, 0).getDate() };
                }, []);
            return (0, d.useMemo)(() => {
                let e = n
                        ? {
                              id: ic.LOGITECH_3PP_CARD_ID,
                              title: ey.intl.string(iU.default.OlObRa),
                              description: ey.intl.format(iU.default.ZGOJ8R, {
                                  discountPercent: 30,
                                  termsUrl: el.A.getArticleURL(eN.MVz.LOGITECH_PROMOTION),
                              }),
                              subscriptionRequired: !0,
                              isThirdPartyPerk: !0,
                              progress: m.getDate() / x,
                              ctaText: ey.intl.string(ey.t.w7s5Qr),
                              onCtaClick: () =>
                                  (0, iD.P)({
                                      partnerIds: [iy.XY],
                                      title: ey.intl.string(iU.default["2I7nK+"]),
                                      subtitle: ey.intl.format(iU.default.W8jOD0, {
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
                              analyticsOptions: { thirdPartyPartner: iy.XY },
                              ctaDisabled: u,
                              ctaLoading: u,
                          }
                        : null,
                    t = a
                        ? {
                              id: ic.RECURRING_3P_PROMOTIONS_CARD_ID,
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
                                  (0, iD.P)({
                                      partnerIds: [iy.KS],
                                      title: ey.intl.string(ey.t["7ioAjs"]),
                                      subtitle: ey.intl.format(ey.t.LOYRxB, {
                                          helpCenterLink: el.A.getArticleURL(eN.MVz.RECURRING_PROMOTION),
                                      }),
                                      analyticsLocations: i,
                                  }),
                              blurTint: "#2E213D",
                              analyticsOptions: { thirdPartyPartner: iy.KS },
                              ctaDisabled: u,
                              ctaLoading: u,
                          }
                        : null;
                return {
                    logitechCard: e,
                    steelseriesCard: t,
                    youtubeCard: l
                        ? {
                              id: ic.YOUTUBE_3PP_CARD_ID,
                              title: ey.intl.string(iw.default["BdIVB+"]),
                              description: ey.intl.format(iw.default["cCl3+a"], {
                                  discountPercentage: 20,
                                  months: 6,
                                  helpCenterUrl: el.A.getArticleURL(eN.MVz.YOUTUBE_PROMOTION),
                              }),
                              isThirdPartyPerk: !0,
                              subscriptionRequired: !0,
                              backgroundAssetUrl:
                                  "https://cdn.discordapp.com/assets/content/e07fd53d33f374f567964ff5b7843f09bc6943288891cfed6e573df04ba9741c.webp",
                              blurTint: "#18181C",
                              caption: (0, o.jsx)("img", { src: iB.A, alt: "YouTube Premium" }),
                              ctaText: ey.intl.string(iO.default.fcopjf),
                              onCtaClick: () =>
                                  (0, iD.P)({
                                      partnerIds: [iy.NC],
                                      analyticsLocations: i,
                                      title: ey.intl.string(iw.default.TDZUui),
                                      subtitle: ey.intl.format(iw.default.dueYf1, {
                                          helpCenterUrl: el.A.getArticleURL(eN.MVz.YOUTUBE_PROMOTION),
                                      }),
                                      onClose: () => {
                                          iI.Ay.fireSurveyAction(iC.w.YOUTUBE_3PP_MODAL_DISMISSED);
                                      },
                                  }),
                              analyticsOptions: { thirdPartyPartner: iy.NC },
                              ctaDisabled: u,
                              ctaLoading: u,
                          }
                        : null,
                    voicemodCard:
                        r && c
                            ? {
                                  id: ic.VOICEMOD_3PP_CARD_ID,
                                  title: ey.intl.string(ik.default.pkGxhZ),
                                  description: ey.intl.string(ik.default.Gspm9q),
                                  pillText: ey.intl.string(ey.t.y2b7CA),
                                  subscriptionRequired: !0,
                                  isThirdPartyPerk: !0,
                                  caption: (0, o.jsx)("img", { src: iG.A, alt: "Voicemod" }),
                                  backgroundAssetUrl:
                                      "https://cdn.discordapp.com/assets/content/23ff9f25ac6efd389d67344c19a24180cdaee8313c2ac6a04c308333fb5a280c.png",
                                  blurTint: "#1C163A",
                                  progress: m.getDate() / x,
                                  ctaText: ey.intl.string(iL.default.vlafDc),
                                  onCtaClick: () =>
                                      (0, iD.P)({
                                          partnerIds: [iy.uV],
                                          title: ey.intl.string(ik.default.AX5oOl),
                                          subtitle: ey.intl.format(iL.default.fqtaGq, {
                                              termsUrl: el.A.getArticleURL(eN.MVz.VOICEMOD_PROMOTION),
                                          }),
                                          analyticsLocations: i,
                                      }),
                                  analyticsOptions: { thirdPartyPartner: iy.uV },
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
        ? (E = (0, o.jsx)(iF, {
              card: p.card,
              backgroundAssetUrl: p.backgroundAssetUrl,
              blurTint: p.blurTint,
              glowing: t === iH || i === p.card.id,
              autoClickCta: i === p.card.id,
          }))
        : N && (E = (0, o.jsx)("div", { className: tV.JE, children: (0, o.jsx)(ip, { glowing: t === iH }) })),
    null != E || b)
        ? (0, o.jsx)(tW, {
              id: iH,
              sectionClassName: m()(t1.uW, t1.Uv, t1.qr),
              heading: (0, o.jsx)(eY.D, {
                  variant: "nitro-sm",
                  className: m()(tH.R_, tV.U6),
                  children: ey.intl.string(ey.t.NG1e6l),
              }),
              beforeGrid: E,
              grid: b
                  ? (0, o.jsxs)(o.Fragment, {
                        children: [
                            a.map((e) => (0, o.jsx)(tF, { component: e }, e.id)),
                            null != x && (0, o.jsx)(tw.S, { ...x, containerClassName: tH.Nr, glowing: i === x.id }),
                            null != h && (0, o.jsx)(tw.S, { ...h, containerClassName: tH.Nr, glowing: i === h.id }),
                            null != u &&
                                u.id !== f &&
                                (0, o.jsx)(tw.S, {
                                    ...u,
                                    containerClassName: tH.Nr,
                                    glowing: i === u.id,
                                    autoClickCta: i === u.id,
                                }),
                            l &&
                                (0, o.jsx)(iE, {
                                    containerClassName: tH.Nr,
                                    glowing: i === ic.XBOX_PREMIUM_PERK_CARD_ID,
                                }),
                            null != r && (0, o.jsx)(tw.S, { ...r, containerClassName: tH.Nr, glowing: i === r.id }),
                            null != c && (0, o.jsx)(tw.S, { ...c, containerClassName: tH.Nr, glowing: i === c.id }),
                        ],
                    })
                  : null,
          })
        : null;
}
var iW = i(313133),
    iz = i(67423);
let iK = function (e) {
    let { isVisible: t, premiumSubscription: s, churnDiscountOffer: n, discountedPrice: a } = e,
        { analyticsLocations: l } = (0, j.Ay)(A.A.CHURN_DISCOUNT_PERSISTENT_CTA),
        r = (0, tn.z)({
            transform: t ? "translateY(-100%)" : "translateY(0%)",
            opacity: +!!t,
            config: { tension: 120, friction: 12 },
        });
    return (0, o.jsx)(ts.animated.div, {
        className: m()(iW.iE, { [iW.q4]: !t }),
        style: r,
        children: (0, o.jsxs)("div", {
            className: iW.iJ,
            children: [
                (0, o.jsx)("img", { alt: "", src: iz, className: iW.oU }),
                (0, o.jsxs)("div", {
                    className: iW.iQ,
                    children: [
                        (0, o.jsx)(eY.D, {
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
var iY = i(761508),
    iX = i(151869),
    iZ = i(62617),
    iq = i(387103);
function iJ(e) {
    let { alt: t, ariaLabel: i, ariaHidden: s, role: n, width: a, height: l, className: r, style: c } = e,
        u = d.useMemo(
            () => (0, iZ.H)({ width: a, height: l, intrinsicWidth: 288, intrinsicHeight: 192, style: c }),
            [a, l, c],
        );
    return (0, o.jsx)("img", {
        style: u,
        src: iq.A,
        className: (0, iZ.Z)(r),
        alt: t,
        "aria-label": i,
        "aria-hidden": s,
        role: n ?? "img",
    });
}
let iQ =
    "https://cdn.discordapp.com/assets/content/a89ff8a07704142beff857453a6c8aa15400cf711f8fe3cbbfa7ff4f0b2a334f.svg";
function i$(e) {
    let { alt: t, ariaLabel: i, ariaHidden: s, role: n, width: a, height: l, className: r, style: c } = e,
        u = d.useMemo(
            () => (0, iZ.H)({ width: a, height: l, intrinsicWidth: 288, intrinsicHeight: 162, style: c }),
            [a, l, c],
        );
    return (0, o.jsx)("img", {
        style: u,
        src: iQ,
        className: (0, iZ.Z)(r),
        alt: t,
        "aria-label": i,
        "aria-hidden": s,
        role: n ?? "img",
    });
}
var i0 = i(93712);
function i1(e) {
    let { alt: t, ariaLabel: i, ariaHidden: s, role: n, width: a, height: l, className: r, style: c } = e,
        u = d.useMemo(
            () => (0, iZ.H)({ width: a, height: l, intrinsicWidth: 288, intrinsicHeight: 192, style: c }),
            [a, l, c],
        );
    return (0, o.jsx)("img", {
        style: u,
        src: i0.A,
        className: (0, iZ.Z)(r),
        alt: t,
        "aria-label": i,
        "aria-hidden": s,
        role: n ?? "img",
    });
}
var i2 = i(345394);
function i3(e) {
    let { alt: t, ariaLabel: i, ariaHidden: s, role: n, width: a, height: l, className: r, style: c } = e,
        u = d.useMemo(
            () => (0, iZ.H)({ width: a, height: l, intrinsicWidth: 288, intrinsicHeight: 192, style: c }),
            [a, l, c],
        );
    return (0, o.jsx)("img", {
        style: u,
        src: i2.A,
        className: (0, iZ.Z)(r),
        alt: t,
        "aria-label": i,
        "aria-hidden": s,
        role: n ?? "img",
    });
}
var i6 = i(78211);
function i8(e) {
    let { alt: t, ariaLabel: i, ariaHidden: s, role: n, width: a, height: l, className: r, style: c } = e,
        u = d.useMemo(
            () => (0, iZ.H)({ width: a, height: l, intrinsicWidth: 288, intrinsicHeight: 162, style: c }),
            [a, l, c],
        );
    return (0, o.jsx)("img", {
        style: u,
        src: "https://cdn.discordapp.com/assets/content/2d617cf5c40353ca4ec6ac76e1a48f6781439c18db06b8cfab0f194358abe555.svg",
        className: (0, iZ.Z)(r),
        alt: t,
        "aria-label": i,
        "aria-hidden": s,
        role: n ?? "img",
    });
}
var i5 = i(95278);
function i7(e) {
    let { alt: t, ariaLabel: i, ariaHidden: s, role: n, width: a, height: l, className: r, style: c } = e,
        u = d.useMemo(
            () => (0, iZ.H)({ width: a, height: l, intrinsicWidth: 288, intrinsicHeight: 162, style: c }),
            [a, l, c],
        );
    return (0, o.jsx)("img", {
        style: u,
        src: "https://cdn.discordapp.com/assets/content/8a9a80f2b924da025612a160c7dc74c5e0fe675a90e3424737e6c5927739a6d0.svg",
        className: (0, iZ.Z)(r),
        alt: t,
        "aria-label": i,
        "aria-hidden": s,
        role: n ?? "img",
    });
}
function i9(e) {
    let { alt: t, ariaLabel: i, ariaHidden: s, role: n, width: a, height: l, className: r, style: c } = e,
        u = d.useMemo(
            () => (0, iZ.H)({ width: a, height: l, intrinsicWidth: 288, intrinsicHeight: 162, style: c }),
            [a, l, c],
        );
    return (0, o.jsx)("img", {
        style: u,
        src: "https://cdn.discordapp.com/assets/content/3ba8fce33a4733cdbadc10ac378d1b5523b0c0961e7edc74372c159e3009727f.svg",
        className: (0, iZ.Z)(r),
        alt: t,
        "aria-label": i,
        "aria-hidden": s,
        role: n ?? "img",
    });
}
var i4 = i(996682);
function se(e) {
    let { color: t = e0.A.colors.ICON_STRONG, "aria-label": i, "aria-hidden": s, role: n, width: a, height: l } = e,
        r = d.useMemo(() => (0, iZ.H)({ width: a, height: l, intrinsicWidth: 100, intrinsicHeight: 80 }), [a, l]);
    return (0, o.jsxs)("svg", {
        ...(0, i4.A)({ "aria-label": i, "aria-hidden": s, role: n }),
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
function st(e) {
    let { alt: t, ariaLabel: i, ariaHidden: s, role: n, width: a, height: l, className: r, style: c } = e,
        u = d.useMemo(
            () => (0, iZ.H)({ width: a, height: l, intrinsicWidth: 288, intrinsicHeight: 162, style: c }),
            [a, l, c],
        );
    return (0, o.jsx)("img", {
        style: u,
        src: "https://cdn.discordapp.com/assets/content/1314d17fb23c01337cac4bfdaaff48c5e6ac1f515b0647f0964922b988f095c1.svg",
        className: (0, iZ.Z)(r),
        alt: t,
        "aria-label": i,
        "aria-hidden": s,
        role: n ?? "img",
    });
}
var si = i(78701);
function ss(e) {
    let { alt: t, ariaLabel: i, ariaHidden: s, role: n, width: a, height: l, className: r, style: c } = e,
        u = d.useMemo(
            () => (0, iZ.H)({ width: a, height: l, intrinsicWidth: 288, intrinsicHeight: 192, style: c }),
            [a, l, c],
        );
    return (0, o.jsx)("img", {
        style: u,
        src: si.A,
        className: (0, iZ.Z)(r),
        alt: t,
        "aria-label": i,
        "aria-hidden": s,
        role: n ?? "img",
    });
}
var sn = i(462887),
    sa = i(736653),
    sl = i(462463),
    sr = i(219882),
    sc = i(105909),
    so = i(208223),
    sd = i(731738),
    su = i(913379),
    sm = i(403362),
    sx = i(286348),
    sg = i(923079),
    sh = i(735980),
    sp = (((l = {}).WHATS_NEW = "whats_new"), (l.FAVORITES = "favorites"), l),
    sf = i(696292),
    sN = i(914313),
    sA = i(321538),
    sj = i(892227),
    sb = i(81466),
    sE = i(777462),
    sT = i(749012);
let sC = function () {
    let { passesGeneralUIInvariant: e, programReward: t } = (0, H.F)();
    if (!e || null == t) return null;
    let i =
        null != t.next_reward_date && "" !== t.next_reward_date
            ? Math.max(1, (0, sj.default)(new Date(t.next_reward_date), new Date()))
            : null;
    return (0, o.jsxs)("div", {
        className: sT.kL,
        children: [
            null != i &&
                (0, o.jsxs)("div", {
                    className: sT.nM,
                    children: [
                        (0, o.jsxs)("div", {
                            className: sT.Pf,
                            children: [
                                (0, o.jsx)(sb.CalendarIcon, { size: "sm", color: e0.A.colors.TEXT_DEFAULT }),
                                (0, o.jsx)(q.E, {
                                    variant: "body-sm/medium",
                                    color: "text-default",
                                    children: ey.intl.string(sE.default.H2M13c),
                                }),
                            ],
                        }),
                        (0, o.jsx)(q.E, {
                            variant: "body-sm/medium",
                            color: "text-default",
                            children: ey.intl.format(sE.default.xedPIb, { days: i }),
                        }),
                    ],
                }),
            null != i && t.total_rewarded_from_program > 0 && (0, o.jsx)("div", { className: sT.yF }),
            t.total_rewarded_from_program > 0 &&
                (0, o.jsxs)("div", {
                    className: sT.nM,
                    children: [
                        (0, o.jsxs)("div", {
                            className: sT.Pf,
                            children: [
                                (0, o.jsx)(e$.OrbsIcon, { size: "sm", color: e0.A.colors.TEXT_DEFAULT }),
                                (0, o.jsx)(q.E, {
                                    variant: "body-sm/medium",
                                    color: "text-default",
                                    children: ey.intl.string(sE.default.F7Bhsg),
                                }),
                            ],
                        }),
                        (0, o.jsx)(q.E, {
                            variant: "body-sm/medium",
                            color: "text-default",
                            children: ey.intl.format(sE.default.UDwsvL, { orbsCount: t.total_rewarded_from_program }),
                        }),
                    ],
                }),
        ],
    });
};
var sI = i(577090),
    sv = i(799544);
function sR(e) {
    var t;
    let i,
        s,
        n,
        a,
        l,
        r,
        { shouldShowBonusOrbsUX: c, multiplier: u } = (0, sN.lk)(sI.rE.NITRO_HOME_MARKETING),
        { isEligible: x, programReward: h } = (0, H.F)();
    return {
        nitroOrbsRewardsCard:
            ((t = (0, d.useMemo)(
                () =>
                    !x || null == h || null == h.reward_amount || h.reward_amount <= 0
                        ? null
                        : {
                              id: ic.NITRO_ORBS_REWARDS_CARD_ID,
                              title: ey.intl.string(sE.default.hx5AFp),
                              description: ey.intl.format(sE.default.wq3CF2, { orbsCount: h.reward_amount }),
                              primaryAsset: "/assets/8f530451dce1ccc0.svg",
                              primaryAssetClassName: m()(sv.lH, sv.yK),
                              footerContent: (0, o.jsx)(sC, {}),
                              ctaText: ey.intl.string(sE.default.BxjHiu),
                              onCtaClick: () => (0, P.pX)(eN.BVt.COLLECTIBLES_SHOP_WITH_TAB(e9.G2.ORBS)),
                          },
                [x, h],
            )),
            (i = (0, sg.A)({ location: "useNorbsNitroOrbsRewardsCard" })),
            (s = (0, g.bG)([D.default], () => D.default.getCurrentUser())),
            (n = s?.perks != null),
            (l = null != (a = s?.premiumType) ? String(a) : "none"),
            (r = null != t),
            (0, d.useEffect)(() => {
                r &&
                    null != e &&
                    su.A.increment({
                        name: sd.K.NORBS_NITRO_ORBS_CARD_STATE,
                        tags: [`experience:${i}`, `surface:${e}`, `perks_loaded:${n}`, `premium_tier:${l}`],
                    });
            }, [r, e, i, n, l]),
            (0, d.useMemo)(() => {
                if (null == t) return null;
                switch (i) {
                    case sg.m.DEFAULT:
                        return t;
                    case sg.m.DEPRECATED_XBOX:
                    case sg.m.REMOVED:
                    case sg.m.REMOVED_XBOX:
                        return null;
                    case sg.m.DEPRECATED:
                        return {
                            ...t,
                            title: ey.intl.string(sh.default.LG4Fft),
                            description: ey.intl.format(sh.default["69NJ0X"], { date: sx.Ds }),
                            pillText: ey.intl.formatToPlainString(ey.t["7D8r4F"], {
                                expiryDate: sx.Ds.toLocaleDateString(ey.intl.currentLocale, {
                                    month: "short",
                                    day: "numeric",
                                }),
                            }),
                            footerContent: void 0,
                        };
                    default:
                        return (0, sm.xb)(i);
                }
            }, [t, i])),
        questOrbMultiplierCard: (0, d.useMemo)(
            () =>
                c
                    ? {
                          id: ic.QUEST_ORB_MULTIPLIER_CARD_ID,
                          title: ey.intl.string(ey.t.Csf5Ol),
                          description: ey.intl.format(ey.t.NpUfej, { bonusOrbMultiplier: u }),
                          primaryAsset:
                              "https://cdn.discordapp.com/assets/content/6a45cf480a4894d29a155fbc23df4dca701a69e7f09227ef964a61bdb6e5833a.png",
                          ctaText: ey.intl.string(ey.t.jVcuVY),
                          onCtaClick: () => (0, sA.mA)({ fromContent: sf.u.NITRO_HOME_PERK_CARD }),
                          primaryAssetClassName: sv.Nf,
                      }
                    : null,
            [c, u],
        ),
    };
}
var s_ = i(793943),
    sy = i(169099),
    sP = i(506988),
    sS = i(590202),
    sD = i(332560),
    sM = i(62234),
    sO = i(324061),
    sU = i(464066),
    sL = i(804564),
    sk = i(818349),
    sw = i(419490),
    sG = i(424739),
    sB = i(572164),
    sH = i(271597),
    sF = i(815460),
    sV = i(464132),
    sW = i(636107);
function sz() {
    "auto" === (0, sk.r)((0, sB.T)(), sw.Ay.getEnableAutoclipping())
        ? (0, sH.p)()
        : (0, sF.C)({ variant: "mode_picker", source: "nitro_home_perk_card" });
}
var sK = i(757036),
    sY = i(76378),
    sX = i(70283),
    sZ = i(861304),
    sq = i(470739),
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
let s8 =
        "https://cdn.discordapp.com/assets/content/cd580e29aa6ad4aa731dba64c23331d6bc556ad2e236ec1b5781206f6e71cb50.svg",
    s5 =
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
        { shouldCountOrbsCardState: C = !0 } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
        { analyticsLocations: I } = (0, j.Ay)(A.A.PREMIUM_MARKETING_PERK_CARD),
        v = (0, sl.A)({ analyticsLocations: I }),
        R = (0, sl.A)({ analyticsLocations: I, shouldOpenDisplayNameStyles: !0 }),
        _ = (0, d.useCallback)(() => {
            (0, en.openUserSettings)(es.X.APPEARANCE_IN_APP_ICON_CATEGORY);
        }, []),
        y =
            ((e = (0, g.bG)([D.default], () => D.default.getCurrentUser())),
            (t = e?.isFractionalPremiumWithNoStandardSub() ?? !1),
            (i = (function (e) {
                let { location: t } = e;
                return sQ.useConfig({ location: t }).enabled;
            })({ location: "useTenureBadgePerkCard" })),
            (s = (0, sc.$F)()),
            (n = (0, sc.Xb)()),
            (a = s?.status === sc.Wo.UPCOMING || t),
            (l = s?.status === sc.Wo.WITHHELD),
            (r = a || l),
            (c = (0, so.N)(s?.id)),
            (u = (function () {
                let e = (0, sc.$F)(),
                    t = (0, s$.P)(),
                    i = (0, sc.Xb)();
                if (null == e || null == t || null == i || e.status === sc.Wo.WITHHELD) return null;
                let s = eR()(),
                    n = eR()(i),
                    a = t.tenureReqNumMonths,
                    l = n.clone(),
                    r = n.clone().add(a, "months").diff(l);
                return Math.max(0, Math.min(1, (s.diff(l) - 864e5) / r));
            })()),
            (x = (0, g.bG)([ee.Ay], () => ee.Ay.useReducedMotion) && !r),
            (h = (0, s1.t)()),
            (p = (0, s$.P)()),
            (0, d.useMemo)(() => {
                let e,
                    a = null != p ? ey.intl.string(p.nameUnformattedNitro) : void 0;
                null == s
                    ? t && (e = (0, s0.T)(tI.Ac.PREMIUM_TENURE_1_MONTH, 1) ?? void 0)
                    : (e =
                          s.status === sc.Wo.UPCOMING
                              ? ey.intl.formatToPlainString(ey.t.a1eKDi, { days: h?.days ?? 0 })
                              : s.status === sc.Wo.WITHHELD
                                ? ((0, s0.T)(s.id, s.tenureReqNumMonths) ?? void 0)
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
                                  (0, s0.T)(s.id, s.tenureReqNumMonths) ??
                                  void 0));
                let l = null;
                return (
                    null != c ? (l = r || x ? c.standard : c.ambientLarge) : t && (l = s6),
                    {
                        id: ic.TENURE_BADGE_CARD_ID,
                        title:
                            null != s ? ey.intl.string(s.nameUnformattedNitro) : t ? ey.intl.string(ey.t.tx9Fvw) : "",
                        pillText: ey.intl.string(ey.t["jyYgZ+"]),
                        primaryAsset: l,
                        primaryAssetClassName: m()(s3.pq, { [s3.rX]: r, [s3.kE]: x }),
                        caption: null != n ? ey.intl.formatToPlainString(ey.t.Hu4jfi, { date: new Date(n) }) : void 0,
                        description: e,
                        subscriptionRequired: !0,
                        progress: u ?? void 0,
                        ctaText: ey.intl.string(ey.t.jVcuVY),
                        onCtaClick: () => {
                            i
                                ? ((0, sZ.default)({
                                      actionName: "badge_directory_opened",
                                      displayedUserId: D.default.getCurrentUser()?.id,
                                      isSociallyNavigated: !1,
                                      hasUnreadIndicator: !1,
                                      source: "nitro_home",
                                  }),
                                  (0, sq.openBadgeDirectoryModal)({ initialBadgeId: sX.$.PREMIUM_TENURE }))
                                : (0, s2.D)({ analyticsLocations: I });
                        },
                    }
                );
            }, [s, c, r, x, n, u, t, h, p, I, i])),
        { nitroOrbsRewardsCard: P, questOrbMultiplierCard: S } = sR(C ? sp.WHATS_NEW : null),
        M =
            ((f = (0, sK.L)(tI.PremiumTypes.TIER_2)),
            (N = (0, sr.rX)()),
            (0, d.useMemo)(
                () =>
                    f && N
                        ? {
                              id: ic.NITRO_FILE_UPLOAD_WHATS_NEW_CARD_ID,
                              title: ey.intl.string(sY.default["/cV3ka"]),
                              description: ey.intl.string(sY.default.H523FI),
                              primaryAsset: (0, o.jsx)(i6.I, { alt: "", ariaHidden: !0 }),
                          }
                        : null,
                [f, N],
            )),
        O =
            ((b = (0, sG.H)("autoclips_ea:nitro_home_tile")),
            (E = "auto" === (0, sV.U)().value),
            (0, d.useMemo)(
                () =>
                    b
                        ? {
                              id: ic.AUTOCLIPS_CARD_ID,
                              title: ey.intl.string(sW.default["5VA1HL"]),
                              description: ey.intl.string(sW.default.TvE3md),
                              primaryAsset: (0, o.jsx)(sL.f, { alt: "", ariaHidden: !0 }),
                              ctaText: ey.intl.string(E ? ey.t.RzWDqY : ey.t.uw9zI7),
                              ctaVariant: E ? "secondary" : void 0,
                              onCtaClick: sz,
                          }
                        : null,
                [b, E],
            )),
        U =
            ((T = (0, sO.A)("useHexagonCampaignWhatsNewPerkCard")),
            d.useMemo(
                () =>
                    T
                        ? {
                              id: ic.HEXAGON_CAMPAIGN_CARD_ID,
                              pillText: ey.intl.string(ey.t.y2b7CA),
                              title: ey.intl.string(sU.default["fShp/D"]),
                              description: ey.intl.string(sU.default.MDycja),
                              primaryAsset: (0, o.jsx)(sy.r, { alt: "", ariaHidden: !0, width: 256 }),
                              ctaText: ey.intl.string(ey.t.uw9zI7),
                              onCtaClick: () => {
                                  ((0, sD.iM)({
                                      content: sP.uF.NITRO_HOME_PERK_CARD,
                                      questContentCTA: sS.Cy.OPEN_AD_PERK_MODAL,
                                  }),
                                      (0, sM.v6)());
                              },
                          }
                        : null,
                [T],
            ));
    return (0, d.useMemo)(() => {
        let e = [
                P,
                S,
                {
                    id: ic.DISPLAY_NAME_STYLES_CARD_ID,
                    title: ey.intl.string(ey.t.OLtTrt),
                    description: ey.intl.string(ey.t["di/pXR"]),
                    onCtaClick: R,
                    ctaText: ey.intl.string(ey.t.jVcuVY),
                    primaryAsset: s8,
                },
                {
                    id: ic.CLIENT_THEMES_CARD_ID,
                    title: ey.intl.string(ey.t.acc6h6),
                    description: ey.intl.formatToPlainString(ey.t.WQazjs, { themeCount: 20 }),
                    primaryAsset: s7,
                    ctaText: ey.intl.string(ey.t.jVcuVY),
                    onCtaClick: () => {
                        (0, s_.nf)(s_.HP.CUSTOM_THEME);
                    },
                },
                {
                    id: ic.PERMADECOS_CARD_ID,
                    title: ey.intl.string(ey.t.L14NZN),
                    description: ey.intl.string(ey.t.eCZkAI),
                    primaryAsset: (0, o.jsx)(ss, { alt: "", ariaHidden: !0 }),
                    ctaText: ey.intl.string(ey.t.jVcuVY),
                    onCtaClick: v,
                },
                {
                    id: ic.CUSTOM_APP_ICONS_CARD_ID,
                    title: ey.intl.string(ey.t["GU+wqh"]),
                    description: ey.intl.string(ey.t["1uPk1Z"]),
                    primaryAsset: s5,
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
    }, [y, P, S, M, O, U, _, v, R]);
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
    { id: "bestof", label: () => ey.intl.string(ey.t.q1u7nQ) },
    { id: "appearance", label: () => ey.intl.string(ey.t.CUnZkZ) },
    { id: "upgrades", label: () => ey.intl.string(ey.t.KC5q8v) },
    { id: "vip", label: () => ey.intl.string(ey.t.DjEAcv) },
];
var ns = i(18290);
function nn(e) {
    return e.id;
}
function na(e) {
    let { glowingPerkId: t = null } = e,
        i = (function () {
            let e = (0, sa.DP)(),
                t = (0, sc.Lh)(),
                i = (0, so.N)(t)?.standard ?? null,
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
                u = (0, sl.A)({ analyticsLocations: s }),
                m = (0, sl.A)({ analyticsLocations: s, shouldOpenDisplayNameStyles: !0 }),
                x = s9({ shouldCountOrbsCardState: !1 }),
                g = (0, d.useMemo)(() => x.map((e) => e?.id), [x]),
                { nitroOrbsRewardsCard: h, questOrbMultiplierCard: p } = sR(sp.FAVORITES),
                f = (0, d.useMemo)(
                    () => [
                        {
                            id: ic.SERVER_BOOSTS_CARD_ID,
                            title: ey.intl.formatToPlainString(ey.t.pWySes, { boostCount: 2, percentageOff: 30 }),
                            description: ey.intl.formatToPlainString(ey.t.cWFUoT, { boostCount: 2, percentageOff: 30 }),
                            subscriptionRequired: !0,
                            ctaText: ey.intl.string(ey.t.jVcuVY),
                            onCtaClick: a,
                            primaryAsset: (0, o.jsx)(iJ, { alt: "", ariaHidden: !0 }),
                            categories: ["bestof", "upgrades"],
                        },
                        {
                            id: ic.PROFILES_CARD_ID,
                            title: ey.intl.string(ey.t.xDRab3),
                            description: ey.intl.string(ey.t.yn6fWA),
                            ctaText: ey.intl.string(ey.t.jVcuVY),
                            onCtaClick: u,
                            primaryAsset: (0, o.jsx)(i$, { alt: "", ariaHidden: !0 }),
                            categories: ["bestof", "appearance"],
                        },
                        {
                            id: ic.HD_VIDEO_CARD_ID,
                            title: ey.intl.string(ey.t["/mQ5gg"]),
                            description: ey.intl.string(ey.t["7WwAXh"]),
                            primaryAsset: (0, o.jsx)(i1, { alt: "", ariaHidden: !0 }),
                            categories: ["bestof", "upgrades"],
                        },
                        {
                            id: ic.CLIENT_THEMES_CARD_ID,
                            title: ey.intl.string(ey.t.acc6h6),
                            description: ey.intl.formatToPlainString(ey.t.WQazjs, { themeCount: 20 }),
                            ctaText: ey.intl.string(ey.t.jVcuVY),
                            onCtaClick: n,
                            primaryAsset: s7,
                            categories: ["bestof", "appearance"],
                        },
                        {
                            id: ic.MORE_EMOJIS_CARD_ID,
                            title: ey.intl.string(ey.t.D8vIDT),
                            description: ey.intl.string(ey.t.DRMecB),
                            primaryAsset: (0, o.jsx)(i3, { alt: "", ariaHidden: !0 }),
                            categories: ["bestof", "upgrades"],
                        },
                        {
                            id: ic.LARGE_UPLOADS_CARD_ID,
                            title: ey.intl.string(ey.t.nL1WZV),
                            description: (0, sr.M6)({
                                legacyCopy: ey.intl.formatToPlainString(ey.t.k8LC1w, { maxSizeMb: 500 }),
                                rolloutCopy: ey.intl.formatToPlainString(ey.t.teOTfv, {
                                    maxFileSize: (0, er.EJ)(tI.PremiumTypes.TIER_2, { useSpace: !1 }),
                                }),
                            }),
                            primaryAsset: (0, o.jsx)(i6.I, { alt: "", ariaHidden: !0 }),
                            categories: ["bestof", "upgrades"],
                        },
                        {
                            id: ic.CUSTOM_APP_ICONS_CARD_ID,
                            title: ey.intl.string(ey.t["GU+wqh"]),
                            description: ey.intl.string(ey.t["1uPk1Z"]),
                            ctaText: ey.intl.string(ey.t.jVcuVY),
                            onCtaClick: l,
                            primaryAsset: s5,
                            categories: ["appearance"],
                        },
                        {
                            id: ic.ENTRANCE_SOUNDS_CARD_ID,
                            title: ey.intl.string(ey.t.WJfCPi),
                            description: ey.intl.string(ey.t.liQKJR),
                            ctaText: ey.intl.string(ey.t.jVcuVY),
                            onCtaClick: c,
                            primaryAsset:
                                "https://cdn.discordapp.com/assets/content/61471321446262d980f72210a31bbce561d7021e51f4ea2988d63e413df9fe04.svg",
                            categories: ["appearance"],
                        },
                        {
                            id: ic.DISPLAY_NAME_STYLES_CARD_ID,
                            title: ey.intl.string(ey.t.OLtTrt),
                            description: ey.intl.string(ey.t["di/pXR"]),
                            onCtaClick: m,
                            ctaText: ey.intl.string(ey.t.jVcuVY),
                            primaryAsset: s8,
                            categories: ["appearance"],
                        },
                        {
                            id: ic.CUSTOM_SOUNDS_CARD_ID,
                            title: ey.intl.string(ey.t["Cu/oFd"]),
                            description: ey.intl.string(ey.t.czj2aa),
                            primaryAsset: (0, o.jsx)(i8, { alt: "", ariaHidden: !0 }),
                            categories: ["upgrades"],
                        },
                        {
                            id: ic.SPECIAL_STICKERS_CARD_ID,
                            title: ey.intl.string(ey.t.MQoVeb),
                            description: ey.intl.string(ey.t.HGCLZX),
                            primaryAsset: (0, o.jsx)("div", {
                                className: sv.Uc,
                                children: (0, o.jsx)(i5.n, { alt: "", ariaHidden: !0 }),
                            }),
                            categories: ["upgrades"],
                        },
                        {
                            id: ic.SUPER_REACTIONS_CARD_ID,
                            title: ey.intl.string(ey.t.qERvAA),
                            description: ey.intl.string(ey.t.WkUWzx),
                            primaryAsset: (0, o.jsx)(i7, { alt: "", ariaHidden: !0 }),
                            categories: ["upgrades"],
                        },
                        {
                            id: ic.VIDEO_BACKGROUNDS_CARD_ID,
                            title: ey.intl.string(ey.t.ssVDYQ),
                            description: ey.intl.string(ey.t.aUSRMa),
                            primaryAsset: (0, sn.M)(e) ? s4 : ne,
                            categories: ["upgrades"],
                        },
                        {
                            id: ic.EARLY_ACCESS_CARD_ID,
                            title: ey.intl.string(ey.t["g/KRY6"]),
                            description: ey.intl.string(ey.t.JzAmJc),
                            primaryAsset: (0, o.jsx)(i9, { alt: "", ariaHidden: !0 }),
                            categories: ["vip"],
                        },
                        {
                            id: ic.BADGE_CARD_ID,
                            title: ey.intl.string(ey.t.Bn3CtB),
                            description: ey.intl.string(ey.t.LmENwu),
                            subscriptionRequired: !0,
                            primaryAsset:
                                null != i
                                    ? (0, o.jsx)("img", { src: i, alt: "", width: 160, draggable: "false" })
                                    : (0, o.jsx)(se, { color: e0.A.colors.ICON_MUTED, "aria-hidden": !0 }),
                            categories: ["vip"],
                        },
                        {
                            id: ic.SPECIAL_MEMBER_PRICING_CARD_ID,
                            title: ey.intl.string(ey.t["MTD+7w"]),
                            description: ey.intl.string(ey.t.Bhs0s6),
                            ctaText: ey.intl.string(ey.t.dBJVnZ),
                            onCtaClick: r,
                            primaryAsset: (0, o.jsx)(st, { alt: "", ariaHidden: !0 }),
                            categories: ["vip"],
                        },
                        null != h ? { ...h, categories: ["vip"] } : null,
                        null != p ? { ...p, categories: ["vip"] } : null,
                        {
                            id: ic.PERMADECOS_CARD_ID,
                            title: ey.intl.string(ey.t.L14NZN),
                            description: ey.intl.string(ey.t.eCZkAI),
                            primaryAsset: (0, o.jsx)(ss, { alt: "", ariaHidden: !0 }),
                            categories: ["vip"],
                        },
                    ],
                    [e, i, h, p, n, a, l, r, c, u, m],
                );
            return (0, d.useMemo)(() => f.filter((e) => null != e && !g.includes(e.id)), [f, g]);
        })(),
        s = null != t ? i.find((e) => e?.id === t) : null,
        [n, a] = (0, d.useState)(s?.categories[0] ?? nt.BEST_OF_NITRO),
        l = ni.find((e) => e.id === n)?.label(),
        r = i.filter((e) => null != e && e.categories.includes(n));
    return (0, o.jsxs)("div", {
        className: ns.uW,
        children: [
            (0, o.jsx)(eY.D, { variant: "nitro-sm", children: ey.intl.string(ey.t["Uh3+CA"]) }),
            (0, o.jsx)(iY.V, {
                type: "top-pill",
                look: "custom",
                selectedItem: n,
                onItemSelect: a,
                className: ns.Lq,
                "aria-label": ey.intl.string(ey.t["Uh3+CA"]),
                children: ni.map((e) =>
                    (0, o.jsx)(iY.V.Item, { id: e.id, className: ns.IC, children: e.label() }, e.id),
                ),
            }),
            (0, o.jsx)(
                iX.A,
                {
                    "aria-label": ey.intl.formatToPlainString(ey.t.akg5nT, { filterName: l }),
                    gap: 20,
                    className: ns.jG,
                    items: r,
                    getItemKey: nn,
                    renderItem: (e, i) =>
                        (0, o.jsx)(tw.S, { ...e, glowing: t === e.id, containerClassName: ns.Ui, listItemProps: i }),
                },
                n,
            ),
        ],
    });
}
var nl = i(72979);
let nr = function (e) {
    let { className: t } = e,
        i = (0, sa.DP)();
    return (0, o.jsx)("img", {
        className: m()(nl.D, t),
        src: (0, sn.M)(i) ? "/assets/3ebfa123a3805f56.svg" : "/assets/2ee0f277372e56e4.svg",
        alt: "",
    });
};
var nc = i(684251);
let no = function (e) {
    let { children: t } = e;
    return (0, o.jsxs)("div", {
        className: m()(nc.kL, nc.Gd, nc.Eg),
        children: [(0, o.jsx)(nr, {}), (0, o.jsx)(ie, {}), t],
    });
};
function nd(e) {
    let { glowingPerkId: t = null } = e,
        i = s9();
    return (0, o.jsx)(tW, {
        sectionClassName: tH.uW,
        heading: (0, o.jsx)(eY.D, { variant: "nitro-sm", className: tH.R_, children: ey.intl.string(ey.t.Aw5DRm) }),
        grid: (0, o.jsx)(o.Fragment, {
            children: i.map((e, i) => {
                if (null == e) return;
                let s = 0 === i && !0 === e.featured,
                    n = t === e.id;
                return (0, o.jsx)(
                    tw.S,
                    {
                        ...e,
                        glowing: n,
                        autoClickCta: n && e.id === ic.YOUTUBE_3PP_CARD_ID,
                        featured: s,
                        containerClassName: m()(tH.Nr, { [tH.Nq]: s }),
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
var nm = i(92737);
let nx = "/assets/cd2be35d285d4675.svg",
    ng = (e) => {
        let { userId: t } = e,
            i = (0, x.zy)();
        (d.useEffect(() => {
            ((0, B.Ay)(), null != t && (0, V.A)(t));
        }, [t]),
            d.useEffect(() => {
                E(!0);
            }, []),
            (0, _.P)(R));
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
                    n = t.get(nm.x),
                    a = null != n && "" !== n ? n : "" !== (e = i.hash.slice(1)) ? e : null;
                return null != s
                    ? { scrollTargetId: s, glowingPerkId: s, scrollBlock: "center", scrollInline: "center" }
                    : null != a
                      ? { scrollTargetId: a, glowingSectionId: a, scrollBlock: "start" }
                      : {};
            }, [i.search, i.hash]);
        nu(c ?? "", null != c, f, N);
        let [b, E] = d.useState(!1),
            T = (0, W.p)(),
            C = d.useRef(null),
            [I, v] = d.useState(!1),
            y = null != T && null != a && a.status === eN.Dmq.CANCELED,
            P = (0, z.iU)(tI.gD.PREMIUM_MONTH_TIER_2, T, a),
            S = !I && y,
            D = (0, g.bG)([F.A], () => (null != t ? F.A.getUserProfile(t) : null)),
            { analyticsLocations: M } = (0, j.Ay)(A.A.PREMIUM_SUBSCRIBER_NITRO_HOME),
            [L, k] = d.useState(!1);
        return null != D && (l || null != r)
            ? (0, o.jsxs)(G.Gt, {
                  className: m()(nc.xW, nc.Gd),
                  ref: s,
                  children: [
                      (0, o.jsx)(no, {
                          children: (0, o.jsxs)(j.f5, {
                              value: M,
                              children: [
                                  (0, o.jsx)(w.L, {
                                      innerRef: C,
                                      onChange: (e) => v(e),
                                      threshold: 0.1,
                                      active: !0,
                                      children: (0, o.jsx)(tS, {
                                          buttonVisibilityRef: C,
                                          className: nc.v1,
                                          userDiscountOffer: T,
                                          discountedPrice: P,
                                      }),
                                  }),
                                  (0, o.jsx)(t3, {}),
                                  (0, o.jsx)(nd, { glowingPerkId: p }),
                                  (0, o.jsx)(iV, { glowingPerkId: p, glowingSectionId: u }),
                                  (0, o.jsx)(na, { glowingPerkId: p }),
                                  (0, o.jsx)(K.A, {
                                      className: nc.Zy,
                                      location: A.A.PREMIUM_MARKETING_GIFT_SECTION,
                                      analyticsLocation: { page: eN.liQ.NITRO_HOME, section: eN.JJy.GIFT_BANNER },
                                  }),
                                  (0, o.jsx)("div", { className: nc.hz }),
                                  (0, o.jsx)(w.L, {
                                      innerRef: n,
                                      onChange: (e) => {
                                          e &&
                                              !L &&
                                              (U.default.track(eN.HAw.PREMIUM_MARKETING_SURFACE_REACHED_BOTTOM, {
                                                  location_stack: M,
                                              }),
                                              k(!0));
                                      },
                                      children: (0, o.jsx)("div", { ref: n, className: nc._Z }),
                                  }),
                                  (0, o.jsx)("img", {
                                      src: nx,
                                      className: nc.Kw,
                                      width: 112,
                                      height: 85,
                                      alt: ey.intl.string(ey.t.X4IxWL),
                                  }),
                              ],
                          }),
                      }),
                      y &&
                          null != P &&
                          (0, o.jsx)(iK, {
                              isVisible: S && b,
                              premiumSubscription: a,
                              churnDiscountOffer: T,
                              discountedPrice: P,
                          }),
                  ],
              })
            : (0, o.jsxs)("div", {
                  className: m()(nc.kL, nc.Lq, nc.TN, nc.Eg),
                  children: [(0, o.jsx)(ie, {}), (0, o.jsx)("div", { className: nc.S, children: (0, o.jsx)(h.y, {}) })],
              });
    };
var nh = i(589152),
    np = i(851746),
    nf = i(727949),
    nN = i(728666),
    nA = i(926239);
let nj =
    "https://cdn.discordapp.com/assets/content/3aa94cb4beecb43100d482e94a5a707f188e2e2315d9b15865689b51409c4d56.png";
var nb = i(185062);
let nE = `${nj} 1x, https://cdn.discordapp.com/assets/content/e33cdb99c455ad732bab8cc40ca15b8bf926a7e9e078cd8834edfd15e4010217.png 2x, ${nb.A} 3x`;
function nT(e) {
    let { alt: t, ariaLabel: i, ariaHidden: s, role: n, width: a, height: l, className: r, style: c } = e,
        u = d.useMemo(
            () => (0, iZ.H)({ width: a, height: l, intrinsicWidth: 288, intrinsicHeight: 192, style: c }),
            [a, l, c],
        );
    return (0, o.jsx)("img", {
        style: u,
        src: nj,
        srcSet: nE,
        className: (0, iZ.Z)(r),
        alt: t,
        "aria-label": i,
        "aria-hidden": s,
        role: n ?? "img",
    });
}
var nC = i(315629),
    nI = i(363075),
    nv = i(957389),
    nR = i(204413),
    n_ = i(572079),
    ny = i(824069),
    nP = i(785007),
    nS = i(947910);
function nD(e) {
    let { value: t, planRadioOptions: i, className: s, ...n } = e,
        a = i.map((e) => {
            let i = e.value === t;
            return {
                name: (0, o.jsxs)("div", {
                    className: nS.VH,
                    children: [
                        i &&
                            null != e.badgeText &&
                            (0, o.jsx)("div", {
                                className: nS.fQ,
                                children: (0, o.jsx)(ef.E, { type: { text: e.badgeText }, variant: "primary" }),
                            }),
                        (0, o.jsxs)(Z.B, {
                            direction: "horizontal",
                            align: "center",
                            gap: 4,
                            className: nS.qU,
                            children: [
                                (0, o.jsxs)(Z.B, {
                                    direction: "vertical",
                                    align: "start",
                                    gap: 4,
                                    fullWidth: !1,
                                    className: nS.NI,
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
                                    className: nS.br,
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
                                                className: nS.yD,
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
                radioBarClassName: m()(nS.tG, { [nS.uA]: i, [nS.hy]: i && e.useGradientSelectedBorder }),
            };
        });
    return (0, o.jsx)(nP.$d, {
        ...n,
        options: a,
        value: t,
        size: nP.r9.NOT_SET,
        className: m()(nS.ul, s),
        withTransparentBackground: !0,
    });
}
var nM = i(118751),
    nO = i(773669),
    nU = i(97352),
    nL = i(526292),
    nk = i(387278),
    nw = i(369827),
    nG = i(803496);
function nB(e) {
    let t = (0, g.bG)([O.A], () => O.A.getPremiumTypeSubscription()),
        i = (0, nw.L)(),
        s = t?.paymentSourceId ?? i,
        { priceOptions: n } = (0, nG.A)({
            activeSubscription: t,
            skuIDs: [(0, er.mH)(e)],
            paymentSourceId: s,
            isGift: !1,
        });
    return n;
}
function nH(e, t, i, s, n) {
    return t && i?.includes(e) === !0 && null != s && null != n && s !== n;
}
function nF(e) {
    let { expectedUsageInterval: t, usageInterval: i, discountDuration: s, regularPrice: n, discountedPrice: a } = e;
    return i !== t || null == n || null == a
        ? null
        : t === tI.Ff.YEAR
          ? ey.intl.format(ey.t.G88D2T, { discountedPrice: a, numYears: s, regularPrice: n })
          : ey.intl.format(ey.t["x+qUAi"], { discountedPrice: a, numMonths: s, regularPrice: n });
}
var nV = i(614488);
function nW(e) {
    let { skuId: t, selectedPlanId: i, subscribeButtonProps: s } = e,
        n = null == (0, nI.T)(),
        a = (n && null == i) || !0 === s.disabled,
        l = n && null == i ? "secondary" : s.variant;
    return (0, o.jsx)(nv.A, {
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
function nz(e) {
    let { skuId: t, className: i, variant: s = "default" } = e,
        n = t === tI.pe.TIER_2,
        a = "settings" === s,
        l = (0, sn.q)((0, sa.Ay)()),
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
                n = tI.En[t],
                a = tI.zE[t],
                l = t === tI.pe.TIER_2,
                r = nB(t),
                c = (0, em.V)(),
                o = c?.subscriptionTrial?.skuId === t,
                { subscribedSkuId: u, isMonthlyPlanDisabled: m } = (0, g.cf)(
                    [O.A],
                    () => {
                        let e = O.A.getPremiumTypeSubscription();
                        return {
                            subscribedSkuId: (0, er.aZ)(e),
                            isMonthlyPlanDisabled:
                                n === tI.gD.PREMIUM_MONTH_TIER_2 &&
                                null != e &&
                                [tI.gD.PREMIUM_YEAR_TIER_0, tI.gD.PREMIUM_YEAR_TIER_1].includes(e.planId),
                        };
                    },
                    [n],
                ),
                x = u === t,
                h = (0, eu.O)(),
                p = (0, nL.k5)(),
                f = (0, g.bG)([nO.default], () => nO.default.locale),
                N = (0, z.U9)(h, t),
                A = (0, z.N1)(n),
                j = (0, z.N1)(a),
                [b, E] = (0, g.yK)([nU.A], () => [nU.A.get(n), nU.A.get(a)], [n, a]),
                T = null != b ? (0, er.sS)(b, r) : null,
                C = null != E ? (0, er.sS)(E, r) : null,
                I =
                    N && h?.discount.amount != null && !p
                        ? ey.intl.formatToPlainString(ey.t.IAybsG, {
                              discount: (0, nM.l9)(f, Number(h.discount.amount) / 100),
                          })
                        : null,
                v = h?.discount?.planIds,
                R = nH(a, N, v, j, C),
                _ = nH(n, N, v, A, T),
                y = h?.discount.userUsageLimitInterval,
                P = h?.discount.userUsageLimit ?? 1,
                S = !l || R || _ || null == E ? null : (0, nk.Cj)(E, !1, r),
                D = !_ || m,
                M = (function (e) {
                    let { skuId: t, monthlyHasDiscount: i, isMonthlyPlanDisabled: s } = e;
                    return t !== tI.pe.TIER_2 ? null : i && !s ? tI.En[t] : tI.zE[t];
                })({ skuId: t, monthlyHasDiscount: _, isMonthlyPlanDisabled: m }),
                U = null == i || (i === n && m) ? M : i,
                L = [
                    {
                        value: a,
                        primaryText: ey.intl.string(ey.t["/Q4HRN"]),
                        primarySubText:
                            (R
                                ? nF({
                                      expectedUsageInterval: tI.Ff.YEAR,
                                      usageInterval: y,
                                      discountDuration: P,
                                      regularPrice: C,
                                      discountedPrice: j,
                                  })
                                : null) ?? S,
                        secondaryText: R ? j : C,
                        secondarySubText: R ? C : null,
                        badgeText: R ? I : null,
                        useGradientSelectedBorder: l && (o || R || D),
                        isDisabled: x,
                    },
                    {
                        value: n,
                        primaryText: ey.intl.string(ey.t.DKzs96),
                        primarySubText: _
                            ? nF({
                                  expectedUsageInterval: tI.Ff.MONTH,
                                  usageInterval: y,
                                  discountDuration: P,
                                  regularPrice: T,
                                  discountedPrice: A,
                              })
                            : null,
                        secondaryText: _ ? A : T,
                        secondarySubText: _ ? T : null,
                        badgeText: _ ? I : null,
                        useGradientSelectedBorder: l && (o || _),
                        isDisabled: x || m,
                    },
                ],
                k = U === a ? R : U === n && _;
            return { planRadioOptions: L, selectedPlanId: U, setSelectedPlanId: s, shouldSuppressDiscountCta: N && !k };
        })({ skuId: t }),
        A = n ? "expressive" : "secondary",
        { buttonText: j } = (0, n_.A)({ subscriptionTier: t }),
        { subscribeButtonProps: b } = (0, nR.$)({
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
                    className: nV.MY,
                    children: (0, o.jsx)(eY.D, {
                        variant: "nitro-md",
                        color: l ? "text-strong" : "text-overlay-light",
                        className: nV.ck,
                        children: n ? ey.intl.string(ey.t.lG6a5x) : ey.intl.string(ey.t["t9uG/o"]),
                    }),
                }),
                (0, o.jsx)(Z.B, {
                    direction: "vertical",
                    gap: 0,
                    fullWidth: !0,
                    className: nV.qT,
                    children: n
                        ? (0, o.jsx)(nA.ZP, {
                              featureSet: nA.Nz.DEFAULT,
                              isApplicationHome: !0,
                              enablePremiumBrandRefresh: !0,
                              textVariant: a ? "body-sm/medium" : "body-md/medium",
                          })
                        : (0, o.jsx)(nA.nH, {
                              enablePremiumBrandRefresh: !0,
                              isApplicationHome: !0,
                              showEclairUploadLimit: !0,
                              textVariant: a ? "body-sm/medium" : "body-md/medium",
                          }),
                }),
                n && (0, o.jsx)(ny.K, {}),
            ],
        }),
        T = (0, o.jsxs)(Z.B, {
            direction: "vertical",
            gap: 0,
            fullWidth: !0,
            className: nV.Ux,
            children: [
                a ? (0, o.jsx)("div", { className: nV.zI, children: E }) : E,
                x
                    ? (0, o.jsx)("div", {
                          className: nV.qS,
                          role: "separator",
                          children: (0, o.jsx)(q.E, {
                              variant: "body-md/semibold",
                              color: "text-strong",
                              className: nV.ZV,
                              children: (function (e, t) {
                                  if (null == e || null == t) return null;
                                  switch (e) {
                                      case tI.WT.DAY:
                                          if (t % 7 == 0) return ey.intl.format(ey.t["1MYPH0"], { weeks: t / 7 });
                                          return ey.intl.format(ey.t.pYfIoO, { days: t });
                                      case tI.WT.MONTH:
                                          return ey.intl.format(ey.t["96hTLe"], { months: t });
                                      case tI.WT.YEAR:
                                          return ey.intl.format(ey.t.B0ZmdG, { years: t });
                                      default:
                                          return null;
                                  }
                              })(c.interval, c.intervalCount),
                          }),
                      })
                    : (0, o.jsx)("hr", { className: nV.yF }),
                (0, o.jsxs)("div", {
                    className: nV.qr,
                    children: [
                        (0, o.jsx)(nD, {
                            className: a ? nV.US : void 0,
                            planRadioOptions: h,
                            value: p ?? "",
                            onChange: (e) => f(e.value),
                        }),
                        (0, o.jsx)(nW, { skuId: t, selectedPlanId: p, subscribeButtonProps: b }),
                    ],
                }),
            ],
        }),
        C = m()(nV.Nr, i, { [nV.Fw]: n });
    return n
        ? (0, o.jsxs)(nC.h, {
              color: "nitro-pink",
              className: C,
              children: [
                  !a &&
                      (0, o.jsx)("div", {
                          className: nV.kX,
                          "aria-hidden": !0,
                          children: (0, o.jsx)(nT, { alt: "", ariaHidden: !0, width: "100%", height: "auto" }),
                      }),
                  T,
              ],
          })
        : (0, o.jsx)("div", { className: C, children: T });
}
i(88001);
var nK = i(707328);
function nY(e) {
    let { className: t } = e,
        i = (0, sn.q)((0, sa.Ay)()),
        s = nB(tI.pe.TIER_2),
        n = (0, g.bG)([D.default], () => D.default.getCurrentUser()),
        { avatarSrc: a, eventHandlers: l } = (0, eG.A)({ userId: n?.id, size: eM._3.SIZE_32, animateOnHover: !0 }),
        r = (0, g.bG)([nU.A], () => nU.A.get(tI.gD.PREMIUM_GROUP_MONTH)),
        c = ey.intl.string(ey.t["2pG5Ga"]),
        d = (0, o.jsx)(nv.A, {
            subscriptionTier: tI.pe.TIER_2,
            initialPlanId: tI.gD.PREMIUM_GROUP_MONTH,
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
        className: m()(nV.Nr, t),
        children: (0, o.jsxs)(Z.B, {
            direction: "vertical",
            gap: 0,
            fullWidth: !0,
            className: nV.Ux,
            children: [
                (0, o.jsxs)(Z.B, {
                    direction: "horizontal",
                    align: "center",
                    justify: "space-between",
                    gap: 8,
                    fullWidth: !0,
                    className: nV.MY,
                    children: [
                        (0, o.jsx)(eY.D, {
                            variant: "nitro-md",
                            color: i ? "text-strong" : "text-overlay-light",
                            className: nV.ck,
                            children: ey.intl.string(nK.default.eSKiXk),
                        }),
                        null != n &&
                            (0, o.jsxs)(Z.B, {
                                direction: "horizontal",
                                align: "center",
                                gap: 0,
                                fullWidth: !1,
                                className: nV.DD,
                                "aria-hidden": !0,
                                children: [
                                    (0, o.jsx)("div", {
                                        className: nV.uA,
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
                                        className: nV.VL,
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
                    className: nV.qT,
                    children: (0, o.jsx)(nA.Lg, { isApplicationHome: !0, textVariant: "body-md/medium" }),
                }),
                (0, o.jsx)("hr", { className: nV.yF }),
                (0, o.jsxs)("div", {
                    className: nV.qr,
                    children: [
                        (0, o.jsxs)("div", {
                            className: nV.ec,
                            children: [
                                (0, o.jsx)(q.E, {
                                    variant: "body-md/semibold",
                                    color: "text-strong",
                                    children: ey.intl.string(nK.default.SvSwga),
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
function nX(e) {
    let { innerRef: t, className: i, variant: s = "default" } = e,
        n = "settings" === s,
        { analyticsLocations: a } = (0, j.Ay)(A.A.PREMIUM_MARKETING_TIER_CARD),
        l = (0, nA.pw)(t),
        r = (0, nN.PA)(),
        c = !n && r,
        d = (0, g.bG)([ee.Ay], () => ee.Ay.useReducedMotion),
        u = { [nV.iR]: !d && !n };
    return (0, o.jsx)(j.f5, {
        value: a,
        children: (0, o.jsxs)(Z.B, {
            direction: "vertical",
            align: n ? "stretch" : "center",
            gap: 32,
            fullWidth: !0,
            className: m()(nV.oB, i, { [nV.W0]: n }),
            children: [
                (0, o.jsx)(eY.D, {
                    variant: n ? "heading-xl/semibold" : "nitro-md",
                    color: "text-strong",
                    className: nV.op,
                    children: ey.intl.string(ey.t.vLz3Zs),
                }),
                (0, o.jsxs)("div", {
                    ref: l,
                    className: m()(nV.kR, { [nV.BQ]: c }),
                    children: [
                        (0, o.jsx)(nz, { skuId: tI.pe.TIER_0, className: m()(nV.rz, u), variant: s }),
                        (0, o.jsx)(nz, { skuId: tI.pe.TIER_2, className: m()(nV.Rv, u), variant: s }),
                        c && (0, o.jsx)(nY, { className: m()(nV.zz, u) }),
                    ],
                }),
            ],
        }),
    });
}
var nZ = i(366010),
    nq = i(303136);
let nJ = function (e) {
    let t,
        { className: i } = e,
        s = (0, ti.TM)(),
        n = (0, nZ.q)((0, sa.Ay)());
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
                nq.A,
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
var nQ =
        (((c = {}).HOME = "home"),
        (c.WHATS_NEW = "whatsNew"),
        (c.BEST_OF_NITRO = "bestOfNitro"),
        (c.PLANS = "plans"),
        (c.COMPARE = "compare"),
        c),
    n$ = i(352756);
let n0 = function (e) {
    let { isVisible: t, subscriptionTier: i, isEligibleForBogoPromotion: s, variant: n = "default" } = e,
        a = "settings" === n,
        l = (0, tn.z)({
            transform: t ? "translateY(-100%)" : "translateY(0%)",
            opacity: +!!t,
            config: { tension: 120, friction: 12 },
        }),
        r = { section: eN.JJy.MARKETING_FLOATING_CTA };
    return (0, o.jsx)(ts.animated.div, {
        className: m()(n$.iE, { [n$.W0]: a }),
        "aria-hidden": a ? !t : void 0,
        inert: a ? !t : void 0,
        style: l,
        "data-mtctest-ignore": "true",
        children: (0, o.jsxs)("div", {
            className: n$.UD,
            children: [
                (0, o.jsx)(eI.A, {
                    enableMarketingSubscribeCopyTest: !a,
                    size: "md",
                    subscriptionTier: i,
                    hasActivePromotion: !!s,
                    isPersistentCTA: !0,
                    premiumModalAnalyticsLocation: r,
                }),
                (0, o.jsx)(eC.A, { variant: "secondary", size: "md" }),
            ],
        }),
    });
};
var n1 = i(573710);
let n2 = function () {
    let e = (0, tt.bG)([ee.Ay], () => ee.Ay.useReducedMotion);
    return (0, o.jsxs)(o.Fragment, {
        children: [
            (0, o.jsx)("div", {
                className: n1.BI,
                children: (0, o.jsx)(tc, {
                    scaleAnimationData: { startScale: 0.9, endScale: 1, duration: 3e3 },
                    yAxisAnimationData: { range: 20, duration: 4e3, path: tl.SINE },
                    animateXAxisWiggle: !0,
                    isMotionReduced: e,
                    children: (0, o.jsx)("img", {
                        src: "https://cdn.discordapp.com/assets/content/30b4235a9a15735cae3f814c3389942356e6138fe5651945028afff3b421202b.png",
                        alt: "",
                        className: n1.Q,
                    }),
                }),
            }),
            (0, o.jsx)(td, {
                isMotionReduced: e,
                boltContainerClassName: n1.nJ,
                carContainerClassName: n1.IN,
                hammerContainerClassName: n1.Gj,
                keyContainerClassName: n1.FV,
                starContainerClassName: n1.E1,
                boltAssetClassName: n1.j7,
                carAssetClassName: n1.or,
                hammerAssetClassName: n1.Wv,
                keyAssetClassName: n1.rs,
                starAssetClassName: n1.OY,
            }),
        ],
    });
};
var n3 = i(989756);
function n6(e) {
    let { ref: t, ...i } = e,
        { analyticsLocations: s } = (0, j.Ay)(A.A.PREMIUM_MARKETING_FOOTER_CTA);
    return (0, o.jsx)(j.f5, {
        value: s,
        children: (0, o.jsx)("div", {
            ref: t,
            className: n3.kL,
            children: (0, o.jsxs)("div", {
                className: n3.hQ,
                children: [
                    (0, o.jsx)(n2, {}),
                    (0, o.jsx)(eY.D, {
                        variant: "nitro-md",
                        color: "text-strong",
                        className: n3.RH,
                        children: ey.intl.string(ey.t.lEw32m),
                    }),
                ],
            }),
        }),
    });
}
n6.displayName = "PremiumMarketingFooter";
var n8 = i(939249);
let n5 = function (e) {
    let { navBarSections: t, activeSectionId: i } = e,
        s = {
            [nQ.HOME]: ey.intl.string(ey.t.uGRXjS),
            [nQ.WHATS_NEW]: ey.intl.string(ey.t["mfcR/v"]),
            [nQ.BEST_OF_NITRO]: ey.intl.string(ey.t.xQKkE8),
            [nQ.PLANS]: ey.intl.string(ey.t.wyNMnm),
            [nQ.COMPARE]: ey.intl.string(ey.t.pwD7If),
        },
        n = (0, g.bG)([D.default], () => D.default.getCurrentUser()),
        a = Object.values(t).sort((e, t) => e.order - t.order);
    return (0, o.jsx)(t8.A, {
        className: t9.TQ,
        transparent: !0,
        children: (0, o.jsxs)("div", {
            className: t9.Wc,
            children: [
                (0, o.jsxs)("div", {
                    className: t9.wG,
                    children: [
                        (0, o.jsx)(J.NitroWheelIcon, { className: t9.nE, colorClass: t9.oG }),
                        (0, o.jsx)("div", {
                            className: t9.zc,
                            role: "tablist",
                            "aria-label": ey.intl.string(ey.t.O9MiXY),
                            children: a.map((e) => {
                                let t = i === e.id,
                                    n = s[e.id];
                                return (0, o.jsxs)(
                                    n8.D,
                                    {
                                        role: "tab",
                                        "aria-selected": t,
                                        className: t9.S0,
                                        onClick: e.scrollToSection,
                                        children: [
                                            (0, o.jsx)(q.E, {
                                                variant: "body-sm/medium",
                                                color: "text-strong",
                                                children: n,
                                            }),
                                            t && (0, o.jsx)("div", { className: t9.W0 }),
                                        ],
                                    },
                                    n,
                                );
                            }),
                        }),
                    ],
                }),
                (0, o.jsxs)("div", {
                    className: t9.MQ,
                    children: [
                        null != n && (0, o.jsx)(t7.l, { size: "sm", location: A.A.PREMIUM_WISHLIST_MARKETING_PAGE }),
                        (0, o.jsx)(eC.A, { size: "sm", variant: "overlay-secondary" }),
                    ],
                }),
            ],
        }),
    });
};
var n7 = i(713271),
    n9 = i(704333),
    n4 = i(414499),
    ae = i(597770),
    at = i(500060),
    ai = i(866665),
    as = i(406860),
    an = i(870975),
    aa = i(698834);
function al() {
    let { sectionRef: e, handleVisibilityChange: t } = (0, as.A)({ boxType: id.$, thirdPartyPartner: "xbox" }),
        i = [
            { icon: n9.ServerGridIcon, text: ey.intl.string(ix.default.MUypiB) },
            { icon: n4.CloudIcon, text: ey.intl.string(ix.default.ec5Rdd) },
            { icon: ae.GiftIcon, text: ey.intl.string(ix.default["9t2CzW"]), tooltip: ix.default.AyECej },
            { icon: at.ScreenStreamIcon, text: ey.intl.string(ix.default.R7YJAY) },
        ];
    return (0, o.jsx)(w.L, {
        innerRef: e,
        onChange: t,
        threshold: 0.5,
        children: (0, o.jsx)("div", {
            ref: e,
            className: aa.iE,
            children: (0, o.jsxs)("div", {
                className: aa.Nr,
                children: [
                    (0, o.jsxs)("div", {
                        className: aa.j,
                        children: [
                            (0, o.jsx)("div", { className: aa._g }),
                            (0, o.jsx)("div", { className: aa.$h }),
                            (0, o.jsx)("div", { className: aa.Rv }),
                            (0, o.jsx)("div", { className: aa.Lw }),
                        ],
                    }),
                    (0, o.jsxs)("div", {
                        className: aa.CT,
                        children: [
                            (0, o.jsxs)("div", {
                                className: aa.Qs,
                                children: [
                                    (0, o.jsxs)("div", {
                                        children: [
                                            (0, o.jsx)(eY.D, {
                                                variant: "heading-xxl/semibold",
                                                color: "text-strong",
                                                className: aa.R_,
                                                children: ey.intl.string(ix.default.rkt1aw),
                                            }),
                                            (0, o.jsxs)("div", {
                                                children: [
                                                    i.map((e) => {
                                                        let { icon: t, text: i, tooltip: s } = e;
                                                        return (0, o.jsxs)(
                                                            "div",
                                                            {
                                                                className: aa.yf,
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
                                                                            className: aa.Jn,
                                                                            children: (0, o.jsx)(ai.m, {
                                                                                text: ey.intl.string(s),
                                                                                position: "top",
                                                                                children: (0, o.jsx)(
                                                                                    is.CircleInformationIcon,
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
                                                        className: aa.xF,
                                                        children: (0, o.jsx)(eI.A, {
                                                            variantOverride: "secondary",
                                                            size: "md",
                                                            subscriptionTier: tI.pe.TIER_2,
                                                        }),
                                                    }),
                                                ],
                                            }),
                                        ],
                                    }),
                                    (0, o.jsx)("div", {
                                        className: aa.WE,
                                        children: (0, o.jsx)(q.E, {
                                            variant: "body-xs/medium",
                                            color: "text-link",
                                            children: ey.intl.format(ix.default.KDKdWi, { termsLink: (0, an.xA)() }),
                                        }),
                                    }),
                                ],
                            }),
                            (0, o.jsx)("div", {
                                className: aa.r1,
                                children: (0, o.jsx)("img", {
                                    className: aa.wm,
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
var ar = i(65154),
    ac = i(805573),
    ao = i(257920),
    ad = i(382702),
    au = i(763180);
function am() {
    let { trackViewed: e, trackInteracted: t } = (0, ac.r)(
        tI.e.AUTOCLIPS_EA_NITRO_MARKETING_CARD_UPSELL,
        A.A.CLIPS_EA_NITRO_MARKETING_CARD,
    );
    return (
        d.useEffect(() => e(), [e]),
        (0, o.jsxs)("div", {
            className: ad.Nr,
            children: [
                (0, o.jsxs)("div", {
                    className: ad.pq,
                    children: [
                        (0, o.jsxs)("div", {
                            className: ad.Z,
                            children: [
                                (0, o.jsx)("div", {
                                    children: (0, o.jsx)(ef.E, {
                                        type: "early_access",
                                        variant: "expressive",
                                        icon: J.NitroWheelIcon,
                                    }),
                                }),
                                (0, o.jsx)(eY.D, {
                                    variant: "heading-xxl/semibold",
                                    color: "text-strong",
                                    children: ey.intl.string(sW.default.MtIbFp),
                                }),
                                (0, o.jsx)(q.E, {
                                    variant: "body-md/normal",
                                    color: "text-subtle",
                                    children: ey.intl.string(sW.default.hXM4Ae),
                                }),
                            ],
                        }),
                        (0, o.jsx)(Q.$, {
                            variant: "secondary",
                            size: "md",
                            icon: ar.CirclePlayIcon,
                            text: ey.intl.string(sW.default.wNHvBT),
                            onClick: function () {
                                (t("watch_video"), (0, ao.z)("ClipsEarlyAccessCard"));
                            },
                        }),
                    ],
                }),
                (0, o.jsx)("div", {
                    className: ad.LY,
                    children: (0, o.jsx)("img", { className: ad.ot, src: au.A, alt: "", "aria-hidden": !0 }),
                }),
            ],
        })
    );
}
var ax = i(734066),
    ag = i(750338),
    ah = i(38310),
    ap = i(505051);
function af(e) {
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
        className: m()(ap.boxBackdrop, t),
        children: [
            (0, o.jsx)(eY.D, {
                className: ap.bentoSectionHeader,
                variant: "nitro-md",
                color: "text-strong",
                children: s,
            }),
            null != r && (0, o.jsx)("div", { className: ap.highlightBento, children: r }),
            (0, o.jsx)("div", {
                className: ap.bentoBoxesGrid,
                children: i.flatMap((e, t) => {
                    let i;
                    switch (e.length) {
                        case 3:
                            i = ah.A0.SMALL;
                            break;
                        case 2:
                            i = ah.A0.MEDIUM;
                            break;
                        default:
                            i = ah.A0.LARGE;
                    }
                    return e.map((e) =>
                        (0, o.jsx)(
                            ag.A,
                            { index: t + +!!l, ...e, size: i, shouldLoadVideo: n, isReducedMotion: a },
                            e.name,
                        ),
                    );
                }),
            }),
        ],
    });
}
let aN = d.memo(function (e) {
        let t,
            i = (0, it.b)("premium_marketing_bento"),
            s = (0, iM.m)({ location: "premium_marketing_bento" }),
            n = i && !s,
            { whatsNewBoxes: a } = (0, ah.Ay)(n),
            l = ((t = (0, ax.Vl)()), (0, sG.H)("autoclips_ea:nitro_marketing_card", !t));
        return (0, o.jsx)(af, {
            boxLayout: a,
            title: ey.intl.string(ey.t.LRmNAl),
            startLeftAligned: !0,
            highlightBento:
                l || n
                    ? (0, o.jsxs)(o.Fragment, { children: [l && (0, o.jsx)(am, {}), n && (0, o.jsx)(al, {})] })
                    : null,
            ...e,
        });
    }),
    aA = d.memo(function (e) {
        let { bestOfBoxes: t } = (0, ah.Ay)();
        return (0, o.jsx)(af, { boxLayout: t, title: ey.intl.string(ey.t.EnzW2H), startLeftAligned: !0, ...e });
    }),
    aj = (0, sJ.mj)({
        kind: "user",
        name: "2026-07-onyx",
        defaultConfig: { enabled: !1 },
        variations: { 0: { enabled: !1 }, 1: { enabled: !0 } },
    });
var ab = i(236834),
    aE = i(540504);
function aT(e) {
    let { referrer: t } = e,
        { avatarSrc: i, eventHandlers: s } = (0, eG.A)({ userId: t?.id, size: eM._3.SIZE_24, animateOnHover: !0 });
    return (0, o.jsx)("div", {
        className: aE.$6,
        children: (0, o.jsxs)("div", {
            className: aE.sc,
            children: [
                (0, o.jsx)("div", {
                    className: aE.kR,
                    children: (0, o.jsx)(eO.eu, { src: i, "aria-label": t.username, size: eM._3.SIZE_32, ...s }),
                }),
                (0, o.jsx)(eY.D, {
                    variant: "heading-xs/medium",
                    className: aE.FS,
                    color: "text-strong",
                    children: ey.intl.format(ey.t.IqxblS, {
                        username: null != t.globalName ? t.globalName : t.username,
                    }),
                }),
            ],
        }),
    });
}
var aC = i(579245),
    aI = i(369805);
let av = function (e) {
    let { isSettings: t = !1 } = e,
        i = (0, em.V)(),
        s = (0, aI.A)(),
        n = !t && null != i && null != s,
        a = ed.R.useConfig({ location: "nitro_marketing_trial_badge" }, { autoTrackExposure: n });
    return null == s ? null : n && a ? (0, o.jsx)(eA, { text: s }) : (0, o.jsx)(eb, { text: s });
};
function aR() {
    let e = (0, g.bG)([nU.A], () => nU.A.getForSkuAndInterval((0, er.mH)(tI.pe.TIER_0), tI.WT.MONTH));
    return null != e ? (0, er.sS)(e) : "\u2026";
}
var a_ = i(508556);
let ay = function (e) {
    let { containerVisibilityPercentage: t, variant: i = "default" } = e,
        s = "settings" === i,
        n = (0, tt.bG)([ee.Ay], () => ee.Ay.useReducedMotion),
        a = (0, ti.TM)();
    return (0, o.jsxs)("div", {
        "aria-hidden": !0,
        className: m()(a_.YU, { [a_.W0]: s }),
        children: [
            (0, o.jsx)(tg, {
                supportHEVCAlpha: a,
                isMotionReduced: n,
                containerVisibilityPercentage: t,
                containerClassName: a_.wG,
                assetClassName: a_.lu,
                variant: i,
            }),
            (0, o.jsx)(td, {
                isMotionReduced: n,
                containerVisibilityPercentage: t,
                boltContainerClassName: a_.nJ,
                carContainerClassName: a_.IN,
                hammerContainerClassName: a_.Gj,
                keyContainerClassName: a_.FV,
                starContainerClassName: a_.E1,
                boltAssetClassName: a_.j7,
                carAssetClassName: a_.or,
                hammerAssetClassName: a_.Wv,
                keyAssetClassName: a_.rs,
                starAssetClassName: a_.OY,
                animateStar: !s,
            }),
        ],
    });
};
var aP = i(14057);
let aS = d.memo(function (e) {
    let { className: t, subscriptionTier: i, isEligibleForBogoPromotion: s, ref: n, variant: a = "default" } = e,
        l = "settings" === a,
        { analyticsLocations: r } = (0, j.Ay)(A.A.PREMIUM_MARKETING_HERO_CTA),
        c = aR(),
        d = aj.useConfig({ location: "PremiumBrandRefreshMarketingHeroHeading" }).enabled,
        u = (0, ab.A)(),
        x = null != u,
        { visibilityPercentageRef: h, visibilityPercentage: p } = eh(!(0, g.bG)([ee.Ay], () => ee.Ay.useReducedMotion)),
        f = (0, nh.b)(),
        N = !x && f.length > 0,
        b = (0, ex.uF)(Y.oW.MARKETING_PAGE_BANNER),
        E = null != b,
        T = (0, nL.ar)() && !E,
        C = (0, eu.O)(),
        I = (null != C && tI.U4.includes(C.discountId)) || E;
    return (0, o.jsx)(j.f5, {
        value: r,
        children: (0, o.jsxs)("div", {
            ref: n,
            className: m()(aP.kL, t, { [aP.W0]: l }),
            "data-testid": "marketing-page-hero-header",
            children: [
                l && (0, o.jsx)(nJ, { className: aP.kv }),
                (0, o.jsx)("div", {
                    ref: h,
                    children: (0, o.jsxs)("div", {
                        className: aP.hQ,
                        children: [
                            (0, o.jsx)(ay, { containerVisibilityPercentage: p, variant: a }),
                            T && (0, o.jsx)(av, { isSettings: l }),
                            (0, o.jsx)("div", {
                                className: aP.s8,
                                children: (0, o.jsx)(eK.F, {
                                    forceLevel: 1,
                                    children: (0, o.jsx)(eY.D, {
                                        variant: "nitro-md",
                                        color: "text-strong",
                                        className: l ? void 0 : aP.wx,
                                        children: ey.intl.string(ey.t.YCZldK),
                                    }),
                                }),
                            }),
                            (0, o.jsxs)("div", {
                                className: aP.rf,
                                children: [
                                    x &&
                                        (0, o.jsx)("div", {
                                            className: aP.eZ,
                                            children: (0, o.jsx)(aT, { referrer: u }),
                                        }),
                                    N &&
                                        (0, o.jsx)("div", {
                                            className: aP.Qn,
                                            children: (0, o.jsx)(aC.A, {
                                                textColor: "text-strong",
                                                smallerText: !1,
                                                isApplicationHome: !0,
                                                enablePremiumBrandRefresh: !0,
                                            }),
                                        }),
                                    (0, o.jsxs)("div", {
                                        className: T ? aP.es : aP.UJ,
                                        children: [
                                            (0, o.jsx)(eI.A, {
                                                enableMarketingSubscribeCopyTest: !l,
                                                size: "md",
                                                fullWidth: T,
                                                hasActivePromotion: !!s,
                                                subscriptionTier: I && null == i ? tI.pe.NONE : i,
                                                buttonTextOverride: I ? ey.intl.string(ey.t["2pG5Ga"]) : void 0,
                                            }),
                                            !T && (0, o.jsx)(eC.A, { variant: "secondary", size: "md" }),
                                        ],
                                    }),
                                    (0, o.jsx)("div", {
                                        className: aP.iQ,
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
var aD = i(812537);
let aM = function (e) {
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
var aO = i(818348),
    aU = i(773188);
let aL = () => {
    let e = (0, x.zy)();
    (0, _.P)(R);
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
        C = null != T ? (0, er.EL)(T) : null,
        I = null != C ? er.Ay.getSkuIdForPlan(C.planId) : null,
        v = null !== I && I !== tI.pe.TIER_2 ? tI.pe.TIER_2 : null,
        { analyticsLocations: y } = (0, j.Ay)(A.A.PREMIUM_MARKETING);
    d.useEffect(() => {
        E(!0);
    }, []);
    let { shouldShowBonusOrbsUX: P } = (0, sN.lk)(sI.rE.NITRO_HOME_MARKETING),
        S = P ? n7.N.ORB_MULTIPLIER : null,
        D = d.useMemo(() => {
            let t = new URLSearchParams(e.search).get(nm.x);
            return "orbs" === t
                ? S
                : t === n7.N.THREE_P_PROMOTIONS
                  ? n7.N.THREE_P_PROMOTIONS
                  : t === n7.N.YOUTUBE
                    ? n7.N.YOUTUBE
                    : null;
        }, [e.search, S]);
    nu(D ?? "", null != D);
    let { navBarSections: M, activeSectionId: L } = aM([nQ.HOME, nQ.WHATS_NEW, nQ.BEST_OF_NITRO, nQ.PLANS, nQ.COMPARE]),
        { home: k, whatsNew: B, bestOfNitro: H, plans: F, compare: V } = M,
        W = (0, o.jsxs)("div", {
            ref: i,
            className: m()(aU.kL, aU.Gd, aU.iI, { [aU.Hq]: !r }),
            "data-cy": "tier-0-marketing-page",
            children: [
                (0, o.jsx)(nJ, { className: aU.yH }),
                (0, o.jsx)(n5, { navBarSections: M, activeSectionId: L }),
                (0, o.jsxs)("div", {
                    className: aU.Qr,
                    children: [
                        (0, o.jsx)("div", {
                            className: aU.qY,
                            ref: k.ref,
                            children: (0, o.jsx)(w.L, {
                                innerRef: n,
                                onChange: (e) => u(e),
                                threshold: 0,
                                active: !0,
                                children: (0, o.jsx)(aS, { ref: n, subscriptionTier: v }),
                            }),
                        }),
                        (0, o.jsx)("div", {
                            className: aU.So,
                            ref: B.ref,
                            children: (0, o.jsx)(aN, { shouldLoadVideo: b, isReducedMotion: r }),
                        }),
                        (0, o.jsx)("div", {
                            className: aU.KQ,
                            ref: H.ref,
                            children: (0, o.jsx)(aA, { shouldLoadVideo: b, isReducedMotion: r }),
                        }),
                        (0, o.jsx)("div", {
                            className: aU.qc,
                            ref: F.ref,
                            children: (0, o.jsx)(w.L, {
                                innerRef: s,
                                onChange: (e) => p(e),
                                threshold: 0.1,
                                active: !0,
                                children: (0, o.jsx)(nX, { innerRef: s }),
                            }),
                        }),
                        (0, o.jsx)("div", { className: aU.aC, ref: V.ref, children: (0, o.jsx)(aD.A, {}) }),
                    ],
                }),
                (0, o.jsx)(w.L, {
                    innerRef: a,
                    onChange: (e) => {
                        e &&
                            !f &&
                            (U.default.track(eN.HAw.PREMIUM_MARKETING_SURFACE_REACHED_BOTTOM, { location_stack: y }),
                            N(!0));
                    },
                    children: (0, o.jsx)("div", { ref: a, className: aU._Z }),
                }),
                (0, o.jsx)(n6, { ref: l }),
                (0, o.jsx)(n0, { isVisible: !c && !h && b, subscriptionTier: v }),
                (0, o.jsx)(nJ, { className: aU.MF }),
            ],
        });
    return (0, o.jsx)(ep.N, {
        theme: aO.NJ.DARK,
        children: (e) => (0, o.jsx)(G.Gt, { className: m()(aU.XG, e), ref: t, children: W }),
    });
};
var ak = i(862482),
    aw = i(300349),
    aG = i(106512),
    aB = i(662367),
    aH = i(374403),
    aF = i(396375),
    aV = i(900797),
    aW = i(847374),
    az = i(614268);
function aK(e) {
    let { className: t } = e;
    return (0, o.jsx)("div", {
        className: m()(az.i, t),
        children: (0, o.jsx)(ef.E, { type: "early_access", variant: "premium" }),
    });
}
var aY = i(536071);
let aX = "/assets/5b4fec8511c3676a.svg",
    aZ = "/assets/0838bda6ecd20d91.svg";
function aq(e, t, i) {
    return (0, sn.M)(e) ? t : i;
}
var aJ = i(872461);
function aQ(e) {
    let { isShowingAll: t, onClick: i } = e;
    return (0, o.jsxs)(n8.D, {
        onClick: i,
        className: aJ.customButton,
        children: [
            t ? ey.intl.string(ey.t.maZaN3) : ey.intl.string(ey.t["37C26f"]),
            t
                ? (0, o.jsx)(aV.ChevronSmallUpIcon, { size: "md", color: "currentColor", className: aJ.arrow })
                : (0, o.jsx)(aW.ChevronSmallDownIcon, { size: "md", color: "currentColor", className: aJ.arrow }),
        ],
    });
}
function a$(e) {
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
        x = (0, o.jsx)("img", { src: n, alt: "", className: m()(a, aJ.perksCardArt) }),
        g = "settings" === d;
    return (0, o.jsx)(j.f5, {
        value: u,
        children: (0, o.jsxs)("div", {
            className: m()(aJ.perkCard, s, { [aJ.settingsCard]: g }),
            children: [
                r ? (0, o.jsx)(aY.A, { className: aJ.perkCardNewBadge }) : null,
                c ? (0, o.jsx)(aK, { className: aJ.perkCardEarlyAccessBadge }) : null,
                g
                    ? (0, o.jsx)(Z.B, {
                          direction: "horizontal",
                          align: "center",
                          justify: "center",
                          gap: 0,
                          padding: 24,
                          className: aJ.settingsArt,
                          children: x,
                      })
                    : x,
                (0, o.jsxs)("div", {
                    className: g ? aJ.settingsText : void 0,
                    children: [
                        (0, o.jsxs)(eY.D, {
                            variant: g ? "heading-sm/semibold" : "heading-lg/semibold",
                            className: aJ.perkCardHeading,
                            children: [t, " ", l],
                        }),
                        (0, o.jsx)(q.E, {
                            variant: g ? "body-xs/normal" : "body-sm/normal",
                            color: g ? "text-muted" : void 0,
                            lineClamp: g ? 1 : void 0,
                            className: aJ.perkCardDescription,
                            children: "function" == typeof i ? i(u) : i,
                        }),
                    ],
                }),
            ],
        }),
    });
}
let a0 = function (e) {
    let { className: t, isSubscriberNitroHome: i = !1 } = e,
        [s, n] = d.useState(!1),
        a = (function (e) {
            let { styles: t } = e,
                i = (0, sa.Ay)(),
                s = (0, tt.bG)([D.default], () => {
                    let e = D.default.getCurrentUser();
                    return er.Ay.canUsePremiumProfileCustomization(e);
                }),
                n = (0, er.EJ)(tI.PremiumTypes.TIER_2, { useSpace: !1 });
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
                    imageSource: aq(i, "/assets/42e77ef3b6c4c1bb.svg", "/assets/ab48ff2bd2dce6a1.svg"),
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
                    imageSource: aq(i, "/assets/dd2088e61de76ba7.svg", "/assets/62b63638a6645137.svg"),
                    imageClassName: t.longerMessagesImage,
                },
                moreGuilds: {
                    title: ey.intl.string(ey.t.Bv8Pfk),
                    description: ey.intl.string(ey.t.JMfaTU),
                    imageSource: aq(i, "/assets/587c08f512a71514.png", "/assets/3308a5a697922299.svg"),
                    imageClassName: t.moreGuildsImage,
                },
                moreGuildsAlt: {
                    title: ey.intl.string(ey.t.Bv8Pfk),
                    description: ey.intl.string(ey.t.JMfaTU),
                    imageSource: aq(i, "/assets/f1d357c6741d62c3.svg", "/assets/8568e72f2b535d2f.svg"),
                    imageClassName: t.moreGuildsAltImage,
                },
                soundboard: {
                    title: ey.intl.string(ey.t["lGcW+c"]),
                    description: ey.intl.string(ey.t["/fDyO+"]),
                    imageSource: aq(i, "/assets/bd6751720573fb38.svg", "/assets/c292e42489e70696.svg"),
                    imageClassName: t.soundboardImage,
                },
                stickers: {
                    title: ey.intl.string(ey.t["1c+xwT"]),
                    description: ey.intl.string(ey.t.hJG8ZN),
                    imageSource: aq(i, aZ, aX),
                    imageClassName: t.stickersImage,
                },
                stickersBurst: {
                    title: ey.intl.string(ey.t.tzdIwI),
                    description: ey.intl.string(ey.t.hJG8ZN),
                    imageSource: aq(i, aZ, aX),
                    imageClassName: t.stickersImage,
                },
                stickersPremiumPerk: {
                    title: ey.intl.string(ey.t.tzdIwI),
                    description: ey.intl.string(ey.t.hJG8ZN),
                    imageSource: aq(i, aZ, aX),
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
                    imageSource: aq(i, "/assets/99b308eabe7fcfd2.svg", "/assets/fa48f6b36050a179.svg"),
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
                    imageSource: aq(i, s4, ne),
                    imageClassName: t.videoBackgroundImage,
                },
            };
        })({ styles: aJ }),
        l = (0, tt.bG)([ee.Ay], () => ee.Ay.useReducedMotion),
        { analyticsLocations: r } = (0, j.Ay)();
    return (0, o.jsxs)("div", {
        className: m()(aJ.perksContainer, t, {
            [aJ.partiallyHidden]: i && !s,
            [aJ.subscriberNitroHome]: i,
            [aJ.reducedMotion]: l,
        }),
        children: [
            (0, o.jsx)(eY.D, {
                variant: "heading-xxl/semibold",
                className: aJ.perksTitle,
                children: i ? ey.intl.string(ey.t.QX14gI) : ey.intl.string(ey.t.RGadQR),
            }),
            (0, o.jsx)("div", {
                className: m()(aJ.perkCardContainer, { [aJ.perkCardContainerExpanded]: s }),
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
                    return null != t && (0, o.jsx)(a$, { ...t }, e);
                }),
            }),
            i &&
                (0, o.jsxs)(o.Fragment, {
                    children: [
                        (0, o.jsx)("div", {
                            className: m()({ [aJ.sizeGizmo]: !s, [aJ.sizeGizmoExpanded]: s }),
                            children: (0, o.jsx)(aQ, {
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
                        (0, o.jsx)("div", { className: m()(aJ.cover, { [aJ.hidden]: s }) }),
                    ],
                }),
        ],
    });
};
var a1 = i(615939);
let a2 = d.memo(function (e) {
    let { className: t } = e,
        i = [
            {
                id: ic.MORE_EMOJIS_CARD_ID,
                title: ey.intl.string(ey.t["R2IV/Q"]),
                description: ey.intl.string(ey.t.DRMecB),
                imageSource: i2.A,
            },
            {
                id: ic.HD_VIDEO_CARD_ID,
                title: ey.intl.string(ey.t["/mQ5gg"]),
                description: ey.intl.string(ey.t["7WwAXh"]),
                imageSource: i0.A,
            },
            {
                id: ic.LARGE_UPLOADS_CARD_ID,
                title: ey.intl.string(ey.t.nL1WZV),
                description: (0, sr.M6)({
                    legacyCopy: ey.intl.formatToPlainString(ey.t.k8LC1w, { maxSizeMb: 500 }),
                    rolloutCopy: ey.intl.formatToPlainString(ey.t.teOTfv, {
                        maxFileSize: (0, er.EJ)(tI.PremiumTypes.TIER_2, { useSpace: !1 }),
                    }),
                }),
                imageSource: a1.A,
            },
            {
                id: ic.PROFILES_CARD_ID,
                title: ey.intl.string(ey.t.KcyDwF),
                description: ey.intl.string(ey.t.Mt3U1W),
                imageSource: iQ,
            },
        ];
    return (0, o.jsxs)(Z.B, {
        gap: 16,
        className: m()(aJ.settingsPerks, t),
        children: [
            (0, o.jsx)(eY.D, { variant: "heading-xl/semibold", children: ey.intl.string(ey.t.q1u7nQ) }),
            (0, o.jsx)(eK.F, {
                children: (0, o.jsx)("div", {
                    className: aJ.settingsGrid,
                    children: i.map((e) => (0, o.jsx)(a$, { ...e, variant: "settings" }, e.id)),
                }),
            }),
        ],
    });
});
var a3 = i(695366),
    a6 = i(370049);
let a8 = function (e) {
    let t,
        i,
        { premiumSubscription: s, className: n, textColor: a } = e,
        l = (0, nL.ar)();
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
    let d = (null != r ? er.Ay.getSkuIdForPlan(r.planId) : null) === tI.pe.TIER_1;
    return (
        (i = null != a ? a : l ? "text-overlay-light" : "text-default"),
        (0, o.jsxs)(ia.Z, {
            className: m()(a6.kL, n, { [a6.He]: l }),
            type: ia.Z.Types.CUSTOM,
            children: [
                (0, o.jsx)(a3.CircleErrorIcon, {
                    size: "custom",
                    width: 20,
                    height: 20,
                    color: "currentColor",
                    className: m()(a6.Kk, { [a6.Pt]: l }),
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
var a5 = i(978836);
let a7 = function (e) {
    let { lifted: t = !1 } = e;
    return (0, o.jsxs)("svg", {
        width: "100%",
        height: "793px",
        viewBox: "0 0 2338 793",
        fill: "none",
        xmlns: "http://www.w3.org/2000/svg",
        preserveAspectRatio: "none",
        className: m()(a5.zr, { [a5.N]: t }),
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
                        (0, o.jsx)("stop", { className: a5.eq }),
                        (0, o.jsx)("stop", { offset: "0.339235", className: a5.l_ }),
                        (0, o.jsx)("stop", { offset: "0.492065", className: a5.sM }),
                        (0, o.jsx)("stop", { offset: "0.823236", className: a5.zi }),
                        (0, o.jsx)("stop", { offset: "0.899558", className: a5.s1 }),
                    ],
                }),
            }),
        ],
    });
};
var a9 = i(194509),
    a4 = i(317587);
let le = function (e) {
    let { isVisible: t, subscriptionTier: i, isApplicationHome: s, isEligibleForBogoPromotion: n } = e,
        a = (0, tn.z)({
            transform: t ? "translateY(-100%)" : "translateY(0%)",
            opacity: +!!t,
            config: { tension: 120, friction: 12 },
        }),
        l = { section: eN.JJy.MARKETING_FLOATING_CTA },
        r = (0, sa.Ay)(),
        c = (0, nZ.M)(r);
    return (0, o.jsx)(ts.animated.div, {
        className: m()(a4.iE, { [a4.H8]: s, [a4.q4]: !t }),
        style: a,
        children: (0, o.jsxs)("div", {
            className: s ? a4.zW : a4.iJ,
            children: [
                (0, o.jsx)(aF.A, {
                    color: c ? ak.XD.BRAND_INVERTED : void 0,
                    className: m()(a4.x6, { [a4.Ph]: c }),
                    subscriptionTier: i,
                    premiumModalAnalyticsLocation: l,
                    isPersistentCTA: !0,
                    hasActivePromotion: n,
                    shinyButtonClassName: c ? void 0 : a4.PJ,
                }),
                (0, o.jsx)(a9.A, { className: a4.x6, premiumModalAnalyticsLocation: l }),
            ],
        }),
    });
};
var lt = i(386564);
function li(e) {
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
            ? (0, o.jsx)(aF.A, {
                  color: l ? ak.XD.BRAND_INVERTED : void 0,
                  className: m()(lt.x6, lt.Ph, n, { [lt.Sq]: t && a, [lt.MF]: a && !l }),
                  shinyButtonClassName: l ? void 0 : lt.PJ,
                  subscriptionTier: i,
                  hasActivePromotion: !0,
              })
            : (0, o.jsx)(aF.A, {
                  color: l || !a ? ak.XD.BRAND_INVERTED : void 0,
                  className: m()(lt.x6, lt.Ph, n, { [lt.Sq]: t && a, [lt.MF]: a && !l }),
                  subscriptionTier: i,
              }),
        d = t && a ? null : (0, o.jsx)(a9.A, { className: m()(lt.x6, n), color: a ? void 0 : ak.XD.WHITE });
    return (0, o.jsxs)("div", { className: m()(lt.UD, s), children: [c, " ", d] });
}
function ls() {
    return (0, o.jsxs)(o.Fragment, {
        children: [
            (0, o.jsx)(aY.p, { className: lt.zd }),
            (0, o.jsx)(aY.p, { className: lt.G }),
            (0, o.jsx)(aY.p, { className: lt.zy }),
            (0, o.jsx)(aY.p, { className: lt.GX }),
        ],
    });
}
function ln(e) {
    let { variant: t = "body-lg/normal", withBottomMargin: i = !0, isApplicationHome: s } = e,
        n = aR();
    return (0, o.jsx)(q.E, {
        variant: t,
        color: s ? "text-subtle" : "text-overlay-light",
        className: m()(lt.h_, { [lt.If]: i, [lt.jn]: s }),
        children: ey.intl.format(ey.t.kt9wxs, { cheapestMonthlyPrice: n }),
    });
}
let la = function (e) {
    let { className: t, buttonClassName: i, subscriptionTier: s, isDarkMode: n, ref: a } = e,
        { analyticsLocations: l } = (0, j.Ay)(A.A.PREMIUM_MARKETING_HERO_CTA),
        r = (0, ec.QQ)(),
        c = (0, nL.ar)(),
        d = (0, nh.b)().length > 0,
        u = ey.intl.string(ey.t.YCZldK);
    return (0, o.jsx)(j.f5, {
        value: l,
        children: (0, o.jsxs)("div", {
            ref: a,
            className: m()(lt.kL, t, { [lt.V1]: !c, [lt.Q4]: !c && d }),
            "data-testid": "v2-marketing-page-hero-header",
            children: [
                (0, o.jsxs)("div", {
                    className: c ? lt.I6 : lt.G1,
                    children: [
                        (0, o.jsx)(eK.F, {
                            forceLevel: 1,
                            children: (0, o.jsx)(eY.D, {
                                variant: c ? "display-lg" : "display-md",
                                color: "text-overlay-light",
                                children: u,
                            }),
                        }),
                        d
                            ? (0, o.jsx)("div", {
                                  className: lt.DF,
                                  children: (0, o.jsx)(aC.A, { textColor: "text-overlay-light", smallerText: !c }),
                              })
                            : (0, o.jsx)(ln, {}),
                        r
                            ? (0, o.jsx)("div", {
                                  className: lt.UD,
                                  children: (0, o.jsx)(a9.A, { className: m()(lt.x6, i), color: ak.XD.WHITE }),
                              })
                            : (0, o.jsx)(li, {
                                  subscriptionTier: s,
                                  inOfferExperience: c,
                                  buttonClassName: i,
                                  isDarkMode: n,
                              }),
                        d && (0, o.jsx)(ln, { variant: "body-md/normal", withBottomMargin: !1 }),
                    ],
                }),
                !c && (0, o.jsx)(ls, {}),
            ],
        }),
    });
};
var ll = i(403227),
    lr = i(367740),
    lc = i(377770);
function lo(e) {
    let { inOfferExperience: t } = e;
    return t ? (0, o.jsx)(a7, { lifted: t }) : null;
}
let ld = () => {
        let { enabled: e } = aw.A.useConfig({ location: "PremiumMarketingHomeSettingsPage" });
        (0, _.P)(R);
        let t = d.useRef(null),
            i = d.useRef(null),
            s = d.useRef(null),
            n = (0, sa.Ay)(),
            a = (0, sn.M)(n),
            [l, r] = d.useState(!1),
            [c, u] = d.useState(!1),
            [x, h] = d.useState(!1),
            p = !l && !c,
            [f, N] = d.useState(!1),
            b = (0, g.bG)([O.A], () => O.A.getPremiumTypeSubscription()),
            E = null != b ? (0, er.EL)(b) : null,
            T = null != E ? er.Ay.getSkuIdForPlan(E.planId) : null,
            C = null !== T && T !== tI.pe.TIER_2 ? tI.pe.TIER_2 : null,
            I = (0, em.V)(),
            v = I?.subscriptionTrial?.skuId,
            y = (0, nL.ar)(),
            P = !e && y,
            S = (0, g.bG)([tZ.A], () => {
                let e = tZ.A.getMarketingComponentBySurface(Y.oW.BILLING_SETTINGS_NITRO_GIFT_BANNER);
                return null == e ? null : e.surface;
            }),
            D = (0, aH.Q)(),
            { analyticsLocations: M } = (0, j.Ay)(A.A.PREMIUM_MARKETING);
        d.useEffect(() => {
            N(!0);
        }, []);
        let L = e
            ? (0, o.jsx)("div", {
                  className: lc.OE,
                  children: (0, o.jsx)(w.L, {
                      innerRef: t,
                      onChange: u,
                      threshold: 0.1,
                      active: !0,
                      children: (0, o.jsx)(nX, { innerRef: t, variant: "settings" }),
                  }),
              })
            : (0, o.jsx)("div", {
                  className: lc.dY,
                  children: (0, o.jsx)(w.L, {
                      innerRef: t,
                      onChange: (e) => u(e),
                      threshold: 0.1,
                      active: !0,
                      children: (0, o.jsx)(nA.qu, {
                          innerRef: t,
                          tier0CTAButton: (0, o.jsx)(aF.A, {
                              showIcon: !1,
                              subscriptionTier: tI.pe.TIER_0,
                              className: lr.Ph,
                              look: ak.pR.OUTLINED,
                              color: ak.XD.WHITE,
                              buttonShineClassName: lr.Qr,
                          }),
                          tier2CTAButton:
                              v === tI.pe.TIER_0
                                  ? (0, o.jsx)(aF.A, {
                                        showIcon: !1,
                                        subscriptionTier: tI.pe.TIER_2,
                                        className: lr.Ph,
                                        look: ak.pR.OUTLINED,
                                        color: ak.XD.WHITE,
                                        buttonShineClassName: lr.Qr,
                                    })
                                  : (0, o.jsx)(aF.A, {
                                        color: ak.XD.BRAND_INVERTED,
                                        showIcon: !1,
                                        subscriptionTier: tI.pe.TIER_2,
                                        className: lr.Ph,
                                        textOptions: { textClassName: lr.Ac },
                                        buttonShineClassName: lr.Qr,
                                    }),
                      }),
                  }),
              });
        return (0, o.jsxs)("div", {
            className: m()(lc.kL, { [lc.N4]: e }),
            "data-cy": "tier-0-marketing-page",
            children: [
                (0, o.jsx)(a8, {
                    premiumSubscription: b,
                    textColor: e ? "text-default" : void 0,
                    className: m()(lc.R3, { [lc.aZ]: y }),
                }),
                P &&
                    (0, o.jsxs)("div", {
                        className: lc.n1,
                        children: [
                            (0, o.jsx)(lo, { inOfferExperience: y }),
                            (0, o.jsx)(t7.l, {
                                className: lc.ij,
                                size: "md",
                                location: A.A.PREMIUM_WISHLIST_SETTINGS_HERO,
                                forceDarkTheme: !0,
                            }),
                        ],
                    }),
                (0, o.jsxs)("div", {
                    className: m()({ [lc.V1]: !P }),
                    children: [
                        null != S && (0, o.jsx)(aG.m, { className: lc.w$, config: S }),
                        (0, o.jsxs)("div", {
                            className: lc.iS,
                            children: [
                                !P &&
                                    (0, o.jsx)(t7.l, {
                                        className: lc.ij,
                                        size: "md",
                                        location: A.A.PREMIUM_WISHLIST_SETTINGS_HERO,
                                        forceDarkTheme: !0,
                                    }),
                                (0, o.jsx)(w.L, {
                                    innerRef: i,
                                    onChange: (e) => r(e),
                                    threshold: 0,
                                    active: !0,
                                    children: e
                                        ? (0, o.jsx)(aS, { ref: i, subscriptionTier: C, variant: "settings" })
                                        : (0, o.jsx)(la, {
                                              ref: i,
                                              subscriptionTier: C,
                                              className: m()({ [lc.p7]: y, [lc.Pw]: y, [lc.Cv]: null != b }),
                                              isDarkMode: a,
                                          }),
                                }),
                            ],
                        }),
                    ],
                }),
                null != D && (0, o.jsx)("div", { className: lc.Ol, children: (0, o.jsx)(aB.I, { component: D }) }),
                L,
                e ? (0, o.jsx)(a2, { className: lc.OE }) : (0, o.jsx)(a0, { className: lc.B_ }),
                (0, o.jsx)("div", {
                    className: lc.aC,
                    children: e
                        ? (0, o.jsx)(aD.A, { variant: "settings" })
                        : (0, o.jsx)(ll.A, { className: lc.JQ, hideCTAs: !0 }),
                }),
                (0, o.jsx)("div", { className: lc.hz }),
                e
                    ? (0, o.jsx)(n0, { isVisible: p && f, subscriptionTier: C, variant: "settings" })
                    : (0, o.jsx)(le, { isVisible: p && f, subscriptionTier: C, isApplicationHome: !1 }),
                (0, o.jsx)(w.L, {
                    innerRef: s,
                    onChange: (e) => {
                        e &&
                            !x &&
                            (U.default.track(eN.HAw.PREMIUM_MARKETING_SURFACE_REACHED_BOTTOM, { location_stack: M }),
                            h(!0));
                    },
                    children: (0, o.jsx)("div", { ref: s, className: lc._Z }),
                }),
                (0, o.jsx)("img", {
                    src: nx,
                    className: lc.Kw,
                    width: 112,
                    height: 85,
                    alt: ey.intl.string(ey.t.X4IxWL),
                }),
            ],
        });
    },
    lu = function (e) {
        let { entrypoint: t } = e,
            i = (0, em.V)(),
            s = (0, eu.O)(),
            n = (0, nf.NF)({ trialOffer: i }),
            a = (0, nf.Tp)(),
            l = (0, g.bG)([np.A], () => np.A.getReminderStateId());
        switch (
            (d.useEffect(() => {
                (!0 === n && (0, nf.QG)(), !0 === a && (0, nf.ne)(l), (null != i || null != s) && (0, k.u1)(i, s));
            }, [i, s, n, a, l]),
            t)
        ) {
            case tI.tU.UserSettings:
                return (0, o.jsx)(ld, {});
            case tI.tU.ApplicationStoreHome:
                return (0, o.jsx)(aL, {});
            default:
                return null;
        }
    };
var lm = i(531296);
let lx = function (e) {
    let { entrypoint: t = tI.tU.UserSettings } = e;
    (0, _.P)(R);
    let i = (0, E.Hp)(),
        { sourceAnalyticsLocations: s, analyticsLocations: n } = (0, j.Ay)(A.A.PREMIUM_MARKETING),
        a = (0, g.bG)([O.A], () => O.A.hasFetchedSubscriptions()),
        l = (0, g.bG)([M.A], () => M.A.hasFetchedPaymentSources),
        r = (0, g.bG)([D.default], () => D.default.getCurrentUser()),
        c = r?.id,
        u = (0, em.V)(),
        I = (0, eu.O)(),
        v = (0, T.Y)(tI.T7),
        [w, G] = d.useState(!0),
        B = d.useRef(0),
        H = (0, L.YE)(r, tI.PremiumTypes.TIER_2);
    ((0, nh.b)(),
        d.useEffect(() => {
            !(async function () {
                let e = Date.now();
                (await Promise.all([b.hP(), b.$o(), (0, p.zS)(null, null, eN.tF5.DISCOVERY)]),
                    (B.current = Date.now() - e),
                    G(!1));
            })();
        }, []),
        d.useEffect(() => {
            w ||
                U.default.track(eN.HAw.PREMIUM_MARKETING_PAGE_VIEWED, {
                    location_stack: s,
                    load_duration_ms: B.current,
                });
        }, [s, w]),
        d.useEffect(() => {
            i && (null != u || null != I) && (0, k.u1)(u, I);
        }, [i, u, I]));
    let F = (0, x.zy)(),
        V = d.useRef(!1),
        W = a && l && v,
        [z, K] = d.useState(W);
    (W && !z && K(!0),
        d.useEffect(() => {
            if (V.current || !W) return;
            let e = new URLSearchParams(F.search).get("checkout");
            if (null == e) return;
            let t = { nitro_basic: tI.pe.TIER_0, nitro: tI.pe.TIER_2 },
                i = Object.hasOwn(t, e) ? t[e] : void 0;
            null != i &&
                ((V.current = !0),
                (0, P.bG)(eN.BVt.APPLICATION_STORE),
                (0, y.A)({ subscriptionTier: i, analyticsLocations: n }));
        }, [W, F.search, n]));
    let Y = (0, g.bG)([S.A], () => S.A.enabled),
        X = t === tI.tU.ApplicationStoreHome,
        Z = Y
            ? (0, o.jsx)(f.A, {})
            : i
              ? (0, o.jsx)(C.uK, {})
              : X && H
                ? (0, o.jsx)(j.f5, { value: n, children: (0, o.jsx)(ng, { userId: c }) })
                : z
                  ? null
                  : (0, o.jsx)("div", { className: m()(lm.kL, lm.Lq), children: (0, o.jsx)(h.y, {}) });
    return null != Z
        ? !Y && !i && X && H
            ? Z
            : (0, o.jsxs)(o.Fragment, { children: [X && (0, o.jsx)(N.A, {}), Z] })
        : (0, o.jsx)(j.f5, { value: n, children: (0, o.jsx)(lu, { entrypoint: t }) });
};
