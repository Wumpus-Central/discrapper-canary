(i.d(t, { A: () => lw }), i(323874), i(14289), i(35956), i(205816));
var n,
    s,
    a,
    l,
    r,
    c = i(477900),
    o = i(582128),
    d = i(503698),
    u = i.n(d),
    m = i(806163),
    g = i(855986),
    x = i(289873),
    h = i(73825),
    f = i(369143),
    p = i(107834),
    N = i(793574),
    A = i(688810),
    b = i(669815),
    j = i(86379),
    E = i(160946),
    C = i(500597),
    T = i(840251),
    I = i(688151);
let R = new T.E([], I.$G.OPEN_NITRO, { location: "open nitro tab/settings" });
var v = i(611924),
    _ = i(778705),
    y = i(976860),
    P = i(351906),
    S = i(287809),
    D = i(295405),
    M = i(166403),
    O = i(129230),
    k = i(474090),
    U = i(694080),
    L = i(831259),
    w = i(516521),
    G = i(961250),
    B = i(622886),
    H = i(851767),
    V = i(917445),
    F = i(131168),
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
    en = i(766075),
    es = i(786300),
    ea = i(975571),
    el = i(927578),
    er = i(89366),
    ec = i(881489),
    eo = i(620295),
    ed = i(423814),
    eu = i(77528),
    em = i(641436),
    eg = i(172218);
function ex() {
    let e = !(arguments.length > 0) || void 0 === arguments[0] || arguments[0],
        [t, i] = (0, o.useState)(1),
        n = (0, o.useMemo)(() => ({ threshold: Array.from({ length: 101 }, (e, t) => t / 100) }), []);
    return {
        visibilityPercentageRef: (0, eg.B)(
            (e) => {
                i(e.intersectionRatio);
            },
            n,
            e,
        ),
        visibilityPercentage: t,
    };
}
var eh = i(821609),
    ef = i(805251),
    ep = i(652215);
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
var eA = i(287763);
let eb = function (e) {
    let { text: t } = e;
    return (0, c.jsx)("div", {
        className: eA.i,
        children: (0, c.jsx)(q.E, { variant: "body-sm/semibold", color: "text-overlay-light", children: t }),
    });
};
var ej = i(371764),
    eE = i(103411),
    eC = i(65470),
    eT = i(792656),
    eI = i(536637),
    eR = i.n(eI),
    ev = i(496431),
    e_ = i(146587),
    ey = i(850292);
let eP = function (e) {
    let { expiresAt: t, className: i, digitTextVariant: n = "body-md/medium" } = e,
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
        className: u()(ey.Xl, i, { [ey.a3]: "body-lg/semibold" === n }),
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
                        let n,
                            [s, a] = 1 === (n = e.unitValue.toString()).length ? ["0", n[0]] : [n[0], n[1]];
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
                                                            children: s,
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
                    })(e, t === d.length - 1, n),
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
    eU = i(16371),
    eL = i(73392),
    ew = i(854627),
    eG = i(427262),
    eB = i(501803),
    eH = i(824994),
    eV = i(750656),
    eF = i(938767);
function eW() {
    let e = (0, g.bG)([S.default], () => S.default.getCurrentUser()),
        t = (0, eO.A)(),
        {
            previewStyles: i,
            previewChangeCount: n,
            previewEnabled: s,
            handlers: a,
        } = (function () {
            let e = (0, eH.W)({ location: "useHoldToPreviewDisplayNameStyles" }),
                [t, i] = o.useState(!1),
                [n, s] = o.useState(null),
                a = o.useRef(null),
                l = o.useCallback(() => {
                    let e = a.current;
                    ((a.current = null),
                        null != e &&
                            e.element.hasPointerCapture(e.pointerId) &&
                            e.element.releasePointerCapture(e.pointerId),
                        i(!1),
                        s(null));
                }, []);
            o.useEffect(() => l, [l]);
            let r = e && t;
            (o.useEffect(() => {
                let e;
                if (!r) return;
                let t = () => s((e) => ({ styles: (0, eB.gN)(eV.rA, eV.re), changeCount: (e?.changeCount ?? 0) + 1 })),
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
                d = r ? n : null;
            return {
                previewStyles: d?.styles ?? null,
                previewChangeCount: d?.changeCount ?? 0,
                previewEnabled: e,
                handlers: c,
            };
        })(),
        l = i ?? t,
        r = "" === (0, eL.a)({ displayNameStyles: l }),
        { avatarSrc: d, avatarDecorationSrc: m, eventHandlers: x } = (0, ew.A)({ userId: e?.id, size: eD._3.SIZE_56 });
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
                    ...x,
                }),
            }),
            (0, c.jsx)("div", {
                className: u()(eF.QC, { [eF.e8]: null != l, [eF.ZV]: r, [eF.f6]: s, [eF.V_]: null != i }),
                ...a,
                children:
                    null != i
                        ? (0, c.jsx)("div", { className: u()(eF.$p, n % 2 == 0 ? eF.Py : eF.A$), children: f }, n)
                        : f,
            }),
        ],
    });
}
var ez = i(707554),
    eK = i(534514);
let eX = function (e) {
    let { className: t, color: i = "text-strong", variant: n = "nitro-lg", children: s } = e;
    return (0, c.jsx)(ez.F, {
        forceLevel: 1,
        children: (0, c.jsx)(eK.D, { className: t, variant: n, color: i, children: s }),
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
    let { nRewardsGranted: t, referralRewardType: i, className: n } = e;
    return t < 1
        ? null
        : i === e1.xb.ORBS
          ? (0, c.jsx)(e6, { nRewardsGranted: t, className: n })
          : i === e1.xb.DISCOUNT
            ? (0, c.jsx)(e8, { nRewardsGranted: t, className: n })
            : null;
}
function e6(e) {
    let { nRewardsGranted: t, className: i } = e,
        n = 5e3 * t,
        [s, a] = o.useState(0);
    return (
        o.useEffect(() => {
            a(n);
        }, [n]),
        (0, c.jsxs)(Y.B, {
            direction: "horizontal",
            align: "center",
            gap: 0,
            fullWidth: !1,
            className: i,
            children: [
                (0, c.jsxs)("div", {
                    className: e2.u,
                    "aria-label": String(n),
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
function e8(e) {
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
var e5 = i(303682),
    e7 = i(758836),
    e9 = i(558992);
function e4(e) {
    let { className: t } = e,
        {
            referralSentUsers: i,
            nReferralsSent: n,
            hasEligibleFriends: s,
            allSent: a,
            headingText: l,
            bodyText: r,
            referralStatus: o,
            isEligibleForIncentive: d,
            referralIncentiveRewardType: m,
            useAltReferralCardArt: g,
            shouldShowSpendOrbsCta: x,
        } = (0, eq.k)({ location: "PremiumNitroHomeReferralBannerTreatment" });
    return (0, c.jsxs)("div", {
        className: u()(e9.kL, t),
        children: [
            (0, c.jsx)("div", {
                className: e9.G3,
                children: (0, c.jsx)(eZ.fx, {
                    nReferralsSent: n,
                    imageSize: 55,
                    backgroundClassName: e9.HP,
                    ringClassName: e9.pZ,
                    referralRewardType: m,
                    useAltReferralCardArt: d && g,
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
                                  (0, c.jsx)(eZ.ZP, { referralSentUsers: i }),
                                  (0, c.jsx)(e3, { nRewardsGranted: o.numRewardGranted, referralRewardType: m }),
                              ],
                          })
                        : (0, c.jsx)(eZ.ZP, { referralSentUsers: i, className: e9.t7 }),
                ],
            }),
            (0, c.jsx)(J.$, {
                variant: "primary",
                disabled: !x && (!1 === s || !0 === a),
                text: x ? e_.intl.string(e_.t.iw5Ccc) : e_.intl.string(e_.t.Lm2nFc),
                onClick: () =>
                    x
                        ? (0, eY.Cz)({
                              tab: e7.G2.ORBS,
                              analyticsLocations: [],
                              analyticsSource: N.A.PREMIUM_MARKETING_REFERALL_PROGRAM_PROGRESS_BAR,
                          })
                        : (0, eZ.jM)({
                              startingScreen: e5.SelectFriendsModalScreens.SELECT_FRIENDS,
                              analyticsLocations: [],
                          }),
            }),
        ],
    });
}
var te = i(164636),
    tt = i(676279),
    ti = i(534798),
    tn = i(717421),
    ts = i(396583),
    ta = (((n = {}).SINE = "sine"), (n.COSINE = "cosine"), n),
    tl = (((s = {}).UP = "up"), (s.DOWN = "down"), s);
let tr = (e) => {
    let {
            blurAnimationData: t,
            scaleAnimationData: i,
            yAxisAnimationData: n,
            parallaxAnimationData: s,
            animateXAxisWiggle: a = !1,
            isMotionReduced: l = !1,
            animationSpeedScale: r = 1,
            children: d,
        } = e,
        u = (0, tn.z)(
            null != n ? { from: { y: 0 }, to: { y: 1 }, config: { duration: n.duration * r }, loop: !0 } : { y: 0 },
        ),
        m = n?.path === "sine" ? Math.sin : Math.cos,
        [g, x] = (0, o.useState)(1),
        h = (0, tn.z)(
            null != i
                ? {
                      from: { scale: g > 0 ? i.startScale : i.endScale },
                      to: { scale: g > 0 ? i.endScale : i.startScale },
                      config: { duration: i.duration * r },
                      onRest: () => x((e) => -1 * e),
                  }
                : { scale: 1 },
        ),
        [f, p] = (0, o.useState)(1),
        N = (0, tn.z)(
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
        T = (0, tn.z)({ xOffset: b, config: { tension: 10, friction: 10, duration: A } });
    return ((0, ts.A)(() => {
        (j(E * (0.5 * Math.random() * 5 + 2.5)), C((e) => -1 * e));
    }, A),
    l)
        ? d
        : (0, c.jsx)(ti.animated.div, {
              style: {
                  transform: u.y?.to((e) => {
                      if (null == n) return "translateY(0px)";
                      let t = m(e * Math.PI * 2) * n.range,
                          i = 0;
                      if (null != s) {
                          let e = s.range * (1 - s.containerVisibilityPercentage);
                          i = "up" === s.pathDirection ? -e : e;
                      }
                      return `translateY(${t + i}px)`;
                  }),
                  translateX: a ? T.xOffset.to((e) => `${e}px`) : 0,
                  scale: h.scale,
                  filter: N.blur?.to((e) => `blur(${e}px)`),
                  opacity: null != s && s.changeOpacity ? s.containerVisibilityPercentage : 1,
              },
              children: d,
          });
};
var tc = i(382168);
let to = function (e) {
    let {
        isMotionReduced: t,
        containerVisibilityPercentage: i,
        boltContainerClassName: n,
        carContainerClassName: s,
        hammerContainerClassName: a,
        keyContainerClassName: l,
        starContainerClassName: r,
        boltAssetClassName: o,
        carAssetClassName: d,
        hammerAssetClassName: m,
        keyAssetClassName: g,
        starAssetClassName: x,
        animationSpeedScale: h = 1,
        blurScale: f = 1,
        animateStar: p = !0,
    } = e;
    return (0, c.jsxs)(c.Fragment, {
        children: [
            null != n &&
                (0, c.jsx)("div", {
                    className: u()(tc.nJ, n),
                    children: (0, c.jsx)(tr, {
                        blurAnimationData: { startBlurRadius: 10 * f, endBlurRadius: 0, duration: 3e3 },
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
                        animationSpeedScale: h,
                        children: (0, c.jsx)("img", {
                            src: "https://cdn.discordapp.com/assets/content/7c23a220a6f31150648930e2ebb435aa7cc89ad57895275bed6f1900869f4de0.png",
                            className: g,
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
                            null != i
                                ? {
                                      pathDirection: tl.UP,
                                      range: 50,
                                      containerVisibilityPercentage: i,
                                      changeOpacity: !0,
                                  }
                                : void 0,
                        animateXAxisWiggle: !0,
                        isMotionReduced: t || !p,
                        animationSpeedScale: h,
                        children: (0, c.jsx)("img", {
                            src: "https://cdn.discordapp.com/assets/content/0b1a59149e615fc048010a3c7f109f8695c8b2004712e99417fcb0dec43fcb44.png",
                            className: x,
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
    tg = function (e) {
        let {
                supportHEVCAlpha: t,
                isMotionReduced: i,
                containerVisibilityPercentage: n,
                containerClassName: s,
                assetClassName: a,
                animationSpeedScale: l = 1,
                variant: r = "default",
            } = e,
            o = "settings" === r;
        return i || o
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
                          containerVisibilityPercentage: n,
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
    tx = function (e) {
        let {
                containerVisibilityPercentage: t,
                flyingWumpusContainerClassName: i,
                flyingWumpusAssetClassName: n,
                boltContainerClassName: s,
                carContainerClassName: a,
                hammerContainerClassName: l,
                keyContainerClassName: r,
                starContainerClassName: o,
                boltAssetClassName: d,
                carAssetClassName: u,
                hammerAssetClassName: m,
                keyAssetClassName: g,
                starAssetClassName: x,
                animationSpeedScale: h = 1,
            } = e,
            f = (0, te.bG)([$.Ay], () => $.Ay.useReducedMotion),
            p = (0, tt.TM)();
        return (0, c.jsxs)(c.Fragment, {
            children: [
                (0, c.jsx)(tg, {
                    supportHEVCAlpha: p,
                    isMotionReduced: f,
                    containerVisibilityPercentage: t,
                    containerClassName: i,
                    assetClassName: n,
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
                    keyAssetClassName: g,
                    starAssetClassName: x,
                    animationSpeedScale: h,
                }),
            ],
        });
    };
var th = i(942663);
let tf = function (e) {
    let { containerVisibilityPercentage: t, compact: i } = e;
    return (0, c.jsx)(tx, {
        containerVisibilityPercentage: t,
        flyingWumpusContainerClassName: u()(th.wG, i && th.Vx),
        flyingWumpusAssetClassName: u()(th.lu, i && th.ov),
        boltContainerClassName: u()(th.nJ, i && th.Wc),
        hammerContainerClassName: u()(th.Gj, i && th.XA),
        keyContainerClassName: u()(th.FV, i && th.oZ),
        starContainerClassName: u()(th.E1, i && th.LN),
        boltAssetClassName: u()(th.j7, i && th.QN),
        hammerAssetClassName: u()(th.Wv, i && th.B9),
        keyAssetClassName: u()(th.rs, i && th.I1),
        starAssetClassName: u()(th.OY, i && th.b$),
        animationSpeedScale: 1 / 0.7,
    });
};
var tp = (((a = {}).MORNING = "morning"), (a.AFTERNOON = "afternoon"), (a.EVENING = "evening"), a),
    tN = i(454273);
let tA = function (e) {
    let t,
        i,
        {
            className: n,
            headingTop: s,
            showPill: a,
            buttonVisibilityRef: l,
            shouldShowReferralProgressBar: r,
            marketingBanner: o,
            heroButtons: d,
        } = e,
        { visibilityPercentageRef: m, visibilityPercentage: x } = ex(!(0, g.bG)([$.Ay], () => $.Ay.useReducedMotion)),
        h =
            ((t = { [tp.MORNING]: e_.t["Wvc/I+"], [tp.AFTERNOON]: e_.t["d+0STx"], [tp.EVENING]: e_.t.CqsxKI }),
            e_.intl.string(
                t[
                    (i = new Date().getHours()) >= 5 && i < 12
                        ? tp.MORNING
                        : i >= 12 && i < 17
                          ? tp.AFTERNOON
                          : tp.EVENING
                ],
            )),
        f = o ?? (r ? (0, c.jsx)(e4, {}) : null);
    return (0, c.jsx)("div", {
        className: u()(tN.kL, tN.Eg, n),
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
                    children: (0, c.jsx)(tf, { containerVisibilityPercentage: x, compact: null == f }),
                }),
            ],
        }),
    });
};
var tb = i(549926);
let tj = function (e) {
    let { containerVisibilityPercentage: t } = e;
    return (0, c.jsx)(tx, {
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
var tE = i(499126);
let tC = function (e) {
    let { containerVisibilityPercentage: t } = e;
    return (0, c.jsx)(tx, {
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
var tT = i(682901);
function tI(e) {
    let { fpEndsAt: t, className: i, buttonVisibilityRef: n } = e,
        s = eo.R.useConfig({ location: "nitro_home_reverse_trial_badge" }),
        a = e_.intl.string(e_.t.yhldRB),
        l = (0, ec.Zb)(t),
        { visibilityPercentageRef: r, visibilityPercentage: o } = ex(!(0, g.bG)([$.Ay], () => $.Ay.useReducedMotion));
    return (0, c.jsx)("div", {
        className: u()(tN.kL, i),
        ref: n,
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
                                    onClick: () => (0, en.openUserSettings)(ei.WebUserSettings.SUBSCRIPTIONS_PANEL),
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
            buttonVisibilityRef: n,
            userDiscountOffer: s,
            discountedPrice: a,
            premiumSubscription: l,
            analyticsLocations: r,
            headingTop: o,
            showPill: d,
            shouldShowReferralProgressBar: m,
            marketingBanner: x,
        } = e,
        { visibilityPercentageRef: h, visibilityPercentage: f } = ex(!(0, g.bG)([$.Ay], () => $.Ay.useReducedMotion)),
        p = x ?? (m ? (0, c.jsx)(e4, {}) : null);
    return (0, c.jsx)("div", {
        className: u()(tN.kL, tN.Eg, t),
        ref: n,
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
                                                    i.e(489361),
                                                    i.e(227853),
                                                    i.e(470126),
                                                    i.e(286615),
                                                    i.e(735042),
                                                    i.e(311541),
                                                    i.e(795854),
                                                    i.e(870088),
                                                    i.e(118995),
                                                    i.e(244289),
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
                                                    i.e(513677),
                                                    i.e(11301),
                                                    i.e(544571),
                                                    i.e(959880),
                                                    i.e(850947),
                                                    i.e(813451),
                                                    i.e(364827),
                                                    i.e(486137),
                                                    i.e(80421),
                                                    i.e(206027),
                                                    i.e(393471),
                                                    i.e(637492),
                                                    i.e(678157),
                                                    i.e(990067),
                                                    i.e(538513),
                                                    i.e(325047),
                                                    i.e(1078),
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
    let { className: t, isInReverseTrial: i, shouldShowReferralProgressBar: n } = e,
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
        g = (0, em.uF)(K.oW.MARKETING_PAGE_BANNER),
        x = null != r && r.status === ep.Dmq.CANCELED,
        h = null;
    if (null != g) {
        let { surface: e, id: t, promotionId: i, componentType: n } = g;
        h = (0, c.jsx)(ej.x, {
            componentId: t,
            componentType: n,
            promotionId: i,
            promotionBannerMarketingComponentFields: e,
        });
    }
    let f = (0, eu.V)(),
        p = (0, ed.O)(),
        b = (0, W.U9)(p, tT.pe.TIER_2) ? tT.pe.TIER_2 : void 0,
        j = null != r && r.status !== ep.Dmq.ACCOUNT_HOLD && r.hasAnyPremiumNitro,
        E = (0, et.A)(),
        C = E.isFractionalPremiumActive && !j && null == h && !l;
    if (i) return (0, c.jsx)(tI, { fpEndsAt: E.currentEntitlementEndsAt, className: t, buttonVisibilityRef: u });
    if (!x) {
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
            shouldShowReferralProgressBar: n,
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
              shouldShowReferralProgressBar: n,
              marketingBanner: h,
          })
        : (0, c.jsx)(tA, {
              className: t,
              headingTop: s,
              showPill: a,
              buttonVisibilityRef: u,
              shouldShowReferralProgressBar: n,
              marketingBanner: h,
          });
}
let [t_, ty] = (0, es.A)(),
    tP = function (e) {
        let { className: t, buttonVisibilityRef: i, userDiscountOffer: n, discountedPrice: s } = e,
            { analyticsLocations: a } = (0, A.Ay)(N.A.PREMIUM_MARKETING_HERO_CTA),
            l = (0, ec.ds)(),
            r = (0, er.QQ)(),
            d = (0, g.bG)([M.A], () => M.A.getPremiumTypeSubscription()),
            u = null != d && d.status === ep.Dmq.CANCELED && null != n,
            m = r && !u,
            x = e_.intl.string(e_.t.qYKftX),
            h = (0, eE.m)(),
            { fractionalState: f, endsAt: p } = (0, et.A)(),
            b = (0, ee.Ay)(p, ee.yE.CREDITS_ENDS_IN),
            j = f !== tT.xc.NONE && !l,
            E = eo.R.useConfig({ location: "nitro_home_credits_badge" }, { autoTrackExposure: j });
        j && (m = !0);
        let C = o.useMemo(() => {
                if (!j) return (0, c.jsx)(eb, { text: x });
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
            }, [j, x, b, E]),
            T = o.useMemo(
                () => ({
                    headingTop: C,
                    showPill: m,
                    shouldShowChurnVariant: u,
                    premiumSubscription: d,
                    userDiscountOffer: n,
                    discountedPrice: s,
                    buttonVisibilityRef: i,
                }),
                [C, m, u, d, n, s, i],
            );
        return (0, c.jsx)(A.f5, {
            value: a,
            children: (0, c.jsx)(t_.Provider, {
                value: T,
                children: (0, c.jsx)(tv, { className: t, isInReverseTrial: l, shouldShowReferralProgressBar: h }),
            }),
        });
    };
var tS = i(28863),
    tD = i(92551),
    tM = i(637706),
    tO = i(788883),
    tk = i(308588),
    tU = i(212245),
    tL = i(706778),
    tw = i(498470),
    tG = i(807098),
    tB = i(821874);
function tH(e) {
    let { component: t, featured: i = !1 } = e,
        { button: n, background: s, foreground: a, thirdPartyLogo: l } = t.surface,
        r = t.surface.description.trim(),
        { analyticsLocations: d } = (0, A.Ay)(N.A.PREMIUM_MARKETING_PERK_CARD),
        u = (0, tU.p)(),
        m = (0, tG.T)(s),
        g = null != m && "" !== m,
        x = (0, tG.T)(a, g),
        h = (0, tG.T)(l, g),
        f = (function (e) {
            if (null == e || e.buttonAction === tk.dz.UNSPECIFIED) return;
            let t = e.copy.trim();
            return "" !== t ? t : void 0;
        })(n),
        p = o.useMemo(
            () =>
                null != n
                    ? (0, tw.h3)({
                          buttonAction: n.buttonAction,
                          deeplinkSection: n.deeplinkSection,
                          applicationId: n.navigableStorefrontApplicationId?.value,
                          shopCollectionId: n.shopCollectionId?.value,
                          giftModalDestination: n.giftModalDestination,
                          analyticsLocations: d,
                          analyticsLocation: u.location,
                      })
                    : void 0,
            [u.location, d, n],
        );
    return (0, c.jsxs)(c.Fragment, {
        children: [
            (0, c.jsx)(tO.A, { componentType: t.componentType, componentId: t.id, promotionId: t.promotionId }),
            (0, c.jsx)(tL.S, {
                id: `nitro-perk-card-${t.id}`,
                title: t.surface.header.trim(),
                description: "" !== r ? r : void 0,
                caption: null != h && "" !== h ? (0, c.jsx)("img", { src: h, alt: "" }) : void 0,
                primaryAsset: x ?? void 0,
                backgroundAssetUrl: g ? m : void 0,
                ctaText: f,
                onCtaClick: null != f ? p : void 0,
                containerClassName: tB.Nr,
                featured: i,
            }),
        ],
    });
}
var tV = i(700556);
function tF(e) {
    let { id: t, sectionClassName: i, heading: n, beforeGrid: s, grid: a, gridClassName: l, afterGrid: r } = e,
        o = tB.Ui;
    return (0, c.jsxs)("div", {
        id: t,
        className: i,
        children: [
            n,
            s,
            null != a ? (0, c.jsx)("div", { className: u()(o, null != s && tV.Jx, l), children: a }) : null,
            r,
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
function tQ(e, t, i) {
    let n = [...e],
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
    for (let e of s) ((a = Math.min(Math.max(e.surface.position - 1, a + 1), n.length)), n.splice(a, 0, i(e)));
    return [
        ...n,
        ...t
            .filter((e) => {
                let { surface: t } = e;
                return 0 === t.position;
            })
            .map(i),
    ];
}
function t$() {
    var e;
    let t,
        i,
        n,
        s,
        a,
        l,
        r = (0, em.uF)(K.oW.NITRO_HOME_SECTION_HEADER),
        c =
            ((e = K.oW.NITRO_PERK_CARD),
            o.useEffect(() => {
                (0, tX.BE)();
            }, []),
            (t = (0, g.yK)([tY.A, tK.A], () =>
                tY.A.getActiveMarketingComponentsBySurfaceUnprioritized(e).filter((e) =>
                    (0, tq.A)(tY.A.getMarketingPromotionForEligibility(e.promotionId), tK.A),
                ),
            )),
            (i = (0, g.yK)([tY.A], () => t.map((e) => tY.A.getMarketingPromotionForEligibility(e.promotionId)), [t])),
            (n = o.useMemo(
                () => [...i.map((e) => e?.endDate.getTime() ?? null), ...t.map(tZ)].filter((e) => null != e),
                [t, i],
            )),
            (s = o.useCallback(() => tJ(n, Date.now()), [n])),
            (a = o.useCallback(
                (e) => {
                    let t;
                    return (
                        !(function i() {
                            let s = Date.now(),
                                a = tJ(n, s);
                            null == a ||
                                a - s >= em.Th ||
                                (t = setTimeout(() => {
                                    (i(), e());
                                }, a - s));
                        })(),
                        () => clearTimeout(t)
                    );
                },
                [n],
            )),
            (l = o.useSyncExternalStore(a, s, s)),
            o.useMemo(
                () =>
                    t.filter((e, t) => {
                        var n;
                        return ((n = i[t]), !(null != n && (null == l || n.endDate.getTime() < l)));
                    }),
                [t, i, l],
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
                            let { surface: i } = e;
                            return i.nitroHomeSection === tz.Vb.WHATS_NEW
                                ? tz.Vb.WHATS_NEW
                                : i.nitroHomeSection === tz.Vb.BANNER && t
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
var t0 = i(477106),
    t1 = i(762493);
function t2(e) {
    let { component: t } = e,
        i = (function (e) {
            if ("nitroHomeSectionHeader" !== e.properties.properties.oneofKind) return null;
            let { nitroHomeSectionHeader: t } = e.properties.properties,
                i = e.getFormatVariableValues(e_.intl.currentLocale),
                n = (0, tD.n)(t.header, i),
                s = (0, tD.n)(t.subheader, i),
                a = n.ok ? n.content.trim() : "",
                l = s.ok ? s.content.trim() : "";
            return "" === a && "" === l ? null : { header: a, subheader: l };
        })(t);
    if (null == i) return null;
    let { header: n, subheader: s } = i,
        a = (0, tM.C)(t.surface.helpArticle, "");
    return (0, c.jsxs)(Y.B, {
        gap: 8,
        className: tB.R_,
        children: [
            (0, c.jsx)(tO.A, { componentType: t.componentType, componentId: t.id, promotionId: t.promotionId }),
            "" !== n && (0, c.jsx)(eK.D, { variant: "nitro-sm", className: tV.U6, children: n }),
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
var t6 = i(820284),
    t8 = i(742589),
    t5 = i(392943),
    t7 = i(521440),
    t9 = i(603202),
    t4 = i(673992);
let ie = function () {
    return (0, c.jsx)(t6.A, {
        section: ep.JJy.NAVIGATION,
        children: (0, c.jsx)(t8.A, {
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
                                children: (0, c.jsx)(t5.A, { color: "currentColor" }),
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
var it = i(325499),
    ii = i(404598),
    is = i(885574),
    ia = i(993077),
    il = i(139286),
    ir = i(872725),
    ic = i(920050),
    io = i(51965),
    id = i(375776),
    iu = i(727811),
    im = i(222652),
    ig = i(351078),
    ix = i(934353);
function ih(e) {
    let { openRewardModal: t } = e,
        i = (0, im.z)();
    if (i.kind === im.N.SUBSCRIBE)
        return (0, c.jsxs)("div", {
            className: ix.R$,
            children: [
                (0, c.jsx)(eT.A, {
                    defaultTextOverride: i.text,
                    variantOverride: "overlay-primary",
                    size: "md",
                    subscriptionTier: tT.pe.TIER_2,
                }),
                (0, c.jsx)(J.$, { variant: "secondary", size: "md", text: e_.intl.string(e_.t.hvVgAZ), onClick: t }),
            ],
        });
    let n =
        i.claimStatus === iu.P.CLAIMED
            ? { text: e_.intl.string(ig.default.Plwzgf) }
            : { text: e_.intl.string(e_.t.hvVgAZ) };
    return (0, c.jsxs)(c.Fragment, {
        children: [
            (0, c.jsxs)("div", {
                className: ix.R$,
                children: [
                    (0, c.jsx)(io.A, {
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
                        ...n,
                        onClick: t,
                        disabled: i.requestInProgress,
                    }),
                ],
            }),
            i.claimStatus === iu.P.CLAIM_IN_PROGRESS &&
                (0, c.jsxs)("div", {
                    className: ix.ed,
                    children: [
                        (0, c.jsx)(is.CircleInformationIcon, { size: "xs", color: "var(--text-subtle)" }),
                        (0, c.jsx)(q.E, {
                            variant: "body-xs/medium",
                            color: "text-subtle",
                            children: e_.intl.string(ig.default.Fs74z9),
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
    let { analyticsLocations: n } = (0, A.Ay)(N.A.CROISSANT_PREMIUM_HERO_CARD),
        s = o.useCallback(() => {
            (0, X.mM)(async () => {
                let { default: e } = await Promise.all([i.e(878140), i.e(532203)]).then(i.bind(i, 15654));
                return (t) => (0, c.jsx)(e, { ...t, sourceAnalyticsLocations: n });
            });
        }, [n]);
    return (0, c.jsx)(eh.N, {
        theme: ep.NJ8.DARK,
        children: (e) =>
            (0, c.jsx)(A.f5, {
                value: n,
                children: (0, c.jsx)("div", {
                    className: u()(e, ix.kL),
                    children: (0, c.jsx)(ir.A, {
                        cardType: ia.s.CUSTOM,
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
                                            children: e_.intl.string(ig.default.RGT513),
                                        }),
                                        (0, c.jsx)(q.E, {
                                            variant: "body-md/normal",
                                            color: "text-strong",
                                            className: ix.h_,
                                            children: e_.intl.string(ig.default["+pTnsf"]),
                                        }),
                                        (0, c.jsx)(ih, { openRewardModal: s }),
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
let ib = () =>
    (0, c.jsxs)("div", {
        className: iN.X,
        children: [
            (0, c.jsx)("div", {
                className: iN.W,
                children: (0, c.jsx)(is.CircleInformationIcon, { size: "xxs", color: e$.A.colors.ICON_MUTED }),
            }),
            (0, c.jsx)(q.E, {
                variant: "body-xs/medium",
                color: "text-subtle",
                children: e_.intl.string(ig.default.Fs74z9),
            }),
        ],
    });
function ij(e) {
    let { className: t, containerClassName: i, glowing: n, featured: s = !1 } = e,
        a = (0, im.z)(),
        l = { isThirdPartyPerk: !0, subscriptionRequired: !0 },
        r =
            a.kind === im.N.SUBSCRIBE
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
        o = a.kind === im.N.DEFAULT && a.claimStatus === iu.P.CLAIM_IN_PROGRESS;
    return (0, c.jsx)(tL.S, {
        id: ic.XBOX_PREMIUM_PERK_CARD_ID,
        title: e_.intl.string(ig.default.UVL9tD),
        description: e_.intl.string(ig.default["I+IXr0"]),
        ...r,
        footerContent: o ? (0, c.jsx)(ib, {}) : void 0,
        className: t,
        containerClassName: i,
        glowing: n,
        featured: s,
        backgroundAssetUrl:
            "https://cdn.discordapp.com/assets/content/d4df72c6296aa03acfcacf6e63591b9ad917c4a12fa14aa726e6ce65e749a436.png",
        caption: (0, c.jsx)("img", { src: iA.A, alt: "Xbox Game Pass" }),
        blurTint: "#054B16",
        analyticsOptions: { thirdPartyPartner: "xbox" },
    });
}
function iE(e) {
    let { analyticsLocations: t } = (0, A.Ay)(N.A.CROISSANT_PREMIUM_PERK_CARD);
    return (0, c.jsx)(A.f5, { value: t, children: (0, c.jsx)(ij, { ...e }) });
}
var iC = i(744082),
    iT = i(607399),
    iI = i(945810);
let iR = (0, iI.mj)({
    name: "2026-12-3p-reward-countdown",
    kind: "user",
    defaultConfig: { enabled: !1 },
    variations: { 0: { enabled: !1 }, 1: { enabled: !0 } },
});
function iv(e) {
    let { enabled: t } = iR.useConfig({ location: e });
    return t && !iT.Fr && !iT.v1;
}
i(321073);
var i_ = i(770178),
    iy = i(773669),
    iP = i(82138),
    iS = i(92737),
    iD = i(971025),
    iM = i(736369);
function iO(e) {
    let { claimed: t, total: i, marketing: n, claimStateKnown: s } = e,
        [a] = o.useState(() => (Date.now(), 0)),
        [l, r] = o.useState(() => Date.now() + a),
        d = (0, g.bG)([iy.default], () => iy.default.locale);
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
    let { reset: m, ...x } = (0, iP.eJ)(l),
        h = (0, iP.Dq)(n ? 0 : t, i, m.getTime() - l),
        f = s && "urgent" === h,
        p = new Intl.DateTimeFormat("en-US", { timeZone: iP.KD, month: "long", day: "numeric" }).format(m),
        N = f
            ? e_.intl.string(iD.default.N1ue9B)
            : n
              ? e_.intl.string(iD.default["ZI3/4V"])
              : "partial" === h
                ? e_.intl.formatToPlainString(iD.default.XkVPkP, { remaining: i - t })
                : e_.intl.string("all" === h ? iD.default.nY6Gll : iD.default.K0hpzG),
        A = f
            ? e_.intl.string(n ? iD.default["jp+skS"] : iD.default.ypYkRB)
            : e_.intl.formatToPlainString(
                  n
                      ? iD.default["5JRw0/"]
                      : "all" === h
                        ? iD.default.BulGhQ
                        : "partial" === h
                          ? iD.default.uXDaNx
                          : iD.default["0dbqqw"],
                  { date: p },
              ),
        b = [
            { value: x.days, label: e_.intl.string(iD.default["7HbJxq"]) },
            { value: x.hours, label: e_.intl.string(iD.default.Vqu7Hp) },
            { value: x.minutes, label: e_.intl.string(iD.default.IVAszG) },
            { value: x.seconds, label: e_.intl.string(iD.default["+C16Sq"]) },
        ],
        j = o.useMemo(() => new Intl.NumberFormat(d), [d]);
    return (0, c.jsxs)("div", {
        className: iM.wx,
        children: [
            (0, c.jsxs)("div", {
                role: "status",
                className: iM.C,
                children: [
                    (0, c.jsx)(eK.D, {
                        id: n || !s ? void 0 : iS.X,
                        className: iM.R_,
                        variant: "heading-xl/semibold",
                        children: s ? N : e_.intl.string(e_.t["h/uBCR"]),
                    }),
                    s && (0, c.jsx)(q.E, { variant: "body-md/normal", children: A }),
                ],
            }),
            (0, c.jsx)("div", {
                className: u()(iM.pm, f && iM.Uo),
                children: (0, c.jsx)("div", {
                    role: "timer",
                    "aria-live": "off",
                    className: iM.s$,
                    children: b.map((e) => {
                        let { value: t, label: i } = e;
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
                                    (0, c.jsx)(q.E, { variant: "body-xs/normal", color: "none", children: i }),
                                ],
                            },
                            i,
                        );
                    }),
                }),
            }),
        ],
    });
}
function ik(e) {
    let { cards: t, marketing: i = !1, glowingPerkId: n, gridClassName: s, claimStateKnown: a = !0 } = e,
        l = t.filter((e) => null != e);
    if (0 === l.length) return null;
    let r = l.filter((e) => !0 === e.claimed).length;
    return (0, c.jsx)(ez.F, {
        children: (0, c.jsxs)("div", {
            className: u()(iM.uW, i && iM.Hc),
            children: [
                (0, c.jsx)(iO, { claimed: r, total: l.length, marketing: i, claimStateKnown: a }),
                (0, c.jsx)("div", {
                    className: s ?? iM.kR,
                    children: l.map((e) =>
                        (0, c.jsx)(tL.S, { ...e, containerClassName: iM.Nr, glowing: n === e.id }, e.id),
                    ),
                }),
            ],
        }),
    });
}
var iU = i(530047);
let iL =
    "https://cdn.discordapp.com/assets/content/6936886d1c55035bd3f56b7594d80dd08e7d3e859be8630f3ef667b338a1dd78.webp";
function iw(e) {
    let {
            sectionId: t,
            campaignCards: i,
            partnerCards: n,
            monthlyRewardsReady: s,
            youtubeCard: a,
            codeBlurpleCard: l,
            xboxEnabled: r,
            glowingPerkId: d,
        } = e,
        m = o.useRef(null),
        [g, x] = o.useState(3),
        h = o.useCallback(() => {
            if (null == m.current) return;
            let e = Number(getComputedStyle(m.current).getPropertyValue("--custom-nitro-reward-columns"));
            x(1 === e || 2 === e ? e : 3);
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
                        backgroundAssetUrl: t && e === a ? iL : e.backgroundAssetUrl,
                        containerClassName: tB.Nr,
                        glowing: d === e.id,
                        autoClickCta: e === a && d === e.id,
                    }),
            });
    }
    (N(a),
        r &&
            p.push({
                id: ic.XBOX_PREMIUM_PERK_CARD_ID,
                render: (e) =>
                    (0, c.jsx)(iE, {
                        featured: e,
                        containerClassName: tB.Nr,
                        glowing: d === ic.XBOX_PREMIUM_PERK_CARD_ID,
                    }),
            }),
        N(l));
    let A = tQ(p, i, (e) => ({
            id: `nitro-perk-card-${e.id}`,
            render: (t) => (0, c.jsx)(tH, { component: e, featured: t }),
        })),
        b = n.some((e) => null != e),
        j = A.length > 0;
    if (((0, i_.g)(m, h, [j], { enabled: j }), 0 === A.length && !b)) return null;
    let E = (function (e) {
            let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 3;
            if (3 === t && 4 === e) return [2, 2];
            let i = [];
            for (let n = e; n > 0; n -= t) i.push(Math.min(n, t));
            return i;
        })(A.length, g).flatMap((e) => Array.from({ length: e }, () => e)),
        C = A.map((e, t) => {
            let { id: i, render: n } = e,
                s = E[t];
            return (0, c.jsx)(
                "li",
                {
                    className: u()(iU.CZ, { [iU.Ij]: 1 === s, [iU.U]: 2 === s, [iU.EX]: 3 === s }),
                    children: n(3 === g && s < 3),
                },
                i,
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
        beforeGrid: C.length > 0 ? (0, c.jsx)("ul", { ref: f, className: iU.l5, children: C }) : null,
        grid: null,
        afterGrid: b
            ? (0, c.jsx)("div", {
                  className: C.length > 0 ? tV.Jx : void 0,
                  children: (0, c.jsx)(ik, { cards: n, claimStateKnown: s, glowingPerkId: d, gridClassName: tB.Ui }),
              })
            : null,
    });
}
var iG = i(517846),
    iB = i(669700),
    iH = i(398523),
    iV = i(881373),
    iF = i(555393),
    iW = i(852218),
    iz = i(52530),
    iK = i(116420),
    iX = i(824614),
    iY = i(612413);
i(675772);
var iq = i(390312),
    iZ = i(465784),
    iJ = i(105442),
    iQ = i(149889),
    i$ = i(220120),
    i0 = i(45116),
    i1 = i(679502);
function i2() {
    let e,
        t,
        { monthlyRewards: i = !1, isMarketing: n = !1 } =
            arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
        { analyticsLocations: s } = (0, A.Ay)(N.A.PREMIUM_MARKETING_PERK_CARD),
        { analyticsLocations: a } = (0, A.Ay)(N.A.PREMIUM_MONTHLY_REWARDS),
        l = n ? { autoTrackExposure: !1 } : void 0,
        r = ((e = (0, iz.eh)(l)), (t = (0, iz.fR)(l)), null != e ? e : t),
        {
            rewards: d,
            ready: u,
            failed: m,
        } = (function (e) {
            let { requiresClaimedCodes: t = !0 } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                [i] = o.useState(Date.now),
                n = (0, iF.N)(),
                {
                    available: s,
                    codes: a,
                    codesFailed: l,
                    promotionsFailed: r,
                    lastFetched: c,
                } = (0, g.cf)([tY.A], () => ({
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
            let d = o.useMemo(() => (0, iP.gJ)(Object.values(s ?? {}), t ? (a ?? []) : [], c ?? i), [s, a, c, i, t]),
                u = e && null != s && (!t || (null != n && null != a));
            return { rewards: d, ready: u, failed: e && !u && ((null == s && r) || (t && null == a && l)) };
        })(i, { requiresClaimedCodes: !n }),
        x = i && u,
        h = x ? a : s,
        f = (0, iV.YS)({ location: "useWhatsNewPerkCards" }, l).functionalityEnabled,
        p = iH.A.useConfig({ location: "PremiumWhatsNewSection" }, l).enabled,
        b = (0, iY.m)({ location: "useThirdPartyPartnerPerkCards" }, l),
        { enabled: j } = iK.A.useConfig({ location: "useThirdPartyPartnerPerkCards" }, l),
        E = (0, g.bG)([tY.A], () => tY.A.getPromotionsByPartner(iW.uV).recurring.length > 0),
        C = (0, iF.N)(),
        T = !n && null === C,
        { currentDate: I, nDaysInMonth: R } = (0, o.useMemo)(() => {
            let e = new Date();
            return { currentDate: e, nDaysInMonth: new Date(e.getFullYear(), e.getMonth() + 1, 0).getDate() };
        }, []);
    return (0, o.useMemo)(() => {
        let e = f
                ? {
                      id: ic.LOGITECH_3PP_CARD_ID,
                      title: e_.intl.string(iZ.default.OlObRa),
                      description: e_.intl.format(iZ.default.ZGOJ8R, {
                          discountPercent: 30,
                          termsUrl: ea.A.getArticleURL(ep.MVz.LOGITECH_PROMOTION),
                      }),
                      subscriptionRequired: !0,
                      isThirdPartyPerk: !0,
                      progress: I.getDate() / R,
                      ctaText: e_.intl.string(e_.t.w7s5Qr),
                      onCtaClick: () =>
                          (0, iX.P)({
                              partnerIds: [iW.XY],
                              showAllPartnerCodes: x,
                              title: e_.intl.string(iZ.default["2I7nK+"]),
                              subtitle: e_.intl.format(iZ.default.W8jOD0, {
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
                      analyticsOptions: { thirdPartyPartner: iW.XY },
                      ctaDisabled: T,
                      ctaLoading: T,
                  }
                : null,
            t = p
                ? {
                      id: ic.RECURRING_3P_PROMOTIONS_CARD_ID,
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
                          (0, iX.P)({
                              partnerIds: [iW.KS],
                              showAllPartnerCodes: x,
                              title: e_.intl.string(e_.t["7ioAjs"]),
                              subtitle: e_.intl.format(e_.t.LOYRxB, {
                                  helpCenterLink: ea.A.getArticleURL(ep.MVz.RECURRING_PROMOTION),
                              }),
                              analyticsLocations: h,
                          }),
                      blurTint: "#2E213D",
                      analyticsOptions: { thirdPartyPartner: iW.KS },
                      ctaDisabled: T,
                      ctaLoading: T,
                  }
                : null,
            n = b
                ? {
                      id: ic.YOUTUBE_3PP_CARD_ID,
                      title: e_.intl.string(i$.default["BdIVB+"]),
                      description: e_.intl.format(i$.default["cCl3+a"], {
                          discountPercentage: 20,
                          months: 6,
                          helpCenterUrl: ea.A.getArticleURL(ep.MVz.YOUTUBE_PROMOTION),
                      }),
                      isThirdPartyPerk: !0,
                      subscriptionRequired: !0,
                      backgroundAssetUrl:
                          "https://cdn.discordapp.com/assets/content/e07fd53d33f374f567964ff5b7843f09bc6943288891cfed6e573df04ba9741c.webp",
                      blurTint: "#18181C",
                      caption: (0, c.jsx)("img", { src: i1.A, alt: "YouTube Premium" }),
                      ctaText: e_.intl.string(iq.default.fcopjf),
                      onCtaClick: () =>
                          (0, iX.P)({
                              partnerIds: [iW.NC],
                              analyticsLocations: s,
                              title: e_.intl.string(i$.default.TDZUui),
                              subtitle: e_.intl.format(i$.default.dueYf1, {
                                  helpCenterUrl: ea.A.getArticleURL(ep.MVz.YOUTUBE_PROMOTION),
                              }),
                              onClose: () => {
                                  iB.Ay.fireSurveyAction(iG.w.YOUTUBE_3PP_MODAL_DISMISSED);
                              },
                          }),
                      analyticsOptions: { thirdPartyPartner: iW.NC },
                      ctaDisabled: T,
                      ctaLoading: T,
                  }
                : null,
            a =
                j && (E || (x && d.has(iW.uV)))
                    ? {
                          id: ic.VOICEMOD_3PP_CARD_ID,
                          title: e_.intl.string(iQ.default.pkGxhZ),
                          description: e_.intl.string(iQ.default.Gspm9q),
                          pillText: e_.intl.string(e_.t.y2b7CA),
                          subscriptionRequired: !0,
                          isThirdPartyPerk: !0,
                          caption: (0, c.jsx)("img", { src: i0.A, alt: "Voicemod" }),
                          backgroundAssetUrl:
                              "https://cdn.discordapp.com/assets/content/23ff9f25ac6efd389d67344c19a24180cdaee8313c2ac6a04c308333fb5a280c.png",
                          blurTint: "#1C163A",
                          progress: I.getDate() / R,
                          ctaText: e_.intl.string(iJ.default.vlafDc),
                          onCtaClick: () =>
                              (0, iX.P)({
                                  partnerIds: [iW.uV],
                                  showAllPartnerCodes: x,
                                  title: e_.intl.string(iQ.default.AX5oOl),
                                  subtitle: e_.intl.format(iJ.default.fqtaGq, {
                                      termsUrl: ea.A.getArticleURL(ep.MVz.VOICEMOD_PROMOTION),
                                  }),
                                  analyticsLocations: h,
                              }),
                          analyticsOptions: { thirdPartyPartner: iW.uV },
                          ctaDisabled: T,
                          ctaLoading: T,
                      }
                    : null;
        function l(e, t) {
            if (!i) return e;
            if (!u) return m ? e : null;
            let n = d.get(t);
            return null == n || null == e
                ? null
                : {
                      ...e,
                      monthlyReward: !0,
                      claimed: n.claimed,
                      analyticsOptions: { ...e.analyticsOptions, ctaCardType: e.id, subscribeAnalyticsLocations: h },
                      isThirdPartyPerk: !n.claimed,
                      subscriptionRequired: !n.claimed,
                      pillText: e_.intl.string(n.claimed ? iD.default.pWMC44 : iD.default.gsswlV),
                      ctaText: e_.intl.string(n.claimed ? iD.default.iZkf0w : iD.default.HBCTW8),
                      ctaVariant: n.claimed ? "primary" : e.ctaVariant,
                      progress: void 0,
                  };
        }
        return {
            logitechCard: l(e, iW.XY),
            steelseriesCard: l(t, iW.KS),
            youtubeCard: n,
            voicemodCard: l(a, iW.uV),
            codeBlurpleCard: r,
            monthlyRewardsReady: u,
        };
    }, [r, x, i, m, h, u, d, s, I, f, R, p, b, j, E, T]);
}
let i3 = "xgpp";
function i6(e) {
    let { card: t, backgroundAssetUrl: i, blurTint: n, glowing: s, autoClickCta: a } = e;
    return (0, c.jsx)("div", {
        className: tV.JE,
        children: (0, c.jsx)(tL.S, {
            ...t,
            backgroundAssetUrl: i,
            blurTint: n ?? void 0,
            pillText: void 0,
            featured: !0,
            glowing: s,
            autoClickCta: a,
        }),
    });
}
function i8(e) {
    let { glowingSectionId: t, glowingPerkId: i } = e,
        n = iv("nitro_rewards_section"),
        { rewardsCards: s } = t$(),
        a = (0, it.b)("premium_subscriber_home_rewards");
    (0, iC.A)(tT.tv);
    let {
            logitechCard: l,
            steelseriesCard: r,
            youtubeCard: d,
            voicemodCard: m,
            codeBlurpleCard: g,
            monthlyRewardsReady: x,
        } = i2({ monthlyRewards: n }),
        h = [m, l, r];
    if (n)
        return (0, c.jsx)(iw, {
            sectionId: i3,
            campaignCards: s,
            partnerCards: h,
            monthlyRewardsReady: x,
            youtubeCard: d,
            codeBlurpleCard: g,
            xboxEnabled: a,
            glowingPerkId: i,
        });
    let f = null != d ? { card: d, backgroundAssetUrl: iL, blurTint: "#3E000C" } : null,
        p = null != f ? f.card.id : null,
        N = a && null == f,
        A = s.length > 0 || a || null != l || null != r || null != g || (null != d && d.id !== p) || null != m,
        b = tQ(
            [
                null != m && (0, c.jsx)(tL.S, { ...m, containerClassName: tB.Nr, glowing: i === m.id }, m.id),
                null != g && (0, c.jsx)(tL.S, { ...g, containerClassName: tB.Nr, glowing: i === g.id }, g.id),
                null != d &&
                    d.id !== p &&
                    (0, c.jsx)(
                        tL.S,
                        { ...d, containerClassName: tB.Nr, glowing: i === d.id, autoClickCta: i === d.id },
                        d.id,
                    ),
                a &&
                    (0, c.jsx)(
                        iE,
                        { containerClassName: tB.Nr, glowing: i === ic.XBOX_PREMIUM_PERK_CARD_ID },
                        ic.XBOX_PREMIUM_PERK_CARD_ID,
                    ),
                null != l && (0, c.jsx)(tL.S, { ...l, containerClassName: tB.Nr, glowing: i === l.id }, l.id),
                null != r && (0, c.jsx)(tL.S, { ...r, containerClassName: tB.Nr, glowing: i === r.id }, r.id),
            ].filter(o.isValidElement),
            s,
            (e) => (0, c.jsx)(tH, { component: e }, e.id),
        ),
        j = null;
    return (null != f
        ? (j = (0, c.jsx)(i6, {
              card: f.card,
              backgroundAssetUrl: f.backgroundAssetUrl,
              blurTint: f.blurTint,
              glowing: t === i3 || i === f.card.id,
              autoClickCta: i === f.card.id,
          }))
        : N && (j = (0, c.jsx)("div", { className: tV.JE, children: (0, c.jsx)(ip, { glowing: t === i3 }) })),
    null != j || A)
        ? (0, c.jsx)(tF, {
              id: i3,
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
var i5 = i(313133),
    i7 = i(67423);
let i9 = function (e) {
    let { isVisible: t, premiumSubscription: n, churnDiscountOffer: s, discountedPrice: a } = e,
        { analyticsLocations: l } = (0, A.Ay)(N.A.CHURN_DISCOUNT_PERSISTENT_CTA),
        r = (0, tn.z)({
            transform: t ? "translateY(-100%)" : "translateY(0%)",
            opacity: +!!t,
            config: { tension: 120, friction: 12 },
        });
    return (0, c.jsx)(ti.animated.div, {
        className: u()(i5.iE, { [i5.q4]: !t }),
        style: r,
        children: (0, c.jsxs)("div", {
            className: i5.iJ,
            children: [
                (0, c.jsx)("img", { alt: "", src: i7, className: i5.oU }),
                (0, c.jsxs)("div", {
                    className: i5.iQ,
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
                                i.e(489361),
                                i.e(227853),
                                i.e(470126),
                                i.e(286615),
                                i.e(735042),
                                i.e(311541),
                                i.e(795854),
                                i.e(870088),
                                i.e(118995),
                                i.e(244289),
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
                                i.e(513677),
                                i.e(11301),
                                i.e(544571),
                                i.e(959880),
                                i.e(850947),
                                i.e(813451),
                                i.e(364827),
                                i.e(486137),
                                i.e(80421),
                                i.e(206027),
                                i.e(393471),
                                i.e(637492),
                                i.e(678157),
                                i.e(990067),
                                i.e(538513),
                                i.e(325047),
                                i.e(1078),
                                i.e(594161),
                                i.e(435432),
                                i.e(492618),
                                i.e(80347),
                                i.e(52513),
                            ]).then(i.bind(i, 336888));
                            return (t) =>
                                (0, c.jsx)(e, {
                                    ...t,
                                    premiumSubscription: n,
                                    analyticsLocations: l,
                                    initialStep: eS.g.CONFIRM_DISCOUNT,
                                });
                        }),
                }),
            ],
        }),
    });
};
var i4 = i(761508),
    ne = i(151869),
    nt = i(62617),
    ni = i(387103);
function nn(e) {
    let { alt: t, ariaLabel: i, ariaHidden: n, role: s, width: a, height: l, className: r, style: d } = e,
        u = o.useMemo(
            () => (0, nt.H)({ width: a, height: l, intrinsicWidth: 288, intrinsicHeight: 192, style: d }),
            [a, l, d],
        );
    return (0, c.jsx)("img", {
        style: u,
        src: ni.A,
        className: (0, nt.Z)(r),
        alt: t,
        "aria-label": i,
        "aria-hidden": n,
        role: s ?? "img",
    });
}
nn.asset = { kind: "illustration", width: 288, height: 192 };
let ns =
    "https://cdn.discordapp.com/assets/content/a89ff8a07704142beff857453a6c8aa15400cf711f8fe3cbbfa7ff4f0b2a334f.svg";
function na(e) {
    let { alt: t, ariaLabel: i, ariaHidden: n, role: s, width: a, height: l, className: r, style: d } = e,
        u = o.useMemo(
            () => (0, nt.H)({ width: a, height: l, intrinsicWidth: 288, intrinsicHeight: 162, style: d }),
            [a, l, d],
        );
    return (0, c.jsx)("img", {
        style: u,
        src: ns,
        className: (0, nt.Z)(r),
        alt: t,
        "aria-label": i,
        "aria-hidden": n,
        role: s ?? "img",
    });
}
na.asset = { kind: "illustration", width: 288, height: 162 };
var nl = i(93712);
function nr(e) {
    let { alt: t, ariaLabel: i, ariaHidden: n, role: s, width: a, height: l, className: r, style: d } = e,
        u = o.useMemo(
            () => (0, nt.H)({ width: a, height: l, intrinsicWidth: 288, intrinsicHeight: 192, style: d }),
            [a, l, d],
        );
    return (0, c.jsx)("img", {
        style: u,
        src: nl.A,
        className: (0, nt.Z)(r),
        alt: t,
        "aria-label": i,
        "aria-hidden": n,
        role: s ?? "img",
    });
}
nr.asset = { kind: "illustration", width: 288, height: 192 };
var nc = i(954952),
    no = i(78211);
function nd(e) {
    let { alt: t, ariaLabel: i, ariaHidden: n, role: s, width: a, height: l, className: r, style: d } = e,
        u = o.useMemo(
            () => (0, nt.H)({ width: a, height: l, intrinsicWidth: 288, intrinsicHeight: 162, style: d }),
            [a, l, d],
        );
    return (0, c.jsx)("img", {
        style: u,
        src: "https://cdn.discordapp.com/assets/content/2d617cf5c40353ca4ec6ac76e1a48f6781439c18db06b8cfab0f194358abe555.svg",
        className: (0, nt.Z)(r),
        alt: t,
        "aria-label": i,
        "aria-hidden": n,
        role: s ?? "img",
    });
}
nd.asset = { kind: "illustration", width: 288, height: 162 };
var nu = i(95278);
function nm(e) {
    let { alt: t, ariaLabel: i, ariaHidden: n, role: s, width: a, height: l, className: r, style: d } = e,
        u = o.useMemo(
            () => (0, nt.H)({ width: a, height: l, intrinsicWidth: 288, intrinsicHeight: 162, style: d }),
            [a, l, d],
        );
    return (0, c.jsx)("img", {
        style: u,
        src: "https://cdn.discordapp.com/assets/content/8a9a80f2b924da025612a160c7dc74c5e0fe675a90e3424737e6c5927739a6d0.svg",
        className: (0, nt.Z)(r),
        alt: t,
        "aria-label": i,
        "aria-hidden": n,
        role: s ?? "img",
    });
}
function ng(e) {
    let { alt: t, ariaLabel: i, ariaHidden: n, role: s, width: a, height: l, className: r, style: d } = e,
        u = o.useMemo(
            () => (0, nt.H)({ width: a, height: l, intrinsicWidth: 288, intrinsicHeight: 162, style: d }),
            [a, l, d],
        );
    return (0, c.jsx)("img", {
        style: u,
        src: "https://cdn.discordapp.com/assets/content/3ba8fce33a4733cdbadc10ac378d1b5523b0c0961e7edc74372c159e3009727f.svg",
        className: (0, nt.Z)(r),
        alt: t,
        "aria-label": i,
        "aria-hidden": n,
        role: s ?? "img",
    });
}
((nm.asset = { kind: "illustration", width: 288, height: 162 }),
    (ng.asset = { kind: "illustration", width: 288, height: 162 }));
var nx = i(996682);
function nh(e) {
    let { color: t = e$.A.colors.ICON_STRONG, "aria-label": i, "aria-hidden": n, role: s, width: a, height: l } = e,
        r = o.useMemo(() => (0, nt.H)({ width: a, height: l, intrinsicWidth: 100, intrinsicHeight: 80 }), [a, l]);
    return (0, c.jsxs)("svg", {
        ...(0, nx.A)({ "aria-label": i, "aria-hidden": n, role: s }),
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
function nf(e) {
    let { alt: t, ariaLabel: i, ariaHidden: n, role: s, width: a, height: l, className: r, style: d } = e,
        u = o.useMemo(
            () => (0, nt.H)({ width: a, height: l, intrinsicWidth: 288, intrinsicHeight: 162, style: d }),
            [a, l, d],
        );
    return (0, c.jsx)("img", {
        style: u,
        src: "https://cdn.discordapp.com/assets/content/1314d17fb23c01337cac4bfdaaff48c5e6ac1f515b0647f0964922b988f095c1.svg",
        className: (0, nt.Z)(r),
        alt: t,
        "aria-label": i,
        "aria-hidden": n,
        role: s ?? "img",
    });
}
nf.asset = { kind: "illustration", width: 288, height: 162 };
var np = i(78701);
function nN(e) {
    let { alt: t, ariaLabel: i, ariaHidden: n, role: s, width: a, height: l, className: r, style: d } = e,
        u = o.useMemo(
            () => (0, nt.H)({ width: a, height: l, intrinsicWidth: 288, intrinsicHeight: 192, style: d }),
            [a, l, d],
        );
    return (0, c.jsx)("img", {
        style: u,
        src: np.A,
        className: (0, nt.Z)(r),
        alt: t,
        "aria-label": i,
        "aria-hidden": n,
        role: s ?? "img",
    });
}
nN.asset = { kind: "illustration", width: 288, height: 192 };
var nA = i(462887),
    nb = i(736653),
    nj = i(462463),
    nE = i(219882),
    nC = i(105909),
    nT = i(208223),
    nI = i(731738),
    nR = i(913379),
    nv = i(403362),
    n_ = i(286348),
    ny = i(923079),
    nP = i(141752),
    nS = (((l = {}).WHATS_NEW = "whats_new"), (l.FAVORITES = "favorites"), l),
    nD = i(696292),
    nM = i(914313),
    nO = i(321538),
    nk = i(892227),
    nU = i(81466),
    nL = i(612698),
    nw = i(749012);
let nG = function () {
    let { passesGeneralUIInvariant: e, programReward: t } = (0, B.F)();
    if (!e || null == t) return null;
    let i =
        null != t.next_reward_date && "" !== t.next_reward_date
            ? Math.max(1, (0, nk.default)(new Date(t.next_reward_date), new Date()))
            : null;
    return (0, c.jsxs)("div", {
        className: nw.kL,
        children: [
            null != i &&
                (0, c.jsxs)("div", {
                    className: nw.nM,
                    children: [
                        (0, c.jsxs)("div", {
                            className: nw.Pf,
                            children: [
                                (0, c.jsx)(nU.CalendarIcon, { size: "sm", color: e$.A.colors.TEXT_DEFAULT }),
                                (0, c.jsx)(q.E, {
                                    variant: "body-sm/medium",
                                    color: "text-default",
                                    children: e_.intl.string(nL.default.H2M13c),
                                }),
                            ],
                        }),
                        (0, c.jsx)(q.E, {
                            variant: "body-sm/medium",
                            color: "text-default",
                            children: e_.intl.format(nL.default.xedPIb, { days: i }),
                        }),
                    ],
                }),
            null != i && t.total_rewarded_from_program > 0 && (0, c.jsx)("div", { className: nw.yF }),
            t.total_rewarded_from_program > 0 &&
                (0, c.jsxs)("div", {
                    className: nw.nM,
                    children: [
                        (0, c.jsxs)("div", {
                            className: nw.Pf,
                            children: [
                                (0, c.jsx)(eQ.OrbsIcon, { size: "sm", color: e$.A.colors.TEXT_DEFAULT }),
                                (0, c.jsx)(q.E, {
                                    variant: "body-sm/medium",
                                    color: "text-default",
                                    children: e_.intl.string(nL.default.F7Bhsg),
                                }),
                            ],
                        }),
                        (0, c.jsx)(q.E, {
                            variant: "body-sm/medium",
                            color: "text-default",
                            children: e_.intl.format(nL.default.UDwsvL, { orbsCount: t.total_rewarded_from_program }),
                        }),
                    ],
                }),
        ],
    });
};
var nB = i(577090),
    nH = i(799544);
function nV(e) {
    var t;
    let i,
        n,
        s,
        a,
        l,
        r,
        { shouldShowBonusOrbsUX: d, multiplier: m } = (0, nM.lk)(nB.rE.NITRO_HOME_MARKETING),
        { isEligible: x, programReward: h } = (0, B.F)();
    return {
        nitroOrbsRewardsCard:
            ((t = (0, o.useMemo)(
                () =>
                    !x || null == h || null == h.reward_amount || h.reward_amount <= 0
                        ? null
                        : {
                              id: ic.NITRO_ORBS_REWARDS_CARD_ID,
                              title: e_.intl.string(nL.default.hx5AFp),
                              description: e_.intl.format(nL.default.wq3CF2, { orbsCount: h.reward_amount }),
                              primaryAsset: "/assets/8f530451dce1ccc0.svg",
                              primaryAssetClassName: u()(nH.lH, nH.yK),
                              footerContent: (0, c.jsx)(nG, {}),
                              ctaText: e_.intl.string(nL.default.BxjHiu),
                              onCtaClick: () => (0, y.pX)(ep.BVt.COLLECTIBLES_SHOP_WITH_TAB(e7.G2.ORBS)),
                          },
                [x, h],
            )),
            (i = (0, ny.A)({ location: "useNorbsNitroOrbsRewardsCard" })),
            (n = (0, g.bG)([S.default], () => S.default.getCurrentUser())),
            (s = n?.perks != null),
            (l = null != (a = n?.premiumType) ? String(a) : "none"),
            (r = null != t),
            (0, o.useEffect)(() => {
                r &&
                    null != e &&
                    nR.A.increment({
                        name: nI.K.NORBS_NITRO_ORBS_CARD_STATE,
                        tags: [`experience:${i}`, `surface:${e}`, `perks_loaded:${s}`, `premium_tier:${l}`],
                    });
            }, [r, e, i, s, l]),
            (0, o.useMemo)(() => {
                if (null == t) return null;
                switch (i) {
                    case ny.m.DEFAULT:
                        return t;
                    case ny.m.DEPRECATED_XBOX:
                    case ny.m.REMOVED:
                    case ny.m.REMOVED_XBOX:
                        return null;
                    case ny.m.DEPRECATED:
                        return {
                            ...t,
                            title: e_.intl.string(nP.default.LG4Fft),
                            description: e_.intl.format(nP.default["69NJ0X"], { date: n_.Ds }),
                            pillText: e_.intl.formatToPlainString(e_.t["7D8r4F"], {
                                expiryDate: n_.Ds.toLocaleDateString(e_.intl.currentLocale, {
                                    month: "short",
                                    day: "numeric",
                                }),
                            }),
                            footerContent: void 0,
                        };
                    default:
                        return (0, nv.xb)(i);
                }
            }, [t, i])),
        questOrbMultiplierCard: (0, o.useMemo)(
            () =>
                d
                    ? {
                          id: ic.QUEST_ORB_MULTIPLIER_CARD_ID,
                          title: e_.intl.string(e_.t.Csf5Ol),
                          description: e_.intl.format(e_.t.NpUfej, { bonusOrbMultiplier: m }),
                          primaryAsset:
                              "https://cdn.discordapp.com/assets/content/6a45cf480a4894d29a155fbc23df4dca701a69e7f09227ef964a61bdb6e5833a.png",
                          ctaText: e_.intl.string(e_.t.jVcuVY),
                          onCtaClick: () => (0, nO.mA)({ fromContent: nD.u.NITRO_HOME_PERK_CARD }),
                          primaryAssetClassName: nH.Nf,
                      }
                    : null,
            [d, m],
        ),
    };
}
var nF = i(793943),
    nW = i(169099),
    nz = i(506988),
    nK = i(590202),
    nX = i(332560),
    nY = i(62234),
    nq = i(324061),
    nZ = i(879390),
    nJ = i(804564),
    nQ = i(818349),
    n$ = i(419490),
    n0 = i(424739),
    n1 = i(572164),
    n2 = i(271597),
    n3 = i(815460),
    n6 = i(464132),
    n8 = i(984951),
    n5 = i(757036),
    n7 = i(84302),
    n9 = i(158613),
    n4 = i(318286),
    se = i(869649),
    st = i(199760),
    si = i(70283),
    sn = i(861304),
    ss = i(470739),
    sa = i(655752),
    sl = i(764231),
    sr = i(627380),
    sc = i(814014),
    so = i(714206);
let sd =
        "https://cdn.discordapp.com/assets/content/cd580e29aa6ad4aa731dba64c23331d6bc556ad2e236ec1b5781206f6e71cb50.svg",
    su =
        "https://cdn.discordapp.com/assets/content/7bb191dd09571f8910a367c7cf35b500ea7b64dde29309c7c74831cc16b1dc1d.png",
    sm =
        "https://cdn.discordapp.com/assets/content/c0c412ad58e2520901e2cb967308eb432d0b349b3b5f54b14f141e12b80f7d42.svg";
function sg() {
    let e,
        t,
        i,
        n,
        s,
        a,
        l,
        r,
        d,
        m,
        x,
        h,
        f,
        p,
        b,
        { shouldCountOrbsCardState: j = !0 } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
        { analyticsLocations: E } = (0, A.Ay)(N.A.PREMIUM_MARKETING_PERK_CARD),
        C = (0, nj.A)({ analyticsLocations: E }),
        T = (0, nj.A)({ analyticsLocations: E, shouldOpenDisplayNameStyles: !0 }),
        I = (0, o.useCallback)(() => {
            (0, en.openUserSettings)(ei.WebUserSettings.APPEARANCE_IN_APP_ICON_CATEGORY);
        }, []),
        R =
            ((e = (0, g.bG)([S.default], () => S.default.getCurrentUser())),
            (t = e?.isFractionalPremiumWithNoStandardSub() ?? !1),
            (i = (0, nC.$F)()),
            (n = (0, nC.Xb)()),
            (s = i?.status === nC.Wo.UPCOMING || t),
            (a = i?.status === nC.Wo.WITHHELD),
            (l = s || a),
            (r = (0, nT.N)(i?.id)),
            (d = (function () {
                let e = (0, nC.$F)(),
                    t = (0, sa.P)(),
                    i = (0, nC.Xb)();
                if (null == e || null == t || null == i || e.status === nC.Wo.WITHHELD) return null;
                let n = eR()(),
                    s = eR()(i),
                    a = t.tenureReqNumMonths,
                    l = s.clone(),
                    r = s.clone().add(a, "months").diff(l);
                return Math.max(0, Math.min(1, (n.diff(l) - 864e5) / r));
            })()),
            (m = (0, g.bG)([$.Ay], () => $.Ay.useReducedMotion) && !l),
            (x = (0, sr.t)()),
            (h = (0, sa.P)()),
            (0, o.useMemo)(() => {
                let e,
                    s = null != h ? e_.intl.string(h.nameUnformattedNitro) : void 0;
                null == i
                    ? t && (e = (0, sl.T)(tT.Ac.PREMIUM_TENURE_1_MONTH, 1) ?? void 0)
                    : (e =
                          i.status === nC.Wo.UPCOMING
                              ? e_.intl.formatToPlainString(e_.t.a1eKDi, { days: x?.days ?? 0 })
                              : i.status === nC.Wo.WITHHELD
                                ? ((0, sl.T)(i.id, i.tenureReqNumMonths) ?? void 0)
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
                                  })(x, s) ??
                                  (0, sl.T)(i.id, i.tenureReqNumMonths) ??
                                  void 0));
                let a = null;
                return (
                    null != r ? (a = l || m ? r.standard : r.ambientLarge) : t && (a = so),
                    {
                        id: ic.TENURE_BADGE_CARD_ID,
                        title:
                            null != i ? e_.intl.string(i.nameUnformattedNitro) : t ? e_.intl.string(e_.t.tx9Fvw) : "",
                        pillText: e_.intl.string(e_.t["jyYgZ+"]),
                        primaryAsset: a,
                        primaryAssetClassName: u()(sc.pq, { [sc.rX]: l, [sc.kE]: m }),
                        caption: null != n ? e_.intl.formatToPlainString(e_.t.Hu4jfi, { date: new Date(n) }) : void 0,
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
                                (0, ss.openBadgeDirectoryModal)({ initialBadgeId: si.$.PREMIUM_TENURE }));
                        },
                    }
                );
            }, [i, r, l, m, n, d, t, x, h])),
        { nitroOrbsRewardsCard: v, questOrbMultiplierCard: _ } = nV(j ? nS.WHATS_NEW : null),
        y =
            ((f = (0, n5.L)(tT.PremiumTypes.TIER_2)),
            (p = (0, nE.rX)()),
            (0, o.useMemo)(
                () =>
                    f && p
                        ? {
                              id: ic.NITRO_FILE_UPLOAD_WHATS_NEW_CARD_ID,
                              title: e_.intl.string(n7.default["/cV3ka"]),
                              description: e_.intl.string(n7.default.H523FI),
                              primaryAsset: (0, c.jsx)(no.I, { alt: "", ariaHidden: !0 }),
                          }
                        : null,
                [f, p],
            )),
        P = (function () {
            let e = (0, n0.H)("autoclips_ea:nitro_home_tile"),
                t = "auto" === (0, n6.U)().value,
                { analyticsLocations: i } = (0, A.Ay)(N.A.PREMIUM_MARKETING_PERK_CARD);
            return (0, o.useMemo)(
                () =>
                    e
                        ? {
                              id: ic.AUTOCLIPS_CARD_ID,
                              title: e_.intl.string(n8.default["5VA1HL"]),
                              description: e_.intl.string(n8.default.TvE3md),
                              primaryAsset: (0, c.jsx)(nJ.f, { alt: "", ariaHidden: !0 }),
                              ctaText: e_.intl.string(t ? e_.t.RzWDqY : e_.t.uw9zI7),
                              ctaVariant: t ? "secondary" : void 0,
                              onCtaClick: () => {
                                  "auto" === (0, nQ.r)((0, n1.T)(), n$.Ay.getEnableAutoclipping())
                                      ? (0, n2.p)({ analyticsLocations: i })
                                      : (0, n3.C)({ variant: "mode_picker", source: "nitro_home_perk_card" });
                              },
                          }
                        : null,
                [e, t, i],
            );
        })(),
        D =
            ((b = (0, nq.A)("useHexagonCampaignWhatsNewPerkCard")),
            o.useMemo(
                () =>
                    b
                        ? {
                              id: ic.HEXAGON_CAMPAIGN_CARD_ID,
                              pillText: e_.intl.string(e_.t.y2b7CA),
                              title: e_.intl.string(nZ.default["fShp/D"]),
                              description: e_.intl.string(nZ.default.MDycja),
                              primaryAsset: (0, c.jsx)(nW.r, { alt: "", ariaHidden: !0, width: 256 }),
                              ctaText: e_.intl.string(e_.t.uw9zI7),
                              onCtaClick: () => {
                                  ((0, nX.iM)({
                                      content: nz.uF.NITRO_HOME_PERK_CARD,
                                      questContentCTA: nK.Cy.OPEN_AD_PERK_MODAL,
                                  }),
                                      (0, nY.v6)());
                              },
                          }
                        : null,
                [b],
            )),
        M = (function () {
            let { available: e } = (0, n9.Z1)(),
                t = (0, se.q)("nitro_home_whats_new", e),
                { analyticsLocations: i } = (0, A.Ay)(N.A.PREMIUM_MARKETING_PERK_CARD);
            return (0, o.useMemo)(
                () =>
                    t
                        ? {
                              id: ic.PHOENIX_CARD_ID,
                              pillText: e_.intl.string(e_.t.EYxi0o),
                              title: e_.intl.string(st.default["9Lypny"]),
                              description: e_.intl.string(st.default.PmXq4H),
                              primaryAsset:
                                  "https://cdn.discordapp.com/assets/content/5d77e78e8b250d3d38ae14b92acbe15e0e82d3f416b0158f4bc42545be9fc900.png",
                              ctaText: e_.intl.string(st.default.hDwsMZ),
                              onCtaClick: () => {
                                  (0, n4.h)({ analyticsLocations: i });
                              },
                          }
                        : null,
                [t, i],
            );
        })();
    return (0, o.useMemo)(() => {
        let e = [
                v,
                _,
                {
                    id: ic.DISPLAY_NAME_STYLES_CARD_ID,
                    title: e_.intl.string(e_.t.OLtTrt),
                    description: e_.intl.string(e_.t["di/pXR"]),
                    onCtaClick: T,
                    ctaText: e_.intl.string(e_.t.jVcuVY),
                    primaryAsset: sd,
                },
                {
                    id: ic.CLIENT_THEMES_CARD_ID,
                    title: e_.intl.string(e_.t.acc6h6),
                    description: e_.intl.formatToPlainString(e_.t.WQazjs, { themeCount: 20 }),
                    primaryAsset: sm,
                    ctaText: e_.intl.string(e_.t.jVcuVY),
                    onCtaClick: () => {
                        (0, nF.nf)(nF.HP.CUSTOM_THEME);
                    },
                },
                {
                    id: ic.PERMADECOS_CARD_ID,
                    title: e_.intl.string(e_.t.L14NZN),
                    description: e_.intl.string(e_.t.eCZkAI),
                    primaryAsset: (0, c.jsx)(nN, { alt: "", ariaHidden: !0 }),
                    ctaText: e_.intl.string(e_.t.jVcuVY),
                    onCtaClick: C,
                },
                {
                    id: ic.CUSTOM_APP_ICONS_CARD_ID,
                    title: e_.intl.string(e_.t["GU+wqh"]),
                    description: e_.intl.string(e_.t["1uPk1Z"]),
                    primaryAsset: su,
                    ctaText: e_.intl.string(e_.t.y9TxXV),
                    onCtaClick: I,
                },
            ],
            t = (e = e.filter((e) => null != e))[0].featured,
            i = t ? 5 : 6;
        return (
            e.splice(+!!t, 0, R),
            null != y && e.splice(2, 0, y),
            null != P && e.splice(2, 0, P),
            null != M && e.splice(2, 0, M),
            null != D && e.splice(Math.min(2, e.length), 0, D),
            e.length > i && e.splice(i, e.length - i),
            e
        );
    }, [R, v, _, y, P, D, M, I, C, T]);
}
let sx = "/assets/1eb1b74667b4c0f0.svg",
    sh = "/assets/983b60e4fcaf973b.svg";
var sf =
    (((r = {}).BEST_OF_NITRO = "bestof"),
    (r.APPEARANCE_STYLE = "appearance"),
    (r.UPGRADES = "upgrades"),
    (r.VIP_EXTRAS = "vip"),
    r);
let sp = [
    { id: "bestof", label: () => e_.intl.string(e_.t.q1u7nQ) },
    { id: "appearance", label: () => e_.intl.string(e_.t.CUnZkZ) },
    { id: "upgrades", label: () => e_.intl.string(e_.t.KC5q8v) },
    { id: "vip", label: () => e_.intl.string(e_.t.DjEAcv) },
];
var sN = i(18290);
function sA(e) {
    return e.id;
}
function sb(e) {
    let { glowingPerkId: t = null } = e,
        i = (function () {
            let e = (0, nb.DP)(),
                t = (0, nC.Lh)(),
                i = (0, nT.N)(t)?.standard ?? null,
                { analyticsLocations: n } = (0, A.Ay)(N.A.PREMIUM_MARKETING_PERK_CARD),
                s = (0, o.useCallback)(() => {
                    (0, en.openUserSettings)(ei.WebUserSettings.APPEARANCE_THEME_CATEGORY, { analyticsLocations: n });
                }, [n]),
                a = (0, o.useCallback)(() => {
                    (0, en.openUserSettings)(ei.WebUserSettings.PREMIUM_GUILD_SUBSCRIPTIONS_PANEL, {
                        analyticsLocations: n,
                    });
                }, [n]),
                l = (0, o.useCallback)(() => {
                    (0, en.openUserSettings)(ei.WebUserSettings.APPEARANCE_IN_APP_ICON_CATEGORY, {
                        analyticsLocations: n,
                    });
                }, [n]),
                r = (0, o.useCallback)(() => {
                    (0, y.pX)(ep.BVt.COLLECTIBLES_SHOP);
                }, []),
                d = (0, o.useCallback)(() => {
                    (0, en.openUserSettings)(ei.WebUserSettings.SOUNDBOARD_CATEGORY, { analyticsLocations: n });
                }, [n]),
                u = (0, nj.A)({ analyticsLocations: n }),
                m = (0, nj.A)({ analyticsLocations: n, shouldOpenDisplayNameStyles: !0 }),
                g = sg({ shouldCountOrbsCardState: !1 }),
                x = (0, o.useMemo)(() => g.map((e) => e?.id), [g]),
                { nitroOrbsRewardsCard: h, questOrbMultiplierCard: f } = nV(nS.FAVORITES),
                p = (0, o.useMemo)(
                    () => [
                        {
                            id: ic.SERVER_BOOSTS_CARD_ID,
                            title: e_.intl.formatToPlainString(e_.t.pWySes, { boostCount: 2, percentageOff: 30 }),
                            description: e_.intl.formatToPlainString(e_.t.cWFUoT, { boostCount: 2, percentageOff: 30 }),
                            subscriptionRequired: !0,
                            ctaText: e_.intl.string(e_.t.jVcuVY),
                            onCtaClick: a,
                            primaryAsset: (0, c.jsx)(nn, { alt: "", ariaHidden: !0 }),
                            categories: ["bestof", "upgrades"],
                        },
                        {
                            id: ic.PROFILES_CARD_ID,
                            title: e_.intl.string(e_.t.xDRab3),
                            description: e_.intl.string(e_.t.yn6fWA),
                            ctaText: e_.intl.string(e_.t.jVcuVY),
                            onCtaClick: u,
                            primaryAsset: (0, c.jsx)(na, { alt: "", ariaHidden: !0 }),
                            categories: ["bestof", "appearance"],
                        },
                        {
                            id: ic.HD_VIDEO_CARD_ID,
                            title: e_.intl.string(e_.t["/mQ5gg"]),
                            description: e_.intl.string(e_.t["7WwAXh"]),
                            primaryAsset: (0, c.jsx)(nr, { alt: "", ariaHidden: !0 }),
                            categories: ["bestof", "upgrades"],
                        },
                        {
                            id: ic.CLIENT_THEMES_CARD_ID,
                            title: e_.intl.string(e_.t.acc6h6),
                            description: e_.intl.formatToPlainString(e_.t.WQazjs, { themeCount: 20 }),
                            ctaText: e_.intl.string(e_.t.jVcuVY),
                            onCtaClick: s,
                            primaryAsset: sm,
                            categories: ["bestof", "appearance"],
                        },
                        {
                            id: ic.MORE_EMOJIS_CARD_ID,
                            title: e_.intl.string(e_.t.D8vIDT),
                            description: e_.intl.string(e_.t.DRMecB),
                            primaryAsset: (0, c.jsx)(nc.n, { alt: "", ariaHidden: !0 }),
                            categories: ["bestof", "upgrades"],
                        },
                        {
                            id: ic.LARGE_UPLOADS_CARD_ID,
                            title: e_.intl.string(e_.t.nL1WZV),
                            description: (0, nE.M6)({
                                legacyCopy: e_.intl.formatToPlainString(e_.t.k8LC1w, { maxSizeMb: 500 }),
                                rolloutCopy: e_.intl.formatToPlainString(e_.t.teOTfv, {
                                    maxFileSize: (0, el.EJ)(tT.PremiumTypes.TIER_2, { useSpace: !1 }),
                                }),
                            }),
                            primaryAsset: (0, c.jsx)(no.I, { alt: "", ariaHidden: !0 }),
                            categories: ["bestof", "upgrades"],
                        },
                        {
                            id: ic.CUSTOM_APP_ICONS_CARD_ID,
                            title: e_.intl.string(e_.t["GU+wqh"]),
                            description: e_.intl.string(e_.t["1uPk1Z"]),
                            ctaText: e_.intl.string(e_.t.jVcuVY),
                            onCtaClick: l,
                            primaryAsset: su,
                            categories: ["appearance"],
                        },
                        {
                            id: ic.ENTRANCE_SOUNDS_CARD_ID,
                            title: e_.intl.string(e_.t.WJfCPi),
                            description: e_.intl.string(e_.t.liQKJR),
                            ctaText: e_.intl.string(e_.t.jVcuVY),
                            onCtaClick: d,
                            primaryAsset:
                                "https://cdn.discordapp.com/assets/content/61471321446262d980f72210a31bbce561d7021e51f4ea2988d63e413df9fe04.svg",
                            categories: ["appearance"],
                        },
                        {
                            id: ic.DISPLAY_NAME_STYLES_CARD_ID,
                            title: e_.intl.string(e_.t.OLtTrt),
                            description: e_.intl.string(e_.t["di/pXR"]),
                            onCtaClick: m,
                            ctaText: e_.intl.string(e_.t.jVcuVY),
                            primaryAsset: sd,
                            categories: ["appearance"],
                        },
                        {
                            id: ic.CUSTOM_SOUNDS_CARD_ID,
                            title: e_.intl.string(e_.t["Cu/oFd"]),
                            description: e_.intl.string(e_.t.czj2aa),
                            primaryAsset: (0, c.jsx)(nd, { alt: "", ariaHidden: !0 }),
                            categories: ["upgrades"],
                        },
                        {
                            id: ic.SPECIAL_STICKERS_CARD_ID,
                            title: e_.intl.string(e_.t.MQoVeb),
                            description: e_.intl.string(e_.t.HGCLZX),
                            primaryAsset: (0, c.jsx)("div", {
                                className: nH.Uc,
                                children: (0, c.jsx)(nu.n, { alt: "", ariaHidden: !0 }),
                            }),
                            categories: ["upgrades"],
                        },
                        {
                            id: ic.SUPER_REACTIONS_CARD_ID,
                            title: e_.intl.string(e_.t.qERvAA),
                            description: e_.intl.string(e_.t.WkUWzx),
                            primaryAsset: (0, c.jsx)(nm, { alt: "", ariaHidden: !0 }),
                            categories: ["upgrades"],
                        },
                        {
                            id: ic.VIDEO_BACKGROUNDS_CARD_ID,
                            title: e_.intl.string(e_.t.ssVDYQ),
                            description: e_.intl.string(e_.t.aUSRMa),
                            primaryAsset: (0, nA.M)(e) ? sx : sh,
                            categories: ["upgrades"],
                        },
                        {
                            id: ic.EARLY_ACCESS_CARD_ID,
                            title: e_.intl.string(e_.t["g/KRY6"]),
                            description: e_.intl.string(e_.t.JzAmJc),
                            primaryAsset: (0, c.jsx)(ng, { alt: "", ariaHidden: !0 }),
                            categories: ["vip"],
                        },
                        {
                            id: ic.BADGE_CARD_ID,
                            title: e_.intl.string(e_.t.Bn3CtB),
                            description: e_.intl.string(e_.t.LmENwu),
                            subscriptionRequired: !0,
                            primaryAsset:
                                null != i
                                    ? (0, c.jsx)("img", { src: i, alt: "", width: 160, draggable: "false" })
                                    : (0, c.jsx)(nh, { color: e$.A.colors.ICON_MUTED, "aria-hidden": !0 }),
                            categories: ["vip"],
                        },
                        {
                            id: ic.SPECIAL_MEMBER_PRICING_CARD_ID,
                            title: e_.intl.string(e_.t["MTD+7w"]),
                            description: e_.intl.string(e_.t.Bhs0s6),
                            ctaText: e_.intl.string(e_.t.dBJVnZ),
                            onCtaClick: r,
                            primaryAsset: (0, c.jsx)(nf, { alt: "", ariaHidden: !0 }),
                            categories: ["vip"],
                        },
                        null != h ? { ...h, categories: ["vip"] } : null,
                        null != f ? { ...f, categories: ["vip"] } : null,
                        {
                            id: ic.PERMADECOS_CARD_ID,
                            title: e_.intl.string(e_.t.L14NZN),
                            description: e_.intl.string(e_.t.eCZkAI),
                            primaryAsset: (0, c.jsx)(nN, { alt: "", ariaHidden: !0 }),
                            categories: ["vip"],
                        },
                    ],
                    [e, i, h, f, s, a, l, r, d, u, m],
                );
            return (0, o.useMemo)(() => p.filter((e) => null != e && !x.includes(e.id)), [p, x]);
        })(),
        n = null != t ? i.find((e) => e?.id === t) : null,
        [s, a] = (0, o.useState)(n?.categories[0] ?? sf.BEST_OF_NITRO),
        l = sp.find((e) => e.id === s)?.label(),
        r = i.filter((e) => null != e && e.categories.includes(s));
    return (0, c.jsxs)("div", {
        className: sN.uW,
        children: [
            (0, c.jsx)(eK.D, { variant: "nitro-sm", children: e_.intl.string(e_.t["Uh3+CA"]) }),
            (0, c.jsx)(i4.V, {
                type: "top-pill",
                look: "custom",
                selectedItem: s,
                onItemSelect: a,
                className: sN.Lq,
                "aria-label": e_.intl.string(e_.t["Uh3+CA"]),
                children: sp.map((e) =>
                    (0, c.jsx)(i4.V.Item, { id: e.id, className: sN.IC, children: e.label() }, e.id),
                ),
            }),
            (0, c.jsx)(
                ne.A,
                {
                    "aria-label": e_.intl.formatToPlainString(e_.t.akg5nT, { filterName: l }),
                    gap: 20,
                    className: sN.jG,
                    items: r,
                    getItemKey: sA,
                    renderItem: (e, i) =>
                        (0, c.jsx)(tL.S, { ...e, glowing: t === e.id, containerClassName: sN.Ui, listItemProps: i }),
                },
                s,
            ),
        ],
    });
}
var sj = i(72979);
let sE = function (e) {
    let { className: t } = e,
        i = (0, nb.DP)();
    return (0, c.jsx)("img", {
        className: u()(sj.D, t),
        src: (0, nA.M)(i) ? "/assets/3ebfa123a3805f56.svg" : "/assets/2ee0f277372e56e4.svg",
        alt: "",
    });
};
var sC = i(684251);
let sT = function (e) {
    let { children: t } = e;
    return (0, c.jsxs)("div", {
        className: u()(sC.kL, sC.Gd, sC.Eg),
        children: [(0, c.jsx)(sE, {}), (0, c.jsx)(ie, {}), t],
    });
};
function sI(e) {
    let { glowingPerkId: t = null } = e,
        i = sg(),
        { whatsNewCards: n } = t$(),
        s = tQ(
            i.filter((e) => null != e),
            n,
            (e) => (0, c.jsx)(tH, { component: e }, e.id),
        );
    return (0, c.jsx)(tF, {
        sectionClassName: tB.uW,
        heading: (0, c.jsx)(eK.D, { variant: "nitro-sm", className: tB.R_, children: e_.intl.string(e_.t.Aw5DRm) }),
        grid: (0, c.jsx)(c.Fragment, {
            children: s.map((e, i) => {
                if ((0, o.isValidElement)(e)) return e;
                let n = 0 === i && !0 === e.featured,
                    s = t === e.id;
                return (0, c.jsx)(
                    tL.S,
                    {
                        ...e,
                        glowing: s,
                        autoClickCta: s && e.id === ic.YOUTUBE_3PP_CARD_ID,
                        featured: n,
                        containerClassName: u()(tB.Nr, { [tB.Nq]: n }),
                    },
                    e.id,
                );
            }),
        }),
    });
}
var sR = i(621466),
    sv = i(315710);
function s_(e, t, i, n, s) {
    !(function (e, t, i, n) {
        let { block: s = "start", inline: a, focus: l = !1 } = n,
            r = (0, g.bG)([$.Ay], () => $.Ay.useReducedMotion),
            c = o.useRef(!1),
            d = o.useCallback(
                (e) => {
                    ((c.current = !0),
                        e.scrollIntoView({ behavior: l ? "instant" : r ? "auto" : "smooth", block: s, inline: a }),
                        l &&
                            (0, sR.vq)(e, HTMLElement) &&
                            (e.tabIndex < 0 && !e.hasAttribute("tabindex") && (e.tabIndex = -1),
                            e.focus({ preventScroll: !0 })));
                },
                [l, r, s, a],
            );
        (o.useEffect(() => {
            if (!t || c.current) return;
            if (l)
                return (function (e, t, i) {
                    let n = (0, X.Kg)(),
                        s = document.activeElement?.closest('[role="dialog"], [role="alertdialog"]'),
                        a = performance.now(),
                        l = !1,
                        r = !1,
                        c = null,
                        o = ["wheel", "touchstart", "touchmove", "pointerdown", "keydown"];
                    function d() {
                        for (let e of ((r = !0), null != c && cancelAnimationFrame(c), clearTimeout(m), g(), o))
                            document.removeEventListener(e, u, !0);
                    }
                    function u() {
                        (d(), i());
                    }
                    let m = setTimeout(u, 5e3),
                        g = (0, X.mc)(() => {
                            (0, X.PD)(n) && u();
                        });
                    for (let e of o) document.addEventListener(e, u, !0);
                    return (
                        !(function i() {
                            if (!r) {
                                if (performance.now() - a >= 5e3 || (0, X.PD)(n)) return void u();
                                if (s?.isConnected || (0, X.ue)() || (0, sv.se)()) l = !1;
                                else if (l) {
                                    let i = e();
                                    if (null != i && i.offsetHeight > 0) {
                                        (d(), t(i));
                                        return;
                                    }
                                } else l = !0;
                                c = requestAnimationFrame(i);
                            }
                        })(),
                        d
                    );
                })(e, d, () => {
                    c.current = !0;
                });
            let i = e();
            if (null != i && i.offsetHeight > 0) return void d(i);
            let n = !1,
                s = null,
                a = new ResizeObserver((e) => {
                    let t = e[0];
                    null == t || !(t.contentRect.height > 0) || c.current || n || (a.disconnect(), d(t.target));
                }),
                r = performance.now();
            return (
                !(function t() {
                    if (n || performance.now() - r > 5e3) return;
                    let i = e();
                    null != i ? (i.offsetHeight > 0 ? d(i) : a.observe(i)) : (s = requestAnimationFrame(t));
                })(),
                () => {
                    ((n = !0), null != s && cancelAnimationFrame(s), a.disconnect());
                }
            );
        }, [t, d, l, ...i]),
            o.useEffect(() => {
                t || (c.current = !1);
            }, [t]));
    })(() => document.getElementById(e), t, [e], { block: i, inline: n, focus: s });
}
let sy = "/assets/cd2be35d285d4675.svg",
    sP = (e) => {
        let { userId: t } = e,
            i = (0, m.zy)();
        (o.useEffect(() => {
            ((0, G.Ay)(), null != t && (0, V.A)(t));
        }, [t]),
            o.useEffect(() => {
                E(!0);
            }, []),
            (0, v.P)(R));
        let n = o.useRef(null),
            s = o.useRef(null),
            a = (0, g.bG)([M.A], () => M.A.getPremiumTypeSubscription()),
            { isReady: l, programReward: r } = (0, B.F)(),
            {
                scrollTargetId: d,
                glowingSectionId: h,
                glowingPerkId: f,
                scrollBlock: p,
                scrollInline: b,
            } = o.useMemo(() => {
                let e,
                    t = new URLSearchParams(i.search),
                    n = t.get("perk"),
                    s = t.get(iS.x),
                    a = null != s && "" !== s ? s : "" !== (e = i.hash.slice(1)) ? e : null;
                return null != n
                    ? { scrollTargetId: n, glowingPerkId: n, scrollBlock: "center", scrollInline: "center" }
                    : null != a
                      ? { scrollTargetId: a, glowingSectionId: a, scrollBlock: "start" }
                      : {};
            }, [i.search, i.hash]);
        s_(d ?? "", null != d, p, b, d === iS.X);
        let [j, E] = o.useState(!1),
            C = (0, F.p)(),
            T = o.useRef(null),
            [I, _] = o.useState(!1),
            y = null != C && null != a && a.status === ep.Dmq.CANCELED,
            P = (0, W.iU)(tT.gD.PREMIUM_MONTH_TIER_2, C, a),
            S = !I && y,
            D = (0, g.bG)([H.A], () => (null != t ? H.A.getUserProfile(t) : null)),
            { analyticsLocations: k } = (0, A.Ay)(N.A.PREMIUM_SUBSCRIBER_NITRO_HOME),
            [U, K] = o.useState(!1);
        return null != D && (l || null != r)
            ? (0, c.jsxs)(w.Gt, {
                  className: u()(sC.xW, sC.Gd),
                  ref: n,
                  children: [
                      (0, c.jsx)(sT, {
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
                                          className: sC.v1,
                                          userDiscountOffer: C,
                                          discountedPrice: P,
                                      }),
                                  }),
                                  (0, c.jsx)(t3, {}),
                                  (0, c.jsx)(sI, { glowingPerkId: f }),
                                  (0, c.jsx)(i8, { glowingPerkId: f, glowingSectionId: h }),
                                  (0, c.jsx)(sb, { glowingPerkId: f }),
                                  (0, c.jsx)(z.A, {
                                      className: sC.Zy,
                                      location: N.A.PREMIUM_MARKETING_GIFT_SECTION,
                                      analyticsLocation: { page: ep.liQ.NITRO_HOME, section: ep.JJy.GIFT_BANNER },
                                  }),
                                  (0, c.jsx)("div", { className: sC.hz }),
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
                                      children: (0, c.jsx)("div", { ref: s, className: sC._Z }),
                                  }),
                                  (0, c.jsx)("img", {
                                      src: sy,
                                      className: sC.Kw,
                                      width: 112,
                                      height: 85,
                                      alt: e_.intl.string(e_.t.X4IxWL),
                                  }),
                              ],
                          }),
                      }),
                      y &&
                          null != P &&
                          (0, c.jsx)(i9, {
                              isVisible: S && j,
                              premiumSubscription: a,
                              churnDiscountOffer: C,
                              discountedPrice: P,
                          }),
                  ],
              })
            : (0, c.jsxs)("div", {
                  className: u()(sC.kL, sC.Lq, sC.TN, sC.Eg),
                  children: [(0, c.jsx)(ie, {}), (0, c.jsx)("div", { className: sC.S, children: (0, c.jsx)(x.y, {}) })],
              });
    };
var sS = i(848245),
    sD = i(851746),
    sM = i(727949),
    sO = i(728666),
    sk = i(926239);
let sU =
    "https://cdn.discordapp.com/assets/content/3aa94cb4beecb43100d482e94a5a707f188e2e2315d9b15865689b51409c4d56.png";
var sL = i(124147),
    sw = i(185062);
let sG = `${sU} 1x, ${sL.A} 2x, ${sw.A} 3x`;
function sB(e) {
    let { alt: t, ariaLabel: i, ariaHidden: n, role: s, width: a, height: l, className: r, style: d } = e,
        u = o.useMemo(
            () => (0, nt.H)({ width: a, height: l, intrinsicWidth: 288, intrinsicHeight: 192, style: d }),
            [a, l, d],
        );
    return (0, c.jsx)("img", {
        style: u,
        src: sU,
        srcSet: sG,
        className: (0, nt.Z)(r),
        alt: t,
        "aria-label": i,
        "aria-hidden": n,
        role: s ?? "img",
    });
}
sB.asset = { kind: "illustration", width: 288, height: 192 };
var sH = i(315629),
    sV = i(363075),
    sF = i(783420),
    sW = i(204413),
    sz = i(572079),
    sK = i(824069),
    sX = i(785007),
    sY = i(947910);
function sq(e) {
    let { value: t, planRadioOptions: i, className: n, ...s } = e,
        a = i.map((e) => {
            let i = e.value === t;
            return {
                name: (0, c.jsxs)("div", {
                    className: sY.VH,
                    children: [
                        i &&
                            null != e.badgeText &&
                            (0, c.jsx)("div", {
                                className: sY.fQ,
                                children: (0, c.jsx)(ef.E, { type: { text: e.badgeText }, variant: "primary" }),
                            }),
                        (0, c.jsxs)(Y.B, {
                            direction: "horizontal",
                            align: "center",
                            gap: 4,
                            className: sY.qU,
                            children: [
                                (0, c.jsxs)(Y.B, {
                                    direction: "vertical",
                                    align: "start",
                                    gap: 4,
                                    fullWidth: !1,
                                    className: sY.NI,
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
                                    className: sY.br,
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
                                                className: sY.yD,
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
                radioBarClassName: u()(sY.tG, { [sY.uA]: i, [sY.hy]: i && e.useGradientSelectedBorder }),
            };
        });
    return (0, c.jsx)(sX.$d, {
        ...s,
        options: a,
        value: t,
        size: sX.r9.NOT_SET,
        className: u()(sY.ul, n),
        withTransparentBackground: !0,
    });
}
var sZ = i(118751),
    sJ = i(97352),
    sQ = i(526292),
    s$ = i(387278),
    s0 = i(369827),
    s1 = i(803496);
function s2(e) {
    let t = (0, g.bG)([M.A], () => M.A.getPremiumTypeSubscription()),
        i = (0, s0.L)(),
        n = t?.paymentSourceId ?? i,
        { priceOptions: s } = (0, s1.A)({
            activeSubscription: t,
            skuIDs: [(0, el.mH)(e)],
            paymentSourceId: n,
            isGift: !1,
        });
    return s;
}
function s3(e, t, i, n, s) {
    return t && i?.includes(e) === !0 && null != n && null != s && n !== s;
}
function s6(e) {
    let { expectedUsageInterval: t, usageInterval: i, discountDuration: n, regularPrice: s, discountedPrice: a } = e;
    return i !== t || null == s || null == a
        ? null
        : t === tT.Ff.YEAR
          ? e_.intl.format(e_.t.G88D2T, { discountedPrice: a, numYears: n, regularPrice: s })
          : e_.intl.format(e_.t["x+qUAi"], { discountedPrice: a, numMonths: n, regularPrice: s });
}
var s8 = i(614488);
function s5(e, t) {
    return t && e === tT.pe.TIER_0;
}
function s7(e) {
    let { skuId: t, selectedPlanId: i, subscribeButtonProps: n, hasSubscriptionToResume: s } = e,
        {
            text: a,
            variant: l,
            disabled: r,
        } = (function (e) {
            let { skuId: t, selectedPlanId: i, subscribeButtonProps: n, hasSubscriptionToResume: s } = e;
            return s5(t, s)
                ? { text: e_.intl.string(e_.t["2pG5Ga"]), variant: n.variant, disabled: !0 }
                : s || null != i
                  ? { text: n.text, variant: n.variant, disabled: !0 === n.disabled }
                  : { text: n.text, variant: "secondary", disabled: !0 };
        })({ skuId: t, selectedPlanId: i, subscribeButtonProps: n, hasSubscriptionToResume: s });
    return (0, c.jsx)(sF.A, {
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
function s9(e) {
    let { skuId: t, className: i, variant: n = "default" } = e,
        s = t === tT.pe.TIER_2,
        a = "settings" === n,
        l = (0, nA.q)((0, nb.Ay)()),
        r = (0, eu.V)(),
        d = r?.subscriptionTrial,
        m = d?.skuId === t,
        x = s && m && null != d,
        {
            planRadioOptions: h,
            selectedPlanId: f,
            setSelectedPlanId: p,
            shouldSuppressDiscountCta: N,
        } = (function (e) {
            let { skuId: t } = e,
                [i, n] = o.useState(null),
                s = tT.En[t],
                a = tT.zE[t],
                l = t === tT.pe.TIER_2,
                r = s2(t),
                c = (0, eu.V)(),
                d = c?.subscriptionTrial?.skuId === t,
                { subscribedSkuId: u, isMonthlyPlanDisabled: m } = (0, g.cf)(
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
                x = u === t,
                h = (0, ed.O)(),
                f = (0, sQ.k5)(),
                p = (0, g.bG)([iy.default], () => iy.default.locale),
                N = (0, W.U9)(h, t),
                A = (0, W.N1)(s),
                b = (0, W.N1)(a),
                [j, E] = (0, g.yK)([sJ.A], () => [sJ.A.get(s), sJ.A.get(a)], [s, a]),
                C = null != j ? (0, el.sS)(j, r) : null,
                T = null != E ? (0, el.sS)(E, r) : null,
                I =
                    N && h?.discount.amount != null && !f
                        ? e_.intl.formatToPlainString(e_.t.IAybsG, {
                              discount: (0, sZ.l9)(p, Number(h.discount.amount) / 100),
                          })
                        : null,
                R = h?.discount?.planIds,
                v = s3(a, N, R, b, T),
                _ = s3(s, N, R, A, C),
                y = h?.discount.userUsageLimitInterval,
                P = h?.discount.userUsageLimit ?? 1,
                S = !l || v || _ || null == E ? null : (0, s$.Cj)(E, !1, r),
                D = !_ || m,
                O = (function (e) {
                    let { skuId: t, monthlyHasDiscount: i, isMonthlyPlanDisabled: n } = e;
                    return t !== tT.pe.TIER_2 ? null : i && !n ? tT.En[t] : tT.zE[t];
                })({ skuId: t, monthlyHasDiscount: _, isMonthlyPlanDisabled: m }),
                k = null == i || (i === s && m) ? O : i,
                U = [
                    {
                        value: a,
                        primaryText: e_.intl.string(e_.t["/Q4HRN"]),
                        primarySubText:
                            (v
                                ? s6({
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
                        isDisabled: x,
                    },
                    {
                        value: s,
                        primaryText: e_.intl.string(e_.t.DKzs96),
                        primarySubText: _
                            ? s6({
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
                        isDisabled: x || m,
                    },
                ],
                L = k === a ? v : k === s && _;
            return { planRadioOptions: U, selectedPlanId: k, setSelectedPlanId: n, shouldSuppressDiscountCta: N && !L };
        })({ skuId: t }),
        A = (0, sV.r6)(),
        b = s5(t, A),
        j = b ? null : f,
        E = s ? "expressive" : "secondary",
        { buttonText: C } = (0, sz.A)({ subscriptionTier: t }),
        { subscribeButtonProps: T } = (0, sW.$)({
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
                    className: s8.MY,
                    children: (0, c.jsx)(eK.D, {
                        variant: "nitro-md",
                        color: l ? "text-strong" : "text-overlay-light",
                        className: s8.ck,
                        children: s ? e_.intl.string(e_.t.lG6a5x) : e_.intl.string(e_.t["t9uG/o"]),
                    }),
                }),
                (0, c.jsx)(Y.B, {
                    direction: "vertical",
                    gap: 0,
                    fullWidth: !0,
                    className: s8.qT,
                    children: s
                        ? (0, c.jsx)(sk.ZP, {
                              featureSet: sk.Nz.DEFAULT,
                              isApplicationHome: !0,
                              enablePremiumBrandRefresh: !0,
                              textVariant: a ? "body-sm/medium" : "body-md/medium",
                          })
                        : (0, c.jsx)(sk.nH, {
                              enablePremiumBrandRefresh: !0,
                              isApplicationHome: !0,
                              showEclairUploadLimit: !0,
                              textVariant: a ? "body-sm/medium" : "body-md/medium",
                          }),
                }),
                s && (0, c.jsx)(sK.K, {}),
            ],
        }),
        R = (0, c.jsxs)(Y.B, {
            direction: "vertical",
            gap: 0,
            fullWidth: !0,
            className: s8.Ux,
            children: [
                a ? (0, c.jsx)("div", { className: s8.zI, children: I }) : I,
                x
                    ? (0, c.jsx)("div", {
                          className: s8.qS,
                          role: "separator",
                          children: (0, c.jsx)(q.E, {
                              variant: "body-md/semibold",
                              color: "text-strong",
                              className: s8.ZV,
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
                    : (0, c.jsx)("hr", { className: s8.yF }),
                (0, c.jsxs)("div", {
                    className: s8.qr,
                    children: [
                        (0, c.jsx)(sq, {
                            className: a ? s8.US : void 0,
                            planRadioOptions: h,
                            value: j ?? "",
                            disabled: b,
                            onChange: (e) => p(e.value),
                        }),
                        (0, c.jsx)(s7, {
                            skuId: t,
                            selectedPlanId: j,
                            subscribeButtonProps: T,
                            hasSubscriptionToResume: A,
                        }),
                    ],
                }),
            ],
        }),
        v = u()(s8.Nr, i, { [s8.Fw]: s });
    return s
        ? (0, c.jsxs)(sH.h, {
              color: "nitro-pink",
              className: v,
              children: [
                  !a &&
                      (0, c.jsx)("div", {
                          className: s8.kX,
                          "aria-hidden": !0,
                          children: (0, c.jsx)(sB, { alt: "", ariaHidden: !0, width: "100%", height: "auto" }),
                      }),
                  R,
              ],
          })
        : (0, c.jsx)("div", { className: v, children: R });
}
i(88001);
var s4 = i(82740);
function ae(e) {
    let { className: t } = e,
        i = (0, nA.q)((0, nb.Ay)()),
        n = s2(tT.pe.TIER_2),
        s = (0, g.bG)([S.default], () => S.default.getCurrentUser()),
        { avatarSrc: a, eventHandlers: l } = (0, ew.A)({ userId: s?.id, size: eD._3.SIZE_32, animateOnHover: !0 }),
        r = (0, g.bG)([sJ.A], () => sJ.A.get(tT.gD.PREMIUM_GROUP_MONTH)),
        o = e_.intl.string(e_.t["2pG5Ga"]),
        d = (0, c.jsx)(sF.A, {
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
            m = (0, el.sS)(r, n, !1, !1, !1);
        } catch {
            m = null;
        }
    return (0, c.jsx)("div", {
        className: u()(s8.Nr, t),
        children: (0, c.jsxs)(Y.B, {
            direction: "vertical",
            gap: 0,
            fullWidth: !0,
            className: s8.Ux,
            children: [
                (0, c.jsxs)(Y.B, {
                    direction: "horizontal",
                    align: "center",
                    justify: "space-between",
                    gap: 8,
                    fullWidth: !0,
                    className: s8.MY,
                    children: [
                        (0, c.jsx)(eK.D, {
                            variant: "nitro-md",
                            color: i ? "text-strong" : "text-overlay-light",
                            className: s8.ck,
                            children: e_.intl.string(s4.default.eSKiXk),
                        }),
                        null != s &&
                            (0, c.jsxs)(Y.B, {
                                direction: "horizontal",
                                align: "center",
                                gap: 0,
                                fullWidth: !1,
                                className: s8.DD,
                                "aria-hidden": !0,
                                children: [
                                    (0, c.jsx)("div", {
                                        className: s8.uA,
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
                                        className: s8.VL,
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
                    className: s8.qT,
                    children: (0, c.jsx)(sk.Lg, { isApplicationHome: !0, textVariant: "body-md/medium" }),
                }),
                (0, c.jsx)("hr", { className: s8.yF }),
                (0, c.jsxs)("div", {
                    className: s8.qr,
                    children: [
                        (0, c.jsxs)("div", {
                            className: s8.ec,
                            children: [
                                (0, c.jsx)(q.E, {
                                    variant: "body-md/semibold",
                                    color: "text-strong",
                                    children: e_.intl.string(s4.default.SvSwga),
                                }),
                                null == m
                                    ? (0, c.jsx)(x.y, { type: x.y.Type.PULSING_ELLIPSIS })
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
function at(e) {
    let { innerRef: t, className: i, variant: n = "default" } = e,
        s = "settings" === n,
        { analyticsLocations: a } = (0, A.Ay)(N.A.PREMIUM_MARKETING_TIER_CARD),
        l = (0, sk.pw)(t),
        r = (0, sO.PA)(),
        o = !s && r,
        d = (0, g.bG)([$.Ay], () => $.Ay.useReducedMotion),
        m = { [s8.iR]: !d && !s };
    return (0, c.jsx)(A.f5, {
        value: a,
        children: (0, c.jsxs)(Y.B, {
            direction: "vertical",
            align: s ? "stretch" : "center",
            gap: 32,
            fullWidth: !0,
            className: u()(s8.oB, i, { [s8.W0]: s }),
            children: [
                (0, c.jsx)(eK.D, {
                    variant: s ? "heading-xl/semibold" : "nitro-md",
                    color: "text-strong",
                    className: s8.op,
                    children: e_.intl.string(e_.t.vLz3Zs),
                }),
                (0, c.jsxs)("div", {
                    ref: l,
                    className: u()(s8.kR, { [s8.BQ]: o }),
                    children: [
                        (0, c.jsx)(s9, { skuId: tT.pe.TIER_0, className: u()(s8.rz, m), variant: n }),
                        (0, c.jsx)(s9, { skuId: tT.pe.TIER_2, className: u()(s8.Rv, m), variant: n }),
                        o && (0, c.jsx)(ae, { className: u()(s8.zz, m) }),
                    ],
                }),
            ],
        }),
    });
}
function ai(e) {
    let { analyticsLocations: t } = (0, A.Ay)(e),
        i = o.useRef(!1);
    return o.useCallback(
        (e) => {
            e &&
                !i.current &&
                ((i.current = !0),
                (0, il.x)(
                    {
                        type: ii.ImpressionTypes.VIEW,
                        name: ii.ImpressionNames.PREMIUM_MARKETING_SURFACE,
                        properties: { location_stack: t },
                    },
                    !1,
                    !0,
                ));
        },
        [t],
    );
}
var an = i(366010),
    as = i(303136);
let aa = function (e) {
    let t,
        { className: i } = e,
        n = (0, tt.TM)(),
        s = (0, an.q)((0, nb.Ay)());
    return (
        (t = n
            ? s
                ? "https://cdn.discordapp.com/assets/content/06ad5b3e9274c7e75f135129da3141ef42681698d3c0cf79b8c83e8526c2064f.mov"
                : "https://cdn.discordapp.com/assets/content/e306e75bdcd95e261e8d501c2cc6674bf183ff83e53b8dcae4e7bfa98d15c273.mov"
            : s
              ? "https://cdn.discordapp.com/assets/content/2b403885861e2c1a8268fbdb8ba90a93b72fab9937dd1cdad47e68f814969dac.webm"
              : "https://cdn.discordapp.com/assets/content/5412744d944cb3bf22279ee7741dbdca87bd644fa128adcfd2d50ae56543d7c9.webm"),
        (0, c.jsx)("div", {
            className: i,
            children: (0, c.jsx)(
                as.A,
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
var al = i(736455),
    ar = i(352756);
let ac = function (e) {
    let { isVisible: t, subscriptionTier: i, isEligibleForBogoPromotion: n, variant: s = "default" } = e,
        a = "settings" === s,
        l = (0, tn.z)({
            transform: t ? "translateY(-100%)" : "translateY(0%)",
            opacity: +!!t,
            config: { tension: 120, friction: 12 },
        }),
        r = { section: ep.JJy.MARKETING_FLOATING_CTA };
    return (0, c.jsx)(ti.animated.div, {
        className: u()(ar.iE, { [ar.W0]: a }),
        "aria-hidden": a ? !t : void 0,
        inert: a ? !t : void 0,
        style: l,
        "data-mtctest-ignore": "true",
        children: (0, c.jsxs)("div", {
            className: ar.UD,
            children: [
                (0, c.jsx)(eT.A, {
                    enableMarketingSubscribeCopyTest: !a,
                    size: "md",
                    subscriptionTier: i,
                    hasActivePromotion: !!n,
                    isPersistentCTA: !0,
                    premiumModalAnalyticsLocation: r,
                }),
                (0, c.jsx)(eC.A, { variant: "secondary", size: "md" }),
            ],
        }),
    });
};
var ao = i(573710);
let ad = function () {
    let e = (0, te.bG)([$.Ay], () => $.Ay.useReducedMotion);
    return (0, c.jsxs)(c.Fragment, {
        children: [
            (0, c.jsx)("div", {
                className: ao.BI,
                children: (0, c.jsx)(tr, {
                    scaleAnimationData: { startScale: 0.9, endScale: 1, duration: 3e3 },
                    yAxisAnimationData: { range: 20, duration: 4e3, path: ta.SINE },
                    animateXAxisWiggle: !0,
                    isMotionReduced: e,
                    children: (0, c.jsx)("img", {
                        src: "https://cdn.discordapp.com/assets/content/30b4235a9a15735cae3f814c3389942356e6138fe5651945028afff3b421202b.png",
                        alt: "",
                        className: ao.Q,
                    }),
                }),
            }),
            (0, c.jsx)(to, {
                isMotionReduced: e,
                boltContainerClassName: ao.nJ,
                carContainerClassName: ao.IN,
                hammerContainerClassName: ao.Gj,
                keyContainerClassName: ao.FV,
                starContainerClassName: ao.E1,
                boltAssetClassName: ao.j7,
                carAssetClassName: ao.or,
                hammerAssetClassName: ao.Wv,
                keyAssetClassName: ao.rs,
                starAssetClassName: ao.OY,
            }),
        ],
    });
};
var au = i(989756);
function am(e) {
    let { ref: t, ...i } = e,
        { analyticsLocations: n } = (0, A.Ay)(N.A.PREMIUM_MARKETING_FOOTER_CTA);
    return (0, c.jsx)(A.f5, {
        value: n,
        children: (0, c.jsx)("div", {
            ref: t,
            className: au.kL,
            children: (0, c.jsxs)("div", {
                className: au.hQ,
                children: [
                    (0, c.jsx)(ad, {}),
                    (0, c.jsx)(eK.D, {
                        variant: "nitro-md",
                        color: "text-strong",
                        className: au.RH,
                        children: e_.intl.string(e_.t.lEw32m),
                    }),
                ],
            }),
        }),
    });
}
am.displayName = "PremiumMarketingFooter";
var ag = i(939249);
let ax = function (e) {
    let { navBarSections: t, activeSectionId: i } = e,
        n = {
            [al.k.HOME]: e_.intl.string(e_.t.uGRXjS),
            [al.k.WHATS_NEW]: e_.intl.string(e_.t["mfcR/v"]),
            [al.k.BEST_OF_NITRO]: e_.intl.string(e_.t.xQKkE8),
            [al.k.PLANS]: e_.intl.string(e_.t.wyNMnm),
            [al.k.COMPARE]: e_.intl.string(e_.t.pwD7If),
        },
        s = (0, g.bG)([S.default], () => S.default.getCurrentUser()),
        a = Object.values(t).sort((e, t) => e.order - t.order);
    return (0, c.jsx)(t8.A, {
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
                                let t = i === e.id,
                                    s = n[e.id];
                                return (0, c.jsxs)(
                                    ag.D,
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
var ah = i(713271),
    af = i(704333),
    ap = i(414499),
    aN = i(597770),
    aA = i(500060),
    ab = i(866665),
    aj = i(406860),
    aE = i(870975),
    aC = i(698834);
function aT() {
    let { sectionRef: e, handleVisibilityChange: t } = (0, aj.A)({ boxType: id.$, thirdPartyPartner: "xbox" }),
        i = [
            { icon: af.ServerGridIcon, text: e_.intl.string(ig.default.MUypiB) },
            { icon: ap.CloudIcon, text: e_.intl.string(ig.default.ec5Rdd) },
            { icon: aN.GiftIcon, text: e_.intl.string(ig.default["9t2CzW"]), tooltip: ig.default.AyECej },
            { icon: aA.ScreenStreamIcon, text: e_.intl.string(ig.default.R7YJAY) },
        ];
    return (0, c.jsx)(L.L, {
        innerRef: e,
        onChange: t,
        threshold: 0.5,
        children: (0, c.jsx)("div", {
            ref: e,
            className: aC.iE,
            children: (0, c.jsxs)("div", {
                className: aC.Nr,
                children: [
                    (0, c.jsxs)("div", {
                        className: aC.j,
                        children: [
                            (0, c.jsx)("div", { className: aC._g }),
                            (0, c.jsx)("div", { className: aC.$h }),
                            (0, c.jsx)("div", { className: aC.Rv }),
                            (0, c.jsx)("div", { className: aC.Lw }),
                        ],
                    }),
                    (0, c.jsxs)("div", {
                        className: aC.CT,
                        children: [
                            (0, c.jsxs)("div", {
                                className: aC.Qs,
                                children: [
                                    (0, c.jsxs)("div", {
                                        children: [
                                            (0, c.jsx)(eK.D, {
                                                variant: "heading-xxl/semibold",
                                                color: "text-strong",
                                                className: aC.R_,
                                                children: e_.intl.string(ig.default.rkt1aw),
                                            }),
                                            (0, c.jsxs)("div", {
                                                children: [
                                                    i.map((e) => {
                                                        let { icon: t, text: i, tooltip: n } = e;
                                                        return (0, c.jsxs)(
                                                            "div",
                                                            {
                                                                className: aC.yf,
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
                                                                    null != n &&
                                                                        (0, c.jsx)("div", {
                                                                            className: aC.Jn,
                                                                            children: (0, c.jsx)(ab.m, {
                                                                                text: e_.intl.string(n),
                                                                                position: "top",
                                                                                children: (0, c.jsx)(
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
                                                    (0, c.jsx)("div", {
                                                        className: aC.xF,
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
                                        className: aC.WE,
                                        children: (0, c.jsx)(q.E, {
                                            variant: "body-xs/medium",
                                            color: "text-link",
                                            children: e_.intl.format(ig.default.KDKdWi, { termsLink: (0, aE.xA)() }),
                                        }),
                                    }),
                                ],
                            }),
                            (0, c.jsx)("div", {
                                className: aC.r1,
                                children: (0, c.jsx)("img", {
                                    className: aC.wm,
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
var aI = i(65154),
    aR = i(805573),
    av = i(257920),
    a_ = i(382702),
    ay = i(763180);
function aP() {
    let { trackViewed: e, trackInteracted: t } = (0, aR.r)(
        tT.e.AUTOCLIPS_EA_NITRO_MARKETING_CARD_UPSELL,
        N.A.CLIPS_EA_NITRO_MARKETING_CARD,
    );
    return (
        o.useEffect(() => e(), [e]),
        (0, c.jsxs)("div", {
            className: a_.Nr,
            children: [
                (0, c.jsxs)("div", {
                    className: a_.pq,
                    children: [
                        (0, c.jsxs)("div", {
                            className: a_.Z,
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
                                    children: e_.intl.string(n8.default.MtIbFp),
                                }),
                                (0, c.jsx)(q.E, {
                                    variant: "body-md/normal",
                                    color: "text-subtle",
                                    children: e_.intl.string(n8.default.hXM4Ae),
                                }),
                            ],
                        }),
                        (0, c.jsx)(J.$, {
                            variant: "secondary",
                            size: "md",
                            icon: aI.CirclePlayIcon,
                            text: e_.intl.string(n8.default.wNHvBT),
                            onClick: function () {
                                (t("watch_video"), (0, av.z)("ClipsEarlyAccessCard"));
                            },
                        }),
                    ],
                }),
                (0, c.jsx)("div", {
                    className: a_.LY,
                    children: (0, c.jsx)("img", { className: a_.ot, src: ay.A, alt: "", "aria-hidden": !0 }),
                }),
            ],
        })
    );
}
var aS = i(734066),
    aD = i(750338),
    aM = i(362280),
    aO = i(817695),
    ak = i(465794);
function aU(e) {
    let { cards: t } = e;
    return (0, c.jsx)(ik, { cards: t, marketing: !0 });
}
var aL = i(395742),
    aw = i(505051);
function aG(e) {
    let {
        className: t,
        boxLayout: i,
        title: n,
        shouldLoadVideo: s,
        isReducedMotion: a,
        startLeftAligned: l = !1,
        highlightBento: r,
        afterLargeBento: d,
    } = e;
    return (0, c.jsxs)("div", {
        className: u()(aw.boxBackdrop, t),
        children: [
            (0, c.jsx)(eK.D, {
                className: aw.bentoSectionHeader,
                variant: "nitro-md",
                color: "text-strong",
                children: n,
            }),
            null != r && (0, c.jsx)("div", { className: aw.highlightBento, children: r }),
            (null != r || 0 === i.length) && d,
            (0, c.jsx)("div", {
                className: aw.bentoBoxesGrid,
                children: i.flatMap((e, t) => {
                    let i;
                    switch (e.length) {
                        case 3:
                            i = aL.A0.SMALL;
                            break;
                        case 2:
                            i = aL.A0.MEDIUM;
                            break;
                        default:
                            i = aL.A0.LARGE;
                    }
                    let n = e.map((e) =>
                        (0, c.jsx)(
                            aD.A,
                            { index: t + +!!l, ...e, size: i, shouldLoadVideo: s, isReducedMotion: a },
                            e.name,
                        ),
                    );
                    return 0 === t && null == r && null != d
                        ? [...n, (0, c.jsx)(o.Fragment, { children: d }, "monthly-rewards")]
                        : n;
                }),
            }),
        ],
    });
}
function aB(e) {
    let t,
        { monthlyCards: i, ...n } = e,
        s = (0, it.b)("premium_marketing_bento"),
        a = (0, iY.m)({ location: "premium_marketing_bento" }),
        l = s && !a,
        { whatsNewBoxes: r } = (0, aL.Ay)(
            l,
            i?.flatMap((e) =>
                e?.analyticsOptions?.thirdPartyPartner == null ? [] : [e.analyticsOptions.thirdPartyPartner],
            ),
            null != i,
        ),
        o = ((t = (0, aS.Vl)()), (0, n0.H)("autoclips_ea:nitro_marketing_card", !t));
    return (0, c.jsx)(aG, {
        boxLayout: r,
        title: e_.intl.string(e_.t.LRmNAl),
        startLeftAligned: !0,
        afterLargeBento: null != i ? (0, c.jsx)(aU, { cards: i }) : null,
        highlightBento:
            o || l ? (0, c.jsxs)(c.Fragment, { children: [o && (0, c.jsx)(aP, {}), l && (0, c.jsx)(aT, {})] }) : null,
        ...n,
    });
}
function aH(e) {
    let t = (function () {
        let { enabled: e } = aO.A.useConfig({ location: "bento_box" }, { autoTrackExposure: !1 }),
            {
                voicemodCard: t,
                logitechCard: i,
                steelseriesCard: n,
                monthlyRewardsReady: s,
            } = i2({ monthlyRewards: !0, isMarketing: !0 }),
            { analyticsLocations: a } = (0, A.Ay)(N.A.PREMIUM_MONTHLY_REWARDS);
        return [e ? t : null, i, n].map((e) =>
            s && null != e
                ? {
                      ...e,
                      claimed: !1,
                      pillText: e_.intl.string(iD.default.gsswlV),
                      subscriptionRequired: !1,
                      isThirdPartyPerk: !1,
                      ctaText: e_.intl.string(e_.t.sEAnVH),
                      onCtaClick: void 0,
                      ctaContent: (0, c.jsx)(A.f5, {
                          value: a,
                          children: (0, c.jsx)(ak.A, {
                              fullWidth: !0,
                              subscriptionTier: tT.pe.TIER_2,
                              text: e_.intl.string(e_.t.sEAnVH),
                              variantOverride: e.ctaVariant ?? "overlay-primary",
                              onSubscriptionConfirmation: () =>
                                  (0, aM.A)(ep.BVt.NITRO_HOME, {
                                      search: new URLSearchParams({ [iS.x]: iS.X }).toString(),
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
    return (0, c.jsx)(aB, { ...e, monthlyCards: t });
}
let aV = o.memo(function (e) {
        return iv("premium_marketing_bento") ? (0, c.jsx)(aH, { ...e }) : (0, c.jsx)(aB, { ...e });
    }),
    aF = o.memo(function (e) {
        let { bestOfBoxes: t } = (0, aL.Ay)();
        return (0, c.jsx)(aG, { boxLayout: t, title: e_.intl.string(e_.t.EnzW2H), startLeftAligned: !0, ...e });
    }),
    aW = (0, iI.mj)({
        kind: "user",
        name: "2026-07-onyx",
        defaultConfig: { enabled: !1 },
        variations: { 0: { enabled: !1 }, 1: { enabled: !0 } },
    });
var az = i(236834),
    aK = i(540504);
function aX(e) {
    let { referrer: t } = e,
        { avatarSrc: i, eventHandlers: n } = (0, ew.A)({ userId: t?.id, size: eD._3.SIZE_24, animateOnHover: !0 });
    return (0, c.jsx)("div", {
        className: aK.$6,
        children: (0, c.jsxs)("div", {
            className: aK.sc,
            children: [
                (0, c.jsx)("div", {
                    className: aK.kR,
                    children: (0, c.jsx)(eM.eu, { src: i, "aria-label": t.username, size: eD._3.SIZE_32, ...n }),
                }),
                (0, c.jsx)(eK.D, {
                    variant: "heading-xs/medium",
                    className: aK.FS,
                    color: "text-strong",
                    children: e_.intl.format(e_.t.IqxblS, {
                        username: null != t.globalName ? t.globalName : t.username,
                    }),
                }),
            ],
        }),
    });
}
var aY = i(579245),
    aq = i(369805);
let aZ = function (e) {
    let { isSettings: t = !1 } = e,
        i = (0, eu.V)(),
        n = (0, aq.A)(),
        s = !t && null != i && null != n,
        a = eo.R.useConfig({ location: "nitro_marketing_trial_badge" }, { autoTrackExposure: s });
    return null == n ? null : s && a ? (0, c.jsx)(eN, { text: n }) : (0, c.jsx)(eb, { text: n });
};
function aJ() {
    let e = (0, g.bG)([sJ.A], () => sJ.A.getForSkuAndInterval((0, el.mH)(tT.pe.TIER_0), tT.WT.MONTH));
    return null != e ? (0, el.sS)(e) : "\u2026";
}
var aQ = i(508556);
let a$ = function (e) {
    let { containerVisibilityPercentage: t, variant: i = "default" } = e,
        n = "settings" === i,
        s = (0, te.bG)([$.Ay], () => $.Ay.useReducedMotion),
        a = (0, tt.TM)();
    return (0, c.jsxs)("div", {
        "aria-hidden": !0,
        className: u()(aQ.YU, { [aQ.W0]: n }),
        children: [
            (0, c.jsx)(tg, {
                supportHEVCAlpha: a,
                isMotionReduced: s,
                containerVisibilityPercentage: t,
                containerClassName: aQ.wG,
                assetClassName: aQ.lu,
                variant: i,
            }),
            (0, c.jsx)(to, {
                isMotionReduced: s,
                containerVisibilityPercentage: t,
                boltContainerClassName: aQ.nJ,
                carContainerClassName: aQ.IN,
                hammerContainerClassName: aQ.Gj,
                keyContainerClassName: aQ.FV,
                starContainerClassName: aQ.E1,
                boltAssetClassName: aQ.j7,
                carAssetClassName: aQ.or,
                hammerAssetClassName: aQ.Wv,
                keyAssetClassName: aQ.rs,
                starAssetClassName: aQ.OY,
                animateStar: !n,
            }),
        ],
    });
};
var a0 = i(14057);
let a1 = o.memo(function (e) {
    let { className: t, subscriptionTier: i, isEligibleForBogoPromotion: n, ref: s, variant: a = "default" } = e,
        l = "settings" === a,
        { analyticsLocations: r } = (0, A.Ay)(N.A.PREMIUM_MARKETING_HERO_CTA),
        o = aJ(),
        d = aW.useConfig({ location: "PremiumBrandRefreshMarketingHeroHeading" }).enabled,
        m = (0, az.A)(),
        x = null != m,
        { visibilityPercentageRef: h, visibilityPercentage: f } = ex(!(0, g.bG)([$.Ay], () => $.Ay.useReducedMotion)),
        p = (0, sS.b)(),
        b = !x && p.length > 0,
        j = (0, em.uF)(K.oW.MARKETING_PAGE_BANNER),
        E = null != j,
        C = (0, sQ.ar)() && !E,
        T = (0, ed.O)(),
        I = (null != T && tT.U4.includes(T.discountId)) || E;
    return (0, c.jsx)(A.f5, {
        value: r,
        children: (0, c.jsxs)("div", {
            ref: s,
            className: u()(a0.kL, t, { [a0.W0]: l }),
            "data-testid": "marketing-page-hero-header",
            children: [
                l && (0, c.jsx)(aa, { className: a0.kv }),
                (0, c.jsx)("div", {
                    ref: h,
                    children: (0, c.jsxs)("div", {
                        className: a0.hQ,
                        children: [
                            (0, c.jsx)(a$, { containerVisibilityPercentage: f, variant: a }),
                            C && (0, c.jsx)(aZ, { isSettings: l }),
                            (0, c.jsx)("div", {
                                className: a0.s8,
                                children: (0, c.jsx)(ez.F, {
                                    forceLevel: 1,
                                    children: (0, c.jsx)(eK.D, {
                                        variant: "nitro-md",
                                        color: "text-strong",
                                        className: l ? void 0 : a0.wx,
                                        children: e_.intl.string(e_.t.YCZldK),
                                    }),
                                }),
                            }),
                            (0, c.jsxs)("div", {
                                className: a0.rf,
                                children: [
                                    x &&
                                        (0, c.jsx)("div", {
                                            className: a0.eZ,
                                            children: (0, c.jsx)(aX, { referrer: m }),
                                        }),
                                    b &&
                                        (0, c.jsx)("div", {
                                            className: a0.Qn,
                                            children: (0, c.jsx)(aY.A, {
                                                textColor: "text-strong",
                                                smallerText: !1,
                                                isApplicationHome: !0,
                                                enablePremiumBrandRefresh: !0,
                                            }),
                                        }),
                                    (0, c.jsxs)("div", {
                                        className: C ? a0.es : a0.UJ,
                                        children: [
                                            (0, c.jsx)(eT.A, {
                                                enableMarketingSubscribeCopyTest: !l,
                                                size: "md",
                                                fullWidth: C,
                                                hasActivePromotion: !!n,
                                                subscriptionTier: I && null == i ? tT.pe.NONE : i,
                                                buttonTextOverride: I ? e_.intl.string(e_.t["2pG5Ga"]) : void 0,
                                            }),
                                            !C && (0, c.jsx)(eC.A, { variant: "secondary", size: "md" }),
                                        ],
                                    }),
                                    (0, c.jsx)("div", {
                                        className: a0.iQ,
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
var a2 = i(812537);
let a3 = function (e) {
    let { scrollOffset: t } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : { scrollOffset: 60 },
        i = (0, o.useCallback)(
            (e) => {
                let i = r.current[e];
                null != i &&
                    ((i.style.scrollMarginTop = `${t}px`), i.scrollIntoView({ behavior: "smooth", block: "start" }));
            },
            [t],
        ),
        [n, s] = (0, o.useState)(Object.fromEntries(e.map((e) => [e, !1]))),
        [a, l] = (0, o.useState)(e[0]);
    (0, o.useEffect)(() => {
        let e = Object.keys(n).filter((e) => n[e]);
        e.length > 0 && l(e[0]);
    }, [n]);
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
                        (e, t, n) => (
                            (e[t] = {
                                id: t,
                                ref: (e) => {
                                    ((r.current[t] = e), null != e && (e.id = t));
                                },
                                scrollToSection: () => i(t),
                                order: n,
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
var a6 = i(818348),
    a8 = i(773188);
let a5 = () => {
    let e = (0, m.zy)();
    (0, v.P)(R);
    let t = o.useRef(null),
        i = o.useRef(null),
        n = o.useRef(null),
        s = o.useRef(null),
        a = o.useRef(null),
        l = o.useRef(null),
        r = o.useRef(null),
        d = (0, g.bG)([$.Ay], () => $.Ay.useReducedMotion),
        [x, h] = o.useState(!1),
        [f, p] = o.useState(!1),
        [b, j] = o.useState(!1),
        [E, C] = o.useState(!1),
        T = (0, g.bG)([M.A], () => M.A.getPremiumTypeSubscription()),
        I = null != T ? (0, el.EL)(T) : null,
        _ = null != I ? el.Ay.getSkuIdForPlan(I.planId) : null,
        y = null !== _ && _ !== tT.pe.TIER_2 ? tT.pe.TIER_2 : null,
        { analyticsLocations: P } = (0, A.Ay)(N.A.PREMIUM_MARKETING),
        S = ai(N.A.PREMIUM_MARKETING_TIER_CARD),
        D = ai(N.A.PREMIUM_MARKETING_PLAN_COMPARISON),
        k = o.useCallback(
            (e) => {
                (p(e), S(e));
            },
            [S],
        );
    o.useEffect(() => {
        C(!0);
    }, []);
    let { shouldShowBonusOrbsUX: U } = (0, nM.lk)(nB.rE.NITRO_HOME_MARKETING),
        G = U ? ah.N.ORB_MULTIPLIER : null,
        B = o.useMemo(() => {
            let t = new URLSearchParams(e.search).get(iS.x);
            return "orbs" === t
                ? G
                : t === ah.N.THREE_P_PROMOTIONS
                  ? ah.N.THREE_P_PROMOTIONS
                  : t === ah.N.YOUTUBE
                    ? ah.N.YOUTUBE
                    : t === al.k.PLANS
                      ? al.k.PLANS
                      : null;
        }, [e.search, G]);
    s_(B ?? "", null != B);
    let { navBarSections: H, activeSectionId: V } = a3([
            al.k.HOME,
            al.k.WHATS_NEW,
            al.k.BEST_OF_NITRO,
            al.k.PLANS,
            al.k.COMPARE,
        ]),
        { home: F, whatsNew: W, bestOfNitro: z, plans: K, compare: X } = H,
        Y = (0, c.jsxs)("div", {
            ref: i,
            className: u()(a8.kL, a8.Gd, a8.iI, { [a8.Hq]: !d }),
            "data-cy": "tier-0-marketing-page",
            children: [
                (0, c.jsx)(aa, { className: a8.yH }),
                (0, c.jsx)(ax, { navBarSections: H, activeSectionId: V }),
                (0, c.jsxs)("div", {
                    className: a8.Qr,
                    children: [
                        (0, c.jsx)("div", {
                            className: a8.qY,
                            ref: F.ref,
                            children: (0, c.jsx)(L.L, {
                                innerRef: a,
                                onChange: (e) => h(e),
                                threshold: 0,
                                active: !0,
                                children: (0, c.jsx)(a1, { ref: a, subscriptionTier: y }),
                            }),
                        }),
                        (0, c.jsx)("div", {
                            className: a8.So,
                            ref: W.ref,
                            children: (0, c.jsx)(aV, { shouldLoadVideo: E, isReducedMotion: d }),
                        }),
                        (0, c.jsx)("div", {
                            className: a8.KQ,
                            ref: z.ref,
                            children: (0, c.jsx)(aF, { shouldLoadVideo: E, isReducedMotion: d }),
                        }),
                        (0, c.jsx)("div", {
                            className: a8.qc,
                            ref: K.ref,
                            children: (0, c.jsx)(L.L, {
                                innerRef: n,
                                onChange: k,
                                threshold: 0.1,
                                active: !0,
                                children: (0, c.jsx)(at, { innerRef: n }),
                            }),
                        }),
                        (0, c.jsx)("div", {
                            className: a8.aC,
                            ref: X.ref,
                            children: (0, c.jsx)(L.L, {
                                innerRef: s,
                                onChange: D,
                                threshold: 0.1,
                                children: (0, c.jsx)(a2.A, { innerRef: s }),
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
                    children: (0, c.jsx)("div", { ref: l, className: a8._Z }),
                }),
                (0, c.jsx)(am, { ref: r }),
                (0, c.jsx)(ac, { isVisible: !x && !f && E, subscriptionTier: y }),
                (0, c.jsx)(aa, { className: a8.MF }),
            ],
        });
    return (0, c.jsx)(eh.N, {
        theme: a6.NJ.DARK,
        children: (e) => (0, c.jsx)(w.Gt, { className: u()(a8.XG, e), ref: t, children: Y }),
    });
};
var a7 = i(862482),
    a9 = i(300349),
    a4 = i(106512),
    le = i(662367),
    lt = i(374403),
    li = i(396375),
    ln = i(900797),
    ls = i(847374),
    la = i(614268);
function ll(e) {
    let { className: t } = e;
    return (0, c.jsx)("div", {
        className: u()(la.i, t),
        children: (0, c.jsx)(ef.E, { type: "early_access", variant: "premium" }),
    });
}
var lr = i(536071);
let lc = "/assets/5b4fec8511c3676a.svg",
    lo = "/assets/0838bda6ecd20d91.svg";
function ld(e, t, i) {
    return (0, nA.M)(e) ? t : i;
}
var lu = i(872461);
function lm(e) {
    let { isShowingAll: t, onClick: i } = e;
    return (0, c.jsxs)(ag.D, {
        onClick: i,
        className: lu.customButton,
        children: [
            t ? e_.intl.string(e_.t.maZaN3) : e_.intl.string(e_.t["37C26f"]),
            t
                ? (0, c.jsx)(ln.ChevronSmallUpIcon, { size: "md", color: "currentColor", className: lu.arrow })
                : (0, c.jsx)(ls.ChevronSmallDownIcon, { size: "md", color: "currentColor", className: lu.arrow }),
        ],
    });
}
function lg(e) {
    let {
            title: t,
            description: i,
            className: n,
            imageSource: s,
            imageClassName: a,
            titleBadge: l,
            isNew: r = !1,
            isEarlyAccess: o = !1,
            variant: d = "default",
        } = e,
        { analyticsLocations: m } = (0, A.Ay)(N.A.PREMIUM_MARKETING_PERK_CARD),
        g = (0, c.jsx)("img", { src: s, alt: "", className: u()(a, lu.perksCardArt) }),
        x = "settings" === d;
    return (0, c.jsx)(A.f5, {
        value: m,
        children: (0, c.jsxs)("div", {
            className: u()(lu.perkCard, n, { [lu.settingsCard]: x }),
            children: [
                r ? (0, c.jsx)(lr.A, { className: lu.perkCardNewBadge }) : null,
                o ? (0, c.jsx)(ll, { className: lu.perkCardEarlyAccessBadge }) : null,
                x
                    ? (0, c.jsx)(Y.B, {
                          direction: "horizontal",
                          align: "center",
                          justify: "center",
                          gap: 0,
                          padding: 24,
                          className: lu.settingsArt,
                          children: g,
                      })
                    : g,
                (0, c.jsxs)("div", {
                    className: x ? lu.settingsText : void 0,
                    children: [
                        (0, c.jsxs)(eK.D, {
                            variant: x ? "heading-sm/semibold" : "heading-lg/semibold",
                            className: lu.perkCardHeading,
                            children: [t, " ", l],
                        }),
                        (0, c.jsx)(q.E, {
                            variant: x ? "body-xs/normal" : "body-sm/normal",
                            color: x ? "text-muted" : void 0,
                            lineClamp: x ? 1 : void 0,
                            className: lu.perkCardDescription,
                            children: "function" == typeof i ? i(m) : i,
                        }),
                    ],
                }),
            ],
        }),
    });
}
let lx = function (e) {
    let { className: t, isSubscriberNitroHome: i = !1 } = e,
        [n, s] = o.useState(!1),
        a = (function (e) {
            let { styles: t } = e,
                i = (0, nb.Ay)(),
                n = (0, te.bG)([S.default], () => {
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
                    imageSource: ld(i, "/assets/42e77ef3b6c4c1bb.svg", "/assets/ab48ff2bd2dce6a1.svg"),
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
                        n
                            ? e_.intl.formatToPlainString(e_.t.aj1pfZ, { onCheckItOutClick: () => {} })
                            : e_.intl.formatToPlainString(e_.t.d2oYS8, { onTryItOutClick: () => {} }),
                    imageSource: "/assets/e1b6b45be1ce4b03.png",
                    imageClassName: t.perGuildProfilesImage,
                },
                longerMessages: {
                    title: e_.intl.string(e_.t.BUScid),
                    description: e_.intl.string(e_.t.vN6XpQ),
                    imageSource: ld(i, "/assets/dd2088e61de76ba7.svg", "/assets/62b63638a6645137.svg"),
                    imageClassName: t.longerMessagesImage,
                },
                moreGuilds: {
                    title: e_.intl.string(e_.t.Bv8Pfk),
                    description: e_.intl.string(e_.t.JMfaTU),
                    imageSource: ld(i, "/assets/587c08f512a71514.png", "/assets/3308a5a697922299.svg"),
                    imageClassName: t.moreGuildsImage,
                },
                moreGuildsAlt: {
                    title: e_.intl.string(e_.t.Bv8Pfk),
                    description: e_.intl.string(e_.t.JMfaTU),
                    imageSource: ld(i, "/assets/f1d357c6741d62c3.svg", "/assets/8568e72f2b535d2f.svg"),
                    imageClassName: t.moreGuildsAltImage,
                },
                soundboard: {
                    title: e_.intl.string(e_.t["lGcW+c"]),
                    description: e_.intl.string(e_.t["/fDyO+"]),
                    imageSource: ld(i, "/assets/bd6751720573fb38.svg", "/assets/c292e42489e70696.svg"),
                    imageClassName: t.soundboardImage,
                },
                stickers: {
                    title: e_.intl.string(e_.t["1c+xwT"]),
                    description: e_.intl.string(e_.t.hJG8ZN),
                    imageSource: ld(i, lo, lc),
                    imageClassName: t.stickersImage,
                },
                stickersBurst: {
                    title: e_.intl.string(e_.t.tzdIwI),
                    description: e_.intl.string(e_.t.hJG8ZN),
                    imageSource: ld(i, lo, lc),
                    imageClassName: t.stickersImage,
                },
                stickersPremiumPerk: {
                    title: e_.intl.string(e_.t.tzdIwI),
                    description: e_.intl.string(e_.t.hJG8ZN),
                    imageSource: ld(i, lo, lc),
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
                    imageSource: ld(i, "/assets/99b308eabe7fcfd2.svg", "/assets/fa48f6b36050a179.svg"),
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
                    imageSource: ld(i, sx, sh),
                    imageClassName: t.videoBackgroundImage,
                },
            };
        })({ styles: lu }),
        l = (0, te.bG)([$.Ay], () => $.Ay.useReducedMotion),
        { analyticsLocations: r } = (0, A.Ay)();
    return (0, c.jsxs)("div", {
        className: u()(lu.perksContainer, t, {
            [lu.partiallyHidden]: i && !n,
            [lu.subscriberNitroHome]: i,
            [lu.reducedMotion]: l,
        }),
        children: [
            (0, c.jsx)(eK.D, {
                variant: "heading-xxl/semibold",
                className: lu.perksTitle,
                children: i ? e_.intl.string(e_.t.QX14gI) : e_.intl.string(e_.t.RGadQR),
            }),
            (0, c.jsx)("div", {
                className: u()(lu.perkCardContainer, { [lu.perkCardContainerExpanded]: n }),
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
                    return null != t && (0, c.jsx)(lg, { ...t }, e);
                }),
            }),
            i &&
                (0, c.jsxs)(c.Fragment, {
                    children: [
                        (0, c.jsx)("div", {
                            className: u()({ [lu.sizeGizmo]: !n, [lu.sizeGizmoExpanded]: n }),
                            children: (0, c.jsx)(lm, {
                                onClick: function () {
                                    (O.default.track(ep.HAw.PREMIUM_MARKETING_PERKS_SEE_ALL_CLICKED, {
                                        location_stack: r,
                                        was_expanded: n,
                                    }),
                                        s(!n));
                                },
                                isShowingAll: n,
                            }),
                        }),
                        (0, c.jsx)("div", { className: u()(lu.cover, { [lu.hidden]: n }) }),
                    ],
                }),
        ],
    });
};
var lh = i(615939),
    lf = i(345394);
let lp = o.memo(function (e) {
    let { className: t } = e,
        i = [
            {
                id: ic.MORE_EMOJIS_CARD_ID,
                title: e_.intl.string(e_.t["R2IV/Q"]),
                description: e_.intl.string(e_.t.DRMecB),
                imageSource: lf.A,
            },
            {
                id: ic.HD_VIDEO_CARD_ID,
                title: e_.intl.string(e_.t["/mQ5gg"]),
                description: e_.intl.string(e_.t["7WwAXh"]),
                imageSource: nl.A,
            },
            {
                id: ic.LARGE_UPLOADS_CARD_ID,
                title: e_.intl.string(e_.t.nL1WZV),
                description: (0, nE.M6)({
                    legacyCopy: e_.intl.formatToPlainString(e_.t.k8LC1w, { maxSizeMb: 500 }),
                    rolloutCopy: e_.intl.formatToPlainString(e_.t.teOTfv, {
                        maxFileSize: (0, el.EJ)(tT.PremiumTypes.TIER_2, { useSpace: !1 }),
                    }),
                }),
                imageSource: lh.A,
            },
            {
                id: ic.PROFILES_CARD_ID,
                title: e_.intl.string(e_.t.KcyDwF),
                description: e_.intl.string(e_.t.Mt3U1W),
                imageSource: ns,
            },
        ];
    return (0, c.jsxs)(Y.B, {
        gap: 16,
        className: u()(lu.settingsPerks, t),
        children: [
            (0, c.jsx)(eK.D, { variant: "heading-xl/semibold", children: e_.intl.string(e_.t.q1u7nQ) }),
            (0, c.jsx)(ez.F, {
                children: (0, c.jsx)("div", {
                    className: lu.settingsGrid,
                    children: i.map((e) => (0, c.jsx)(lg, { ...e, variant: "settings" }, e.id)),
                }),
            }),
        ],
    });
});
var lN = i(695366),
    lA = i(370049);
let lb = function (e) {
    let t,
        i,
        { premiumSubscription: n, className: s, textColor: a } = e,
        l = (0, sQ.ar)();
    if (null == n) return null;
    let r = null != n ? el.Ay.getPremiumPlanItem(n) : null;
    if (
        (el.Ay.isBoostOnlySubscription(n)
            ? (t = e_.intl.string(e_.t.Uj0md3))
            : null != r && (t = el.Ay.getTierDisplayNameByPlanId(r.planId)),
        null == t)
    )
        return null;
    function o() {
        return (0, en.openUserSettings)(ei.WebUserSettings.SUBSCRIPTIONS_PANEL);
    }
    let d = (null != r ? el.Ay.getSkuIdForPlan(r.planId) : null) === tT.pe.TIER_1;
    return (
        (i = null != a ? a : l ? "text-overlay-light" : "text-default"),
        (0, c.jsxs)(ia.Z, {
            className: u()(lA.kL, s, { [lA.He]: l }),
            type: ia.Z.Types.CUSTOM,
            children: [
                (0, c.jsx)(lN.CircleErrorIcon, {
                    size: "custom",
                    width: 20,
                    height: 20,
                    color: "currentColor",
                    className: u()(lA.Kk, { [lA.Pt]: l }),
                }),
                (0, c.jsx)(q.E, {
                    variant: "body-sm/medium",
                    color: i,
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
var lj = i(978836);
let lE = function (e) {
    let { lifted: t = !1 } = e;
    return (0, c.jsxs)("svg", {
        width: "100%",
        height: "793px",
        viewBox: "0 0 2338 793",
        fill: "none",
        xmlns: "http://www.w3.org/2000/svg",
        preserveAspectRatio: "none",
        className: u()(lj.zr, { [lj.N]: t }),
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
                        (0, c.jsx)("stop", { className: lj.eq }),
                        (0, c.jsx)("stop", { offset: "0.339235", className: lj.l_ }),
                        (0, c.jsx)("stop", { offset: "0.492065", className: lj.sM }),
                        (0, c.jsx)("stop", { offset: "0.823236", className: lj.zi }),
                        (0, c.jsx)("stop", { offset: "0.899558", className: lj.s1 }),
                    ],
                }),
            }),
        ],
    });
};
var lC = i(194509),
    lT = i(317587);
let lI = function (e) {
    let { isVisible: t, subscriptionTier: i, isApplicationHome: n, isEligibleForBogoPromotion: s } = e,
        a = (0, tn.z)({
            transform: t ? "translateY(-100%)" : "translateY(0%)",
            opacity: +!!t,
            config: { tension: 120, friction: 12 },
        }),
        l = { section: ep.JJy.MARKETING_FLOATING_CTA },
        r = (0, nb.Ay)(),
        o = (0, an.M)(r);
    return (0, c.jsx)(ti.animated.div, {
        className: u()(lT.iE, { [lT.H8]: n, [lT.q4]: !t }),
        style: a,
        children: (0, c.jsxs)("div", {
            className: n ? lT.zW : lT.iJ,
            children: [
                (0, c.jsx)(li.A, {
                    color: o ? a7.XD.BRAND_INVERTED : void 0,
                    className: u()(lT.x6, { [lT.Ph]: o }),
                    subscriptionTier: i,
                    premiumModalAnalyticsLocation: l,
                    isPersistentCTA: !0,
                    hasActivePromotion: s,
                    shinyButtonClassName: o ? void 0 : lT.PJ,
                }),
                (0, c.jsx)(lC.A, { className: lT.x6, premiumModalAnalyticsLocation: l }),
            ],
        }),
    });
};
var lR = i(386564);
function lv(e) {
    let {
            inOfferExperience: t,
            subscriptionTier: i,
            containerClassName: n,
            buttonClassName: s,
            isApplicationHome: a,
            isDarkMode: l,
            isEligibleForBogoPromotion: r,
        } = e,
        o = r
            ? (0, c.jsx)(li.A, {
                  color: l ? a7.XD.BRAND_INVERTED : void 0,
                  className: u()(lR.x6, lR.Ph, s, { [lR.Sq]: t && a, [lR.MF]: a && !l }),
                  shinyButtonClassName: l ? void 0 : lR.PJ,
                  subscriptionTier: i,
                  hasActivePromotion: !0,
              })
            : (0, c.jsx)(li.A, {
                  color: l || !a ? a7.XD.BRAND_INVERTED : void 0,
                  className: u()(lR.x6, lR.Ph, s, { [lR.Sq]: t && a, [lR.MF]: a && !l }),
                  subscriptionTier: i,
              }),
        d = t && a ? null : (0, c.jsx)(lC.A, { className: u()(lR.x6, s), color: a ? void 0 : a7.XD.WHITE });
    return (0, c.jsxs)("div", { className: u()(lR.UD, n), children: [o, " ", d] });
}
function l_() {
    return (0, c.jsxs)(c.Fragment, {
        children: [
            (0, c.jsx)(lr.p, { className: lR.zd }),
            (0, c.jsx)(lr.p, { className: lR.G }),
            (0, c.jsx)(lr.p, { className: lR.zy }),
            (0, c.jsx)(lr.p, { className: lR.GX }),
        ],
    });
}
function ly(e) {
    let { variant: t = "body-lg/normal", withBottomMargin: i = !0, isApplicationHome: n } = e,
        s = aJ();
    return (0, c.jsx)(q.E, {
        variant: t,
        color: n ? "text-subtle" : "text-overlay-light",
        className: u()(lR.h_, { [lR.If]: i, [lR.jn]: n }),
        children: e_.intl.format(e_.t.kt9wxs, { cheapestMonthlyPrice: s }),
    });
}
let lP = function (e) {
    let { className: t, buttonClassName: i, subscriptionTier: n, isDarkMode: s, ref: a } = e,
        { analyticsLocations: l } = (0, A.Ay)(N.A.PREMIUM_MARKETING_HERO_CTA),
        r = (0, er.QQ)(),
        o = (0, sQ.ar)(),
        d = (0, sS.b)().length > 0,
        m = e_.intl.string(e_.t.YCZldK);
    return (0, c.jsx)(A.f5, {
        value: l,
        children: (0, c.jsxs)("div", {
            ref: a,
            className: u()(lR.kL, t, { [lR.V1]: !o, [lR.Q4]: !o && d }),
            "data-testid": "v2-marketing-page-hero-header",
            children: [
                (0, c.jsxs)("div", {
                    className: o ? lR.I6 : lR.G1,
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
                                  className: lR.DF,
                                  children: (0, c.jsx)(aY.A, { textColor: "text-overlay-light", smallerText: !o }),
                              })
                            : (0, c.jsx)(ly, {}),
                        r
                            ? (0, c.jsx)("div", {
                                  className: lR.UD,
                                  children: (0, c.jsx)(lC.A, { className: u()(lR.x6, i), color: a7.XD.WHITE }),
                              })
                            : (0, c.jsx)(lv, {
                                  subscriptionTier: n,
                                  inOfferExperience: o,
                                  buttonClassName: i,
                                  isDarkMode: s,
                              }),
                        d && (0, c.jsx)(ly, { variant: "body-md/normal", withBottomMargin: !1 }),
                    ],
                }),
                !o && (0, c.jsx)(l_, {}),
            ],
        }),
    });
};
var lS = i(403227),
    lD = i(367740),
    lM = i(377770);
function lO(e) {
    let { inOfferExperience: t } = e;
    return t ? (0, c.jsx)(lE, { lifted: t }) : null;
}
let lk = () => {
        let { enabled: e } = a9.A.useConfig({ location: "PremiumMarketingHomeSettingsPage" });
        (0, v.P)(R);
        let t = o.useRef(null),
            i = o.useRef(null),
            n = o.useRef(null),
            s = o.useRef(null),
            a = (0, nb.Ay)(),
            l = (0, nA.M)(a),
            [r, d] = o.useState(!1),
            [m, x] = o.useState(!1),
            [h, f] = o.useState(!1),
            p = !r && !m,
            [b, j] = o.useState(!1),
            E = (0, g.bG)([M.A], () => M.A.getPremiumTypeSubscription()),
            C = null != E ? (0, el.EL)(E) : null,
            T = null != C ? el.Ay.getSkuIdForPlan(C.planId) : null,
            I = null !== T && T !== tT.pe.TIER_2 ? tT.pe.TIER_2 : null,
            _ = (0, eu.V)(),
            y = _?.subscriptionTrial?.skuId,
            P = (0, sQ.ar)(),
            S = !e && P,
            D = (0, g.bG)([tY.A], () => {
                let e = tY.A.getMarketingComponentBySurface(K.oW.BILLING_SETTINGS_NITRO_GIFT_BANNER);
                return null == e ? null : e.surface;
            }),
            k = (0, lt.Q)(),
            { analyticsLocations: U } = (0, A.Ay)(N.A.PREMIUM_MARKETING),
            w = ai(N.A.PREMIUM_MARKETING_TIER_CARD),
            G = ai(N.A.PREMIUM_MARKETING_PLAN_COMPARISON),
            B = o.useCallback(
                (e) => {
                    (x(e), w(e));
                },
                [w],
            );
        o.useEffect(() => {
            j(!0);
        }, []);
        let H = e
            ? (0, c.jsx)("div", {
                  className: lM.OE,
                  children: (0, c.jsx)(L.L, {
                      innerRef: t,
                      onChange: B,
                      threshold: 0.1,
                      active: !0,
                      children: (0, c.jsx)(at, { innerRef: t, variant: "settings" }),
                  }),
              })
            : (0, c.jsx)("div", {
                  className: lM.dY,
                  children: (0, c.jsx)(L.L, {
                      innerRef: t,
                      onChange: B,
                      threshold: 0.1,
                      active: !0,
                      children: (0, c.jsx)(sk.qu, {
                          innerRef: t,
                          tier0CTAButton: (0, c.jsx)(li.A, {
                              showIcon: !1,
                              subscriptionTier: tT.pe.TIER_0,
                              className: lD.Ph,
                              look: a7.pR.OUTLINED,
                              color: a7.XD.WHITE,
                              buttonShineClassName: lD.Qr,
                          }),
                          tier2CTAButton:
                              y === tT.pe.TIER_0
                                  ? (0, c.jsx)(li.A, {
                                        showIcon: !1,
                                        subscriptionTier: tT.pe.TIER_2,
                                        className: lD.Ph,
                                        look: a7.pR.OUTLINED,
                                        color: a7.XD.WHITE,
                                        buttonShineClassName: lD.Qr,
                                    })
                                  : (0, c.jsx)(li.A, {
                                        color: a7.XD.BRAND_INVERTED,
                                        showIcon: !1,
                                        subscriptionTier: tT.pe.TIER_2,
                                        className: lD.Ph,
                                        textOptions: { textClassName: lD.Ac },
                                        buttonShineClassName: lD.Qr,
                                    }),
                      }),
                  }),
              });
        return (0, c.jsxs)("div", {
            className: u()(lM.kL, { [lM.N4]: e }),
            "data-cy": "tier-0-marketing-page",
            children: [
                (0, c.jsx)(lb, {
                    premiumSubscription: E,
                    textColor: e ? "text-default" : void 0,
                    className: u()(lM.R3, { [lM.aZ]: P }),
                }),
                S &&
                    (0, c.jsxs)("div", {
                        className: lM.n1,
                        children: [
                            (0, c.jsx)(lO, { inOfferExperience: P }),
                            (0, c.jsx)(t7.l, {
                                className: lM.ij,
                                size: "md",
                                location: N.A.PREMIUM_WISHLIST_SETTINGS_HERO,
                                forceDarkTheme: !0,
                            }),
                        ],
                    }),
                (0, c.jsxs)("div", {
                    className: u()({ [lM.V1]: !S }),
                    children: [
                        null != D && (0, c.jsx)(a4.m, { className: lM.w$, config: D }),
                        (0, c.jsxs)("div", {
                            className: lM.iS,
                            children: [
                                !S &&
                                    (0, c.jsx)(t7.l, {
                                        className: lM.ij,
                                        size: "md",
                                        location: N.A.PREMIUM_WISHLIST_SETTINGS_HERO,
                                        forceDarkTheme: !0,
                                    }),
                                (0, c.jsx)(L.L, {
                                    innerRef: n,
                                    onChange: (e) => d(e),
                                    threshold: 0,
                                    active: !0,
                                    children: e
                                        ? (0, c.jsx)(a1, { ref: n, subscriptionTier: I, variant: "settings" })
                                        : (0, c.jsx)(lP, {
                                              ref: n,
                                              subscriptionTier: I,
                                              className: u()({ [lM.p7]: P, [lM.Pw]: P, [lM.Cv]: null != E }),
                                              isDarkMode: l,
                                          }),
                                }),
                            ],
                        }),
                    ],
                }),
                null != k && (0, c.jsx)("div", { className: lM.Ol, children: (0, c.jsx)(le.I, { component: k }) }),
                H,
                e ? (0, c.jsx)(lp, { className: lM.OE }) : (0, c.jsx)(lx, { className: lM.B_ }),
                (0, c.jsx)(L.L, {
                    innerRef: i,
                    onChange: G,
                    threshold: 0.1,
                    children: (0, c.jsx)("div", {
                        ref: i,
                        className: lM.aC,
                        children: e
                            ? (0, c.jsx)(a2.A, { variant: "settings" })
                            : (0, c.jsx)(lS.A, { className: lM.JQ, hideCTAs: !0 }),
                    }),
                }),
                (0, c.jsx)("div", { className: lM.hz }),
                e
                    ? (0, c.jsx)(ac, { isVisible: p && b, subscriptionTier: I, variant: "settings" })
                    : (0, c.jsx)(lI, { isVisible: p && b, subscriptionTier: I, isApplicationHome: !1 }),
                (0, c.jsx)(L.L, {
                    innerRef: s,
                    onChange: (e) => {
                        e &&
                            !h &&
                            (O.default.track(ep.HAw.PREMIUM_MARKETING_SURFACE_REACHED_BOTTOM, { location_stack: U }),
                            f(!0));
                    },
                    children: (0, c.jsx)("div", { ref: s, className: lM._Z }),
                }),
                (0, c.jsx)("img", {
                    src: sy,
                    className: lM.Kw,
                    width: 112,
                    height: 85,
                    alt: e_.intl.string(e_.t.X4IxWL),
                }),
            ],
        });
    },
    lU = function (e) {
        let { entrypoint: t } = e,
            i = (0, eu.V)(),
            n = (0, ed.O)(),
            s = (0, sM.NF)({ trialOffer: i }),
            a = (0, sM.Tp)(),
            l = (0, g.bG)([sD.A], () => sD.A.getReminderStateId());
        switch (
            (o.useEffect(() => {
                (!0 === s && (0, sM.QG)(), !0 === a && (0, sM.ne)(l), (null != i || null != n) && (0, U.u1)(i, n));
            }, [i, n, s, a, l]),
            t)
        ) {
            case tT.tU.UserSettings:
                return (0, c.jsx)(lk, {});
            case tT.tU.ApplicationStoreHome:
                return (0, c.jsx)(a5, {});
            default:
                return null;
        }
    };
var lL = i(531296);
let lw = function (e) {
    let { entrypoint: t = tT.tU.UserSettings } = e;
    (0, v.P)(R);
    let i = (0, j.Hp)(),
        { sourceAnalyticsLocations: n, analyticsLocations: s } = (0, A.Ay)(N.A.PREMIUM_MARKETING),
        a = (0, g.bG)([M.A], () => M.A.hasFetchedSubscriptions()),
        l = (0, g.bG)([D.A], () => D.A.hasFetchedPaymentSources),
        r = (0, g.bG)([S.default], () => S.default.getCurrentUser()),
        d = r?.id,
        T = (0, eu.V)(),
        I = (0, ed.O)(),
        L = (0, E.Y)(tT.T7),
        [w, G] = o.useState(!0),
        B = o.useRef(0),
        H = (0, k.YE)(r, tT.PremiumTypes.TIER_2);
    ((0, sS.b)(),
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
                    location_stack: n,
                    load_duration_ms: B.current,
                });
        }, [n, w]),
        o.useEffect(() => {
            i && (null != T || null != I) && (0, U.u1)(T, I);
        }, [i, T, I]));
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
                i = Object.hasOwn(t, e) ? t[e] : void 0;
            null != i &&
                ((F.current = !0),
                (0, y.bG)(ep.BVt.APPLICATION_STORE),
                (0, _.A)({ subscriptionTier: i, analyticsLocations: s }));
        }, [W, V.search, s]));
    let X = (0, g.bG)([P.A], () => P.A.enabled),
        Y = t === tT.tU.ApplicationStoreHome,
        q = X
            ? (0, c.jsx)(f.A, {})
            : i
              ? (0, c.jsx)(C.uK, {})
              : Y && H
                ? (0, c.jsx)(A.f5, { value: s, children: (0, c.jsx)(sP, { userId: d }) })
                : z
                  ? null
                  : (0, c.jsx)("div", { className: u()(lL.kL, lL.Lq), children: (0, c.jsx)(x.y, {}) });
    return null != q
        ? !X && !i && Y && H
            ? q
            : (0, c.jsxs)(c.Fragment, { children: [Y && (0, c.jsx)(p.A, {}), q] })
        : (0, c.jsx)(A.f5, { value: s, children: (0, c.jsx)(lU, { entrypoint: t }) });
};
